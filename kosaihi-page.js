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
    // とても狭い画面ではCSSで行の並べ方を変えるので、表の役割を明示しておく
    return `<table class="kosaihi-table breakdown-table" role="table" aria-label="${esc(period.label)}の区分別内訳">
      <thead role="rowgroup"><tr role="row">${["区分", "件数", "金額", "内容"].map(name => `<th scope="col" role="columnheader">${name}</th>`).join("")}</tr></thead>
      <tbody role="rowgroup">${rows.map(row => `<tr role="row">
        <th scope="row" role="rowheader">${esc(row.category)}</th>
        <td class="num" role="cell">${esc(row.count)}件</td>
        <td class="num" role="cell">${esc(yen(row.amount))}</td>
        <td role="cell"${(row.notes || []).length ? `><ul class="notes">${row.notes.map(note => `<li>${esc(note)}</li>`).join("")}</ul>` : ` class="no-notes">—`}</td>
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

  /** "2026-01-23" を「2026年1月23日」にする @param {string} iso @returns {string} */
  function jaDate(iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    return match ? `${match[1]}年${Number(match[2])}月${Number(match[3])}日` : "";
  }

  /** @returns {string} */
  function renderPeriod(period) {
    return `<article class="period" id="kosaihi-${esc(period.id)}">
      <div class="period-head">
        <h3>${esc(period.label)}</h3>
        <p class="period-total">${esc(period.count)}件／${esc(yen(period.amount))}</p>
        ${period.document ? externalLink(period.document) : ""}
      </div>
      ${period.discrepancy ? `<p class="period-note">${esc(period.discrepancy.note)}${Number.isFinite(period.discrepancy.breakdownAmount) ? `（区分の和は${esc(yen(period.discrepancy.breakdownAmount))}、合計行は${esc(yen(period.amount))}。件数・金額の合計は合計行のまま載せています）` : ""}</p>` : ""}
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
        ${year.sourceUrl ? `<a href="${esc(year.sourceUrl)}" target="_blank" rel="noopener">${year.archive ? "公式の年度ページ（保存版）" : "公式の年度ページ"} ↗</a>` : ""}
      </div>
      ${year.archive ? `<p class="period-note">この年度のページは公式サイトから削除されたため、${esc(jaDate(year.archive.capturedAt))}に${year.archive.service === "warp" ? "国立国会図書館のインターネット資料収集保存事業（WARP）" : "Web Archive"}が保存したものから載せています。</p>` : ""}
      ${year.periods.map(renderPeriod).join("")}
    </section>`;
  }

  /** 年度別の一覧。データが未登録なら準備中の案内を返す @returns {string} */
  function renderYears(dataset) {
    if (!dataset.fiscalYears.length) {
      return `<div class="empty">支出状況のデータは準備中です。<br />
        最新の内容は${externalLink({ label: dataset.officialLabel, url: dataset.officialUrl }, "")}でご確認ください。</div>`;
    }
    const gaps = missingYears(dataset.fiscalYears);
    const gapNote = gaps.length
      ? `<p class="period-note">${esc(gaps.join("・"))}は収録していません（公式サイトにも、Web Archive や国立国会図書館（WARP）の保存版にも、年度全体を確かめられるページが見つかっていません）。</p>` : "";
    return gapNote + dataset.fiscalYears.map(renderYear).join("");
  }

  /**
   * 収録している最初と最後の年度の間で、抜けている年度名を古い順に返す。
   * 年度IDは r04（令和4年度）・h29（平成29年度）の形。
   * @param {Array<{id: string}>} years @returns {string[]}
   */
  function missingYears(years) {
    const toYear = id => ({ r: 2018, h: 1988 })[id[0]] + Number(id.slice(1));
    const present = new Set(years.map(year => toYear(year.id)).filter(Number.isFinite));
    if (!present.size) return [];
    const label = year => year >= 2019 ? `令和${year === 2019 ? "元" : year - 2018}年度` : `平成${year - 1988}年度`;
    const result = [];
    for (let year = Math.min(...present); year <= Math.max(...present); year += 1) {
      if (!present.has(year)) result.push(label(year));
    }
    return result;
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

  /**
   * 別表に無い区分名で載っている期間を「令和5年度」「令和7年度 1月〜3月」の形で返す。
   * 年度の全期間がそうなら年度名だけにする。
   * @returns {string[]}
   */
  function periodsOutsideTable(dataset) {
    const known = new Set((dataset.standards?.table || []).map(row => row.category));
    if (!known.size) return [];
    return (dataset.fiscalYears || []).slice().reverse().flatMap(year => {
      const outside = year.periods.filter(period => (period.breakdown || []).some(row => !known.has(row.category)));
      if (!outside.length) return [];
      return outside.length === year.periods.length && year.complete
        ? [year.label] : outside.map(period => `${year.label} ${period.label}`);
    });
  }

  /** 支出基準（議長交際費）。別表を先に出し、条文は折りたたむ。条文の無いデータでは空文字 @returns {string} */
  function renderStandards(dataset) {
    const standards = dataset.standards;
    if (!standards || !Array.isArray(standards.articles) || !standards.articles.length) return "";
    const outside = periodsOutsideTable(dataset);
    const articles = standards.articles.map(article => `<div class="article">
      <p class="article-heading">第${esc(article.number)}条（${esc(article.heading)}）</p>
      <p>${esc(article.text)}</p>
      ${(article.items || []).length ? `<ol class="article-items">${article.items.map(item => `<li>${esc(item)}</li>`).join("")}</ol>` : ""}
    </div>`).join("");
    return `<h2 id="standards-title">${esc(standards.title)}</h2>
      <p class="standards-meta">${esc(standards.decidedLabel)}（${esc(standards.appliedLabel)}）</p>
      <table class="kosaihi-table standards-table" aria-label="別表（支出項目と支出内容）">
        <caption>別表（支出項目と支出内容）</caption>
        <thead><tr><th scope="col">支出項目</th><th scope="col">支出内容</th></tr></thead>
        <tbody>${standards.table.map(row => `<tr><th scope="row">${esc(row.category)}</th><td>${esc(row.content)}</td></tr>`).join("")}</tbody>
      </table>
      ${outside.length ? `<p class="standards-note">公式の支出状況の表のうち、${esc(outside.join("、"))}は、別表と違う区分名（儀礼(お祝い)・儀礼(香典等)・接遇経費など）で掲載されています。このページでは公式の表記のまま載せています。</p>` : ""}
      <details class="standards-articles"><summary>条文（全${standards.articles.length}条）を読む</summary>${articles}</details>
      <p class="standards-source">出典：${externalLink({ label: standards.label, url: standards.url }, "")}</p>`;
  }

  /**
   * 月ごとの明細がある場合、最新の完結した年度で1月の件数・金額と、
   * 件名に「新年」「賀詞」「新春」を含む明細の数を文章にする。1月が無ければ空文字。
   * @returns {string}
   */
  function januaryNote(dataset) {
    const year = (dataset.fiscalYears || []).find(entry => entry.complete);
    const january = year?.periods.find(period => period.id.endsWith("-01"));
    if (!january || !Array.isArray(january.items) || !january.count) return "";
    const total = summarizeYear(year);
    const greetings = january.items.filter(item => /新年|賀詞|新春/.test(item.title)).length;
    return `${year.label}は${total.count}件中${january.count}件（${yen(january.amount)}）が1月でした。`
      + `1月の明細は${january.count}件中${greetings}件が、件名に「新年」「賀詞」「新春」を含む会合です。`;
  }

  /** このページの見方（区長交際費）。説明の無いデータでは空文字 @returns {string} */
  function renderGuide(dataset) {
    const guide = Array.isArray(dataset.guide) ? dataset.guide : [];
    if (!guide.length) return "";
    const january = januaryNote(dataset);
    const entries = guide.map(entry => `<div>
      <dt>${esc(entry.heading)}</dt>
      <dd>${esc(entry.text)}${entry.link ? ` <a href="${esc(entry.link.url)}">${esc(entry.link.label)}</a>` : ""}</dd>
    </div>`).join("");
    return `<h2 id="guide-title">このページの見方</h2>
      <dl class="guide-list">${entries}${january ? `<div><dt>1月に多い</dt><dd>${esc(january)}</dd></div>` : ""}</dl>`;
  }

  window.SHINAGAWA_KOSAIHI_VIEW = { summarizeYear, renderYears, renderRules, renderStandards, renderGuide };

  // ここから先はブラウザでのみ動く
  if (typeof document === "undefined") return;
  const root = document.querySelector("[data-kosaihi]");
  const dataset = window.SHINAGAWA_KOSAIHI?.[root?.dataset.kosaihi];
  if (!root || !dataset) return;
  document.getElementById("rules-root").innerHTML = renderRules(dataset);
  const standardsRoot = document.getElementById("standards-root");
  if (standardsRoot) standardsRoot.innerHTML = renderStandards(dataset);
  const guideRoot = document.getElementById("guide-root");
  if (guideRoot) guideRoot.innerHTML = renderGuide(dataset);
  document.getElementById("years-root").innerHTML = renderYears(dataset);
})();
