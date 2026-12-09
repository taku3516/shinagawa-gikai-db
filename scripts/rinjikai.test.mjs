/*
 * 後から収録した臨時会が、会議録全文と食い違っていないかを検査します。
 * 実行: node --test scripts/rinjikai.test.mjs
 *
 * 平成15〜25年の臨時会は会議録全文だけがあり、会議一覧と議案データに無かった。
 * 収録した会議は EXPECTED に足す。
 */

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// [番号, 付託先, 結果]。会議録の議事日程と議長の宣告から書き写したもの
const IMMEDIATE = "本会議で直ちに採決";
/** @param {number[]} numbers @param {string} referral @param {string} result @returns {string[][]} */
const run = (numbers, referral, result) => numbers.map(number => [`第${number}号議案`, referral, result]);
const EXPECTED = {
  "h15-1r": { date: "2003-05-23", bills: run([25, 26, 27, 28], IMMEDIATE, "同意") },
  // 会期が2日間の臨時会。1日目に付託し、2日目に採決した
  "h16-1r": {
    date: "2004-04-08",
    voted: "2004-04-09",
    bills: [
      ...run([43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53], "総務委員会", "原案可決"),
      ["第54号議案", "区民委員会", "承認"],
    ],
  },
  "h16-2r": { date: "2004-05-27", bills: run([55, 56], IMMEDIATE, "同意") },
  "h17-1r": { date: "2005-05-27", bills: run([31, 32], IMMEDIATE, "同意") },
  // 区民の直接請求による条例。1日目に上程し、3日目に付託して否決した
  "h18-1r": {
    date: "2006-01-17",
    voted: "2006-01-19",
    bills: [["第1号議案", "総務委員会", "否決"]],
    proposers: { "第1号議案": "直接請求（区長が付議）" },
  },
  "h18-2r": {
    date: "2006-05-30",
    bills: [
      ...run([46, 47], IMMEDIATE, "同意"),
      ["第45号議案", IMMEDIATE, "承認"],
      ["議員提出第2号議案", IMMEDIATE, "原案可決"],
    ],
  },
  "h18-3r": { date: "2006-09-05", bills: run([62], IMMEDIATE, "承認") },
  "h19-1r": {
    date: "2007-05-25",
    bills: [
      ...run([46, 47], IMMEDIATE, "同意"),
      ["議員提出第5号議案", IMMEDIATE, "原案可決"],
      ["第48号議案", IMMEDIATE, "同意"],
    ],
  },
  "h19-2r": {
    date: "2007-12-26",
    bills: [...run([90, 91], "総務委員会", "原案可決"), ["第92号議案", "文教委員会", "原案可決"]],
  },
  // 第43号議案は2日目に上程し、委員会に付託せず同意した
  "h20-1r": {
    date: "2008-05-27",
    voted: "2008-05-28",
    bills: [
      ...run([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41], "総務委員会", "原案可決"),
      ["第42号議案", "区民委員会", "承認"],
      ["第43号議案", IMMEDIATE, "同意"],
    ],
    introduced: { "第43号議案": "2008-05-28" },
  },
  "h21-1r": {
    date: "2009-01-19",
    bills: [
      ["第2号議案", "区民委員会", "原案可決"],
      ["第1号議案", "歳出は所管の常任委員会、総合審査は総務委員会", "原案可決"],
    ],
  },
  "h22-1r": { date: "2010-03-31", bills: run([50], "厚生委員会", "原案可決") },
  "h22-2r": { date: "2010-05-28", bills: run([51], IMMEDIATE, "同意") },
  "h22-3r": {
    date: "2010-11-30",
    bills: [["第89号議案", "総務委員会", "原案可決"], ...run([90, 91], "文教委員会", "原案可決")],
  },
  "h23-1r": {
    date: "2011-05-25",
    bills: [
      ...run([29, 30], IMMEDIATE, "同意"),
      ["議員提出第2号議案", IMMEDIATE, "原案可決"],
      ["第31号議案", IMMEDIATE, "同意"],
    ],
  },
  "h24-1r": { date: "2012-05-25", bills: run([47], IMMEDIATE, "同意") },
  "h25-1r": {
    date: "2013-05-28",
    bills: [...run([43, 44], IMMEDIATE, "同意"), ["議員提出第6号議案", IMMEDIATE, "原案可決"]],
  },
  "h21-2r": {
    date: "2009-05-28",
    bills: [
      ["第51号議案", "総務委員会", "原案可決"],
      ["第52号議案", "総務委員会", "原案可決"],
      ["第53号議案", "総務委員会", "原案可決"],
      ["第54号議案", "文教委員会", "原案可決"],
      ["第55号議案", "文教委員会", "原案可決"],
      ["議員提出第3号議案", IMMEDIATE, "原案可決"],
      ["議員提出第4号議案", IMMEDIATE, "原案可決"],
      ["第56号議案", IMMEDIATE, "同意"],
      ["第57号議案", IMMEDIATE, "同意"],
    ],
  },
};

/** @param {string} yearId @returns {object} 年データと本会議の目次を読み込んで返す */
function loadYear(yearId) {
  const context = { SHINAGAWA_DB: { years: {} } };
  context.window = context;
  vm.createContext(context);
  for (const name of [yearId, `${yearId}-plenary-minutes`]) {
    vm.runInContext(readFileSync(new URL(`../data/${name}.js`, import.meta.url), "utf8"), context);
  }
  return context.SHINAGAWA_DB.years[yearId];
}

/** @param {string} yearId @param {string} dayId @returns {string} その日の全文を、空白と全半角の違いをならして返す */
function fullText(yearId, dayId) {
  const source = readFileSync(new URL(`../data/minutes/${yearId}/${dayId}.js`, import.meta.url), "utf8");
  const json = source.slice(source.indexOf("registerMinutes(") + 16, source.lastIndexOf(")"));
  return squash(JSON.parse(json).voices.map(voice => voice.text).join(""));
}

/** @param {string} text @returns {string} */
function squash(text) {
  return text.normalize("NFKC").replace(/\s/g, "");
}

for (const [meetingId, expected] of Object.entries(EXPECTED)) {
  const yearId = meetingId.split("-")[0];
  const year = loadYear(yearId);
  const meeting = year.meetings.find(item => item.id === meetingId);
  const days = Array.from(year.plenaryMinutes).filter(item => item.meetingId === meetingId);
  const sources = new Set(days.map(item => item.sourceUrl));
  const voted = expected.voted || expected.date;
  const bills = year.bills.filter(bill => bill.meetingId === meetingId);

  test(`${meetingId}: 臨時会として会議一覧にあり、会議録全文へ結ばれている`, () => {
    assert.equal(meeting?.type, "臨時会");
    assert.deepEqual(days.map(item => item.dateIso).sort(), [...new Set([expected.date, voted])]);
    assert.deepEqual(new Set(Array.from(meeting.links, link => link.url)), sources);
    assert.equal(meeting.events.length, days.length);
    assert.ok(meeting.events.every(event => event.links.every(link => sources.has(link.url))));
    assert.match(year.yearSummary.text, /臨時会/);
  });

  test(`${meetingId}: 議案の番号・付託先・結果が会議録のとおり`, () => {
    assert.deepEqual(
      // 年データは別の実行環境の配列なので、こちら側の配列に写してから比べる
      Array.from(bills, bill => [bill.number, bill.referral, bill.result]),
      expected.bills,
    );
    for (const bill of bills) {
      assert.equal(bill.introducedOn, expected.introduced?.[bill.number] || expected.date, bill.number);
      assert.equal(bill.voteDate, voted, bill.number);
      const proposer = expected.proposers?.[bill.number] || (bill.number.startsWith("議員提出") ? "議員提出" : "区長提出");
      assert.equal(bill.proposer, proposer, bill.number);
      assert.ok(bill.summary && bill.tags.length, bill.number);
      assert.ok(bill.links.length && bill.links.every(link => sources.has(link.url)), bill.number);
    }
  });

  test(`${meetingId}: 議案の番号と件名が、その日の会議録に載っている`, () => {
    const text = days.map(day => fullText(yearId, day.id)).join("");
    assert.ok(bills.length > 0);
    for (const bill of bills) {
      assert.ok(text.includes(squash(`${bill.number}${bill.title}`)), `${bill.number} ${bill.title}`);
    }
  });
}

test("臨時会を足した年の会議は開催順に並ぶ", () => {
  const order = {
    h15: "1t 1r 2t 3t 4t",
    h16: "1t 1r 2r 2t 3t 4t",
    h17: "1t 1r 2t 3t 4t",
    h18: "1r 1t 2r 2t 3r 3t 4t",
    h19: "1t 1r 2t 3t 4t 2r",
    h20: "1t 1r 2t 3t 4t",
    h21: "1r 1t 2r 2t 3t 4t",
    h22: "1t 1r 2r 2t 3t 3r 4t",
    h23: "1t 1r 2t 3t 4t",
    h24: "1t 1r 2t 3t 4t",
    h25: "1t 1r 2t 3t 4t",
  };
  for (const [yearId, ids] of Object.entries(order)) {
    assert.deepEqual(Array.from(loadYear(yearId).meetings, item => item.id), ids.split(" ").map(id => `${yearId}-${id}`));
  }
});

// 議案ごとの審議の経過。[段階, 会議録の文書番号]。委員会の番号は当日の委員会会議録のもの
/** @param {number} plenary @param {number[]} committees @returns {Array<[string, number]>} */
const referred = (plenary, committees) => [
  ["上程", plenary], ["委員会付託", plenary],
  ...committees.map(id => ["審査", id]), ["表決", plenary],
];
/** @param {number} plenary @returns {Array<[string, number]>} */
const immediate = plenary => [["上程", plenary], ["表決", plenary]];
/** @param {number[]} numbers @param {string} meetingId @param {Array<[string, number]>} steps @param {RegExp} outcome */
const same = (numbers, meetingId, steps, outcome) =>
  Object.fromEntries(numbers.map(number => [`${meetingId}:第${number}号議案`, [steps, outcome]]));
/** @param {number[]} reviews @returns {Array<[string, number]>} 平成16年4月の2日間の臨時会 */
const twoDays = reviews => [["上程", 702], ["委員会付託", 702], ...reviews.map(id => ["審査", id]), ["表決", 704]];
/** @param {number[]} reviews @returns {Array<[string, number]>} 平成20年5月の2日間の臨時会 */
const h20May = reviews => [["上程", 722], ["委員会付託", 722], ...reviews.map(id => ["審査", id]), ["表決", 724]];
const TIMELINES = {
  ...same([50], "h22-1r", referred(730, [3262]), /起立多数.*原案可決/),
  ...same([51], "h22-2r", immediate(732), /異議なし.*同意/),
  ...same([89], "h22-3r", referred(734, [1870]), /異議なし.*原案可決/),
  ...same([90, 91], "h22-3r", referred(734, [4716]), /異議なし.*原案可決/),
  ...same([29, 30, 31], "h23-1r", immediate(736), /異議なし.*同意/),
  "h23-1r:議員提出第2号議案": [immediate(736), /起立多数.*原案可決/],
  ...same([47], "h24-1r", immediate(738), /異議なし.*同意/),
  ...same([43, 44], "h25-1r", immediate(740), /異議なし.*同意/),
  "h25-1r:議員提出第6号議案": [immediate(740), /起立多数.*原案可決/],
  "h18-1r:第1号議案": [[["上程", 710], ["委員会付託", 712], ["審査", 1708], ["表決", 712]], /起立少数.*否決/],
  ...same([46, 47], "h18-2r", immediate(714), /異議なし.*同意/),
  ...same([45], "h18-2r", immediate(714), /起立多数.*承認/),
  "h18-2r:議員提出第2号議案": [immediate(714), /起立多数.*原案可決/],
  ...same([62], "h18-3r", immediate(716), /異議なし.*承認/),
  ...same([46, 47, 48], "h19-1r", immediate(718), /異議なし.*同意/),
  "h19-1r:議員提出第5号議案": [immediate(718), /起立多数.*原案可決/],
  ...same([90, 91], "h19-2r", referred(720, [1772]), /異議なし.*原案可決/),
  ...same([92], "h19-2r", referred(720, [4622]), /異議なし.*原案可決/),
  ...same([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41], "h20-1r", h20May([1784]), /異議なし.*原案可決/),
  ...same([42], "h20-1r", h20May([2516]), /異議なし.*承認/),
  ...same([43], "h20-1r", immediate(724), /異議なし.*同意/),
  ...same([25, 26], "h15-1r", immediate(700), /異議なし.*同意/),
  ...same([27, 28], "h15-1r", immediate(700), /起立多数.*同意/),
  ...same([43], "h16-1r", twoDays([1646]), /異議なし.*原案可決/),
  ...same([44, 45, 46, 47], "h16-1r", twoDays([1644, 1646]), /起立多数.*原案可決/),
  ...same([48, 49, 50, 51, 52, 53], "h16-1r", twoDays([1644, 1646]), /異議なし.*原案可決/),
  ...same([54], "h16-1r", twoDays([2386]), /起立多数.*承認/),
  ...same([55, 56], "h16-2r", immediate(706), /起立多数.*同意/),
  ...same([31, 32], "h17-1r", immediate(708), /異議なし.*同意/),
  "h21-1r:第2号議案": [referred(726, [2538]), /異議なし.*原案可決/],
  "h21-1r:第1号議案": [referred(726, [2538, 3224, 3932, 4656, 1808]), /起立多数.*原案可決/],
  "h21-2r:第51号議案": [referred(728, [1820]), /異議なし.*原案可決/],
  "h21-2r:第52号議案": [referred(728, [1820]), /異議なし.*原案可決/],
  "h21-2r:第53号議案": [referred(728, [1820]), /異議なし.*原案可決/],
  "h21-2r:第54号議案": [referred(728, [4668]), /異議なし.*原案可決/],
  "h21-2r:第55号議案": [referred(728, [4668]), /異議なし.*原案可決/],
  "h21-2r:議員提出第3号議案": [immediate(728), /異議なし.*原案可決/],
  "h21-2r:議員提出第4号議案": [immediate(728), /異議なし.*原案可決/],
  "h21-2r:第56号議案": [immediate(728), /異議なし.*同意/],
  "h21-2r:第57号議案": [immediate(728), /異議なし.*同意/],
};

test("臨時会の議案にも、上程から表決までの経過がある", () => {
  const context = vm.createContext({ window: {}, URLSearchParams });
  for (const path of ["data/site.js", "civic-data.js", "data/civic-sources.js"]) {
    vm.runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context);
  }
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  for (const [id, [steps, outcome]] of Object.entries(TIMELINES)) {
    const timeline = billDetails[id]?.timeline;
    assert.ok(timeline, id);
    assert.deepEqual(Array.from(timeline, step => [step.stage, Number(step.url.match(/Id=(\d+)/)[1])]), steps, id);
    assert.match(timeline.at(-1).label, outcome, id);
  }
});
