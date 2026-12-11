(() => {
  "use strict";
  const civic = window.SHINAGAWA_CIVIC;
  const data = window.SHINAGAWA_CIVIC_SOURCES;
  const { esc, link, sources, list, terms, select, input, filters, matches, annotate, review, showError, missing } = window.SHINAGAWA_CIVIC_UI;
  const db = window.SHINAGAWA_DB;
  const params = new URLSearchParams(location.search);
  const councilCalendar = "https://gikai.city.shinagawa.tokyo.jp/katsudou/result";

  const voteNames = { "〇": "賛成", "×": "反対", "欠": "欠席", "－": "退席", "除": "除斥", "棄": "棄権", "不": "表決不参加", "長": "議事進行・表決不参加" };
  // 会派の正式名は会期ごとに公式PDFの凡例から持つ（略称の意味が年で変わるため）。これは凡例の無い場合の予備
  const groupNames = {
    自民: "品川区議会自民党・無所属の会", 公明: "品川区議会公明党",
    未来: "しながわ未来", 共産: "日本共産党品川区議団", 品改: "品川改革連合", 維新: "品川区議会日本維新の会"
  };

  /** @param {object} vote @returns {string} */
  function voteBreakdown(vote) {
    const people = new Map(db.peopleData.people.map(person => [person.id, person.name]));
    const groups = new Map();
    // 議員の活動ページは表決のあった年で開く
    const yearId = vote.session.split("-")[0];
    const sessionGroupNames = data.voteSessions[vote.session]?.groupNames || {};
    civic.voteEntries(vote).forEach(({ group, memberId, symbol }) => {
      const result = voteNames[symbol] || "不明";
      const groupVotes = groups.get(group) || [];
      groupVotes.push({ name: people.get(memberId) || memberId, memberId, result });
      groups.set(group, groupVotes);
    });
    return [...groups].map(([group, entries]) => {
      const totals = new Map();
      entries.forEach(entry => totals.set(entry.result, (totals.get(entry.result) || 0) + 1));
      const counts = [...totals].map(([label, count]) => label + count + "人").join("・");
      const label = group === "無所属" ? "無所属議員の個人票" : (sessionGroupNames[group] || groupNames[group] || group) + "の所属議員";
      return `<details><summary>${esc(label)}${group === "無所属" ? "" : " 　" + esc(counts)}</summary>${list(entries.map(entry => link(entry.name, "giin-katsudo.html?" + new URLSearchParams({ id: entry.memberId, year: yearId })) + "　" + esc(entry.result)))}</details>`;
    }).join("");
  }

  /** @param {object} bill @returns {string} */
  function voteDetails(bill) {
    const vote = data.votes[bill.id];
    if (!vote && bill.splitPartyVote) {
      return `<p>${esc(bill.splitPartyVote)}</p>${sources([bill.meeting.partyVoteSource])}`;
    }
    const voteLinks = (bill.meeting?.links || []).filter(source => source.label.includes("賛否"));
    if (!vote) return voteLinks.length ? sources(voteLinks) : "";
    const label = vote.type === "split" ? "賛成・反対の票を確認" : "表決参加者が全員賛成";
    const source = data.voteSessions[vote.session].source;
    const evidence = sources([{ ...source, url: source.url + "#page=" + vote.page, locator: vote.locator }]);
    if (!vote.stages) return `<p>${label}</p>${evidence}${voteBreakdown(vote)}`;
    // 修正案と原案のように2回以上採決した議案は、段階ごとに内訳を出す
    const stageNames = vote.stages.map(stage => stage.stage).join("と");
    return `<p>${label}（${esc(stageNames)}の${vote.stages.length}回採決）</p>${evidence}`
      + vote.stages.map(stage => `<p class="label-heading">${esc(stage.stage)}の採決</p>${voteBreakdown(stage)}`).join("");
  }

  /** 予算議案なら、その年度・会計の事業（事業ごとの記録）への案内。評価シートを収録した年度だけ。
   * @param {object} bill @returns {string} */
  function budgetProjects(bill) {
    const match = String(bill.title || "").normalize("NFKC").replace(/\s+/g, "").match(/令和(元|\d+)年度(?:品川区)?(.+?)(補正)?予算$/);
    if (!match) return "";
    const reiwa = match[1] === "元" ? 1 : Number(match[1]);
    // 実施年度 令和N年度の事業は、令和N+1年度の事務事業評価で評価される
    const key = "r" + String(reiwa + 1).padStart(2, "0");
    if (!["r05", "r06", "r07"].includes(key)) return "";
    const label = `令和${reiwa}年度の${match[2]}の事業（事業ごとの記録）`;
    return `<h3>この予算の事業</h3>
      <p>${link(label, "jigyo.html?" + new URLSearchParams({ year: key, kaikei: match[2] }))}</p>
      ${match[3] ? `<p class="civic-note">補正予算は一部の事業の予算だけを変更します。どの事業を補正したかは議案の資料で確認してください。</p>` : ""}`;
  }

  /** 条例の議案なら、その条例を根拠に挙げる事業（事業ごとの記録）。索引を読めなかったときは欄ごと出さない。
   * @param {object} bill @returns {string} */
  function ordinanceProjects(bill) {
    const rows = window.SHINAGAWA_JIMUJIGYO_BILLS?.[bill.id];
    if (!rows?.length) return "";
    // 評価年度 rNN の事業は、令和(NN-1)年度に実施した事業
    const row = item => `${link(item.name, "jigyo.html?id=" + encodeURIComponent(item.id))}（令和${Number(item.year.slice(1)) - 1}年度実施・${esc(item.ordinance)}）`;
    return `<h3>この条例を根拠に挙げる事業（${rows.length}件）</h3>
      ${list(rows.map(row))}
      <p class="civic-note">事務事業評価シートの根拠法令・目的・概要に、この条例名が書かれている事業です。複数の年度にある事業は、最新の評価年度だけを載せています。</p>`;
  }

  /** 議題名を、関連資料の一覧に収まる長さにする。委員長の発言がそのまま議題名になっている会議がある。
   * @param {string} title @returns {string} */
  function shortTopic(title) {
    const text = String(title || "").replace(/\s+/g, " ").trim();
    return text.length > 40 ? text.slice(0, 40) + "…" : text;
  }

  /** 委員会の議題名にこの議案の番号がある審査。会議録ページの議題へつなぐ（data/bill-relations.js）。
   * @param {object} bill @returns {Array<{label: string, url: string, locator: string}>} */
  function relatedCommittees(bill) {
    const rows = window.SHINAGAWA_BILL_RELATIONS?.bills?.[bill.id]?.committees || [];
    // 全文掲載済みの会議は議題の見出しが画面に無いので、最初の質疑の発言（committee-<会議ID>-v0139）へ飛ぶ。
    // 発言番号が無い会議は、会議そのもの（committee-<会議ID>）を開く
    const anchor = row => row.voiceIndex
      ? `committee-${row.sessionId}-v${String(row.voiceIndex).padStart(4, "0")}`
      : `committee-${row.sessionId}`;
    return rows.map(row => ({
      label: `${row.committee} ${row.date}の審査（会議録）`,
      url: `kaigiroku.html#${anchor(row)}`,
      locator: `${row.basis}。議題：${shortTopic(row.topicTitle)}`
    }));
  }

  /** 委員会に付託せず直ちに採決した議案の、本会議の会議録の発言へのリンク。
   * @param {object} bill @returns {Array<{label: string, url: string, locator: string}>} */
  function immediateDecision(bill) {
    const row = window.SHINAGAWA_BILL_RELATIONS?.immediate?.[bill.id];
    if (!row) return [];
    return [{
      label: `本会議 ${row.date}の採決（会議録）`,
      url: `kaigiroku.html#plenary-${row.dayId}-v${String(row.voiceIndex).padStart(4, "0")}`,
      locator: "委員会に付託せず直ちに採決すると諮った発言"
    }];
  }

  /** この議案と同じ議題で審査された請願・陳情。根拠のあるものだけを出し、無ければ欄ごと出さない。
   * @param {object} bill @returns {string} */
  function relatedPetitions(bill) {
    const rows = window.SHINAGAWA_BILL_RELATIONS?.bills?.[bill.id]?.petitions || [];
    if (!rows.length) return "";
    return `<h3>関連請願（${rows.length}件）</h3>
      ${list(rows.map(row => `${link(`${row.numberLabel} ${row.title}`, "seigan.html#" + encodeURIComponent(row.id))}（${esc(row.basis)}）`))}`;
  }

  /** @param {object} bill @returns {string} */
  function billDetail(bill) {
    const configured = data.billDetails?.[bill.id] || {};
    const timeline = configured.timeline || [];
    /** @param {string} stage @param {boolean} [showLabel] @returns {string} */
    const confirmedStage = (stage, showLabel = false) => {
      return timeline.filter(item => item.stage === stage && !item.planned)
        .map(item => showLabel ? `${item.date} ${item.label}` : item.date)
        .join("／");
    };
    const [immediate] = immediateDecision(bill);
    const steps = [
      ["提出", bill.proposer], ["上程", confirmedStage("上程") || bill.introducedOn],
      ["委員会付託", confirmedStage("委員会付託", true) || configured.referral || bill.referral || (immediate && "本会議で直ちに採決")],
      ["審査", confirmedStage("審査", true) || configured.committeeResult || bill.committeeResult || (immediate && "上程後の委員会審査なし")],
      ["表決", confirmedStage("表決") || bill.voteDate], ["結果", bill.result]
    ];
    const proof = bill.links || [];
    const original = proof.find(item => item.label.includes("PDF")) || proof[0];
    const sameSession = civic.bills().filter(item => item.meetingId === bill.meetingId && item.id !== bill.id);
    const fields = [
      ["主なポイント", configured.points], ["提案の背景・理由", configured.background],
      ["現行制度からの変更点", configured.changes], ["主な論点", configured.issues],
      ["議会で表明された意見", configured.statements], ["一般に想定される論点", configured.questionsForDiscussion],
      ["区民生活への影響", configured.impact], ["影響を受ける人・団体", configured.affected],
      ["財政的な影響", configured.cost], ["よくある質問", configured.faq]
    ];
    return `<p>${link("議案一覧", "gian.html?year=" + bill.yearId)} ／ ${link(bill.meeting?.name || "会議のまとめ", "kaigi.html?year=" + bill.yearId + "&meeting=" + bill.meetingId)}</p>
      <article>
      <h2>${esc(bill.title)}</h2>
      ${terms([["議案番号", esc(bill.number)], ["提出者", esc(bill.proposer)], ["提出日", esc(confirmedStage("提出") || bill.submittedOn)], ["議決結果", annotate(bill.result || missing)]])}
      <p>${link("この議案をフォロー", "follow.html?" + new URLSearchParams({ kind: "議案", value: bill.id }))}</p>
      <h3>議案の概要</h3>
      ${configured.easy || configured.detail
        ? Object.entries({ easy: configured.easy, standard: bill.summary, detail: configured.detail }).map(([level, value]) =>
          `<p data-reading-copy="${level}">${annotate(value || bill.summary || missing)}</p>`).join("")
        : `<p>${annotate(bill.summary || missing)}</p>`}
      ${budgetProjects(bill)}
      ${ordinanceProjects(bill)}
      <details><summary>原資料を確認する</summary><p>${original ? link(original.label, original.url) : missing}</p></details>
      ${fields.map(([title, value]) => `<h3>${esc(title)}</h3><p>${annotate(value || missing)}</p>`).join("")}
      <h3>審議経過・議決結果</h3>
      <ol class="civic-steps">${steps.map(([label, value]) => `<li${value ? " data-confirmed" : ""}>${annotate(label)}<br>${annotate(value || missing)}</li>`).join("")}</ol>
      <section id="bill-votes" aria-labelledby="bill-votes-title">
        <h3 id="bill-votes-title">会派別・議員別の賛否</h3>
        ${data.votes[bill.id] || bill.splitPartyVote ? "" : '<p>会派・議員別の票の内訳は未収録です。</p>'}
        ${voteDetails(bill)}
        <p>${link("この会議の議案の賛否を比較", "sanpi.html?" + new URLSearchParams({ year: bill.yearId, meeting: bill.meetingId }))}</p>
      </section>
      <h3>案件別の時系列</h3>
      ${list(timeline.map(item => `${esc(item.date)} ${esc(item.planned ? "予定" : "実績")} ${link(item.label, item.url)}`), "案件別の日付は未収録")}
      <h3>関連資料</h3>${sources([...(configured.related || []), ...immediateDecision(bill), ...relatedCommittees(bill)])}
      ${relatedPetitions(bill)}
      <details><summary>同じ会議の議案（${sameSession.length}件）</summary>${list(sameSession.map(item => link(item.title, civic.billUrl(item))))}</details>
      <h3>公式資料・出典</h3>${sources([...proof, ...data.reviewedSources?.[bill.id] || []])}
      ${review(data.reviews[bill.id])}</article>`;
  }

  /** @param {HTMLFormElement} form @param {string} name @param {string[]} values @param {string} heading @param {string|null} [initial] @returns {void} */
  function makeOptions(form, name, values, heading, initial) {
    const field = form.elements[name];
    const value = initial ?? field.value;
    field.innerHTML = `<option value="">${esc(heading)}</option>` + [...new Set(values.filter(Boolean))]
      .map(item => `<option value="${esc(item)}">${esc(item)}</option>`).join("");
    field.value = [...field.options].some(option => option.value === value) ? value : "";
  }

  /** @param {HTMLElement} root @param {boolean} matrix @returns {Promise<void>} */
  async function legislation(root, matrix) {
    const directId = matrix ? "" : params.get("id");
    const available = db.site.years.filter(year => year.available);
    const requested = directId ? directId.split(":")[0]?.split("-")[0] : params.get("year");
    // 会派別・議員別の表決（公式PDFから生成した data/votes.js）は、議案と賛否のページでだけ読む
    await civic.loadScript("data/votes.js");
    // 賛否の一覧は、表決を収録した最新の年を最初に開く
    const voteSessionIds = Object.keys(data.voteSessions).sort();
    const latestVoteYear = voteSessionIds.at(-1)?.split("-")[0];
    const defaultYear = matrix && available.some(year => year.id === latestVoteYear) ? latestVoteYear : available[0].id;
    const yearId = available.some(year => year.id === requested) ? requested : defaultYear;
    await Promise.all([civic.loadYears([yearId]), matrix ? civic.loadScript("data/people.js") : Promise.resolve()]);
    if (directId) {
      const bill = civic.bills().find(item => item.id === directId);
      if (bill && data.votes[bill.id]) await civic.loadScript("data/people.js");
      // 条例の議案と事業ごとの記録の対応（data/jimujigyo-bills.js）。読めなくても議案の頁は出す
      if (bill) await civic.loadScript("data/jimujigyo-bills.js").catch(error => console.warn("事業との対応を読み込めませんでした", error));
      // 議案と委員会の議題・請願の対応（data/bill-relations.js）。読めなくても議案の頁は出す
      if (bill) await civic.loadScript("data/bill-relations.js").catch(error => console.warn("委員会の議題との対応を読み込めませんでした", error));
      root.innerHTML = bill ? billDetail(bill) : `<p>指定された議案は収録されていません。</p><p>${link("議案一覧", "gian.html")}</p>`;
      if (bill) {
        document.title = bill.title + " | 品川区議会DB";
        if (location.hash === "#bill-votes") root.querySelector("#bill-votes").scrollIntoView();
      }
      return;
    }
    const initial = params.get("year") === "all" ? "all" : yearId;
    const voteRange = voteSessionIds.length
      ? `${data.voteSessions[voteSessionIds[0]].name}から${data.voteSessions[voteSessionIds.at(-1)].name}までの${voteSessionIds.length}会期`
      : "";
    root.innerHTML = `<p>${matrix ? esc(voteRange) + "の公式表決資料を収録しています。これに加え、区議会だよりで確認した会派別の賛否も掲載しています。会派別の数値は表決時に所属していた議員の票の内訳です。全会一致の絞り込みは表決した全員が賛成の議案を表示します。" : "会期ごとの議案、議決結果、公式資料を確認できます。"}</p>
      <form class="civic-controls">
      ${select("year", "暦年", [["all", "全収録年"], ...available.map(year => [year.id, year.label])], initial)}
      ${select("meeting", "会議", [""])}
      ${select("tag", "種別", [""])}
      ${select("policy", "政策分野", [""])}
      ${select("result", matrix ? "賛否" : "議決結果", matrix ? [["", "すべて"], ["split", "賛否が割れた"], ["unanimous", "全会一致（表決参加者）"]] : [""], params.get("result") || "")}
      ${input("q", "件名・議案番号", params.get("q") || "")}
      <button>絞り込む</button><button type="button" data-csv>この絞り込みをCSVで保存</button></form><p role="status"></p><h2 class="visually-hidden">${matrix ? "賛否の一覧" : "議案の一覧"}</h2><div class="civic-results" data-results></div>
      <button type="button" data-more hidden>さらに表示</button>`;
    const form = root.querySelector("form");
    const switchView = document.querySelector("[data-legislative-switch]");
    const status = root.querySelector("[role=status]");
    const result = root.querySelector("[data-results]");
    const more = root.querySelector("[data-more]");
    let limit = 30;
    let currentRequest = 0;
    let initialFilters = params;
    let filteredRows = [];
    let urlSaveFailed = false;
    // 条件を変えたときだけURLへ書き戻す。開いただけで、何も指定していないURLに条件を足さない
    let changed = false;
    const render = async () => {
      const request = ++currentRequest;
      const selection = form.elements.year.value;
      status.textContent = "議案を読み込んでいます。";
      try {
        await civic.loadYears(selection === "all" ? undefined : [selection]);
        if (request !== currentRequest) return;
        const rows = civic.bills().filter(item => selection === "all" || item.yearId === selection);
        makeOptions(form, "meeting", rows.map(item => item.meetingId), "すべての会議", initialFilters?.get("meeting"));
        for (const option of form.elements.meeting.options) {
          option.textContent = rows.find(item => item.meetingId === option.value)?.meeting?.name || option.textContent;
        }
        makeOptions(form, "tag", rows.flatMap(item => item.tags || []), "すべての種別", initialFilters?.get("tag"));
        makeOptions(form, "policy", rows.map(item => data.billDetails[item.id]?.policy || "分野未収録"), "すべての分野", initialFilters?.get("policy"));
        if (!matrix) makeOptions(form, "result", rows.map(item => item.result), "すべての議決結果", initialFilters?.get("result"));
        initialFilters = null;
        const filter = filters(form);
        if (switchView) {
          const shared = new URLSearchParams([...filter].filter(([key, value]) => key !== "result" && value));
          // 賛否の標準表示は表決資料の収録年に合わせる。
          if (!matrix && request === 1 && [...params].length === 0) {
            shared.delete("year");
          }
          switchView.href = (matrix ? "gian.html" : "sanpi.html") + (shared.size ? "?" + shared : "");
        }
        const filtered = rows.filter(item => (!filter.get("meeting") || item.meetingId === filter.get("meeting"))
          && (!filter.get("tag") || item.tags?.includes(filter.get("tag")))
          && (!filter.get("policy") || (data.billDetails[item.id]?.policy || "分野未収録") === filter.get("policy"))
          && (!filter.get("result") || (matrix ? (data.votes[item.id]?.type || (item.splitPartyVote && "split")) : item.result) === filter.get("result"))
          && matches([item.number, item.title, item.summary], filter.get("q")));
        filteredRows = filtered;
        // file:// などで書き戻せないブラウザでも絞り込みは止めないが、アドレス欄が前の条件のままになるので、知らせる
        if (changed) urlSaveFailed = !civic.saveFilterToUrl(civic.filterQuery(filter));
        const text = matrix && filter.get("result") === "unanimous" ? "全会一致を確認できた案件は未収録です。" : "条件に一致する収録データがありません。";
        result.innerHTML = filtered.slice(0, limit).map(item => {
          const vote = data.votes[item.id];
          const voteLabel = item.splitPartyVote ? "会派別の賛否" : "会派別・議員別の賛否";
          const evidence = matrix ? voteDetails(item) : "";
          const detailsUrl = civic.billUrl(item);
          return `<article class="civic-result-row">
            <h3>${link(item.title, detailsUrl)}</h3>
            <p>${esc([item.meeting?.name, item.number].filter(Boolean).join(" ／ "))}</p>
            <p class="civic-result-row__result">${esc(item.result || "議決結果未収録")}</p>
            ${matrix ? `<div class="civic-result-row__extra">${evidence
              ? `<details><summary>${vote || item.splitPartyVote ? voteLabel : "公式の表決資料"}</summary>${evidence}</details>`
              : '<p class="civic-note">賛否の内訳未収録</p>'}</div>`
              : vote || item.splitPartyVote ? `<div class="civic-result-row__extra">${link(voteLabel, detailsUrl + "#bill-votes")}</div>` : ""}
          </article>`;
        }).join("") || `<p>${esc(text)}</p>`;
        status.textContent = `${filtered.length.toLocaleString("ja-JP")}件中 ${Math.min(limit, filtered.length)}件を表示`
          + (urlSaveFailed ? " " + civic.urlSaveFailedMessage : "");
        more.hidden = filtered.length <= limit;
      } catch (error) {
        if (request === currentRequest) {
          status.textContent = "";
          more.hidden = true;
          showError(result, error);
        }
      }
    };
    form.addEventListener("submit", event => { event.preventDefault(); changed = true; limit = 30; render(); });
    form.addEventListener("change", () => { changed = true; limit = 30; render(); });
    // いま画面に出ている絞り込みの全件（「さらに表示」で隠れている分も含む）をCSVで保存する
    form.querySelector("[data-csv]").addEventListener("click", () => {
      const selection = form.elements.year.value;
      const rows = civic.billCsvRows(filteredRows, data.billDetails, location.href);
      civic.download(`shinagawa-gian-${selection}.csv`, civic.csv(rows, civic.billCsvKeys), "text/csv;charset=utf-8");
      status.textContent = `${rows.length.toLocaleString("ja-JP")}件のCSV保存を開始しました。`;
    });
    more.addEventListener("click", () => { limit += 30; render(); });
    await render();
  }

  /** トップの会期表示。会期の日程（data/council-sessions.js）から、会期前・会期中・閉会後を日付で切り替える。
   * @param {HTMLElement} root @returns {void} */
  function session(root) {
    const date = civic.today();
    const picked = window.SHINAGAWA_COUNCIL?.pickSession(window.SHINAGAWA_COUNCIL_SESSIONS?.sessions || [], date);
    if (!picked) {
      root.innerHTML = `<h2>区議会の会期</h2><p>会期の日程は未収録です。</p><p>${link("公式日程", councilCalendar)}</p>`;
      return;
    }
    root.innerHTML = window.SHINAGAWA_COUNCIL.renderSession(picked.session, date);
  }

  const PROGRESS_KEY = { 検討中: "considering", 実施中: "ongoing", 実施済み: "done" };

  /**
   * 採択された請願の「その後」の区分と、その説明。根拠が無いときは、実施されていないという意味ではないことを書く
   * @param {{kind: string, sortYear?: number}} item @param {{key: string, label: string, entries: object[]}} progress @returns {string}
   */
  function progressSummary(item, progress) {
    const notes = {
      unknown: item.sortYear >= 2020
        ? "公式の資料（議会だより・議会の議事録・区の公表）で、区の対応を確かめられていません。実施されていないという意味ではありません。"
        : "令和元年以前の請願は、区の対応をまだ調べていません。実施されていないという意味ではありません。",
      council: "議会が東京都などに意見書を提出した記録です。区が実施したかどうかの区分ではありません。",
      considering: "区が検討・協議・調整を続けると述べている段階です。下の出典で確かめられます。",
      ongoing: "区が予算化や計画決定、一部の実施を公表し、完了の記載がない段階です。下の出典で確かめられます。",
      done: "区が実施したと公表している段階です。下の出典で確かめられます。"
    };
    return `<p><span class="tag tag--after" data-after="${esc(progress.key)}">その後：${esc(progress.label)}</span></p>
      <p class="after-note">${esc(notes[progress.key])}</p>`;
  }

  /** @param {object} item @returns {string} */
  function petition(item) {
    const followup = data.petitionFollowup[item.id] || [];
    const reference = item.status === "参考送付"; // 付託も議決も無いので、未収録の表を並べると取り違える
    if (reference && !followup.length) {
      return `<section class="civic civic-card"><h3>${annotate("請願・陳情のその後")}</h3>
        <p>この案件は参考送付のため、議会の議決はありません。要望へのその後の対応は収録していません。</p>
        ${review(data.reviews[item.id])}</section>`;
    }
    const stages = ["議会からの意見書", "行政による対応", "予算化", "事業実施", "実施結果", "継続的な課題"];
    const progress = item.kind === "請願" ? civic.petitionProgress(item, followup) : null;
    const stageLabel = entry => entry.progress
      ? `<span class="tag tag--after" data-after="${esc(PROGRESS_KEY[entry.progress])}">${esc(entry.progress)}</span> ` : "";
    return `<section class="civic civic-card"><h3>${annotate("請願・陳情のその後")}</h3>
      ${progress ? progressSummary(item, progress) : ""}
      <p>${reference ? "要望の実施状況は下の行政資料で確認できます。" : "議会の議決結果は上の審査経過、要望の実施状況は下の行政資料で確認できます。"}</p>
      ${terms(stages.map(stage => [stage, followup.filter(entry => entry.stage === stage)
        .map(entry => `${stageLabel(entry)}${esc(entry.date)} ${annotate(entry.text)} ${link(entry.source.label, entry.source.url)}${entry.relation ? " ／ " + link(entry.relation.label, entry.relation.url) : ""}`).join("<br>")]))}
      ${review(data.reviews[item.id])}</section>`;
  }
  window.SHINAGAWA_LEGISLATION = { legislation, session, petition, voteNames };
})();
