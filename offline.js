/*
 * オフライン対応の画面側。Service Worker（sw.js）の登録と、状態の表示をする。
 * 検査: node --test scripts/offline-page.test.mjs
 *
 *   - 画面を開いたとき sw.js を登録し、つながっていれば保存を始めるよう頼む
 *   - オフライン中は、その旨の帯を出す（保存済みの内容を見ていると分かるように）
 *   - 初めての保存中だけ、進み具合を小さく出す。保存済みのときは何も出さない
 *
 * 登録できない環境では何もしない。
 *   file://（ダブルクリックで開いたとき）・Service Worker 非対応のブラウザ・
 *   別ドメインからの配信（ニュースページ。配信元が違うと登録できない）
 */
(() => {
  "use strict";

  if (window.SHINAGAWA_SITE_BASE) return;
  if (!/^https?:$/.test(location.protocol)) return;
  if (!("serviceWorker" in navigator)) return;

  const DONE_NOTICE_MS = 5000;
  const PARTIAL_NOTICE_MS = 12000;

  /* ---------- 表示 ---------- */

  let styleAdded = false;
  function addStyle() {
    if (styleAdded) return;
    styleAdded = true;
    const style = document.createElement("style");
    style.textContent = `
      [data-offline-banner], [data-offline-progress] {
        position: fixed; z-index: 1000; left: 0; right: 0; margin: 0;
        padding: 8px 16px; font-size: 14px; line-height: 1.5; text-align: center;
        background: #1a1a1c; color: #fff; box-sizing: border-box;
      }
      [data-offline-banner] { top: 0; }
      [data-offline-progress] { bottom: 0; }
      [hidden][data-offline-banner], [hidden][data-offline-progress] { display: none; }
    `;
    document.head.append(style);
  }

  function makeNotice(attribute, role) {
    addStyle();
    const element = document.createElement("p");
    element.setAttribute(attribute, "");
    element.setAttribute("role", role);
    element.setAttribute("aria-live", "polite");
    element.hidden = true;
    document.body.append(element);
    return element;
  }

  let bannerElement = null;
  function showOfflineBanner(offline) {
    if (!offline && !bannerElement) return;
    if (!bannerElement) {
      bannerElement = makeNotice("data-offline-banner", "status");
      bannerElement.textContent = "オフラインです。この端末に保存した内容を表示しています。";
    }
    bannerElement.hidden = !offline;
  }

  let progressElement = null;
  let hideTimer = 0;
  let sawSaving = false;
  function showProgress(text, hideAfterMs) {
    if (!progressElement) progressElement = makeNotice("data-offline-progress", "status");
    progressElement.textContent = text;
    progressElement.hidden = false;
    window.clearTimeout(hideTimer);
    if (hideAfterMs) {
      hideTimer = window.setTimeout(() => { progressElement.hidden = true; }, hideAfterMs);
    }
  }

  // 保存中は、知らせが途絶えていないか見張る。ブラウザに Service Worker を止められると、
  // 何も知らせないまま保存が止まるため（本番で92%のまま進まなくなった）、続きを頼み直す
  const SAVING_WATCHDOG_MS = 20000;
  let watchdogTimer = 0;
  function watchSaving(on) {
    window.clearTimeout(watchdogTimer);
    if (on) {
      watchdogTimer = window.setTimeout(() => {
        requestWarm();
        // 頼み直しても、遅い回線などで知らせがすぐ戻るとは限らない。
        // 完了・一部失敗の知らせが届くまで、見張りを続ける
        watchSaving(true);
      }, SAVING_WATCHDOG_MS);
    }
  }

  function onStatus(status) {
    watchSaving(status.state === "saving");
    if (status.state === "saving") {
      sawSaving = true;
      const percent = status.total ? Math.floor((status.done / status.total) * 100) : 0;
      showProgress(`オフライン用に保存しています… ${percent}%`);
      // 保存側が時間で区切ったとき。続きをすぐ頼む
      if (status.resume) requestWarm();
    } else if (status.state === "ready") {
      // 毎回のページ表示で届く。この表示中に保存を見ていないなら、知らせることが無い
      if (sawSaving) showProgress("オフライン用の保存が完了しました。", DONE_NOTICE_MS);
    } else if (status.state === "partial") {
      showProgress(
        "一部を保存できませんでした（空き容量が足りない可能性があります）。つながったときに続きを保存します。",
        PARTIAL_NOTICE_MS
      );
    }
  }

  /* ---------- 登録と保存の依頼 ---------- */

  navigator.serviceWorker.addEventListener("message", (event) => {
    const data = event.data;
    if (data && data.type === "offline-status") onStatus(data);
  });

  function shouldWarm() {
    if (navigator.onLine === false) return false;
    // 通信量を節約する設定の人には、160MBの保存を勝手に始めない
    const connection = navigator.connection;
    return !(connection && connection.saveData);
  }

  // 登録できたら入る。接続が戻ったときの再開に使う
  let activeRegistration = null;

  function requestWarm() {
    if (activeRegistration && activeRegistration.active && shouldWarm()) {
      activeRegistration.active.postMessage({ type: "warm" });
    }
  }

  window.addEventListener("online", () => {
    showOfflineBanner(false);
    // オフラインで開いた・保存の途中で切れたときの続きを、ページを開き直さなくても始める。
    // 保存済みのものは取り直さないので、頼んでも無駄にならない
    requestWarm();
  });
  window.addEventListener("offline", () => showOfflineBanner(true));
  if (navigator.onLine === false) showOfflineBanner(true);

  const swUrl = new URL("sw.js", (document.currentScript && document.currentScript.src) || location.href);

  navigator.serviceWorker.register(swUrl).then(
    () => navigator.serviceWorker.ready
  ).then((registration) => {
    activeRegistration = registration;
    requestWarm();
  }).catch((error) => {
    // 登録できなくても画面は今までどおり使える
    console.warn("オフライン対応を有効にできませんでした:", error);
  });
})();
