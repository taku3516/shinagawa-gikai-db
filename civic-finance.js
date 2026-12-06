(() => {
  "use strict";
  const db = window.SHINAGAWA_DB;
  const civic = window.SHINAGAWA_CIVIC;
  const data = window.SHINAGAWA_CIVIC_SOURCES;
  const { esc, link, sources, list, terms, select, input, filters, matches, annotate, review, missing } = window.SHINAGAWA_CIVIC_UI;
  const query = new URLSearchParams(location.search);

  /** @param {number|null} value @returns {string} */
  function money(value) {
    return Number.isFinite(value) ? Math.round(value).toLocaleString("ja-JP") + "円" : missing;
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function fiscal(root) {
    if (!db.fiscalData) await civic.loadScript("data/fiscal.js");
    const { fiscalYears } = db.fiscalData;
    const { population, years } = data.budgets;
    root.innerHTML = `<h2>お金の見える化</h2><form class="civic-controls">
      ${select("year", "年度", fiscalYears.map(year => [year.id, year.label]), fiscalYears[0].id)}
      ${select("unit", "単位", [["total", "総額"], ["person", "区民1人あたり"]], "total")}</form>
      <div data-budget aria-live="polite"></div>`;
    const form = root.querySelector("form");
    const result = root.querySelector("[data-budget]");
    const render = () => {
      const settings = filters(form);
      const id = settings.get("year");
      const index = fiscalYears.findIndex(item => item.id === id);
      const year = fiscalYears[index];
      const perPerson = settings.get("unit") === "person";
      const pop = population[id];
      const priorId = fiscalYears[index + 1]?.id;
      const priorPop = population[priorId];
      const breakdown = years[id];
      const prior = years[priorId];
      const budget = breakdown?.spending.reduce((sum, [, amount]) => sum + amount, 0);
      const initial = year.initial?.detail?.match(/^一般会計 ([\d,]+)円$/)?.[1];
      const initialYen = budget ?? (initial ? Number(initial.replace(/,/g, "")) : null);
      const settlement = year.settlement;
      const general = settlement?.generalAccount;
      const displayedSettlement = general || settlement;
      const account = displayedSettlement?.accountBasis || "一般会計";
      /** @param {number|undefined} amount @param {{count: number}|undefined} residents @returns {number|null} */
      const inSelectedUnit = (amount, residents) => {
        if (!Number.isFinite(amount)) return null;
        return perPerson ? (residents ? amount / residents.count : null) : amount;
      };
      /** @param {number|null|undefined} value @returns {string} */
      const formatting = value => money(inSelectedUnit(value, pop));
      /** @param {number|undefined} amount @param {string|undefined} summary @returns {string} */
      const settledAmount = (amount, summary) =>
        Number.isFinite(amount) ? formatting(amount) : perPerson ? missing : esc(summary);
      /** @param {"income"|"spending"} type @returns {string[]} */
      const charts = type => {
        const priorAmounts = new Map(prior?.[type]);
        return breakdown[type].map(([label, amount]) => {
          const value = inSelectedUnit(amount, pop);
          const previous = inSelectedUnit(priorAmounts.get(label), priorPop);
          const change = value === null || previous === null ? null : value - previous;
          const percent = change !== null && previous > 0 ? (change / previous * 100).toFixed(1) + "%" : missing;
          return `${esc(label)} ${money(value)} <progress max="${budget}" value="${amount}" aria-label="${esc(label)}の構成比"></progress>
            ${change === null ? "" : `前年度比 ${money(change)}（${percent}）`}`;
        });
      };
      result.innerHTML = `<p>区民1人あたりの額は、金額（円）÷対象年度4月1日の住民基本台帳人口です。1円単位に丸めています。</p>
        ${pop ? `<p>${link(pop.date + "時点の人口 " + pop.count.toLocaleString("ja-JP") + "人", pop.url)}</p>` : ""}
        ${terms([
          ["一般会計当初予算", initialYen === null && !perPerson ? esc(year.initial?.amount) : formatting(initialYen)],
          [general ? "決算審査時の予算現額（一般会計）" : "決算審査時の予算現額", formatting(displayedSettlement?.budgetCurrentYen)],
          [`決算・歳入（${account}）`, settledAmount(displayedSettlement?.revenueYen, displayedSettlement?.revenue)],
          [`決算・歳出（${account}）`, settledAmount(displayedSettlement?.expenditureYen, displayedSettlement?.expenditure)],
          [`実質収支（${account}）`, settledAmount(displayedSettlement?.realBalanceYen, displayedSettlement?.realBalance)],
          ...(general ? [
            ["決算・歳入（普通会計）", settledAmount(settlement.revenueYen, settlement.revenue)],
            ["決算・歳出（普通会計）", settledAmount(settlement.expenditureYen, settlement.expenditure)],
            ["実質収支（普通会計）", settledAmount(settlement.realBalanceYen, settlement.realBalance)]
          ] : [])
        ])}
        ${breakdown ? `<div class="civic-grid"><section><h3>当初予算・歳入</h3>${list(charts("income"))}</section><section><h3>当初予算・歳出</h3>${list(charts("spending"))}</section></div>${sources(breakdown.sources)}` : "<p>この年度の款別比較は未収録です。</p>"}
        ${sources([...(year.initial?.links || []), ...(settlement?.links || []),
          settlement?.amountSource, general?.amountSource, general?.additionalSource].filter(Boolean))}
        <p>${link("事業別に資料を探す", "jigyo.html")}</p>`;
    };
    form.addEventListener("change", render);
    form.addEventListener("submit", event => event.preventDefault());
    render();
  }

  // 評価シートを収録している評価年度（新しい順）。データは data/jimujigyo-<key>.js
  const sheetYears = [["r07", "令和7年度評価"], ["r06", "令和6年度評価"], ["r05", "令和5年度評価"]];

  /** 小事業のID（例 r06-20-2）から評価年度のキーを取る。読めなければ最新年度。 @param {string|null} id @returns {string} */
  function sheetYearOf(id) {
    const key = String(id || "").split("-")[0];
    return sheetYears.some(([year]) => year === key) ? key : sheetYears[0][0];
  }

  /** 評価シートから読み取った小事業（1評価年度分）を読み込む。 @param {string} key @returns {Promise<object>} */
  async function sheetData(key) {
    const name = "SHINAGAWA_JIMUJIGYO_" + key.toUpperCase();
    if (!window[name]) await civic.loadScript(`data/jimujigyo-${key}.js`);
    return window[name];
  }

  /** 事業名の照合キー。data/jigyo-relations.js の生成側（scripts/prepare_jigyo_relations.py の normalize_text）と同じ規則。
   * @param {string} name @returns {string} */
  function relationKey(name) {
    return String(name || "").normalize("NFKC").replace(/\s+/g, "").toLowerCase();
  }

  /** 事業名に言及した質疑・請願（data/jigyo-relations.js）。読み込めなければ null を返し、欄ごと出さない。
   * @returns {Promise<Object<string, {q?: Array, p?: Array}>|null>} */
  async function relationData() {
    try {
      if (!window.SHINAGAWA_JIGYO_RELATIONS) await civic.loadScript("data/jigyo-relations.js");
      return window.SHINAGAWA_JIGYO_RELATIONS?.names || null;
    } catch (error) {
      console.warn(error);
      return null;
    }
  }

  /** この事業の事業名に言及した質疑（発言・議題名）と、件名に事業名のある請願・陳情。
   * @param {Object<string, {q?: Array, p?: Array}>|null} names @param {object} item
   * @returns {{questions: Array, petitions: Array}} */
  function relatedFor(names, item) {
    const entry = names?.[relationKey(item.name)];
    return { questions: entry?.q || [], petitions: entry?.p || [] };
  }

  /** 発言者の議員IDから氏名を引く表。名簿は、議員IDのある発言があるときだけ読む。
   * @param {Array} questions @returns {Promise<Map<string, string>>} */
  async function memberNames(questions) {
    if (!questions.some(hit => hit[5])) return new Map();
    try {
      await Promise.all(["members", "former-members"].map(name => civic.loadScript("data/" + name + ".js")));
    } catch (error) {
      console.warn(error);
      return new Map();
    }
    // 名簿の氏名には現在の役職（「大倉　たかひろ（副議長）」）が付く。質疑の当時の役職とは限らないので落とす
    return new Map([...db.membersData.members, ...db.formerMembersData.members]
      .map(member => [member.id, String(member.name).replace(/[（(][^）)]*[）)]\s*$/, "").replace(/\s+/g, " ").trim()]));
  }

  /** 会議録の発言（委員会 committee-<会議ID>-v0139、本会議 plenary-<会議ID>-v0008）へのリンク先。
   * 発言番号が無い（全文が無い）会議は、会議そのものを開く。 @param {Array} hit @returns {string} */
  function hitUrl(hit) {
    const [kind, sessionId, voice] = hit;
    return `kaigiroku.html#${kind === "p" ? "plenary" : "committee"}-${sessionId}${voice ? "-v" + String(voice).padStart(4, "0") : ""}`;
  }

  /** @param {string} iso 2025-02-01 @returns {string} 2025年2月1日 */
  function dateText(iso) {
    const [year, month, day] = String(iso).split("-").map(Number);
    return `${year}年${month}月${day}日`;
  }

  /** 関連質疑の1件。 @param {Array} hit @param {Map<string, string>} members @returns {string} */
  function hitRow(hit, members) {
    const [kind, , , dateIso, speaker, memberId, venue] = hit;
    const who = kind === "t" ? "議題名に事業名がある審査"
      : memberId && members.has(memberId)
        ? link(members.get(memberId), "giin-katsudo.html?" + new URLSearchParams({ id: memberId, year: "all" }))
        : esc(speaker);
    return `${esc(dateText(dateIso))} ${esc(venue)} ${who}（${link("会議録", hitUrl(hit))}）`;
  }

  /** 事業詳細の「この事業名に言及した質疑」「関連請願」。根拠のあるものだけを出し、無ければ欄ごと出さない。
   * @param {{questions: Array, petitions: Array}} related @param {Map<string, string>} members @returns {string} */
  function relatedHtml(related, members) {
    const { questions, petitions } = related;
    const visible = 20;
    // 新しい質疑が上に来るよう逆順にする。多い事業は先頭20件だけ開いておく
    const rows = [...questions].reverse().map(hit => hitRow(hit, members));
    const questionSection = !rows.length ? "" : `<h3>この事業名に言及した質疑（${rows.length}件）</h3>
        ${list(rows.slice(0, visible))}
        ${rows.length > visible ? `<details><summary>残り${rows.length - visible}件を表示</summary>${list(rows.slice(visible))}</details>` : ""}
        <p class="civic-note">議員の発言（本会議・委員会）に、この事業名がそのまま書かれているものを機械的に拾っています。この事業を主題にした質疑とは限らず、答弁や進行の発言は含めません。同じ評価年度に同名の事業がある場合や事業名が短い場合は、どの事業の話か決められないため結んでいません。</p>`;
    const petitionSection = !petitions.length ? "" : `<h3>関連請願・陳情（${petitions.length}件）</h3>
        ${list(petitions.map(row => link(`${row.numberLabel} ${row.title}`, "seigan.html#" + encodeURIComponent(row.id))))}
        <p class="civic-note">件名にこの事業名が書かれている請願・陳情です。</p>`;
    return questionSection + petitionSection;
  }

  /** 評価年度のキー（r07）から実施年度の表記（令和6年度）。 @param {string} key @returns {string} */
  function fiscalLabel(key) {
    return `令和${Number(key.slice(1)) - 1}年度`;
  }

  /** 同じ事業の年度ごとの推移（評価シートの生成時に、名前と会計が一意に対応した年度と、
   * 名称が変わっても目的・概要の文章がほぼ同じ年度だけ）。
   * @param {object} sheets @param {object} item @returns {string} */
  function historyTable(sheets, item) {
    if (!item.history?.length) {
      return `<p class="civic-note">ほかの年度の評価シートに、同じ事業は見つかりませんでした（新しい事業か、統合・分割などで対応が決められなかった可能性があります）。</p>`;
    }
    const current = { id: item.id, year: sheets.key, name: item.name, budgetYen: item.budgetYen, settledYen: item.settledYen, rate: item.rate, evaluation: item.evaluation?.code };
    const renamed = item.history.some(row => row.renamed);
    const rows = [current, ...item.history].sort((a, b) => b.year.localeCompare(a.year));
    return `<table class="civic-table"><caption>評価シートの小事業名と会計が一致したものを並べています。${renamed
      ? "名称が違う年度は、会計と担当課（または予算科目）が同じで、目的・概要の文章がほぼ同じことから同じ事業とみなしたものです。" : ""}</caption>
      <thead><tr><th scope="col">実施年度</th><th scope="col">予算現額</th><th scope="col">決算額</th><th scope="col">執行率</th><th scope="col">最終評価</th></tr></thead><tbody>
      ${rows.map(row => `<tr><th scope="row">${row.id === item.id ? `${esc(fiscalLabel(row.year))}（この頁）` : link(fiscalLabel(row.year), "jigyo.html?id=" + encodeURIComponent(row.id))}${row.renamed ? `<br><small>名称：${esc(row.name)}</small>` : ""}</th>
        <td>${money(row.budgetYen)}</td><td>${money(row.settledYen)}</td><td>${esc(rateText(row.rate))}</td><td>${esc(row.evaluation || missing)}</td></tr>`).join("")}
      </tbody></table>`;
  }

  /** この事業が属する年度・会計の予算議案（当初予算と補正予算）。 @param {object} sheets @param {object} item @returns {string} */
  function budgetBillsHtml(sheets, item) {
    const bills = sheets.budgetBills?.[item.kaikei] || [];
    const initial = bills.filter(bill => bill.kind === "当初予算");
    const revisions = bills.filter(bill => bill.kind === "補正予算");
    const row = bill => `${link(bill.title, "gian.html?" + new URLSearchParams({ id: bill.id }))}${bill.result ? "（" + esc(bill.result) + "）" : ""}`;
    if (!initial.length) return `<p class="civic-note">この年度・会計の予算議案は未収録です。</p>`;
    return `<p>この事業の予算は、${esc(sheets.fiscalYear)}の${esc(item.kaikei)}の予算として議会で議決されています。</p>
      ${terms([["当初予算", initial.map(row).join("<br>")]])}
      ${revisions.length ? `<details><summary>同じ年度・会計の補正予算（${revisions.length}件）</summary>
        <p class="civic-note">この事業の予算を補正したとは限りません。補正の内容は各議案の資料で確認してください。</p>${list(revisions.map(row))}</details>` : ""}
      <p class="civic-note">決算の認定は議案とは別に審査されるため、ここには載せていません。</p>`;
  }

  /** 評価対象の事業を実施した年度の予算・決算ページ（評価年度の前年度）。 @param {string} key @returns {string} */
  function fiscalPage(key) {
    return `yosan-kessan.html#fy-r${String(Number(key.slice(1)) - 1).padStart(2, "0")}`;
  }

  /**
   * この事業が根拠・目的に挙げる計画の意見募集（パブリックコメント）。照合データを読めなければ null を返し、欄ごと出さない。
   * @param {string} id 事業ごとの記録のID @returns {Promise<{item: object, field: string}[]|null>}
   */
  async function commentsFor(id) {
    const [comments, links] = await Promise.allSettled([civic.loadScript("data/public-comments.js"), civic.loadScript("data/public-comment-jigyo.js")]);
    if (comments.status === "rejected" || links.status === "rejected") {
      console.warn("意見募集との照合データを読み込めませんでした", comments.reason || links.reason);
      return null;
    }
    const items = new Map((window.SHINAGAWA_PUBLIC_COMMENTS?.items || []).map(item => [item.id, item]));
    return Object.entries(window.SHINAGAWA_PUBLIC_COMMENT_JIGYO?.items || {})
      // 記載欄は年度で違うことがあるので、この頁（id）の評価シートで書かれていた欄を使う
      .flatMap(([commentId, projects]) => projects.flatMap(entry => (entry.sheets || [{ id: entry.id, field: entry.field }])
        .filter(sheet => sheet.id === id).map(sheet => ({ item: items.get(commentId), field: sheet.field }))))
      .filter(entry => entry.item)
      .sort((a, b) => b.item.id.localeCompare(a.item.id));
  }

  /** 手でつないだ記録のうち、この小事業（評価シートの頁）を含むもの。 @param {object} sheet @returns {object|undefined} */
  function curatedFor(sheet) {
    return data.projects.find(project => (project.finance || []).some(item => item.source?.url === sheet.source.url));
  }

  /** この事業が根拠に挙げる条例の議案の数（同じ議案が複数の条例にかかっていても1件）。 @param {object} sheets @param {object} item @returns {number} */
  function ordinanceBillCount(sheets, item) {
    return new Set((item.ordinances || []).flatMap(name => (sheets.ordinanceBills?.[name] || []).map(bill => bill.id))).size;
  }

  /** 会議ID（r06-2t）の年。 @param {string} meetingId @returns {string} */
  function meetingYear(meetingId) {
    const reiwa = Number(meetingId.slice(1, 3));
    return reiwa === 1 ? "令和元年" : `令和${reiwa}年`;
  }

  /** この事業が根拠に挙げる条例と、その条例を制定・改正・廃止した議案。 @param {object} sheets @param {object} item @returns {string} */
  function ordinanceBillsHtml(sheets, item) {
    if (!item.ordinances?.length) return "";
    const row = bill => `${link(bill.title, "gian.html?" + new URLSearchParams({ id: bill.id }))}（${esc(meetingYear(bill.meetingId))}${bill.result ? "・" + esc(bill.result) : ""}）`;
    return `<h3>根拠の条例を審議した議案</h3>
      ${item.ordinances.map(name => `<p class="label-heading">${esc(name)}</p>${list((sheets.ordinanceBills?.[name] || []).map(row))}`).join("")}
      <p class="civic-note">評価シートの根拠法令・目的・概要に書かれた条例名と、令和元年以降の議案の件名を照合しています。条例の改正がこの事業の内容を変えたとは限りません。改正の中身は各議案の資料で確認してください。</p>`;
  }

  /** @param {object|null} evaluation @returns {string} */
  function evaluationText(evaluation) {
    return evaluation ? `${evaluation.code} ${evaluation.label}` : missing;
  }

  /** @param {number|null} value @returns {string} */
  function rateText(value) {
    return Number.isFinite(value) ? value.toFixed(1) + "%" : missing;
  }

  /** 一覧の1行に添える、議案・質疑・請願とのつながり（根拠の条例の議案・事業名に言及した質疑・手でつないだ記録）。
   * @param {object} sheets @param {object} item @param {Object<string, {q?: Array, p?: Array}>|null} names @returns {string} */
  function billLinks(sheets, item, names) {
    const count = ordinanceBillCount(sheets, item);
    const curated = curatedFor(item);
    const related = relatedFor(names, item);
    const parts = [
      count ? `根拠の条例の議案 ${count}件` : "",
      related.questions.length ? `質疑 ${related.questions.length}件` : "",
      related.petitions.length ? `請願 ${related.petitions.length}件` : "",
      curated ? link(curated.name + "の記録", "jigyo.html?id=" + encodeURIComponent(curated.id)) : ""
    ].filter(Boolean);
    return parts.length ? `<p>${parts.join(" ／ ")}</p>` : "";
  }

  /** 事業ごとの記録の一覧（評価シート全件。議案・質疑・請願とつながる事業は行の中で示す）。
   * @param {HTMLElement} root @param {object} sheets @param {Object<string, {q?: Array, p?: Array}>|null} names @returns {void} */
  function projectList(root, sheets, names) {
    const years = sheetYears.map(([key, label]) => key === sheets.key
      ? `<strong aria-current="page">${esc(label)}</strong>` : link(label, "jigyo.html?year=" + key));
    const departments = [...new Set(sheets.projects.map(item => item.department))];
    const accounts = [...new Set(sheets.projects.map(item => item.kaikei).filter(Boolean))];
    const codes = Object.entries({ A: "A 拡大", B: "B 継続", C: "C 改善・見直し", D: "D 完了・廃止" });
    const pageSize = 50;
    root.innerHTML = `<p>品川区の${esc(sheets.evaluationYear)}事務事業評価で評価された、${esc(sheets.fiscalYear)}実施の${sheets.count}事業（小事業）を、事業ごとに見られます。
        予算現額・決算額・執行率・成果指標・最終評価は、区が公開している評価シート（PDF）から機械的に読み取った値です。各事業の評価シートの該当頁へのリンクを付けています。</p>
      <p class="civic-note">これは区の事務事業評価そのものではなく、その結果を事業ごとに引けるようにした当サイトの記録です。年度ごとの評価資料は${link("事務事業評価", "gyosei.html")}を見てください。</p>
      <p>評価シートが根拠に挙げる条例を審議した議案とつながる事業には、行に件数を添えています。「議案とのつながり」で、つながる事業だけに絞り込めます。
        議員の質疑で事業名に言及された事業と、件名に事業名のある請願・陳情も、行に件数を添えています（「質疑・請願とのつながり」で絞り込めます）。</p>
      <h2>${esc(sheets.evaluationYear)}評価の全事業</h2>
      <nav aria-label="評価年度"><p>評価年度：${years.join(" ／ ")}</p></nav>
      <form class="civic-controls">${input("q", "事業名・目的", query.get("q") || "")}
        ${select("department", "部署", [["", "すべて"], ...departments], query.get("department") || "")}
        ${select("evaluation", "最終評価", [["", "すべて"], ...codes], query.get("evaluation") || "")}
        ${select("kaikei", "会計", [["", "すべて"], ...accounts], query.get("kaikei") || "")}
        ${select("bills", "議案とのつながり", [["", "すべて"], ["linked", "議案とつながる事業"]], query.get("bills") || "")}
        ${names ? select("related", "質疑・請願とのつながり", [["", "すべて"], ["questions", "質疑で言及された事業"], ["petitions", "請願の件名にある事業"]], query.get("related") || "") : ""}
        ${select("sort", "並び順", [["sheet", "評価シートの順"], ["budget", "予算現額の多い順"], ["rate", "執行率の低い順"]], query.get("sort") || "sheet")}</form>
      <p role="status" data-count></p><div class="civic-results" data-results></div>
      <p><button type="button" data-more hidden>さらに表示</button></p>
      <p>${link("年度別予算・決算", "yosan-kessan.html")}</p>`;
    const form = root.querySelector("form");
    const results = root.querySelector("[data-results]");
    const count = root.querySelector("[data-count]");
    const more = root.querySelector("[data-more]");
    let shown = pageSize;
    let rows = [];
    const draw = () => {
      results.innerHTML = rows.slice(0, shown).map(item => `<section class="civic-result-row">
          <div><h3>${link(item.name, "jigyo.html?id=" + encodeURIComponent(item.id))}</h3><p>${esc(item.department)} ${esc(item.section)}</p>${billLinks(sheets, item, names)}</div>
          <p>予算現額 ${money(item.budgetYen)}<br>決算額 ${money(item.settledYen)}（執行率 ${rateText(item.rate)}）</p>
          <p class="civic-result-row__result">${esc(evaluationText(item.evaluation))}</p></section>`).join("");
      more.hidden = rows.length <= shown;
    };
    const render = () => {
      const settings = filters(form);
      const sort = settings.get("sort");
      rows = sheets.projects.filter(item =>
        (!settings.get("department") || item.department === settings.get("department")) &&
        (!settings.get("evaluation") || item.evaluation?.code === settings.get("evaluation")) &&
        (!settings.get("kaikei") || item.kaikei === settings.get("kaikei")) &&
        (!settings.get("bills") || ordinanceBillCount(sheets, item) > 0 || Boolean(curatedFor(item))) &&
        (!settings.get("related") || relatedFor(names, item)[settings.get("related") === "petitions" ? "petitions" : "questions"].length > 0) &&
        matches([item.name, item.jigyo, item.purpose, item.overview, item.section], settings.get("q")));
      if (sort === "budget") rows = [...rows].sort((a, b) => (b.budgetYen ?? -1) - (a.budgetYen ?? -1));
      const before = rows.length;
      if (sort === "rate") rows = [...rows].filter(item => item.budgetYen > 0 && Number.isFinite(item.rate)).sort((a, b) => a.rate - b.rate);
      shown = pageSize;
      const excluded = before - rows.length;
      count.textContent = `${rows.length}件${excluded ? `（執行率を出せない${excluded}件を除く）` : ""}`;
      draw();
    };
    form.addEventListener("input", render);
    form.addEventListener("submit", event => event.preventDefault());
    more.addEventListener("click", () => { shown += pageSize; draw(); });
    render();
  }

  /** 評価シート1頁分（小事業）の記録。 @param {HTMLElement} root @param {object} sheets @param {object} item @param {{item: object, field: string}[]|null} comments @param {string} relatedSection 事業名に言及した質疑・請願の欄 @returns {void} */
  function sheetProject(root, sheets, item, comments, relatedSection) {
    // 意見募集とつながる事業は652件中20件ほど。該当のない頁に「見つかりません」を並べないよう、あるときだけ出す
    const commentSection = !comments?.length ? "" : `<h3>この事業が挙げる計画の意見募集</h3>
        ${list(comments.map(entry => `${link(entry.item.title, "kumin-no-koe.html?nendo=" + entry.item.fiscalYear + "#pc-" + entry.item.id)}（案件番号${esc(entry.item.id)}・評価シートの${esc(entry.field)}に記載）`))}
        <p class="civic-note">評価シートの根拠法令等・目的・概要に計画名が書かれているものを自動で照合しています。</p>`;
    const curated = curatedFor(item);
    const scale = Math.max(1, item.budgetYen || 0, item.settledYen || 0);
    const evaluation = item.evaluation;
    root.innerHTML = `<p>${link("事業一覧", "jigyo.html")} ／ ${link("事業をフォロー", "follow.html?" + new URLSearchParams({ kind: "事業", value: item.name }))}</p>
      <article><h2>${esc(item.name)}</h2>
        <p class="civic-note">${esc(item.source.label.replace(/（.*$/, ""))}（${esc(sheets.fiscalYear)}実施事業）から機械的に読み取った内容です。正確な内容は${link("評価シートの該当頁", item.source.url)}で確認してください。</p>
        ${curated ? `<p>${link(curated.name + "の記録（議案・経過とつないだもの）", "jigyo.html?id=" + encodeURIComponent(curated.id))}</p>` : ""}
        ${terms([["目的", annotate(item.purpose)], ["概要", annotate(item.overview)],
          ["所管", esc([item.department, item.section, item.unit].filter(Boolean).join(" "))],
          ["会計", esc(item.kaikei)],
          ["予算科目", esc([item.account?.kan, item.account?.kou, item.account?.moku, item.jigyo].filter(Boolean).join(" ＞ "))],
          ["政策の柱", esc(item.pillar)], ["事業期間", esc(item.period)], ["根拠法令・要綱", annotate(item.legal)]])}
        <h3>${esc(sheets.fiscalYear)}の予算と決算</h3>
        <section class="civic-project-row">
          <p>予算現額 ${money(item.budgetYen)}</p><progress max="${scale}" value="${item.budgetYen || 0}" aria-label="予算現額"></progress>
          <p>決算額 ${money(item.settledYen)}</p><progress max="${scale}" value="${item.settledYen || 0}" aria-label="決算額"></progress>
          ${terms([["執行率", esc(rateText(item.rate))], ["翌年度繰越額", money(item.carryYen)], ["不用額", money(item.unusedYen)]])}</section>
        <h3>年度ごとの推移</h3>
        ${historyTable(sheets, item)}
        <h3>議会で議決した予算</h3>
        ${budgetBillsHtml(sheets, item)}
        ${ordinanceBillsHtml(sheets, item)}
        <h3>成果指標（${esc(sheets.fiscalYear)}）</h3>
        ${item.indicators.length ? `<table class="civic-table"><thead><tr><th scope="col">指標</th><th scope="col">目標</th><th scope="col">実績</th><th scope="col">最終目標</th></tr></thead><tbody>
          ${item.indicators.map(row => `<tr><th scope="row">${esc(row.label)}${row.definition ? `<br><small>${esc(row.definition)}</small>` : ""}</th>
            <td>${esc(row.target ? row.target + row.unit : "－")}</td><td>${esc(row.actual ? row.actual + row.unit : "－")}</td><td>${esc(row.goal ? row.goal + row.unit : "－")}</td></tr>`).join("")}</tbody></table>`
          : `<p class="civic-note">評価シートに指標の記載がありません。</p>`}
        <h3>最終評価（${esc(sheets.evaluationYear)}）</h3>
        ${terms([["評価結果", esc(evaluationText(evaluation))],
          // 令和5年度評価の様式には「今後の取組の方向性」の欄が無い
          ["今後の方向性", esc(evaluation?.direction || (evaluation ? "評価シートに記載欄なし" : ""))]])}
        ${relatedSection}
        ${commentSection}
        <h3>出典</h3>${sources([item.source, { label: `${sheets.evaluationYear}事務事業評価結果（品川区）`, url: sheets.resultUrl }])}
        <p>${link(sheets.fiscalYear + "の区全体の予算・決算", fiscalPage(sheets.key))} ／ ${link(sheets.evaluationYear + "評価の全事業", "jigyo.html?year=" + sheets.key)} ／ ${link("年度別の事務事業評価", "gyosei.html")}</p>
        ${review({ ai: false })}</article>`;
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function projects(root) {
    const id = query.get("id");
    const project = data.projects.find(item => item.id === id);
    if (!project) {
      const sheets = await sheetData(id ? sheetYearOf(id) : sheetYearOf(query.get("year")));
      const sheet = id ? sheets.projects.find(item => item.id === id) : null;
      const names = await relationData();
      if (sheet) {
        const related = relatedFor(names, sheet);
        const members = await memberNames(related.questions);
        return sheetProject(root, sheets, sheet, await commentsFor(sheet.id), relatedHtml(related, members));
      }
      projectList(root, sheets, names);
      if (id) root.insertAdjacentHTML("afterbegin", `<p role="alert">指定された事業は未収録です。</p>`);
      return;
    }
    const amounts = project.finance || [];
    const scale = Math.max(1, ...amounts.map(item => Math.max(item.budgetYen, item.settledYen)));
    const steps = [
      ["予算編成", ""], ["議会審議", "設置条例案（関連議案）"], ["予算成立", ""],
      ["事業実施", "事業の経過を参照"], ["決算", "事業別会計を参照"],
      ["事務事業評価", "最終評価を参照"], ["次年度予算", ""]
    ];
    const sheetIds = amounts.map(item => item.source?.url?.match(/_(\d+)\.pdf#page=(\d+)$/)).map(m => m ? `r07-${m[1]}-${m[2]}` : "");
    root.innerHTML = `<p>${link("事業一覧", "jigyo.html")} ／ ${link("事業をフォロー", "follow.html?" + new URLSearchParams({ kind: "事業", value: project.name }))}</p>
      <article><h2>${esc(project.name)}</h2>
        ${terms([["目的", annotate(project.purpose)], ["所管", esc(project.office)], ["対象者", annotate(project.audience)],
          ["根拠法令・条例", annotate(project.legal)], ["開始年度", esc(project.startYear)],
          ["財源構成", missing],
          ["名称・所管の変更、統廃合", esc(project.changes?.join("／"))]])}
        <h3>事業の経過</h3>
        <ol class="civic-steps">${steps.map(([label, status]) => `<li${status ? " data-confirmed" : ""}>${annotate(label)}<br>${esc(status || missing)}</li>`).join("")}</ol>
        <ol class="civic-timeline">${project.timeline.map(step => `<li>${esc(step.date)} ${annotate(step.label)}（${link(step.source.label, step.source.url)}）</li>`).join("")}</ol>
        <h3>小事業の予算現額・決算・評価</h3>
        <p>令和6年度実施分。予算額は決算審査時の予算現額、評価は令和7年度事務事業評価の最終評価です。</p>
        <div class="civic-results">${amounts.map((item, index) => `<section class="civic-project-row"><h3>${sheetIds[index] ? link(item.label, "jigyo.html?id=" + sheetIds[index]) : esc(item.label)}</h3>
          <p>予算現額 ${money(item.budgetYen)}</p><progress max="${scale}" value="${item.budgetYen}" aria-label="${esc(item.label)}の予算現額"></progress>
          <p>決算額 ${money(item.settledYen)}</p><progress max="${scale}" value="${item.settledYen}" aria-label="${esc(item.label)}の決算額"></progress>
          ${terms([["執行率", esc(item.rate + "%")], ["最終評価", esc(item.evaluation)]])}${sources([item.source])}</section>`).join("")}</div>
        <h3>成果指標</h3>
        ${list((project.indicators || []).map(item => `${esc(item.year)} ${esc(item.label)} 実績 ${esc(item.actual + item.unit)}（目標 ${esc(item.target + item.unit)}） ${link(item.source.label, item.source.url)}`))}
        <p>${link("同年度の区全体の予算・決算", "yosan-kessan.html#fy-r06")}</p>
        <h3>関連議案</h3>${list(project.bills.map(id => link("議案 " + id.split(":")[1], "gian.html?" + new URLSearchParams({ id }))))}
        <h3>公式資料・事務事業評価</h3>${sources(project.sources)}
        ${review()}</article>`;
  }

  window.SHINAGAWA_FINANCE = { fiscal, projects };
})();
