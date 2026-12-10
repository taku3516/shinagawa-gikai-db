// 請願・陳情の詳細画面の案内文を、seigan.html の関数そのもので確かめる
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const html = readFileSync(new URL("../seigan.html", import.meta.url), "utf8");

/** seigan.html のインライン関数を1つ取り出す（4字下げの閉じ括弧までを本体とする） */
function source(name) {
  const match = html.match(new RegExp(`^    function ${name}\\([\\s\\S]*?\\n    \\}$`, "m"));
  assert.ok(match, `seigan.html に ${name} がありません`);
  return match[0];
}

// 一覧カードが呼ぶ、この検査に関係しない関数は空の代わりを置く
const context = vm.createContext({ itemResultLabel: () => "", afterTagHtml: () => "" });
vm.runInContext(["esc", "historyHtml", "committeesHtml", "referredCommittee", "reviewUnconfirmed", "examinedCommittees",
  "meetingLine", "petitionCardHtml"].map(source).join("\n"), context);

const reference = {
  status: "参考送付",
  history: [],
  committees: [],
  official: { note: "総務委員会へ参考送付", reference: true },
};
const officialOnly = { status: "継続審査", history: [], committees: [], official: {} };

test("参考送付の案件には、委員会の審査がないことを示し、会議録検索へ案内しない", () => {
  const text = context.committeesHtml(reference);
  assert.match(text, /参考送付/);
  assert.match(text, /委員会での審査はありません/);
  assert.doesNotMatch(text, /収録データの中にありません|会議録検索/);
});

test("参考送付の案件の審査経過は、未収録ではなく無いと示す", () => {
  const text = context.historyHtml(reference);
  assert.match(text, /参考送付/);
  assert.doesNotMatch(text, /未収録/);
});

test("付託された案件で委員会に結べないものは、これまでどおり会議録検索へ案内する", () => {
  assert.match(context.committeesHtml(officialOnly), /会議録検索システム/);
  assert.match(context.historyHtml(officialOnly), /未収録/);
});

test("付託委員会は、台帳に正式名があればそれを表示する", () => {
  assert.equal(context.referredCommittee({ committee: "オリパラ", committeeName: "オリンピック・パラリンピック推進特別委員会" }),
    "オリンピック・パラリンピック推進特別委員会");
  assert.equal(context.referredCommittee({ committee: "建設" }), "建設委員会");
});

test("審査した委員会の欄は、参考送付では「なし」と示す", () => {
  assert.equal(context.examinedCommittees({ ...reference, committeeNames: [] }), "なし（参考送付）");
  assert.equal(context.examinedCommittees({ ...officialOnly, committeeNames: [] }), "収録データからは特定できていません");
  assert.equal(context.examinedCommittees({ ...officialOnly, committees: [{}], committeeNames: ["建設委員会", "文教委員会"] }),
    "建設委員会・文教委員会");
});

/** 詳細画面の「請願・陳情のその後」欄を、画面と同じ読み込み順で組み立てる */
function followupSection(item, followup) {
  const page = vm.createContext({ window: {}, location: { search: "" }, document: {}, URLSearchParams });
  for (const path of ["civic-data.js", "civic-content.js", "data/civic-sources.js", "civic-ui.js", "civic-legislation.js"]) {
    vm.runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), page, { filename: path });
  }
  if (followup) page.window.SHINAGAWA_CIVIC_SOURCES.petitionFollowup[item.id] = followup;
  return page.window.SHINAGAWA_LEGISLATION.petition(item);
}

test("参考送付の「その後」欄は、議決が無いことを示し、未収録の表を出さない", () => {
  const text = followupSection({ id: "p-test", kind: "陳情", status: "参考送付", latestResult: "" });
  assert.match(text, /参考送付のため、議会の議決はありません/);
  assert.doesNotMatch(text, /議決結果は上の審査経過|行政による対応|未収録/);
});

test("付託された案件の「その後」欄は、これまでどおりの表を出す", () => {
  const text = followupSection({ id: "p-test", kind: "陳情", status: "審議終了", latestResult: "不採択" });
  assert.match(text, /議決結果は上の審査経過/);
  assert.match(text, /行政による対応/);
});

test("参考送付でも対応の記録があれば表を出し、議決の案内はしない", () => {
  const text = followupSection({ id: "p-test", kind: "陳情", status: "参考送付", latestResult: "" },
    [{ stage: "行政による対応", date: "2026-01-01", text: "区が回答した", source: { label: "出典", url: "https://example.invalid/" } }]);
  assert.match(text, /区が回答した/);
  assert.doesNotMatch(text, /議決結果は上の審査経過/);
});

// 付託されたが、会議録にも公式の委員会審査結果にも審査が無い案件
const unconfirmed = {
  id: "p-h31-c5", status: "審議未了", history: [{}], committees: [], committeeNames: ["厚生委員会"],
  meetingCount: 1, firstMeetingLabel: "平成31年第1回定例会", exchangeCount: 0,
};

test("審査を確認できない案件は、付託先を「審査した委員会」として出さない", () => {
  assert.equal(context.examinedCommittees(unconfirmed), "確認できていません（付託先：厚生委員会）");
  const card = context.petitionCardHtml(unconfirmed);
  assert.match(card, /平成31年第1回定例会に付託/);
  assert.match(card, /付託先：厚生委員会（委員会の審査は確認できていません）/);
  assert.doesNotMatch(card, /定例会で審査|委員会審査：/);
});

test("公式の委員会審査結果がある案件と、会議録に結べた案件は、これまでどおり表示する", () => {
  const official = { ...unconfirmed, official: { committeeResult: "継続審査" } };
  const linked = { ...unconfirmed, committees: [{}] };
  for (const item of [official, linked]) {
    assert.equal(context.examinedCommittees(item), "厚生委員会");
    assert.match(context.petitionCardHtml(item), /定例会で審査<br \/>委員会審査：厚生委員会/);
  }
});

test("参考送付の一覧カードは、審査したと書かない", () => {
  const card = context.petitionCardHtml({ ...reference, id: "p-r08-c5", committeeNames: [], meetingCount: 0,
    firstMeetingLabel: "公式ページのみ", exchangeCount: 0 });
  assert.match(card, /参考送付（委員会の審査と議決はありません）/);
  assert.doesNotMatch(card, /公式ページのみ|で審査/);
});

test("定例会の記録が無い付託案件は、付託日を審査日のように書かない", () => {
  const item = { id: "p-r08-s9", status: "審議終了", committees: [{}], committeeNames: ["建設委員会"], meetingCount: 0,
    firstMeetingLabel: "令和8年10月23日", exchangeCount: 0, official: { referredDate: "令和8年10月23日" } };
  const card = context.petitionCardHtml(item);
  assert.match(card, /令和8年10月23日に付託<br \/>委員会審査：建設委員会/);
  assert.doesNotMatch(card, /日で審査/);
  // 付託日も分からなければ、日付の代わりの言葉に「付託」を付けない
  const unknown = context.petitionCardHtml({ ...item, firstMeetingLabel: "公式ページのみ", official: {} });
  assert.match(unknown, /公式ページの掲載のみ/);
  assert.doesNotMatch(unknown, /公式ページのみに付託|公式ページのみで審査/);
});

test("審査の経過には、定例会の公式資料と、その案件の会議録だけを出す", () => {
  const meetings = { "h13-4t": { name: "平成13年第4回定例会", links: [{ label: "公式資料を見る", url: "https://example.test/a" }] } };
  context.meetingOf = id => meetings[id];
  context.linkPill = link => `[${link.label}]`;
  context.resultLabel = result => result;
  const text = context.historyHtml({
    status: "審議終了", title: "件名",
    history: [{ meetingId: "h13-4t", result: "不採択", links: [{ label: "文教委員会の会議録", url: "https://example.test/m" }] }],
  });
  assert.match(text, /\[公式資料を見る\]\[文教委員会の会議録\]/);
});

test("詳細の「公式資料」欄にも、その案件の会議録を並べる", () => {
  assert.match(source("renderDetail"), /\.\.\.\(meeting\.links \|\| \[\]\), \.\.\.\(entry\.links \|\| \[\]\)/);
});

test("「公式資料」欄は、会議録に会議録の名前を付けて公式資料と区別する", () => {
  vm.runInContext(source("officialLinkLabel"), context);
  const meeting = { name: "平成30年第1回臨時会" };
  assert.equal(context.officialLinkLabel(meeting, { type: "official" }), "平成30年第1回臨時会の公式資料");
  assert.equal(context.officialLinkLabel(meeting, { type: "minutes", label: "5月29日の本会議会議録を読む" }),
    "平成30年第1回臨時会：5月29日の本会議会議録を読む");
  // 名前の無い会議録は、これまでの名前にする
  assert.equal(context.officialLinkLabel(meeting, { type: "minutes" }), "平成30年第1回臨時会の公式資料");
  assert.match(source("renderDetail"), /label: officialLinkLabel\(meeting, link\)/);
});

test("委員会の絞り込みは、付託先だけの案件も含むことが分かる名前にする", () => {
  // 審査を確認できない付託案件も選べるので、「審査した委員会」とは呼ばない
  assert.match(html, /<label for="f-committee">付託・審査した委員会<\/label>/);
});

// ---- 絞り込み結果のCSV保存 ----
const csvContext = vm.createContext({
  // 画面と同じ。「その後」は、採択された請願だけに付く
  afterOf: (item) => (item.kind === "請願" && item.latestResult === "採択" ? { label: item.afterLabel || "未確認" } : null),
  location: { origin: "https://example.test", pathname: "/dir/seigan.html" },
});
vm.runInContext(["itemResultLabel", "petitionCsvKeys", "petitionCsvRows"].map(source).join("\n"), csvContext);
const plainJson = (value) => JSON.parse(JSON.stringify(value));

test("CSVの列は、受理番号・種別・件名・受理年・議決結果・付託委員会・その後・審査・詳細ページ", () => {
  assert.deepEqual(plainJson(csvContext.petitionCsvKeys()),
    ["受理番号", "種別", "件名", "受理年", "議決結果", "付託委員会", "その後", "審査した定例会", "詳細ページ"]);
});

test("CSVの行は、収録されていない項目を空ではなく「未収録」と書く", () => {
  const item = {
    id: "p-1", numberLabel: "令和8年請願第1号", kind: "請願", title: "件名", acceptedYear: "令和8年",
    latestResult: "採択", committeeNames: ["文教委員会", "総務委員会"], afterLabel: "実施中",
    meetingCount: 2, firstMeetingLabel: "第1回定例会", latestMeetingLabel: "第2回定例会",
  };
  const [row] = plainJson(csvContext.petitionCsvRows([item]));
  assert.equal(row["受理番号"], "令和8年請願第1号");
  assert.equal(row["付託委員会"], "文教委員会・総務委員会");
  assert.equal(row["その後"], "実施中");
  assert.equal(row["審査した定例会"], "第1回定例会 → 第2回定例会（2回）");
  assert.equal(row["詳細ページ"], "https://example.test/dir/seigan.html#p-1");

  const [bare] = plainJson(csvContext.petitionCsvRows([{ id: "p-2", numberLabel: "", kind: "陳情", title: "", committeeNames: [] }]));
  assert.equal(bare["受理番号"], "未収録");
  assert.equal(bare["件名"], "未収録");
  assert.equal(bare["受理年"], "未収録");
  assert.equal(bare["議決結果"], "結果未収録");
  assert.equal(bare["付託委員会"], "未収録");
  // 「その後」は採択された請願だけの区分。陳情や不採択は、確認できなかったのではなく対象外なので、未収録とは書かない
  assert.equal(bare["その後"], "対象外（採択された請願のみ）");
  const [rejected] = plainJson(csvContext.petitionCsvRows([{ id: "p-3", kind: "請願", latestResult: "不採択", committeeNames: [] }]));
  assert.equal(rejected["その後"], "対象外（採択された請願のみ）");
});

test("請願一覧は、いまの絞り込みをCSVで保存でき、URLへの書き戻しは失敗しても止まらない", () => {
  assert.match(html, /id="f-csv"/);
  assert.match(html, /petitionCsvRows\(/);
  assert.match(html, /const civic = window\.SHINAGAWA_CIVIC;[\s\S]{0,200}civic\.download\(/);
  assert.match(html, /try \{\s*history\.replaceState\(null, "", `\$\{location\.pathname\}\$\{query/);
  assert.match(html, /try \{\s*history\.replaceState\(null, "", location\.pathname\);\s*\} catch/);
});
