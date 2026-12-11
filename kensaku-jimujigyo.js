/* 横断検索（kensaku.html）に載せる「事業ごとの記録」の項目づくり。
   評価シートから機械的に読み取った小事業（data/jimujigyo-<評価年度>.js、1年度分ずつ）を、
   検索の addItem にそのまま渡せる形へ変える。DOM には触れない。 */
(function () {
  "use strict";

  /** 「令和6年度」→ 2024。読めなければ null。 @param {string} label @returns {number|null} */
  function fiscalYearNumber(label) {
    const match = String(label || "").match(/令和(元|\d+)年度/);
    if (!match) return null;
    return 2018 + (match[1] === "元" ? 1 : Number(match[1]));
  }

  /** 事業名の照合キー。data/jigyo-search.js の生成側（scripts/prepare_jigyo_relations.py の normalize_text）と同じ規則。 */
  function relationKey(name) {
    return String(name || "").normalize("NFKC").replace(/\s+/g, "").toLowerCase();
  }

  /**
   * 事業名に言及した質疑の件数・質疑した議員名・関連請願の件数を、検索用の索引から取り出す。
   * @param {{names?: Object<string, {n: number, m: string[], p: number}>} | undefined} index 検索用の索引
   * @param {string} name 事業名
   * @param {Map<string, string>} memberNames 議員ID → 氏名
   * @returns {{questions: number, members: string[], petitions: number}}
   */
  function related(index, name, memberNames) {
    const entry = index?.names?.[relationKey(name)];
    if (!entry) return { questions: 0, members: [], petitions: 0 };
    const members = (entry.m || []).map(id => memberNames?.get(id)).filter(Boolean);
    return { questions: entry.n || 0, members, petitions: entry.p || 0 };
  }

  /** 結果の見出し行に足す文。関連が無ければ空。 @param {{questions: number, petitions: number}} rel @returns {string} */
  function relatedMeta(rel) {
    return [rel.questions ? `質疑${rel.questions}件` : "", rel.petitions ? `関連請願${rel.petitions}件` : ""].filter(Boolean).join("・");
  }

  /** @param {object} data 評価シート全件のデータ
   * @param {{index?: object, memberNames?: Map<string, string>}} [relation] 質疑・請願の索引と議員名の表
   * @returns {object[]} 検索項目 */
  function items(data, relation) {
    const year = fiscalYearNumber(data && data.fiscalYear);
    const evaluationYear = (data && data.evaluationYear) || "";
    return ((data && data.projects) || []).map(project => {
      const evaluation = project.evaluation;
      const indicators = (project.indicators || []).map(item => item.label).filter(Boolean);
      const rel = related(relation?.index, project.name, relation?.memberNames);
      return {
        id: `jimujigyo-${project.id}`,
        category: "gyosei",
        type: "事業ごとの記録",
        // 絞り込みは数値の year で、結果の見出しは実施年度（令和○年度）で出す
        year,
        yearLabel: year ? data.fiscalYear : "",
        title: project.name || "名称未設定",
        meta: [
          project.department,
          project.section,
          evaluation ? `${evaluationYear}評価 ${evaluation.code} ${evaluation.label}` : "",
          Number.isFinite(project.rate) ? `執行率 ${project.rate.toFixed(1)}%` : "",
          relatedMeta(rel)
        ].filter(Boolean).join("／"),
        body: [project.purpose, project.overview, indicators.length ? `成果指標：${indicators.join("、")}` : ""]
          .filter(Boolean).join("\n"),
        primary: [project.name, project.jigyo, project.department, project.section, project.unit,
          project.account && project.account.moku, ...rel.members].filter(Boolean),
        tags: [evaluation ? `最終評価${evaluation.code}` : "", project.department].filter(Boolean),
        links: [
          { type: "internal", label: "事業ごとの記録で見る", url: `jigyo.html?id=${encodeURIComponent(project.id)}` },
          project.source && project.source.url
            ? { type: "official", label: project.source.label || "評価シート", url: project.source.url } : null
        ].filter(Boolean)
      };
    });
  }

  window.SHINAGAWA_JIMUJIGYO_SEARCH = { items, fiscalYearNumber, related, relatedMeta };
})();
