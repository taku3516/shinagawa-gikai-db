import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// 「データダウンロード」（civic-catalog.js）に載せる、一般質問の「その後」の検査。
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const run = (context, path) => runInContext(read(path), context, { filename: path });
// vm の中で作った値は別の realm なので、比べる前に JSON で通常の値へ直す
const plain = value => JSON.parse(JSON.stringify(value));

const context = createContext({ window: {}, URL, URLSearchParams });
for (const path of ["data/site.js", "civic-data.js", "data/promises.js", "civic-catalog.js"]) run(context, path);
const { SHINAGAWA_PROMISES: promises, SHINAGAWA_CATALOG: catalog, SHINAGAWA_CIVIC: civic } = context.window;

test("一般質問のその後は、データセットとして1件1行で出せる", () => {
  const dataset = catalog.datasets.promises;
  assert.equal(dataset.label, "一般質問のその後（答弁の追跡）");
  assert.deepEqual(plain(dataset.sources), ["promises"]);
  const rows = plain(dataset.rows());
  assert.equal(rows.length, promises.items.length);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
});

test("各行は件名・議員・定例会・答弁日・出典と、その後の状況を持つ", () => {
  const rows = plain(catalog.datasets.promises.rows());
  for (const [index, item] of promises.items.entries()) {
    const row = rows[index];
    assert.equal(row.id, item.id);
    assert.equal(row.title, item.title);
    assert.equal(row.period, item.dateIso);
    assert.equal(row.member, item.member);
    assert.equal(row.meeting, item.meetingName);
    assert.equal(row.source, item.sourceUrl);
    assert.equal(row.url, `shitsumon-sonogo.html#${item.id}`);
    assert.equal(row.updated, promises.updated);
    // 画面と同じ判定。根拠が無いものは「未確認」で、空欄にしない
    assert.equal(row.result, civic.promiseStatus(item).label);
    assert.ok(row.result);
    assert.equal(row.due, item.due?.label || null);
    assert.equal(row.dueEnd, item.due?.end || null);
  }
});

test("答弁の原文は含めず、会議録への出典だけを持つ（画面の注記と合わせる）", () => {
  const rows = plain(catalog.datasets.promises.rows());
  for (const row of rows) {
    assert.equal("quote" in row, false);
    assert.ok(row.source?.startsWith("https://"));
  }
  const text = read("civic-services.js");
  assert.match(text, /資料本文[^。]*含みません/);
});

test("「その後」の根拠がある項目は、根拠の件数も出す", () => {
  const rows = plain(catalog.datasets.promises.rows());
  for (const [index, item] of promises.items.entries()) assert.equal(rows[index].followupCount, (item.followup || []).length);
  assert.ok(rows.some(row => row.followupCount > 0));
});
