/*
 * sw.js（Service Worker）の検査です。
 * 実行: node --test scripts/offline-sw.test.mjs
 *
 * オフラインで画面を開けるようにするための仕組みを、偽のCache StorageとNetworkで確かめる。
 *
 *   画面（shell）  インストール時に保存する
 *   データ（data） 画面を開いたあと、message("warm") で少しずつ保存する。途中で止まっても続きから
 *   会議録全文     保存対象に入れない（約500MB）。開いた会期だけ実行時に保存する
 *   通常の閲覧     ネットワーク優先。つながらないとき、または遅いときだけ保存分を出す
 */

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const SCOPE = "https://example.test/site/";
const SW_SOURCE = readFileSync(new URL("../sw.js", import.meta.url), "utf-8");

/* ---------- 偽のCache Storage ---------- */

const stripSearch = (url) => String(url).replace(/[?#].*$/, "");
const urlOf = (request) => (typeof request === "string" ? request : request.url);

class FakeCache {
  constructor() { this.map = new Map(); }
  async put(request, response) { this.map.set(urlOf(request), response.clone()); }
  async match(request, options = {}) {
    const key = urlOf(request);
    if (this.map.has(key)) return this.map.get(key).clone();
    if (options.ignoreSearch) {
      for (const [stored, response] of this.map) {
        if (stripSearch(stored) === stripSearch(key)) return response.clone();
      }
    }
    return undefined;
  }
  async delete(request) { return this.map.delete(urlOf(request)); }
  async keys() { return [...this.map.keys()].map((url) => ({ url })); }
}

class FakeCaches {
  constructor() { this.stores = new Map(); }
  async open(name) {
    if (!this.stores.has(name)) this.stores.set(name, new FakeCache());
    return this.stores.get(name);
  }
  async delete(name) { return this.stores.delete(name); }
  async keys() { return [...this.stores.keys()]; }
}

/* ---------- 偽のネットワーク ---------- */

/**
 * files: { "index.html": "本文" | { body, status } }（SCOPE からの相対パス）。
 * online=false で接続できない状態（fetch が拒否される）。hang=true で応答しない。
 */
function makeNetwork(files) {
  const network = {
    files,
    online: true,
    hang: false,
    calls: [],
    async fetch(request, init) {
      const url = urlOf(request);
      network.calls.push({ url, init });
      if (network.hang) return new Promise(() => {});
      if (!network.online) throw new TypeError("Failed to fetch");
      const path = stripSearch(url).slice(SCOPE.length);
      const entry = network.files[path];
      if (entry === undefined) return new Response("not found", { status: 404 });
      const { body, status = 200 } = typeof entry === "string" ? { body: entry } : entry;
      return new Response(body, { status });
    },
    urls() { return network.calls.map((call) => call.url.slice(SCOPE.length)); },
    reset() { network.calls.length = 0; }
  };
  return network;
}

/* ---------- Service Worker を読み込む ---------- */

function load({ network, caches = new FakeCaches(), options = {} } = {}) {
  const listeners = {};
  const posted = [];
  const flags = { skipWaiting: 0, claim: 0 };
  const self = {
    registration: { scope: SCOPE },
    location: { href: `${SCOPE}sw.js` },
    addEventListener: (type, handler) => { listeners[type] = handler; },
    skipWaiting: async () => { flags.skipWaiting += 1; },
    clients: {
      claim: async () => { flags.claim += 1; },
      matchAll: async () => [{ postMessage: (message) => posted.push(message) }]
    },
    caches,
    crypto: globalThis.crypto,
    fetch: (request, init) => network.fetch(request, init),
    SHINAGAWA_SW_OPTIONS: options
  };
  new Function("self", SW_SOURCE)(self);

  async function settle(fire) {
    const waits = [];
    await fire((promise) => waits.push(promise));
    await Promise.all(waits);
  }

  return {
    self, caches, network, posted, flags,
    api: self.SHINAGAWA_SW,
    install: () => settle((waitUntil) => listeners.install({ waitUntil })),
    activate: () => settle((waitUntil) => listeners.activate({ waitUntil })),
    warm: () => settle((waitUntil) => listeners.message({ data: { type: "warm" }, waitUntil })),
    /** fetch イベントを発火する。処理しなかったときは handled=false */
    async fetchEvent(request) {
      let responded;
      const background = [];
      listeners.fetch({
        request,
        respondWith: (promise) => { responded = promise; },
        waitUntil: (promise) => background.push(promise)
      });
      const response = responded && (await responded);
      // 応答を返したあとの裏の処理（取り直しなど）も終わらせてから返す
      await Promise.all(background);
      return { handled: responded !== undefined, response };
    }
  };
}

function request(path, { method = "GET", navigate = false, headers = {}, base = SCOPE } = {}) {
  return {
    url: base + path,
    method,
    mode: navigate ? "navigate" : "cors",
    destination: navigate ? "document" : "script",
    headers: new Headers(headers)
  };
}

/*
 * 画面とデータの定義。値は「本文の目印」で、指紋は本文から本物のSHA-256を計算して作る
 * （sw.js は、取得した本文の指紋が一覧と一致することを確かめてから保存するため）。
 */
const MANIFEST = {
  version: "v1",
  shell: { "index.html": "a1", "offline.html": "b1", "site-base.css": "c1" },
  data: { "data/site.js": "d1", "data/elections.js": "e1" }
};

const bodyOf = (path, tag) => `本文:${path}:${tag}`;
const fingerprintOf = (body) => createHash("sha256").update(body, "utf8").digest("hex").slice(0, 16);

function siteFiles(spec = MANIFEST, extra = {}) {
  const manifest = { version: spec.version, shell: {}, data: {} };
  const files = {};
  for (const group of ["shell", "data"]) {
    for (const [path, tag] of Object.entries(spec[group])) {
      const body = bodyOf(path, tag);
      manifest[group][path] = fingerprintOf(body);
      files[path] = body;
    }
  }
  return { "sw-manifest.json": JSON.stringify(manifest), ...files, ...extra };
}

const text = (response) => response.text();
const cachedPaths = async (caches, name = "shinagawa-site") =>
  [...(await caches.open(name)).map.keys()].map((url) => url.slice(SCOPE.length)).sort();

/* ---------- 対象の見分け ---------- */

test("同じサイトのGETだけを扱う", () => {
  const { api } = load({ network: makeNetwork({}) });
  assert.equal(api.isHandled(request("giin.html")), true);
  assert.equal(api.isHandled(request("giin.html", { method: "POST" })), false);
  assert.equal(api.isHandled(request("x.js", { base: "https://other.test/" })), false);
});

test("sw.js と一覧そのものは扱わない（更新の確認を邪魔しない）", () => {
  const { api } = load({ network: makeNetwork({}) });
  assert.equal(api.isHandled(request("sw.js")), false);
  assert.equal(api.isHandled(request("sw-manifest.json")), false);
});

test("Rangeリクエストは扱わない（動画・音声の途中取得を壊さない）", () => {
  const { api } = load({ network: makeNetwork({}) });
  assert.equal(api.isHandled(request("a.mp4", { headers: { Range: "bytes=0-99" } })), false);
});

test("会議録全文だけ別の保存先に分ける", () => {
  const { api } = load({ network: makeNetwork({}) });
  assert.equal(api.kindOf(new URL(`${SCOPE}data/minutes/r06/r06-20240220-honkaigi.js`)), "minutes");
  assert.equal(api.kindOf(new URL(`${SCOPE}data/elections.js`)), "site");
  assert.equal(api.kindOf(new URL(`${SCOPE}kaigiroku.html?id=r06`)), "site");
});

test("取り直す対象は、指紋が違うか未保存のものだけ", () => {
  const { api } = load({ network: makeNetwork({}) });
  const plan = api.planSync(
    { "a.js": "1", "b.js": "2", "c.js": "3" },
    { "a.js": "1", "b.js": "old", "gone.js": "9" }
  );
  assert.deepEqual([...plan.fetch].sort(), ["b.js", "c.js"]);
  assert.deepEqual(plan.remove, ["gone.js"]);
});

/* ---------- インストール（画面の保存） ---------- */

test("インストールで画面を保存し、データはまだ取らない", async () => {
  const network = makeNetwork(siteFiles());
  const sw = load({ network });
  await sw.install();
  assert.deepEqual(
    await cachedPaths(sw.caches),
    ["index.html", "offline.html", "site-base.css", "sw-state.json"].sort()
  );
  assert.equal(sw.flags.skipWaiting, 1, "すぐ新しい版に切り替える");
});

test("取得時はブラウザの古い保存分を使わない", async () => {
  const network = makeNetwork(siteFiles());
  await load({ network }).install();
  const pages = network.calls.filter((call) => !call.url.endsWith("sw-manifest.json"));
  assert.ok(pages.length > 0);
  for (const call of pages) assert.equal(call.init?.cache, "reload", call.url);
});

test("一覧が無い環境（ローカル確認など）でもインストールは失敗しない", async () => {
  const network = makeNetwork({}); // sw-manifest.json が404
  const sw = load({ network });
  await sw.install();
  assert.deepEqual(await cachedPaths(sw.caches), []);
});

test("版が上がったら、変わった画面だけ取り直す", async () => {
  const caches = new FakeCaches();
  const first = makeNetwork(siteFiles());
  await load({ network: first, caches }).install();

  const next = {
    version: "v2",
    shell: { ...MANIFEST.shell, "site-base.css": "c2" },
    data: MANIFEST.data
  };
  const second = makeNetwork(siteFiles(next));
  await load({ network: second, caches }).install();

  assert.deepEqual(second.urls().filter((u) => u !== "sw-manifest.json"), ["site-base.css"]);
});

test("一覧から消えたファイルは保存分からも消す", async () => {
  const caches = new FakeCaches();
  await load({ network: makeNetwork(siteFiles()), caches }).install();
  const next = {
    version: "v2",
    shell: { "index.html": "a1", "offline.html": "b1" },
    data: MANIFEST.data
  };
  await load({ network: makeNetwork(siteFiles(next)), caches }).install();
  assert.ok(!(await cachedPaths(caches)).includes("site-base.css"));
});

test("1件の取得失敗では全体を止めず、次の機会に取り直す", async () => {
  const files = siteFiles(MANIFEST, { "site-base.css": { body: "err", status: 500 } });
  const caches = new FakeCaches();
  const sw = load({ network: makeNetwork(files), caches });
  await sw.install();
  assert.ok(!(await cachedPaths(caches)).includes("site-base.css"));
  assert.ok((await cachedPaths(caches)).includes("index.html"));

  const retry = makeNetwork(siteFiles());
  await load({ network: retry, caches }).install();
  assert.deepEqual(retry.urls().filter((u) => u !== "sw-manifest.json"), ["site-base.css"]);
});

test("有効化で、開いているページをすぐ制御する", async () => {
  const sw = load({ network: makeNetwork(siteFiles()) });
  await sw.activate();
  assert.equal(sw.flags.claim, 1);
});

/* ---------- データの保存（warm） ---------- */

test("warm でデータを保存し、進み具合と完了を知らせる", async () => {
  const sw = load({ network: makeNetwork(siteFiles()) });
  await sw.install();
  await sw.warm();

  const saved = await cachedPaths(sw.caches);
  assert.ok(saved.includes("data/site.js") && saved.includes("data/elections.js"));

  const statuses = sw.posted.filter((m) => m.type === "offline-status");
  assert.ok(statuses.length >= 2, "途中経過と完了を送る");
  const last = statuses.at(-1);
  assert.equal(last.state, "ready");
  assert.equal(last.done, last.total);
  assert.equal(last.total, 5, "画面3件＋データ2件");
});

test("warm は保存済みを取り直さず、失敗分だけ続きから取る", async () => {
  const caches = new FakeCaches();
  const files = siteFiles(MANIFEST, { "data/elections.js": { body: "err", status: 500 } });
  const first = load({ network: makeNetwork(files), caches });
  await first.install();
  await first.warm();
  assert.equal(first.posted.filter((m) => m.type === "offline-status").at(-1).state, "partial");
  assert.ok((await cachedPaths(caches)).includes("data/site.js"));
  assert.ok(!(await cachedPaths(caches)).includes("data/elections.js"));

  const retry = makeNetwork(siteFiles());
  const second = load({ network: retry, caches });
  await second.warm();
  assert.deepEqual(retry.urls().filter((u) => u !== "sw-manifest.json"), ["data/elections.js"]);
  assert.equal(second.posted.filter((m) => m.type === "offline-status").at(-1).state, "ready");
});

test("1回の保存は時間で区切り、残りがあれば続きを頼む（ブラウザに止められる前に終える）", async () => {
  // 本番では、1回で6〜7分かけたところ、ブラウザが保存の途中でService Workerを止めて92%で止まった
  const data = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`data/f${i}.js`, "x"]));
  const spec = { version: "v1", shell: { "index.html": "a1", "offline.html": "b1" }, data };
  const network = makeNetwork(siteFiles(spec));
  const sw = load({ network, options: { warmBudgetMs: 0 } });
  await sw.install();
  await sw.warm();

  const statuses = sw.posted.filter((m) => m.type === "offline-status");
  const last = statuses.at(-1);
  assert.equal(last.state, "saving", "時間切れで終えたときは、完了にも一部失敗にもしない");
  assert.equal(last.resume, true, "続きを頼んでほしいと知らせる");
  assert.ok(last.done > 2 && last.done < last.total, "少しは進み、全部は終わっていない");

  // 続きを頼むたびに前へ進み、いずれ終わる
  let guard = 0;
  while (sw.posted.filter((m) => m.type === "offline-status").at(-1).state !== "ready" && guard < 20) {
    await sw.warm();
    guard += 1;
  }
  const finalStatus = sw.posted.filter((m) => m.type === "offline-status").at(-1);
  assert.equal(finalStatus.state, "ready");
  assert.equal(finalStatus.done, finalStatus.total);
});

test("先頭の数件が失敗し続けても、後ろのファイルは保存できる（時間切れの続きで飢えない）", async () => {
  const data = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`data/f${i}.js`, "x"]));
  const spec = { version: "v1", shell: { "index.html": "a1", "offline.html": "b1" }, data };
  const broken = Object.fromEntries([0, 1, 2, 3].map((i) => [`data/f${i}.js`, { body: "err", status: 500 }]));
  const network = makeNetwork(siteFiles(spec, broken));
  const sw = load({ network, options: { warmBudgetMs: 0 } });
  await sw.install();
  for (let i = 0; i < 6; i += 1) await sw.warm();

  const saved = await cachedPaths(sw.caches);
  for (let i = 4; i < 12; i += 1) {
    assert.ok(saved.includes(`data/f${i}.js`), `data/f${i}.js が保存される`);
  }
});

test("時間が余っているうちは、続きを頼まず1回で終える", async () => {
  const sw = load({ network: makeNetwork(siteFiles()), options: { warmBudgetMs: 60000 } });
  await sw.install();
  await sw.warm();
  const last = sw.posted.filter((m) => m.type === "offline-status").at(-1);
  assert.equal(last.state, "ready");
  assert.ok(!last.resume);
});

test("データが更新されたときは、変わったファイルだけ取り直す", async () => {
  const caches = new FakeCaches();
  const first = load({ network: makeNetwork(siteFiles()), caches });
  await first.install();
  await first.warm();

  const next = {
    version: "v2",
    shell: MANIFEST.shell,
    data: { ...MANIFEST.data, "data/elections.js": "e2" }
  };
  const net = makeNetwork(siteFiles(next));
  const second = load({ network: net, caches });
  await second.install();
  await second.warm();
  assert.deepEqual(net.urls().filter((u) => u !== "sw-manifest.json"), ["data/elections.js"]);
});

/* ---------- 閲覧（ネットワーク優先） ---------- */

async function installed(overrides = {}) {
  const network = makeNetwork(siteFiles());
  const sw = load({ network, ...overrides });
  await sw.install();
  await sw.warm();
  network.reset();
  return sw;
}

test("つながっているときは最新をネットワークから出し、保存分も更新する", async () => {
  const sw = await installed();
  sw.network.files["index.html"] = "新しい本文";
  const { handled, response } = await sw.fetchEvent(request("index.html", { navigate: true }));
  assert.equal(handled, true);
  assert.equal(await text(response), "新しい本文");

  sw.network.online = false;
  const offline = await sw.fetchEvent(request("index.html", { navigate: true }));
  assert.equal(await text(offline.response), "新しい本文", "保存分が更新されている");
});

test("オフラインなら保存分を出す（検索条件付きのURLでも）", async () => {
  const sw = await installed();
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request("index.html?from=nav#top", { navigate: true }));
  assert.match(await text(response), /本文:index\.html/);
});

test("サイトの入口（末尾スラッシュ）は index.html として扱う", async () => {
  const sw = await installed();
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request("", { navigate: true }));
  assert.match(await text(response), /本文:index\.html/);
});

test("オフラインでデータも保存分から出る", async () => {
  const sw = await installed();
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request("data/elections.js?v=3"));
  assert.match(await text(response), /本文:data\/elections\.js/);
});

test("オフラインで未保存の画面は、案内ページを出す", async () => {
  const sw = await installed();
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request("unknown.html", { navigate: true }));
  assert.match(await text(response), /本文:offline\.html/);
});

test("オフラインで未保存のデータは、503を返す（画面側が失敗を知れる）", async () => {
  const sw = await installed();
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request("data/unknown.js"));
  assert.equal(response.status, 503);
});

test("応答が遅いときは、保存分を先に出す", async () => {
  const sw = await installed({ options: { networkTimeoutMs: 20 } });
  sw.network.hang = true;
  const { response } = await sw.fetchEvent(request("index.html", { navigate: true }));
  assert.match(await text(response), /本文:index\.html/);
});

test("サーバーが5xxを返したら、保存分を出す", async () => {
  const sw = await installed();
  sw.network.files["index.html"] = { body: "障害", status: 503 };
  const { response } = await sw.fetchEvent(request("index.html", { navigate: true }));
  assert.match(await text(response), /本文:index\.html/);
});

test("404などの失敗は保存分を上書きしない", async () => {
  const sw = await installed();
  sw.network.files["data/site.js"] = { body: "無い", status: 404 };
  await sw.fetchEvent(request("data/site.js"));
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request("data/site.js"));
  assert.match(await text(response), /本文:data\/site\.js/);
});

test("sw.js・POST・他サイトへのリクエストには触らない", async () => {
  const sw = await installed();
  assert.equal((await sw.fetchEvent(request("sw.js"))).handled, false);
  assert.equal((await sw.fetchEvent(request("giin.html", { method: "POST" }))).handled, false);
  assert.equal((await sw.fetchEvent(request("x.js", { base: "https://other.test/" }))).handled, false);
});

/* ---------- 会議録全文 ---------- */

const MINUTES = "data/minutes/r06/r06-20240220-honkaigi.js";

test("会議録全文は開いたときに保存し、次からはオフラインでも出る", async () => {
  const sw = await installed();
  sw.network.files[MINUTES] = "会議録の本文";

  const first = await sw.fetchEvent(request(MINUTES));
  assert.equal(await text(first.response), "会議録の本文");
  assert.ok((await cachedPaths(sw.caches, "shinagawa-minutes")).includes(MINUTES));
  assert.ok(!(await cachedPaths(sw.caches)).includes(MINUTES), "画面の保存先には入れない");

  sw.network.online = false;
  const again = await sw.fetchEvent(request(MINUTES));
  assert.equal(await text(again.response), "会議録の本文");
});

test("保存済みの会議録は待たずに出し、裏で最新に取り直す", async () => {
  const sw = await installed();
  sw.network.files[MINUTES] = "版1";
  await sw.fetchEvent(request(MINUTES));

  sw.network.files[MINUTES] = "版2";
  sw.network.hang = false;
  const shown = await sw.fetchEvent(request(MINUTES));
  assert.equal(await text(shown.response), "版1", "まず保存分を出す");

  await new Promise((resolve) => setTimeout(resolve, 20)); // 裏の取り直し
  sw.network.online = false;
  const later = await sw.fetchEvent(request(MINUTES));
  assert.equal(await text(later.response), "版2");
});

test("未保存の会議録をオフラインで開くと、503を返す", async () => {
  const sw = await installed();
  sw.network.online = false;
  const { response } = await sw.fetchEvent(request(MINUTES));
  assert.equal(response.status, 503);
});

test("会議録全文は、画面の保存対象に混ざらない", async () => {
  const files = siteFiles(MANIFEST, { [MINUTES]: "会議録の本文" });
  const network = makeNetwork(files);
  const sw = load({ network });
  await sw.install();
  await sw.warm();
  assert.ok(!network.urls().includes(MINUTES));
});

/* ---------- 取得した本文の検証 ---------- */

test("古いエッジキャッシュの本文は、保存済みとして記録しない", async () => {
  // デプロイ直後は、新しい一覧と古い本文が混ざって届くことがある。
  // 指紋が合わない本文を保存済みにすると、あとで正しい本文が出ても取り直されない。
  const caches = new FakeCaches();
  const stale = siteFiles(MANIFEST, { "data/elections.js": "古い本文" });
  const first = load({ network: makeNetwork(stale), caches });
  await first.install();
  await first.warm();
  assert.ok(!(await cachedPaths(caches)).includes("data/elections.js"), "古い本文を保存している");
  assert.equal(first.posted.filter((m) => m.type === "offline-status").at(-1).state, "partial");

  const fresh = makeNetwork(siteFiles());
  const second = load({ network: fresh, caches });
  await second.warm();
  assert.deepEqual(fresh.urls().filter((u) => u !== "sw-manifest.json"), ["data/elections.js"]);
  assert.equal(second.posted.filter((m) => m.type === "offline-status").at(-1).state, "ready");
});

test("画面の保存でも、指紋が合わない本文は保存しない", async () => {
  const caches = new FakeCaches();
  const stale = siteFiles(MANIFEST, { "site-base.css": "古い本文" });
  await load({ network: makeNetwork(stale), caches }).install();
  assert.ok(!(await cachedPaths(caches)).includes("site-base.css"));
});
