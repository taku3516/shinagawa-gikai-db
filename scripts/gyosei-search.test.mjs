import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 横断検索に載せる「事務事業評価」（年度ごとの評価資料）の項目づくり。
// 評価年度ごとに1件、年度の見出し（令和○年度）付きで並ぶことを確かめる。
const context = createContext({ window: {} });
for (const path of ["data/gyosei.js", "kensaku-gyosei.js"]) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
const { SHINAGAWA_GYOSEI: data, SHINAGAWA_GYOSEI_SEARCH: vmSearch } = context.window;
// vm の中で作った配列は別の realm なので、比べる前に JSON で通常の値へ直す
const search = { items: input => JSON.parse(JSON.stringify(vmSearch.items(input))) };

test("評価年度ごとに1件の項目を作る", () => {
  const items = search.items(data);
  assert.equal(items.length, data.fiscalYears.length);
  assert.deepEqual(items.map(item => item.id), Array.from(data.fiscalYears, fiscalYear => `gyosei-${fiscalYear.id}`));
  for (const item of items) {
    assert.equal(item.category, "gyosei");
    assert.equal(item.type, "事務事業評価");
  }
});

test("絞り込みは評価年度の始まる年、見出しは公式の年度名で出す", () => {
  const items = search.items(data);
  const r07 = items.find(item => item.id === "gyosei-gy-r07");
  assert.equal(r07.year, 2025);
  // 暦年の「令和7年（2025年）」ではなく年度で出す
  assert.equal(r07.yearLabel, "令和7年度");
  const h24 = items.find(item => item.id === "gyosei-gy-h24");
  assert.equal(h24.year, 2012);
  assert.equal(h24.yearLabel, "平成24年度");
  // 複数年度にまたがる評価は、絞り込みを最初の年度にし、見出しは範囲のまま出す
  const h16 = items.find(item => item.id === "gyosei-gy-h16");
  assert.equal(h16.year, 2004);
  assert.equal(h16.yearLabel, "平成16〜18年度");
});

test("評価の対象年度と資料を検索語・リンクに含める", () => {
  const r07 = search.items(data).find(item => item.id === "gyosei-gy-r07");
  const source = data.fiscalYears.find(fiscalYear => fiscalYear.id === "gy-r07");
  assert.ok(r07.primary.includes("令和6年度予算の事務事業"));
  assert.equal(r07.links[0].url, "gyosei.html?fy=gy-r07");
  assert.equal(r07.links.length, 1 + (source.sheets || []).length + (source.links || []).length);
});

test("年度を読めないときは year も見出しも空にする", () => {
  const [item] = search.items({ fiscalYears: [{ id: "x", label: "時期不明" }] });
  assert.equal(item.year, null);
  assert.equal(item.yearLabel, "");
  assert.doesNotMatch(item.meta, /undefined|null/);
});
