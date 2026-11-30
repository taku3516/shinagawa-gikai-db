import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 横断検索に載せる「政務活動費」の項目づくり。収支一覧と会派・議員ごとの収支報告が、
// 年度の見出し（令和○年度）付きで並ぶことを確かめる。
const context = createContext({ window: {} });
for (const path of ["data/seimu.js", "kensaku-seimu.js"]) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
const { SHINAGAWA_SEIMU: data, SHINAGAWA_SEIMU_SEARCH: vmSearch } = context.window;
// vm の中で作った配列は別の realm なので、比べる前に JSON で通常の値へ直す
const search = { items: input => JSON.parse(JSON.stringify(vmSearch.items(input))) };

test("期間ごとの収支一覧と、交付先ごとの収支報告を1件ずつ作る", () => {
  const items = search.items(data);
  const periods = data.fiscalYears.flatMap(fiscalYear => fiscalYear.periods);
  const recipients = periods.flatMap(period => period.recipients);
  assert.equal(items.filter(item => item.type === "政務活動費収支一覧").length, periods.length);
  assert.equal(items.filter(item => item.type === "政務活動費収支報告").length, recipients.length);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) assert.equal(item.category, "expenses");
});

test("絞り込みは数値の year、見出しは公式の年度名で出す", () => {
  const items = search.items(data);
  for (const fiscalYear of data.fiscalYears) {
    for (const period of fiscalYear.periods) {
      const summary = items.find(item => item.id === `expense-summary-${period.id}`);
      assert.equal(summary.year, fiscalYear.year);
      // 令和7年度の収支は2026年3月までなので、暦年の「令和7年（2025年）」とは出さない
      assert.equal(summary.yearLabel, fiscalYear.label);
      assert.match(summary.yearLabel, /^(令和|平成)(元|\d+)年度$/);
      for (const recipient of period.recipients) {
        assert.equal(items.find(item => item.id === `expense-${recipient.id}`).yearLabel, fiscalYear.label);
      }
    }
  }
});

test("改選で分かれた期間は見出しに期間を添え、政務活動費ページの該当箇所へ案内する", () => {
  const items = search.items(data);
  const r05 = data.fiscalYears.find(fiscalYear => fiscalYear.id === "r05");
  const april = r05.periods.find(period => period.label === "4月");
  const summary = items.find(item => item.id === `expense-summary-${april.id}`);
  assert.equal(summary.title, "令和5年度（4月） 政務活動費収支一覧");
  assert.equal(summary.links[0].url, `seimu.html?year=r05#seimu-${april.id}`);
});

test("年度の数値を読めないときは year を null にする", () => {
  const items = search.items({ fiscalYears: [{ id: "x", label: "", year: "", periods: [{ id: "x-1", label: "通年",
    recipients: [], summaryDocument: { label: "収支一覧", url: "https://example.invalid/a.pdf" }, sourceUrl: "https://example.invalid/" }] }] });
  assert.equal(items.length, 1);
  assert.equal(items[0].year, null);
  assert.equal(items[0].yearLabel, "");
});
