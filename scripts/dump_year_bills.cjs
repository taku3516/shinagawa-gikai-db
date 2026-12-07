// 画面と同じ順（年データ → 補助JS）で適用した議案を、年ID→議案配列のJSONで標準出力へ出す。
// 補助JSは year.bills.push(...) や .concat(...) で議案を足すので、Pythonで文字列を読むと取りこぼす。
// prepare_bill_relations.py の load_bills から呼ばれる。リポジトリ直下で実行すること。
"use strict";
const fs = require("fs");
const vm = require("vm");

const context = vm.createContext({ console, URLSearchParams, TextEncoder });
context.window = context;
vm.runInContext(fs.readFileSync("data/site.js", "utf8"), context);

const out = {};
for (const meta of context.window.SHINAGAWA_DB.site.years) {
  vm.runInContext(fs.readFileSync("data/" + meta.file.split("/").pop(), "utf8"), context);
  if (meta.supplement) {
    vm.runInContext(fs.readFileSync("data/" + meta.supplement.split("/").pop(), "utf8"), context);
  }
  out[meta.id] = context.window.SHINAGAWA_DB.years[meta.id].bills || [];
}
process.stdout.write(JSON.stringify(out));
