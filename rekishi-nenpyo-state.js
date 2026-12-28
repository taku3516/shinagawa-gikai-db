// 年表の「何を絞り、どの時代を開くか」の判断。画面に触れないので Node で検査できる。
// URL の読み書きは地図と同じ約束にするため rekishi-map-links.js を使い回す（先に読み込むこと）。
(() => {
  "use strict";

  /**
   * 絞り込みが無いときに、最初から開いておく時代を選ぶ。
   * @param {string[]} eraIds 表示する時代の ID（古い順） @returns {string[]} 開く時代の ID
   */
  function defaultOpenEras(eraIds) {
    // どれも開かず、見出しと件数だけを並べる。開いておきたい時代があれば ID を返す
    // （eraIds.slice(-1) で最新の時代）。
    return [];
  }

  /** @param {string[]} shownEraIds @param {boolean} filtering @returns {Set<string>} */
  function openEraIds(shownEraIds, filtering) {
    return new Set(filtering ? shownEraIds : defaultOpenEras(shownEraIds));
  }

  /**
   * @param {string} search @param {{areas:string[],categories:string[],eras:string[],certainties:string[]}} valid
   * @returns {{q:string, area:string, category:string, era:string, certainty:string}} 知らない値は ""
   */
  function readFilters(search, valid) {
    const value = new URLSearchParams(search).get("cert");
    return {
      ...globalThis.RekishiMapLinks.readFilters(search, valid),
      certainty: valid.certainties.includes(value) ? value : ""
    };
  }

  /** @param {{q:string, area:string, category:string, era:string, certainty:string}} filters @returns {string} 空なら "" */
  function filterSearch(filters) {
    const params = new URLSearchParams(globalThis.RekishiMapLinks.filterSearch(filters));
    if (filters.certainty) params.set("cert", filters.certainty);
    const text = params.toString();
    return text ? "?" + text : "";
  }

  /** @param {Record<string, string>} filters @returns {boolean} */
  function isFiltering(filters) {
    return Object.values(filters).some(Boolean);
  }

  globalThis.RekishiNenpyo = { defaultOpenEras, openEraIds, readFilters, filterSearch, isFiltering };
})();
