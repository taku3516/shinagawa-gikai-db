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

const context = vm.createContext({});
vm.runInContext(["esc", "historyHtml", "committeesHtml", "referredCommittee", "examinedCommittees"].map(source).join("\n"), context);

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
  assert.equal(context.examinedCommittees({ ...officialOnly, committeeNames: ["建設委員会", "文教委員会"] }), "建設委員会・文教委員会");
});
