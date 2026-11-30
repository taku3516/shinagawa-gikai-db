(() => {
  "use strict";
  const { readings } = window.SHINAGAWA_CIVIC_CONTENT;
  const { normalize } = window.SHINAGAWA_CIVIC;
  const missing = "未収録";

  /** @param {unknown} value @returns {string} */
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  /** @param {string} label @param {string} url @returns {string} */
  function link(label, url) {
    const valid = /^(?:https:\/\/[^\s]+|[a-z][a-z0-9-]*\.html(?:[?#][^\s]*)?|#(?:[\w-]+)|exports\/[\w.-]+)$/i;
    return typeof url === "string" && valid.test(url) ? `<a href="${esc(url)}">${esc(label)}</a>` : esc(label);
  }

  /** @param {object[]} [links] @returns {string} */
  function sources(links = []) {
    return list(links.map(item => `${link(item.label, item.url)}${item.locator ? "（" + esc(item.locator) + "）" : ""}`), "関連資料未登録");
  }

  // これより長い箇条書きは、先頭だけ見せて残りを畳む（カードが縦に伸び続けないように）
  const LIST_VISIBLE = 20;

  /** @param {string[]} items @param {string} [empty] @returns {string} */
  function list(items, empty = missing) {
    if (!items.length) return `<p class="civic-note">${esc(empty)}</p>`;
    const toList = part => "<ul>" + part.map(item => "<li>" + item + "</li>").join("") + "</ul>";
    if (items.length <= LIST_VISIBLE) return toList(items);
    const rest = items.slice(LIST_VISIBLE);
    return toList(items.slice(0, LIST_VISIBLE))
      + `<details class="site-more"><summary>もっと見る（残り${rest.length}件）</summary>${toList(rest)}</details>`;
  }

  /**
   * 絞り込みの要約。空の値（「すべて」）は省き、選んだ条件だけを「名前: 値」で並べる。
   * @param {Array<{label: string, value: string, text: string}>} fields
   * @returns {string}
   */
  function filterSummary(fields) {
    const chosen = fields.filter(field => String(field.value ?? "").trim() !== "");
    return chosen.length ? chosen.map(field => `${field.label}: ${field.text}`).join("／") : "条件なし";
  }

  /** @param {HTMLFormElement} form @returns {Array<{label: string, value: string, text: string}>} フォームの今の条件 */
  function readFilters(form) {
    return [...form.querySelectorAll("label")].map(label => {
      const control = label.querySelector("select, input");
      if (!control) return null;
      const name = [...label.childNodes].filter(node => node.nodeType === 3).map(node => node.textContent).join("").trim();
      const text = control.tagName === "SELECT" ? control.selectedOptions[0]?.textContent || "" : control.value;
      return { label: name, value: control.value, text };
    }).filter(Boolean);
  }

  // 入力欄がこれ以上ある絞り込みは、スマートフォンでは畳む（本文が最初の画面に入るように）
  const COLLAPSE_FIELDS = 4;
  const narrow = typeof window.matchMedia === "function" ? window.matchMedia("(max-width: 640px)") : null;
  /** @type {WeakMap<HTMLFormElement, () => void>} 畳んだフォームと、その要約を作り直す関数 */
  const summaryUpdaters = new WeakMap();

  /**
   * 絞り込みフォームを <details> で包む。スマートフォンでは閉じた状態で始め、
   * 見出しに選択中の条件を要約する。パソコンでは開いたまま、見出しも出さない（CSS）。
   * フォーム要素は作り直さずに移すだけなので、各ページの change・submit の処理はそのまま動く。
   *
   * 描画のたびに呼ばれる（civic-page.js の MutationObserver）。議案一覧のように、年データを
   * 読み込んでから選択肢と初期値を入れるページでは change が起きないので、
   * すでに畳んだフォームも、呼ばれるたびに要約を作り直して表示結果と合わせる。
   * @param {ParentNode} root @returns {void}
   */
  function collapseFilters(root) {
    for (const form of root.querySelectorAll("form.civic-controls")) {
      if (form.closest(".filter-panel")) {
        summaryUpdaters.get(form)?.();
        continue;
      }
      if (form.querySelectorAll("select, input").length < COLLAPSE_FIELDS) continue;
      const panel = document.createElement("details");
      panel.className = "filter-panel";
      panel.open = !narrow?.matches;
      const summary = document.createElement("summary");
      const update = () => {
        const text = `絞り込み（${filterSummary(readFilters(form))}）`;
        // 同じ文を書き直しても DOM の変化になり、監視が自分を呼び続けるので、変わったときだけ書く
        if (summary.textContent !== text) summary.textContent = text;
      };
      summaryUpdaters.set(form, update);
      form.before(panel);
      panel.append(summary, form);
      update();
      form.addEventListener("change", update);
      form.addEventListener("input", update);
      // 画面幅が変わったら（端末の回転など）、パソコン幅では必ず開く
      narrow?.addEventListener?.("change", event => { if (!event.matches) panel.open = true; });
    }
  }

  /** @param {Array<[string,string]>} entries @returns {string} */
  function terms(entries) {
    return '<dl class="civic-data">' + entries.map(([key, value]) => `<dt>${esc(key)}</dt><dd>${value || missing}</dd>`).join("") + "</dl>";
  }

  /** @param {string} name @param {string} label @param {Array<string|[string,string]>} values @param {string} [current] @returns {string} */
  function select(name, label, values, current = "") {
    const options = values.map(item => {
      const [value, text] = Array.isArray(item) ? item : [item, item];
      return `<option value="${esc(value)}"${value === current ? " selected" : ""}>${esc(text)}</option>`;
    });
    return `<label>${esc(label)} <select name="${esc(name)}">${options.join("")}</select></label>`;
  }

  /** @param {string} name @param {string} label @param {string} [value] @returns {string} */
  function input(name, label, value = "") {
    return `<label>${esc(label)} <input type="search" name="${esc(name)}" value="${esc(value)}"></label>`;
  }

  /** @param {HTMLFormElement} form @returns {URLSearchParams} */
  function filters(form) {
    return new URLSearchParams(new FormData(form));
  }

  /** @param {unknown[]} values @param {string} query @returns {boolean} */
  function matches(values, query) {
    const target = normalize(values.flat(Infinity).join(" "));
    return String(query ?? "").trim().split(/\s+/).every(word => target.includes(normalize(word)));
  }

  const dictionary = new Map(readings);
  const pattern = new RegExp("(" + [...dictionary.keys()].sort((a, b) => b.length - a.length).join("|") + ")", "g");

  /** @param {string} text @returns {string} */
  function annotate(text) {
    return String(text ?? "").split(pattern).map(part => dictionary.has(part)
      ? `<ruby>${esc(part)}<rt>${esc(dictionary.get(part))}</rt></ruby>`
      : esc(part)).join("");
  }

  /** @param {object} [record] @returns {string} */
  function review(record = {}) {
    return `<details><summary>出典と確認状況</summary>${terms([
      ["AIによる要約", esc(record.ai === true ? "あり" : record.ai === false ? "なし" : "記録なし")],
      ["人による確認", esc(record.checkedAt ? "確認済み（" + record.checkedAt + "）" : "確認記録なし")],
      ["訂正履歴", esc(record.corrections?.join("／") || "登録なし")]
    ])}</details>`;
  }

  /** @param {HTMLElement} element @param {unknown} error @returns {void} */
  function showError(element, error) {
    console.error(error);
    element.innerHTML = `<p role="alert">${esc(error.message || error)} 再読み込みしてお試しください。</p>`;
  }

  window.SHINAGAWA_CIVIC_UI = { esc, link, sources, list, terms, select, input, filters, matches, annotate, review, showError, missing, filterSummary, collapseFilters };
})();
