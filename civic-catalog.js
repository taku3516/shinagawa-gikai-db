(() => {
  "use strict";
  const db = window.SHINAGAWA_DB;
  const civic = window.SHINAGAWA_CIVIC;
  const official = "https://gikai.city.shinagawa.tokyo.jp/katsudou/petition";
  const data = window.SHINAGAWA_CIVIC_SOURCES;

  /** @param {object[]} [links] @returns {string|null} */
  function sourceUrl(links) {
    return links?.find(item => item.url?.startsWith("https://"))?.url || null;
  }

  /** @param {string} id @param {string} title @param {string} [period] @param {string} [url] @param {string} [source] @param {string} [updated] @param {string} [result] @returns {object} */
  function record(id, title, period, url, source, updated, result) {
    return { id, title, period: period || null, url: url || null, source: source || null, updated: updated || null, result: result || null };
  }

  /** @param {string[]} files @returns {Promise<void>} */
  async function load(files) {
    await Promise.all(files.map(file => civic.loadScript("data/" + file + ".js")));
  }

  const datasets = {
    members: {
      label: "議員名簿", sources: ["members", "former-members"],
      rows: () => [db.membersData, db.formerMembersData].flatMap((group, index) => group.members.map(item =>
        record(item.id, item.name, item.serviceHistory, (index ? "giin.html?view=former-ward" : "giin.html") + "#member-" + item.id,
          item.profileUrl || group.sourceUrl, group.updatedAt, item.party)))
    },
    elections: {
      label: "選挙結果", sources: ["elections"],
      rows: () => db.electionsData.elections.flatMap(item => (item.candidates || []).map((candidate, index) =>
        ({ ...record(item.id + "-" + (index + 1), candidate.name, item.electionDate, "senkyo.html", sourceUrl(item.links) || sourceUrl(db.electionsData.referenceSites), db.electionsData.updatedAt, candidate.result),
          election: item.title, party: candidate.party || null, votes: candidate.votesDisplay || null })))
    },
    meetings: {
      label: "会議・会議録のメタデータ", years: true,
      rows: () => Object.values(db.years).flatMap(year => (year.meetings || []).map(item =>
        ({ ...record(item.id, item.name, year.label, "kaigi.html?" + new URLSearchParams({ year: year.id, meeting: item.id }),
          sourceUrl(item.links), year.updatedAt, item.type),
          minutes: (item.links || []).filter(entry => /^minutes/.test(entry.type || "")).map(entry => entry.url).join(" ") || null })))
    },
    bills: {
      label: "議案・議決結果", years: true,
      rows: () => civic.bills().map(item => ({ ...record(item.id, item.title, item.year, civic.billUrl(item), sourceUrl(item.links), item.updatedAt, item.result),
        number: item.number || null, session: item.meetingId }))
    },
    petitions: {
      label: "請願・陳情", sources: ["petitions"],
      rows: () => window.SHINAGAWA_PETITIONS.items.map(item => ({ ...record(item.id, item.title, item.acceptedYear,
        "seigan.html#" + item.id, item.official?.url || official, null, item.official?.plenaryResult || item.history.at(-1)?.result), number: item.numberLabel }))
    },
    finance: {
      label: "予算・決算", sources: ["fiscal"],
      rows: () => db.fiscalData.fiscalYears.map(item => {
        const settlement = item.settlement;
        const account = settlement?.accountBasis || "一般会計";
        const general = account === "一般会計" ? settlement : settlement?.generalAccount;
        return {
          ...record(item.id, item.label + " 予算・決算", item.label, "yosan-kessan.html#" + item.id,
            sourceUrl(item.initial?.links) || sourceUrl(settlement?.links), db.fiscalData.updatedAt, settlement?.status),
          initial: item.initial?.amount || null, revenue: settlement?.revenue || null, expenditure: settlement?.expenditure || null,
          account, budgetCurrentYen: settlement?.budgetCurrentYen ?? null,
          revenueYen: settlement?.revenueYen ?? null, expenditureYen: settlement?.expenditureYen ?? null,
          settlementSource: settlement?.amountSource?.url || null,
          generalBudgetCurrentYen: general?.budgetCurrentYen ?? null,
          generalRevenueYen: general?.revenueYen ?? null,
          generalExpenditureYen: general?.expenditureYen ?? null,
          generalRealBalanceYen: general?.realBalanceYen ?? null,
          generalSettlementSource: general?.amountSource?.url || null,
          generalAdditionalSource: general?.additionalSource?.url || null
        };
      })
    },
    seimu: {
      label: "政務活動費", sources: ["seimu"],
      rows: () => window.SHINAGAWA_SEIMU.fiscalYears.flatMap(year => year.periods.flatMap(period => period.recipients.map(item =>
        record(item.id, item.name, year.label + " " + period.label, "seimu.html", sourceUrl(item.documents) || period.sourceUrl, null, item.kind))))
    },
    political: {
      label: "政治資金", sources: ["seijishikin"],
      rows: () => window.SHINAGAWA_SEIJISHIKIN.organizations.flatMap(item => (item.reports || []).filter(report => report.url).map(report =>
        record(item.id + "-" + report.year, item.name, report.year, "seijishikin.html?q=" + encodeURIComponent(item.name), report.url)))
    },
    // 区長交際費は明細1件1行。期間IDの末尾が月で、1〜3月は年度の翌年（r07-01 は2026年1月）
    kuchoKosaihi: {
      label: "区長交際費", sources: ["kucho-kosaihi"],
      rows: () => window.SHINAGAWA_KOSAIHI.kucho.fiscalYears.flatMap(year => year.periods.flatMap(period => {
        const month = Number(period.id.slice(-2));
        const calendarYear = 2018 + Number(year.id.slice(1)) + (month < 4 ? 1 : 0);
        return (period.items || []).map((item, index) => ({
          ...record(`kucho-${period.id}-${index + 1}`, item.title, year.label + " " + period.label,
            "kucho-kosaihi.html#kosaihi-" + period.id, period.document?.url || year.sourceUrl),
          date: `${calendarYear}-${String(month).padStart(2, "0")}-${String(item.day).padStart(2, "0")}`,
          amountYen: item.amount
        }));
      }))
    },
    // 議長交際費は公式の表の区分1行ずつ。備考には個別の金額が無いので、区分の件数・金額と一緒に並べる
    gichoKosaihi: {
      label: "議長交際費", sources: ["gicho-kosaihi"],
      rows: () => window.SHINAGAWA_KOSAIHI.gicho.fiscalYears.flatMap(year => year.periods.flatMap(period => period.breakdown.map(row => ({
        ...record(`gicho-${period.id}-${row.category}`, row.category, year.label + " " + period.label,
          "gicho-kosaihi.html#kosaihi-" + period.id, year.sourceUrl),
        category: row.category, count: row.count, amountYen: row.amount, notes: row.notes.join("／") || null
      }))))
    },
    regions: {
      label: "地域センター・町会", sources: ["chokai"],
      rows: () => db.chokai.regions.flatMap(item => item.associations.map(association =>
        record(item.name + ":" + association.name, association.name, null, "watashi-no-chiiki.html", item.sourceUrl, item.sourceUpdated, item.name)))
    },
    publicComments: {
      label: "区の意見募集・結果", sources: ["public-comments"],
      rows: () => window.SHINAGAWA_PUBLIC_COMMENTS.items.map(item => ({
        ...record(item.id, item.title, [item.start, item.end].filter(Boolean).join("〜"), "kumin-no-koe.html?nendo=" + item.fiscalYear + "#pc-" + item.id,
          item.url, item.updatedAt, item.status === "result" ? "結果公表済み" : "意見募集"),
        fiscalYear: item.fiscalYear, applicants: item.applicants, opinions: item.opinions, department: item.department || null,
        documents: item.documents.map(doc => doc.url).filter(Boolean).join(" ") || null }))
    },
    // 答弁の原文は載せない（このページの注記のとおり、資料本文は出力対象外）。会議録への出典URLだけを持つ。
    // 「答弁の時期を過ぎているか」は日によって変わるので、固定の値として出さず、時期の終わり（dueEnd）を出す
    promises: {
      label: "一般質問のその後（答弁の追跡）", sources: ["promises"],
      rows: () => window.SHINAGAWA_PROMISES.items.map(item => ({
        ...record(item.id, item.title, item.dateIso, "shitsumon-sonogo.html#" + item.id, item.sourceUrl,
          window.SHINAGAWA_PROMISES.updated, civic.promiseStatus(item).label),
        member: item.member, meeting: item.meetingName, kind: item.kind, area: item.kan || null,
        due: item.due?.label || null, dueEnd: item.due?.end || null, followupCount: (item.followup || []).length
      }))
    },
    projects: {
      label: "事業カルテ",
      rows: () => data.projects.map(item => record(item.id, item.name, item.startYear, "jigyo.html?id=" + item.id, sourceUrl(item.sources), null, item.office))
    }
  };

  /** @param {string} key @returns {Promise<object[]>} */
  async function dataset(key) {
    const item = datasets[key];
    if (!item) throw new Error("指定されたデータセットがありません。");
    if (item.years) await civic.loadYears();
    if (item.sources) await load(item.sources);
    return item.rows();
  }

  window.SHINAGAWA_CATALOG = { datasets, dataset, load };
})();
