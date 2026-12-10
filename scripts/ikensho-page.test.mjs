// 意見書・決議等の一覧の、CSV保存とURL書き戻しを、ikensho.html の関数そのもので確かめる
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const html = readFileSync(new URL("../ikensho.html", import.meta.url), "utf8");

/** ikensho.html のインライン関数を1つ取り出す（4字下げの閉じ括弧までを本体とする） */
function source(name) {
  const match = html.match(new RegExp(`^    function ${name}\\([\\s\\S]*?\\n    \\}$`, "m"));
  assert.ok(match, `ikensho.html に ${name} がありません`);
  return match[0];
}

const context = vm.createContext({});
vm.runInContext(["resolutionCsvKeys", "resolutionCsvRows"].map(source).join("\n"), context);
const plain = (value) => JSON.parse(JSON.stringify(value));

test("CSVの列は、年・日付・会議・種類・件名・公式ページ", () => {
  assert.deepEqual(plain(context.resolutionCsvKeys()), ["年", "日付", "会議", "種類", "件名", "公式ページ"]);
});

test("CSVの行は、収録されていない項目を空ではなく「未収録」と書く", () => {
  const [row] = plain(context.resolutionCsvRows([{
    year: 2026, dateLabel: "令和8年3月27日", meetingLabel: "令和８年第１回定例会", category: "意見書",
    title: "「不合理な税制改正」に反対する意見書", url: "https://gikai.city.shinagawa.tokyo.jp/pass/20200.html",
  }]));
  assert.deepEqual(row, {
    "年": "2026年", "日付": "令和8年3月27日", "会議": "令和８年第１回定例会", "種類": "意見書",
    "件名": "「不合理な税制改正」に反対する意見書", "公式ページ": "https://gikai.city.shinagawa.tokyo.jp/pass/20200.html",
  });
  const [bare] = plain(context.resolutionCsvRows([{ title: "件名だけ" }]));
  assert.equal(bare["年"], "未収録");
  assert.equal(bare["日付"], "未収録");
  assert.equal(bare["会議"], "未収録");
  assert.equal(bare["種類"], "未収録");
  assert.equal(bare["公式ページ"], "未収録");
  assert.equal(bare["件名"], "件名だけ");
});

test("CSVの行は、渡された順のまま出す", () => {
  const rows = plain(context.resolutionCsvRows([{ title: "二番" }, { title: "一番" }]));
  assert.deepEqual(rows.map((row) => row["件名"]), ["二番", "一番"]);
});

test("意見書一覧は、絞り込みをURLへ書き戻し、?q・?category・?year で始められ、CSVで保存できる", () => {
  assert.match(html, /<script src="civic-data\.js"><\/script>/);
  assert.match(html, /data-csv/);
  assert.match(html, /resolutionCsvRows\(/);
  assert.match(html, /civic\.download\(/);
  // 初期表示で URL の条件を読む
  assert.match(html, /params\.get\("q"\)/);
  assert.match(html, /params\.get\("category"\)/);
  assert.match(html, /params\.get\("year"\)/);
  // 書き戻しは、失敗しても絞り込みを止めない
  assert.match(html, /try \{\s*history\.replaceState\(/);
});
