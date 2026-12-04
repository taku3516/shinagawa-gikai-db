// 選挙データの有権者数が、公式の投票結果表と一致していることを確かめる
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const win = { SHINAGAWA_DB: {} };
vm.runInNewContext(readFileSync(new URL("../data/elections.js", import.meta.url), "utf8"), { window: win });
const elections = win.SHINAGAWA_DB.electionsData.elections;

// 品川区の公式PDF「品川区長・品川区議会議員補欠選挙結果について」の当日有権者数
test("平成30年9月30日の区長選と区議補選の当日有権者数は322,699人", () => {
  const rows = elections.filter((e) => e.electionDate === "2018-09-30");
  assert.equal(rows.length, 2);
  for (const row of rows) assert.equal(row.electorate, "322,699", row.title);
});

test("有権者数があるものは、書式が3桁区切りの数字になっている", () => {
  for (const e of elections.filter((x) => x.electorate)) {
    assert.match(e.electorate, /^\d{1,3}(,\d{3})*$/, `${e.electionDate} ${e.title}`);
  }
});
