import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// DOM を持たないので、判定に使う部分だけを最小の偽物で確かめる（描画はブラウザで確認する）
const context = createContext({ window: {}, document: { readyState: "loading", addEventListener() {} } });
runInContext(readFileSync(new URL("../site-chips.js", import.meta.url), "utf8"), context, { filename: "site-chips.js" });
const { eligible, MAX } = context.window.SHINAGAWA_CHIPS;
const fake = (count, extra = {}) => ({ multiple: false, size: 0, options: { length: count }, hasAttribute: name => name in (extra.attrs || {}), ...extra });

test("選択肢が2〜7個の <select> だけをピルにする", () => {
  assert.equal(MAX, 7);
  assert.equal(eligible(fake(2)), true);
  assert.equal(eligible(fake(7)), true);
  assert.equal(eligible(fake(8)), false, "8個以上（年・議員・タグなど）はドロップダウンのまま");
  assert.equal(eligible(fake(1)), false, "選びようのない1個はピルにしない");
  assert.equal(eligible(fake(3, { multiple: true })), false, "複数選択は対象外");
  assert.equal(eligible(fake(3, { size: 4 })), false, "一覧表示の <select> は対象外");
  assert.equal(eligible(fake(3, { attrs: { "data-no-chips": "" } })), false, "ページ側で外せる");
});

test("<select> を置くページはすべて site-chips.js と、ピルの見た目（site-controls.css）を読み込む", () => {
  const root = new URL("../", import.meta.url);
  for (const file of readdirSync(root).filter(name => name.endsWith(".html"))) {
    const html = readFileSync(new URL(file, root), "utf8");
    if (!html.includes("site-a11y.js")) continue;
    assert.match(html, /<script src="site-chips\.js" defer><\/script>/, file);
    assert.match(html, /href="site-controls\.css"/, file);
  }
});
