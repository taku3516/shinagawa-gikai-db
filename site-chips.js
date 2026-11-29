/* 選択肢が少ない <select> を、年度の切り替えと同じピルの形（.chips）で見せる。
   <select> は消さずに隠して残し、ピルを押すと値を書き込んで input・change を起こす。
   そのため各ページの select.value・FormData・change の監視はそのまま動く。
   選択肢が後から増えて MAX を超えたら、ピルを外してドロップダウンに戻す。 */
(() => {
  "use strict";

  // これより多い一覧（年・議員・タグ・町丁目など）は、横に長くなるのでドロップダウンのまま
  const MAX = 7;
  /** @type {WeakMap<HTMLSelectElement, HTMLElement>} ピルにした <select> と、そのピルの並び */
  const groups = new WeakMap();
  const observed = new WeakSet();

  /** @param {HTMLSelectElement} select @returns {boolean} ピルにしてよいか */
  function eligible(select) {
    return !select.multiple && !(select.size > 1) && !select.hasAttribute("data-no-chips")
      && select.options.length >= 2 && select.options.length <= MAX;
  }

  /** @param {HTMLSelectElement} select @returns {string} ピルの並びの名前（ラベルから選択肢の文字を除いたもの） */
  function labelText(select) {
    const label = select.labels?.[0];
    if (label) {
      const copy = label.cloneNode(true);
      copy.querySelectorAll("select, .chips").forEach(node => node.remove());
      const text = copy.textContent.replace(/\s+/g, " ").trim();
      if (text) return text;
    }
    return select.getAttribute("aria-label") || select.title || select.name || "";
  }

  /** @param {HTMLSelectElement} select @returns {void} ピルの押下状態を <select> の値に合わせる */
  function sync(select) {
    const group = groups.get(select);
    if (!group) return;
    const value = select.value;
    group.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.value === value));
      button.disabled = select.disabled || button.dataset.disabled === "true";
    });
  }

  /** @param {HTMLSelectElement} select @returns {void} ピルを作り直す（選択肢が変わったときも呼ぶ） */
  function build(select) {
    groups.get(select)?.remove();
    groups.delete(select);
    if (!eligible(select)) {
      select.classList.remove("chips-source");
      return;
    }
    const group = document.createElement("span");
    group.className = "chips chips--select";
    group.setAttribute("role", "group");
    const name = labelText(select);
    if (name) group.setAttribute("aria-label", name);
    for (const option of select.options) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = option.value;
      button.dataset.disabled = String(option.disabled);
      button.textContent = option.text;
      group.append(button);
    }
    group.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.disabled) return;
      if (select.value !== button.dataset.value) {
        select.value = button.dataset.value;
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
      sync(select);
    });
    select.after(group);
    select.classList.add("chips-source");
    groups.set(select, group);
    sync(select);
  }

  /** @param {HTMLSelectElement} select @returns {void} 一度だけ、値と選択肢の変化を見張る */
  function watch(select) {
    if (observed.has(select)) return;
    observed.add(select);
    select.addEventListener("change", () => sync(select));
    select.addEventListener("input", () => sync(select));
    // ページ側が選択肢を作り直したら、ピルも作り直す
    new MutationObserver(() => build(select)).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["disabled", "label", "value", "multiple", "size", "data-no-chips"] });
    // ページ側が select.value = … と書いたときは change が起きないので、書き込みを横で拾う
    for (const key of ["value", "selectedIndex"]) {
      const original = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, key);
      Object.defineProperty(select, key, {
        configurable: true,
        get() { return original.get.call(this); },
        set(next) { original.set.call(this, next); sync(this); }
      });
    }
    select.form?.addEventListener("reset", () => setTimeout(() => sync(select)));
  }

  /** @returns {void} ページ内の <select> をすべて確かめる */
  function scan() {
    for (const select of document.querySelectorAll("select")) {
      if (!observed.has(select)) {
        watch(select);
        build(select);
      }
    }
  }

  function start() {
    scan();
    // 多くの一覧は読み込み後に描画されるので、<select> が増えたらまとめて確かめる
    let pending = false;
    new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; scan(); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  window.SHINAGAWA_CHIPS = { eligible, MAX, scan };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
