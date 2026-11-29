import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 横断検索に載せる「交際費」の項目づくり。区長交際費は明細1件ずつ、
// 議長交際費は備考1項目ずつを、年度の見出し（令和○年度）付きで並べることを確かめる。
const context = createContext({ window: {} });
for (const path of ["data/kucho-kosaihi.js", "data/gicho-kosaihi.js", "kensaku-kosaihi.js"]) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_SEARCH: vmSearch } = context.window;
// vm の中で作った配列は別の realm なので、比べる前に JSON で通常の値へ直す
const search = { items: input => JSON.parse(JSON.stringify(vmSearch.items(input))) };
const periodsOf = dataset => dataset.fiscalYears.flatMap(year => year.periods.map(period => ({ year, period })));

test("区長交際費は明細1件ずつ、議長交際費は備考1項目ずつ作る", () => {
  const items = search.items(data);
  const kucho = periodsOf(data.kucho).flatMap(({ period }) => period.items || []);
  const gicho = periodsOf(data.gicho).flatMap(({ period }) => period.breakdown.flatMap(row => row.notes));
  assert.equal(items.filter(item => item.type === "区長交際費").length, kucho.length);
  assert.equal(items.filter(item => item.type === "議長交際費").length, gicho.length);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) assert.equal(item.category, "kosaihi");
});

test("区長交際費の明細は支出日・金額を持ち、該当月と明細PDFへ案内する", () => {
  const items = search.items(data);
  const r07 = data.kucho.fiscalYears.find(year => year.id === "r07");
  const january = r07.periods.find(period => period.id === "r07-01");
  const first = january.items[0];
  const item = items.find(entry => entry.id === "kosaihi-kucho-r07-01-1");
  assert.equal(item.title, first.title);
  // 令和7年度の1月は令和8年（2026年）1月
  assert.equal(item.date, `2026-01-${String(first.day).padStart(2, "0")}`);
  assert.equal(item.year, 2025);
  assert.equal(item.yearLabel, "令和7年度");
  assert.match(item.meta, new RegExp(`${first.amount.toLocaleString("ja-JP")}円`));
  assert.deepEqual(item.links.map(link => link.url), [`kucho-kosaihi.html#kosaihi-r07-01`, january.document.url]);
});

test("議長交際費の備考は区分と期間を添え、該当期間と公式の年度ページへ案内する", () => {
  const items = search.items(data);
  const r08 = data.gicho.fiscalYears.find(year => year.id === "r08");
  const q1 = r08.periods.find(period => period.id === "r08-q1");
  const row = q1.breakdown.find(entry => entry.notes.length);
  const item = items.find(entry => entry.title === row.notes[0] && entry.links[0].url.endsWith("#kosaihi-r08-q1"));
  assert.ok(item);
  assert.equal(item.yearLabel, "令和8年度");
  assert.equal(item.year, 2026);
  assert.match(item.meta, new RegExp(row.category.replace(/[()]/g, "\\$&")));
  assert.match(item.meta, /4月〜6月/);
  assert.equal(item.links[1].url, r08.sourceUrl);
  // 備考には個別の金額が無いので、日付は持たない
  assert.equal(item.date, undefined);
});

test("データが無いときは何も作らない", () => {
  assert.deepEqual(search.items({}), []);
  assert.deepEqual(search.items({ kucho: { fiscalYears: [] } }), []);
});

test("検索ページは交際費の分類と項目づくりを読み込む", () => {
  const html = readFileSync(new URL("../kensaku.html", import.meta.url), "utf8");
  assert.match(html, /\{ id: "kosaihi", label: "交際費" \}/);
  for (const path of ["data/kucho-kosaihi.js", "data/gicho-kosaihi.js", "kensaku-kosaihi.js"]) {
    assert.ok(html.includes(`<script src="${path}"></script>`), path);
  }
  assert.match(html, /SHINAGAWA_KOSAIHI_SEARCH\.items\(window\.SHINAGAWA_KOSAIHI\)/);
});
