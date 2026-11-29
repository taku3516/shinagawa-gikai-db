// 区長交際費・議長交際費ページの共通表示（kucho-kosaihi.html / gicho-kosaihi.html）
// どちらのデータを出すかは <main data-kosaihi="kucho|gicho"> で決める。
// 表示用の関数は scripts/kosaihi.test.mjs から呼べるよう window に置く。
(() => {
  "use strict";

  /** @param {unknown} value @returns {string} */
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
    ));
  }

  /** @param {number} value @returns {string} */
  function yen(value) {
    return `${Number(value || 0).toLocaleString("ja-JP")}円`;
  }

  /** @param {{label: string, url: string}} doc @param {string} [className] @returns {string} */
  function externalLink(doc, className = "doc-link") {
    return `<a class="${className}" href="${esc(doc.url)}" target="_blank" rel="noopener">${esc(doc.label)} ↗</a>`;
  }

  /**
   * 年度内の期間を足し上げる。年度末まで公開されていない年度は complete=false のまま返し、
   * 画面では「途中」と添える（年度合計と誤読されないように）。
   * @param {{periods: Array<{count: number, amount: number}>, complete?: boolean}} year
   * @returns {{count: number, amount: number, periodCount: number, complete: boolean}}
   */
  function summarizeYear(year) {
    const periods = Array.isArray(year?.periods) ? year.periods : [];
    return {
      count: periods.reduce((sum, period) => sum + (Number(period.count) || 0), 0),
      amount: periods.reduce((sum, period) => sum + (Number(period.amount) || 0), 0),
      periodCount: periods.length,
      complete: year?.complete === true
    };
  }

  /** 区分別の内訳表。内訳が無い期間（区長交際費の月別集計など）は空文字 @returns {string} */
  function renderBreakdown(period) {
    const rows = Array.isArray(period.breakdown) ? period.breakdown : [];
    if (!rows.length) return "";
    return `<table class="kosaihi-table" aria-label="${esc(period.label)}の区分別内訳">
      <thead><tr><th scope="col">区分</th><th scope="col">件数</th><th scope="col">金額</th><th scope="col">内容</th></tr></thead>
      <tbody>${rows.map(row => `<tr>
        <th scope="row">${esc(row.category)}</th>
        <td class="num">${esc(row.count)}件</td>
        <td class="num">${esc(yen(row.amount))}</td>
        <td>${(row.notes || []).length ? `<ul class="notes">${row.notes.map(note => `<li>${esc(note)}</li>`).join("")}</ul>` : "—"}</td>
      </tr>`).join("")}</tbody>
    </table>`;
  }

  /** 1件ずつの明細表（区長交際費の月別明細PDFを写したもの）。明細が無ければ空文字 @returns {string} */
  function renderItems(period) {
    const items = Array.isArray(period.items) ? period.items : [];
    if (!items.length) return "";
    return `<table class="kosaihi-table" aria-label="${esc(period.label)}の明細">
      <thead><tr><th scope="col">日</th><th scope="col">件名</th><th scope="col">金額</th></tr></thead>
      <tbody>${items.map(item => `<tr>
        <td class="num">${esc(item.day)}日</td>
        <td>${esc(item.title)}</td>
        <td class="num">${esc(yen(item.amount))}</td>
      </tr>`).join("")}</tbody>
    </table>`;
  }

  /** @returns {string} */
  function renderPeriod(period) {
    return `<article class="period" id="kosaihi-${esc(period.id)}">
      <div class="period-head">
        <h3>${esc(period.label)}</h3>
        <p class="period-total">${esc(period.count)}件／${esc(yen(period.amount))}</p>
        ${period.document ? externalLink(period.document) : ""}
      </div>
      ${renderBreakdown(period)}
      ${renderItems(period)}
    </article>`;
  }

  /** @returns {string} */
  function renderYear(year) {
    const total = summarizeYear(year);
    const note = total.complete ? "年度合計" : `公開済みの${total.periodCount}期間の合計（年度途中）`;
    return `<section class="year-card" id="kosaihi-year-${esc(year.id)}">
      <div class="year-heading">
        <h2>${esc(year.label)}</h2>
        <span class="count-badge">${esc(total.count)}件／${esc(yen(total.amount))}</span>
        <small>${esc(note)}</small>
        ${year.sourceUrl ? `<a href="${esc(year.sourceUrl)}" target="_blank" rel="noopener">公式の年度ページ ↗</a>` : ""}
      </div>
      ${year.periods.map(renderPeriod).join("")}
    </section>`;
  }

  /** 年度別の一覧。データが未登録なら準備中の案内を返す @returns {string} */
  function renderYears(dataset) {
    if (!dataset.fiscalYears.length) {
      return `<div class="empty">支出状況のデータは準備中です。<br />
        最新の内容は${externalLink({ label: dataset.officialLabel, url: dataset.officialUrl }, "")}でご確認ください。</div>`;
    }
    return dataset.fiscalYears.map(renderYear).join("");
  }

  /** 制度の説明と公式資料への入口 @returns {string} */
  function renderRules(dataset) {
    const links = [{ label: dataset.officialLabel, url: dataset.officialUrl }];
    if (dataset.standards) links.push(dataset.standards);
    const unit = dataset.periodUnit === "quarter" ? "3か月ごと" : "月ごと";
    return `<h2 id="rules-title">制度と公開のしかた</h2>
      <p>${esc(dataset.description)}（公式の公開単位：${unit}）</p>
      <div class="rule-links">${links.map(link => externalLink(link)).join("")}</div>`;
  }

  window.SHINAGAWA_KOSAIHI_VIEW = { summarizeYear, renderYears, renderRules };

  // ここから先はブラウザでのみ動く
  if (typeof document === "undefined") return;
  const root = document.querySelector("[data-kosaihi]");
  const dataset = window.SHINAGAWA_KOSAIHI?.[root?.dataset.kosaihi];
  if (!root || !dataset) return;
  document.getElementById("rules-root").innerHTML = renderRules(dataset);
  document.getElementById("years-root").innerHTML = renderYears(dataset);
})();
