// 一般質問の「その後」ページの、CSV保存とURL書き戻しを、shitsumon-sonogo.html の関数そのもので確かめる
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const html = readFileSync(new URL("../shitsumon-sonogo.html", import.meta.url), "utf8");

/** shitsumon-sonogo.html のインライン関数を1つ取り出す（4字下げの閉じ括弧までを本体とする） */
function source(name) {
  const match = html.match(new RegExp(`^    function ${name}\\([\\s\\S]*?\\n    \\}$`, "m"));
  assert.ok(match, `shitsumon-sonogo.html に ${name} がありません`);
  return match[0];
}

const context = vm.createContext({
  URL, URLSearchParams,
  location: { href: "https://example.test/dir/shitsumon-sonogo.html" },
  STATUS_ORDER: ["実施済み", "実施中", "検討中", "未確認"],
});
vm.runInContext("let urlSaveFailed = false; const filters = { member: \"\", meeting: \"\", area: \"\", status: \"\" };", context);
vm.runInContext(["dateLabel", "anchor", "promiseCsvKeys", "promiseCsvRows", "filtersFromQuery", "writeFilterToUrl"].map(source).join("\n"), context);
const plain = (value) => JSON.parse(JSON.stringify(value));

/** 画面の view() と同じ形の値 */
function view(overrides = {}) {
  const item = {
    id: "r06-20240220-v10", title: "いじめ相談弁護士の配置", kind: "代表質問", member: "高橋 伸明",
    meetingName: "令和6年第1回定例会", dateIso: "2024-02-20", sessionId: "r06-20240220-honkaigi", voice: 10, askedAt: 8,
    speaker: "伊崎教育長", quote: "来年度、いじめ相談弁護士を週１回３時間程度配置します。",
    due: { label: "令和7年度", end: "2026-03-31" }, sourceUrl: "https://example.test/official",
    ...overrides.item,
  };
  return { item, area: "教育", status: { key: "unknown", label: "未確認", entries: [], overdue: false }, ...overrides.view };
}

test("CSVの列は、答弁の日付・定例会・議員・種類・件名・政策分野・答弁者・原文・時期・その後・根拠・会議録", () => {
  assert.deepEqual(plain(context.promiseCsvKeys()), [
    "答弁の日付", "定例会", "議員", "質問の種類", "件名", "政策分野", "答弁者", "答弁（会議録の原文）",
    "答弁で述べた時期", "その後の状況", "答弁の時期を過ぎているか", "その後の根拠", "会議録（このサイト）", "公式の会議録検索システム",
  ]);
});

test("CSVの行は、答弁の原文を要約せず、日付を和暦にし、会議録の場所を絶対URLで書く", () => {
  const [row] = plain(context.promiseCsvRows([view()], "2026-01-01"));
  assert.equal(row["答弁の日付"], "令和6年2月20日");
  assert.equal(row["答弁（会議録の原文）"], "来年度、いじめ相談弁護士を週１回３時間程度配置します。");
  assert.equal(row["答弁で述べた時期"], "令和7年度");
  assert.equal(row["会議録（このサイト）"], "https://example.test/dir/kaigiroku.html#plenary-r06-20240220-honkaigi-v0010");
  assert.equal(row["公式の会議録検索システム"], "https://example.test/official");
});

test("「その後」が確かめられていないものは、「未収録」ではなく、そのまま「未確認」と書く", () => {
  const [row] = plain(context.promiseCsvRows([view()], "2026-01-01"));
  assert.equal(row["その後の状況"], "未確認");
  assert.equal(row["その後の根拠"], "公式資料で確かめられていません");
});

test("答弁の時期を過ぎているかは、期限の日と今日を比べて決め、「その後」の根拠の有無に左右されない", () => {
  const entries = [{ stage: "開設準備", progress: "検討中", text: "x", source: { label: "シート", url: "https://example.test/s.pdf", locator: "1頁" } }];
  // 画面の status.overdue は、根拠がある答弁では常に false になる。CSVはそれを使わない
  const withEvidence = view({ view: { status: { key: "planning", label: "検討中", entries, overdue: false } } });
  const unconfirmed = view();
  const past = plain(context.promiseCsvRows([withEvidence, unconfirmed], "2026-12-11"));
  assert.deepEqual(past.map((row) => row["答弁の時期を過ぎているか"]), ["過ぎている", "過ぎている"]);
  const before = plain(context.promiseCsvRows([withEvidence, unconfirmed], "2026-01-01"));
  assert.deepEqual(before.map((row) => row["答弁の時期を過ぎているか"]), ["過ぎていない", "過ぎていない"]);
  // 期限の最終日そのものは、まだ過ぎていない
  const [lastDay] = plain(context.promiseCsvRows([unconfirmed], "2026-03-31"));
  assert.equal(lastDay["答弁の時期を過ぎているか"], "過ぎていない");
  // 期限の日が決められない答弁は、推測しない
  const [noEnd] = plain(context.promiseCsvRows([view({ item: { due: { label: "令和7年度中" } } })], "2026-12-11"));
  assert.equal(noEnd["答弁の時期を過ぎているか"], "判定できません");
});

test("根拠があるものは、段階・進み具合・出典の名前と場所とURLを書く", () => {
  const entries = [{
    stage: "開設準備", progress: "検討中", text: "準備の段階まで。",
    source: { label: "令和7年度事務事業評価シート", url: "https://example.test/sheet.pdf#page=20", locator: "20頁" },
  }];
  const [row] = plain(context.promiseCsvRows([view({ view: { status: { key: "planning", label: "検討中", entries, overdue: false } } })]));
  assert.equal(row["その後の状況"], "検討中");
  assert.match(row["その後の根拠"], /開設準備：検討中/);
  assert.match(row["その後の根拠"], /令和7年度事務事業評価シート 20頁/);
  assert.match(row["その後の根拠"], /https:\/\/example\.test\/sheet\.pdf#page=20/);
});

test("時期が述べられていない答弁と、項目が欠けた答弁は、書き分けて「未収録」を使う", () => {
  const [noDue] = plain(context.promiseCsvRows([view({ item: { due: null } })], "2026-12-11"));
  assert.equal(noDue["答弁で述べた時期"], "述べられていません");
  assert.equal(noDue["答弁の時期を過ぎているか"], "判定できません");
  const [bare] = plain(context.promiseCsvRows([view({ item: { speaker: "", title: "" } })]));
  assert.equal(bare["答弁者"], "未収録");
  assert.equal(bare["件名"], "未収録");
});

test("CSVの行は、渡された順のまま出す", () => {
  const rows = plain(context.promiseCsvRows([view({ item: { title: "二番" } }), view({ item: { title: "一番" } })]));
  assert.deepEqual(rows.map((row) => row["件名"]), ["二番", "一番"]);
});

test("URLの条件は、収録されている値だけを取り込み、無い値は無視する", () => {
  const views = [view(), view({ item: { member: "別 議員", meetingName: "令和7年第1回定例会" }, view: { area: "福祉" } })];
  const filters = plain(context.filtersFromQuery("?member=%E5%88%A5%20%E8%AD%B0%E5%93%A1&area=%E7%A6%8F%E7%A5%89&status=%E6%9C%AA%E7%A2%BA%E8%AA%8D&meeting=%E5%AD%98%E5%9C%A8%E3%81%97%E3%81%AA%E3%81%84", views));
  assert.deepEqual(filters, { member: "別 議員", meeting: "", area: "福祉", status: "未確認" });
  assert.deepEqual(plain(context.filtersFromQuery("", views)), { member: "", meeting: "", area: "", status: "" });
});

test("URLへ書き戻せない環境では、絞り込みは続けつつ、保存できなかったことを知らせる", () => {
  const history = { replaceState: () => { throw new DOMException("x", "SecurityError"); } };
  Object.assign(context, {
    history, location: { href: "https://example.test/dir/shitsumon-sonogo.html", pathname: "/dir/shitsumon-sonogo.html", hash: "" },
    CIVIC: { filterQuery: () => "?status=x" },
  });
  context.writeFilterToUrl();
  assert.equal(vm.runInContext("urlSaveFailed", context), true);
  // 書き戻せたら、知らせを消す
  context.history = { replaceState: () => {} };
  context.writeFilterToUrl();
  assert.equal(vm.runInContext("urlSaveFailed", context), false);
  // 画面には、知らせの文が出る場所がある
  assert.match(html, /urlSaveFailed \? `<span class="url-note"/);
  assert.match(html, /アドレス欄に保存できませんでした/);
});

test("ページは、絞り込みをURLへ書き戻し、CSVで保存できる。書き戻しは失敗しても止まらない", () => {
  assert.match(html, /data-csv/);
  assert.match(html, /promiseCsvRows\(/);
  assert.match(html, /CIVIC\.download\(/);
  assert.match(html, /filtersFromQuery\(location\.search/);
  assert.match(html, /try \{\s*history\.replaceState\(/);
});
