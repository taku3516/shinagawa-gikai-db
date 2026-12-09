(() => {
  "use strict";

  // 付託先の委員会名。常任委員会・議会運営委員会と、「〇〇特別委員会」を取り出す。
  // 「所管の常任委員会と総務委員会」のように複数の言い方が混じる記録は、名前の分かる委員会だけ拾う。
  const COMMITTEE = /(?:総務|区民|厚生|建設|文教|議会運営|[^\s、とはをの]{1,8}特別)委員会/g;

  /**
   * 議案の審議経過から、付託先の委員会名を取り出す（横断検索で委員会名から議案を引くため）。
   * 「委員会付託」の段階の記録だけを見る。委員会に付託せず直ちに採決した議案は空になる。
   * @param {{timeline?: Array<{stage?: string, label?: string}>} | undefined} detail 議案の詳細（billDetails の1件）
   * @returns {string[]} 委員会名（重複なし、記録の順）
   */
  function committees(detail) {
    const names = [];
    try {
      for (const step of detail?.timeline || []) {
        if (step?.stage !== "委員会付託") continue;
        for (const name of String(step.label ?? "").match(COMMITTEE) || []) {
          if (!names.includes(name)) names.push(name);
        }
      }
    } catch (error) {
      // 検索の索引づくりを止めないよう、付託先が読めない議案だけ空にする
      console.error("付託先の読み取りに失敗しました", error);
      return [];
    }
    return names;
  }

  window.SHINAGAWA_BILL_SEARCH = { committees };
})();
