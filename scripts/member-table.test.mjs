import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 議員名簿の表形式表示（giin.html）の計算部分。
// 並べ替えを間違えると「あ行から順」のつもりが別の並びで読まれるので、
// ふりがなの比較・空欄の扱い・見出しクリックの巡回を固定しておく。
const context = createContext({ window: {} });
for (const path of ["data/site.js", "data/members.js", "data/former-members.js", "data/politicians.js", "giin-table.js"]) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
const { SHINAGAWA_DB: db, SHINAGAWA_MEMBER_TABLE: vmTable } = context.window;
// vm の中で作った配列は別の realm なので、比べる前に JSON で通常の値へ直す
const plain = value => JSON.parse(JSON.stringify(value));
const table = {
  parseElections: vmTable.parseElections,
  sortMembers: (members, key, dir) => plain(vmTable.sortMembers(members, key, dir)),
  nextSort: (current, key) => plain(vmTable.nextSort(current, key)),
  columnsFor: rosterId => plain(vmTable.columnsFor(rosterId)),
  rowValues: member => plain(vmTable.rowValues(member)),
  resolveLayout: vmTable.resolveLayout
};

const m = (id, kana, party, elections) => ({ id, name: kana, kana, party, elections });

test("当選回数の文字から数を読む", () => {
  assert.equal(table.parseElections("4回"), 4);
  assert.equal(table.parseElections("４回"), 4, "全角の数字も読む");
  assert.equal(table.parseElections("10回"), 10);
  assert.equal(table.parseElections(""), null);
  assert.equal(table.parseElections(undefined), null);
  assert.equal(table.parseElections("初当選"), null, "数が無ければ読まない");
});

test("ふりがなの五十音順に並べる。姓名の間の空白（全角・半角）は無視する", () => {
  const list = [m("a", "さとう　ごろう", "A", "1回"), m("b", "あべ ひろし", "A", "1回"), m("c", "あべ　たろう", "A", "1回")];
  assert.deepEqual(table.sortMembers(list, "kana", "asc").map(x => x.id), ["c", "b", "a"]);
  assert.deepEqual(table.sortMembers(list, "kana", "desc").map(x => x.id), ["a", "b", "c"]);
});

test("ふりがなが無い人は名前で並べる", () => {
  const list = [{ id: "a", name: "う" }, { id: "b", name: "あ", kana: "あ" }];
  assert.deepEqual(table.sortMembers(list, "kana", "asc").map(x => x.id), ["b", "a"]);
});

test("当選回数は数で比べる（10回が2回より前に来ない）", () => {
  const list = [m("a", "あ", "A", "10回"), m("b", "い", "A", "2回"), m("c", "う", "A", "7回")];
  assert.deepEqual(table.sortMembers(list, "elections", "asc").map(x => x.id), ["b", "c", "a"]);
  assert.deepEqual(table.sortMembers(list, "elections", "desc").map(x => x.id), ["a", "c", "b"]);
});

test("空欄は昇順でも降順でも最後に置く", () => {
  const list = [m("a", "あ", "A", ""), m("b", "い", "A", "3回"), m("c", "う", "A", "1回")];
  assert.deepEqual(table.sortMembers(list, "elections", "asc").map(x => x.id), ["c", "b", "a"]);
  assert.deepEqual(table.sortMembers(list, "elections", "desc").map(x => x.id), ["b", "c", "a"]);
});

test("同じ値の人はふりがな順に並べ、並びが毎回同じになる", () => {
  const list = [m("a", "さ", "X", "3回"), m("b", "あ", "X", "3回"), m("c", "か", "X", "3回")];
  assert.deepEqual(table.sortMembers(list, "elections", "desc").map(x => x.id), ["b", "c", "a"]);
});

test("会派は役職を除いた名前で並べる", () => {
  const list = [
    m("a", "あ", "日本共産党品川区議団（幹事長）", "1回"),
    m("b", "い", "自由民主党（団長）", "1回"),
    m("c", "う", "自由民主党", "1回")
  ];
  const sorted = table.sortMembers(list, "party", "asc").map(x => x.id);
  // 役職が違っても同じ会派（b, c）は続けて並び、会派の中はふりがな順（b → c）
  assert.equal(sorted.indexOf("c"), sorted.indexOf("b") + 1);
});

test("並べ替えなし（キーが空）は掲載順のまま。元の配列は変えない", () => {
  const list = [m("b", "い", "A", "1回"), m("a", "あ", "A", "1回")];
  assert.deepEqual(table.sortMembers(list, "", "").map(x => x.id), ["b", "a"]);
  table.sortMembers(list, "kana", "asc");
  assert.deepEqual(list.map(x => x.id), ["b", "a"]);
});

test("知らないキーは掲載順のままにする", () => {
  const list = [m("b", "い", "A", "1回"), m("a", "あ", "A", "1回")];
  assert.deepEqual(table.sortMembers(list, "unknown", "asc").map(x => x.id), ["b", "a"]);
});

test("見出しを押すたびに 既定の向き → 逆向き → 掲載順 と巡る", () => {
  let state = { key: "", dir: "" };
  state = table.nextSort(state, "kana");
  assert.deepEqual(state, { key: "kana", dir: "asc" });
  state = table.nextSort(state, "kana");
  assert.deepEqual(state, { key: "kana", dir: "desc" });
  state = table.nextSort(state, "kana");
  assert.deepEqual(state, { key: "", dir: "" });
});

test("当選回数の既定の向きは多い順。別の見出しへ移ると既定の向きから始める", () => {
  assert.deepEqual(table.nextSort({ key: "kana", dir: "desc" }, "elections"), { key: "elections", dir: "desc" });
  assert.deepEqual(table.nextSort({ key: "elections", dir: "desc" }, "elections"), { key: "elections", dir: "asc" });
});

test("並べ替えられない見出しでは状態を変えない", () => {
  const state = { key: "kana", dir: "asc" };
  assert.deepEqual(table.nextSort(state, "standing"), state);
});

test("現職区議の表には常任委員会・特別委員会の列がある", () => {
  const ids = table.columnsFor("current-ward").map(c => c.id);
  assert.deepEqual(ids, ["name", "party", "elections", "standing", "special", "activity"]);
});

test("ほかの名簿は委員会の代わりに在職期間・区分の列を出す", () => {
  for (const id of ["former-ward", "current-tokyo", "former-tokyo", "current-house", "former-house", "current-mayor", "former-mayor"]) {
    const ids = table.columnsFor(id).map(c => c.id);
    assert.deepEqual(ids, ["name", "party", "elections", "period", "activity"], id);
  }
});

test("並べ替えられる列は氏名・会派・当選だけ", () => {
  const sortable = table.columnsFor("current-ward").filter(c => c.sortKey).map(c => c.sortKey);
  assert.deepEqual(sortable, ["kana", "party", "elections"]);
});

test("実データの全員について行の値を作れる（落ちない・氏名は必ず入る）", () => {
  const rosters = {
    "current-ward": db.membersData.members,
    "former-ward": db.formerMembersData.members,
    ...Object.fromEntries(Object.entries(db.politiciansData.rosters).map(([id, r]) => [id, r.members]))
  };
  let total = 0;
  for (const [id, members] of Object.entries(rosters)) {
    for (const member of members) {
      const row = table.rowValues(member);
      assert.ok(row.name, `${id}: 氏名が空 ${member.id}`);
      total += 1;
    }
  }
  assert.ok(total >= 100, `全員で${total}名`);
});

test("行の値は項目の無い人でも文字列で返す", () => {
  const row = table.rowValues({ id: "x", name: "山田 太郎" });
  assert.deepEqual(row, { name: "山田 太郎", kana: "", party: "", elections: "", standing: "", special: "", period: "" });
});

test("在職期間の欄は 任期 → 在職期間 → 区分 の順で埋める", () => {
  assert.equal(table.rowValues({ name: "a", term: "T", serviceHistory: "S", statusLabel: "L" }).period, "T");
  assert.equal(table.rowValues({ name: "a", serviceHistory: "S", statusLabel: "L" }).period, "S");
  assert.equal(table.rowValues({ name: "a", statusLabel: "L" }).period, "L");
});

test("表示の既定は表。保存済みが「行」のときだけ行にする", () => {
  assert.equal(table.resolveLayout(null), "table");
  assert.equal(table.resolveLayout(undefined), "table");
  assert.equal(table.resolveLayout("table"), "table");
  assert.equal(table.resolveLayout("list"), "list");
  assert.equal(table.resolveLayout("でたらめ"), "table", "不明な値は既定に戻す");
});

test("CSVの列は、表の見出しに合わせ、名簿ごとに委員会か在職期間を持つ", () => {
  assert.deepEqual([...vmTable.csvKeys("current-ward")], ["氏名", "ふりがな", "会派・政党", "当選", "常任委員会", "特別委員会"]);
  assert.deepEqual([...vmTable.csvKeys("former-ward")], ["氏名", "ふりがな", "会派・政党", "当選", "在職期間・区分"]);
  assert.deepEqual([...vmTable.csvKeys("current-mayor")], [...vmTable.csvKeys("former-ward")]);
});

test("CSVの行は、収録されていない項目を空ではなく「未収録」と書く", () => {
  const member = { id: "a", name: "品川 太郎", kana: "しながわ たろう", party: "無所属", elections: "3回", standingCommittee: "総務委員会", specialCommittee: "" };
  const [row] = plain(vmTable.csvRows([member], "current-ward"));
  assert.deepEqual(row, { "氏名": "品川 太郎", "ふりがな": "しながわ たろう", "会派・政党": "無所属", "当選": "3回", "常任委員会": "総務委員会", "特別委員会": "未収録" });
  const [former] = plain(vmTable.csvRows([{ id: "b", name: "元職 花子", serviceHistory: "平成15年〜平成27年" }], "former-ward"));
  assert.equal(former["ふりがな"], "未収録");
  assert.equal(former["会派・政党"], "未収録");
  assert.equal(former["在職期間・区分"], "平成15年〜平成27年");
});

test("CSVの行は、渡された順（並べ替え後の表示順）のまま出す", () => {
  const rows = plain(vmTable.csvRows([{ name: "二番" }, { name: "一番" }], "current-ward"));
  assert.deepEqual(rows.map(row => row["氏名"]), ["二番", "一番"]);
});

test("議員名簿は、絞り込みの条件をURLへ書き戻し、いまの表示をCSVで保存できる", () => {
  const page = readFileSync(new URL("../giin.html", import.meta.url), "utf8");
  assert.match(page, /<script src="civic-data\.js"><\/script>/);
  assert.match(page, /data-csv/);
  assert.match(page, /SHINAGAWA_MEMBER_TABLE\.csvRows\(|TABLE\.csvRows\(/);
  assert.match(page, /SHINAGAWA_CIVIC\.download\(|civic\.download\(/);
  // 初期表示で ?q=・?party= を読む
  assert.match(page, /params\.get\("party"\)/);
  // 書き戻しは、失敗しても絞り込みを止めない。名簿の種類（view）は保つ
  assert.match(page, /try \{\s*history\.replaceState\(/);
  assert.match(page, /set\("view"/);
});
