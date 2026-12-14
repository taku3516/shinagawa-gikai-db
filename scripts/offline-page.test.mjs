/*
 * offline.js（画面側）の検査です。
 * 実行: node --test scripts/offline-page.test.mjs
 *
 * Service Worker の登録、オフライン中の表示、保存の進み具合の表示を確かめる。
 * 登録できない環境（file://・別ドメインの配信・古いブラウザ）では何もしない。
 */

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const SOURCE = readFileSync(new URL("../offline.js", import.meta.url), "utf-8");
const SCRIPT_URL = "https://example.test/site/offline.js";

/** 要素の代わり。表示の切り替えに使う項目だけ持つ */
function fakeElement(tag) {
  return {
    tag, hidden: false, textContent: "", attributes: {}, children: [],
    setAttribute(name, value) { this.attributes[name] = value; },
    append(child) { this.children.push(child); }
  };
}

/**
 * offline.js を偽のブラウザ環境で読み込む。
 * options: protocol / siteBase / serviceWorker(false で非対応) / online / saveData / registerError
 */
function load(options = {}) {
  const {
    protocol = "https:", siteBase, serviceWorker = true, online = true,
    saveData = false, registerError = null
  } = options;
  const listeners = { window: {}, worker: {} };
  const created = [];
  const posts = [];
  const registered = [];
  const warnings = [];
  const timers = [];

  const registration = {
    active: { postMessage: (message) => posts.push(message) }
  };
  const navigator = {
    onLine: online,
    connection: { saveData },
    ...(serviceWorker ? {
      serviceWorker: {
        register: async (url) => {
          registered.push(String(url));
          if (registerError) throw registerError;
          return registration;
        },
        ready: Promise.resolve(registration),
        addEventListener: (type, handler) => { listeners.worker[type] = handler; }
      }
    } : {})
  };
  const body = fakeElement("body");
  const document = {
    currentScript: { src: SCRIPT_URL },
    head: fakeElement("head"),
    body,
    createElement: (tag) => { const el = fakeElement(tag); created.push(el); return el; }
  };
  const window = {
    SHINAGAWA_SITE_BASE: siteBase,
    addEventListener: (type, handler) => { listeners.window[type] = handler; },
    setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; },
    clearTimeout: (id) => { if (timers[id - 1]) timers[id - 1].cleared = true; }
  };
  const console = { warn: (...args) => warnings.push(args.join(" ")) };

  new Function("window", "navigator", "document", "location", "console", SOURCE)(
    window, navigator, document, { protocol, href: "https://example.test/site/index.html" }, console
  );
  return { window, listeners, created, posts, registered, warnings, body, navigator, timers };
}

const flush = () => new Promise((resolve) => setImmediate(resolve));
const banner = (env) => env.created.find((el) => el.attributes["data-offline-banner"] !== undefined);
const progress = (env) => env.created.find((el) => el.attributes["data-offline-progress"] !== undefined);

test("sw.js を、このスクリプトと同じ場所から登録する", async () => {
  const env = load();
  await flush();
  assert.deepEqual(env.registered, ["https://example.test/site/sw.js"]);
});

test("file:// では登録しない（ダブルクリックで開いても動く）", async () => {
  const env = load({ protocol: "file:" });
  await flush();
  assert.deepEqual(env.registered, []);
});

test("別ドメインから配信されているとき（ニュースページ）は登録しない", async () => {
  const env = load({ siteBase: "https://taku3516.github.io/shinagawa-gikai-db/" });
  await flush();
  assert.deepEqual(env.registered, []);
});

test("Service Worker 非対応のブラウザでも、エラーにならない", async () => {
  assert.doesNotThrow(() => load({ serviceWorker: false }));
});

test("登録に失敗しても画面は止めず、記録だけ残す", async () => {
  const env = load({ registerError: new Error("SecurityError") });
  await flush();
  assert.equal(env.warnings.length, 1);
  assert.match(env.warnings[0], /オフライン/);
});

test("つながっていれば、保存を始めるよう頼む", async () => {
  const env = load();
  await flush();
  assert.deepEqual(env.posts, [{ type: "warm" }]);
});

test("通信量を節約する設定のときは、保存を始めない", async () => {
  const env = load({ saveData: true });
  await flush();
  assert.deepEqual(env.posts, []);
});

test("オフライン中は、保存を始めようとしない", async () => {
  const env = load({ online: false });
  await flush();
  assert.deepEqual(env.posts, []);
});

test("オフラインで開いたときは、その旨の帯を出す", async () => {
  const env = load({ online: false });
  await flush();
  assert.equal(banner(env).hidden, false);
  assert.match(banner(env).textContent, /オフライン/);
  assert.equal(banner(env).attributes.role, "status");
});

test("オンラインの間は帯を出さず、切り替わりに追従する", async () => {
  const env = load();
  await flush();
  assert.ok(!banner(env) || banner(env).hidden === true);

  env.listeners.window.offline();
  assert.equal(banner(env).hidden, false);
  env.listeners.window.online();
  assert.equal(banner(env).hidden, true);
});

test("保存の進み具合を表示し、完了で知らせる", async () => {
  const env = load();
  await flush();

  env.listeners.worker.message({ data: { type: "offline-status", state: "saving", done: 40, total: 100 } });
  assert.equal(progress(env).hidden, false);
  assert.match(progress(env).textContent, /40%/);

  env.listeners.worker.message({ data: { type: "offline-status", state: "ready", done: 100, total: 100 } });
  assert.match(progress(env).textContent, /完了/);
});

test("一部を保存できなかったときは、その旨を出す", async () => {
  const env = load();
  await flush();
  env.listeners.worker.message({ data: { type: "offline-status", state: "partial", done: 90, total: 100 } });
  assert.equal(progress(env).hidden, false);
  assert.match(progress(env).textContent, /一部/);
});

test("関係のないメッセージと、保存済みで変化のない完了は表示を増やさない", async () => {
  const env = load();
  await flush();
  env.listeners.worker.message({ data: { type: "something-else" } });
  assert.ok(!progress(env));
  // 毎回のページ表示で「ready」が届く。保存済みのときは何も出さない
  env.listeners.worker.message({ data: { type: "offline-status", state: "ready", done: 100, total: 100 } });
  assert.ok(!progress(env));
});

test("オフラインで開いたあと接続が戻ったら、保存を始めるよう頼む", async () => {
  const env = load({ online: false });
  await flush();
  assert.deepEqual(env.posts, []);

  env.navigator.onLine = true;
  env.listeners.window.online();
  assert.deepEqual(env.posts, [{ type: "warm" }]);
});

test("保存の途中で切れたあとも、接続が戻れば続きを頼む", async () => {
  const env = load();
  await flush();
  env.posts.length = 0;
  env.listeners.worker.message({ data: { type: "offline-status", state: "partial", done: 90, total: 100 } });

  env.listeners.window.offline();
  env.navigator.onLine = true;
  env.listeners.window.online();
  assert.deepEqual(env.posts, [{ type: "warm" }]);
});

test("接続が戻っても、通信量を節約する設定のときは頼まない", async () => {
  const env = load({ online: false, saveData: true });
  await flush();
  env.navigator.onLine = true;
  env.listeners.window.online();
  assert.deepEqual(env.posts, []);
});

/* ---------- 各ページへの組み込み ---------- */

import { readdirSync } from "node:fs";

const ROOT = new URL("../", import.meta.url);
const pages = readdirSync(ROOT).filter((name) => name.endsWith(".html"));

test("共通メニューを読み込む全ページが、offline.js も読み込む", () => {
  // 1ページでも抜けると、そのページだけオフラインで開けない。
  const missing = pages.filter((name) => {
    const html = readFileSync(new URL(name, ROOT), "utf-8");
    return html.includes('src="site-nav.js"') && !html.includes('src="offline.js"');
  });
  assert.deepEqual(missing, []);
});

test("オフライン用の案内ページがある", () => {
  // 保存していない画面をオフラインで開いたときに、sw.js が出す。
  assert.ok(pages.includes("offline.html"));
  const html = readFileSync(new URL("offline.html", ROOT), "utf-8");
  assert.match(html, /オフライン/);
  assert.match(html, /href="index\.html"/);
});

test("保存側から「続きを頼む」と知らされたら、すぐ続きを頼む", async () => {
  const env = load();
  await flush();
  env.posts.length = 0;
  env.listeners.worker.message({ data: { type: "offline-status", state: "saving", done: 50, total: 100, resume: true } });
  assert.deepEqual(env.posts, [{ type: "warm" }]);
});

test("保存中に知らせが途絶えたら、止められたとみて続きを頼む", async () => {
  const env = load();
  await flush();
  env.posts.length = 0;
  env.listeners.worker.message({ data: { type: "offline-status", state: "saving", done: 50, total: 100 } });
  const watchdog = env.timers.filter((t) => !t.cleared).at(-1);
  assert.ok(watchdog && watchdog.ms >= 10000 && watchdog.ms <= 60000, "10〜60秒の見張りを置く");
  assert.deepEqual(env.posts, [], "知らせが続いている間は頼まない");

  watchdog.fn();
  assert.deepEqual(env.posts, [{ type: "warm" }]);
});

test("完了したら、見張りを外す", async () => {
  const env = load();
  await flush();
  env.listeners.worker.message({ data: { type: "offline-status", state: "saving", done: 50, total: 100 } });
  const watchdog = env.timers.filter((t) => !t.cleared).at(-1);
  env.listeners.worker.message({ data: { type: "offline-status", state: "ready", done: 100, total: 100 } });
  assert.ok(watchdog.cleared, "完了で見張りを止める");
});

test("見張りが頼み直したあとも、知らせが戻るまで見張りを続ける", async () => {
  const env = load();
  await flush();
  env.listeners.worker.message({ data: { type: "offline-status", state: "saving", done: 50, total: 100 } });
  const first = env.timers.filter((t) => !t.cleared).at(-1);
  env.posts.length = 0;

  first.fn();
  assert.deepEqual(env.posts, [{ type: "warm" }]);
  const second = env.timers.filter((t) => !t.cleared).at(-1);
  assert.notEqual(second, first, "頼み直したあとも、次の見張りが置かれる");
  second.fn();
  assert.deepEqual(env.posts, [{ type: "warm" }, { type: "warm" }]);
});
