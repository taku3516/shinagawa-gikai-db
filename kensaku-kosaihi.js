/* 横断検索（kensaku.html）に載せる「交際費」の項目づくり。
   区長交際費（data/kucho-kosaihi.js）は明細1件ずつ、議長交際費（data/gicho-kosaihi.js）は備考1項目ずつを、
   検索の addItem にそのまま渡せる形へ変える。団体名や「香典」などの語で個々の支出に当たるようにするため。
   交際費は4月〜翌3月の年度で数えるので、見出しは公式の年度名（令和○年度）、絞り込みの year は年度の始まる年。
   scripts/kosaihi-search.test.mjs で確認する。DOM には触れない。 */
(function () {
  "use strict";

  const PAGES = { kucho: "kucho-kosaihi.html", gicho: "gicho-kosaihi.html" };

  /** @param {string} yearId 例: "r07" @returns {number|null} 年度の始まる西暦年 */
  function startYear(yearId) {
    const match = /^r(\d+)$/.exec(String(yearId || ""));
    return match ? 2018 + Number(match[1]) : null;
  }

  /** @param {number} value @returns {string} */
  function yen(value) {
    return `${Number(value || 0).toLocaleString("ja-JP")}円`;
  }

  /** 区長交際費の明細1件ずつ @returns {object[]} */
  function kuchoItems(dataset) {
    const result = [];
    for (const fiscalYear of (dataset && dataset.fiscalYears) || []) {
      const year = startYear(fiscalYear.id);
      for (const period of fiscalYear.periods || []) {
        const month = Number(String(period.id).slice(-2));
        // 1〜3月は年度の翌年
        const calendarYear = year && month ? (month >= 4 ? year : year + 1) : null;
        (period.items || []).forEach((entry, index) => {
          const date = calendarYear
            ? `${calendarYear}-${String(month).padStart(2, "0")}-${String(entry.day).padStart(2, "0")}` : undefined;
          result.push({
            id: `kosaihi-kucho-${period.id}-${index + 1}`,
            category: "kosaihi",
            type: "区長交際費",
            year,
            yearLabel: year ? fiscalYear.label : "",
            date,
            title: entry.title,
            meta: [fiscalYear.label, `${period.label}${entry.day}日`, yen(entry.amount)].join("／"),
            body: `品川区長の交際費の支出です（${period.label}は${period.count}件・${yen(period.amount)}）。`,
            source: "品川区",
            primary: [entry.title, "区長交際費", "交際費"],
            tags: ["区長交際費"],
            links: [{ type: "internal", label: "区長交際費ページで見る", url: `${PAGES.kucho}#kosaihi-${period.id}` }]
              .concat(period.document ? [{ type: "official", label: period.document.label, url: period.document.url }] : [])
          });
        });
      }
    }
    return result;
  }

  /** 議長交際費の備考1項目ずつ。備考に個別の金額は無いので、区分の件数・金額を添える @returns {object[]} */
  function gichoItems(dataset) {
    const result = [];
    for (const fiscalYear of (dataset && dataset.fiscalYears) || []) {
      const year = startYear(fiscalYear.id);
      for (const period of fiscalYear.periods || []) {
        for (const row of period.breakdown || []) {
          (row.notes || []).forEach((note, index) => {
            result.push({
              id: `kosaihi-gicho-${period.id}-${row.category}-${index + 1}`,
              category: "kosaihi",
              type: "議長交際費",
              year,
              yearLabel: year ? fiscalYear.label : "",
              title: note,
              meta: [fiscalYear.label, period.label, row.category].join("／"),
              body: `品川区議会議長の交際費の支出です（${period.label}の「${row.category}」は${row.count}件・${yen(row.amount)}）。`,
              source: "品川区議会",
              primary: [note, "議長交際費", "交際費", row.category],
              tags: ["議長交際費", row.category],
              links: [{ type: "internal", label: "議長交際費ページで見る", url: `${PAGES.gicho}#kosaihi-${period.id}` }]
                .concat(fiscalYear.sourceUrl ? [{ type: "official", label: "公式の年度ページ", url: fiscalYear.sourceUrl }] : [])
            });
          });
        }
      }
    }
    return result;
  }

  /** @param {{kucho?: object, gicho?: object}} data window.SHINAGAWA_KOSAIHI @returns {object[]} 検索項目 */
  function items(data) {
    return kuchoItems(data && data.kucho).concat(gichoItems(data && data.gicho));
  }

  window.SHINAGAWA_KOSAIHI_SEARCH = { items };
})();
