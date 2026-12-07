import assert from "node:assert/strict";
import test from "node:test";
import { candidatesFromMinutes, hasPromisePhrase, hasConcreteHook, isOfficialSpeaker, splitSentences } from "./promise-candidates.mjs";

test("区側の発言者だけを答弁として扱い、議員・議長は除く", () => {
  for (const name of ["森澤区長", "久保田企画経営部長", "伊崎教育長", "米田教育次長", "柏原区長室長"]) assert.equal(isOfficialSpeaker(name), true, name);
  for (const name of ["鈴木ひろ子議員", "渡辺議長", "あくつ副議長"]) assert.equal(isOfficialSpeaker(name), false, name);
});

test("文は句点で区切り、元の文字列をそのまま保つ", () => {
  const text = "令和７年度に実施いたします。詳しくは担当に確認いたします。\n次の段落です。";
  assert.deepEqual(splitSentences(text), ["令和７年度に実施いたします。", "詳しくは担当に確認いたします。", "次の段落です。"]);
  // 句点で区切っても、元の文を連結すると元の文字列に戻る（言い換えない）
  assert.equal(splitSentences(text).join("").replace(/\s/g, ""), text.replace(/\s/g, ""));
});

test("約束の言い回しと、年度・月・数量などの具体を、どちらも含む文だけを候補にする", () => {
  assert.equal(hasPromisePhrase("令和７年度は段ボールベッドを新規備蓄する予定でございます。"), true);
  assert.equal(hasConcreteHook("令和７年度は段ボールベッドを新規備蓄する予定でございます。"), true);
  // 約束の言い回しだけで具体が無い文は候補にしない
  assert.equal(hasConcreteHook("今後も着実に進めてまいります。"), false);
  // 過去の実績の文は、約束の言い回しを含まない
  assert.equal(hasPromisePhrase("令和６年度に実施いたしました。"), false);
});

test("候補は区側の答弁の逐語で、質問者を全文の入口から決める", () => {
  const minutes = {
    id: "r07-20250220-honkaigi", dateIso: "2025-02-20", sourceUrl: "https://example.invalid/m",
    voices: [
      { i: 1, speaker: "渡辺議長", text: "会議を開きます。" },
      { i: 2, speaker: "ひがしゆき議員", text: "令和８年度に実施すると約束してください。" },
      { i: 3, speaker: "森澤区長", text: "お答えします。令和８年度から実施する予定でございます。\n今後も進めてまいります。" },
      { i: 4, speaker: "須貝行宏議員", text: "次の質問です。" },
      { i: 5, speaker: "佐藤子ども未来部長", text: "来年度に３か所で導入いたします。" }
    ]
  };
  const questions = [
    { meetingId: "r07-1t", kind: "一般質問", member: "ひがし ゆき", memberId: "yuki_higashi", fullText: { sessionId: "r07-20250220-honkaigi", voiceIndex: 2 } },
    { meetingId: "r07-1t", kind: "代表質問", member: "須貝 行宏", memberId: "yukihiro_sugai", fullText: { sessionId: "r07-20250220-honkaigi", voiceIndex: 4 } }
  ];
  const found = candidatesFromMinutes(minutes, questions);
  assert.deepEqual(found.map(item => [item.voice, item.memberId, item.sentence]), [
    [3, "yuki_higashi", "令和８年度から実施する予定でございます。"],
    [5, "yukihiro_sugai", "来年度に３か所で導入いたします。"]
  ]);
  // 議員の発言は候補にならず、どの候補の文も元の発言に含まれている
  for (const item of found) assert.ok(minutes.voices.find(voice => voice.i === item.voice).text.includes(item.sentence));
  assert.equal(found[0].sessionId, "r07-20250220-honkaigi");
  assert.equal(found[0].kind, "一般質問");
});

test("質問者が決まらない発言（質問の前の答弁など）は候補にしない", () => {
  const minutes = { id: "s", dateIso: "2025-01-01", voices: [{ i: 1, speaker: "森澤区長", text: "令和７年度に実施いたします。" }] };
  assert.deepEqual(candidatesFromMinutes(minutes, []), []);
});
