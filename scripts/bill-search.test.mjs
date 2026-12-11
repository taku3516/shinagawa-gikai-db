import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 横断検索で、議案を付託先の委員会名から引けるようにする。
// 付託先は審議経過（civic-sources.js）の「委員会付託」の記録から取り出す。
const context = createContext({ window: {} });
const load = path => runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
load("data/civic-sources.js");
assert.ok(existsSync(new URL("../kensaku-bills.js", import.meta.url)), "kensaku-bills.js がありません");
load("kensaku-bills.js");
const { SHINAGAWA_BILL_SEARCH: vmSearch, SHINAGAWA_CIVIC_SOURCES: sources } = context.window;
// vm の中で作った配列は別の realm なので、比べる前に JSON で通常の値へ直す
const committees = detail => JSON.parse(JSON.stringify(vmSearch.committees(detail)));
const referral = label => ({ timeline: [{ stage: "上程", label: "本会議で上程" }, { stage: "委員会付託", label }] });

test("「〇〇委員会へ付託」から委員会名を取り出す", () => {
  assert.deepEqual(committees(referral("厚生委員会へ付託")), ["厚生委員会"]);
  assert.deepEqual(committees(referral("区民委員会へ付託")), ["区民委員会"]);
});

test("特別委員会を設置して付託した場合も、特別委員会の名前を取り出す", () => {
  assert.deepEqual(committees(referral("街づくり特別委員会を設置し付託")), ["街づくり特別委員会"]);
  assert.deepEqual(committees(referral("決算特別委員会を設置し審査を付託")), ["決算特別委員会"]);
  assert.deepEqual(committees(referral("予算特別委員会へ付託")), ["予算特別委員会"]);
});

test("委員会に付託せず直ちに採決した議案は、付託先なしにする", () => {
  assert.deepEqual(committees(referral("本会議で直ちに採決")), []);
});

test("付託の記録が無い、または審議経過が無い議案は空にする", () => {
  assert.deepEqual(committees({ timeline: [{ stage: "上程", label: "総務委員会の報告を受けて上程" }] }), []);
  assert.deepEqual(committees({}), []);
  assert.deepEqual(committees(undefined), []);
});

test("付託の記録以外の段階にある委員会名は拾わず、重複は1つにまとめる", () => {
  const detail = { timeline: [
    { stage: "委員会付託", label: "総務委員会へ付託" },
    { stage: "審査", label: "総務委員会で審査・採決" },
    { stage: "委員会付託", label: "総務委員会へ付託" }
  ] };
  assert.deepEqual(committees(detail), ["総務委員会"]);
});

test("実データ: 平成22年第1回臨時会の第50号議案は厚生委員会、第51号議案は付託なし", () => {
  const details = sources.billDetails;
  assert.deepEqual(committees(details["h22-1r:第50号議案"]), ["厚生委員会"]);
  assert.deepEqual(committees(details["h22-1r:第51号議案"]), []);
});

test("実データ: 付託の記録がある議案のほとんどで、委員会名を取り出せる", () => {
  const referred = Object.values(sources.billDetails).filter(detail => (detail.timeline || []).some(step => step.stage === "委員会付託" && /委員会/.test(step.label)));
  const found = referred.filter(detail => committees(detail).length);
  assert.ok(referred.length > 2000, `付託の記録 ${referred.length}件`);
  assert.ok(found.length / referred.length > 0.99, `取り出せたのは ${found.length}/${referred.length}件`);
});

test("横断検索の議案の項目は、付託先を見出し行と検索の対象に含める", () => {
  const page = readFileSync(new URL("../kensaku.html", import.meta.url), "utf8");
  assert.match(page, /<script src="kensaku-bills\.js"><\/script>/);
  assert.match(page, /SHINAGAWA_BILL_SEARCH\.committees\(/);
});

// 審査した会議の日付と、本会議で直ちに採決したことでも引けるようにする（data/bill-search.js の索引を読む）。
load("data/bill-search.js");
const index = context.window.SHINAGAWA_BILL_SEARCH_INDEX;
const reviews = (data, key) => JSON.parse(JSON.stringify(vmSearch.reviews(data, key)));
const sample = {
  committees: ["区民委員会", "総務委員会"],
  bills: { "a:第1号議案": [[0, "2026-02-20"], [1, "2026-02-24"], [1, "2026-03-02"]] },
  immediate: ["a:第2号議案"]
};

test("審査した委員会名と、会議の日付を和暦でなく「2026年2月24日」の形で取り出す", () => {
  const r = reviews(sample, "a:第1号議案");
  assert.deepEqual(r.committees, ["区民委員会", "総務委員会"]);
  assert.deepEqual(r.dates, ["2026年2月20日", "2026年2月24日", "2026年3月2日"]);
  assert.equal(r.immediate, false);
});

test("本会議で直ちに採決した議案は、審査の委員会なしで、その旨を返す", () => {
  const r = reviews(sample, "a:第2号議案");
  assert.deepEqual(r, { committees: [], dates: [], immediate: true });
});

test("索引に無い議案や、索引が読めないときは、何も足さない", () => {
  const none = { committees: [], dates: [], immediate: false };
  assert.deepEqual(reviews(sample, "z:第9号議案"), none);
  assert.deepEqual(reviews(undefined, "a:第1号議案"), none);
  assert.deepEqual(reviews({ bills: { x: [[5, "2020-01-01"]] }, committees: [] }, "x"), { committees: [], dates: ["2020年1月1日"], immediate: false });
});

test("実データ: 付託先ありの議案の大半に、審査の会議の日付が付く", () => {
  const withReferral = Object.entries(sources.billDetails).filter(([, d]) => committees(d).length);
  const found = withReferral.filter(([key]) => reviews(index, key).dates.length);
  assert.ok(found.length / withReferral.length > 0.7, `日付が付いたのは ${found.length}/${withReferral.length}件`);
});

test("実データ: 直ちに採決した議案は274件、令和8年第1回定例会の第10号議案は総務委員会の審査日を持つ", () => {
  assert.equal(index.immediate.length, 274);
  const r = reviews(index, "r08-1t:第10号議案");
  assert.ok(r.committees.includes("総務委員会"), JSON.stringify(r));
  assert.ok(r.dates.includes("2026年2月24日"), JSON.stringify(r));
});
