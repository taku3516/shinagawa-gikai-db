import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// 本番の索引作成と結果描画を、全年度の取得や画面操作から切り離して確かめる。
const page = readFileSync(new URL("../kensaku.html", import.meta.url), "utf8");
const indexing = page.slice(page.indexOf("const CATEGORY_DEFS"), page.indexOf("function loadScript"));
const rendering = page.slice(page.indexOf("const synonymGroups"), page.indexOf("const elements ="));
const billDetails = {};
const { highlight, resultHtml, indexYear, INDEX } = runInNewContext(
  indexing + rendering + "\n({ highlight, resultHtml, indexYear, INDEX })",
  { window: {
    SHINAGAWA_CIVIC_SOURCES: { billDetails },
    SHINAGAWA_BILL_SEARCH: { committees: () => [], reviews: () => ({ dates: [], committees: [], immediate: false }) },
    SHINAGAWA_BILL_SEARCH_INDEX: {},
    SHINAGAWA_CIVIC: { billId: bill => bill.number, billUrl: () => "gian.html" }
  } }
);

test("検索と同じ表記ゆれ・関連語を原文のまま強調する", () => {
  assert.equal(highlight("Ａ・Ｂとｶﾞｯｺｳ", ["ab", "がっこう"]), "<mark>Ａ・Ｂ</mark>と<mark>ｶﾞｯｺｳ</mark>");
  assert.equal(highlight("避難の準備", ["防災"]), "<mark>避難</mark>の準備");
  assert.equal(highlight("㍻元年", ["平成"]), "<mark>㍻</mark>元年");
});

test("検索語や本文の記号をタグとして解釈せず、重なる語をまとめる", () => {
  assert.equal(highlight("<給食費>&", ["給食", "食費"]), "&lt;<mark>給食費</mark>&gt;&amp;");
  assert.equal(highlight("<script>", ["<script>"]), "<mark>&lt;script&gt;</mark>");
  assert.equal(highlight("本文", ["・"]), "本文");
});

test("長い本文と答弁の後半にある一致箇所も抜粋に入れる", () => {
  const text = "説明".repeat(300) + "給食費の負担";
  const item = { category: "council", type: "議案", title: "予算", body: text, tags: [], links: [] };
  for (const row of [item, { ...item, type: "質問・答弁", answer: text }]) {
    const html = resultHtml(row, ["給食"]);
    assert.match(html, /…説明.*<mark>給食<\/mark>費の負担/);
    assert.ok(!html.includes("説明".repeat(250)));
  }
});

test("議案は確定した表決の資料だけを追加し、同じ出典や予定を重ねない", () => {
  const url = "https://example.org/minutes?id=1&day=2";
  const step = { stage: "表決", date: "2026-10-23", url };
  billDetails["第1号議案"] = { timeline: [step, step,
    { ...step, planned: true, url: "https://example.org/planned" },
    { ...step, url: "javascript:alert(1)" }
  ] };
  indexYear("r08", { bills: [{ number: "第1号議案", title: "条例", meetingId: "r08-3t" }] });
  const html = resultHtml(INDEX.at(-1), []);
  assert.equal(html.match(/https:\/\/example.org\/minutes\?id=1&amp;day=2/g)?.length, 1);
  assert.match(html, /表決.*2026-10-23/);
  assert.doesNotMatch(html, /planned|javascript:/);
  assert.match(html, /議案の詳細・経過/);
});
