/* 賛否ページ（sanpi.html）の「分析」タブ。
   集計は civic.voteAnalysis（civic-data.js、scripts/vote-analysis.test.mjs で確認）。ここは表示と、タブの切り替えだけ。
   議員を序列化しない：並びは会派（現在の在籍）→五十音順で固定し、数値での並べ替えや順位の列は持たない。 */
(() => {
  "use strict";
  const panel = document.querySelector("[data-vote-analysis]");
  const tabs = document.querySelectorAll("[data-vote-tab]");
  if (!panel || !tabs.length) return;
  const civic = window.SHINAGAWA_CIVIC;
  const data = window.SHINAGAWA_CIVIC_SOURCES;
  const { esc, link, showError } = window.SHINAGAWA_CIVIC_UI;
  let loaded = false;

  /** @param {number|null} rate @returns {string} 割合（小数1桁）。分母が0なら「対象なし」 */
  function percent(rate) {
    return rate === null ? "対象なし" : (rate * 100).toFixed(1) + "%";
  }

  /** 集計方法の注記。ページ上に常に表示する */
  function methodHtml() {
    return `<section class="va-method" aria-labelledby="va-method-title">
      <h2 id="va-method-title">集計方法</h2>
      <p class="va-lead">公式の「議決議案と各議員の賛否の状況」を、記号どおりに数えた事実の集計です。議員や会派の良し悪しを示すものではなく、順位も付けていません。</p>
      <ul>
        <li><strong>数える単位</strong>：表の1行（議案の採決1回）。修正案と原案のように2回採決した議案は2回と数えます。</li>
        <li><strong>表決参加率</strong>：〇と×の数 ÷（〇＋×＋欠席＋退席）。除斥（法律上その議案の表決に加われない）・議長・表決不参加の行は、分母に入れません。欠席や退席は、個人の事情によるもので、理由は表に載っていません。</li>
        <li><strong>会派方針との一致</strong>：その会期・その議案で、同じ会派の〇と×の多数を「会派の方針」とし、方針どおりに投票した割合です。同数のとき、会派で表決した人が1人以下のとき、無所属の列（会派ではないため）は方針なしとして、割合に入れません。会派は、その会期の公式表での所属で判定し、会派の改称や所属の変更は追いません。</li>
        <li><strong>全会一致率</strong>：×が1票もない議案の割合です。欠席した人は問いません。議案が少ない臨時会は、割合が極端になるため、件数を添えています。</li>
        <li>議員は、その会期の公式表に名前がある議員だけを数えます。任期の途中で入れ替わった場合は、表に載っている会期だけが対象です。1会期の途中の入れ替わりは、表の列が1つのため、区別できません。</li>
      </ul>
    </section>`;
  }

  /** 全会一致率の会期別推移。棒の長さと、件数・割合の文字を並べる */
  function trendHtml(sessions) {
    const items = sessions.map(item => {
      const label = `${item.unanimous}/${item.rows}件（${percent(item.rate)}）`;
      return `<li><span class="va-name">${esc(item.name)}</span>
        <span class="va-bar" role="img" aria-label="全会一致 ${esc(label)}"><i style="width:${(item.rate * 100).toFixed(1)}%"></i></span>
        <span class="va-num">${esc(label)}</span></li>`;
    }).join("");
    return `<section aria-labelledby="va-trend-title"><h2 id="va-trend-title">全会一致率の会期別推移</h2>
      <p class="civic-note">×が1票もない議案の割合です。収録している${sessions.length}会期を、公式表の収録順（古い会期から）に並べています。</p>
      <ol class="va-trend">${items}</ol></section>`;
  }

  /** 議員1人分の事実（順位なし） */
  function memberHtml(item, name) {
    const policy = item.policy;
    const decided = policy.agree + policy.differ;
    return `<article class="va-member">
      <p class="va-member__name">${link(name, "giin-katsudo.html?" + new URLSearchParams({ id: item.memberId }))}</p>
      <dl>
        <dt>表決参加率</dt><dd>${esc(percent(item.attendance))}<small>（${item.voted}/${item.eligible}回）</small></dd>
        <dt>欠席・退席</dt><dd>欠席${item.counts["欠"]}回・退席${item.counts["－"]}回</dd>
        <dt>会派方針との一致</dt><dd>${esc(percent(item.policyRate))}<small>${decided ? `（${policy.agree}/${decided}票）` : ""}</small></dd>
        <dt>会派方針と違う票</dt><dd>${decided ? policy.differ + "票" : "対象なし"}</dd>
        <dt>収録会期</dt><dd>${item.sessions.length}会期</dd>
      </dl></article>`;
  }

  /** 議員別。現在の在籍（最新の会期の名簿）を会派ごとに、そのあとに元職を、五十音順で固定して並べる */
  function membersHtml(analysis, names) {
    const sessionIds = analysis.sessions.map(item => item.id);
    const latest = sessionIds.at(-1);
    const byName = (a, b) => (names.get(a.memberId) || a.memberId).localeCompare(names.get(b.memberId) || b.memberId, "ja");
    const current = analysis.members.filter(item => item.lastSession === latest);
    const former = analysis.members.filter(item => item.lastSession !== latest).sort(byName);
    const groupLabel = group => group === "無所属" ? "無所属議員（会派の方針は集計しません）"
      : (data.voteSessions[latest].groupNames[group] || group);
    // 会派の並びは最新の名簿の列順
    const groups = [...new Set(data.voteSessions[latest].roster.map(entry => entry.group))];
    const sections = groups.map(group => {
      const rows = current.filter(item => item.lastGroup === group).sort(byName);
      return rows.length ? `<section><h3>${esc(groupLabel(group))}</h3><div class="va-members">${rows.map(item => memberHtml(item, names.get(item.memberId) || "氏名未収録")).join("")}</div></section>` : "";
    }).join("");
    const formerHtml = former.length
      ? `<section><h3>元職（最新の会期の名簿にいない議員）</h3><div class="va-members">${former.map(item => memberHtml(item, names.get(item.memberId) || "氏名未収録")).join("")}</div></section>` : "";
    return `<section aria-labelledby="va-members-title"><h2 id="va-members-title">議員ごとの表決参加と会派方針との一致</h2>
      <p class="civic-note">${esc(data.voteSessions[latest].name)}の名簿にいる議員を会派ごとに、そのあとに元職を、五十音順に並べています。数値の高低では並べ替えません。</p>
      ${sections}${formerHtml}</section>`;
  }

  async function render() {
    if (loaded) return;
    loaded = true;
    panel.innerHTML = '<p class="site-loading" role="status">集計しています。</p>';
    try {
      await Promise.all([civic.loadScript("data/votes.js"), civic.loadScript("data/people.js")]);
      const analysis = civic.voteAnalysis(data.votes, data.voteSessions);
      const names = new Map(window.SHINAGAWA_DB.peopleData.people.map(person => [person.id, person.name]));
      panel.innerHTML = methodHtml() + trendHtml(analysis.sessions) + membersHtml(analysis, names);
    } catch (error) {
      loaded = false;
      showError(panel, error);
    }
  }

  /** @param {string} name "list" か "analysis" */
  function show(name, move) {
    tabs.forEach(tab => {
      const on = tab.dataset.voteTab === name;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
      if (on && move) tab.focus();
    });
    if (name === "analysis") render();
    // 分析タブはリンクで直接開けるよう #bunseki を付け、一覧に戻したら外す
    history.replaceState(null, "", location.pathname + location.search + (name === "analysis" ? "#bunseki" : ""));
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => show(tab.dataset.voteTab, false));
    // 矢印キーでタブを移る（タブの作法）
    tab.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const list = [...tabs];
      const next = list[(list.indexOf(tab) + (event.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
      show(next.dataset.voteTab, true);
      event.preventDefault();
    });
  });
  if (location.hash === "#bunseki") show("analysis", false);
})();
