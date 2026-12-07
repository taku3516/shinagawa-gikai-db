// 一般質問の「その後」トラッカー（data/promises.js と civic.promiseStatus）の検査。
// 答弁の引用は会議録全文の原文と一字一句同じか、根拠には出典と位置があるかを確かめる。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

const context = createContext({ window: {}, URLSearchParams });
function load(path) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
load("data/site.js");
load("civic-data.js");
load("data/promises.js");
const { SHINAGAWA_CIVIC: civic, SHINAGAWA_PROMISES: promises } = context.window;
const plain = value => JSON.parse(JSON.stringify(value));

/** 本会議の会議録全文から、指定の発言の本文を取り出す */
function voiceText(sessionId, voice) {
  const year = sessionId.split("-")[0];
  let minutes = null;
  const sandbox = createContext({ window: { SHINAGAWA_DB: { registerMinutes: value => { minutes = value; } } } });
  runInContext(readFileSync(new URL(`../data/minutes/${year}/${sessionId}.js`, import.meta.url), "utf8"), sandbox);
  return minutes.voices.find(item => item.i === voice);
}

test("状態は根拠の記録だけで決め、無ければ未確認にする", () => {
  const none = civic.promiseStatus({ due: { end: "2099-03-31" }, followup: [] }, "2026-12-07");
  assert.equal(none.key, "unknown");
  assert.equal(none.label, "未確認");
  assert.equal(none.overdue, false);

  const ongoing = civic.promiseStatus({ due: { end: "2025-03-31" }, followup: [
    { stage: "予算化", progress: "実施中", text: "a", source: {} },
    { stage: "事業評価", progress: "検討中", text: "b", source: {} }
  ] }, "2026-12-07");
  assert.equal(ongoing.key, "ongoing");
  assert.equal(ongoing.label, "実施中");
  assert.equal(ongoing.overdue, false, "根拠があれば期限超過の注記は付けない");
  assert.equal(ongoing.entries.length, 2);

  const done = civic.promiseStatus({ due: { end: "2025-03-31" }, followup: [
    { stage: "実績", progress: "実施済み", text: "c", source: {} },
    { stage: "予算化", progress: "実施中", text: "d", source: {} }
  ] }, "2026-12-07");
  assert.equal(done.key, "done");
});

test("期限を過ぎて根拠が無いものだけ期限超過の注記を付ける", () => {
  const item = end => ({ due: end ? { end } : null, followup: [] });
  assert.equal(civic.promiseStatus(item("2026-03-31"), "2026-12-07").overdue, true);
  assert.equal(civic.promiseStatus(item("2026-12-07"), "2026-12-07").overdue, false, "期限の当日はまだ超過ではない");
  assert.equal(civic.promiseStatus(item("2027-03-31"), "2026-12-07").overdue, false);
  assert.equal(civic.promiseStatus(item(null), "2026-12-07").overdue, false, "期限が答弁に無ければ注記しない");
});

test("政策分野は予算の款を利用者向けの言葉に置き換える", () => {
  assert.equal(civic.policyArea("教育費"), "教育");
  assert.equal(civic.policyArea("民生費"), "福祉・子ども");
  assert.equal(civic.policyArea("存在しない款"), "その他");
});

test("答弁の引用は会議録全文の原文に一字一句含まれる", () => {
  assert.ok(promises.items.length >= 10, "初回調査は10件以上");
  for (const item of promises.items) {
    const voice = voiceText(item.sessionId, item.voice);
    assert.ok(voice, `${item.id}: 発言が見つからない`);
    assert.ok(voice.text.includes(item.quote), `${item.id}: 引用が原文と一致しない`);
    assert.equal(voice.speaker, item.speaker, `${item.id}: 答弁者が違う`);
    assert.match(item.speaker, /(長|次長|管理者|担当)$/, `${item.id}: 答弁者は区側の職`);
  }
});

test("項目の識別子は重複せず、必須の項目が揃う", () => {
  const ids = new Set();
  for (const item of promises.items) {
    assert.ok(!ids.has(item.id), item.id);
    ids.add(item.id);
    for (const key of ["sessionId", "dateIso", "member", "kind", "speaker", "quote", "title", "kan"]) {
      assert.ok(item[key], `${item.id}: ${key} が無い`);
    }
    assert.ok(["一般質問", "代表質問"].includes(item.kind), item.id);
    assert.ok(Number.isInteger(item.voice), item.id);
    assert.ok(civic.policyArea(item.kan) !== "その他", `${item.id}: 款 ${item.kan} が分野に対応しない`);
  }
});

test("質問者の発言位置が質問一覧の全文リンクと一致する", () => {
  const years = new Set(promises.items.map(item => item.sessionId.split("-")[0]));
  for (const year of years) {
    for (const suffix of ["", "-complete", "-plenary-minutes"]) {
      try { load(`data/${year}${suffix}.js`); } catch (error) { if (suffix === "") throw error; }
    }
  }
  for (const item of promises.items) {
    const year = item.sessionId.split("-")[0];
    const questions = context.window.SHINAGAWA_DB.years[year].questions;
    const asked = questions.find(q => q.fullText && q.fullText.sessionId === item.sessionId && q.fullText.voiceIndex === item.askedAt);
    assert.ok(asked, `${item.id}: 質問の開始位置 ${item.askedAt} が質問一覧に無い`);
    assert.equal(asked.member, item.member, item.id);
    assert.equal(asked.memberId, item.memberId, item.id);
    assert.ok(item.askedAt <= item.voice, `${item.id}: 質問は答弁より前`);
  }
});

test("答弁が期限を述べている項目は、その語が引用に含まれる", () => {
  for (const item of promises.items) {
    if (!item.due) continue;
    assert.match(item.due.end, /^\d{4}-\d{2}-\d{2}$/, item.id);
    if (item.due.basis === "stated") {
      assert.ok(item.quote.includes(item.due.stated), `${item.id}: 期限の語「${item.due.stated}」が引用に無い`);
    } else {
      assert.equal(item.due.basis, "relative", item.id);
      assert.match(item.quote, /来年度|本年度|今年度|来年/, `${item.id}: 相対表現が引用に無い`);
    }
  }
});

test("根拠には出典・位置・区分があり、https の出典だけを使う", () => {
  for (const item of promises.items) {
    for (const entry of item.followup) {
      assert.ok(["検討中", "実施中", "実施済み"].includes(entry.progress), `${item.id}: progress`);
      assert.ok(entry.stage && entry.text, item.id);
      assert.match(entry.source.url, /^https:\/\//, item.id);
      assert.ok(entry.source.label && entry.source.locator, `${item.id}: 出典の名前と位置`);
    }
  }
  assert.ok(promises.items.some(item => item.followup.length), "根拠のある項目が1件以上ある");
  assert.ok(promises.items.some(item => !item.followup.length), "未確認の項目も隠さず載せる");
});
