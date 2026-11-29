#!/usr/bin/env node
"use strict";

// 選挙運動費用収支データの検査
// 提供された集計表から起こした数字は、表の中で検算できる3本の式で確かめる。
// あわせて、候補者・選挙・人物IDが選挙アーカイブと政治家名簿に実在するかを照合する。

global.window = {};
require("../data/elections.js");
require("../data/politicians.js");
require("../data/people.js");
require("../data/senkyo-shushi.js");

const data = window.SHINAGAWA_SENKYO_SHUSHI;
const db = window.SHINAGAWA_DB;
const errors = [];
const expected = { total: 8, byElection: { "go2-25897": 2, "go2-23023": 6 } };
const expenseKeys = [
  "personnel", "officeRent", "venueRent", "transport", "communication",
  "printing", "advertising", "stationery", "food", "misc"
];

const normalize = value => String(value || "").normalize("NFKC").replace(/[\s　]/g, "");
const elections = new Map(db.electionsData.elections.map(election => [election.id, election]));
const personIds = new Set([
  ...db.peopleData.people.map(person => person.id),
  ...Object.values(db.politiciansData.rosters).flatMap(roster => roster.members.map(member => member.id))
]);
const typeIds = new Set(data.electionTypes.map(item => item.id));
const statusIds = new Set(data.statuses.map(item => item.id));
const sourceIds = new Set((data.sources || []).map(source => source.id).filter(Boolean));
const ids = new Set();

for (const report of data.reports) {
  const label = `${report.id || "(ID空)"} ${report.candidateName || ""}`;
  if (!report.id || ids.has(report.id)) errors.push(`IDが空または重複: ${label}`);
  ids.add(report.id);
  if (!typeIds.has(report.electionType)) errors.push(`未定義の選挙種別: ${label}`);
  if (!statusIds.has(report.status)) errors.push(`未定義の公開状況: ${label}`);
  if (!personIds.has(report.personId)) errors.push(`人物IDが名簿に無い: ${label} / ${report.personId}`);
  if (report.dataSourceId && !sourceIds.has(report.dataSourceId)) errors.push(`未定義の出典: ${label}`);

  const election = elections.get(report.electionId);
  if (!election) {
    errors.push(`選挙IDが選挙アーカイブに無い: ${label} / ${report.electionId}`);
  } else {
    if (election.electionDate !== report.electionDate) errors.push(`投票日が選挙アーカイブと違う: ${label}`);
    if (election.type !== report.electionType) errors.push(`選挙種別が選挙アーカイブと違う: ${label}`);
    const candidate = election.candidates.find(item => normalize(item.name) === normalize(report.candidateName));
    if (!candidate) errors.push(`候補者が選挙アーカイブに無い: ${label}`);
  }

  const f = report.figures;
  if (!f) continue;
  const amounts = [f.income, f.donations, f.otherIncome, f.expenseNonPublic, f.publicFunding, f.expenseTotal,
    ...expenseKeys.map(key => f.expenses?.[key])];
  if (amounts.some(value => !Number.isInteger(value) || value < 0)) {
    errors.push(`金額が0以上の整数でない: ${label}`);
    continue;
  }
  if (f.income !== f.donations + f.otherIncome) errors.push(`収入計 ≠ 寄附＋その他の収入: ${label}`);
  if (f.expenseTotal !== f.expenseNonPublic + f.publicFunding) errors.push(`支出計 ≠ 公費負担以外＋公費負担: ${label}`);
  const expenseSum = expenseKeys.reduce((sum, key) => sum + f.expenses[key], 0);
  if (expenseSum !== f.expenseTotal) errors.push(`費目の合計 ${expenseSum} ≠ 支出計 ${f.expenseTotal}: ${label}`);
}

if (data.reports.length !== expected.total) errors.push(`登録件数: ${data.reports.length}（期待値 ${expected.total}）`);
for (const [electionId, count] of Object.entries(expected.byElection)) {
  const actual = data.reports.filter(report => report.electionId === electionId).length;
  if (actual !== count) errors.push(`${electionId}: ${actual}件（期待値 ${count}）`);
}

if (errors.length) {
  console.error(`選挙収支データ検査: ${errors.length}件の問題`);
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}
console.log(`選挙収支データ検査: ${data.reports.length}件すべて検算一致`);
