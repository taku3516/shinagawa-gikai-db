// 一般質問・代表質問の答弁（会議録の全文）から、「約束にあたる発言」の候補を拾う。
//   node scripts/promise-candidates.mjs r05 r06 r07
// 候補は scripts/out/promise-candidates.json に書く（公開されない）。ここで拾うのは候補だけで、
// 公開するのは、人が会議録で確かめて data/promises.js に採用した項目だけ。
// 拾う条件は、過剰に広げないよう狭くしている。
//   1. 区側（区長・部長・教育長など）の発言であること。議員・議長は除く
//   2. 約束の言い回し（「実施いたします」「予定しております」など、これからのことを言い切る形）を含む文
//   3. 同じ文に、年度・月・数量など具体を含む文。「進めてまいります」だけの文は候補にしない
//   4. 質問者は、質問データの全文の入口（fullText.voiceIndex）で決める。決まらない発言は候補にしない
// 文は元の発言の逐語のまま返し、言い換えや要約はしない。
import { readFileSync, mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const OFFICIAL = /(区長|部長|次長|課長|室長|教育長|局長|所長|管理者|担当)$/;
// これからのことを言い切る形。「実施いたしました」のような過去の実績は含まない
const PROMISE = /(検討してまいります|検討してまいりたい|検討いたします|検討を進めて|進めてまいります|取り組んでまいります|実施してまいります|実施いたします|実施する予定|予定しております|予定でございます|予定です|導入してまいります|導入いたします|拡充してまいります|拡充いたします|創設してまいります|整備してまいります|令和[０-９]+年度(から|に)[^。]{0,24}(実施|開始|導入|整備|拡充)(する|いたします|してまいります|予定))/;
const HOOK = /(令和[０-９]+年度|来年度|本年度|今年度|[０-９]+月|[０-９]+年|[０-９]+か所|[０-９]+カ所|[０-９]+校|[０-９]+園)/;

/** @param {string} speaker @returns {boolean} 区側の発言者か（議員・議長・副議長は除く） */
export function isOfficialSpeaker(speaker) {
  return !/(議員|議長)$/.test(speaker) && OFFICIAL.test(speaker);
}

/** @param {string} text @returns {string[]} 句点で区切った文。元の文字列を変えない */
export function splitSentences(text) {
  return text.split(/(?<=。)/).map(part => part.trim()).filter(Boolean);
}

/** @param {string} sentence @returns {boolean} */
export function hasPromisePhrase(sentence) { return PROMISE.test(sentence); }

/** @param {string} sentence @returns {boolean} */
export function hasConcreteHook(sentence) { return HOOK.test(sentence); }

/**
 * 1本の会議録（本会議1日分）から、候補の文を拾う。
 * @param {{id: string, dateIso: string, sourceUrl?: string, voices: {i: number, speaker: string, text: string}[]}} minutes
 * @param {{meetingId: string, kind: string, member: string, memberId?: string, fullText?: {sessionId: string, voiceIndex: number}}[]} questions その年の質問データ
 * @returns {{sessionId: string, dateIso: string, voice: number, speaker: string, sentence: string, meetingId: string, kind: string, member: string, memberId: string|undefined, sourceUrl: string|undefined}[]}
 */
export function candidatesFromMinutes(minutes, questions) {
  const starts = questions.filter(q => q.fullText?.sessionId === minutes.id).sort((a, b) => a.fullText.voiceIndex - b.fullText.voiceIndex);
  const found = [];
  for (const voice of minutes.voices) {
    if (!isOfficialSpeaker(voice.speaker)) continue;
    const asker = starts.filter(q => q.fullText.voiceIndex <= voice.i).at(-1);
    if (!asker) continue;
    for (const sentence of splitSentences(voice.text)) {
      if (!hasPromisePhrase(sentence) || !hasConcreteHook(sentence)) continue;
      found.push({
        sessionId: minutes.id, dateIso: minutes.dateIso, voice: voice.i, speaker: voice.speaker, sentence,
        meetingId: asker.meetingId, kind: asker.kind, member: asker.member, memberId: asker.memberId, sourceUrl: minutes.sourceUrl
      });
    }
  }
  return found;
}

function main(years) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const context = createContext({ window: {} });
  const load = path => runInContext(readFileSync(resolve(root, path), "utf8"), context, { filename: path });
  load("data/site.js");
  const all = [];
  for (const year of years) {
    for (const suffix of ["", "-complete", "-plenary-minutes"]) {
      try { load(`data/${year}${suffix}.js`); } catch (error) { if (suffix === "") throw error; }
    }
    const questions = context.window.SHINAGAWA_DB.years[year].questions;
    const dir = resolve(root, `data/minutes/${year}`);
    for (const file of readdirSync(dir).filter(name => /-honkaigi\.js$/.test(name)).sort()) {
      let minutes;
      runInContext(readFileSync(resolve(dir, file), "utf8"), createContext({ window: { SHINAGAWA_DB: { registerMinutes: value => { minutes = value; } } } }));
      all.push(...candidatesFromMinutes(minutes, JSON.parse(JSON.stringify(questions))));
    }
  }
  mkdirSync(resolve(root, "scripts/out"), { recursive: true });
  writeFileSync(resolve(root, "scripts/out/promise-candidates.json"), JSON.stringify(all, null, 1));
  console.log(`候補 ${all.length}件 → scripts/out/promise-candidates.json（対象: ${years.join("・")}）`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const years = process.argv.slice(2);
  if (!years.length) { console.error("使い方: node scripts/promise-candidates.mjs r05 r06 r07"); process.exit(2); }
  main(years);
}
