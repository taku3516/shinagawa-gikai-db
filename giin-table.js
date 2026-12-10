/* 議員名簿（giin.html）の表形式表示の計算部分。
   列の決め方・並べ替え・見出しクリックの巡回・表示方式の既定をここに集める。DOM には触れない。
   テストは scripts/member-table.test.mjs。 */
(function () {
  "use strict";

  /** 見出しクリックの最初の向き。当選回数だけは「多い順」から始める */
  const DEFAULT_DIR = { kana: "asc", party: "asc", elections: "desc" };

  /** 並べ替えに使える見出し */
  const SORT_KEYS = Object.keys(DEFAULT_DIR);

  /** 日本語の五十音順で比べる */
  const collator = new Intl.Collator("ja");

  /** 「4回」「４回」→ 4。数が読めなければ null。 @param {unknown} text @returns {number|null} */
  function parseElections(text) {
    const match = String(text ?? "").normalize("NFKC").match(/\d+/);
    return match ? Number(match[0]) : null;
  }

  /** 並べ替え用のふりがな。姓名の間の空白は無視し、無ければ名前を使う。 @param {object} member @returns {string} */
  function kanaKey(member) {
    return String(member.kana || member.name || "").replace(/[\s　]/g, "");
  }

  /** 会派名から役職（全角かっこ以降）を除く。 @param {object} member @returns {string} */
  function partyKey(member) {
    return String(member.party || "").replace(/（.*$/, "");
  }

  /**
   * 並べ替えた新しい配列を返す（元の配列は変えない）。
   * キーが空・不明なら掲載順のまま。空欄は昇順でも降順でも最後に置き、同じ値はふりがな順にする。
   * @param {object[]} members @param {string} key kana|party|elections @param {string} dir asc|desc
   * @returns {object[]}
   */
  function sortMembers(members, key, dir) {
    const list = Array.from(members || []);
    if (!SORT_KEYS.includes(key)) return list;
    const sign = dir === "desc" ? -1 : 1;
    const value = key === "kana" ? kanaKey
      : key === "party" ? partyKey
      : member => parseElections(member.elections);
    const isEmpty = v => v === null || v === "";
    const compareValues = key === "elections"
      ? (a, b) => a - b
      : (a, b) => collator.compare(a, b);
    return list
      .map((member, index) => ({ member, index, v: value(member) }))
      .sort((a, b) => {
        const emptyA = isEmpty(a.v);
        const emptyB = isEmpty(b.v);
        if (emptyA !== emptyB) return emptyA ? 1 : -1;
        if (!emptyA) {
          const diff = compareValues(a.v, b.v);
          if (diff !== 0) return diff * sign;
        }
        return collator.compare(kanaKey(a.member), kanaKey(b.member)) || a.index - b.index;
      })
      .map(entry => entry.member);
  }

  /**
   * 見出しを押したあとの並べ替えの状態。既定の向き → 逆向き → 掲載順 と巡る。
   * 並べ替えられない見出しでは状態を変えない。
   * @param {{key: string, dir: string}} current @param {string} key @returns {{key: string, dir: string}}
   */
  function nextSort(current, key) {
    if (!SORT_KEYS.includes(key)) return current;
    const first = DEFAULT_DIR[key];
    if (current.key !== key) return { key, dir: first };
    if (current.dir === first) return { key, dir: first === "asc" ? "desc" : "asc" };
    return { key: "", dir: "" };
  }

  /**
   * 名簿ごとの表の列。委員会を持つのは現職区議だけで、ほかは在職期間・区分を出す。
   * minor の列は、狭い画面では隠す。
   * @param {string} rosterId @returns {{id: string, label: string, sortKey: string, minor: boolean}[]}
   */
  function columnsFor(rosterId) {
    const head = [
      { id: "name", label: "氏名", sortKey: "kana", minor: false },
      { id: "party", label: "会派・政党", sortKey: "party", minor: false },
      { id: "elections", label: "当選", sortKey: "elections", minor: false }
    ];
    const middle = rosterId === "current-ward"
      ? [
          { id: "standing", label: "常任委員会", sortKey: "", minor: false },
          { id: "special", label: "特別委員会", sortKey: "", minor: true }
        ]
      : [{ id: "period", label: "在職期間・区分", sortKey: "", minor: false }];
    return head.concat(middle, [{ id: "activity", label: "活動", sortKey: "", minor: false }]);
  }

  /** 表の1行ぶんの文字。項目が無ければ空文字。 @param {object} member @returns {object} */
  function rowValues(member) {
    return {
      name: String(member.name || ""),
      kana: String(member.kana || ""),
      party: String(member.party || ""),
      elections: String(member.elections || ""),
      standing: String(member.standingCommittee || ""),
      special: String(member.specialCommittee || ""),
      period: String(member.term || member.serviceHistory || member.statusLabel || "")
    };
  }

  /** 保存済みの表示方式から実際の方式を決める。既定は表。 @param {unknown} stored @returns {"table"|"list"} */
  function resolveLayout(stored) {
    return stored === "list" ? "list" : "table";
  }

  /** CSVの列。表の見出しに合わせる。ふりがなは、並べ替えの根拠なので別の列で持つ。
   * 活動（リンク）は、CSVでは意味を持たないので含めない。 @param {string} rosterId @returns {string[]} */
  function csvKeys(rosterId) {
    return ["氏名", "ふりがな", "会派・政党", "当選"].concat(
      rosterId === "current-ward" ? ["常任委員会", "特別委員会"] : ["在職期間・区分"]
    );
  }

  /** 名簿の人物を、CSVに書き出す行にする。収録されていない項目は、空にせず「未収録」と書く
   * （空欄だと、確認できなかったのか、該当が無いのか分からないため）。渡された順のまま出す。
   * @param {object[]} members @param {string} rosterId @returns {Record<string, string>[]} */
  function csvRows(members, rosterId) {
    const keys = csvKeys(rosterId);
    return members.map((member) => {
      const v = rowValues(member);
      const values = [v.name, v.kana, v.party, v.elections].concat(
        rosterId === "current-ward" ? [v.standing, v.special] : [v.period]
      );
      return Object.fromEntries(keys.map((key, index) => [key, values[index] || "未収録"]));
    });
  }

  window.SHINAGAWA_MEMBER_TABLE = {
    parseElections, sortMembers, nextSort, columnsFor, rowValues, resolveLayout, csvKeys, csvRows
  };
})();
