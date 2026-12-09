/*
 * 出典リンクの描画と、公式サイト旧URLの残存を検査します。
 * 実行: node --test scripts/source-link.test.mjs
 *
 * 品川区公式サイトは2026年10月20日のリニューアルで全ページのアドレスが変わり、
 * 旧形式 `https://www.city.shinagawa.tokyo.jp/PC/...` と `/ct/...` が404になりました。
 * 区は後日301リダイレクトを用意しましたが、消えたページには転送がありません。
 * 新サイトに該当ページが無い出典は、URLを落として文言だけを残す方針にしています。
 * そのため各ページは「URLの無い出典」を押せない見た目で描ける必要があります。
 */

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const OLD_URL_PREFIXES = [
  "https://www.city.shinagawa.tokyo.jp/PC/",
  "https://www.city.shinagawa.tokyo.jp/ct/",
];

/**
 * 文字列に含まれる旧URLの件数を数える。
 * 次の2つは押しても404にならないので数えない（区のサイトから消えた意見募集の令和3年度分など）。
 * - Web Archive の保存版URL（https://web.archive.org/web/20240621022203/https://www.city…/PC/…）
 * - 国立国会図書館 WARP の保存版URL（閲覧用 https://warp.ndl.go.jp/web/20260207010251/https://www.city…、再生用 https://warp.ndl.go.jp/20260207/20260206160251/https://www.city…）
 * - 保存版の元URLを記録する "original" 欄（画面ではリンクにしない）
 */
function countOldUrls(text) {
  return OLD_URL_PREFIXES.reduce((total, prefix) => {
    const escaped = prefix.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    const live = new RegExp(`(?<!(?:web\\.archive\\.org|warp\\.ndl\\.go\\.jp)/(?:web/)?(?:\\d{8}/)?\\d{14}(?:id_)?/)(?<!"original": ")${escaped}`, "g");
    return total + (text.match(live) || []).length;
  }, 0);
}

test("旧URLの数え方：保存版URLと元URLの記録は数えない", () => {
  const old = "https://www.city.shinagawa.tokyo.jp/PC/a/b.html";
  assert.equal(countOldUrls(`"url": "${old}"`), 1);
  assert.equal(countOldUrls(`"url": "https://web.archive.org/web/20240621022203/${old}"`), 0);
  assert.equal(countOldUrls(`"original": "${old}"`), 0);
  // 国立国会図書館 WARP の保存版（閲覧用・再生用）も押して開ける
  assert.equal(countOldUrls(`"url": "https://warp.ndl.go.jp/web/20260207010251/${old}"`), 0);
  assert.equal(countOldUrls(`"url": "https://warp.ndl.go.jp/20260207/20260206160251/${old}"`), 0);
  assert.equal(countOldUrls(`<a href="${old}">`), 1);
});

/** HTMLに埋め込まれた名前付き関数を、波かっこを数えて切り出す。 */
function extractFunction(htmlPath, name) {
  const source = readFileSync(new URL(`../${htmlPath}`, import.meta.url), "utf-8");
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `${htmlPath} に function ${name} が見つかりません`);
  let depth = 0;
  let i = source.indexOf("{", start);
  const open = i;
  for (; i < source.length; i += 1) {
    if (source[i] === "{") depth += 1;
    else if (source[i] === "}") {
      depth -= 1;
      if (depth === 0) break;
    }
  }
  assert.ok(i < source.length, `${htmlPath} の ${name} を切り出せませんでした`);
  return source.slice(start, i + 1) + `\nreturn ${name};`;
}

/**
 * esc() を与えて、切り出した描画関数を評価する。
 * 関数が外側の定数を参照している場合は preamble にその行を渡す。
 */
function loadRenderer(htmlPath, name, preamble = "") {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const body = preamble + "\n" + extractFunction(htmlPath, name);
  return new Function("esc", body)(esc);
}

/** HTMLから `const <name> = ...;` の1行を切り出す。 */
function extractConst(htmlPath, name) {
  const source = readFileSync(new URL(`../${htmlPath}`, import.meta.url), "utf-8");
  const line = source.split("\n").find((l) => l.includes(`const ${name} =`));
  assert.ok(line, `${htmlPath} に const ${name} が見つかりません`);
  return line.trim();
}

test("senkyo.html: URLの無い出典は破線のpillになり、リンクにならない", () => {
  const render = loadRenderer("senkyo.html", "sourceLinksHtml");
  const html = render([{ label: "提供された集計表" }]);
  assert.match(html, /pill-plain/);
  assert.doesNotMatch(html, /<a\b/);
});

test("yosan-kessan.html: URLの無い出典をhref無しで描く", () => {
  const pill = loadRenderer("yosan-kessan.html", "pill");
  const html = pill("平成27年度当初予算", undefined, "pill--fiscal");
  assert.doesNotMatch(html, /href="(undefined|null|)"/);
  assert.match(html, /pill-plain/);
});

test("gyosei.html: URLの無い出典をhref無しで描く", () => {
  const linkPill = loadRenderer("gyosei.html", "linkPill", extractConst("gyosei.html", "KIND_LABEL"));
  const html = linkPill({ label: "平成24年度行政評価", kind: "page" });
  assert.doesNotMatch(html, /href="(undefined|null|)"/);
  assert.match(html, /pill-plain/);
});

/**
 * 旧URLの残存検査。自動生成ファイル（data/news-items.js、exports/*.kml）も含めます。
 * ニュースは記事IDがURLから作られるため作り直しが効かず、
 * scripts/repair_news_urls.py で張り替えました。KMLは書き出し直しが要ります。
 */
function assertNoOldUrls(dirPath, matches) {
  const dir = new URL(dirPath, import.meta.url);
  const offenders = [];
  for (const name of readdirSync(dir)) {
    if (!matches(name)) continue;
    const hits = countOldUrls(readFileSync(new URL(name, dir), "utf-8"));
    if (hits > 0) offenders.push(`${name}: ${hits}件`);
  }
  assert.deepEqual(offenders, [], `旧URLが残っています → ${offenders.join(", ")}`);
}

test("data/*.js に公式サイトの旧URLが残っていない", () => {
  assertNoOldUrls("../data/", (name) => name.endsWith(".js"));
});

test("ルートの*.htmlに公式サイトの旧URLが残っていない", () => {
  assertNoOldUrls("../", (name) => name.endsWith(".html"));
});

test("書き出し済みのexportsに公式サイトの旧URLが残っていない", () => {
  assertNoOldUrls("../exports/", (name) => name.endsWith(".kml"));
});

test("収集スクリプトが公式サイトの旧URLを叩いていない", () => {
  // repair_news_urls.py は旧URLを見分けるのが仕事なので、定義として持っています。
  // public_comments_archive.py は消えた旧ページを Web Archive 経由でだけ取得する（区のサイトへは出ない）。
  // kucho_kosaihi_archive.py は区長交際費の旧ページの所在だけを持ち、Web Archive 経由でだけ読まれる。
  const exempt = new Set(["repair_news_urls.py", "public_comments_archive.py", "kucho_kosaihi_archive.py"]);
  assertNoOldUrls(
    "../scripts/",
    (name) => name.endsWith(".py") && !name.startsWith("test_") && !exempt.has(name),
  );
});

// 公式サイトから消えた出典と、その差し替え先。
// 委員会の校正原稿PDFは、正式会議録が公開されると消える。
const REPLACED_SOURCES = [
  ["pdf/2025.10.22gu.pdf", "index.php/100000?Template=document&Id=7191#one"],
  ["pdf/2025.02.26so.pdf", "index.php/100000?Template=document&Id=6971#one"],
  ["contentshozon2026/202604a.pdf", "_res/projects/default_project/_page_/001/005/454/202604a.pdf"],
];

test("消えた出典は、正式な掲載先に差し替えてある", () => {
  for (const path of ["data/civic-sources.js", "docs/data-sources.md"]) {
    const text = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
    for (const [gone, current] of REPLACED_SOURCES) {
      assert.ok(!text.includes(gone), `${path} に消えたURL ${gone} が残っています`);
      assert.ok(text.includes(current), `${path} に差し替え先 ${current} がありません`);
    }
  }
});

// 令和8年5〜6月の校正原稿PDF（日付と会議の略号）と、差し替えた正式会議録の番号。
const R08_REPLACED_DRAFTS = [
  ["2026.05.11bu", 7397],
  ["2026.05.11ke", 7399],
  ["2026.05.11ko", 7401],
  ["2026.05.11ku", 7403],
  ["2026.05.11so", 7405],
  ["2026.05.12kw", 7407],
  ["2026.05.12sd", 7409],
  ["2026.05.13ma", 7411],
  ["2026.05.14gu", 7413],
  ["2026.05.21gu", 7415],
  ["2026.05.26gu", 7417],
  ["2026.05.27gu", 7419],
  ["2026.05.27ko", 7421],
  ["2026.05.27ku", 7423],
  ["2026.05.27r1", 7395],
  ["2026.05.27so", 7425],
  ["2026.06.08bu", 7427],
  ["2026.06.08ke", 7429],
  ["2026.06.08ko", 7431],
  ["2026.06.08ku", 7433],
  ["2026.06.08so", 7435],
  ["2026.06.09kw", 7437],
  ["2026.06.09sd", 7439],
  ["2026.06.10ma", 7441],
  ["2026.06.12gu", 7443],
  ["2026.06.25t1", 7445],
  ["2026.06.26t2", 7447],
];

test("令和8年5〜6月の消えた校正原稿は、正式会議録に差し替えてある", () => {
  const text = readFileSync(new URL("../data/r08.js", import.meta.url), "utf8");
  for (const [draft, id] of R08_REPLACED_DRAFTS) {
    assert.ok(!text.includes(`pdf/${draft}.pdf`), `消えた校正原稿 ${draft} が残っています`);
    assert.ok(text.includes(`Template=document&Id=${id}#one`), `${draft} の差し替え先 Id=${id} がありません`);
  }
});

test("会議録検索システムへのリンクを、校正原稿やPDFと呼ばない", () => {
  const text = readFileSync(new URL("../data/r08.js", import.meta.url), "utf8");
  const wrong = [...text.matchAll(/"label": "([^"]*(?:校正原稿|PDF)[^"]*)",\s*"url": "([^"]*)"/g)]
    .filter(([, , url]) => url.startsWith("#") || url.includes("kaigiroku.city"));
  assert.deepEqual(wrong.map(([, label]) => label), []);
});

test("正式版に差し替えた会議録の一覧は、押す前に PDF ではないと分かる", () => {
  const html = readFileSync(new URL("../kaigiroku.html", import.meta.url), "utf8");
  assert.ok(html.includes('esc(g.linkLabel || "PDFで読む")'), "一覧の項目名をデータで指定できません");
  const data = readFileSync(new URL("../data/r08.js", import.meta.url), "utf8");
  assert.equal(data.split('"linkLabel": "会議録を読む"').length - 1, 2);
});
