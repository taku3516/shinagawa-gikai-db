import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

const context = createContext({ window: {}, URLSearchParams, URL });
function load(path) {
  runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
}
load("data/site.js");
load("civic-data.js");
const { SHINAGAWA_DB: db, SHINAGAWA_CIVIC: civic } = context.window;

test("選挙収支報告書の閲覧先は候補者別の資料がなくても表示する", () => {
  const html = readFileSync(new URL("../senkyo-shushi.html", import.meta.url), "utf8");
  const guide = html.match(/<aside id="report-access"[^>]*>([\s\S]*?)<\/aside>/)?.[1] || "";
  assert.match(guide, /区役所の掲示板/);
  assert.match(guide, /選挙運動費用収支報告書閲覧請求書（第32号様式の2）/);
  assert.match(guide, /href="https:\/\/www\.city\.shinagawa\.tokyo\.jp\/reiki\/H412925500006\/H412925500006_j\.html"/);
  assert.match(guide, /href="https:\/\/www\.city\.shinagawa\.tokyo\.jp\/contacts\/1004817\.html"/);
  assert.match(guide, /令和8年11月15日執行の品川区長選挙/);
  assert.match(guide, /web\.archive\.org\/web\/20261110102808\/https:\/\/www\.city\.shinagawa\.tokyo\.jp\/kusei\/senkyo\/1010746\/index\.html/);
  assert.doesNotMatch(guide, /sikkoukeikaku\.pdf/);
  assert.match(guide, /令和5年4月23日執行の品川区議会議員選挙/);
  assert.match(guide, /20250130100847_1\.pdf/);
});

test("都議選と都議補選の集計から東京都選管の原資料確認先に進める", () => {
  const html = readFileSync(new URL("../senkyo-shushi.html", import.meta.url), "utf8");
  const guide = html.match(/<aside id="tokyo-report-access"[^>]*>([\s\S]*?)<\/aside>/)?.[1] || "";
  assert.match(guide, /令和7年6月22日執行/);
  assert.match(guide, /令和6年7月7日執行/);
  assert.match(guide, /品川区選挙区/);
  assert.match(guide, /href="https:\/\/www\.senkyo\.metro\.tokyo\.lg\.jp\/inquiry"/);
  assert.match(html, /href="#tokyo-report-access"/);
});

test("年別データと詳細リンクで議案の識別子が一致する", () => {
  const ids = new Set();
  for (const year of db.site.years.filter(year => year.available)) {
    load(year.file);
    const complete = year.file.replace(".js", "-complete.js");
    if (existsSync(new URL(`../${complete}`, import.meta.url))) load(complete);
  }
  for (const bill of civic.bills()) {
    assert.ok(!ids.has(bill.id), bill.id);
    ids.add(bill.id);
    assert.ok(bill.meeting);
    assert.equal(new URL(civic.billUrl(bill), "https://example.invalid").searchParams.get("id"), bill.id);
  }
  assert.ok(ids.size > 100);
});

test("会期の開始・終了の日付を含み、日本の暦日で数える", () => {
  const session = { start: "2026-12-03", end: "2026-12-17" };
  assert.equal(civic.today(new Date("2026-12-02T15:05:00Z")), "2026-12-03");
  assert.equal(civic.sessionProgress(session, "2026-12-02").daysUntil, 1);
  assert.equal(civic.sessionProgress(session, "2026-12-03").day, 1);
  assert.equal(civic.sessionProgress(session, "2026-12-17").percent, 100);
  assert.equal(civic.sessionProgress(session, "2026-12-18").state, "ended");
});

test("CSVの構文と数式対策を適用し、ゼロと未収録を区別する", () => {
  assert.equal(civic.csv([{ text: ' a,"b"\nc', count: 0 }, { text: "  =cmd", count: null }, { text: "＠SUM(1)", count: -1 }]),
    '\ufeff"text","count"\r\n" a,""b""\nc","0"\r\n"\'  =cmd",""\r\n"\'＠SUM(1)","-1"\r\n');
});

test("出典付き財政データの歳入・歳出は同じ年度の当初予算額に一致する", () => {
  load("data/civic-sources.js");
  // 会派別・議員別の表決は、公式PDFから自動で取り込んだ別ファイルにある
  load("data/votes.js");
  const { budgets } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const totals = {
    "fy-h28": 167898500000, "fy-h29": 164536000000, "fy-h30": 174578000000, "fy-r01": 187754000000,
    "fy-r02": 188325000000, "fy-r03": 182480000000, "fy-r04": 189072000000,
    "fy-r05": 198794000000, "fy-r06": 203656000000, "fy-r07": 234763000000, "fy-r08": 236914000000
  };
  for (const [id, total] of Object.entries(totals)) {
    const budget = budgets.years[id];
    assert.ok(budget?.sources.length, id);
    assert.ok(budgets.population[id]?.date.endsWith("-04-01"), id);
    for (const rows of [budget.income, budget.spending]) {
      assert.equal(rows.reduce((sum, [, amount]) => sum + amount, 0), total, id);
      assert.equal(new Set(rows.map(([label]) => label)).size, rows.length, id);
    }
  }
  assert.equal(budgets.years["fy-r08"].income.find(([label]) => label === "特別区債")[1], 0);
  assert.equal(budgets.years["fy-r05"].income.find(([label]) => label === "寄附金")[1], 18001000);
  assert.equal(budgets.years["fy-r06"].income.find(([label]) => label === "寄附金")[1], 93001000);
  assert.equal(budgets.population["fy-r05"].count, 406362);
  assert.ok(budgets.years["fy-r01"].income.some(([label]) => label === "自動車取得税交付金"));
  assert.ok(budgets.years["fy-r02"].income.some(([label]) => label === "環境性能割交付金"));
});

test("款別表示は対象年度と単位を切り替え、同じ款の前年度比を表示する", async () => {
  context.location = { search: "" };
  context.FormData = function (form) { return Object.entries(form.values); };
  for (const path of ["data/fiscal.js", "civic-content.js", "civic-ui.js", "civic-finance.js"]) load(path);
  const listeners = {};
  const form = {
    values: { year: "fy-r06", unit: "total" },
    addEventListener(event, listener) { listeners[event] = listener; }
  };
  const result = { innerHTML: "" };
  const root = { querySelector: selector => selector === "form" ? form : result };

  await context.window.SHINAGAWA_FINANCE.fiscal(root);
  assert.equal((result.innerHTML.match(/<progress\b/g) || []).length, 29);
  assert.match(result.innerHTML, /前年度比 -953,000,000円/);
  assert.match(result.innerHTML, /実質収支（一般会計）<\/dt><dd>6,606,456,469円/);

  form.values = { year: "fy-r05", unit: "total" };
  listeners.change();
  assert.match(result.innerHTML, /決算審査時の予算現額<\/dt><dd>204,435,938,000円/);
  assert.match(result.innerHTML, /決算・歳入（一般会計）<\/dt><dd>200,529,310,414円/);
  assert.match(result.innerHTML, /決算・歳出（一般会計）<\/dt><dd>194,155,568,533円/);
  assert.match(result.innerHTML, /実質収支（一般会計）<\/dt><dd>5,894,192,931円/);
  assert.match(result.innerHTML, /hpg00002415001_18\.pdf#page=10/);

  for (const [id, figures] of [
    ["fy-r04", ["203,475,692,000円", "195,916,375,816円", "189,338,391,448円", "6,260,781,368円"]],
    ["fy-r03", ["204,080,087,000円", "193,861,082,116円", "186,855,913,165円", "6,943,805,951円"]],
    ["fy-r02", ["249,657,375,300円", "239,978,671,702円", "236,316,697,152円", "3,505,484,550円"]],
    ["fy-r01", ["189,127,904,000円", "184,157,061,193円", "179,044,345,003円", "5,075,088,890円"]]
  ]) {
    form.values.year = id;
    listeners.change();
    for (const figure of figures) assert.ok(result.innerHTML.includes(figure), `${id} ${figure}`);
    assert.match(result.innerHTML, /hpg00002415001_18\.pdf#page=10/);
  }

  form.values = { year: "fy-r05", unit: "person" };
  listeners.change();
  assert.match(result.innerHTML, /2023-04-01時点の人口 406,362人/);
  assert.match(result.innerHTML, /特別区税 135,111円/);
  assert.match(result.innerHTML, /実質収支（一般会計）<\/dt><dd>14,505円/);
  assert.match(result.innerHTML, /前年度比/);
  assert.doesNotMatch(result.innerHTML, /NaN/);

  form.values.year = "fy-h29";
  listeners.change();
  assert.match(result.innerHTML, /2017-04-01時点の人口 385,122人/);
  assert.match(result.innerHTML, /自動車取得税交付金/);
  assert.match(result.innerHTML, /実質収支（一般会計）<\/dt><dd>16,104円/);
  assert.match(result.innerHTML, /前年度比/);
  assert.doesNotMatch(result.innerHTML, /NaN/);

  for (const [id, figures] of [
    ["fy-h30", ["175,992,789,000円", "172,068,424,182円", "166,880,435,850円", "5,187,988,332円", "1,716億8,802万円"]],
    ["fy-h29", ["170,826,658,000円", "168,544,778,964円", "162,342,966,332円", "6,201,812,632円", "1,681億7,349万円"]]
  ]) {
    form.values = { year: id, unit: "total" };
    listeners.change();
    for (const figure of figures) assert.ok(result.innerHTML.includes(figure), `${id} ${figure}`);
    assert.match(result.innerHTML, /決算審査時の予算現額（一般会計）/);
    assert.match(result.innerHTML, /決算・歳入（普通会計）/);
    assert.match(result.innerHTML, /hpg00002415001_16\.pdf#page=10/);
  }

  form.values = { year: "fy-h28", unit: "person" };
  listeners.change();
  assert.match(result.innerHTML, /2016-04-01時点の人口 380,293人/);
  assert.match(result.innerHTML, /当初予算・歳入/);
  assert.match(result.innerHTML, /当初予算・歳出/);
  assert.match(result.innerHTML, /特別区税 113,903円/);
  assert.doesNotMatch(result.innerHTML, /前年度比|NaN/);

  load("civic-catalog.js");
  const financeRows = context.window.SHINAGAWA_CATALOG.datasets.finance.rows();
  const heisei30 = financeRows.find(row => row.id === "fy-h30");
  assert.equal(heisei30.account, "普通会計");
  assert.equal(heisei30.revenue, "1,716億8,802万円");
  assert.equal(heisei30.generalRevenueYen, 172068424182);
  assert.equal(heisei30.generalRealBalanceYen, 5187988332);
  assert.match(heisei30.generalSettlementSource, /hpg00002415001_16\.pdf#page=10$/);
  assert.equal(financeRows.find(row => row.id === "fy-r04").generalRevenueYen, 195916375816);

  const historicRows = financeRows.filter(row => /^fy-h(?:1[3-9]|2[0-8])$/.test(row.id));
  assert.equal(historicRows.length, 16);
  for (const row of historicRows) {
    assert.equal(row.account, "普通会計", row.id);
    assert.ok(Number.isSafeInteger(row.generalRevenueYen), row.id);
    assert.ok(Number.isSafeInteger(row.generalExpenditureYen), row.id);
    assert.ok(Number.isSafeInteger(row.generalRealBalanceYen), row.id);
    assert.match(row.generalSettlementSource, /^https:\/\//, row.id);
  }
  assert.equal(financeRows.find(row => row.id === "fy-h13").generalRevenueYen, 124235807833);
  assert.equal(financeRows.find(row => row.id === "fy-h13").generalRealBalanceYen, 2306685933);
  assert.match(financeRows.find(row => row.id === "fy-h13").generalAdditionalSource, /Id=42#one$/);
  assert.equal(financeRows.find(row => row.id === "fy-h15").generalBudgetCurrentYen, null);
  assert.equal(financeRows.find(row => row.id === "fy-h28").generalRealBalanceYen, 4487556927);
  assert.equal(financeRows.find(row => row.id === "fy-h27").generalRealBalanceYen, 4676765350);
  assert.equal(financeRows.find(row => row.id === "fy-h23").generalRealBalanceYen, 2988347911);
  assert.equal(financeRows.find(row => row.id === "fy-h20").generalRealBalanceYen, 2832148641);

  form.values = { year: "fy-h28", unit: "total" };
  listeners.change();
  assert.match(result.innerHTML, /決算・歳入（一般会計）<\/dt><dd>166,241,509,267円/);
  assert.match(result.innerHTML, /実質収支（一般会計）<\/dt><dd>4,487,556,927円/);

  form.values = { year: "fy-h15", unit: "total" };
  listeners.change();
  assert.match(result.innerHTML, /決算審査時の予算現額（一般会計）<\/dt><dd>未収録/);
  assert.match(result.innerHTML, /決算・歳出（一般会計）<\/dt><dd>121,435,249,327円/);
  assert.match(result.innerHTML, /予算現額は歳入と歳出の表で相違/);
  assert.match(result.innerHTML, /Id=100#one/);
});

test("政務活動費の費目別支出は公式資料の支出額に一致し、政務活動費ページの交付先に結び付く", () => {
  load("data/seimu.js");
  load("data/seimu-summary.js");
  const summary = context.window.SHINAGAWA_SEIMU_SUMMARY;
  const periods = context.window.SHINAGAWA_SEIMU.fiscalYears.flatMap(year => year.periods);
  // 公開している年度・期間すべてに集計がある（平成26〜令和7年度。改選の平成27・令和元・令和5年度は4月と5月〜翌3月の2本）
  assert.deepEqual(Object.keys(summary.periods).sort(), Array.from(periods, period => period.id).sort());
  for (const period of periods) {
    const entry = summary.periods[period.id];
    // 出典は政務活動費ページが案内している収支一覧PDFそのもの
    assert.equal(entry.source.url, period.summaryDocument.url, period.id);
    // 会派だけでなく無所属議員も含め、その期間の交付先すべてに集計がある
    assert.deepEqual(Array.from(entry.rows, row => row[0]).sort(), Array.from(period.recipients, recipient => recipient.id).sort(), period.id);
    for (const [id, , expenditure, categories] of entry.rows) {
      assert.equal(categories.length, summary.categories.length, id);
      assert.equal(categories.reduce((sum, value) => sum + value, 0), expenditure, id);
    }
    // 収支一覧の「合計」行と、収入・支出・費目ごとの縦の合計が一致する
    const column = index => entry.rows.reduce((sum, row) => sum + row[index], 0);
    // 年度ページに資料が無く、収支一覧に収入だけ載る交付先（平成29年度の西本貴子議員）は unlisted に持つ
    const unlisted = entry.unlisted || [];
    for (const item of unlisted) {
      assert.ok(item.name && item.note && Number.isInteger(item.income), `${period.id} ${item.name}`);
      assert.ok(!period.recipients.some(recipient => recipient.name.includes(item.name)), `${period.id} ${item.name} は交付先にいない`);
    }
    assert.equal(column(1) + unlisted.reduce((sum, item) => sum + item.income, 0), entry.total.income, period.id);
    // 年度ページで1行にまとめられた交付先は、収支一覧の内訳の合計がその行になる
    for (const [id, members] of Object.entries(entry.breakdown || {})) {
      const row = entry.rows.find(candidate => candidate[0] === id);
      assert.ok(row && members.length > 1, `${period.id} ${id}`);
      [1, 2].forEach(index => assert.equal(members.reduce((sum, member) => sum + member[index], 0), row[index], `${id} ${index}`));
      summary.categories.forEach((label, index) => assert.equal(members.reduce((sum, member) => sum + member[3][index], 0), row[3][index], `${id} ${label}`));
      for (const member of members) assert.equal(member[3].reduce((sum, value) => sum + value, 0), member[2], `${id} ${member[0]}`);
    }
    assert.equal(column(2), entry.total.expenditure, period.id);
    summary.categories.forEach((label, index) => {
      assert.equal(entry.rows.reduce((sum, row) => sum + row[3][index], 0), entry.total.categories[index], `${period.id} ${label}`);
    });
  }
  assert.equal(context.window.SHINAGAWA_CIVIC_SOURCES.seimuSummary, undefined);
  assert.match(readFileSync(new URL("../seimu.html", import.meta.url), "utf8"), /<script src="data\/seimu-summary\.js"><\/script>/);
});

test("2025年分の政治資金報告書は団体ごとに公式PDFと掲載元を持つ", () => {
  load("data/seijishikin.js");
  const { organizations, sources } = context.window.SHINAGAWA_SEIJISHIKIN;
  const reports = organizations.flatMap(org => (org.reports || []).filter(report => report.year === "2025年分"));
  assert.equal(organizations.length, 106);
  assert.equal(reports.length, 97);
  assert.equal(new Set(reports.map(report => report.url)).size, reports.length);
  const officialIndex = sources.latestTokyoReports.url + "/";
  const yoshihira = organizations.find(org => org.id === "other-085");
  assert.deepEqual(Array.from(yoshihira.reports, report => report.year), ["2025年分", "2024年分", "2023年分"]);
  const [hyogoReport] = yoshihira.reports;
  assert.equal(hyogoReport.url, "https://web.pref.hyogo.lg.jp/si01/senkyo/r7shuushihoukoku/documents/011593.pdf");
  assert.equal(hyogoReport.sourceUrl, "https://web.pref.hyogo.lg.jp/si01/senkyo/r7shuushihoukoku/shikin_ya.html");
  for (const report of reports.filter(report => report !== hyogoReport)) {
    assert.match(report.url, /^https:\/\/www\.senkyo\.metro\.tokyo\.lg\.jp\/documents\/d\/senkyo\//);
    assert.ok(report.sourceUrl.startsWith(officialIndex), report.url);
  }
  const party = organizations.find(org => org.id === "party-01");
  assert.equal(party.reports[0].year, "2025年分");
  assert.equal(party.reports[1].year, "2024年分");
});

test("解散分と訂正公表の索引で確認した8団体に東京都の公式掲載元をひも付ける", () => {
  load("data/seijishikin.js");
  const { organizations, sources } = context.window.SHINAGAWA_SEIJISHIKIN;
  const matches = organizations.filter(org => org.reportIndex);
  assert.deepEqual(Array.from(matches, org => org.id), [
    "party-02", "party-06", "party-08", "party-19", "other-006", "other-010", "other-076", "other-080"
  ]);
  for (const org of matches) {
    const { url, label } = org.reportIndex;
    if (org.id === "party-19") {
      // 令和6年中に解散した団体。最後の報告は2024年分で、令和7年10月30日公表の解散分一覧に載る
      assert.ok(url.startsWith("https://www.senkyo.metro.tokyo.lg.jp/organization/shuushihoukoku-syokan/seijishikin-kaisan20251030/"), org.id);
      assert.match(label, /2024年分（解散分）/, org.id);
    } else if (["party-06", "other-006"].includes(org.id)) {
      assert.ok(url.startsWith(sources.latestTokyoReports.url + "/"), org.id);
      assert.match(label, /2025年分（訂正あり）/, org.id);
    } else {
      assert.ok(url.startsWith(sources.dissolvedTokyoReports.url + "/"), org.id);
      assert.match(label, /2025年分（解散分）/, org.id);
    }
    assert.ok(!org.reports.some(report => report.year === "2025年分"), org.id);
  }
});

test("公式資料と結び付けた議案・事業IDが台帳に存在する", () => {
  const sources = context.window.SHINAGAWA_CIVIC_SOURCES;
  const ids = new Set(civic.bills().map(item => item.id));
  for (const id of [...Object.keys(sources.votes), ...Object.keys(sources.billDetails), ...sources.projects.flatMap(project => project.bills)]) {
    assert.ok(ids.has(id), id);
  }
  load("data/petitions.js");
  load("data/members.js");
  load("civic-content.js");
  assert.equal(context.window.SHINAGAWA_PETITIONS.summary.itemCount, context.window.SHINAGAWA_PETITIONS.items.length);
  assert.equal(new Set(db.membersData.members.map(item => item.id)).size, db.membersData.members.length);
  for (const [, href] of context.window.SHINAGAWA_CIVIC_CONTENT.pages) {
    assert.ok(existsSync(new URL(`../${href.split("#")[0]}`, import.meta.url)), href);
  }
});

test("令和7年第3回定例会の議案は個別の審査日と採決日を持つ", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "r07-3t");
  assert.equal(bills.length, 26);  // 議案21件と決算認定5会計
  for (const bill of bills) {
    const timeline = billDetails[bill.id].timeline;
    assert.ok(timeline.some(step => step.stage === "上程"), bill.id);
    assert.ok(timeline.some(step => step.stage === "表決"), bill.id);
    assert.ok(timeline.every(step => step.url.startsWith("https://kaigiroku.city.shinagawa.tokyo.jp/")), bill.id);
  }
  const stages = (id, stage) => Array.from(billDetails[id].timeline.filter(step => step.stage === stage), step => step.date);
  assert.deepEqual(stages("r07-3t:第110号議案", "表決"), ["2025-09-30"]);
  assert.deepEqual(stages("r07-3t:第102号議案", "表決"), ["2025-10-23"]);
  assert.deepEqual(stages("r07-3t:第101号議案", "審査"), ["2025-09-22", "2025-09-22", "2025-09-22", "2025-09-24"]);
  const immediate = "r07-3t:議員提出第4号議案";
  assert.match(billDetails[immediate].referral, /直ちに採決/);
  assert.deepEqual(stages(immediate, "委員会付託"), []);
});

test("平成13・14年の請願は委員会の採択と本会議の審査結果報告書のとおりの決定から結果を採択とする", () => {
  const petitionContext = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/petitions.js", import.meta.url), "utf8"), petitionContext);
  const items = petitionContext.window.SHINAGAWA_PETITIONS.items;
  const labels = ["平成13年請願第10号", "平成13年請願第11号", "平成14年請願第5号", "平成14年請願第8号",
    "平成14年請願第15号", "平成14年請願第16号", "平成14年請願第17号", "平成14年請願第18号", "平成14年請願第19号"];
  for (const label of labels) {
    const item = items.find(entry => entry.numberLabel === label);
    assert.ok(item, label);
    assert.equal(item.history.at(-1).result, "採択", label);
    assert.match(item.notes.join(""), /審査結果報告書のとおり決定/, label);
    assert.doesNotMatch(item.notes.join(""), /確認が必要/, label);
  }
  // 平成13・14年の請願で、結果が空のまま残る案件はない。
  const blank = items.filter(entry => entry.kind === "請願" && entry.sortYear <= 2002
    && !entry.history.at(-1)?.result && !entry.official?.plenaryResult);
  assert.deepEqual(Array.from(blank, entry => entry.numberLabel), []);
});

test("平成13・14年の請願・陳情27件は委員会会議録の採決から結果を記録する", () => {
  const petitionContext = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/petitions.js", import.meta.url), "utf8"), petitionContext);
  const items = petitionContext.window.SHINAGAWA_PETITIONS.items;
  const expected = {
    "平成13年請願第5号": "趣旨採択", "平成13年請願第6号": "趣旨採択", "平成13年請願第7号": "不採択", "平成13年請願第8号": "趣旨採択",
    "平成13年請願第13号": "不採択", "平成13年請願第16号": "採択", "平成13年請願第17号": "不採択",
    "平成14年請願第1号": "趣旨採択", "平成14年請願第3号": "採択", "平成14年請願第4号": "不採択", "平成14年請願第10号": "不採択",
    "平成14年請願第12号": "採択", "平成14年請願第13号": "趣旨採択", "平成14年請願第14号": "趣旨採択", "平成14年請願第20号": "趣旨採択",
    "平成14年請願第21号": "趣旨採択", "平成14年陳情第5号": "趣旨採択",
    // 議事録データの議題一覧に無く、委員会会議録の本文から見つかった案件
    "平成13年請願第4号": "不採択", "平成13年請願第9号": "趣旨採択", "平成13年請願第15号": "不採択", "平成13年陳情第12号": "趣旨採択",
    "平成13年陳情第24号": "不採択", "平成14年請願第7号": "採択", "平成14年請願第9号": "不採択", "平成14年請願第11号": "不採択",
    "平成14年陳情第7号": "採択", "平成14年陳情第12号": "不採択"
  };
  for (const [label, result] of Object.entries(expected)) {
    const matches = items.filter(entry => entry.numberLabel === label);
    assert.equal(matches.length, 1, label);
    assert.equal(matches[0].history.at(-1).result, result, label);
    assert.match(matches[0].notes.join(""), /会議録で確認/, label);
  }
});

test("令和8年第3回定例会の議案は9月18日の付託から10月23日の表決まで校正原稿で追える", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "r08-3t");
  assert.equal(bills.length, 29);
  const draftPdf = /^https:\/\/gikai\.city\.shinagawa\.tokyo\.jp\/wp-content\/themes\/shinagawakugikai\/pdf\/2026\.\d\d\.\d\d[a-z0-9]+\.pdf$/;
  for (const bill of bills) {
    const timeline = billDetails[bill.id].timeline;
    assert.ok(timeline.length >= 2, bill.id);
    assert.ok(timeline.every(step => draftPdf.test(step.url)), bill.id);
    assert.ok(timeline.every(step => /^2026-(09|10)-\d\d$/.test(step.date)), bill.id);
  }
  const stages = (id, stage) => Array.from(billDetails[id].timeline.filter(step => step.stage === stage), step => step.date);
  // 区民・文教・総務・厚生・建設の各委員会は9月24日に審査・採決し、本会議の表決は10月23日。
  for (const [number, committee] of [[85, "区民委員会"], [86, "文教委員会"], [92, "総務委員会"], [98, "厚生委員会"], [106, "建設委員会"]]) {
    const timeline = billDetails[`r08-3t:第${number}号議案`].timeline;
    assert.deepEqual(Array.from(timeline, step => step.stage), ["上程", "委員会付託", "審査", "表決"], number);
    assert.match(timeline[1].label, new RegExp(committee), number);
    assert.deepEqual([timeline[0].date, timeline[1].date, timeline[2].date, timeline[3].date],
      ["2026-09-18", "2026-09-18", "2026-09-24", "2026-10-23"], number);
  }
  // 補正予算は所管3委員会が9月24日、総務委員会の総合審査が9月25日。
  assert.deepEqual(stages("r08-3t:第84号議案", "審査"), ["2026-09-24", "2026-09-24", "2026-09-24", "2026-09-25"]);
  assert.match(billDetails["r08-3t:第106号議案"].timeline.at(-1).label, /起立多数/);
  // 意見書案は請願採択（9月24日）と案文審議（9月25日）の後、追加日程で直ちに採決した。
  const immediate = billDetails["r08-3t:議員提出第3号議案"];
  assert.match(immediate.referral, /直ちに採決/);
  assert.deepEqual(stages("r08-3t:議員提出第3号議案", "委員会付託"), []);
  assert.equal(immediate.timeline.at(-1).date, "2026-10-23");
});

test("令和6・7年第3回定例会の決算5会計は付託から認定まで正式会議録で追える", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const keys = ["general", "national-health", "late-elderly", "nursing-care", "disaster-recovery"];
  const cases = [
    { meeting: "r06-3t", fiscal: 2023, referral: "2024-09-20", vote: "2024-10-25", decision: "2024-10-21",
      general: ["2024-10-02", "2024-10-03", "2024-10-07", "2024-10-08", "2024-10-10", "2024-10-11"], welfare: "2024-10-07", disaster: "2024-10-10", agenda: 13 },
    { meeting: "r07-3t", fiscal: 2024, referral: "2025-09-19", vote: "2025-10-23", decision: "2025-10-20",
      general: ["2025-09-30", "2025-10-02", "2025-10-03", "2025-10-06", "2025-10-07", "2025-10-15"], welfare: "2025-10-03", disaster: "2025-10-07", agenda: 26 }
  ];
  for (const c of cases) {
    const bills = civic.bills().filter(bill => bill.meetingId === c.meeting && bill.id.includes("settlement-"));
    assert.deepEqual(Array.from(bills, bill => bill.id).sort(), keys.map(key => `${c.meeting}:settlement-${c.fiscal}-${key}`).sort(), c.meeting);
    assert.ok(bills.every(bill => bill.result === "認定"), c.meeting);
    const detail = key => billDetails[`${c.meeting}:settlement-${c.fiscal}-${key}`].timeline;
    const dates = (key, stage) => Array.from(detail(key).filter(step => step.stage === stage), step => step.date);
    assert.deepEqual(dates("general", "審査"), [...c.general, c.decision], c.meeting);
    for (const key of ["national-health", "late-elderly", "nursing-care"]) assert.deepEqual(dates(key, "審査"), [c.welfare, c.decision], `${c.meeting} ${key}`);
    assert.deepEqual(dates("disaster-recovery", "審査"), [c.disaster, c.decision], c.meeting);
    keys.forEach((key, index) => {
      const timeline = detail(key);
      assert.deepEqual([timeline[0].stage, timeline[0].date, timeline[1].stage, timeline[1].date], ["上程", c.referral, "委員会付託", c.referral], key);
      assert.match(timeline[0].label, new RegExp(`日程第${c.agenda + index}として`), key);
      assert.equal(timeline.at(-1).date, c.vote, key);
      assert.ok(timeline.every(step => step.url.startsWith("https://kaigiroku.city.shinagawa.tokyo.jp/")), key);
    });
    assert.match(detail("disaster-recovery").at(-1).label, /異議なし/, c.meeting);
    assert.match(detail("general").at(-1).label, /起立多数/, c.meeting);
    assert.match(detail("nursing-care").at(-1).label, /3会計を一括/, c.meeting);
  }
});

test("令和8年第3回定例会の決算5会計は9月18日の付託から10月23日の認定まで校正原稿で追える", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const keys = ["general", "national-health", "late-elderly", "nursing-care", "disaster-recovery"];
  const bills = civic.bills().filter(bill => bill.meetingId === "r08-3t" && /settlement-2025-/.test(bill.id));
  assert.deepEqual(Array.from(bills, bill => bill.id).sort(), keys.map(key => `r08-3t:settlement-2025-${key}`).sort());
  assert.ok(bills.every(bill => bill.result === "認定"));
  const dates = (key, stage) => Array.from(billDetails[`r08-3t:settlement-2025-${key}`].timeline.filter(step => step.stage === stage), step => step.date);
  // 一般会計は決算特別委員会の7日間すべてで審査。国保・後期高齢・介護は10月6日、災害復旧は10月15日に審査し、10月20日に全会計を採決した。
  assert.deepEqual(dates("general", "審査"), ["2026-10-02", "2026-10-05", "2026-10-06", "2026-10-14", "2026-10-15", "2026-10-16", "2026-10-20"]);
  for (const key of ["national-health", "late-elderly", "nursing-care"]) assert.deepEqual(dates(key, "審査"), ["2026-10-06", "2026-10-20"], key);
  assert.deepEqual(dates("disaster-recovery", "審査"), ["2026-10-15", "2026-10-20"]);
  for (const key of keys) {
    const timeline = billDetails[`r08-3t:settlement-2025-${key}`].timeline;
    assert.deepEqual([timeline[0].stage, timeline[0].date, timeline[1].stage, timeline[1].date], ["上程", "2026-09-18", "委員会付託", "2026-09-18"], key);
    assert.equal(timeline.at(-1).date, "2026-10-23", key);
    assert.ok(timeline.every(step => step.url.startsWith("https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2026.")), key);
  }
  assert.match(billDetails["r08-3t:settlement-2025-disaster-recovery"].timeline.at(-1).label, /異議なし/);
  assert.match(billDetails["r08-3t:settlement-2025-general"].timeline.at(-1).label, /起立多数/);
  assert.match(billDetails["r08-3t:settlement-2025-late-elderly"].timeline.at(-1).label, /一括/);
});

test("平成30年第2回定例会の審議経過は補正予算の総合審査と即決を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "h30-2t");
  assert.equal(bills.length, 30);
  for (const bill of bills) {
    const number = Number(civic.normalize(bill.number).match(/\d+/)[0]);
    const timeline = billDetails[bill.id].timeline;
    const expected = number === 73 ? ["上程", "表決"]
      : number === 44 ? ["上程", "委員会付託", "審査", "審査", "審査", "審査", "審査", "表決"]
        : ["上程", "委員会付託", "審査", "表決"];
    assert.deepEqual(Array.from(timeline, step => step.stage), expected, bill.id);
    assert.equal(timeline[0].date, number === 73 ? "2018-07-11" : "2018-06-29", bill.id);
    assert.equal(timeline.at(-1).date, "2018-07-11", bill.id);
  }
  const budget = billDetails["h30-2t:第44号議案"].timeline;
  const reviewed = Array.from(budget.filter(step => step.stage === "審査"), step => [step.date, new URL(step.url).searchParams.get("Id")]);
  assert.deepEqual(reviewed, [["2018-07-02", "2812"], ["2018-07-02", "3510"], ["2018-07-02", "4236"],
    ["2018-07-02", "4944"], ["2018-07-03", "2112"]]);
  assert.match(billDetails["h30-2t:第73号議案"].referral, /直ちに採決/);
  assert.match(billDetails["h30-2t:第73号議案"].timeline.at(-1).label, /推薦のとおり賛成/);
});

test("平成13年第2回定例会は正式会議録で確認できた議案と取り下げを収録する", () => {
  const bills = civic.bills().filter(bill => bill.meetingId === "h13-2t");
  assert.equal(bills.length, 10);
  for (const bill of bills) {
    assert.equal(bill.voteDate, "2001-07-13", bill.id);
    assert.ok(bill.links.some(link => link.url.endsWith("Id=6#one")), bill.id);
  }
  assert.equal(bills.filter(bill => bill.result === "原案可決").length, 7);
  assert.equal(bills.find(bill => bill.number === "議員提出第5号議案").result, "原案否決");
  assert.equal(bills.find(bill => bill.number === "第68号議案").introducedOn, "2001-07-13");
  assert.equal(bills.find(bill => bill.number === "第69号議案").result, "推薦に賛成");
  for (const id of ["p-h12-s8", "p-h12-s14", "p-h13-c14"]) {
    const petition = context.window.SHINAGAWA_PETITIONS.items.find(item => item.id === id);
    assert.equal(petition.history.find(item => item.meetingId === "h13-2t").result, "取り下げ承認");
  }
});

test("平成13年の税軽減に関する請願2件は委員会の判断と意見書を記録し本会議結果は採択とする", () => {
  const { items } = context.window.SHINAGAWA_PETITIONS;
  const sourceContext = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/civic-sources.js", import.meta.url), "utf8"), sourceContext);
  const { petitionFollowup } = sourceContext.window.SHINAGAWA_CIVIC_SOURCES;
  for (const id of ["p-h13-s10", "p-h13-s11"]) {
    const item = items.find(petition => petition.id === id);
    assert.ok(item, id);
    assert.equal(item.history[0].meetingId, "h13-4t");
    assert.equal(item.latestResult, "採択");
    assert.match(item.notes.join(""), /11月6日.*区民委員会.*採択すべき/);
    // 会議録は定例会ではなく、案件の審査経過が持つ
    assert.match(item.history[0].links[0].url, /Id=18#one$/);
    assert.equal(petitionFollowup[id][0].date, "2001-12-07");
  }
});

test("令和8年の税軽減に関する意見書を会議録に明記された請願2件に結び付ける", () => {
  const sourceContext = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/civic-sources.js", import.meta.url), "utf8"), sourceContext);
  const { petitionFollowup } = sourceContext.window.SHINAGAWA_CIVIC_SOURCES;
  for (const id of ["p-r08-s6", "p-r08-s8"]) {
    assert.equal(petitionFollowup[id]?.[0].date, "2026-10-23");
    assert.match(petitionFollowup[id][0].relation.url, /2026\.10\.22gu\.pdf$/);
  }
});

test("平成13年の既掲載39案件と平成12年度決算5会計の審議経過を表示する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h13");
  assert.equal(bills.length, 39);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const idOf = (meeting, number) => `${meeting}:${number}`;
  // 第1回臨時会: 監査委員2人の選任同意を5月25日に直ちに採決
  for (const number of ["第59号議案", "第60号議案"]) {
    const timeline = rows(idOf("h13-1r", number));
    assert.equal(timeline.length, 2, number);
    assert.ok(timeline.every(step => step.date === "2001-05-25" && /Id=696#/.test(step.url)), number);
    assert.match(timeline.at(-1).label, /異議なしにより原案に同意/, number);
  }
  // 第2回: 常任委員会は7月2日に審査し、7月13日に全会一致で議決
  const tax = rows(idOf("h13-2t", "第61号議案"));
  assert.equal(tax[0].date, "2001-06-29");
  assert.match(tax[1].label, /区民委員会/);
  assert.equal(tax[2].date, "2001-07-02");
  assert.match(tax[2].url, /Id=2298#/);
  assert.equal(tax.at(-1).date, "2001-07-13");
  assert.match(tax.at(-1).label, /異議なし/);
  assert.match(rows(idOf("h13-2t", "第65号議案"))[2].url, /Id=1550#/);
  assert.match(rows(idOf("h13-2t", "第63号議案"))[2].url, /Id=2990#/);
  // 議員提出第5号は6月29日に追加上程し、厚生委員会・本会議とも否決
  const infants = rows(idOf("h13-2t", "議員提出第5号議案"));
  assert.match(infants[1].label, /厚生委員会/);
  assert.equal(infants[2].date, "2001-07-02");
  assert.match(infants.at(-1).label, /起立少数により否決/);
  // 教育委員の任命同意と人権擁護委員の推薦は7月13日に直ちに採決
  const education = bills.find(bill => bill.id === idOf("h13-2t", "第68号議案"));
  assert.equal(education.result, "同意");
  assert.equal(rows(education.id).length, 2);
  assert.match(rows(education.id).at(-1).label, /異議なしにより原案に同意/);
  const rights = bills.find(bill => bill.id === idOf("h13-2t", "第69号議案"));
  assert.equal(rights.result, "推薦に賛成");
  assert.equal(rows(rights.id).at(-1).date, "2001-07-13");
  // 第3回: 常任委員会は9月25日、街づくり特別委員会は9月27日に審査し、10月19日に議決
  assert.equal(rows(idOf("h13-3t", "第71号議案"))[2].date, "2001-09-25");
  assert.match(rows(idOf("h13-3t", "第71号議案")).at(-1).label, /異議なし/);
  for (const number of ["第72号議案", "第73号議案"]) {
    assert.match(rows(idOf("h13-3t", number)).at(-1).label, /起立多数/, number);
  }
  assert.match(rows(idOf("h13-3t", "第74号議案")).at(-1).label, /異議なし/);
  assert.equal(rows(idOf("h13-3t", "第75号議案"))[2].date, "2001-09-27");
  assert.match(rows(idOf("h13-3t", "第75号議案"))[1].label, /街づくり特別委員会/);
  assert.match(rows(idOf("h13-3t", "第75号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h13-3t", "第83号議案"))[1].label, /建設委員会/);
  // 補正予算は4常任委員会の分担審査と総務委員会の総合審査(いずれも9月25日)
  const supplement = rows(idOf("h13-3t", "第70号議案"));
  assert.equal(supplement.filter(step => step.stage === "審査").length, 5);
  assert.ok(supplement.some(step => step.date === "2001-09-25" && /総合審査/.test(step.label)));
  assert.equal(supplement.at(-1).date, "2001-10-19");
  // 人権擁護委員、会議規則、テロ決議は10月19日に直ちに採決
  const rights2 = bills.find(bill => bill.id === idOf("h13-3t", "第84号議案"));
  assert.equal(rights2.result, "推薦に賛成");
  for (const number of ["第84号議案", "議員提出第6号議案", "議員提出第7号議案"]) {
    assert.equal(rows(idOf("h13-3t", number)).length, 2, number);
    assert.equal(rows(idOf("h13-3t", number)).at(-1).date, "2001-10-19", number);
  }
  // 第4回: 給与条例2件は12月7日に追加上程し、休憩中の委員会で審査して同日議決
  for (const number of ["第85号議案", "第86号議案"]) {
    assert.ok(rows(idOf("h13-4t", number)).every(step => step.date === "2001-12-07"), number);
  }
  assert.match(rows(idOf("h13-4t", "第85号議案"))[2].label, /本会議休憩中.*総務委員会/);
  assert.match(rows(idOf("h13-4t", "第86号議案"))[2].label, /本会議休憩中.*文教委員会/);
  for (const number of [8, 9, 10]) {
    assert.equal(rows(idOf("h13-4t", `議員提出第${number}号議案`)).length, 2, number);
  }
  // 平成12年度決算: 4会計は起立多数、用地特別会計は全会一致・異議なし
  const settlements = bills.filter(bill => bill.result === "認定");
  assert.equal(settlements.length, 5);
  for (const bill of settlements) {
    const timeline = rows(bill.id);
    assert.match(timeline[0].url, /Id=10#/);
    assert.match(timeline[1].url, /Id=10#/);
    assert.ok(timeline.some(step => step.date === "2001-10-12" && /Id=1192#/.test(step.url)));
    assert.match(timeline.at(-1).url, /Id=12#/);
    const land = /17k0xcq/.test(bill.id);
    assert.match(timeline.at(-1).label, land ? /用地.*異議なし.*認定/ : /4会計を一括.*起立多数.*認定/);
  }
});

test("平成14年の既掲載88案件と平成13年度決算5会計の審議経過を表示する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h14");
  assert.equal(bills.length, 88);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const idOf = (meeting, number) => `${meeting}:${number}`;
  // 第1回定例会: 職員関係の条例は総務委員会が3月4日に審査し、3月28日に議決
  const org = rows(idOf("h14-1t", "第11号議案"));
  assert.match(org[0].label, /第11号/);
  assert.match(org[1].label, /総務委員会/);
  assert.equal(org[2].date, "2002-03-04");
  assert.match(org.at(-1).label, /異議なし/);
  assert.equal(org.at(-1).date, "2002-03-28");
  assert.match(rows(idOf("h14-1t", "第13号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h14-1t", "第19号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h14-1t", "第23号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h14-1t", "第24号議案")).at(-1).label, /異議なし/);
  // 目黒川工事の契約だけ3月5日に審査
  assert.equal(rows(idOf("h14-1t", "第31号議案"))[2].date, "2002-03-05");
  assert.match(rows(idOf("h14-1t", "第31号議案"))[2].url, /Id=1574#/);
  // 基金条例は3月11日の本会議で先に議決
  assert.equal(rows(idOf("h14-1t", "第26号議案")).at(-1).date, "2002-03-11");
  assert.match(rows(idOf("h14-1t", "第26号議案")).at(-1).url, /Id=26#/);
  // 補正予算は3月7日に採決し、介護保険だけ起立多数
  assert.equal(rows(idOf("h14-1t", "第1号議案")).at(-1).date, "2002-03-11");
  assert.match(rows(idOf("h14-1t", "第1号議案")).at(-1).label, /異議なし/);
  assert.match(rows(idOf("h14-1t", "第4号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h14-1t", "第1号議案"))[2].url, /Id=784#/);
  // 当初予算は3月22日の総括質疑のあと採決。介護保険特別会計の修正案は否決
  const general = rows(idOf("h14-1t", "第6号議案"));
  assert.match(general.find(step => step.date === "2002-03-22").label, /総括質疑/);
  assert.equal(general.at(-1).date, "2002-03-28");
  assert.match(general.at(-1).label, /起立多数/);
  const longTerm = rows(idOf("h14-1t", "第9号議案"));
  assert.match(longTerm.find(step => step.date === "2002-03-22").label, /修正案.*起立少数.*否決/);
  assert.equal(rows(idOf("h14-1t", "第7号議案")).find(step => step.date === "2002-03-12").url.match(/Id=(\d+)/)[1], "790");
  assert.equal(rows(idOf("h14-1t", "第10号議案")).find(step => step.date === "2002-03-11").url.match(/Id=(\d+)/)[1], "788");
  assert.match(rows(idOf("h14-1t", "第10号議案")).at(-1).label, /異議なし/);
  // 議員提出第1号は厚生委員会で否決、本会議でも起立少数で否決
  const care = rows(idOf("h14-1t", "議員提出第1号議案"));
  assert.match(care[1].label, /厚生委員会/);
  assert.equal(care[2].date, "2002-03-04");
  assert.match(care.at(-1).label, /起立少数により否決/);
  // 指定金融機関は3月28日に追加上程し、本会議休憩中に総務委員会で審査
  const bank = rows(idOf("h14-1t", "第32号議案"));
  assert.ok(bank.every(step => step.date === "2002-03-28"));
  assert.match(bank[2].label, /本会議休憩中.*総務委員会/);
  // 教育委員の任命同意と議員提出の決議は本会議で直ちに採決
  const education = bills.find(bill => bill.id === idOf("h14-1t", "第33号議案"));
  assert.equal(education.result, "同意");
  assert.equal(rows(education.id).length, 2);
  assert.match(rows(education.id).at(-1).label, /異議なしにより原案に同意/);
  assert.equal(rows(education.id).at(-1).date, "2002-03-28");
  assert.equal(rows(idOf("h14-1t", "議員提出第2号議案")).length, 2);
  // 第1回臨時会: 専決処分の承認、規則改正、監査委員2人の同意をその日に採決
  for (const number of ["第34号議案", "議員提出第3号議案", "第35号議案", "第36号議案"]) {
    const timeline = rows(idOf("h14-1r", number));
    assert.equal(timeline.length, 2, number);
    assert.ok(timeline.every(step => step.date === "2002-05-31" && /Id=698#/.test(step.url)), number);
  }
  assert.match(rows(idOf("h14-1r", "第34号議案")).at(-1).label, /承認/);
  assert.match(rows(idOf("h14-1r", "第35号議案")).at(-1).label, /同意/);
  // 第2回: 常任委員会は7月1日に審査、7月12日に議決。税条例だけ起立多数
  const lawyer = rows(idOf("h14-2t", "第37号議案"));
  assert.equal(lawyer[0].date, "2002-06-28");
  assert.equal(lawyer[2].date, "2002-07-01");
  assert.match(lawyer[2].url, /Id=1586#/);
  assert.equal(lawyer.at(-1).date, "2002-07-12");
  assert.match(rows(idOf("h14-2t", "第38号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h14-2t", "第43号議案"))[1].label, /建設委員会/);
  // 議員派遣は6月28日に討論のうえ起立多数、意見書2件は7月12日に直ちに採決
  const dispatch = rows(idOf("h14-2t", "議員提出第4号議案"));
  assert.equal(dispatch.length, 2);
  assert.equal(dispatch.at(-1).date, "2002-06-28");
  assert.match(dispatch.at(-1).label, /起立多数/);
  for (const number of ["議員提出第5号議案", "議員提出第6号議案"]) {
    assert.equal(rows(idOf("h14-2t", number)).length, 2, number);
    assert.equal(rows(idOf("h14-2t", number)).at(-1).date, "2002-07-12", number);
  }
  // 第3回: 住基ネット条例は9月24日・25日・10月10日の審査。修正案は否決、附帯決議を付して可決
  const network = rows(idOf("h14-3t", "第53号議案"));
  assert.equal(network.filter(step => step.stage === "審査").map(step => step.date).join(","), "2002-09-24,2002-09-25,2002-10-10");
  assert.match(network.find(step => step.date === "2002-10-10").label, /修正案.*賛成少数.*否決.*附帯決議/);
  assert.equal(network.at(-1).date, "2002-10-17");
  assert.equal(rows(idOf("h14-3t", "議員提出第8号議案")).length, 2);
  // 国保条例とひとり親医療費は9月25日の本会議で起立多数。再開発地区計画は街づくり特別委員会
  for (const number of ["第55号議案", "第56号議案"]) {
    assert.equal(rows(idOf("h14-3t", number)).at(-1).date, "2002-09-25", number);
    assert.match(rows(idOf("h14-3t", number)).at(-1).label, /起立多数/, number);
  }
  assert.equal(rows(idOf("h14-3t", "第57号議案"))[2].date, "2002-09-26");
  assert.match(rows(idOf("h14-3t", "第57号議案"))[1].label, /街づくり特別委員会/);
  assert.match(rows(idOf("h14-3t", "第61号議案")).at(-1).label, /起立多数/);
  assert.match(rows(idOf("h14-3t", "第60号議案")).at(-1).label, /異議なし/);
  // 補正予算は4常任委員会の分担審査と9月25日の総合審査
  const supplement = rows(idOf("h14-3t", "第52号議案"));
  assert.ok(supplement.some(step => step.date === "2002-09-25" && /総合審査/.test(step.label)));
  assert.equal(supplement.at(-1).date, "2002-10-17");
  // 乳幼児医療費の条例は議員提出で、厚生委員会・本会議とも否決
  const infants = rows(idOf("h14-3t", "議員提出第7号議案"));
  assert.match(infants[1].label, /厚生委員会/);
  assert.match(infants.at(-1).label, /起立少数により否決/);
  const rights = bills.find(bill => bill.id === idOf("h14-3t", "第62号議案"));
  assert.equal(rights.result, "推薦に賛成");
  assert.equal(rows(rights.id).length, 2);
  assert.equal(rows(rights.id).at(-1).date, "2002-10-17");
  for (const number of [9, 10, 11, 12, 13]) {
    assert.equal(rows(idOf("h14-3t", `議員提出第${number}号議案`)).length, 2, number);
  }
  // 第4回: 11月25日に審査、12月5日に議決。地区計画条例だけ街づくり特別委員会で起立多数
  assert.equal(rows("h14-4t:record-1fjrrc")[2].date, "2002-11-25");
  assert.match(rows("h14-4t:record-1fjrrc").at(-1).label, /異議なし/);
  assert.equal(rows("h14-4t:record-sfnvtb")[2].date, "2002-11-27");
  assert.match(rows("h14-4t:record-sfnvtb").at(-1).label, /起立多数/);
  // 給与条例2件は12月5日に追加上程し、休憩中の委員会で審査して同日議決
  for (const key of ["14nv50q", "79nprf"]) {
    assert.ok(rows(`h14-4t:record-${key}`).every(step => step.date === "2002-12-05"), key);
  }
  assert.match(rows("h14-4t:record-14nv50q")[2].label, /本会議休憩中/);
  // 平成13年度決算: 4会計は起立多数、用地特別会計は全会一致・異議なし
  const settlements = bills.filter(bill => bill.result === "認定");
  assert.equal(settlements.length, 5);
  for (const bill of settlements) {
    const timeline = rows(bill.id);
    assert.match(timeline[0].url, /Id=38#/);
    assert.match(timeline[1].url, /Id=38#/);
    assert.ok(timeline.some(step => step.date === "2002-10-11" && /Id=1208#/.test(step.url)));
    assert.match(timeline.at(-1).url, /Id=42#/);
    const land = /8ilket/.test(bill.id);
    assert.match(timeline.at(-1).label, land ? /用地.*異議なし.*認定/ : /4会計を一括.*起立多数.*認定/);
  }
});

test("平成15年の既掲載61案件と平成14年度決算5会計の審議経過を表示する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h15");
  // 定例会66件と臨時会4件
  assert.equal(bills.length, 70);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  // 第3回の補正予算2件は審議経過を分け、第38号の経過に第51号を混ぜない
  assert.ok(rows("h15-3t:record-kfmnyc").every(step => !/第51号/.test(step.label)));
  assert.deepEqual(Array.from(rows("h15-3t:第51号議案"), step => step.stage), ["上程", "表決"]);
  // 第1回定例会: 組織条例は総務委員会、3月3日に審査し、3月28日に議決
  assert.match(rows("h15-1t:record-tl68h8")[0].label, /第10号/);
  assert.match(rows("h15-1t:record-tl68h8")[1].label, /総務委員会/);
  assert.equal(rows("h15-1t:record-tl68h8")[2].date, "2003-03-03");
  assert.match(rows("h15-1t:record-tl68h8").at(-1).label, /起立多数/);
  assert.equal(rows("h15-1t:record-tl68h8").at(-1).date, "2003-03-28");
  // 歩行喫煙の防止条例は記名投票で採決された
  assert.match(rows("h15-1t:record-12zesyv").at(-1).label, /記名投票.*賛成31票/);
  assert.match(rows("h15-1t:record-1vei5uh").at(-1).label, /起立多数/);
  // 補正予算は3月7日に採決、3月11日の本会議で議決。国保など3特別会計は起立多数
  assert.equal(rows("h15-1t:record-eiv46x").at(-1).date, "2003-03-11");
  assert.match(rows("h15-1t:record-eiv46x").at(-1).label, /異議なし/);
  assert.match(rows("h15-1t:record-1xoeary").at(-1).label, /起立多数/);
  // 一般会計予算は共産党の修正案を総括質疑後に否決
  const budget = rows("h15-1t:record-zhqy2p");
  assert.match(budget.find(step => step.date === "2003-03-24").label, /修正案/);
  assert.equal(budget.at(-1).date, "2003-03-28");
  assert.equal(rows("h15-1t:record-y642ob").find(step => step.date === "2003-03-11").url.match(/Id=(\d+)/)[1], "806");
  // 議員提出の2条例は委員会で否決され、本会議でも起立少数で否決
  assert.match(rows("h15-1t:record-1cnpzgm")[1].label, /総務委員会/);
  assert.match(rows("h15-1t:record-1cnpzgm").at(-1).label, /起立少数により否決/);
  assert.match(rows("h15-1t:record-nws65h")[1].label, /厚生委員会/);
  // 第2回: 税条例は本会議休憩中に審査して同日議決、目黒川工事のみ7月1日に審査
  assert.ok(rows("h15-2t:record-1h02ejd").every(step => step.date === "2003-06-27"));
  assert.match(rows("h15-2t:record-1h02ejd")[2].label, /本会議休憩中/);
  assert.match(rows("h15-2t:record-1h02ejd").at(-1).label, /起立多数/);
  assert.equal(rows("h15-2t:record-zm87ex")[2].date, "2003-07-01");
  assert.ok(rows("h15-2t:record-wm1y27").some(step => step.date === "2003-07-01" && /総合審査/.test(step.label)));
  assert.equal(rows("h15-2t:record-wm1y27").at(-1).date, "2003-07-11");
  // 第3回: 廃棄物条例は清掃制度特別委員会、教育委員の任命は本会議で直ちに同意
  assert.match(rows("h15-3t:record-1i72ssb")[1].label, /清掃制度特別委員会/);
  assert.equal(rows("h15-3t:record-1i72ssb")[2].date, "2003-10-02");
  assert.match(rows("h15-3t:record-1eir1qf").at(-1).label, /起立多数/);
  const education = bills.find(bill => bill.id === "h15-3t:record-omedba");
  assert.equal(education.result, "同意");
  assert.equal(rows(education.id).length, 2);
  assert.match(rows(education.id).at(-1).label, /異議なしにより原案に同意/);
  assert.equal(rows(education.id).at(-1).date, "2003-09-26");
  // 第38号の補正予算は10月14日に議決
  const supplement = rows("h15-3t:record-kfmnyc");
  assert.ok(supplement.some(step => step.date === "2003-09-30" && /総合審査/.test(step.label)));
  assert.equal(supplement.at(-1).date, "2003-10-14");
  assert.match(supplement.at(-1).label, /第38号/);
  // 第4回: 給与条例の3件は12月5日に追加上程し、休憩中の委員会で審査して同日議決
  for (const key of ["5ybwq8", "fwpvlp", "1qtybi9"]) {
    assert.ok(rows(`h15-4t:record-${key}`).every(step => step.date === "2003-12-05"), key);
  }
  assert.match(rows("h15-4t:record-5ybwq8")[2].label, /本会議休憩中/);
  assert.match(rows("h15-4t:record-1ovyb8x").at(-1).label, /起立多数/);
  assert.match(rows("h15-4t:record-16tky86").at(-1).label, /起立多数/);
  // 平成14年度決算: 一般・老人保健・介護の3会計は起立多数、国保・用地は異議なし
  const settlements = bills.filter(bill => bill.result === "認定");
  assert.equal(settlements.length, 5);
  for (const bill of settlements) {
    const timeline = rows(bill.id);
    assert.match(timeline[0].url, /Id=68#/);
    assert.match(timeline[1].url, /Id=68#/);
    assert.ok(timeline.some(step => step.date === "2003-10-20" && /Id=1224#/.test(step.url)));
    assert.match(timeline.at(-1).url, /Id=72#/);
    const unanimous = /national-health|land/.test(bill.id);
    assert.match(timeline.at(-1).label, unanimous ? /2会計を一括.*異議なし.*認定/ : /3会計を一括.*起立多数.*認定/);
  }
});

test("平成16年の既掲載56案件と平成15年度決算5会計の審議経過を表示する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h16");
  // 定例会61件と臨時会14件
  assert.equal(bills.length, 75);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  // 第1回定例会: 組織条例は総務委員会、保育料は厚生委員会、手数料条例のみ翌日に審査
  assert.match(rows("h16-1t:record-1b3mo0s")[0].label, /第10号/);
  assert.match(rows("h16-1t:record-1b3mo0s")[1].label, /総務委員会/);
  assert.equal(rows("h16-1t:record-1b3mo0s").at(-1).date, "2004-03-24");
  assert.equal(rows("h16-1t:record-1ggn5qc")[2].date, "2004-03-02");
  assert.match(rows("h16-1t:record-1ggn5qc").at(-1).label, /異議なし/);
  assert.match(rows("h16-1t:record-18sgfeq").at(-1).label, /起立多数/);
  // 指定管理者の2件は別の施設で、議案番号が違う
  assert.match(rows("h16-1t:record-4d492t")[0].label, /第31号/);
  assert.match(rows("h16-1t:record-1u9j0dn")[0].label, /第32号/);
  // 補正予算は3月5日に採決、3月9日の本会議で議決。一般会計予算の修正案は否決
  assert.equal(rows("h16-1t:record-gm0eln").at(-1).date, "2004-03-09");
  assert.equal(rows("h16-1t:record-asodl6").at(-1).label, "本会議で起立多数により原案可決");
  const budget = rows("h16-1t:record-4yv504");
  assert.match(budget.find(step => step.date === "2004-03-17").label, /修正案/);
  assert.equal(budget.at(-1).date, "2004-03-24");
  // 人事案件は本会議で直ちに採決
  assert.equal(rows("h16-1t:record-15maw1y").length, 2);
  assert.match(rows("h16-1t:record-150lw8v")[0].label, /第36号から第42号/);
  assert.match(rows("h16-3t:record-xs6b26").at(-1).label, /起立多数により原案に同意/);
  assert.equal(rows("h16-3t:record-xs6b26").at(-1).date, "2004-09-24");
  // 第4回定例会の条例は全員起立、専決処分は街づくり特別委員会
  assert.match(rows("h16-4t:record-vr93z9").at(-1).label, /全員起立/);
  assert.match(rows("h16-4t:record-1jfv2o5")[1].label, /街づくり特別委員会/);
  // 第3回定例会の補正予算は所管委員会の審査と総務委員会の総合審査
  assert.ok(rows("h16-3t:record-20mnby").some(step => step.date === "2004-09-28" && /総合審査/.test(step.label)));
  const settlements = bills.filter(bill => bill.result === "認定");
  assert.equal(settlements.length, 5);
  for (const bill of settlements) {
    const timeline = rows(bill.id);
    assert.match(timeline[0].url, /Id=98#/);
    assert.match(timeline[1].url, /Id=98#/);
    assert.match(timeline.at(-1).url, /Id=100#/);
    assert.match(timeline.at(-1).label, /land/.test(bill.id) ? /異議なし.*認定/ : /4会計を一括.*起立多数.*認定/);
  }
});

test("平成17年の既掲載105案件と平成16年度決算5会計の審議経過を表示する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h17");
  // 定例会110件と臨時会2件
  assert.equal(bills.length, 112);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  assert.match(rows("h17-4t:record-7ryk32")[0].label, /第85号/);
  assert.match(rows("h17-4t:record-nurjwb")[0].label, /第105号/);
  assert.match(rows("h17-3t:record-3g6fad").at(-1).label, /区長推薦のとおり賛成/);
  assert.match(rows("h17-1t:record-1hfsy2w").find(step => step.date === "2005-03-22").label, /修正案/);
  const settlements = bills.filter(bill => bill.result === "認定");
  assert.equal(settlements.length, 5);
  for (const bill of settlements) {
    const timeline = rows(bill.id);
    assert.match(timeline[0].url, /Id=126#/);
    assert.match(timeline[1].url, /Id=126#/);
    assert.match(timeline.at(-1).url, /Id=130#/);
    assert.match(timeline.at(-1).label, /old-age-medical|land/.test(bill.id)
      ? /2会計を一括.*異議なし.*認定/
      : /3会計を一括.*起立多数.*認定/);
  }
});

test("平成18年の既掲載78案件と平成17年度決算5会計の審議経過を表示する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h18");
  // 定例会83件と臨時会6件
  assert.equal(bills.length, 89);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const dates = id => Array.from(rows(id), step => step.date);
  assert.deepEqual(dates("h18-1t:record-z1y8km"), ["2006-03-09", "2006-03-09", "2006-03-16", "2006-03-28"]);
  assert.match(rows("h18-1t:record-nr3fdr")[2].label, /休憩中/);
  assert.match(rows("h18-2t:record-1x72r5p").at(-1).label, /起立多数/);
  assert.equal(bills.filter(bill => bill.result === "同意").length, 4);
  const settlements = bills.filter(bill => bill.result === "認定");
  assert.equal(settlements.length, 5);
  for (const bill of settlements) {
    const timeline = rows(bill.id);
    assert.match(timeline[0].url, /Id=158#/);
    assert.match(timeline[1].url, /Id=162#/);
    assert.match(timeline.at(-1).url, /Id=164#/);
    assert.match(timeline.at(-1).label, /old-age-medical|land/.test(bill.id)
      ? /2会計を一括.*異議なし.*認定/
      : /3会計を一括.*起立多数.*認定/);
  }
});

test("平成19年の90案件は先行採決、継続審査、推薦、決算認定を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h19");
  // 定例会90件と臨時会7件
  assert.equal(bills.length, 97);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h19-1t:record-14t3n3z"), ["176", "176", "874", "178"]);
  assert.deepEqual(docs("h19-1t:record-110ubfj"), ["176", "176", "3874", "3876", "180"]);
  assert.match(rows("h19-1t:record-11g5afp").find(step => step.date === "2007-03-19").label, /修正案/);
  assert.match(rows("h19-2t:record-1ywvkna").at(-1).label, /区長推薦のとおり賛成/);
  assert.match(rows("h19-3t:record-cb4v13").at(-1).label, /起立多数.*同意/);
  assert.equal(bills.filter(bill => bill.result === "同意").length, 8);
  assert.deepEqual(docs("h19-3t:record-9ob1ik"), ["190", "190", "2496", "192"]);
  assert.match(rows("h19-4t:record-1j0di6f").at(-1).label, /起立少数.*否決/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 4);
  assert.match(rows("h19-3t:fy2006-old-age-medical").at(-1).label, /4会計を一括.*起立多数.*認定/);
});

test("平成20年の87案件は休憩中審査、議員派遣、会計別の決算認定を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h20");
  // 定例会87件と臨時会14件
  assert.equal(bills.length, 101);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h20-1t:record-ygej8a"), ["210", "210", "3198", "210"]);
  assert.match(rows("h20-1t:record-ygej8a")[2].label, /休憩中/);
  assert.match(rows("h20-2t:record-yosqow").at(-1).label, /派遣を決定/);
  assert.match(rows("h20-4t:record-osuat4")[0].label, /第89号議案/);
  assert.match(rows("h20-3t:fy2007-old-age-medical").at(-1).label, /単独.*異議なし.*認定/);
  assert.match(rows("h20-3t:fy2007-general").at(-1).label, /3会計を一括.*起立多数.*認定/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 4);
});

test("平成21年の107案件は同名補正予算と会期途中の採決を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h21");
  // 定例会96件と臨時会11件
  assert.equal(bills.length, 107);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.match(rows("h21-1t:record-72hvkr")[0].label, /第3号議案/);
  assert.match(rows("h21-1t:record-raqlmg")[0].label, /第48号議案/);
  assert.deepEqual(docs("h21-1t:record-raqlmg"), ["234", "234", "910", "236"]);
  assert.match(rows("h21-1t:record-10qhvos").at(-1).label, /起立少数.*否決/);
  assert.deepEqual(docs("h21-3t:record-rm5gej"), ["248", "248", "2560", "3246", "3956", "4680", "1834", "250"]);
  assert.deepEqual(docs("h21-4t:record-h2wjmz"), ["256", "256", "1838", "258"]);
  assert.match(rows("h21-3t:fy2008-old-age-medical").at(-1).label, /5会計を一括.*起立多数.*認定/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 5);
});

test("平成22年の112案件は同名の専決処分と施設、採決日を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h22");
  // 定例会112件と臨時会5件
  assert.equal(bills.length, 117);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h22-1t:record-1o0hlwc"), ["270", "270", "1848", "270"]);
  assert.match(rows("h22-1t:record-7zopqu")[0].label, /第40号議案/);
  assert.match(rows("h22-1t:record-1findib")[0].label, /第41号議案/);
  assert.match(rows("h22-1t:record-1hb5zss").at(-1).label, /起立多数.*同意/);
  assert.match(rows("h22-2t:record-wglmts").at(-1).label, /起立少数.*否決/);
  assert.deepEqual(docs("h22-3t:record-1sn2o54"), ["280", "280"]);
  assert.match(rows("h22-4t:record-eezc2k")[0].label, /第98号議案/);
  assert.match(rows("h22-4t:record-ozfzon")[0].label, /第112号議案/);
  assert.match(rows("h22-3t:fy2009-old-age-medical").at(-1).label, /単独.*異議なし.*認定/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 5);
});

test("平成23年の76案件は同名施設、起立全員、老人保健医療の単独認定を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h23");
  // 定例会76件と臨時会4件
  assert.equal(bills.length, 80);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h23-1t:record-1k5fvlu"), ["294", "294", "948", "950", "952", "954", "956", "958", "960", "298"]);
  assert.match(rows("h23-2t:record-1g70bp5").at(-1).label, /起立全員.*可決/);
  assert.match(rows("h23-4t:record-urr06p")[0].label, /第64号議案/);
  assert.match(rows("h23-4t:record-1gd9me7")[0].label, /第69号議案/);
  assert.match(rows("h23-4t:record-17niviu").at(-1).label, /起立少数.*否決/);
  assert.deepEqual(docs("h23-3t:fy2010-old-age-medical"), ["308", "308", "1344", "1352", "310"]);
  assert.match(rows("h23-3t:fy2010-old-age-medical").at(-1).label, /単独.*異議なし.*認定/);
  assert.match(rows("h23-3t:fy2010-general").at(-1).label, /一括.*起立多数.*認定/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 5);
});

test("平成24年の95案件は撤回承認、再提出、決算認定を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.yearId === "h24");
  // 定例会95件と臨時会1件
  assert.equal(bills.length, 96);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
    assert.ok(timeline.every(step => /Template=document&Id=\d+#one$/.test(step.url)), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h24-1t:record-1m71nt7"), ["322", "322", "966", "968", "970", "972", "974", "976", "978", "326"]);
  assert.deepEqual(docs("h24-2t:record-1jfod24"), ["330", "330", "3326", "4040", "1918", "332"]);
  assert.match(rows("h24-2t:record-19m3eu0").at(-1).label, /起立少数.*否決/);
  assert.match(rows("h24-3t:record-145hqe").at(-1).label, /撤回.*承認/);
  assert.match(rows("h24-4t:record-x7exlz").at(-1).label, /原案可決/);
  assert.deepEqual(docs("h24-4t:record-n6b8y9"), ["342", "342", "1930", "346"]);
  assert.deepEqual(docs("h24-4t:record-5xt70m"), ["342", "342", "4058", "346"]);
  assert.deepEqual(docs("h24-4t:record-rtyx6x"), ["342", "342", "1930", "344"]);
  assert.match(rows("h24-4t:record-17bvc43")[2].label, /休憩中/);
  assert.match(rows("h24-3t:fy2011-general").at(-1).label, /一括.*起立多数.*認定/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 4);
  assert.equal(bills.find(bill => bill.id === "h24-1t:record-2xqgnu").result, "同意");
  assert.equal(bills.find(bill => bill.id === "h24-1t:record-1ncf697").result, "推薦に賛成");
});

test("平成25年前半55案件は予算の審査日と本会議の採決方法を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h25-1t", "h25-2t"].includes(bill.meetingId));
  assert.equal(bills.length, 55);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails[id].timeline;
  const docs = id => Array.from(rows(id), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h25-1t:record-hej3b8"), ["352", "352", "984", "986", "988", "990", "992", "994", "996", "356"]);
  assert.deepEqual(docs("h25-1t:record-lptphp"), ["352", "352", "988", "996", "356"]);
  assert.match(rows("h25-1t:record-1tytuvf").at(-1).label, /起立少数.*否決/);
  assert.match(rows("h25-2t:record-wiiwr9").at(-1).label, /起立全員.*可決/);
  assert.deepEqual(docs("h25-2t:record-110k50u"), ["364", "364", "1954", "364"]);
  assert.equal(bills.find(bill => bill.id === "h25-1t:record-1bcb5c5").result, "推薦に賛成");
  assert.equal(bills.find(bill => bill.id === "h25-2t:record-1cyp7jg").result, "同意");
});

test("平成25年秋冬31案件は施設別の指定管理、決算認定、議決不要を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h25-3t", "h25-4t"].includes(bill.meetingId));
  assert.equal(bills.length, 31);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.ok(timeline.every((step, i) => !i || timeline[i - 1].date <= step.date), bill.id);
    assert.equal(timeline.at(-1).stage, bill.result === "議決不要" ? "議事処理" : "表決", bill.id);
  }
  const rows = id => billDetails[id].timeline;
  assert.match(rows("h25-4t:record-1pxoopy")[0].label, /第72号議案/);
  assert.match(rows("h25-4t:record-1pxoopy")[2].url, /Id=4808#one$/);
  assert.match(rows("h25-4t:record-1btuoxk")[0].label, /第74号議案/);
  assert.match(rows("h25-4t:record-1btuoxk")[2].url, /Id=3372#one$/);
  assert.match(rows("h25-4t:record-tr8mfr").at(-1).label, /一事不再議.*議決不要/);
  assert.match(rows("h25-3t:fy2012-general").at(-1).label, /一括.*起立多数.*認定/);
  assert.equal(bills.filter(bill => bill.result === "認定").length, 4);
  assert.equal(bills.find(bill => bill.id === "h25-4t:record-1nr83hi").result, "推薦に賛成");
});

test("平成26年秋冬49案件は会期内の異なる採決日と決算認定を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h26-3t", "h26-4t"].includes(bill.meetingId));
  assert.equal(bills.length, 49);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h26-3t:record-y3j94h"), ["396", "396", "2708", "3398", "4120", "4836", "1998", "398"]);
  assert.deepEqual(docs("h26-3t:record-1e074gp"), ["396", "396", "3398", "1998", "400"]);
  assert.deepEqual(docs("h26-3t:第78号議案"), ["400", "400", "2000", "400"]);
  assert.deepEqual(docs("h26-3t:fy2013-long-term-care"), ["396", "396", "1392", "1400", "400"]);
  assert.match(rows("h26-3t:auckland-delegation").at(-1).label, /起立多数/);
  assert.equal(bills.find(bill => bill.id === "h26-3t:record-runkgd").result, "同意");
});

test("平成27年秋冬61案件は既存IDを保ち修正案と原案の採決を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h27-3t", "h27-4t"].includes(bill.meetingId));
  assert.equal(bills.length, 62);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h27-3t:record-1xf1ne1"), ["426", "426", "2732", "3426", "4148", "4864", "2028", "428"]);
  assert.deepEqual(docs("h27-3t:fy2014-long-term-care"), ["426", "426", "1408", "1416", "428"]);
  assert.deepEqual(docs("h27-4t:record-167iv2g"), ["432", "432", "4156", "4870", "2034", "436"]);
  const voting = rows("h27-4t:record-widfa2").filter(item => item.stage === "表決");
  assert.equal(voting.length, 2);
  assert.match(voting[0].label, /修正案/);
  assert.match(voting[1].label, /修正部分を除く原案/);
  for (const id of ["h27-3t:record-sd4jn9", "h27-4t:record-17tqznr", "h27-4t:record-3h3mj3"]) {
    assert.equal(bills.find(bill => bill.id === id).result, "同意", id);
  }
});

test("平成28年秋冬の40件は決算の採決単位と即決案件を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h28-3t", "h28-4t"].includes(bill.meetingId));
  assert.equal(bills.length, 40);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h28-3t:第85号議案"), ["458", "458", "2762", "3456", "4894", "2058", "460"]);
  assert.match(rows("h28-3t:fy2015-general").at(-1).label, /単独.*認定/);
  assert.match(rows("h28-3t:fy2015-long-term-care").at(-1).label, /3会計を一括.*認定/);
  assert.deepEqual(docs("h28-3t:urban-conference-delegation"), ["458", "458"]);
  assert.deepEqual(docs("h28-4t:第94号議案"), ["464", "464", "3462", "4188", "4900", "2064", "468"]);
  assert.deepEqual(docs("h28-4t:第114号議案"), ["464", "464", "4900", "466"]);
  assert.equal(bills.find(bill => bill.id === "h28-4t:第116号議案").result, "推薦に賛成");
});

test("平成29年秋冬の29議案と平成28年度決算4会計に正式会議録をひも付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h29-3t", "h29-4t"].includes(bill.meetingId));
  assert.equal(bills.length, 33);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const documents = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(documents("h29-3t:第59号議案"), ["488", "488", "2790", "3486", "4212", "4922", "2088", "490"]);
  assert.deepEqual(documents("h29-3t:第71号議案"), ["490", "490", "2090", "490"]);
  assert.deepEqual(documents("h29-4t:第83号議案"), ["498", "498", "4930", "498"]);
  assert.match(rows("h29-4t:議員提出第3号議案").at(-1).label, /起立多数/);
  const settlements = bills.filter(bill => bill.id.includes("settlement-2016-"));
  assert.equal(settlements.length, 4);
  for (const bill of settlements) {
    assert.equal(bill.number, "");
    assert.equal(bill.result, "認定");
    assert.match(rows(bill.id).at(-1).label, /4会計を一括.*認定/);
  }
  assert.deepEqual(documents("h29-3t:settlement-2016-general"), ["488", "488", "1436", "1438", "1440", "1442", "1444", "1446", "1448", "492"]);
});

test("平成31年第1回定例会の請願・陳情29件は会期別結果を受理年と枝番ごとに保持する", () => {
  const { meetings, items } = context.window.SHINAGAWA_PETITIONS;
  const meetingId = "r01-1t";
  const officialUrl = "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/h31_01/h31_01t";
  assert.equal(meetings[meetingId].name, "平成31年第1回定例会");
  assert.ok(meetings[meetingId].links.some(link => link.url === officialUrl));
  const history = new Map(items.flatMap(item => item.history.filter(entry => entry.meetingId === meetingId)
    .map(entry => [item.id, entry])));
  assert.equal(history.size, 29);
  assert.equal(db.years.r01.petitions.filter(item => item.meetingId === meetingId).length, 29);
  for (const [id, result] of [["p-h28-c5", "不採択"], ["p-h30-s17", "継続審査"], ["p-h31-c3", "趣旨採択"],
    ["p-h31-s6", "不採択"], ["p-h31-c5", "継続審査"], ["p-h31-c5-2", "継続審査"]]) {
    assert.equal(history.get(id)?.result, result, id);
  }
  const unfinished = items.find(item => item.id === "p-h31-c5-2");
  assert.equal(unfinished.official.plenaryResult, "審議未了※");
  assert.equal(unfinished.latestResult, "審議未了※");
  assert.equal(unfinished.status, "審議未了");
  assert.equal(unfinished.latestMeetingLabel, "平成31年第1回定例会");
  assert.equal(unfinished.latestResultSourceLabel, "公式一覧");
});

test("平成31年第1回定例会の質問55項目から質問者ごとの正式会議録に進める", () => {
  const year = db.years.r01;
  load("data/r01-plenary-minutes.js");
  const questions = year.questions.filter(item => item.meetingId === "r01-1t");
  assert.equal(questions.length, 10);
  assert.equal(questions.reduce((count, item) => count + item.topics.length, 0), 55);
  assert.equal(questions.filter(item => item.kind === "代表質問").length, 4);
  assert.match(year.meetings.find(meeting => meeting.id === "r01-1t").questionsSection.title, /正式会議録/);
  for (const question of questions) {
    const { sessionId, voiceIndex } = question.fullText;
    const filename = `../data/minutes/r01/${sessionId}.js`;
    const source = readFileSync(new URL(filename, import.meta.url), "utf8");
    const payload = JSON.parse(source.match(/registerMinutes\((\{.*\})\);/s)[1]);
    assert.equal(payload.sourceType, "formal", question.member);
    assert.equal(payload.voices[voiceIndex - 1].speaker, `${question.member}君`);
    assert.ok(question.links.some(link => link.type === "minutes" && link.url === payload.sourceUrl));
  }
});

test("平成14年の請願7件は委員会の判断と意見書を掲載し本会議結果を採択とする", () => {
  const { items } = context.window.SHINAGAWA_PETITIONS;
  const sourceContext = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/civic-sources.js", import.meta.url), "utf8"), sourceContext);
  const { petitionFollowup } = sourceContext.window.SHINAGAWA_CIVIC_SOURCES;
  for (const [numbers, meeting, date, source, opinion, committee] of [
    [[5], "h14-2t", "2002-07-12", 34, 5, "総務委員会"],
    [[8], "h14-2t", "2002-07-12", 34, 6, "建設委員会"],
    [[15], "h14-3t", "2002-10-17", 42, 12, "文教委員会"],
    [[16, 17], "h14-3t", "2002-10-17", 42, 11, "区民委員会"],
    [[18, 19], "h14-3t", "2002-10-17", 42, 10, "区民委員会"]
  ]) {
    for (const number of numbers) {
      const id = `p-h14-s${number}`;
      const item = items.find(petition => petition.id === id);
      assert.ok(item, id);
      assert.equal(item.latestResult, "採択");
      assert.deepEqual(Array.from(item.history, entry => entry.meetingId), [meeting]);
      assert.match(item.notes.join(""), new RegExp(committee + ".*全会一致.*採択"));
      const [event] = petitionFollowup[id];
      assert.equal(event.stage, "議会からの意見書");
      assert.equal(event.date, date);
      assert.match(event.source.url, new RegExp(`Id=${source}#one$`));
      assert.match(event.source.locator, new RegExp(`議員提出第${opinion}号議案`));
      assert.ok(item.history[0].links.some(link => link.url === event.source.url), id);
    }
  }
});

test("平成13年第3回定例会は番号付き議案17件と平成12年度の決算5件を収録する", () => {
  const bills = civic.bills().filter(bill => bill.meetingId === "h13-3t");
  const numbered = bills.filter(bill => bill.number);
  const accounts = bills.filter(bill => !bill.number);
  assert.deepEqual(Array.from(numbered, bill => bill.number).sort(), [
    ...Array.from({ length: 15 }, (_, index) => `第${70 + index}号議案`), "議員提出第6号議案", "議員提出第7号議案"
  ].sort());
  assert.equal(accounts.length, 5);
  assert.equal(new Set(accounts.map(bill => bill.id)).size, 5);
  for (const bill of bills) {
    const immediate = ["第84号議案", "議員提出第6号議案", "議員提出第7号議案"].includes(bill.number);
    assert.equal(bill.introducedOn, immediate ? "2001-10-19" : "2001-09-21", bill.id);
    assert.equal(bill.voteDate, "2001-10-19", bill.id);
    assert.ok(bill.links.some(link => link.url.endsWith("Id=12#one")), bill.id);
    if (!immediate) assert.ok(bill.links.some(link => link.url.endsWith("Id=10#one")), bill.id);
  }
  for (const account of accounts) {
    assert.match(account.title, /^平成12年度品川区.+会計歳入歳出決算$/);
    assert.equal(account.result, "認定");
    assert.equal(account.referral, "決算特別委員会");
  }
  assert.equal(numbered.find(bill => bill.number === "第84号議案").result, "推薦に賛成");
  assert.match(numbered.find(bill => bill.number === "第75号議案").committeeResult, /9月27日/);
  assert.match(numbered.find(bill => bill.number === "第70号議案").referral, /総合審査は総務委員会/);
});

test("平成13年第4回定例会は休憩中の委員会審査と本会議の即決を区別する", () => {
  const bills = civic.bills().filter(bill => bill.meetingId === "h13-4t");
  assert.deepEqual(Array.from(bills, bill => bill.number), [
    "第85号議案", "第86号議案", "議員提出第8号議案", "議員提出第9号議案", "議員提出第10号議案"
  ]);
  for (const bill of bills) {
    assert.equal(bill.introducedOn, "2001-12-07", bill.id);
    assert.equal(bill.voteDate, "2001-12-07", bill.id);
    assert.equal(bill.result, "原案可決", bill.id);
    assert.ok(bill.links.some(link => link.url.endsWith("Id=18#one")), bill.id);
  }
  assert.equal(bills[0].referral, "総務委員会");
  assert.equal(bills[1].referral, "文教委員会");
  assert.match(bills[1].committeeResult, /休憩中/);
  for (const bill of bills.slice(2)) assert.equal(bill.referral, "本会議で直ちに採決");
  assert.match(bills[2].summary, /区民委員会が平成13年請願第10号・第11号を採択すべきと決定/);
});

test("平成14年第1〜3回定例会は会期内の異なる採決日を区別する", () => {
  load("data/h14.js");
  const range = (start, end) => Array.from({ length: end - start + 1 }, (_, index) => start + index);
  const expected = [
    ["h14-1t", range(1, 33), [1, 2], [
      ["2002-03-11", 6, "26"], ["2002-03-28", 29, "28"]
    ]],
    ["h14-2t", range(37, 51), [4, 5, 6], [
      ["2002-06-28", 1, "32"], ["2002-07-12", 17, "34"]
    ]],
    ["h14-3t", range(52, 62), range(7, 13), [
      ["2002-09-25", 2, "40"], ["2002-10-17", 21, "42"]
    ]]
  ];
  const bills = civic.bills();
  for (const [meetingId, ordinary, member, votes] of expected) {
    const items = bills.filter(bill => bill.meetingId === meetingId);
    const numbered = [...ordinary.map(number => `第${number}号議案`), ...member.map(number => `議員提出第${number}号議案`)];
    assert.deepEqual(Array.from(items.filter(bill => bill.number), bill => bill.number).sort(), numbered.sort());
    assert.equal(items.length, votes.reduce((sum, [, count]) => sum + count, 0));
    for (const [date, count, locator] of votes) {
      const voted = items.filter(bill => bill.voteDate === date);
      assert.equal(voted.length, count, meetingId + " " + date);
      assert.ok(voted.every(bill => bill.links.some(link => link.url.endsWith(`Id=${locator}#one`))));
    }
  }
  const bill = (meeting, number) => bills.find(item => item.meetingId === meeting && item.number === number);
  const bank = bill("h14-1t", "第32号議案");
  assert.equal(bank.introducedOn, "2002-03-28");
  assert.equal(bank.referral, "総務委員会");
  assert.match(bank.committeeResult, /休憩中/);
  assert.equal(bill("h14-1t", "第33号議案").result, "同意");
  assert.equal(bill("h14-1t", "議員提出第1号議案").result, "原案否決");
  assert.equal(bill("h14-2t", "議員提出第4号議案").referral, "本会議で直ちに採決");
  assert.equal(bill("h14-3t", "議員提出第7号議案").result, "原案否決");
  assert.match(bill("h14-3t", "第53号議案").committeeResult, /修正案/);
  assert.equal(bill("h14-3t", "議員提出第8号議案").result, "原案可決");
  assert.equal(bill("h14-3t", "第62号議案").result, "推薦に賛成");
  const accounts = bills.filter(item => item.meetingId === "h14-3t" && !item.number);
  assert.equal(accounts.length, 5);
  assert.ok(accounts.every(item => item.result === "認定" && item.referral === "決算特別委員会"));
});

test("平成14年の取り下げ承認を元の受理番号と当日の会議録に結び付ける", () => {
  load("data/petitions.js");
  const known = [
    ["p-h13-c20", "h14-1t", "24"], ["p-h14-s2", "h14-2t", "32"], ["p-h13-s14", "h14-2t", "34"]
  ];
  const petitions = context.window.SHINAGAWA_PETITIONS;
  for (const [id, meeting, source] of known) {
    const item = petitions.items.find(entry => entry.id === id);
    assert.equal(item?.history.find(entry => entry.meetingId === meeting)?.result, "取り下げ承認", id);
    const entry = item.history.find(row => row.meetingId === meeting);
    assert.ok(entry.links.some(link => link.url.endsWith(`Id=${source}#one`)), id);
  }
});

test("平成13・14年の臨時会の議案6件を会期と正式会議録に結び付ける", () => {
  load("data/h13.js");
  load("data/h14.js");
  const bills = civic.bills();
  for (const [meetingId, date, source, expected] of [
    ["h13-1r", "2001-05-25", 696, [["第59号議案", "同意"], ["第60号議案", "同意"]]],
    ["h14-1r", "2002-05-31", 698, [
      ["第34号議案", "承認"], ["議員提出第3号議案", "原案可決"], ["第35号議案", "同意"], ["第36号議案", "同意"]
    ]]
  ]) {
    const rows = bills.filter(bill => bill.meetingId === meetingId);
    assert.deepEqual(Array.from(rows, bill => [bill.number, bill.result]), expected);
    for (const bill of rows) {
      assert.equal(bill.meeting.type, "臨時会");
      assert.equal(bill.introducedOn, date, bill.id);
      assert.equal(bill.voteDate, date, bill.id);
      assert.equal(bill.referral, "本会議で直ちに採決", bill.id);
      assert.ok(bill.links.some(link => link.url.endsWith(`Id=${source}#one`)), bill.id);
    }
  }
  const audit = bills.filter(bill => ["h13-1r", "h14-1r"].includes(bill.meetingId) && bill.result === "同意");
  assert.equal(new Set(audit.map(bill => bill.id)).size, 4);
});

test("平成14年第4回定例会に議案番号を補っても詳細URLと識別子を維持する", () => {
  load("data/h14.js");
  const rows = civic.bills().filter(bill => bill.meetingId === "h14-4t");
  const expected = [
    [63, "record-1fjrrc", "建設委員会"],
    [64, "record-38rzo5", "建設委員会"],
    [65, "record-sfnvtb", "街づくり特別委員会"],
    [66, "record-ic4arx", "建設委員会"],
    [67, "record-s8eha4", "総務委員会"],
    [68, "record-x5k4dd", "総務委員会"],
    [69, "record-14nv50q", "総務委員会"],
    [70, "record-79nprf", "文教委員会"]
  ];
  assert.equal(rows.length, expected.length);
  for (const [number, key, committee] of expected) {
    const id = `h14-4t:${key}`;
    const bill = rows.find(row => row.id === id);
    assert.equal(bill.number, `第${number}号議案`, id);
    assert.equal(new URL(civic.billUrl(bill), "https://example.invalid/").searchParams.get("id"), id);
    assert.equal(bill.introducedOn, number < 69 ? "2002-11-22" : "2002-12-05");
    assert.equal(bill.voteDate, "2002-12-05");
    assert.equal(bill.referral, committee);
    assert.equal(bill.result, "原案可決");
    assert.ok(bill.links.some(link => link.url.endsWith("Id=48#one")));
    assert.equal(bill.links.some(link => link.url.endsWith("Id=46#one")), number < 69);
  }
  assert.match(rows.find(bill => bill.number === "第65号議案").committeeResult, /11月27日.*賛成多数/);
  assert.match(rows.find(bill => bill.number === "第70号議案").committeeResult, /休憩中/);
});

test("提出前の案文審議日を議案の提出日として表示しない", async () => {
  const url = new URLSearchParams({ id: "r07-3t:議員提出第4号議案" });
  const page = createContext({ window: {}, location: { search: "?" + url }, document: {}, URLSearchParams });
  for (const path of ["data/site.js", "data/r07.js", "data/r07-complete.js", "civic-data.js",
    "data/civic-sources.js", "civic-content.js", "civic-ui.js", "civic-legislation.js"]) {
    runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), page, { filename: path });
  }
  page.window.SHINAGAWA_CIVIC.loadYears = async () => {};
  page.window.SHINAGAWA_CIVIC.loadScript = async () => {};
  const root = {};
  await page.window.SHINAGAWA_LEGISLATION.legislation(root, false);
  assert.match(root.innerHTML, /<dt>提出日<\/dt><dd>未収録<\/dd>/);
  assert.match(root.innerHTML, /2025-09-24.*提出前の意見書案文を審議/);
});

test("自動取り込みの表決は、手で確かめた7会期とまったく同じになる", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const fixture = JSON.parse(readFileSync(new URL("./fixtures/votes-hand-verified.json", import.meta.url), "utf8"));
  for (const [sessionId, expected] of Object.entries(fixture.sessions)) {
    const session = voteSessions[sessionId];
    assert.ok(session, sessionId);
    assert.equal(session.name, expected.name, sessionId);
    assert.equal(session.source.url.split("/").pop(), expected.file, sessionId);
    assert.deepEqual(Array.from(session.roster, item => `${item.group}:${item.memberId}`), expected.roster, sessionId);
    assert.equal(session.chairColumn, expected.chairColumn, sessionId);
    const actual = Object.fromEntries(Object.entries(votes)
      .filter(([, vote]) => vote.session === sessionId)
      .map(([id, vote]) => [id.slice(sessionId.length + 1), `${vote.page}|${vote.symbols}`]));
    assert.deepEqual(actual, expected.votes, sessionId);
  }
});

test("令和の表決は令和元年第1回臨時会から、公式PDFを確認した全会期を収録する", () => {
  const { voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const ids = Object.keys(voteSessions);
  assert.ok(ids.includes("r01-1r"));
  assert.ok(ids.includes("r03-2t"));
  assert.ok(ids.includes("r06-4t"));
  // 令和元年〜令和8年の45会期すべて（修正案と原案の2回採決がある令和2年第3回臨時会を含む）
  assert.equal(ids.filter(id => id.startsWith("r") && id !== "r01-1t").length, 45);
  // 議案台帳の抜けを補った会期（行の開きタグの抜け・「議　　案」の空白・「第57号」の書き方）
  for (const id of ["r01-2t", "r03-1r", "r04-1t", "r04-3t", "r08-1r"]) assert.ok(ids.includes(id), id);
  for (const [id, session] of Object.entries(voteSessions)) {
    assert.match(session.source.url, /^https:\/\/gikai\.city\.shinagawa\.tokyo\.jp\/wp-content\/themes\/shinagawakugikai\/pdf\/[\w.-]+\.pdf$/, id);
    // 会派の略称は年によって意味が違う（令和元年の「自民」は品川区議会自民党）。正式名を会期ごとに持つ
    for (const group of new Set(session.roster.map(item => item.group))) {
      if (group !== "無所属") assert.ok(session.groupNames?.[group], `${id} ${group}`);
    }
  }
  assert.equal(voteSessions["r08-3t"].groupNames["自民"], "品川区議会自民党・無所属の会");
});

test("平成31年第1回定例会は改元前の39列で全35議案の賛否を収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = voteSessions["r01-1t"];
  assert.match(session.source.url, /\/h31_02t\.pdf$/);
  assert.equal(session.roster.length, 39);
  assert.equal(session.roster[session.chairColumn].memberId, "x-matsuzawa-toshiyuki");
  const numbers = Array.from({ length: 33 }, (_, i) => `第${i + 1}号議案`);
  numbers.push("議員提出第1号議案", "議員提出第2号議案");
  assert.equal(Object.keys(votes).filter(id => id.startsWith("r01-1t:")).length, 35);
  for (const number of numbers) {
    assert.match(votes[`r01-1t:${number}`].symbols, /^[〇×]{38}長$/, number);
  }
  for (const [number, yes] of [["第1号議案", 30], ["議員提出第1号議案", 13], ["議員提出第2号議案", 38]]) {
    assert.equal(votes[`r01-1t:${number}`].symbols.match(/〇/g).length, yes, number);
  }
});

test("審議経過は即決・休憩中の審査・修正案の採決を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const stages = id => Array.from(billDetails[id].timeline, event => event.stage);
  for (const n of [79, 80, 81]) {
    assert.deepEqual(stages(`h26-2r:第${n}号議案`), ["上程", "委員会付託", "審査", "表決"]);
  }
  for (const id of ["h26-1r:第34号議案", "h28-1r:第51号議案"]) {
    assert.deepEqual(stages(id), ["上程", "表決"]);
  }
  const votes = billDetails["h27-4t:record-widfa2"].timeline.filter(event => event.stage === "表決");
  assert.deepEqual(Array.from(votes, event => event.label), ["修正案を可決", "修正部分を除く原案を可決"]);
});

test("平成26年の臨時会、否決議案、決算認定を収録する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h26.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills();
  assert.equal(bills.length, 109);
  assert.equal(bills.filter(bill => bill.splitPartyVote).length, 33);
  assert.equal(bills.filter(bill => bill.meetingId === "h26-3t" && bill.result === "認定").length, 4);
  assert.equal(bills.find(bill => bill.meetingId === "h26-2t" && bill.number === "議員提出第1号議案").result, "否決");
  assert.equal(bills.find(bill => bill.meetingId === "h26-1r").result, "同意");
  assert.equal(bills.filter(bill => bill.meetingId === "h26-2r").length, 3);
});

test("平成27年第1回定例会の議案番号と18件の会派別賛否を照合する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h27.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h27-1t");
  const byNumber = new Map(bills.map(bill => [bill.number, bill]));
  assert.equal(byNumber.size, 50);
  for (let n = 1; n <= 48; n++) assert.ok(byNumber.has(`第${n}号議案`));
  for (const n of [1, 2]) assert.ok(byNumber.has(`議員提出第${n}号議案`));
  assert.equal(byNumber.get("第42号議案").id, "h27-1t:record-r5et7z");
  assert.equal(byNumber.get("第43号議案").id, "h27-1t:record-rnr25k");
  assert.equal(bills.filter(bill => bill.splitPartyVote).length, 18);
  for (const n of [1, 4, 5, 6, 7, 8, 17, 20, 21, 27, 28, 29, 32, 34, 36, 42, 43, 46]) {
    const bill = byNumber.get(`第${n}号議案`);
    assert.equal(bill.splitPartyVote, "賛成：自民、公明、民・改、無品（2人）、無所属議員5人。反対：共産。");
    assert.ok(bill.meeting.partyVoteSource.url.endsWith("/249.pdf#page=10"));
  }
});

test("平成27年5月と7月の議案番号・会派別賛否を会期ごとに照合する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h27.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills();
  for (const [id, count, numbers] of [
    ["h27-1r", 7, ["第52号議案", "第53号議案", "議員提出第3号議案"]],
    ["h27-2t", 16, ["第55号議案", "第57号議案", "第59号議案", "第61号議案", "第63号議案", "議員提出第7号議案"]]
  ]) {
    const rows = bills.filter(bill => bill.meetingId === id);
    assert.equal(new Set(rows.map(bill => bill.number)).size, count);
    const reported = rows.filter(bill => bill.splitPartyVote);
    assert.deepEqual(Array.from(reported, bill => bill.number).sort(), numbers.sort());
    assert.ok(reported.every(bill => bill.meeting.partyVoteSource.url.endsWith("/251.pdf#page=8")));
  }
  const opinion = bills.find(bill => bill.meetingId === "h27-2t" && bill.number === "議員提出第7号議案");
  assert.match(opinion.splitPartyVote, /反対：自・未、公明/);
  const excluded = bills.filter(bill => bill.meetingId === "h27-1r" && bill.splitPartyVote);
  assert.ok(excluded.every(bill => bill.summary.includes("除斥")));
});

test("平成27年第3回定例会の決算4会計と附帯決議を区別する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h27.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const rows = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h27-3t");
  assert.equal(rows.length, 26);
  const accounts = rows.filter(bill => bill.result === "認定");
  assert.equal(accounts.length, 4);
  assert.ok(accounts.every(bill => bill.title.includes("歳入歳出決算") && bill.splitPartyVote.endsWith("反対：共産。")));
  const reported = rows.filter(bill => bill.splitPartyVote);
  assert.equal(reported.length, 9);
  assert.ok(reported.every(bill => bill.meeting.partyVoteSource.url.endsWith("/252.pdf#page=6")));
  for (const n of [67, 69, 70, 71, 76]) {
    const bill = reported.find(row => row.number === `第${n}号議案`);
    assert.match(bill.splitPartyVote, [69, 70, 71].includes(n) ? /反対：共産、ネット。/ : /反対：共産。/);
  }
  assert.match(rows.find(row => row.number === "議員提出第10号議案").title, /附帯決議/);
});

test("平成27年第4回の修正可決と平成28年第1回臨時会の議決を収録する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h27.js", "data/h28.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills();
  const regular = bills.filter(bill => bill.meetingId === "h27-4t");
  assert.equal(new Set(regular.map(bill => bill.number)).size, 36);
  assert.equal(regular.filter(bill => bill.splitPartyVote).length, 12);
  const amended = regular.find(bill => bill.number === "議員提出第12号議案");
  assert.equal(amended.result, "修正可決");
  assert.match(amended.splitPartyVote, /修正案と修正部分を除く原案/);
  const special = bills.filter(bill => bill.meetingId === "h28-1r");
  assert.equal(special.length, 2);
  assert.match(special.find(bill => bill.title === "議員派遣の件").splitPartyVote, /反対：共産、維・無、ネット/);
});

test("平成26年前半56案件は休憩中の審査と否決案件の採決を確認できる", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h26-1t", "h26-2t"].includes(bill.meetingId));
  assert.equal(bills.length, 56);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h26-1t:record-71oxxh"), ["382", "382", "1002", "1004", "1006", "1008", "1010", "1012", "1014", "386"]);
  assert.deepEqual(docs("h26-1t:record-uolrt3"), ["386", "386", "1978", "386"]);
  assert.deepEqual(docs("h26-2t:record-164kgge"), ["390", "390", "2698", "3388", "4108", "4826", "1988", "392"]);
  assert.deepEqual(docs("h26-2t:record-2xbal5"), ["390", "390", "3388", "392"]);
  assert.match(rows("h26-2t:record-2xbal5").at(-1).label, /起立少数.*否決/);
  assert.match(rows("h26-2t:record-fczakp").at(-1).label, /起立全員.*原案可決/);
  assert.match(rows("h26-2t:record-4aftpl").at(-1).label, /起立多数.*原案可決/);
  assert.equal(bills.find(bill => bill.id === "h26-1t:record-u8pl1z").result, "同意");
  assert.equal(bills.find(bill => bill.id === "h26-2t:record-3w0fhq").result, "推薦に賛成");
});

test("平成27年前半73案件から正式会議録と複数日にわたる審査を確認できる", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h27-1t", "h27-1r", "h27-2t"].includes(bill.meetingId));
  assert.equal(bills.length, 73);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const billAt = (meeting, number) => bills.find(bill => bill.meetingId === meeting && bill.number === number);
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs(billAt("h27-1t", "第5号議案").id), ["412", "412", "1020", "1022", "1024", "1026", "1028", "1030", "1032", "416"]);
  assert.deepEqual(docs("h27-1t:record-nc4jou"), ["414", "414", "3412", "416"]);
  assert.deepEqual(docs("h27-1r:第49号議案"), ["746", "746", "4852", "2014", "748"]);
  assert.deepEqual(docs("h27-2t:record-1h84lkw"), ["420", "420", "2724", "3418", "4138", "4856", "2020", "422"]);
  assert.match(rows("h27-1r:第52号議案").at(-1).label, /除斥.*同意/);
  assert.match(rows("h27-2t:議員提出第7号議案").at(-1).label, /討論後、起立多数/);
  assert.equal(billAt("h27-1t", "第47号議案").result, "同意");
  assert.equal(billAt("h27-1t", "第48号議案").result, "推薦に賛成");
});

test("平成28年前半87案件の会議録で予算審査と同意・推薦を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h28-1t", "h28-1r", "h28-2t"].includes(bill.meetingId));
  assert.equal(bills.length, 87);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h28-1t:第5号議案"), ["442", "442", "1038", "1040", "1042", "1044", "1046", "1048", "1050", "446"]);
  assert.deepEqual(docs("h28-2t:第52号議案"), ["450", "450", "2754", "3448", "4172", "4886", "2050", "452"]);
  assert.deepEqual(docs("h28-2t:第53号議案"), ["450", "450", "3448", "2050", "452"]);
  assert.deepEqual(docs("h28-2t:第77号議案"), ["450", "450", "2050", "452"]);
  const results = new Map(bills.map(bill => [bill.id, bill.result]));
  assert.equal(results.get("h28-1t:第49号議案"), "同意");
  assert.equal(results.get("h28-1t:第50号議案"), "推薦に賛成");
  assert.equal(results.get("h28-2t:第78号議案"), "同意");
  assert.equal(results.get("h28-2t:第84号議案"), "推薦に賛成");
  assert.match(rows("h28-1r:rio-delegation").at(-1).label, /討論後、起立多数/);
});

test("平成28年第1回定例会は区議会だより掲載の20議案だけに会派別賛否を持つ", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h28.js", "civic-data.js", "data/civic-sources.js", "data/votes.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h28-1t");
  assert.equal(bills.length, 51);
  assert.equal(bills.filter(bill => bill.result === "原案可決").length, 49);
  const reported = bills.filter(bill => bill.splitPartyVote);
  const numbers = rows => Array.from(rows, bill => Number(bill.number.match(/第(\d+)号/)[1])).sort((a, b) => a - b);
  assert.deepEqual(numbers(reported), [1, 2, 5, 6, 7, 8, 11, 12, 13, 16, 19, 21, 22, 23, 24, 30, 32, 39, 40, 41]);
  assert.deepEqual(numbers(reported.filter(bill => bill.splitPartyVote.includes("賛成1人・反対2人"))), [12, 13, 19, 39, 40]);
  assert.ok(reported.every(bill => bill.meeting.partyVoteSource.url.endsWith("/255.pdf#page=10")));
  assert.ok(reported.every(bill => !sandbox.window.SHINAGAWA_CIVIC_SOURCES.votes[bill.id]));
});

test("平成28年第2回定例会の補正予算と議員派遣の賛否を区別する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h28.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h28-2t");
  assert.equal(bills.length, 34);
  const reported = bills.filter(bill => bill.splitPartyVote);
  assert.equal(reported.length, 2);
  const [budget, delegation] = reported;
  assert.equal(budget.id, "h28-2t:第52号議案");
  assert.match(budget.splitPartyVote, /反対：共産、ネット/);
  assert.equal(delegation.title, "議員派遣の件");
  assert.equal(delegation.number, "");
  assert.equal(delegation.result, "原案可決");
  assert.match(delegation.splitPartyVote, /反対：共産、維・無/);
  assert.ok(reported.every(bill => bill.splitPartyVote.includes("自・未（10人）")));
  assert.ok(reported.every(bill => bill.meeting.partyVoteSource.url.endsWith("/257.pdf#page=8")));
});

test("平成28年第3回定例会の4会計の認定と会派別賛否を照合する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h28.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h28-3t");
  assert.equal(bills.length, 16);
  const reported = bills.filter(bill => bill.splitPartyVote);
  assert.equal(reported.length, 5);
  const accounts = bills.filter(bill => bill.result === "認定");
  assert.equal(accounts.length, 4);
  assert.ok(accounts.every(bill => bill.splitPartyVote.includes(bill.title.includes("一般会計") ? "反対：共産、ネット。" : "反対：共産。")));
  assert.ok(reported.every(bill => bill.splitPartyVote.includes("自・未（10人）") && bill.meeting.partyVoteSource.url.endsWith("/258.pdf#page=5")));
  assert.match(reported.find(bill => bill.id === "h28-3t:第87号議案").splitPartyVote, /反対：共産。/);
  for (const title of ["議員提出第2号議案", "議員提出第3号議案", "議員派遣の件"]) {
    assert.equal(bills.find(bill => bill.number === title || bill.title === title)?.result, "原案可決");
  }
});

test("平成28年第4回定例会の羽田空港意見書と11件の会派別賛否を照合する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h28.js", "civic-data.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h28-4t");
  assert.equal(bills.length, 24);
  for (const bill of bills) {
    assert.equal(bill.result, bill.id === "h28-4t:第116号議案" ? "推薦に賛成" : "原案可決", bill.id);
  }
  const opinion = bills.find(bill => bill.number === "議員提出第4号議案");
  assert.equal(opinion.title, "羽田空港飛行経路についての意見書");
  const reported = bills.filter(bill => bill.splitPartyVote);
  assert.equal(reported.length, 11);
  for (const number of [94, 95, 96, 101, 102, 110, 111, 112, 113, 114, 115]) {
    const bill = reported.find(item => item.id === "h28-4t:第" + number + "号議案");
    assert.match(bill.splitPartyVote, number >= 113 ? /維・無は賛成1人・反対2人/ : /反対：共産。/);
    assert.match(bill.splitPartyVote, /自・未（10人）/);
    assert.ok(bill.meeting.partyVoteSource.url.endsWith("/260.pdf#page=8"));
  }
});

test("平成29年第1回定例会は37議案の賛否と採決ごとの欠席を収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = voteSessions["h29-1t"];
  assert.equal(session.source.url.split("/").pop(), "h29_01t.pdf");
  assert.equal(session.roster.length, 40);
  assert.equal(session.chairColumn, 2);
  assert.equal(session.roster[session.chairColumn].memberId, "x-osawa-shinichi");
  assert.equal(session.roster[3].memberId, "x-sawada-hirokazu");
  const bills = civic.bills().filter(bill => bill.meetingId === "h29-1t");
  assert.equal(bills.length, 37);
  assert.ok(bills.every(bill => votes[bill.id]?.symbols.length === 40));
  assert.ok(bills.every(bill => votes[bill.id]?.symbols[2] === "長"));
  assert.equal(bills.filter(bill => votes[bill.id].type === "split").length, 21);
  for (let number = 1; number <= 4; number++) {
    const { symbols } = votes[`h29-1t:第${number}号議案`];
    const absent = Array.from(symbols, (mark, column) => mark === "欠" ? session.roster[column].memberId : null).filter(Boolean);
    assert.deepEqual(absent, ["x-sawada-hirokazu", "x-asano-hiroyuki"]);
  }
  assert.ok(!votes["h29-1t:第5号議案"].symbols.includes("欠"));
});

test("平成29年第1回臨時会の議長交代・除斥・継続審査を収録する", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h29.js", "civic-data.js", "data/civic-sources.js", "data/votes.js", "data/petitions.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const { SHINAGAWA_CIVIC: civic, SHINAGAWA_CIVIC_SOURCES: data, SHINAGAWA_PETITIONS: ledger } = sandbox.window;
  const bills = civic.bills().filter(bill => bill.meetingId === "h29-1r");
  assert.equal(bills.length, 3);
  for (const [index, bill] of bills.entries()) {
    const vote = data.votes[bill.id];
    const roster = data.voteSessions[vote.session].roster;
    assert.equal(bill.number, `第${38 + index}号議案`);
    assert.equal(vote.symbols.length, 40);
    assert.equal(roster[vote.symbols.indexOf("長")].memberId, index === 0 ? "x-osawa-shinichi" : "x-matsuzawa-toshiyuki");
    assert.equal([...vote.symbols].filter(mark => mark === "〇").length, index === 0 ? 39 : 31);
    assert.equal([...vote.symbols].filter(mark => mark === "×").length, index === 0 ? 0 : 7);
    assert.equal(vote.symbols.indexOf("除"), [-1, 10, 30][index]);
  }
  const cases = ledger.items.filter(item => item.history.some(row => row.meetingId === "h29-1r"));
  assert.equal(cases.length, 11);
  assert.ok(cases.every(item => item.history.find(row => row.meetingId === "h29-1r").result === "継続審査"));
});

test("平成29年第2回定例会は18議案の賛否を当時の38人の列に結び付ける", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = voteSessions["h29-2t"];
  assert.equal(session.source.url.split("/").pop(), "h29_02t.pdf");
  assert.equal(session.roster.length, 38);
  assert.equal(session.roster[7].memberId, "x-matsuzawa-toshiyuki");
  assert.equal(session.chairColumn, 7);
  assert.equal(session.groupNames["維・無"], "維新・無所属品川");
  const bills = civic.bills().filter(bill => bill.meetingId === "h29-2t");
  assert.equal(bills.length, 18);
  for (const bill of bills) {
    const vote = votes[bill.id];
    assert.equal(vote.symbols.length, 38, bill.id);
    assert.equal(vote.symbols[7], "長", bill.id);
    assert.equal(vote.type, bill.id === "h29-2t:第48号議案" ? "split" : "unanimous", bill.id);
  }
  const split = votes["h29-2t:第48号議案"];
  assert.equal(split.symbols, "〇".repeat(7) + "長" + "〇".repeat(11) + "×".repeat(7) + "〇".repeat(12));
});

test("平成29年第3回定例会は原本の番号の飛びをまたいで38人と15議案を結び付ける", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = voteSessions["h29-3t"];
  assert.equal(session.source.url.split("/").pop(), "h29_03t.pdf");
  assert.equal(session.roster.length, 38);
  assert.equal(session.chairColumn, 7);
  assert.deepEqual(Array.from(session.roster.slice(31, 35), entry => entry.memberId),
    ["yukihiro_sugai", "masanori_fujiwara", "x-tanaka-sayaka", "yumiko_yoshida"]);
  const bills = civic.bills().filter(bill => bill.meetingId === "h29-3t" && bill.number);
  assert.equal(bills.length, 15);
  assert.ok(bills.every(bill => votes[bill.id]?.symbols.length === 38 && votes[bill.id].symbols[7] === "長"));
  assert.deepEqual(Array.from(bills.filter(bill => votes[bill.id].type === "split"), bill => bill.id).sort(),
    ["h29-3t:第59号議案", "h29-3t:第63号議案"]);
  for (const id of ["第59号議案", "第63号議案"]) {
    assert.equal(votes[`h29-3t:${id}`].symbols.slice(31, 35), "〇〇××");
  }
  assert.equal(bills.find(bill => bill.id === "h29-3t:議員提出第1号議案").title, "品川区基本構想の議会の議決に関する条例");
  assert.equal(bills.find(bill => bill.id === "h29-3t:議員提出第2号議案").title, "固定資産税・都市計画税の軽減措置の継続を求める意見書");
});

test("平成29年第4回定例会は議員提出の意見書を含む14議案の賛否を収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = voteSessions["h29-4t"];
  assert.equal(session.source.url.split("/").pop(), "h29_04t.pdf");
  assert.equal(session.roster.length, 38);
  assert.equal(session.chairColumn, 37);
  assert.equal(session.roster[37].memberId, "x-matsuzawa-toshiyuki");
  assert.equal(session.groupNames["無品"], "無所属品川");

  const bills = civic.bills().filter(bill => bill.meetingId === "h29-4t");
  assert.equal(bills.length, 14);
  assert.ok(bills.every(bill => votes[bill.id]?.symbols.length === 38 && votes[bill.id].symbols[37] === "長"));
  assert.equal(bills.filter(bill => votes[bill.id].type === "split").length, 10);

  const opinion = bills.find(bill => bill.id === "h29-4t:議員提出第3号議案");
  assert.equal(opinion.title, "東京都受動喫煙防止条例化に関する意見書");
  assert.ok(opinion.links.some(link => link.url.endsWith("/29120506.pdf")));
  assert.equal(votes[opinion.id].symbols, "〇".repeat(18) + "×".repeat(7) + "〇".repeat(7) + "××〇×〇長");
});

test("平成30年第2回定例会の議案30件に表決と当時の38人の列が結び付く", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = voteSessions["h30-2t"];
  assert.equal(session.source.url.split("/").pop(), "h30_02t.pdf");
  assert.equal(session.roster.length, 38);
  assert.equal(session.groupNames["民・無"], "国民民主党・無所属クラブ");
  assert.equal(session.roster[session.chairColumn].memberId, "takako_konno");
  assert.equal(session.roster.at(-1).memberId, "x-matsuzawa-toshiyuki");
  const bills = civic.bills().filter(bill => bill.meetingId === "h30-2t");
  assert.equal(bills.length, 30);
  assert.ok(bills.every(bill => votes[bill.id]?.symbols.at(-1) === "欠"));
  assert.deepEqual(Array.from(bills.filter(bill => votes[bill.id]?.type === "split"), bill => civic.normalize(bill.number)),
    ["第47号議案", "第54号議案", "第55号議案"]);
  const split = votes["h30-2t:第47号議案"];
  assert.deepEqual(Array.from(split.symbols, (mark, column) => mark === "×" ? session.roster[column].group : null)
    .filter(Boolean), ["共産", "共産", "共産", "共産", "共産", "共産", "共産", "ネット", "ネット"]);
});

test("平成30年第1回臨時会の動議と陳情の議決を会期別に確認できる", () => {
  const sandbox = createContext({ window: {} });
  for (const file of ["data/site.js", "data/h30.js", "data/h30-complete.js", "civic-data.js", "data/civic-sources.js", "data/votes.js", "data/petitions.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  const year = sandbox.window.SHINAGAWA_DB.years.h30;
  const bills = sandbox.window.SHINAGAWA_CIVIC.bills().filter(bill => bill.meetingId === "h30-1r");
  assert.equal(bills.length, 1);
  const [motion] = bills;
  assert.equal(motion.title, "議長の不信任に関する動議");
  assert.equal(motion.number, "");
  assert.equal(motion.result, "原案可決");
  assert.match(motion.summary, /無記名投票.*投票総数29票.*賛成19票、反対10票.*7票は棄権/);
  assert.equal(sandbox.window.SHINAGAWA_CIVIC_SOURCES.votes[motion.id], undefined);
  assert.ok(motion.meeting.events.some(event => event.title === "行財政改革特別委員会設置に関する動議"));
  const petitions = year.petitions.filter(item => item.meetingId === "h30-1r");
  assert.deepEqual(Array.from(petitions, item => [item.number, item.result]), [
    ["平成30年陳情第3号", "不採択"], ["平成30年陳情第4号", "不採択"],
    ["平成29年陳情第15号", "趣旨採択"], ["平成30年陳情第7号", "不採択"]
  ]);
  for (const item of petitions) {
    const earlier = year.petitions.find(previous => previous.meetingId === "h30-1t" && previous.title === item.title);
    assert.equal(earlier.number, item.number);
    assert.equal(earlier.result, "継続審査");
    const entry = sandbox.window.SHINAGAWA_PETITIONS.items.find(row => row.numberLabel === item.number);
    assert.deepEqual(Array.from(entry.history.filter(row => row.meetingId.startsWith("h30-")), row => [row.meetingId, row.result]),
      [["h30-1t", "継続審査"], ["h30-1r", item.result]]);
    assert.equal(entry.latestMeetingLabel, motion.meeting.name);
  }
});

test("平成30年第2回臨時会の2決議を表決方法どおりに収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "h30-2r");
  assert.equal(bills.length, 2);
  const [election, chair] = bills;
  assert.equal(election.meeting.name, "平成30年第2回臨時会");
  const vote = votes[election.id];
  assert.equal(vote.symbols, "〇".repeat(18) + "×".repeat(7) + "〇".repeat(7) + "××〇〇不長");
  assert.deepEqual(Array.from(voteSessions["h30-2r"].roster.slice(-2), person => person.memberId),
    ["tsutsui_yosuke", "x-matsuzawa-toshiyuki"]);
  assert.match(chair.summary, /無記名投票で賛成26、反対9/);
  assert.equal(votes[chair.id], undefined);
  assert.ok(bills.every(bill => bill.result === "原案可決"));
});

test("平成30年の定例会の公表表決と無記名投票の集計を区別する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  assert.equal(voteSessions["h30-1t"].groupNames["民・無"], "民進党・無所属クラブ");
  for (const [id, count, columns, split] of [
    ["h30-1t", 43, 38, 17], ["h30-3t", 9, 39, 3], ["h30-4t", 16, 39, 3]
  ]) {
    const rows = Object.values(votes).filter(vote => vote.session === id);
    assert.equal(voteSessions[id].roster.length, columns, id);
    assert.equal(rows.length, count, id);
    assert.equal(rows.filter(vote => vote.type === "split").length, split, id);
  }
  const resolution = civic.bills().find(bill => bill.id === "h30-3t:議員提出第3号議案");
  assert.match(resolution.summary, /賛成20、反対10、棄権7/);
  assert.ok(resolution.links.some(link => link.url.endsWith("/h30_03t.pdf#page=1")));
  assert.equal(votes[resolution.id], undefined);
  assert.equal(votes["h30-3t:議員提出第4号議案"].type, "unanimous");
  assert.equal(votes["h30-3t:第82号議案"], undefined);
});

test("1つの議案を修正案と原案の2回採決した表決は、最後の採決を表決とし、段階ごとにも持つ", () => {
  // 別の領域で登録して、実データの表決には混ぜない
  const sandbox = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/civic-sources.js", import.meta.url), "utf8"), sandbox);
  const sources = sandbox.window.SHINAGAWA_CIVIC_SOURCES;
  sources.addVoteSession("r99-1r", {
    name: "試しの臨時会", file: "t.pdf", checkedAt: "2026-11-29",
    groups: [["自民", "a b c"]], groupNames: { 自民: "自民党" }, common: "〇長〇",
    rows: [["第99号議案", 1, "×長〇", "修正案"], ["第99号議案", 1, null, "原案"], ["第100号議案", 1]]
  });
  const vote = sources.votes["r99-1r:第99号議案"];
  assert.equal(vote.symbols, "〇長〇");
  assert.equal(vote.locator, "1頁 第99号議案（原案）");
  assert.deepEqual(Array.from(vote.stages, stage => `${stage.stage}:${stage.symbols}:${stage.type}`),
    ["修正案:×長〇:split", "原案:〇長〇:unanimous"]);
  // どれかの段階で割れていれば、議案として「賛否が割れた」に入れる
  assert.equal(vote.type, "split");
  assert.equal(sources.votes["r99-1r:第100号議案"].stages, undefined);
});

test("令和2年第3回臨時会の第99号議案は、修正案と原案のどちらも公式PDFの記号どおりに収録する", () => {
  const { votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const vote = votes["r02-3r:第99号議案"];
  assert.ok(vote);
  assert.deepEqual(Array.from(vote.stages, stage => stage.stage), ["修正案", "原案"]);
  assert.equal(vote.symbols, vote.stages[1].symbols);
  for (const stage of vote.stages) {
    assert.equal(stage.session, "r02-3r");
    assert.equal([...stage.symbols].filter(symbol => symbol === "長").length, 1);
  }
  assert.equal(vote.type, "split");
});

test("表決の列は会期ごとの並び順で既存議員IDに対応し、議長の扱いと賛否の分類が一致する", () => {
  load("data/people.js");
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const members = new Set(db.peopleData.people.map(item => item.id));
  // 会期ごとに列数・議長の列が違う。公式PDFの列順をそのまま持つ
  const expected = {
    "r07-1t": [39, "yuichi_watanabe"], "r07-2t": [37, "yuichi_watanabe"],
    "r07-3t": [37, "yuichi_watanabe"], "r07-4t": [37, "yuichi_watanabe"],
    "r08-1t": [37, "yuichi_watanabe"],
    "r08-2t": [37, "yuichi_watanabe"], "r08-3t": [37, "yuichi_watanabe"]
  };
  for (const [sessionId, [columns, chair]] of Object.entries(expected)) {
    const session = voteSessions[sessionId];
    assert.ok(session, sessionId);
    assert.equal(session.roster.length, columns, sessionId);
    assert.equal(new Set(session.roster.map(item => item.memberId)).size, columns, sessionId);
    for (const person of session.roster) assert.ok(members.has(person.memberId), person.memberId);
    assert.equal(session.roster[session.chairColumn].memberId, chair, sessionId);
    assert.match(session.source.url, /^https:\/\/gikai\.city\.shinagawa\.tokyo\.jp\//);
  }
  for (const [billId, vote] of Object.entries(votes)) {
    const session = voteSessions[vote.session];
    assert.ok(session, billId);
    assert.ok(billId.startsWith(vote.session + ":"), billId);
    assert.equal(vote.symbols.length, session.roster.length, billId);
    // 議事を進行した人（表決に加わらない）は各行に1人。臨時会で議長選挙があると行によって替わる。
    // 議長を含む出席議員の3分の2以上の賛成が要る議案（地方自治法の特別多数議決）だけは議長も表決に加わる
    const presiding = [...vote.symbols].filter(symbol => symbol === "長").length;
    assert.ok(presiding === 1 || billId === "r06-1t:第35号議案", billId);
    assert.ok(/^[〇×欠除－棄不長]+$/.test(vote.symbols), billId);
    assert.equal(vote.type, vote.symbols.includes("×") ? "split" : "unanimous", billId);
  }
});

test("令和8年第3回定例会の表決24件を公式PDFの記号どおりに収録する", () => {
  const { votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r08-3t:"));
  assert.equal(session.length, 24);
  // 第106号議案（区道の認定）だけ賛否が割れた。共産4人と無所属3人が反対
  const split = session.filter(id => votes[id].type === "split");
  assert.deepEqual(split, ["r08-3t:第106号議案"]);
  assert.equal(votes["r08-3t:第106号議案"].symbols, "〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇長〇〇〇〇〇〇〇××××〇〇〇〇〇×〇×〇×");
  assert.ok(votes["r08-3t:議員提出第3号議案"]);
});

test("令和7年第1回定例会の表決69件を公式PDFの4頁すべてから収録する", () => {
  const { votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r07-1t:"));
  assert.equal(session.length, 69);
  assert.deepEqual([1, 2, 3, 4].map(page => session.filter(id => votes[id].page === page).length), [21, 22, 18, 8]);
  assert.equal(session.filter(id => votes[id].type === "split").length, 14);
  // 区長提出の第1〜3号（令和6年度補正予算）と議員提出の第1〜3号は別の表決
  assert.equal(votes["r07-1t:第1号議案"].locator, "3頁 第1号議案");
  assert.equal(votes["r07-1t:議員提出第1号議案"].locator, "4頁 議員提出第1号議案");
  // 補正予算（第1〜4号）の日は、共産の石田ちひろ議員が欠席し、ふだん欠席の松本議員が出席
  for (const number of [1, 2, 3, 4]) {
    const vote = votes[`r07-1t:第${number}号議案`];
    assert.equal(civic.memberVote(vote, "chihiro_ishida"), "欠", number);
    assert.equal(civic.memberVote(vote, "tokihiro_matsumoto"), "〇", number);
  }
  // 令和7年度一般会計予算（第5号）は共産4人が賛成し、無所属の中塚・西本議員が反対
  const budget = votes["r07-1t:第5号議案"];
  for (const member of ["taisaku_ando", "chihiro_ishida", "hiroko_suzuki", "toshifumi_nodate"]) assert.equal(civic.memberVote(budget, member), "〇", member);
  assert.equal(civic.memberVote(budget, "ryo_nakatsuka"), "×");
  assert.equal(civic.memberVote(budget, "takako_nishimoto"), "×");
  // 議員提出第1号（選択的夫婦別姓の意見書）は欠席者がなく、中塚議員だけが反対
  assert.equal(votes["r07-1t:議員提出第1号議案"].symbols, "〇〇〇〇〇〇〇〇長〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇〇×〇〇〇");
});

test("令和7年第2回定例会の表決30件を公式PDFの記号どおりに収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r07-2t:"));
  assert.equal(session.length, 30);
  // 第82号（乳児等通園支援）、第91・92号（勝島人道橋）、第97号（教育委員の任命同意）が割れた
  const split = session.filter(id => votes[id].type === "split").sort();
  assert.deepEqual(split, ["r07-2t:第82号議案", "r07-2t:第91号議案", "r07-2t:第92号議案", "r07-2t:第97号議案"]);
  for (const id of session) assert.ok(!votes[id].symbols.includes("✕"), id);
  // おぎのあやか議員はこの会期では無所属の29列目。未来は7人
  const roster = voteSessions["r07-2t"].roster;
  assert.deepEqual({ ...roster[28] }, { group: "無所属", memberId: "ayaka_ogino" });
  assert.equal(roster.filter(item => item.group === "未来").length, 7);
  // 欠席者はいない
  for (const id of session) assert.ok(!votes[id].symbols.includes("欠"), id);
  assert.equal(votes["r07-2t:第91号議案"].symbols, "〇〇〇〇〇〇〇長〇〇〇〇〇〇〇〇〇〇〇〇〇〇××××〇〇〇〇〇〇×〇×〇〇");
  // 第97号は共産4人と中塚議員だけが反対
  assert.equal([...votes["r07-2t:第97号議案"].symbols].filter(symbol => symbol === "×").length, 5);
  assert.equal(civic.memberVote(votes["r07-2t:第97号議案"], "ryo_nakatsuka"), "×");
});

test("令和7年第3回定例会の表決21件を公式PDFの記号どおりに収録する", () => {
  const { votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r07-3t:"));
  assert.equal(session.length, 21);
  // 第105号（地区計画の建築物制限）と第110〜112号（新総合庁舎の工事契約）だけ賛否が割れた
  const split = session.filter(id => votes[id].type === "split").sort();
  assert.deepEqual(split, ["r07-3t:第105号議案", "r07-3t:第110号議案", "r07-3t:第111号議案", "r07-3t:第112号議案"]);
  // この会期も公式PDFは反対を「✕」で表す。データでは「×」にそろえる
  for (const id of session) assert.ok(!votes[id].symbols.includes("✕"), id);
  assert.equal(votes["r07-3t:第110号議案"].symbols, "〇〇〇〇〇〇〇長〇〇欠〇〇〇〇〇〇〇〇〇〇〇〇××××〇〇〇〇〇×〇×〇×");
  // 新総合庁舎の3件だけ木村健悟議員が欠席。ほかの18件は表決参加者全員が出席
  assert.equal(civic.memberVote(votes["r07-3t:第112号議案"], "kengo_kimura"), "欠");
  assert.equal(civic.memberVote(votes["r07-3t:第105号議案"], "kengo_kimura"), "〇");
  assert.equal(session.filter(id => votes[id].symbols.includes("欠")).length, 3);
  assert.equal(votes["r07-3t:議員提出第4号議案"].type, "unanimous");
});

test("令和7年第4回定例会の表決24件を公式PDFの2頁の記号どおりに収録する", () => {
  const { votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r07-4t:"));
  assert.equal(session.length, 24);
  assert.equal(session.filter(id => votes[id].type === "split").length, 13);
  assert.equal(votes["r07-4t:第142号議案"].page, 1);
  assert.equal(votes["r07-4t:第143号議案"].page, 2);
  // この会期の公式PDFは反対を「✕」（U+2715）で表す。データでは他の会期と同じ「×」にそろえる
  for (const id of session) assert.ok(!votes[id].symbols.includes("✕"), id);
  // 第134号（議員報酬）は未来のおぎの・筒井・藤原議員も反対
  const pay = votes["r07-4t:第134号議案"];
  assert.equal(pay.symbols, "〇〇〇〇〇〇〇長〇×欠〇××〇〇〇欠〇〇〇〇〇×××××××〇欠×〇×〇×");
  for (const member of ["ayaka_ogino", "tsutsui_yosuke", "masanori_fujiwara"]) assert.equal(civic.memberVote(pay, member), "×", member);
  // こんの孝子議員は全件欠席
  for (const id of session) assert.equal(civic.memberVote(votes[id], "takako_konno"), "欠", id);
  // 補正予算（第121号）は中塚議員だけが反対
  assert.equal(civic.memberVote(votes["r07-4t:第121号議案"], "ryo_nakatsuka"), "×");
  assert.equal([...votes["r07-4t:第121号議案"].symbols].filter(symbol => symbol === "×").length, 1);
  assert.ok(votes["r07-4t:議員提出第5号議案"]);
});

test("令和8年第1回定例会の表決57件を公式PDFの3頁の記号どおりに収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r08-1t:"));
  assert.equal(session.length, 57);
  // 区長提出の第1号・第2号（補正予算）と議員提出の第1号・第2号は別の表決
  assert.notEqual(votes["r08-1t:第2号議案"].symbols, votes["r08-1t:議員提出第2号議案"].symbols);
  assert.equal(votes["r08-1t:第2号議案"].locator, "3頁 第2号議案");
  assert.equal(votes["r08-1t:第10号議案"].page, 1);
  assert.equal(votes["r08-1t:第49号議案"].page, 2);
  assert.equal(session.filter(id => votes[id].type === "split").length, 22);
  // 西本たか子議員はこの会期では無所属の34列目。木村健悟議員は全件欠席
  const roster = voteSessions["r08-1t"].roster;
  assert.deepEqual({ ...roster[33] }, { group: "無所属", memberId: "takako_nishimoto" });
  for (const id of session) assert.equal(civic.memberVote(votes[id], "kengo_kimura"), "欠", id);
  // 第17号は須貝議員だけが反対。第5号（令和8年度一般会計予算）は西本議員だけが反対
  assert.equal(civic.memberVote(votes["r08-1t:第17号議案"], "yukihiro_sugai"), "×");
  assert.equal([...votes["r08-1t:第17号議案"].symbols].filter(symbol => symbol === "×").length, 1);
  assert.equal(civic.memberVote(votes["r08-1t:第5号議案"], "takako_nishimoto"), "×");
  assert.equal([...votes["r08-1t:第5号議案"].symbols].filter(symbol => symbol === "×").length, 1);
  // 否決された議員提出第2号は、共産4人などが賛成し、多数が反対
  assert.equal(votes["r08-1t:議員提出第2号議案"].symbols, "×××××××長××欠××××××××××××〇〇〇〇××〇××〇×〇×〇");
});

test("令和8年第2回定例会の表決25件を公式PDFの記号どおりに収録する", () => {
  const { votes, voteSessions } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = Object.keys(votes).filter(id => id.startsWith("r08-2t:"));
  assert.equal(session.length, 25);
  // 第60号（特別区税条例）と第66号（地区計画の建築物制限）が割れた。共産4人と無所属3人が反対
  const split = session.filter(id => votes[id].type === "split").sort();
  assert.deepEqual(split, ["r08-2t:第60号議案", "r08-2t:第66号議案"]);
  const opposed = "〇〇〇〇〇〇〇〇〇〇〇〇〇〇欠〇長〇〇〇〇〇〇〇××××〇〇〇〇〇××〇×";
  assert.equal(votes["r08-2t:第60号議案"].symbols, opposed);
  assert.equal(votes["r08-2t:第66号議案"].symbols, opposed);
  // 第3回と違い、西村直子議員は自民（自民党・無所属の会）の列。この会期は全件欠席
  const roster = voteSessions["r08-2t"].roster;
  assert.deepEqual({ ...roster[14] }, { group: "自民", memberId: "naoko_nishimura" });
  for (const id of session) assert.equal(civic.memberVote(votes[id], "naoko_nishimura"), "欠", id);
  // 補正予算（第59号）と人事案件（第83号）も表に載っている
  assert.equal(votes["r08-2t:第59号議案"].type, "unanimous");
  assert.equal(votes["r08-2t:第83号議案"].type, "unanimous");
});

test("令和8年第4回定例会の公開済み議案と質問通告を収録する", () => {
  const { billDetails, votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = civic.bills().filter(bill => bill.meetingId === "r08-4t");
  // 区長提出は第107〜129号の23件、議員提出は第4・5号の2件（公式「提出議案」ページの全件）
  const mayor = session.filter(bill => bill.proposer === "区長提出");
  const members = session.filter(bill => bill.proposer === "議員提出");
  assert.deepEqual(Array.from(mayor, bill => Number(/第(\d+)号/.exec(bill.id)[1])).sort((a, b) => a - b),
    Array.from({ length: 23 }, (_, i) => i + 107));
  assert.deepEqual(Array.from(members, bill => bill.id).sort(), ["r08-4t:議員提出第4号議案", "r08-4t:議員提出第5号議案"]);
  assert.equal(session.length, 25);
  for (const bill of session) {
    assert.equal(bill.meeting.name, "令和8年第4回定例会");
    assert.equal(bill.result, "");
    assert.ok(bill.links.some(link => link.url.endsWith("/r08_04t/r08_04t1")));
    assert.equal(votes[bill.id], undefined);
    assert.ok(!billDetails[bill.id]?.timeline?.some(step => step.stage === "表決" && !step.planned));
  }
  const questions = db.years.r08.questions.filter(question => question.meetingId === "r08-4t");
  assert.equal(new Set(questions.map(question => question.memberId)).size, 9);
  assert.equal(questions.reduce((sum, question) => sum + question.topics.length, 0), 36);
  assert.equal(questions.filter(question => question.date === "12月3日").length, 5);
  assert.equal(questions.filter(question => question.date === "12月4日").length, 4);
  assert.ok(questions.every(question => !question.qaSummaries?.length
    && question.links.some(link => link.url.endsWith("/r08_04t/r08_04t2"))));
  assert.ok(db.years.r08.questions.some(question => question.meetingId === "r08-2t" && question.qaSummaries.length));
});

test("令和8年第4回定例会の議案解説は、公式の提出議案一覧の内容等だけを根拠にする", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = civic.bills().filter(bill => bill.meetingId === "r08-4t");
  assert.equal(session.length, 25);
  // 内容等に無い数字を作らないための検査。要約の数字と、内容等の数字から計算した値だけを許す
  const digits = text => (String(text).normalize("NFKC").replace(/(\d),(?=\d)/g, "$1").match(/\d+/g) || []);
  const derived = {
    "r08-4t:第107号議案": ["1", "5688"],
    "r08-4t:第109号議案": ["7", "400"],
    "r08-4t:第111号議案": ["6756", "2000"],
    "r08-4t:第112号議案": ["5263", "5000"],
    "r08-4t:第116号議案": ["13", "5"],
    "r08-4t:第117号議案": ["6", "5"],
    "r08-4t:第118号議案": ["5"],
    "r08-4t:第119号議案": ["23", "5"]
  };
  for (const bill of session) {
    const detail = billDetails[bill.id];
    assert.ok(detail, bill.id);
    for (const key of ["easy", "points", "detail"]) assert.ok(detail[key]?.length > 10, `${bill.id} ${key}`);
    // 出典：公式の提出議案一覧への根拠リンクが、解説本文のある議案すべてに付く
    assert.ok(detail.related.some(item => item.url.endsWith("/r08_04t/r08_04t1") && item.locator.includes(bill.number.replace(" 議案", ""))), bill.id);
    const allowed = new Set([...digits(bill.title), ...digits(bill.summary), ...digits(bill.number), ...(derived[bill.id] || [])]);
    for (const key of ["easy", "points", "detail", "faq"]) {
      for (const token of digits(detail[key] || "")) assert.ok(allowed.has(token), `${bill.id} ${key} に根拠のない数字 ${token}`);
    }
    // FAQは原文にある事実への問いだけ。問いと答えの組で書く
    assert.match(detail.faq, /Q\..+A\./s, bill.id);
    // 賛成・反対の意見は、会議録が無いため作らない。理由つきの未収録にする
    assert.match(detail.statements, /未収録.*会議録/s, bill.id);
    assert.equal(detail.issues, undefined, bill.id);
  }
  // 計算で出した金額が、原文の変更前後の金額と合う（億・万円の言い換えの検算）
  assert.equal(904805000 - 837243000, 67562000);
  assert.equal(1003167000 - 950532000, 52635000);
  assert.equal(156883000, 156883 * 1000);
  assert.match(billDetails["r08-4t:第111号議案"].points, /6,756万/);
  assert.match(billDetails["r08-4t:第112号議案"].points, /5,263万/);
  assert.match(billDetails["r08-4t:第107号議案"].points, /1億5,688万/);
});

test("平成31年第1回定例会の35議案を2019年に収録し審議経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const documents = timeline => Array.from(timeline, row => new URL(row.url).searchParams.get("Id"));
  const bills = civic.bills().filter(bill => bill.meetingId === "r01-1t");
  const mayor = bills.filter(bill => bill.proposer === "区長提出");
  const members = bills.filter(bill => bill.proposer === "議員提出");
  assert.equal(bills.length, 35);
  assert.deepEqual(Array.from(mayor, bill => Number(/第(\d+)号/.exec(bill.id)[1])).sort((a, b) => a - b),
    Array.from({ length: 33 }, (_, i) => i + 1));
  assert.deepEqual(Array.from(members, bill => bill.id), ["r01-1t:議員提出第1号議案", "r01-1t:議員提出第2号議案"]);
  assert.equal(db.site.years.find(year => year.id === "r01").label, "平成31年・令和元年");
  for (const bill of bills) {
    assert.equal(bill.yearId, "r01");
    assert.equal(bill.meeting.name, "平成31年第1回定例会");
    assert.ok(bill.links.some(link => link.url.endsWith("/h31_01/h31_01t")));
    assert.ok(bill.links.some(link => link.url.endsWith(".pdf")));
    const timeline = rows(bill.id);
    const early = /^r01-1t:第[1-4]号議案$/.test(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, early ? "2019-03-07" : "2019-03-26", bill.id);
    assert.equal(documents(timeline.slice(-1))[0], early ? "536" : "538");
  }
  assert.deepEqual(documents(rows("r01-1t:第1号議案")), ["534", "534", "1090", "536"]);
  assert.deepEqual(documents(rows("r01-1t:第5号議案")), ["534", "534", "1092", "1094", "1096", "1098", "1100", "1102", "1104", "538"]);
  assert.match(rows("r01-1t:第6号議案").at(-1).label, /単独採決.*起立多数/);
  assert.match(rows("r01-1t:第9号議案").at(-1).label, /異議なし/);
  assert.match(rows("r01-1t:第30号議案")[0].label, /追加日程第1/);
  assert.deepEqual(documents(rows("r01-1t:第31号議案")), ["534", "534", "3530", "538"]);
  assert.match(rows("r01-1t:第32号議案").at(-1).label, /区長推薦のとおり賛成/);
  assert.equal(members[0].result, "原案否決");
  assert.match(rows(members[0].id).at(-1).label, /起立少数.*否決/);
  assert.equal(members[1].result, "原案可決");
  assert.match(rows(members[1].id).at(-1).label, /起立全員.*可決/);
});

test("平成29年前半の58議案は会計ごとの審査と臨時会の即決も追える", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const sessions = ["h29-1t", "h29-1r", "h29-2t"];
  const bills = civic.bills().filter(bill => sessions.includes(bill.meetingId));
  assert.equal(bills.length, 58);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
  }
  const rows = key => billDetails[key].timeline;
  const docs = key => Array.from(rows(key), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(docs("h29-1t:第3号議案"), ["474", "474", "1054", "476"]);
  assert.deepEqual(docs("h29-1t:第5号議案"), ["474", "474", "1056", "1058", "1060", "1062", "1064", "1066", "1068", "478"]);
  assert.deepEqual(docs("h29-1t:第9号議案"), ["474", "474", "1058", "1068", "478"]);
  assert.deepEqual(docs("h29-1t:第36号議案"), ["476", "476", "3472", "478"]);
  assert.deepEqual(docs("h29-1r:第38号議案"), ["752", "752", "2076", "752"]);
  assert.match(rows("h29-1r:第39号議案").at(-1).label, /起立多数.*同意/);
  assert.deepEqual(docs("h29-2t:第41号議案"), ["482", "482", "3480", "4916", "2082", "484"]);
  assert.match(rows("h29-2t:第58号議案").at(-1).label, /区長推薦のとおり賛成/);
});

test("平成30年前半の44議案は付託先と本会議の採決を公式会議録で追える", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => ["h30-1t", "h30-1r"].includes(bill.meetingId));
  assert.equal(bills.length, 44);
  for (const bill of bills) {
    const timeline = billDetails[bill.id]?.timeline;
    assert.ok(timeline?.length, bill.id);
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    for (const step of timeline) assert.match(step.url, /Template=document&Id=\d+#one$/);
  }
  const rows = number => billDetails[`h30-1t:第${number}号議案`].timeline;
  const documents = number => Array.from(rows(number), item => item.url.match(/Id=(\d+)/)[1]);
  assert.deepEqual(documents(3), ["506", "506", "1072", "508"]);
  assert.match(rows(3).at(-1).label, /異議なし/);
  assert.deepEqual(documents(5), ["506", "506", "1074", "1076", "1078", "1080", "1082", "1084", "1086", "510"]);
  assert.deepEqual(documents(9), ["506", "506", "1082", "1086", "510"]);
  assert.deepEqual(documents(29), ["506", "506", "3498", "508"]);
  assert.deepEqual(documents(42), ["508", "508", "3502", "510"]);
  assert.deepEqual(documents(43), ["510", "510"]);
  assert.match(rows(43).at(-1).label, /原案に同意/);
  const noConfidence = billDetails["h30-1r:chair-no-confidence"].timeline;
  assert.match(noConfidence.at(-1).label, /無記名投票.*19票.*10票.*7票/);
});

test("平成30年秋冬の29議案と平成29年度決算認定5会計に審議経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id]?.timeline;
  const documents = timeline => Array.from(timeline, step => new URL(step.url).searchParams.get("Id"));
  const bills = civic.bills().filter(bill => bill.yearId === "h30");
  for (const [meeting, count, date, document] of [
    ["h30-2r", 2, "2018-08-24", "756"],
    ["h30-3t", 11, "2018-11-21", "522"],
    ["h30-4t", 16, "2018-12-19", "528"]
  ]) {
    const session = bills.filter(bill => bill.meetingId === meeting && bill.number);
    assert.equal(session.length, count);
    for (const bill of session) {
      const timeline = rows(bill.id);
      assert.ok(timeline, bill.id);
      assert.equal(timeline[0].stage, "上程");
      assert.equal(timeline.at(-1).stage, "表決");
      const dates = {
        "h30-3t:議員提出第3号議案": ["2018-10-25", "518"],
        "h30-3t:第82号議案": ["2018-10-26", "520"]
      };
      const [expectedDate, expectedDoc] = dates[bill.id] || [date, document];
      assert.equal(timeline.at(-1).date, expectedDate, bill.id);
      assert.equal(documents(timeline.slice(-1))[0], expectedDoc, bill.id);
    }
  }
  assert.match(rows("h30-2r:議員提出第2号議案").at(-1).label, /無記名.*賛成26票.*反対9票/);
  assert.match(rows("h30-3t:議員提出第3号議案").at(-1).label, /無記名.*棄権7票/);
  assert.deepEqual(documents(rows("h30-3t:第74号議案")), ["520", "520", "3520", "4246", "4954", "2122", "522"]);
  assert.deepEqual(documents(rows("h30-4t:第98号議案")), ["526", "526", "4958", "528"]);
  const settlements = bills.filter(bill => bill.meetingId === "h30-3t" && !bill.number);
  assert.equal(settlements.length, 5);
  for (const [key, agenda, reviewDocs] of [
    ["general", 11, ["1452", "1454", "1456", "1458", "1460", "1462"]],
    ["national-health", 12, ["1456"]],
    ["late-elderly", 13, ["1456"]],
    ["nursing-care", 14, ["1456"]],
    ["disaster-recovery", 15, ["1454"]]
  ]) {
    const id = `h30-3t:settlement-2017-${key}`;
    const bill = settlements.find(bill => bill.id === id);
    assert.equal(bill.result, "認定");
    assert.match(bill.title, /^平成29年度品川区.*歳入歳出決算$/);
    const timeline = rows(id);
    assert.match(timeline[0].label, new RegExp(`日程第${agenda}`));
    assert.deepEqual(documents(timeline), ["520", "520", ...reviewDocs, "1464", "522"]);
    assert.match(timeline.at(-1).label, agenda === 15 ? /異議なし/ : /4件を一括採決.*起立多数/);
  }
});

test("令和元年前半の44議案に審議経過を付け、2019年の収録議案を網羅する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id]?.timeline;
  const documents = timeline => Array.from(timeline, row => new URL(row.url).searchParams.get("Id"));
  const bills = civic.bills().filter(bill => bill.yearId === "r01");
  for (const [meeting, count, defaultDocument, defaultDate] of [
    ["r01-1r", 3, "758", "2019-05-27"],
    ["r01-2t", 41, "544", "2019-07-10"]
  ]) {
    const session = bills.filter(bill => bill.meetingId === meeting);
    assert.equal(session.length, count);
    for (const bill of session) {
      const timeline = rows(bill.id);
      assert.ok(timeline, bill.id);
      assert.equal(timeline[0].stage, "上程");
      assert.equal(timeline.at(-1).stage, "表決");
      const firstDay = bill.id === "r01-2t:議員提出第4号議案";
      const secondDay = /^r01-2t:(第6[89]号|議員提出第5号)議案$/.test(bill.id);
      assert.equal(timeline.at(-1).date, firstDay ? "2019-06-27" : secondDay ? "2019-06-28" : defaultDate, bill.id);
      assert.equal(documents(timeline.slice(-1))[0], firstDay ? "540" : secondDay ? "542" : defaultDocument, bill.id);
    }
  }
  assert.match(rows("r01-1r:第35号議案").at(-1).label, /異議なし.*同意/);
  assert.match(rows("r01-1r:第3号議案").at(-1).label, /起立多数.*推薦/);
  assert.match(rows("r01-2t:議員提出第4号議案").at(-1).label, /起立多数.*賀詞を奉呈/);
  assert.deepEqual(documents(rows("r01-2t:第36号議案")), ["542", "542", "2838", "4262", "2138", "544"]);
  assert.deepEqual(documents(rows("r01-2t:第52号議案")), ["542", "542", "4262", "544"]);
  assert.deepEqual(documents(rows("r01-2t:第58号議案")), ["542", "542", "2136", "544"]);
  assert.deepEqual(documents(rows("r01-2t:第66号議案")), ["542", "542", "3536", "544"]);
  assert.match(rows("r01-2t:第68号議案").at(-1).label, /起立多数.*同意/);
  assert.match(rows("r01-2t:第74号議案")[0].label, /追加日程第5/);
  assert.match(rows("r01-2t:第74号議案").at(-1).label, /区長推薦のとおり賛成/);
  assert.equal(bills.length, 123);
  assert.ok(bills.every(bill => rows(bill.id)?.at(-1)?.stage === "表決"));
});

test("令和元年秋冬の39議案の審議経過を採決日ごとに収録する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id]?.timeline;
  const documents = timeline => Array.from(timeline, row => new URL(row.url).searchParams.get("Id"));
  for (const [meeting, count, date, document] of [
    ["r01-3t", 18, "2019-10-23", "550"],
    ["r01-4t", 21, "2019-12-12", "556"]
  ]) {
    const bills = civic.bills().filter(bill => bill.meetingId === meeting && bill.number);
    assert.equal(bills.length, count);
    for (const bill of bills) {
      const timeline = rows(bill.id);
      assert.ok(timeline, bill.id);
      assert.equal(timeline[0].stage, "上程");
      assert.equal(timeline.at(-1).stage, "表決");
      const september = /^r01-3t:(第89号|議員提出第[67]号)議案$/.test(bill.id);
      const november = /^r01-4t:第(?:10[4-9]|110)号議案$/.test(bill.id);
      assert.equal(timeline.at(-1).date, september ? "2019-09-20" : november ? "2019-11-29" : date, bill.id);
      assert.equal(documents(timeline.slice(-1))[0], september ? "548" : november ? "554" : document, bill.id);
    }
  }
  assert.deepEqual(documents(rows("r01-3t:第75号議案")), ["548", "548", "2846", "4272", "4978", "2146", "550"]);
  assert.match(rows("r01-3t:第89号議案").at(-1).label, /同意/);
  assert.match(rows("r01-3t:議員提出第6号議案").at(-1).label, /起立少数.*否決/);
  assert.match(rows("r01-3t:議員提出第7号議案").at(-1).label, /起立多数.*可決/);
  assert.match(rows("r01-3t:議員提出第8号議案")[0].label, /追加日程第1/);
  assert.deepEqual(documents(rows("r01-4t:第90号議案")), ["554", "554", "4278", "556"]);
  assert.deepEqual(documents(rows("r01-4t:第104号議案")), ["552", "552", "2150", "554"]);
  assert.deepEqual(documents(rows("r01-4t:第110号議案")), ["552", "552", "4984", "554"]);
  assert.match(rows("r01-4t:第110号議案")[2].label, /散会後/);
});

test("平成30年度決算認定の5会計を番号なしで収録する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "r01-3t" && !bill.number);
  assert.equal(bills.length, 5);
  for (const [key, agenda, documents, outcome] of [
    ["general", 16, ["1468", "1470", "1472", "1474", "1476", "1478"], /一括採決.*起立多数/],
    ["national-health", 17, ["1472"], /単独採決.*起立多数/],
    ["late-elderly", 18, ["1472"], /一括採決.*起立多数/],
    ["nursing-care", 19, ["1472"], /一括採決.*起立多数/],
    ["disaster-recovery", 20, ["1476"], /異議なし/]
  ]) {
    const id = `r01-3t:settlement-2018-${key}`;
    const bill = bills.find(item => item.id === id);
    assert.match(bill.title, /^平成30年度品川区.*歳入歳出決算$/);
    assert.equal(bill.result, "認定");
    const { timeline } = billDetails[id];
    assert.match(timeline[0].label, new RegExp(`日程第${agenda}`));
    assert.equal(timeline.at(-1).date, "2019-10-23");
    assert.match(timeline.at(-1).label, outcome);
    assert.match(timeline.at(-2).label, key === "disaster-recovery" ? /全会一致/ : /賛成多数/);
    assert.deepEqual(Array.from(timeline, row => new URL(row.url).searchParams.get("Id")),
      ["548", "548", ...documents, "1480", "550"]);
  }
});

test("令和2年前半の56議案に会議録の審議経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id]?.timeline;
  const documents = timeline => Array.from(timeline, row => new URL(row.url).searchParams.get("Id"));
  const reviews = id => documents(rows(id).filter(row => row.stage === "審査"));
  const bills = civic.bills().filter(bill => bill.yearId === "r02");
  for (const [meeting, count, day, document] of [
    ["r02-1t", 31, "2020-03-27", "566"],
    ["r02-1r", 5, "2020-05-12", "760"],
    ["r02-2r", 2, "2020-05-27", "762"],
    ["r02-2t", 18, "2020-07-08", "574"]
  ]) {
    const session = bills.filter(bill => bill.meetingId === meeting);
    assert.equal(session.length, count);
    for (const bill of session) {
      const timeline = rows(bill.id);
      assert.ok(timeline, bill.id);
      assert.equal(timeline[0].stage, "上程", bill.id);
      const final = timeline.at(-1);
      assert.equal(final.stage, "表決", bill.id);
      const earlyBudget = /^r02-1t:第[1-4]号議案$/.test(bill.id);
      const juneBudget = bill.id === "r02-2t:第39号議案";
      assert.equal(final.date, earlyBudget ? "2020-03-06" : juneBudget ? "2020-06-30" : day, bill.id);
      assert.equal(documents([final])[0], earlyBudget ? "564" : juneBudget ? "572" : document);
    }
  }
  assert.deepEqual(reviews("r02-1t:第1号議案"), ["1108"]);
  assert.deepEqual(reviews("r02-1t:第5号議案"), ["1110", "1112", "1114", "1116", "1118", "1120", "1122"]);
  assert.deepEqual(reviews("r02-1t:第6号議案"), ["1114", "1122"]);
  assert.match(rows("r02-1t:第6号議案").at(-1).label, /単独採決.*起立多数/);
  assert.deepEqual(reviews("r02-1t:第9号議案"), ["1118", "1122"]);
  assert.match(rows("r02-1t:第9号議案").at(-1).label, /異議なし/);
  assert.match(rows("r02-1t:第27号議案")[0].label, /追加日程第1/);
  assert.deepEqual(reviews("r02-1t:第27号議案"), ["3556"]);
  assert.deepEqual(reviews("r02-1t:第28号議案"), ["2862", "3560", "4996", "2162"]);
  assert.match(rows("r02-1t:第29号議案").at(-1).label, /起立多数.*同意/);
  assert.deepEqual(reviews("r02-1r:第32号議案"), ["2866", "3564", "5000", "2166"]);
  assert.match(rows("r02-1r:第34号議案").at(-1).label, /専決処分を承認/);
  assert.equal(rows("r02-2r:第37号議案").length, 2);
  assert.match(rows("r02-2r:第38号議案").at(-1).label, /起立多数.*同意/);
  assert.deepEqual(reviews("r02-2t:第39号議案"), ["2872", "3570", "4294", "5006", "2174"]);
  assert.deepEqual(reviews("r02-2t:第53号議案"), ["2172"]);
  assert.match(rows("r02-2t:第55号議案").at(-1).label, /区長推薦のとおり賛成/);
  assert.match(rows("r02-2t:議員提出第1号議案")[0].label, /追加日程第3/);
  assert.ok(bills.every(bill => rows(bill.id)?.at(-1)?.stage === "表決"));
});

test("令和2年秋冬の45議案に会議録の審議経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id]?.timeline;
  const documents = timeline => Array.from(timeline, row => new URL(row.url).searchParams.get("Id"));
  const bills = civic.bills();
  for (const [meeting, count, date, document] of [
    ["r02-3t", 8, "2020-10-22", "582"],
    ["r02-4t", 36, "2020-12-10", "590"],
    ["r02-3r", 1, "2020-12-25", "766"]
  ]) {
    const session = bills.filter(bill => bill.meetingId === meeting && bill.number);
    assert.equal(session.length, count);
    for (const bill of session) {
      const timeline = rows(bill.id);
      assert.ok(timeline, bill.id);
      assert.equal(timeline[0].stage, "上程");
      assert.equal(timeline.at(-1).stage, "表決");
      const septemberBudget = bill.id === "r02-3t:第56号議案";
      const salary = /^r02-4t:第9[3-8]号議案$/.test(bill.id);
      assert.equal(timeline.at(-1).date, septemberBudget ? "2020-09-24" : salary ? "2020-11-30" : date, bill.id);
      assert.equal(documents(timeline.slice(-1))[0], septemberBudget ? "580" : salary ? "588" : document);
    }
  }
  assert.deepEqual(documents(rows("r02-3t:第56号議案")), ["578", "578", "2878", "3576", "4300", "5012", "2180", "580"]);
  assert.equal(rows("r02-3t:議員提出第2号議案").length, 2);
  assert.deepEqual(documents(rows("r02-4t:第63号議案")), ["586", "586", "2884", "3582", "5018", "2186", "590"]);
  assert.match(rows("r02-4t:第98号議案")[0].label, /追加日程第6/);
  const referendum = rows("r02-3r:第99号議案");
  assert.deepEqual(documents(referendum), ["764", "766", "766", "4310", "766", "766"]);
  assert.match(referendum[1].label, /請求代表者.*意見陳述/);
  assert.match(referendum[3].label, /修正案と修正部分を除く原案/);
  assert.match(referendum[4].label, /修正案を否決/);
  assert.match(referendum[5].label, /原案を否決/);
});

test("令和元年度決算を5会計別に収録し審査日と採決方法を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const session = civic.bills().filter(bill => bill.meetingId === "r02-3t" && !bill.number);
  assert.equal(session.length, 5);
  for (const [key, agenda, documents, outcome] of [
    ["general", 9, ["1484", "1486", "1488", "1490", "1492", "1494"], /一括採決.*起立多数/],
    ["national-health", 10, ["1488"], /単独採決.*起立多数/],
    ["late-elderly", 11, ["1488"], /一括採決.*起立多数/],
    ["nursing-care", 12, ["1488"], /一括採決.*起立多数/],
    ["disaster-recovery", 13, ["1492"], /異議なし/]
  ]) {
    const id = `r02-3t:settlement-2019-${key}`;
    const bill = session.find(item => item.id === id);
    assert.match(bill.title, /^令和元年度品川区.*歳入歳出決算$/);
    assert.equal(bill.result, "認定");
    const { timeline } = billDetails[id];
    assert.match(timeline[0].label, new RegExp(`日程第${agenda}`));
    assert.equal(timeline.at(-1).date, "2020-10-22");
    assert.match(timeline.at(-1).label, outcome);
    assert.match(timeline.at(-2).label, key === "disaster-recovery" ? /全会一致/ : /賛成多数/);
    assert.deepEqual(Array.from(timeline, row => new URL(row.url).searchParams.get("Id")),
      ["578", "578", ...documents, "1496", "582"]);
  }
});

test("令和3年前半の53議案に公式会議録の審議経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviews = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const all = civic.bills().filter(bill => bill.yearId === "r03");
  for (const [meeting, count, date, document] of [
    ["r03-1t", 31, "2021-03-23", "600"],
    ["r03-1r", 6, "2021-05-27", "768"],
    ["r03-2t", 16, "2021-07-14", "606"]
  ]) {
    const session = all.filter(bill => bill.meetingId === meeting);
    assert.equal(session.length, count);
    for (const bill of session) {
      const timeline = rows(bill.id);
      const early = /^r03-1t:第(?:[1-4]|26|27|28)号議案$/.test(bill.id);
      assert.equal(timeline[0].stage, "上程");
      assert.equal(timeline.at(-1).stage, "表決");
      assert.equal(timeline.at(-1).date, early ? "2021-03-05" : date, bill.id);
      assert.equal(new URL(timeline.at(-1).url).searchParams.get("Id"), early ? "598" : document);
    }
  }
  assert.deepEqual(reviews("r03-1t:第1号議案"), ["1126"]);
  assert.deepEqual(reviews("r03-1t:第5号議案"), ["1128", "1130", "1132", "1134", "1136", "1138", "1140"]);
  assert.deepEqual(reviews("r03-1t:第26号議案"), ["2190"]);
  assert.match(rows("r03-1t:第30号議案")[0].label, /追加日程第1/);
  assert.deepEqual(reviews("r03-1t:第30号議案"), ["3588"]);
  assert.equal(rows("r03-1t:議員提出第1号議案").length, 2);
  assert.deepEqual(reviews("r03-1r:第31号議案"), ["2898", "3596", "5032", "2198"]);
  assert.deepEqual(reviews("r03-1r:第32号議案"), ["5032"]);
  assert.deepEqual(reviews("r03-1r:第33号議案"), ["2198"]);
  assert.match(rows("r03-1r:第33号議案").at(-1).label, /専決処分を承認/);
  assert.match(rows("r03-1r:第35号議案")[0].label, /追加日程第9/);
  assert.deepEqual(reviews("r03-2t:第36号議案"), ["3600", "4324", "5036", "2204"]);
  assert.deepEqual(reviews("r03-2t:第39号議案"), ["2902"]);
  assert.match(rows("r03-2t:第51号議案").at(-1).label, /原案に同意/);
  assert.ok(all.every(bill => billDetails[bill.id]?.timeline?.some(step => step.stage === "表決")));
});

test("令和3年秋冬の39議案に審議経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviews = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const bills = civic.bills();
  for (const [meeting, count, date, document] of [
    ["r03-3t", 13, "2021-10-20", "612"],
    ["r03-4t", 25, "2021-12-09", "618"],
    ["r03-2r", 1, "2021-12-23", "770"]
  ]) {
    const session = bills.filter(bill => bill.meetingId === meeting && bill.number);
    assert.equal(session.length, count);
    for (const bill of session) {
      const timeline = rows(bill.id);
      assert.equal(timeline[0].stage, "上程");
      assert.equal(timeline.at(-1).stage, "表決");
      assert.equal(timeline.at(-1).date, date, bill.id);
      assert.equal(new URL(timeline.at(-1).url).searchParams.get("Id"), document);
    }
  }
  assert.deepEqual(reviews("r03-3t:第62号議案"), ["3606"]);
  assert.match(rows("r03-3t:第62号議案").at(-1).label, /専決処分を承認/);
  assert.equal(rows("r03-3t:議員提出第3号議案").length, 2);
  assert.deepEqual(reviews("r03-4t:第64号議案"), ["3612", "5048", "2216"]);
  assert.match(rows("r03-4t:第87号議案")[0].label, /追加日程第6/);
  assert.deepEqual(reviews("r03-4t:第88号議案"), ["5052", "2218"]);
  assert.match(rows("r03-4t:第88号議案")[2].label, /休憩中/);
  assert.deepEqual(reviews("r03-2r:第89号議案"), ["3616", "5054", "2220"]);
});

test("令和2年度決算を5会計別に収録し採決の違いを記録する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const settlements = civic.bills().filter(bill => bill.meetingId === "r03-3t" && bill.result === "認定");
  assert.equal(settlements.length, 5);
  assert.equal(new Set(settlements.map(bill => bill.id)).size, 5);
  assert.match(settlements[0].meeting.billsSection.lead, /18件/);
  const accounts = [
    ["一般会計", ["1500", "1502", "1504", "1506", "1508", "1510", "1512"], /一括採決.*起立多数/],
    ["国民健康保険事業会計", ["1504", "1512"], /単独採決.*起立多数/],
    ["後期高齢者医療特別会計", ["1504", "1512"], /一括採決.*起立多数/],
    ["介護保険特別会計", ["1504", "1512"], /一括採決.*起立多数/],
    ["災害復旧特別会計", ["1508", "1512"], /異議なし/]
  ];
  for (const [index, [account, reviewIds, voteLabel]] of accounts.entries()) {
    const bill = settlements.find(item => item.title === `令和2年度品川区${account}歳入歳出決算`);
    assert.ok(bill, account);
    assert.equal(bill.number, "");
    assert.ok(bill.tags.includes("決算"));
    const timeline = billDetails[bill.id].timeline;
    assert.equal(timeline[0].date, "2021-09-17");
    assert.match(timeline[0].label, new RegExp(`日程第${14 + index}`));
    assert.equal(timeline[1].label, "決算特別委員会へ付託");
    assert.deepEqual(Array.from(timeline.filter(step => step.stage === "審査"),
      step => new URL(step.url).searchParams.get("Id")), reviewIds);
    assert.equal(timeline.at(-1).date, "2021-10-20");
    assert.match(timeline.at(-1).label, voteLabel);
    assert.match(timeline.at(-1).url, /Id=612#one$/);
  }
});

test("令和4年第1回定例会の39議案は3月7日と25日の採決を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const all = civic.bills().filter(bill => bill.yearId === "r04");
  const bills = all.filter(bill => bill.meetingId === "r04-1t");
  const rows = id => billDetails[id].timeline;
  const reviews = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  assert.equal(bills.length, 39);
  for (const bill of bills) {
    const timeline = rows(bill.id);
    const early = /:(?:第(?:[1-4]|31|33)号議案|議員提出第1号議案)$/.test(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, early ? "2022-03-07" : "2022-03-25", bill.id);
    assert.match(timeline.at(-1).url, early ? /Id=626#one$/ : /Id=628#one$/);
  }
  assert.deepEqual(reviews("r04-1t:第1号議案"), ["1144"]);
  assert.deepEqual(reviews("r04-1t:第5号議案"), ["1146", "1148", "1150", "1152", "1154", "1156", "1158"]);
  assert.deepEqual(reviews("r04-1t:第6号議案"), ["1150", "1158"]);
  assert.deepEqual(reviews("r04-1t:第9号議案"), ["1154", "1158"]);
  assert.deepEqual(reviews("r04-1t:第31号議案"), ["2224"]);
  assert.match(rows("r04-1t:第33号議案")[0].label, /追加日程第1/);
  assert.deepEqual(reviews("r04-1t:第33号議案"), ["1144"]);
  assert.match(rows("r04-1t:第34号議案")[0].label, /追加日程第2/);
  assert.deepEqual(reviews("r04-1t:第34号議案"), ["3620"]);
  assert.equal(rows("r04-1t:議員提出第1号議案").length, 2);
  assert.match(rows("r04-1t:第35号議案").at(-1).label, /原案に同意/);
  assert.match(rows("r04-1t:第38号議案").at(-1).label, /一括採決.*区長推薦.*賛成/);
  assert.ok(all.every(bill => billDetails[bill.id]?.timeline?.some(step => step.stage === "表決")));
});

test("令和4年第2回定例会と第1回臨時会の31議案に正式会議録の経過を付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviews = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const regular = civic.bills().filter(bill => bill.meetingId === "r04-2t");
  const special = civic.bills().filter(bill => bill.meetingId === "r04-1r");
  assert.equal(regular.length, 28);
  assert.equal(special.length, 3);
  for (const bill of [...regular, ...special]) {
    const timeline = rows(bill.id);
    const isSpecial = bill.meetingId === "r04-1r";
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, isSpecial ? "2022-05-27" : "2022-07-07");
    assert.match(timeline.at(-1).url, isSpecial ? /Id=772#one$/ : /Id=634#one$/);
  }
  assert.deepEqual(reviews("r04-2t:第42号議案"), ["2932", "4352", "5070", "2238"]);
  assert.match(rows("r04-2t:第62号議案")[0].label, /日程第22/);
  assert.deepEqual(reviews("r04-2t:第62号議案"), ["4352"]);
  assert.match(rows("r04-2t:第63号議案")[0].label, /日程第21/);
  assert.deepEqual(reviews("r04-2t:第63号議案"), ["2236"]);
  for (const number of [64, 65, 66, 67, 68]) {
    const timeline = rows(`r04-2t:第${number}号議案`);
    assert.equal(timeline.length, 2);
    assert.match(timeline.at(-1).label, /区長推薦.*賛成/);
  }
  assert.match(rows("r04-2t:議員提出第2号議案")[0].label, /追加日程第6/);
  assert.deepEqual(reviews("r04-1r:第39号議案"), ["2928", "3628", "5066", "2232"]);
  assert.match(rows("r04-1r:第41号議案").at(-1).label, /起立多数.*同意/);
});

test("令和4年第3回定例会の令和3年度決算を5会計に分けて認定経過を収録する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const settlements = civic.bills().filter(bill => bill.meetingId === "r04-3t" && bill.result === "認定");
  assert.equal(settlements.length, 5);
  assert.equal(new Set(settlements.map(bill => bill.id)).size, 5);
  assert.match(settlements[0].meeting.billsSection.lead, /39件/);
  const expectations = [
    ["一般会計", ["1516", "1518", "1520", "1522", "1524", "1526", "1528"], /一括採決.*起立多数/],
    ["国民健康保険事業会計", ["1520", "1528"], /単独採決.*起立多数/],
    ["後期高齢者医療特別会計", ["1520", "1528"], /一括採決.*起立多数/],
    ["介護保険特別会計", ["1520", "1528"], /一括採決.*起立多数/],
    ["災害復旧特別会計", ["1524", "1528"], /異議なし/]
  ];
  for (const [index, [account, reviewIds, voteLabel]] of expectations.entries()) {
    const bill = settlements.find(item => item.title === `令和3年度品川区${account}歳入歳出決算`);
    assert.ok(bill, account);
    assert.equal(bill.number, "");
    assert.ok(bill.tags.includes("決算"));
    const timeline = billDetails[bill.id].timeline;
    assert.equal(timeline[0].date, "2022-10-28");
    assert.match(timeline[0].label, new RegExp(`日程第${34 + index}`));
    assert.equal(timeline[1].label, "決算特別委員会へ付託");
    assert.deepEqual(Array.from(timeline.filter(step => step.stage === "審査"),
      step => new URL(step.url).searchParams.get("Id")), reviewIds);
    assert.equal(timeline.at(-1).date, "2022-11-25");
    assert.match(timeline.at(-1).label, voteLabel);
    assert.match(timeline.at(-1).url, /Id=642#one$/);
  }
});

test("令和4年第3・4回定例会の56議案は先行議決と年をまたぐ採決を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviews = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const bills = civic.bills();
  const third = bills.filter(bill => bill.meetingId === "r04-3t" && bill.number);
  const fourth = bills.filter(bill => bill.meetingId === "r04-4t");
  assert.equal(third.length, 34);
  assert.equal(fourth.length, 22);
  for (const bill of [...third, ...fourth]) {
    assert.equal(rows(bill.id)[0].stage, "上程");
    assert.equal(rows(bill.id).at(-1).stage, "表決");
    const expectedDate = {
      "r04-3t:第69号議案": "2022-11-02",
      "r04-3t:議員提出第3号議案": "2022-10-28",
      "r04-4t:第101号議案": "2022-12-23"
    }[bill.id] || (bill.meetingId === "r04-3t" ? "2022-11-25" : "2023-01-12");
    assert.equal(rows(bill.id).at(-1).date, expectedDate, bill.id);
  }
  assert.deepEqual(reviews("r04-3t:第69号議案"), ["2942", "3642", "5080", "2248"]);
  assert.deepEqual(reviews("r04-3t:第92号議案"), ["2246"]);
  assert.deepEqual(reviews("r04-3t:第97号議案"), ["2250"]);
  assert.deepEqual(reviews("r04-3t:第100号議案"), ["5084"]);
  assert.match(rows("r04-3t:第100号議案")[2].label, /休憩中/);
  assert.deepEqual(reviews("r04-4t:第101号議案"), ["2946", "3646", "4366", "5086", "2254"]);
  assert.deepEqual(reviews("r04-4t:議員提出第5号議案"), ["5492"]);
  assert.equal(rows("r04-4t:議員提出第5号議案")[2].date, "2023-01-11");
  assert.deepEqual(reviews("r04-4t:第119号議案"), ["3650", "2256"]);
  assert.deepEqual(reviews("r04-4t:第120号議案"), ["2256"]);
  assert.equal(rows("r04-4t:第121号議案").length, 2);
  assert.match(rows("r04-4t:第121号議案").at(-1).label, /同意/);
});

test("令和5年第1回の35議案は先行議決、年度予算と臨時会2日間の経過を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviewIds = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const regular = civic.bills().filter(bill => bill.meetingId === "r05-1t");
  const special = civic.bills().filter(bill => bill.meetingId === "r05-1r");
  assert.equal(regular.length, 30);
  assert.equal(special.length, 5);
  for (const bill of regular) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    const early = /:第[1-4]号議案$/.test(bill.id);
    assert.equal(timeline.at(-1).date, early ? "2023-03-09" : "2023-03-28", bill.id);
  }
  for (const bill of special) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].date, "2023-05-26");
    assert.equal(timeline.at(-1).stage, "表決");
    const referred = /:第3[12]号議案$/.test(bill.id);
    assert.equal(timeline.at(-1).date, referred ? "2023-05-29" : "2023-05-26", bill.id);
    assert.match(timeline.at(-1).url, referred ? /Id=776#one$/ : /Id=774#one$/);
  }

  assert.deepEqual(reviewIds("r05-1t:第1号議案"), ["1162"]);
  assert.deepEqual(reviewIds("r05-1t:第5号議案"), ["1164", "1166", "1168", "1170", "1172", "1174", "1176"]);
  assert.deepEqual(reviewIds("r05-1t:第6号議案"), ["1168", "1176"]);
  assert.deepEqual(reviewIds("r05-1t:第9号議案"), ["1172", "1176"]);
  assert.match(rows("r05-1t:第28号議案")[0].label, /追加日程第1/);
  assert.deepEqual(reviewIds("r05-1t:第28号議案"), ["3654"]);
  assert.match(rows("r05-1t:第30号議案").at(-1).label, /区長推薦.*賛成/);
  assert.deepEqual(reviewIds("r05-1r:第31号議案"), ["2956", "3658", "4376", "5096", "2264"]);
  assert.equal(rows("r05-1r:第31号議案").at(-2).date, "2023-05-29");
  assert.deepEqual(reviewIds("r05-1r:第32号議案"), ["5096"]);
  assert.match(rows("r05-1r:第32号議案").at(-1).label, /専決処分を承認/);
  assert.equal(rows("r05-1r:議員提出第1号議案").length, 2);
});

test("令和5年第2回定例会と第2回臨時会の33議案は採決日と所管別審査を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviewIds = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const regular = civic.bills().filter(bill => bill.meetingId === "r05-2t");
  const special = civic.bills().filter(bill => bill.meetingId === "r05-2r");
  assert.equal(regular.length, 31);
  assert.equal(special.length, 2);
  for (const bill of regular) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    const early = /:(?:第63号議案|議員提出第2号議案)$/.test(bill.id);
    assert.equal(timeline.at(-1).date, early ? "2023-06-30" : "2023-07-11", bill.id);
    assert.match(timeline.at(-1).url, early ? /Id=664#one$/ : /Id=666#one$/);
  }
  for (const bill of special) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, "2023-12-27");
    assert.match(timeline.at(-1).url, /Id=778#one$/);
  }
  assert.deepEqual(reviewIds("r05-2t:第35号議案"), ["2960", "3662", "4380", "5100", "2270"]);
  assert.deepEqual(reviewIds("r05-2t:第58号議案"), ["2960"]);
  assert.match(rows("r05-2t:第64号議案").at(-1).label, /区長推薦.*賛成/);
  assert.deepEqual(reviewIds("r05-2r:第103号議案"), ["2978", "3680", "5118", "2286"]);
  assert.deepEqual(reviewIds("r05-2r:第104号議案"), ["3680"]);
  assert.match(rows("r05-2r:第104号議案").at(-1).label, /専決処分を承認/);
});

test("令和5年第3回定例会の令和4年度決算5会計を番号なしで別々に収録する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const settlements = civic.bills().filter(bill => bill.meetingId === "r05-3t" && bill.result === "認定");
  const titles = ["一般会計", "国民健康保険事業会計", "後期高齢者医療特別会計", "介護保険特別会計", "災害復旧特別会計"];
  assert.equal(settlements.length, 5);
  assert.equal(new Set(settlements.map(bill => bill.id)).size, 5);
  assert.equal(settlements[0].meeting.billsSection.lead.includes("18件"), true);
  for (const [index, account] of titles.entries()) {
    const bill = settlements.find(item => item.title === `令和4年度品川区${account}歳入歳出決算`);
    assert.ok(bill, account);
    assert.equal(bill.number, "");
    assert.ok(bill.tags.includes("決算"));
    const timeline = billDetails[bill.id].timeline;
    assert.equal(timeline[0].date, "2023-09-22");
    assert.match(timeline[0].label, new RegExp(`日程第${10 + index}`));
    assert.equal(timeline[1].label, "決算特別委員会へ付託");
    const reviews = timeline.filter(row => row.stage === "審査");
    assert.deepEqual(Array.from(reviews, row => new URL(row.url).searchParams.get("Id")),
      index === 0 ? ["1532", "1534", "1536", "1538", "1540", "1542", "1544"] :
      [index === 4 ? "1540" : "1536", "1544"]);
    assert.match(reviews.at(-1).label, index === 4 ? /全会一致/ : /賛成多数/);
    assert.equal(timeline.at(-1).date, "2023-10-24");
    assert.match(timeline.at(-1).label, index === 4 ? /異議なし.*認定/ : /起立多数.*認定/);
    assert.match(timeline.at(-1).url, /Id=672#one$/);
  }
});

test("令和5年第3・4回定例会と令和7年第2回臨時会の審議経過を照合する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const reviewIds = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  const bills = civic.bills();
  const third = bills.filter(bill => bill.meetingId === "r05-3t" && bill.number);
  const fourth = bills.filter(bill => bill.meetingId === "r05-4t");
  const special = bills.filter(bill => bill.meetingId === "r07-2r");
  assert.equal(third.length, 13);
  assert.equal(fourth.length, 28);
  assert.equal(special.length, 1);
  for (const bill of third) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, /第(?:73|74)号議案$/.test(bill.id) ? "2023-09-22" : "2023-10-24");
  }
  for (const bill of fourth) {
    const timeline = rows(bill.id);
    assert.ok(timeline.some(row => row.stage === "上程"), bill.id);
    assert.equal(timeline.at(-1).stage, "表決");
    const early = /第(?:9[5-9]|10[0-2])号議案$/.test(bill.id);
    assert.equal(timeline.at(-1).date, early ? "2023-11-30" : "2023-12-06", bill.id);
    if (early) assert.equal(timeline.find(row => row.stage === "審査").date, "2023-11-28");
  }
  assert.deepEqual(reviewIds("r05-3t:第65号議案"), ["2968", "3670", "4388", "5108", "2278"]);
  assert.deepEqual(reviewIds("r05-4t:第76号議案"), ["2974", "3676", "4394", "5114", "2284"]);
  assert.equal(rows("r05-3t:第73号議案").length, 2);
  assert.match(rows("r05-3t:議員提出第4号議案").at(-1).label, /起立少数.*否決/);
  assert.match(rows("r05-4t:第94号議案")[0].label, /追加日程第1/);
  assert.deepEqual(reviewIds("r05-4t:第101号議案"), ["5116"]);
  const ordinance = billDetails["r05-4t:第80号議案"];
  assert.equal(ordinance.timeline[0].stage, "提出");
  assert.match(ordinance.related[0].url, /child-guidance-center/);
  assert.deepEqual(reviewIds("r05-4t:第80号議案"), ["5114"]);
  assert.equal(rows(special[0].id).at(-1).date, "2025-12-25");
  assert.match(rows(special[0].id).at(-1).url, /Id=7247#one$/);
  assert.deepEqual(reviewIds(special[0].id), ["7287", "7281", "7289"]);
});

test("令和6年第1回の44議案は先行議決と予算の審査経過を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const regular = civic.bills().filter(bill => bill.meetingId === "r06-1t");
  const special = civic.bills().filter(bill => bill.meetingId === "r06-1r");
  const rows = id => billDetails[id].timeline;
  const reviews = id => Array.from(rows(id).filter(row => row.stage === "審査"),
    row => new URL(row.url).searchParams.get("Id"));
  assert.equal(regular.length, 41);
  assert.equal(special.length, 3);
  for (const bill of [...regular, ...special]) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    if (bill.meetingId === "r06-1r") {
      assert.equal(timeline[0].date, "2024-04-23");
      assert.equal(timeline.at(-1).date, "2024-04-23");
      assert.match(timeline.at(-1).url, /Id=780#one$/);
    } else {
      const number = Number(bill.number.match(/\d+/)[0]);
      const councilBill = bill.id.includes("議員提出");
      const day = councilBill ? 27 : number === 17 ? 29 : number <= 4 || number === 37 ? 7 : 27;
      const date = day === 29 ? "2024-02-29" : `2024-03-${String(day).padStart(2, "0")}`;
      assert.equal(timeline.at(-1).date, date, bill.id);
    }
  }
  assert.deepEqual(reviews("r06-1t:第1号議案"), ["6685"]);
  assert.deepEqual(reviews("r06-1t:第5号議案"), ["6687", "6689", "6691", "6693", "6695", "6697", "6699"]);
  for (const number of [6, 7, 8, 9]) {
    assert.deepEqual(reviews(`r06-1t:第${number}号議案`), [number === 9 ? "6695" : "6691", "6699"]);
  }
  assert.match(rows("r06-1t:第6号議案").at(-2).label, /修正案.*否決/);
  assert.deepEqual(reviews("r06-1t:第17号議案"), ["2982"]);
  assert.match(rows("r06-1t:第35号議案")[0].label, /追加日程第1/);
  assert.match(rows("r06-1t:第35号議案").at(-1).label, /特別多数議決/);
  assert.match(rows("r06-1t:第40号議案").at(-1).label, /区長推薦.*賛成/);
  assert.equal(rows("r06-1t:第37号議案").length, 2);
  assert.deepEqual(reviews("r06-1r:第41号議案"), ["6677", "6673", "6679"]);
  assert.deepEqual(reviews("r06-1r:第42号議案"), ["6679"]);
  assert.match(rows("r06-1r:第42号議案").at(-1).label, /専決処分を承認/);
  assert.equal(rows("r06-1r:議員提出第2号議案").length, 2);
});

test("令和6年第2回定例会と第2回臨時会の33議案を公式会議録の日付と結び付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const regular = civic.bills().filter(bill => bill.meetingId === "r06-2t");
  const special = civic.bills().filter(bill => bill.meetingId === "r06-2r");
  assert.equal(regular.length, 31);
  assert.equal(special.length, 2);

  const committeeIds = [
    6753, 6753, 6753, 6745, 6745, 6745, 6745, 6745, 6745, 6749, 6749, 6749, 6747, 6747,
    6745, 6745, 6753, 6753, 6753, 6753, 6753, 6753, 6753, 6745, 6749, 6749, 6753, 6753
  ];
  for (const bill of regular) {
    const timeline = rows(bill.id);
    const number = Number(bill.number.match(/\d+/)[0]);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, "2024-07-10");
    assert.match(timeline.at(-1).url, /Id=6741#one$/);
    if (number >= 46 && number <= 73) {
      assert.match(timeline[0].label, new RegExp(`^日程第${number - 44}として`));
      assert.equal(timeline[1].stage, "委員会付託");
      assert.equal(timeline[2].date, "2024-07-01");
      assert.equal(new URL(timeline[2].url).searchParams.get("Id"), String(committeeIds[number - 46]));
    }
  }

  const budget = rows("r06-2t:第45号議案");
  assert.match(budget[0].label, /日程第30/);
  assert.deepEqual(Array.from(budget.filter(row => row.stage === "審査"), row => new URL(row.url).searchParams.get("Id")),
    ["6751", "6749", "6747", "6745", "6763"]);
  assert.equal(budget.at(-2).date, "2024-07-02");
  assert.equal(rows("r06-2t:第74号議案").length, 2);
  assert.match(rows("r06-2t:第74号議案").at(-1).label, /同意/);
  assert.equal(rows("r06-2t:議員提出第3号議案").length, 2);

  for (const [index, number] of [43, 44].entries()) {
    const bill = special.find(bill => bill.id === `r06-2r:第${number}号議案`);
    assert.ok(bill);
    const timeline = rows(bill.id);
    assert.equal(timeline.length, 2);
    assert.match(timeline[0].label, new RegExp(`追加日程第${index + 1}`));
    assert.equal(timeline.at(-1).date, "2024-05-27");
    assert.match(timeline.at(-1).label, /起立多数.*同意/);
    assert.match(timeline.at(-1).url, /Id=6651#one$/);
  }
});

test("令和6年第3回定例会・第3回臨時会の採決日と補正予算の審査を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const rows = id => billDetails[id].timeline;
  const regular = civic.bills().filter(bill => bill.meetingId === "r06-3t");
  assert.equal(regular.length, 18);  // 議案13件と決算認定5会計
  for (const bill of regular) {
    const timeline = rows(bill.id);
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, /第(?:75|86)号議案$/.test(bill.id) ? "2024-10-10" : "2024-10-25");
  }
  assert.equal(rows("r06-3t:第75号議案").filter(row => row.stage === "審査").length, 5);
  assert.match(rows("r06-3t:第86号議案")[2].url, /Id=6843#one$/);
  assert.equal(rows("r06-3t:議員提出第4号議案").length, 2);
  const special = rows("r06-3r:第108号議案");
  assert.equal(special.filter(row => row.stage === "審査").length, 4);
  assert.equal(special.at(-1).date, "2024-12-25");
});

test("令和6年第4回定例会の21議案は採決日と補正予算の審査を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "r06-4t");
  assert.equal(bills.length, 21);
  for (const bill of bills) {
    const timeline = billDetails[bill.id].timeline;
    assert.equal(timeline[0].stage, "上程");
    assert.equal(timeline.at(-1).stage, "表決");
    assert.equal(timeline.at(-1).date, Number(bill.number.match(/\d+/)[0]) >= 100 ? "2024-11-28" : "2024-12-05");
  }
  const budget = bills.find(bill => bill.id === "r06-4t:第87号議案");
  assert.equal(budget.result, "原案可決");
  assert.match(budget.summary, /５５，７０７千円/);
  assert.deepEqual(Array.from(billDetails[budget.id].timeline.filter(step => step.stage === "審査"), row => new URL(row.url).searchParams.get("Id")), ["6907", "6905", "6923"]);
});

test("令和7年第1回定例会の69議案に審議経過がある", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "r07-1t");
  assert.equal(bills.length, 69);
  for (const bill of bills) {
    const rows = billDetails[bill.id].timeline;
    assert.equal(rows[0].stage, "上程", bill.id);
    assert.equal(rows.at(-1).stage, "表決", bill.id);
    assert.ok(rows.every((row, i) => row.url && (!i || rows[i - 1].date <= row.date)), bill.id);
  }
  const rows = number => billDetails["r07-1t:" + number].timeline;
  assert.equal(rows("第1号議案").at(-1).date, "2025-03-07");
  assert.match(rows("第5号議案").at(-2).label, /修正案を一括して否決/);
  assert.match(rows("第62号議案")[2].url, /Id=6983#one$/);
  assert.equal(rows("議員提出第1号議案").at(-1).date, "2025-02-21");
});

test("令和7年5月と7月の全34議案に出典付きの審議経過がある", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  for (const [meeting, count, date] of [["r07-1r", 4, "2025-05-27"], ["r07-2t", 30, "2025-07-10"]]) {
    const bills = civic.bills().filter(bill => bill.meetingId === meeting);
    assert.equal(bills.length, count);
    for (const bill of bills) {
      const steps = billDetails[bill.id].timeline;
      assert.equal(steps[0].stage, "上程", bill.id);
      assert.equal(steps.at(-1).stage, "表決", bill.id);
      assert.equal(steps.at(-1).date, date, bill.id);
      assert.ok(steps.every((step, i) => step.url && (i === 0 || steps[i - 1].date <= step.date)), bill.id);
    }
  }
  const steps = id => billDetails[id].timeline;
  assert.equal(steps("r07-1r:第67号議案").filter(row => row.stage === "審査").length, 4);
  assert.match(steps("r07-1r:第69号議案").at(-1).label, /除斥/);
  assert.equal(steps("r07-2t:第71号議案").filter(row => row.stage === "審査").length, 5);
  assert.match(steps("r07-2t:第95号議案").at(-1).label, /承認/);
  assert.deepEqual(Array.from(steps("r07-2t:第100号議案"), row => row.stage), ["上程", "表決"]);
});

test("令和7年第4回定例会と令和8年第1回臨時会の審議経過を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const regular = civic.bills().filter(bill => bill.meetingId === "r07-4t");
  assert.equal(regular.length, 24);
  for (const bill of regular) {
    const rows = billDetails[bill.id].timeline;
    const early = /第13[4-9]号議案$|第14[0-3]号議案$/.test(bill.id);
    assert.equal(rows[0].stage, "上程");
    assert.equal(rows.at(-1).stage, "表決");
    assert.equal(rows.at(-1).date, early ? "2025-11-27" : "2025-12-05");
  }
  assert.equal(billDetails["r07-4t:第121号議案"].timeline.filter(row => row.stage === "審査").length, 4);
  assert.equal(billDetails["r08-1r:第56号"].timeline.filter(row => row.stage === "審査").length, 3);
  assert.match(billDetails["r08-1r:第57号"].timeline.at(-1).label, /承認/);
  assert.deepEqual(Array.from(billDetails["r08-1r:第58号"].timeline, row => row.stage), ["上程", "表決"]);
});

test("令和8年第1回定例会は全57議案の審議経過を区別する", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const bills = civic.bills().filter(bill => bill.meetingId === "r08-1t");
  assert.equal(bills.length, 57);
  for (const bill of bills) {
    const timeline = billDetails[bill.id].timeline;
    assert.equal(timeline[0].stage, "上程", bill.id);
    assert.equal(timeline.at(-1).stage, "表決", bill.id);
    assert.equal(timeline.at(-1).date, /第[1-4]号議案$|第44号議案$/.test(bill.id) && !bill.id.includes("議員提出") ? "2026-03-06" : "2026-03-27", bill.id);
    assert.ok(timeline.every((step, i) => i === 0 || timeline[i - 1].date <= step.date), bill.id);
  }
  const rows = id => billDetails["r08-1t:" + id].timeline;
  for (const n of [5, 6]) {
    assert.ok(rows(`第${n}号議案`).some(step => step.stage === "審査" && step.label.includes("修正案を一括して否決")));
  }
  assert.ok(rows("第52号議案").some(step => step.date === "2026-03-27" && step.url.endsWith("Id=7345#one")));
  assert.match(rows("議員提出第2号議案").at(-1).label, /否決/);
});

test("令和8年第2回定例会の全25議案を本会議と委員会の審議経過に結び付ける", () => {
  const { billDetails } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const timeline = number => billDetails[`r08-2t:第${number}号議案`].timeline;
  for (const [sourceId, numbers] of [[7461, [60, 61, ...Array.from({ length: 10 }, (_, i) => 70 + i), 81, 82]], [7453, [62, 63, 67, 68, 69, 80]], [7457, [64]], [7455, [65, 66]]]) {
    for (const number of numbers) {
      const rows = timeline(number);
      assert.deepEqual(Array.from(rows, row => [row.stage, row.date]), [
        ["上程", "2026-06-26"], ["委員会付託", "2026-06-26"], ["審査", "2026-06-29"], ["表決", "2026-07-09"]
      ]);
      assert.ok(rows[2].url.endsWith(`Id=${sourceId}#one`), number);
    }
  }
  const budget = timeline(59);
  assert.deepEqual(Array.from(budget.filter(row => row.stage === "審査"), row => [row.date, Number(new URL(row.url).searchParams.get("Id"))]), [
    ["2026-06-29", 7457], ["2026-06-29", 7455], ["2026-06-29", 7453], ["2026-06-30", 7471]
  ]);
  assert.deepEqual(Array.from(timeline(83), row => [row.stage, row.date]), [["上程", "2026-07-09"], ["表決", "2026-07-09"]]);
  assert.match(timeline(83)[1].label, /推薦のとおり賛成/);
});

test("議員ごとの賛否は会期の並び順から引き、会期をまたいでも列がずれない", () => {
  const { votes } = context.window.SHINAGAWA_CIVIC_SOURCES;
  // 吉田ゆみこ議員は令和7年第1回で22列目、令和8年第3回で37列目
  assert.equal(civic.memberVote(votes["r07-1t:第10号議案"], "yumiko_yoshida"), "〇");
  assert.equal(civic.memberVote(votes["r08-3t:第106号議案"], "yumiko_yoshida"), "×");
  assert.equal(civic.memberVote(votes["r08-3t:第106号議案"], "yuichi_watanabe"), "長");
  // 令和8年第3回の表に無い議員は記録なし
  assert.equal(civic.memberVote(votes["r08-3t:第106号議案"], "x-higashi-yuki"), null);
  const entries = civic.voteEntries(votes["r08-3t:第106号議案"]);
  assert.equal(entries.length, 37);
  // vm の別領域で作られたオブジェクトなので、こちらの領域に写してから比べる
  assert.deepEqual({ ...entries[36] }, { group: "無所属", memberId: "yumiko_yoshida", symbol: "×" });
});

test("請願の事後対応は既存台帳の案件だけを参照する", () => {
  const ids = new Set(context.window.SHINAGAWA_PETITIONS.items.map(item => item.id));
  const { petitionFollowup } = context.window.SHINAGAWA_CIVIC_SOURCES;
  for (const id of Object.keys(petitionFollowup)) assert.ok(ids.has(id), id);
  // 会期の日程は data/council-sessions.js に移した（scripts/council-schedule.test.mjs が内容を検査する）
  load("data/council-sessions.js");
  for (const item of context.window.SHINAGAWA_COUNCIL_SESSIONS.sessions) assert.ok(item.start <= item.end);
});

test("請願の事後対応は意見書・予算化・事業実施の日付と出典を区別する", () => {
  load("data/civic-sources.js");
  const { petitionFollowup } = context.window.SHINAGAWA_CIVIC_SOURCES;
  const samples = [
    ["p-r05-s11", "議会からの意見書", "2023-10-24", "/pass/16714.html"],
    ["p-r06-s11", "議会からの意見書", "2024-10-25", "/pass/18180.html"],
    ["p-r06-s15", "予算化", "2025-08-27", "/313_P6-7.pdf"],
    ["p-h29-s18", "行政による対応", "2018-01-15", "/267.pdf#page=21"],
    ["p-r03-c56", "事業実施", "2022-04-20", "/000000046.000087362.html"]
  ];
  for (const [id, stage, date, source] of samples) {
    const entry = petitionFollowup[id]?.find(item => item.stage === stage);
    assert.ok(entry, id);
    assert.equal(entry.date, date, id);
    assert.ok(entry.source.url.endsWith(source), id);
  }
  assert.ok(Object.keys(petitionFollowup).length >= 14);
});

test("事業評価シートの予算現額・決算額から公式の執行率を再計算できる", () => {
  const { projects } = context.window.SHINAGAWA_CIVIC_SOURCES;
  for (const project of projects) {
    for (const item of project.finance) {
      assert.equal(Number((item.settledYen / item.budgetYen * 100).toFixed(1)), item.rate, item.label);
      assert.ok(item.source.url.includes("#page="));
    }
  }
});

test("機能は所属する共通メニューから直接開ける", () => {
  const expected = {
    "sanpi.html": "議会の動き",
    "shitsumon-sonogo.html": "議会の動き",
    "giin-katsudo.html": "議員・選挙",
    "jigyo.html": "予算・事業",
    "yosan-kessan.html#fiscal-comparison": "予算・事業",
    "open-data.html": "データ資料",
    "kumin-no-koe.html": "地域・参加",
    "data-status.html": "データ資料"
  };
  assert.deepEqual(Array.from(db.site.navGroups.filter(group => group.section === "primary"), group => group.label),
    ["議会の動き", "議員・選挙", "予算・事業", "地域・参加", "品川の歴史"]);
  assert.deepEqual(Array.from(db.site.navGroups.find(group => group.section === "utility").items, item => item.url),
    ["kensaku.html", "follow.html"]);
  const groups = new Map(db.site.navGroups.flatMap(group => group.items.map(item => [item.url, group.label])));
  for (const [href, group] of Object.entries(expected)) {
    assert.equal(groups.get(href), group, href);
  }
  for (const href of ["katsuyo.html", "yogo.html", "report.html", "shitsumon.html", "shikin-shiryo.html"]) {
    assert.ok(!groups.has(href), href);
  }
});

test("政務活動費・政治資金の資料ページは各制度のページと重複するため、旧URLを転送するだけにする", () => {
  const nav = readFileSync(new URL("../site-nav.js", import.meta.url), "utf8");
  assert.ok(!nav.includes("shikin-shiryo.html"));
  load("civic-content.js");
  assert.ok(!context.window.SHINAGAWA_CIVIC_CONTENT.pages.some(([, href]) => href === "shikin-shiryo.html"));
  for (const path of ["civic-finance.js", "civic-page.js", "seimu.html", "seijishikin.html"]) {
    const text = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
    assert.ok(!text.includes("shikin-shiryo.html") && !/funding/.test(text), path);
  }
  const stub = readFileSync(new URL("../shikin-shiryo.html", import.meta.url), "utf8");
  assert.match(stub, /noindex/);
  assert.match(stub, /seijishikin\.html/);
  assert.match(stub, /seimu\.html/);
  assert.doesNotMatch(stub, /data-civic-page|data-site-nav/);
});

test("財政ページの現在地はURLの表示箇所に対応する", () => {
  for (const hash of ["", "#fy-r07", "#fiscal-comparison"]) {
    const root = { innerHTML: "", querySelector: () => null };
    const context = createContext({
      window: { SHINAGAWA_DB: db, location: { pathname: "/yosan-kessan.html", hash } },
      document: { querySelectorAll: selector => selector === "[data-site-nav]" ? [root] : [] }
    });
    runInContext(readFileSync(new URL("../site-nav.js", import.meta.url), "utf8"), context);
    const current = [...root.innerHTML.matchAll(/href="([^"]+)" aria-current="page"/g)].map(match => match[1]);
    assert.deepEqual(current, [hash === "#fiscal-comparison" ? "yosan-kessan.html#fiscal-comparison" : "yosan-kessan.html"]);
  }
});

test("トップの目次は折りたたまず機能に直接リンクする", () => {
  const root = { innerHTML: "" };
  const context = createContext({
    window: { SHINAGAWA_DB: db, location: { pathname: "/index.html", hash: "" } },
    document: { querySelectorAll: selector => selector === "[data-site-index]" ? [root] : [] }
  });
  runInContext(readFileSync(new URL("../site-nav.js", import.meta.url), "utf8"), context);
  assert.match(root.innerHTML, /id="index-council"/);
  assert.match(root.innerHTML, /id="index-data"/);
  for (const path of ["gian.html", "sanpi.html", "giin-katsudo.html", "open-data.html", "data-status.html"]) {
    assert.ok(root.innerHTML.includes('href="' + path + '"'), path);
  }
  assert.doesNotMatch(root.innerHTML, /aria-expanded| hidden|katsuyo.html/);
});

test("廃止した機能と旧ハブを検索結果に出さず、ふりがなを表示できる", () => {
  const paths = ["yogo.html", "report.html", "shitsumon.html"];
  for (const path of paths) {
    assert.ok(!existsSync(new URL(`../${path}`, import.meta.url)), path);
  }
  load("civic-content.js");
  load("civic-ui.js");
  assert.equal(context.window.SHINAGAWA_CIVIC_UI.annotate("議案"), "<ruby>議案<rt>ぎあん</rt></ruby>");
  for (const [, href] of context.window.SHINAGAWA_CIVIC_CONTENT.pages) {
    assert.ok(![...paths, "katsuyo.html"].includes(href), href);
  }
  const search = readFileSync(new URL("../kensaku.html", import.meta.url), "utf8");
  assert.ok(paths.every(path => !search.includes(path)));
  assert.ok(!readFileSync(new URL("../site-a11y.js", import.meta.url), "utf8").includes("report.html"));
});

test("事業ごとの記録が指す予算議案は、議案ページに実在する", () => {
  // 年別データ（全件）は先頭の検査で読み込み済み
  const ids = new Set(civic.bills().map(bill => bill.id));
  for (const key of ["r07", "r06", "r05"]) {
    load(`data/jimujigyo-${key}.js`);
    const sheets = context.window[`SHINAGAWA_JIMUJIGYO_${key.toUpperCase()}`];
    const kaikei = new Set(sheets.projects.map(project => project.kaikei).filter(Boolean));
    for (const name of kaikei) {
      const bills = sheets.budgetBills[name] || [];
      assert.equal(bills.filter(bill => bill.kind === "当初予算").length, 1, `${key} ${name} の当初予算`);
      for (const bill of bills) assert.ok(ids.has(bill.id), `${key} ${name} ${bill.id}`);
    }
  }
});

test("わたしの地域は、地区をまたぐ町丁目を主な地区だけに通常表示する", () => {
  load("data/civic-sources.js");
  load("data/chokai.js");
  const { regions } = context.window.SHINAGAWA_DB.chokai;
  const { townDistricts } = context.window.SHINAGAWA_CIVIC_SOURCES.areas;
  const names = ["品川", "大崎", "大井", "荏原", "八潮"];
  // 町会データで2地区以上に出る町丁目は、すべて主な地区が条例に基づいて決まっている
  const seen = {};
  for (const district of names) {
    for (const town of civic.districtTowns(regions, district, {}).towns) (seen[town] ??= []).push(district);
  }
  const split = Object.entries(seen).filter(([, list]) => list.length > 1);
  assert.ok(split.length >= 12);
  for (const [town, list] of split) assert.ok(list.includes(townDistricts[town]), town);
  // 主な地区の表から外れた町丁目がない（データ更新で消えた町丁目を残さない）
  for (const town of Object.keys(townDistricts)) assert.ok(seen[town]?.length > 1, town);

  const osaki = civic.districtTowns(regions, "大崎", townDistricts);
  for (const town of ["荏原1丁目", "小山1丁目", "小山台1丁目", "戸越1丁目", "豊町1丁目"]) {
    assert.ok(!osaki.towns.includes(town), town);
    const part = osaki.partial.find(entry => entry.town === town);
    assert.equal(part.primary, "荏原", town);
    assert.ok(part.ranges.length > 0, town);
  }
  assert.ok(osaki.towns.includes("東五反田2丁目") && osaki.towns.includes("西品川1丁目"));
  const shinagawa = civic.districtTowns(regions, "品川", townDistricts);
  assert.ok(!shinagawa.towns.includes("東五反田2丁目"));
  assert.deepEqual([...shinagawa.partial.find(entry => entry.town === "東五反田2丁目").ranges], ["16番～22番"]);
  // どの町丁目も、主な地区としてはちょうど1つの地区に出る
  const primary = names.flatMap(district => civic.districtTowns(regions, district, townDistricts).towns);
  assert.equal(new Set(primary).size, primary.length);
  assert.equal(new Set(primary).size, Object.keys(seen).length);
});

test("データ状況ページに、しなトークの件数・最も早い開始月・取得日・リンク先をパブコメとは別のカードで出す", async () => {
  // 画面に関係する台帳だけを最小の形で置き、statusPage を実際に描画させる
  const requested = [];
  const talkContext = createContext({
    URLSearchParams, location: { search: "", hostname: "localhost" },
    window: {
      SHINAGAWA_DB: { site: { years: [] }, years: {}, membersData: { members: [], updatedAt: null }, fiscalData: { fiscalYears: [], updatedAt: null } },
      SHINAGAWA_CIVIC: { ...civic, loadYears: async () => {}, bills: () => [] },
      SHINAGAWA_CIVIC_SOURCES: {},
      SHINAGAWA_CATALOG: { datasets: {}, dataset: () => null, load: async files => { requested.push(...files); } },
      SHINAGAWA_NEWS: { items: [], reports: [] }, SHINAGAWA_PETITIONS: { items: [] }, SHINAGAWA_GYOSEI: { fiscalYears: [] },
      SHINAGAWA_SEIMU: { fiscalYears: [] }, SHINAGAWA_SEIJISHIKIN: { organizations: [] }, SHINAGAWA_EVENTS: { events: [] },
      SHINAGAWA_KOSAIHI: { kucho: { fiscalYears: [] }, gicho: { fiscalYears: [] } },
      SHINAGAWA_PUBLIC_COMMENTS: { items: [{ fiscalYear: 2019 }, { fiscalYear: 2026 }], fetchedAt: "2026-11-28" },
      SHINAGAWA_SHINATALK: { fetchedAt: "2026-11-27", items: [{ start: "2026-10-21" }, { start: "2025-09-01" }, { start: null }] }
    }
  });
  for (const path of ["civic-content.js", "civic-ui.js", "civic-services.js"]) {
    runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), talkContext, { filename: path });
  }
  const root = { innerHTML: "" };
  await talkContext.window.SHINAGAWA_SERVICES.statusPage(root);
  assert.ok(requested.includes("shinatalk"), "data/shinatalk.js を読み込む");
  const cards = root.innerHTML.split('<article class="civic-card">').slice(1);
  const talk = cards.find(card => card.includes("しなトーク"));
  assert.ok(talk, "しなトークのカードがある");
  assert.ok(!talk.includes("区の意見募集・結果"), "パブコメとは別のカード");
  assert.match(talk, /<a href="kumin-no-koe\.html#shinatalk">しなトーク（区のオンライン意見交換）<\/a>/);
  assert.match(talk, /収録数 3</, "開始日の無い取り組みも件数には数える");
  assert.match(talk, /取り組み数（2025年9月以降に始まったもの）。パブリックコメントとは別に数える/, "最も早い開始月（並び順によらない）");
  assert.match(talk, /2026-11-27/, "しなトークの取得日（パブコメの取得日ではない）");

  // 開始日が1件も無ければ、対象範囲の月は書かない
  talkContext.window.SHINAGAWA_SHINATALK = { fetchedAt: "2026-11-27", items: [{ start: null }] };
  await talkContext.window.SHINAGAWA_SERVICES.statusPage(root);
  assert.match(root.innerHTML, /取り組み数。パブリックコメントとは別に数える/);
});

test("区の意見募集・結果は、URLの #・?kind= からパブコメとしなトークのどちらを表示するか決める", () => {
  const sourceContext = createContext({ URLSearchParams, location: { search: "" }, window: { SHINAGAWA_CIVIC: civic, SHINAGAWA_CATALOG: { datasets: {} } } });
  for (const path of ["civic-content.js", "civic-ui.js", "civic-services.js"]) {
    runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), sourceContext, { filename: path });
  }
  const { voiceSource } = sourceContext.window.SHINAGAWA_SERVICES;
  assert.equal(voiceSource("", ""), "pc", "指定が無ければパブコメ");
  assert.equal(voiceSource("?kind=talk", ""), "talk");
  assert.equal(voiceSource("?kind=other&nendo=2026", ""), "pc", "知らない値はパブコメ");
  // 新着・カレンダー・データ状況ページからのリンク（#talk-・#shinatalk）はしなトークを開く
  assert.equal(voiceSource("", "#talk-gomi"), "talk");
  assert.equal(voiceSource("", "#shinatalk"), "talk");
  // 案件へのリンク（#pc-）は、?kind=talk が残っていてもパブコメを開く
  assert.equal(voiceSource("?kind=talk", "#pc-2026-005"), "pc");
  assert.equal(voiceSource("", "#shinatalk-x"), "pc", "似た名前の # は拾わない");
});

test("採択された請願のその後は、根拠のある区分だけを出し、根拠がなければ未確認にする", () => {
  const entry = (stage, progress) => ({ stage, progress, date: "2026-01-01", text: "x", source: { label: "l", url: "https://example.invalid/", locator: "p" } });
  const adopted = { id: "x", latestResult: "採択" };
  const plain = value => JSON.parse(JSON.stringify(value));
  // 採択されていない案件には区分を付けない
  assert.equal(civic.petitionProgress({ id: "x", latestResult: "不採択" }, [entry("事業実施", "実施済み")]), null);
  assert.equal(civic.petitionProgress({ id: "x", latestResult: "継続審査" }, []), null);
  // 根拠がなければ未確認（実施されたようには見せない）
  assert.equal(civic.petitionProgress(adopted, []).key, "unknown");
  assert.equal(civic.petitionProgress(adopted, undefined).label, "未確認");
  // 最も進んだ区分を採る
  assert.equal(civic.petitionProgress(adopted, [entry("行政による対応", "検討中"), entry("予算化", "実施中")]).key, "ongoing");
  assert.equal(civic.petitionProgress(adopted, [entry("予算化", "実施中"), entry("事業実施", "実施済み")]).key, "done");
  assert.equal(civic.petitionProgress(adopted, [entry("継続的な課題", "検討中")]).label, "検討中");
  // 趣旨採択も対象
  assert.equal(civic.petitionProgress({ id: "x", latestResult: "趣旨採択" }, []).key, "unknown");
  // 意見書だけなら、区の実施状況ではなく議会の対応として別に示す。区の実施の根拠があればそちらを優先する
  assert.equal(civic.petitionProgress(adopted, [entry("議会からの意見書")]).key, "council");
  assert.equal(civic.petitionProgress(adopted, [entry("議会からの意見書"), entry("予算化", "実施中")]).key, "ongoing");
  // 区分の根拠として使った記録を返す（意見書の記録は区分の根拠に含めない）
  assert.deepEqual(plain(civic.petitionProgress(adopted, [entry("議会からの意見書"), entry("予算化", "実施中")]).entries.map(item => item.stage)), ["予算化"]);
  // 区分が決まらない記録（progress の無い区の対応）は根拠に使わない
  assert.equal(civic.petitionProgress(adopted, [entry("行政による対応", undefined)]).key, "unknown");
});

test("令和2年以降に採択された請願のその後は、根拠を確かめた区分とリンクで固定する", () => {
  const ctx = createContext({ window: {} });
  for (const file of ["data/petitions.js", "data/civic-sources.js"]) runInContext(readFileSync(new URL(`../${file}`, import.meta.url), "utf8"), ctx);
  const { items } = ctx.window.SHINAGAWA_PETITIONS;
  const { petitionFollowup } = ctx.window.SHINAGAWA_CIVIC_SOURCES;
  const expected = {
    council: ["p-r08-s6", "p-r08-s8", "p-r07-s12", "p-r07-s17", "p-r06-s10", "p-r06-s11", "p-r05-s11", "p-r05-s14",
      "p-r04-s9", "p-r04-s10", "p-r03-s6", "p-r03-s7", "p-r02-s4", "p-r02-s9", "p-r02-s10"],
    // 私立幼稚園の請願は、議会だよりの「採択した請願に対する区の対応」に、予算や補助の実施が書かれている
    ongoing: ["p-r06-s15", "p-r05-s15", "p-r04-s11", "p-r03-s11"],
    considering: ["p-r03-s12"],
    // 公式の資料で区の対応を確かめられていないもの
    // 令和8年12月7日に委員会で採択されたばかりの請願（第18号・第20号）は、区の対応がまだ公表されていない
    unknown: ["p-r08-s7", "p-r08-s18", "p-r08-s20", "p-r04-s1", "p-r03-s1", "p-r03-s2", "p-r02-s12", "p-r02-s14"]
  };
  const target = items.filter(item => item.kind === "請願" && item.sortYear >= 2020 && ["採択", "趣旨採択"].includes(item.latestResult));
  assert.equal(target.length, 28);
  const actual = {};
  // 区分を求める関数は civic-data.js にある（別の領域のオブジェクトなので、写してから渡す）
  for (const item of target) {
    const result = civic.petitionProgress(JSON.parse(JSON.stringify(item)), JSON.parse(JSON.stringify(petitionFollowup[item.id] || [])));
    (actual[result.key] ||= []).push(item.id);
  }
  for (const key of Object.keys(expected)) assert.deepEqual((actual[key] || []).sort(), expected[key].slice().sort(), key);
  assert.equal(Object.keys(actual).length, Object.keys(expected).length, "想定外の区分がある");
  // 区分の根拠の出典は、公式の文書へのリンクと、どこを見たかを持つ
  for (const id of [...expected.ongoing, ...expected.considering]) {
    const result = civic.petitionProgress(JSON.parse(JSON.stringify(items.find(item => item.id === id))), JSON.parse(JSON.stringify(petitionFollowup[id])));
    assert.ok(result.entries.length > 0, id);
    for (const e of result.entries) {
      assert.match(e.source.url, /^https:\/\//, id);
      assert.ok(e.source.locator, id);
    }
  }
});

test("請願・陳情のその後の記録は、区分の語彙と出典を満たす", () => {
  const ctx = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/civic-sources.js", import.meta.url), "utf8"), ctx);
  const { petitionFollowup } = ctx.window.SHINAGAWA_CIVIC_SOURCES;
  for (const [id, entries] of Object.entries(petitionFollowup)) {
    for (const e of entries) {
      assert.match(e.source.url, /^https:\/\//, id);
      assert.ok(e.source.locator && e.date && e.text, id);
      if (e.stage === "議会からの意見書") {
        // 議会の対応は、区の実施状況の区分に含めない
        assert.equal(e.progress, undefined, `${id} 意見書に区分を付けない`);
      } else {
        assert.ok(["検討中", "実施中", "実施済み"].includes(e.progress), `${id} ${e.stage}`);
      }
    }
  }
  // 令和2年以降の意見書の記録は、公式の意見書ページを指す
  for (const [id, url] of [["p-r04-s9", "pass/15338.html"], ["p-r03-s6", "pass/13650.html"], ["p-r02-s9", "pass/12223.html"], ["p-r02-s4", "pass/12226.html"]]) {
    assert.ok(petitionFollowup[id][0].source.url.endsWith(url), id);
  }
  // 私立幼稚園の請願への回答は、議会だよりの該当号を指す
  for (const [id, issue] of [["p-r03-s11", "294"], ["p-r04-s11", "301"], ["p-r05-s15", "307"], ["p-r06-s15", "313"]]) {
    assert.ok(petitionFollowup[id].some(e => e.source.url.includes(`/tayori/${issue}/`)), id);
  }
});

// 公式ページが2件の補正予算を1行にまとめている会期は、会議録の議案番号ごとに分けて持つ。
// add_heisei_bills.py を再実行すると1行に戻るため、ここで固定する。
function supplementaryBills(yearId) {
  const sandbox = createContext({ window: {}, URLSearchParams });
  for (const file of ["data/site.js", `data/${yearId}.js`, "civic-data.js", "data/bill-relations.js"]) {
    runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), sandbox);
  }
  return {
    bills: sandbox.window.SHINAGAWA_CIVIC.bills(),
    relations: sandbox.window.SHINAGAWA_BILL_RELATIONS,
  };
}

test("平成15年第3回の一般会計補正予算は第38号と第51号の2件に分ける", () => {
  const { bills, relations } = supplementaryBills("h15");
  const rows = bills.filter(bill => bill.meetingId === "h15-3t" && bill.title === "平成15年度品川区一般会計補正予算");
  assert.deepEqual(Array.from(rows, bill => bill.number), ["第38号議案", "第51号議案"]);
  // 見出しの件数（14件＋決算5件）は実際の掲載数と一致させる
  assert.equal(bills.filter(bill => bill.meetingId === "h15-3t").length, 19);
  assert.match(rows[0].meeting.billsSection.lead, /14件と平成14年度決算5件/);
  const [first, second] = rows;
  // 分ける前の詳細URLとフォローは第38号が引き継ぐ
  assert.equal(first.id, "h15-3t:record-kfmnyc");
  assert.equal(second.id, "h15-3t:第51号議案");
  assert.match(first.summary, /440,760千円追加.*128,975,438千円/);
  assert.doesNotMatch(first.summary, /109,402/);
  assert.match(second.summary, /衆議院議員選挙.*109,402千円追加.*129,084,840千円/);
  assert.doesNotMatch(second.summary, /440,760/);
  for (const bill of rows) assert.match(bill.summary, /公式ページでは.*1行/);
  assert.deepEqual(
    Array.from(new Set(Array.from(relations.bills[first.id].committees, row => row.committee))).sort(),
    ["区民委員会", "厚生委員会", "建設委員会", "文教委員会", "総務委員会"].sort());
  assert.equal(relations.immediate[second.id].dayId, "h15-20031014-honkaigi");
  assert.equal(relations.bills[second.id], undefined);
});

test("平成26年第3回の第56号の概要に第78号の選挙費を混ぜない", () => {
  const { bills } = supplementaryBills("h26");
  const first = bills.find(bill => bill.id === "h26-3t:record-y3j94h");
  assert.match(first.summary, /５９５，３３３千円追加.*債務負担行為/);
  assert.doesNotMatch(first.summary, /１４６，２８７|１４７，４４１，０７２/);
  assert.match(first.summary, /公式ページでは.*1行.*第78号議案/);
  const second = bills.find(bill => bill.id === "h26-3t:第78号議案");
  assert.match(second.summary, /1億4,628万7,000円/);
});

test("絞り込み結果のCSVの行は、年・会議・番号・件名・議決結果・種別・政策分野・詳細ページを持つ", () => {
  const bill = {
    meetingId: "r08-1t", number: "第1号議案", title: "=SUM(A1)を含む件名", result: "可決", tags: ["条例", "予算"],
    yearId: "r08", year: "令和8年", meeting: { name: "第1回定例会" }
  };
  const id = civic.billId(bill);
  const rows = civic.billCsvRows([{ ...bill, id }], { [id]: { policy: "福祉" } }, "https://example.test/dir/");
  assert.equal(rows.length, 1);
  assert.deepEqual(Object.keys(rows[0]), [...civic.billCsvKeys]);
  assert.deepEqual([...civic.billCsvKeys], ["年", "会議", "議案番号", "件名", "議決結果", "種別", "政策分野", "詳細ページ"]);
  assert.equal(rows[0]["年"], "令和8年");
  assert.equal(rows[0]["会議"], "第1回定例会");
  assert.equal(rows[0]["議案番号"], "第1号議案");
  assert.equal(rows[0]["議決結果"], "可決");
  assert.equal(rows[0]["種別"], "条例・予算");
  assert.equal(rows[0]["政策分野"], "福祉");
  assert.equal(rows[0]["詳細ページ"], new URL(civic.billUrl(bill), "https://example.test/dir/").href);
  // 表計算ソフトで数式として実行されない（既存の csv() の保護がそのまま効く）
  const text = civic.csv(rows, civic.billCsvKeys);
  assert.ok(text.startsWith("﻿\"年\",\"会議\""));
  assert.match(text, /"'=SUM\(A1\)を含む件名"/);
});

test("CSVの行は、収録されていない項目を空ではなく「未収録」と書く", () => {
  const bill = { meetingId: "r08-1t", number: "", title: "件名", yearId: "r08", year: "令和8年" };
  const [row] = civic.billCsvRows([{ ...bill, id: "r08-1t:x" }], {}, "https://example.test/");
  assert.equal(row["会議"], "未収録");
  assert.equal(row["議決結果"], "未収録");
  assert.equal(row["種別"], "未収録");
  assert.equal(row["政策分野"], "分野未収録");
});

test("絞り込み条件は、空の項目を除いてURLの検索文字列にする", () => {
  assert.equal(civic.filterQuery([["year", "r08"], ["meeting", ""], ["tag", "条例"], ["q", "  "]]), "?year=r08&tag=%E6%9D%A1%E4%BE%8B");
  assert.equal(civic.filterQuery([["year", ""], ["q", ""]]), "");
  assert.equal(civic.filterQuery(new URLSearchParams("year=all&q=%E4%BF%9D%E8%82%B2")), "?year=all&q=%E4%BF%9D%E8%82%B2");
});

test("議案一覧は、絞り込みの条件をURLへ書き戻し、いまの絞り込みをCSVで保存できる", () => {
  const code = readFileSync(new URL("../civic-legislation.js", import.meta.url), "utf8");
  assert.match(code, /civic\.saveFilterToUrl\(civic\.filterQuery\(filter\)\)/);
  assert.match(code, /civic\.filterQuery\(/);
  assert.match(code, /data-csv/);
  assert.match(code, /civic\.billCsvRows\(/);
  assert.match(code, /civic\.download\(/);
});

test("絞り込み条件のアドレス欄への書き戻しは、成否を返し、失敗しても例外を出さない", () => {
  const calls = [];
  const env = createContext({
    window: {}, URLSearchParams, URL,
    history: { replaceState: (...args) => calls.push(args) },
    location: { pathname: "/dir/page.html", hash: "#top" },
  });
  runInContext(readFileSync(new URL("../data/site.js", import.meta.url), "utf8"), env);
  runInContext(readFileSync(new URL("../civic-data.js", import.meta.url), "utf8"), env);
  const helper = env.window.SHINAGAWA_CIVIC;
  assert.equal(helper.saveFilterToUrl("?q=%E7%A8%8E"), true);
  assert.deepEqual(calls[0], [null, "", "/dir/page.html?q=%E7%A8%8E#top"]);
  // 書き戻せない環境（file:// の一部）では false を返し、絞り込みは止めない
  env.history = { replaceState: () => { throw new DOMException("x", "SecurityError"); } };
  assert.equal(helper.saveFilterToUrl("?q=x"), false);
  // 知らせの文は、全ページで同じ
  assert.match(helper.urlSaveFailedMessage, /アドレス欄に保存できませんでした/);
  assert.match(helper.urlSaveFailedMessage, /絞り込みはそのまま使えます/);
});

test("5つの一覧は、アドレス欄に保存できなかったことを、黙って捨てずに画面で知らせる", () => {
  const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
  for (const name of ["giin.html", "ikensho.html", "seigan.html", "shitsumon-sonogo.html", "civic-legislation.js"]) {
    const source = read(name);
    assert.match(source, /saveFilterToUrl\(/, `${name} は共通の書き戻し関数を使う`);
    assert.match(source, /urlSaveFailedMessage/, `${name} は共通の知らせの文を出す`);
    assert.doesNotMatch(source, /catch \((error|e|err)\) \{ \/\* URLに残せないだけ \*\/ \}/, `${name} は失敗を黙って捨てない`);
  }
});

// 元職・現職の政治家名簿（data/politicians.js）の経歴文。
// 公的資料で確かめられない記述を断定で載せない。確かめられた経歴には出典を付ける。
const politicians = (() => {
  const ctx = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/politicians.js", import.meta.url), "utf8"), ctx, { filename: "data/politicians.js" });
  const rosters = ctx.window.SHINAGAWA_DB.politiciansData.rosters;
  return Object.fromEntries(Object.values(rosters).flatMap(r => r.members.map(m => [m.id, JSON.parse(JSON.stringify(m))])));
})();

test("政治家名簿: 公的資料で確認できなかった経歴を断定で載せない", () => {
  assert.doesNotMatch(politicians["m-hamano-ken"].career, /旭日/, "叙勲は内閣府の名簿で確認できていない");
  const kurimoto = politicians["h-kurimoto-shinichiro"];
  // 国会会議録の発言記録（第128回〜第147回国会）で、1993年と1996年の総選挙をまたいで在職したことを確かめた。
  assert.match(kurimoto.serviceHistory, /平成5年.*平成12年.*2期/, "在職期間と回数は国会会議録で確認できた");
  assert.match(kurimoto.career, /平成5年.*当選.*平成8年.*再選/);
  assert.match(kurimoto.career, /経済企画政務次官/);
  assert.match(kurimoto.career, /選挙区は.*確かめていない/, "各回の選挙区は国会会議録では確かめられない");
  assert.doesNotMatch(kurimoto.career, /当選年と回数は.*未確認/, "確認できたので未確認のままにしない");
  const takahashi = politicians["m-takahashi-kyuji"].career;
  assert.doesNotMatch(takahashi, /公立小中一貫校/, "区の発表は「施設一体型」");
  assert.match(takahashi, /全国初の施設一体型小中一貫校/);
  // 区報（2006年9月1日号）に「平成18年8月21日午前1時58分、胃がんのため77歳で逝去」とある。
  assert.match(takahashi, /5期目の在任中の平成18年8月に死去/, "死去の年月は区報で確認できた");
  assert.doesNotMatch(takahashi, /8月\d+日|午前|胃がん/, "日付・時刻・病名までは経歴文に書かない");
});

test("政治家名簿: 高橋久二の死去は区報（保存版）を出典に挙げる", () => {
  const sources = politicians["m-takahashi-kyuji"].sources;
  const kouhou = /^https:\/\/web\.archive\.org\/web\/\d{14}\/https:\/\/www\.city\.shinagawa\.tokyo\.jp\/ct\/other000001600\/kouhou20060901\.pdf$/;
  assert.ok(sources.some(s => kouhou.test(s.url) && /区報/.test(s.label)), "区報2006年9月1日号の保存版が出典に入っている");
  assert.ok(sources.some(s => /hpg000025406\.html$/.test(s.url)), "日野学園の出典は残す");
});

test("政治家名簿: 出典欄は https の公的ページを指し、確認できた経歴に付いている", () => {
  const expected = {
    "t-morisawa-kyoko": /city\.shinagawa\.tokyo\.jp\/kucho\/1007171\.html/,
    "h-ishihara-hirotaka": /kantei\.go\.jp\//,
    "h-matsubara-hitoshi": /rachi\.go\.jp\/jp\/minister\/kaiken\/2012\/1001kaiken\.pdf/,
    "h-kurimoto-shinichiro": /^https:\/\/kokkai\.ndl\.go\.jp\/$/,
    "m-takahashi-kyuji": /^https:\/\/web\.archive\.org\/web\/20260412060141\/https:\/\/www\.city\.shinagawa\.tokyo\.jp\/PC\/shinagawaphotonews\/shinagawaphotonews-2015\/hpg000025406\.html$/
  };
  for (const [id, pattern] of Object.entries(expected)) {
    const sources = politicians[id]?.sources;
    assert.ok(Array.isArray(sources) && sources.length, `${id} に出典欄がある`);
    assert.ok(sources.some(s => pattern.test(s.url)), `${id} の出典が ${pattern} を指す`);
  }
  for (const m of Object.values(politicians)) {
    for (const s of m.sources || []) {
      assert.ok(s.label, `${m.id} の出典に表示名がある`);
      assert.match(s.url, /^https:\/\//, `${m.id} の出典は https`);
    }
  }
});

test("議員名簿の詳細は、出典欄があれば「出典」の行にリンクで出す", () => {
  const html = readFileSync(new URL("../giin.html", import.meta.url), "utf8");
  assert.match(html, /detailRow\("出典"|sourcesRowHtml/);
  assert.match(html, /m\.sources/);
});

// 区長選の古い8回分（1947〜1995年）は、出典が「提供された集計表」だけで一次資料は未確認。
// 一次資料の所在（品川区選挙管理委員会『選挙の記録』）が分かった回は「照合先」として注記に残す。
// 出典（確認済み）とは区別し、リンクは付けず、「未確認」の表示は消さない。
const oldMayorElections = (() => {
  const ctx = createContext({ window: {} });
  runInContext(readFileSync(new URL("../data/elections.js", import.meta.url), "utf8"), ctx, { filename: "data/elections.js" });
  return JSON.parse(JSON.stringify(ctx.window.SHINAGAWA_DB.electionsData));
})();

test("区長選の古い回: 一次資料の照合先を注記し、確認済みの出典とは区別する", () => {
  const publishedYear = { 1979: 1979, 1983: 1983, 1987: 1987, 1991: 1991, 1995: 1995 };
  const old = oldMayorElections.elections.filter(e => e.type === "ward-mayor" && e.electionDate < "1996");
  assert.equal(old.length, 8, "1995年以前の区長選は8回");
  for (const e of old) {
    const year = Number(e.electionDate.slice(0, 4));
    assert.equal(e.sources.length, 1, `${e.id} の出典欄は集計表の1件のまま`);
    const [s] = e.sources;
    assert.ok(!s.url, `${e.id} に未確認の出典のリンクを付けない`);
    assert.match(s.label, /提供された集計表「歴代区長選」/);
    assert.match(s.label, /一次資料は未確認/, `${e.id} の「未確認」の表示は消さない`);
    if (publishedYear[year]) {
      assert.match(s.label, new RegExp(`照合先：品川区選挙管理委員会『選挙の記録』（${publishedYear[year]}年刊`), `${e.id} に照合先がある`);
    } else {
      assert.match(s.label, /照合先は特定できていない/, `${e.id} は照合先を特定できていない`);
    }
  }
  assert.match(oldMayorElections.note, /品川区選挙管理委員会『選挙の記録』/, "冒頭の注記にも照合先の説明がある");
});
