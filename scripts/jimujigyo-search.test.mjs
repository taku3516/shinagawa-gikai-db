import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 横断検索に載せる「事業ごとの記録」の項目づくり。評価シート全件が、
// 事業ごとの記録の詳細と評価シートの該当頁へ案内できる形で並ぶことを確かめる。
const context = createContext({ window: {} });
for (const path of ["data/jimujigyo-r07.js", "data/jimujigyo-r06.js", "data/jimujigyo-r05.js", "kensaku-jimujigyo.js"]) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
const { SHINAGAWA_JIMUJIGYO_R07: data, SHINAGAWA_JIMUJIGYO_SEARCH: vmSearch } = context.window;
// vm の中で作った配列は別の realm なので、比べる前に JSON で通常の値へ直す
const search = { items: input => JSON.parse(JSON.stringify(vmSearch.items(input))) };

test("評価シートの全事業を1件ずつ検索項目にする", () => {
  const items = search.items(data);
  assert.equal(items.length, data.count);
  assert.equal(new Set(items.map(item => item.id)).size, data.count);
  for (const item of items) {
    assert.equal(item.category, "gyosei");
    assert.equal(item.type, "事業ごとの記録");
    assert.equal(item.year, 2024, "令和6年度に実施した事業");
    // 結果の見出しは暦年の「令和6年（2024年）」ではなく年度で出す
    assert.equal(item.yearLabel, "令和6年度");
  }
});

test("3年度分を、実施年度で分けて重ならない項目にする", () => {
  const years = [["R07", 2024, 652], ["R06", 2023, 669], ["R05", 2022, 665]];
  const ids = new Set();
  for (const [key, year, count] of years) {
    const items = search.items(context.window[`SHINAGAWA_JIMUJIGYO_${key}`]);
    assert.equal(items.length, count);
    for (const item of items) {
      assert.equal(item.year, year);
      assert.ok(!ids.has(item.id), item.id);
      ids.add(item.id);
    }
  }
  // 同じ名前の事業も年度ごとに別の項目になり、評価年度が見出しの補足に出る
  const older = search.items(context.window.SHINAGAWA_JIMUJIGYO_R06).find(item => item.title === "全庁共通プロジェクト推進経費");
  assert.match(older.meta, /令和6年度評価/);
  assert.match(older.links[0].url, /^jigyo\.html\?id=r06-/);
});

test("事業名・部署・最終評価で引け、詳細と評価シートの頁へ案内する", () => {
  const item = search.items(data).find(entry => entry.id === "jimujigyo-r07-42-2");
  assert.equal(item.title, "児童相談所運営費");
  assert.ok(item.primary.includes("品川区児童相談所"));
  assert.ok(item.primary.includes("児童相談課"));
  assert.ok(item.tags.includes("最終評価A"));
  assert.match(item.meta, /執行率 86\.7%/);
  assert.match(item.body, /虐待相談対応件数/, "成果指標の名前でも引ける");
  assert.deepEqual(item.links.map(link => [link.type, link.url]), [
    ["internal", "jigyo.html?id=r07-42-2"],
    ["official", data.projects.find(project => project.id === "r07-42-2").source.url]
  ]);
});

test("執行率や評価を読めない事業でも項目を作る", () => {
  const [item] = search.items({ fiscalYear: "令和6年度", evaluationYear: "令和7年度",
    projects: [{ id: "r07-99-1", name: "仮の事業", department: "仮部", rate: null, evaluation: null,
      indicators: [], source: { label: "評価シート", url: "https://example.invalid/a.pdf#page=1" } }] });
  assert.equal(item.title, "仮の事業");
  assert.doesNotMatch(item.meta, /執行率|undefined|null/);
  assert.deepEqual(item.tags, ["仮部"]);
});

test("年度を読めないときは見出しを空にし、暦年の表示に任せる", () => {
  const [item] = search.items({ fiscalYear: "", projects: [{ id: "x-1", name: "仮の事業" }] });
  assert.equal(item.year, null);
  assert.equal(item.yearLabel, "");
});

// 事業を質疑した議員・件数・関連請願でも引けるようにする（data/jigyo-search.js の索引を読む）。
runInContext(readFileSync(new URL("../data/jigyo-search.js", import.meta.url), "utf8"), context, { filename: "data/jigyo-search.js" });
const relIndex = context.window.SHINAGAWA_JIGYO_SEARCH_INDEX;
const related = (...args) => JSON.parse(JSON.stringify(vmSearch.related(...args)));
const sampleIndex = { names: { "事業a": { n: 4, m: ["naoko_nishimura", "yumiko_yoshida"], p: 2 } } };
const memberNames = new Map([["naoko_nishimura", "西村 直子"], ["yumiko_yoshida", "吉田 由美子"]]);

test("事業名（全角半角・空白の揺れは同じ）から、質疑の件数・質疑した議員名・関連請願の件数を取り出す", () => {
  assert.deepEqual(related(sampleIndex, "事業ａ", memberNames), { questions: 4, members: ["西村 直子", "吉田 由美子"], petitions: 2 });
  assert.deepEqual(related(sampleIndex, " 事業 A ", memberNames).questions, 4);
});

test("名簿に無い議員IDは氏名に直さず落とす。索引に無い事業・索引が読めないときは何も足さない", () => {
  assert.deepEqual(related(sampleIndex, "事業a", new Map()).members, []);
  const none = { questions: 0, members: [], petitions: 0 };
  assert.deepEqual(related(sampleIndex, "別の事業", memberNames), none);
  assert.deepEqual(related(undefined, "事業a", memberNames), none);
});

test("関連のある事業の項目には、件数と議員名を表示と検索の対象に加える。無い事業は今のまま", () => {
  const rel = { index: sampleIndex, memberNames };
  const plain = search.items(data).find(item => item.title === data.projects[0].name);
  const withRel = JSON.parse(JSON.stringify(vmSearch.items({ ...data, projects: [{ ...data.projects[0], name: "事業a" }] }, rel)))[0];
  assert.match(withRel.meta, /質疑4件/);
  assert.match(withRel.meta, /関連請願2件/);
  assert.ok(withRel.primary.includes("西村 直子"));
  assert.equal(plain.meta.includes("質疑"), false);
});

test("実データ: 質疑のある事業が400件前後あり、索引は元の関連データの3分の1未満", () => {
  const names = Object.values(relIndex.names);
  assert.ok(names.filter(entry => entry.n > 0).length > 380);
  assert.ok(names.every(entry => Array.isArray(entry.m)));
});
