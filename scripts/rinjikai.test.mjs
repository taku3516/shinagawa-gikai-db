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
const EXPECTED = {
  "h21-1r": {
    date: "2009-01-19",
    bills: [
      ["第2号議案", "区民委員会", "原案可決"],
      ["第1号議案", "歳出は所管の常任委員会、総合審査は総務委員会", "原案可決"],
    ],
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
  const day = year.plenaryMinutes.find(item => item.meetingId === meetingId);
  const bills = year.bills.filter(bill => bill.meetingId === meetingId);

  test(`${meetingId}: 臨時会として会議一覧にあり、会議録全文へ結ばれている`, () => {
    assert.equal(meeting?.type, "臨時会");
    assert.equal(day.dateIso, expected.date);
    assert.ok(meeting.links.some(link => link.url === day.sourceUrl));
    assert.ok(meeting.events.every(event => event.links.every(link => link.url === day.sourceUrl)));
    assert.match(year.yearSummary.text, /臨時会/);
  });

  test(`${meetingId}: 議案の番号・付託先・結果が会議録のとおり`, () => {
    assert.deepEqual(
      // 年データは別の実行環境の配列なので、こちら側の配列に写してから比べる
      Array.from(bills, bill => [bill.number, bill.referral, bill.result]),
      expected.bills,
    );
    for (const bill of bills) {
      assert.equal(bill.introducedOn, expected.date, bill.number);
      assert.equal(bill.voteDate, expected.date, bill.number);
      assert.equal(bill.proposer, bill.number.startsWith("議員提出") ? "議員提出" : "区長提出", bill.number);
      assert.ok(bill.summary && bill.tags.length, bill.number);
      assert.ok(bill.links.every(link => link.url === day.sourceUrl), bill.number);
    }
  });

  test(`${meetingId}: 議案の番号と件名が、その日の会議録に載っている`, () => {
    const text = fullText(yearId, day.id);
    assert.ok(bills.length > 0);
    for (const bill of bills) {
      assert.ok(text.includes(squash(`${bill.number}${bill.title}`)), `${bill.number} ${bill.title}`);
    }
  });
}

test("平成21年の会議は開催順に並ぶ", () => {
  assert.deepEqual(
    Array.from(loadYear("h21").meetings, item => item.id),
    ["h21-1r", "h21-1t", "h21-2r", "h21-2t", "h21-3t", "h21-4t"],
  );
});

// 議案ごとの審議の経過。[段階, 会議録の文書番号]。委員会の番号は当日の委員会会議録のもの
/** @param {number} plenary @param {number[]} committees @returns {Array<[string, number]>} */
const referred = (plenary, committees) => [
  ["上程", plenary], ["委員会付託", plenary],
  ...committees.map(id => ["審査", id]), ["表決", plenary],
];
/** @param {number} plenary @returns {Array<[string, number]>} */
const immediate = plenary => [["上程", plenary], ["表決", plenary]];
const TIMELINES = {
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
