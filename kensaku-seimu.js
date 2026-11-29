/* 横断検索（kensaku.html）に載せる「政務活動費」の項目づくり。
   data/seimu.js の期間ごとの収支一覧と、会派・議員ごとの収支報告を、検索の addItem にそのまま渡せる形へ変える。
   政務活動費は4月〜翌3月の年度で数えるため、結果の見出しは暦年ではなく公式の年度名（令和○年度）で出す。DOM には触れない。 */
(function () {
  "use strict";

  /** @param {{fiscalYears: object[]}} data 政務活動費の年度データ @returns {object[]} 検索項目 */
  function items(data) {
    const result = [];
    for (const fiscalYear of (data && data.fiscalYears) || []) {
      // 絞り込みは数値の year で、結果の見出しは yearLabel（年度）で出す
      const year = Number(fiscalYear.year) || null;
      const yearLabel = year ? fiscalYear.label || "" : "";
      for (const period of fiscalYear.periods || []) {
        const periodLabel = period.label === "通年" ? "" : `（${period.label}）`;
        const recipients = period.recipients || [];
        result.push({
          id: `expense-summary-${period.id}`,
          category: "expenses",
          type: "政務活動費収支一覧",
          year,
          yearLabel,
          title: `${fiscalYear.label}${periodLabel} 政務活動費収支一覧`,
          meta: [fiscalYear.label, period.label, `${recipients.length}会派・議員`].filter(Boolean).join("／"),
          body: "会派・議員への交付額、支出額、調査研究費・研修費・会議費・資料費・広報活動費・事務費・人件費の内訳を確認できる公式資料です。",
          source: "品川区議会",
          primary: ["政務活動費", "政活費", "収支一覧"].concat(recipients.map(recipient => recipient.name)),
          tags: ["政務活動費", "収支一覧"],
          links: [
            { type: "internal", label: "政務活動費ページで見る", url: `seimu.html?year=${fiscalYear.id}#seimu-${period.id}` },
            { type: "official", label: period.summaryDocument.label, url: period.summaryDocument.url },
            { type: "official", label: "公式の年度ページ", url: period.sourceUrl }
          ]
        });

        for (const recipient of recipients) {
          result.push({
            id: `expense-${recipient.id}`,
            category: "expenses",
            type: "政務活動費収支報告",
            year,
            yearLabel,
            title: recipient.name,
            meta: [fiscalYear.label, period.label, recipient.kind, "政務活動費"].filter(Boolean).join("／"),
            body: `${recipient.name}が品川区議会へ提出した政務活動の概要と収支報告書です。`,
            source: "品川区議会",
            primary: [recipient.name, "政務活動費", "政活費", "収支報告書"],
            tags: ["政務活動費", "収支報告", recipient.kind],
            links: [{ type: "internal", label: "政務活動費ページで見る", url: `seimu.html?year=${fiscalYear.id}#seimu-${recipient.id}` }]
              .concat(recipient.documents || [])
          });
        }
      }
    }
    return result;
  }

  window.SHINAGAWA_SEIMU_SEARCH = { items };
})();
