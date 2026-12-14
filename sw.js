/*
 * 品川区議会DB の Service Worker。電波の無い場所でも画面とデータを開けるようにする。
 * 検査: node --test scripts/offline-sw.test.mjs
 *
 * 保存の方針
 *   画面（shell）  HTML・CSS・JSなど。インストール時に保存する
 *   データ（data） data/ の下（会議録全文を除く）。合わせて160MBほど。
 *                  画面を開いたあと、ページからの message("warm") で少しずつ保存する。
 *                  インストール処理に載せると、遅い回線で途中打ち切りになりうるため
 *   会議録全文     data/minutes/（約500MB）。保存対象に入れず、開いた会期だけ保存する
 *
 * 閲覧のしかた
 *   通常のファイル  ネットワーク優先。つながらないとき・遅いときだけ保存分を出す。
 *                   つながっていれば今までどおり最新が見え、保存分も同時に更新される
 *   会議録全文      保存分を先に出し、裏で最新に取り直す（古くても読める。更新はまれ）
 *
 * 何を保存しているかは、ビルド時に作る sw-manifest.json（ファイルごとの指紋）が決める
 * （scripts/build_offline_manifest.py）。版が上がったときは、指紋が変わったファイルだけ取り直す。
 * 一覧が無い環境（ローカルでの確認など）では、保存せず閲覧時の保存だけで動く。
 */
"use strict";

// ビルド時に版が入る（scripts/build_offline_manifest.py）。
// 保存対象が変わったときだけこの行が変わり、ブラウザが更新を始める。
const BUILD_VERSION = "__BUILD_VERSION__";

const SITE_CACHE = "shinagawa-site";
const MINUTES_CACHE = "shinagawa-minutes";
const MANIFEST_PATH = "sw-manifest.json";
const STATE_PATH = "sw-state.json"; // 保存済みファイルの指紋（SITE_CACHE の中に置く）
const OFFLINE_PAGE = "offline.html";
const MINUTES_PREFIX = "data/minutes/";
// 更新の確認に使うファイルなので、保存分を返さない。
const NEVER_HANDLED = new Set(["sw.js", MANIFEST_PATH]);

const DEFAULT_NETWORK_TIMEOUT_MS = 6000;
const WARM_CONCURRENCY = 4;
// 1回の保存の長さ。ブラウザは長く動き続けるService Workerを途中で止める
// （本番で、1回6〜7分かけた保存が92%で止まった）。止められる前に区切って終え、
// 続きは画面側に頼み直してもらう。保存済みは取り直さないので、何回に分けても無駄にならない。
const DEFAULT_WARM_BUDGET_MS = 90000;
// 途中で止まっても続きから取れるよう、何件かごとに保存済みの印を書く。
const STATE_FLUSH_EVERY = 25;

const options = self.SHINAGAWA_SW_OPTIONS || {};
const networkTimeoutMs = options.networkTimeoutMs ?? DEFAULT_NETWORK_TIMEOUT_MS;
const warmBudgetMs = options.warmBudgetMs ?? DEFAULT_WARM_BUDGET_MS;

const SCOPE = new URL(self.registration.scope);

/* ---------- URLの扱い ---------- */

/** 配信場所（GitHub Pagesでは /shinagawa-gikai-db/）からの相対パス。範囲外は null */
function relativePath(url) {
  if (url.origin !== SCOPE.origin) return null;
  if (!url.pathname.startsWith(SCOPE.pathname)) return null;
  return decodeURIComponent(url.pathname.slice(SCOPE.pathname.length));
}

function absoluteUrl(path) {
  return new URL(path, SCOPE).href;
}

/** 保存の鍵。検索条件と#は除く。入口（末尾が/）は index.html として扱う */
function keyOf(url) {
  let path = relativePath(url) ?? "";
  if (path === "" || path.endsWith("/")) path += "index.html";
  return absoluteUrl(path);
}

/** 会議録全文かそれ以外か。保存先を分ける */
function kindOf(url) {
  const path = relativePath(url);
  return path !== null && path.startsWith(MINUTES_PREFIX) ? "minutes" : "site";
}

/** このリクエストを Service Worker で扱うか */
function isHandled(request) {
  if (request.method !== "GET") return false;
  // 動画・音声の途中取得は、保存分では応えられない
  if (request.headers && request.headers.has("Range")) return false;
  const path = relativePath(new URL(request.url));
  if (path === null) return false;
  return !NEVER_HANDLED.has(path);
}

/**
 * 取り直すもの・捨てるものを決める。
 * wanted / stored は { パス: 指紋 }。指紋が違うか未保存のものだけ取り直す
 */
function planSync(wanted, stored) {
  const fetchPaths = Object.keys(wanted).filter((path) => stored[path] !== wanted[path]);
  const remove = Object.keys(stored).filter((path) => !(path in wanted));
  return { fetch: fetchPaths, remove };
}

/* ---------- 保存済みの印 ---------- */

async function readState(cache) {
  try {
    const response = await cache.match(absoluteUrl(STATE_PATH));
    if (!response) return { files: {} };
    const state = await response.json();
    return state && typeof state.files === "object" ? state : { files: {} };
  } catch (error) {
    // 壊れていたら、全部取り直す。保存済みのファイル自体は消えない
    console.warn("[sw] 保存済みの印を読めませんでした。取り直します", error);
    return { files: {} };
  }
}

async function writeState(cache, state) {
  const body = JSON.stringify({ version: BUILD_VERSION, files: state.files });
  await cache.put(
    absoluteUrl(STATE_PATH),
    new Response(body, { headers: { "Content-Type": "application/json" } })
  );
}

/* ---------- 一覧の取得と、ファイルの保存 ---------- */

/** sw-manifest.json を取る。無い・読めないときは null（保存せずに動く） */
async function loadManifest() {
  try {
    const response = await self.fetch(absoluteUrl(MANIFEST_PATH), { cache: "no-store" });
    if (!response.ok) return null;
    const manifest = await response.json();
    if (!manifest || typeof manifest.shell !== "object" || typeof manifest.data !== "object") {
      return null;
    }
    return manifest;
  } catch (error) {
    // オフライン・一覧なし。どちらも異常ではないので、静かに保存を見送る
    return null;
  }
}

/**
 * 本文の指紋。一覧の作り方と同じ（SHA-256の先頭16桁。scripts/build_offline_manifest.py の file_hash）
 */
async function fingerprintOf(response) {
  const digest = await self.crypto.subtle.digest("SHA-256", await response.arrayBuffer());
  const hex = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0"));
  return hex.join("").slice(0, 16);
}

/**
 * items を limit 件ずつ並べて処理する。deadline（ms）を過ぎたら、新しい取得は始めない。
 * 1件も進まずに終わらないよう、各走者は最低1件は処理する。戻り値は着手しなかった件数
 */
async function runPool(items, limit, worker, deadline = Infinity) {
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    let handled = 0;
    while (next < items.length && (handled === 0 || Date.now() < deadline)) {
      const item = items[next];
      next += 1;
      handled += 1;
      await worker(item);
    }
  });
  await Promise.all(runners);
  return items.length - next;
}

/**
 * paths を取得して保存する。失敗した分は印に書かず、次の機会に取り直す。
 * onSaved は1件保存できるたびに呼ぶ。戻り値は失敗したパスの一覧
 */
async function saveFiles(cache, state, paths, wanted, onSaved, deadline) {
  const failed = [];
  let sinceFlush = 0;
  const untouched = await runPool(paths, WARM_CONCURRENCY, async (path) => {
    try {
      // ブラウザの古い保存分（HTTPキャッシュ）を使うと、版が混ざる
      const response = await self.fetch(absoluteUrl(path), { cache: "reload" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      // デプロイ直後は、新しい一覧と古い配信キャッシュの本文が混ざって届くことがある。
      // 一覧の指紋と合わない本文を保存済みにすると、あとで取り直されなくなる。
      const actual = await fingerprintOf(response.clone());
      if (actual !== wanted[path]) {
        throw new Error(`本文の指紋が一覧と一致しません（${actual} ≠ ${wanted[path]}）`);
      }
      await cache.put(absoluteUrl(path), response);
      state.files[path] = wanted[path];
      sinceFlush += 1;
      if (sinceFlush >= STATE_FLUSH_EVERY) {
        sinceFlush = 0;
        await writeState(cache, state);
      }
      if (onSaved) await onSaved();
    } catch (error) {
      // 容量不足やサーバーエラー。全体は止めず、次の機会に取り直す
      console.warn(`[sw] 保存できませんでした: ${path}`, error);
      failed.push(path);
    }
  }, deadline);
  await writeState(cache, state);
  // 時間切れで着手しなかった分は、失敗ではなく「続き」。次の保存で取る
  failed.untouched = untouched;
  return failed;
}

async function removeFiles(cache, state, paths) {
  for (const path of paths) {
    await cache.delete(absoluteUrl(path));
    delete state.files[path];
  }
}

/* ---------- インストール：画面を保存する ---------- */

async function installShell() {
  const manifest = await loadManifest();
  if (manifest) {
    const cache = await self.caches.open(SITE_CACHE);
    const state = await readState(cache);
    const wantedAll = { ...manifest.shell, ...manifest.data };
    // 一覧から消えたファイルは、保存分からも消す（データも含めて判断する）
    await removeFiles(cache, state, planSync(wantedAll, state.files).remove);
    const { fetch: shellPaths } = planSync(manifest.shell, state.files);
    await saveFiles(cache, state, shellPaths, manifest.shell);
  }
  // 画面の保存が済んだら、待たずに新しい版へ切り替える
  await self.skipWaiting();
}

self.addEventListener("install", (event) => {
  event.waitUntil(installShell());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

/* ---------- データの保存（warm） ---------- */

let warming = null;
// 直前の保存で失敗したファイル。次の保存では後回しにする。
// 先頭の数件が失敗し続けると、時間切れの続きがいつまでも後ろに進めなくなるため
let deferredPaths = new Set();

async function notify(message) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
  for (const client of clients) client.postMessage({ type: "offline-status", ...message });
}

async function runWarm() {
  const manifest = await loadManifest();
  if (!manifest) {
    // オフライン中、または一覧の無い環境
    await notify({ state: "unavailable", done: 0, total: 0 });
    return;
  }
  const cache = await self.caches.open(SITE_CACHE);
  const state = await readState(cache);
  const wantedAll = { ...manifest.shell, ...manifest.data };
  const total = Object.keys(wantedAll).length;
  await removeFiles(cache, state, planSync(wantedAll, state.files).remove);
  const { fetch: planned } = planSync(wantedAll, state.files);
  const missing = [
    ...planned.filter((path) => !deferredPaths.has(path)),
    ...planned.filter((path) => deferredPaths.has(path))
  ];

  let done = total - missing.length;
  await notify({ state: missing.length ? "saving" : "ready", done, total });
  if (!missing.length) return;

  let sinceNotice = 0;
  const deadline = Date.now() + warmBudgetMs;
  const failed = await saveFiles(cache, state, missing, wantedAll, async () => {
    done += 1;
    sinceNotice += 1;
    if (sinceNotice >= 10) {
      sinceNotice = 0;
      await notify({ state: "saving", done, total });
    }
  }, deadline);
  deferredPaths = new Set(failed);
  if (failed.untouched > 0) {
    // 時間で区切った。終わった印は出さず、続きを頼んでほしいと知らせる
    await notify({ state: "saving", done, total, resume: true });
    return;
  }
  await notify({ state: failed.length ? "partial" : "ready", done, total });
}

function warm() {
  // 複数のページから同時に頼まれても、取得は1回だけにする
  if (!warming) {
    warming = runWarm().finally(() => { warming = null; });
  }
  return warming;
}

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "warm") event.waitUntil(warm());
});

/* ---------- 閲覧 ---------- */

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("timeout")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function unavailableResponse() {
  return new Response("オフラインのため読み込めません。", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

/** 取得できた応答を保存してよいか。失敗・転送・他サイトのものは保存しない */
function isStorable(response) {
  return response.status === 200 && response.type !== "opaque" && !response.redirected;
}

async function putQuietly(cache, key, response) {
  try {
    await cache.put(key, response);
  } catch (error) {
    // 容量不足など。表示には影響しないので、記録だけ残す
    console.warn(`[sw] 保存できませんでした: ${key}`, error);
  }
}

async function networkFirst(request) {
  const url = new URL(request.url);
  const cache = await self.caches.open(SITE_CACHE);
  const key = keyOf(url);
  const cached = await cache.match(key);

  let response = null;
  try {
    const pending = self.fetch(request);
    // 保存分があるときだけ待ち時間を区切る。無いなら、遅くても待つ
    response = cached ? await withTimeout(pending, networkTimeoutMs) : await pending;
  } catch (error) {
    response = null; // つながらない・遅い
  }

  if (response && response.ok) {
    if (isStorable(response)) await putQuietly(cache, key, response.clone());
    return response;
  }
  // 404など。サーバーが「無い」と答えたものは、そのまま伝える
  if (response && response.status < 500) return response;
  if (cached) return cached;
  if (response) return response;

  if (request.mode === "navigate") {
    const page = await cache.match(absoluteUrl(OFFLINE_PAGE));
    if (page) return page;
  }
  return unavailableResponse();
}

async function staleWhileRevalidate(event) {
  const request = event.request;
  const cache = await self.caches.open(MINUTES_CACHE);
  const key = keyOf(new URL(request.url));
  const cached = await cache.match(key);

  const refresh = self.fetch(request).then(async (response) => {
    if (response.ok && isStorable(response)) await putQuietly(cache, key, response.clone());
    return response;
  });

  if (cached) {
    // 保存分をすぐ出し、取り直しは裏で続ける。失敗しても表示は変わらない
    event.waitUntil(refresh.catch(() => {}));
    return cached;
  }
  try {
    return await refresh;
  } catch (error) {
    return unavailableResponse();
  }
}

self.addEventListener("fetch", (event) => {
  if (!isHandled(event.request)) return;
  const url = new URL(event.request.url);
  event.respondWith(
    kindOf(url) === "minutes" ? staleWhileRevalidate(event) : networkFirst(event.request)
  );
});

// 検査用。画面からは使わない。
self.SHINAGAWA_SW = Object.freeze({
  version: BUILD_VERSION,
  isHandled,
  kindOf,
  planSync
});
