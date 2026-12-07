// 賛否の分析（civic.voteAnalysis）の検査。
// 集計仕様（出席・欠席・退席・除斥・議長の扱い、会派方針の定義、全会一致率）を、手計算できる小さな表で確かめ、
// 実データでは別の経路（civic.memberVote）で数えた値と突き合わせる。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

const context = createContext({ window: {}, URLSearchParams });
function load(path) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
load("data/site.js");
load("civic-data.js");
load("data/civic-sources.js");
load("data/votes.js");
load("data/people.js");
const { SHINAGAWA_CIVIC: civic, SHINAGAWA_CIVIC_SOURCES: sources, SHINAGAWA_DB: db } = context.window;
// vm の中で作った値は別の realm なので、比べる前に JSON で通常の値へ直す
const plain = value => JSON.parse(JSON.stringify(value));

// 手計算用の小さな表。s1 は5人・3行、s2 は2人・3行（うち1議案は修正案と原案の2回採決）
const roster = (...entries) => entries.map(([memberId, group]) => ({ memberId, group }));
const sessions = {
  s1: { name: "第1会期", roster: roster(["A", "g1"], ["B", "g1"], ["C", "g1"], ["D", "無所属"], ["E", "g2"]), groupNames: {} },
  s2: { name: "第2会期", roster: roster(["A", "g1"], ["B", "g1"]), groupNames: {} }
};
const votes = {
  "s1:1": { session: "s1", symbols: "〇〇×〇長" },
  "s1:2": { session: "s1", symbols: "欠〇〇〇〇" },
  "s1:3": { session: "s1", symbols: "〇×－〇除" },
  "s2:1": { session: "s2", symbols: "〇〇" },
  "s2:2": { session: "s2", symbols: "〇〇", stages: [{ session: "s2", symbols: "〇×", stage: "修正案" }, { session: "s2", symbols: "〇〇", stage: "原案" }] }
};
const result = plain(civic.voteAnalysis(votes, sessions));
const member = id => result.members.find(item => item.memberId === id);

test("表決参加率は〇×を欠席・退席も含む分母で割り、除斥と議長は分母に入れない", () => {
  const a = member("A");
  assert.deepEqual(a.counts, { "〇": 5, "×": 0, "欠": 1, "－": 0, "除": 0, "長": 0, "不": 0 });
  assert.equal(a.voted, 5);
  assert.equal(a.eligible, 6);
  assert.equal(a.attendance, 5 / 6);
  const c = member("C");
  assert.equal(c.counts["－"], 1);
  assert.equal(c.eligible, 3, "〇・×・欠・－ の合計");
  assert.equal(c.attendance, 2 / 3);
  const e = member("E");
  assert.equal(e.counts["長"], 1);
  assert.equal(e.counts["除"], 1);
  assert.equal(e.eligible, 1, "議長と除斥の行は分母から外す");
  assert.equal(e.attendance, 1);
});

test("名簿にない会期は数えず、修正案と原案のように2回採決した行は2回と数える", () => {
  assert.deepEqual(member("C").sessions, ["s1"]);
  assert.deepEqual(member("A").sessions, ["s1", "s2"]);
  assert.equal(member("B").eligible, 6, "s1 の3行 + s2 の3行（段階行を含む）");
});

test("会派方針は同じ会派の〇×の多数。同数・表決者1人・無所属は方針なしにする", () => {
  // A: s1の1行目（g1は〇2×1→〇）、s2の1・3回目は〇〇で一致。s1の3行目は〇×の同数、s2の修正案も同数で方針なし
  const a = member("A");
  assert.deepEqual(a.policy, { agree: 3, differ: 0, none: 2 });
  assert.equal(a.policyRate, 1);
  // C: s1の1行目は方針〇に対し×で不一致、2行目は一致。3行目は退席
  const c = member("C");
  assert.deepEqual(c.policy, { agree: 1, differ: 1, none: 0 });
  assert.equal(c.policyRate, 1 / 2);
  // B: s1の3行目と s2の修正案が同数。残り4行は方針どおり
  assert.deepEqual(member("B").policy, { agree: 4, differ: 0, none: 2 });
});

test("無所属の列と、表決者が1人の会派は一致率を出さない", () => {
  const d = member("D");
  assert.deepEqual(d.policy, { agree: 0, differ: 0, none: 3 });
  assert.equal(d.policyRate, null);
  assert.equal(member("D").attendance, 1);
  const e = member("E");
  assert.deepEqual(e.policy, { agree: 0, differ: 0, none: 1 });
  assert.equal(e.policyRate, null);
});

test("全会一致率は、×が1票もない議案の割合を会期ごとに出す", () => {
  assert.deepEqual(result.sessions, [
    { id: "s1", name: "第1会期", rows: 3, unanimous: 1, rate: 1 / 3 },
    { id: "s2", name: "第2会期", rows: 3, unanimous: 2, rate: 2 / 3 }
  ]);
});

test("議員の並びは会派・読み順で固定し、数値では並べ替えない", () => {
  // 出力に順位の項目を持たない
  for (const item of result.members) assert.ok(!("rank" in item), item.memberId);
});

test("実データ：56会期を収録順に並べ、全セルが記号のどれかに数えられる", () => {
  const real = plain(civic.voteAnalysis(sources.votes, sources.voteSessions));
  assert.equal(real.sessions.length, 56);
  assert.deepEqual(real.sessions.map(item => item.id), Object.keys(sources.voteSessions));
  const cells = real.sessions.reduce((sum, item) => sum + item.rows * sources.voteSessions[item.id].roster.length, 0);
  const counted = real.members.reduce((sum, item) => sum + Object.values(item.counts).reduce((a, b) => a + b, 0), 0);
  assert.equal(counted, cells);
  const rows = real.sessions.reduce((sum, item) => sum + item.rows, 0);
  assert.equal(rows, 1103, "表決の行数（段階行を含む）");
  assert.equal(real.members.length, 59);
  const names = new Map(db.peopleData.people.map(person => [person.id, person.name]));
  for (const item of real.members) assert.ok(names.has(item.memberId), `${item.memberId} の名前を人物台帳で引ける`);
});

test("実データ：議員の記号の数が civic.memberVote で数えた値と一致する", () => {
  const real = plain(civic.voteAnalysis(sources.votes, sources.voteSessions));
  for (const memberId of ["nobuaki_takahashi", "hiroo_akutsu", "x-sawada-hirokazu", "taisaku_ando"]) {
    const expected = { "〇": 0, "×": 0, "欠": 0, "－": 0, "除": 0, "長": 0, "不": 0 };
    for (const vote of Object.values(sources.votes)) {
      for (const item of vote.stages || [vote]) {
        const symbol = civic.memberVote(item, memberId);
        if (symbol) expected[symbol] += 1;
      }
    }
    assert.deepEqual(real.members.find(item => item.memberId === memberId).counts, expected, memberId);
  }
});

test("実データ：率は0〜1の範囲で、分母が0のときは null にする", () => {
  const real = plain(civic.voteAnalysis(sources.votes, sources.voteSessions));
  for (const item of real.members) {
    for (const rate of [item.attendance, item.policyRate]) assert.ok(rate === null || (rate >= 0 && rate <= 1), item.memberId);
    assert.equal(item.attendance === null, item.eligible === 0, item.memberId);
    assert.equal(item.policyRate === null, item.policy.agree + item.policy.differ === 0, item.memberId);
  }
  for (const item of real.sessions) assert.ok(item.rate >= 0 && item.rate <= 1 && item.rows > 0, item.id);
});
