/* 横断検索（kensaku.html）に載せる「事務事業評価」（政策評価の資料も含む）の項目づくり。
   data/gyosei.js の評価年度ごとに1件の項目を作り、評価シート等の資料は links にまとめる。
   評価は4月〜翌3月の年度で行うため、結果の見出しは暦年ではなく公式の年度名（令和○年度）で出す。DOM には触れない。 */
(function () {
  "use strict";

  /** 「令和7年度」→ 2025、「平成16〜18年度」→ 2004（最初の年度）。読めなければ null。 @param {string} label @returns {number|null} */
  function startYear(label) {
    const era = String(label || "").match(/(令和|平成)\s*(元|\d+)/);
    if (!era) return null;
    const n = era[2] === "元" ? 1 : Number(era[2]);
    return era[1] === "令和" ? 2018 + n : 1988 + n;
  }

  /** @param {{fiscalYears: object[]}} data 事務事業評価の年度データ @returns {object[]} 検索項目 */
  function items(data) {
    return ((data && data.fiscalYears) || []).map(fiscalYear => {
      // 絞り込みは数値の year で、結果の見出しは yearLabel（年度）で出す
      const year = startYear(fiscalYear.label);
      const documents = (fiscalYear.sheets || []).concat(fiscalYear.links || []);
      const detail = [
        fiscalYear.projects ? `評価した事務事業は${fiscalYear.projects}件です。` : "",
        fiscalYear.targetFiscalYear ? `評価の対象は${fiscalYear.targetFiscalYear}です。` : "",
        fiscalYear.note || ""
      ].filter(Boolean).join(" ");
      return {
        id: `gyosei-${fiscalYear.id}`,
        category: "gyosei",
        type: "事務事業評価",
        year,
        yearLabel: year ? fiscalYear.label : "",
        title: `${fiscalYear.label} 事務事業評価`,
        meta: [fiscalYear.label, fiscalYear.status,
          fiscalYear.projects ? `${fiscalYear.projects}事業` : "",
          `資料${documents.length}件`].filter(Boolean).join("／"),
        body: detail,
        source: "品川区",
        primary: ["行政評価", "事務事業評価", "政策評価", fiscalYear.label, fiscalYear.targetFiscalYear].filter(Boolean)
          .concat(documents.map(document => document.label)),
        tags: ["事務事業評価", fiscalYear.status].filter(Boolean),
        links: [{ type: "internal", label: "事務事業評価のページで見る", url: `gyosei.html?fy=${fiscalYear.id}` }]
          .concat(documents.map(document => ({ type: "official", label: document.label, url: document.url })))
      };
    });
  }

  window.SHINAGAWA_GYOSEI_SEARCH = { items, startYear };
})();
