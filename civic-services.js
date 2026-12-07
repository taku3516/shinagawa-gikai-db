(() => {
  "use strict";
  const db = window.SHINAGAWA_DB;
  const civic = window.SHINAGAWA_CIVIC;
  const data = window.SHINAGAWA_CIVIC_SOURCES;
  const { datasets, dataset, load } = window.SHINAGAWA_CATALOG;
  const { esc, link, list, terms, select, input, filters, matches, showError } = window.SHINAGAWA_CIVIC_UI;
  const params = new URLSearchParams(location.search);

  /** @param {HTMLElement} root @returns {void} */
  function exportsPage(root) {
    root.innerHTML = `<p>出力対象は件名・出典等のメタデータと集計済みの事実です。資料本文・画像・連絡先は含みません。再配布の際は各出典の利用条件をご確認ください。</p>
      <p>${link("品川区議会の著作権案内", "https://gikai.city.shinagawa.tokyo.jp/copyright")}</p>
      <form class="civic-controls">
      ${select("dataset", "データセット", Object.entries(datasets).map(([key, value]) => [key, value.label]), params.get("dataset"))}
      ${input("q", "件名・対象期間・結果")}
      ${select("format", "形式", [["csv", "CSV（BOM付きUTF-8）"], ["json", "JSON"]])}
      <button>絞り込みを保存</button><button type="button" data-all>選んだデータセットの全件を保存</button>
      <button type="button" data-package>全データセットをJSONで保存</button></form>
      <p role="status"></p><div data-errors></div>
      <h2>主な項目</h2>${terms([["id", "サイト内識別子"], ["title", "件名・氏名など"], ["period", "対象期間"], ["url", "サイト内の参照先"], ["source", "公式資料等のURL"], ["updated", "台帳に記された更新日"], ["result", "議決結果・種別など"], ["金額・票数", "項目値に記載された単位"], ["空欄・null", "値を収録していない項目"]])}`;
    const form = root.querySelector("form");
    const status = root.querySelector("[role=status]");
    const errorBox = root.querySelector("[data-errors]");
    const save = async (all, archive = false) => {
      const buttons = [...form.querySelectorAll("button")];
      const settings = filters(form);
      const key = settings.get("dataset");
      errorBox.replaceChildren();
      status.textContent = "データを読み込んでいます。";
      buttons.forEach(button => { button.disabled = true; });
      try {
        if (archive) {
          const entries = await Promise.all(Object.keys(datasets).map(async id => [id, await dataset(id)]));
          civic.download("shinagawa-data.json", JSON.stringify(Object.fromEntries(entries), null, 2), "application/json");
          status.textContent = `全${entries.length}種を保存しました。`;
        } else {
          const full = await dataset(key);
          const rows = all ? full : full.filter(item => matches([item.title, item.period, item.result], settings.get("q")));
          const format = settings.get("format");
          if (format === "csv") civic.download(`shinagawa-${key}.csv`, civic.csv(rows, Object.keys(full[0] || {})), "text/csv;charset=utf-8");
          else civic.download(`shinagawa-${key}.json`, JSON.stringify(rows, null, 2), "application/json");
          status.textContent = `${rows.length}件の保存を開始しました。`;
        }
      } catch (error) {
        status.textContent = "";
        showError(errorBox, error);
      } finally {
        buttons.forEach(button => { button.disabled = false; });
      }
    };
    form.addEventListener("submit", event => { event.preventDefault(); save(false); });
    form.querySelector("[data-all]").addEventListener("click", () => save(true));
    form.querySelector("[data-package]").addEventListener("click", () => save(true, true));
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function statusPage(root) {
    await Promise.all([civic.loadYears(), load(["members", "petitions", "fiscal", "gyosei", "seimu", "seijishikin", "kucho-kosaihi", "gicho-kosaihi", "events", "news-items", "public-comments", "shinatalk"])]);
    const byYear = db.site.years.filter(meta => db.years[meta.id]).map(meta => db.years[meta.id]);
    const news = window.SHINAGAWA_NEWS;
    const petitions = window.SHINAGAWA_PETITIONS;
    const seimu = window.SHINAGAWA_SEIMU;
    const funding = window.SHINAGAWA_SEIJISHIKIN;
    const events = window.SHINAGAWA_EVENTS;
    const fetched = news.reports.filter(item => item.status === "ok" && item.fetchedAt).map(item => item.fetchedAt).sort().at(-1);
    const talk = window.SHINAGAWA_SHINATALK;
    // しなトークは年度で区切らないので、最も早い取り組みの開始月を対象範囲にする
    const talkSince = talk.items.map(item => item.start).filter(Boolean).sort()[0]?.replace(/^(\d{4})-0?(\d+)-.*$/, "$1年$2月");
    const count = new Intl.NumberFormat("ja-JP");
    // 交際費は支出件数で数え、収録している年度の幅（令和5〜8年度など）を添える
    const kosaihi = window.SHINAGAWA_KOSAIHI;
    const kosaihiCard = (dataset, url) => {
      const total = dataset.fiscalYears.flatMap(year => year.periods).reduce((sum, period) => sum + period.count, 0);
      // fiscalYears は新しい順。年度名（令和8年度・平成23年度）から幅を作り、元号をまたぐときは両端に元号を書く
      const labels = dataset.fiscalYears.map(year => /^(令和|平成)(元|\d+)年度$/.exec(year.label)).filter(Boolean);
      const [newest, oldest] = [labels[0], labels[labels.length - 1]];
      const span = !labels.length ? "" : newest === oldest ? `（${newest[0]}）`
        : oldest[1] === newest[1] ? `（${oldest[1]}${oldest[2]}〜${newest[2]}年度）` : `（${oldest[1]}${oldest[2]}〜${newest[1]}${newest[2]}年度）`;
      return [dataset.title || "", total, url, "支出件数" + span, null, dataset.checkedAt];
    };
    const cards = [
      ["議案", civic.bills().length, "gian.html", byYear.filter(item => item.bills?.length).map(item => item.label).reverse().join("、"), null, null],
      ["請願・陳情", petitions.items.length, "seigan.html", "受理年は案件ごとに確認できます", null, null],
      ["現職区議名簿", db.membersData.members.length, "giin.html", null, db.membersData.updatedAt, null],
      ["財政資料", db.fiscalData.fiscalYears.length, "yosan-kessan.html", "年度数", db.fiscalData.updatedAt, null],
      ["事務事業評価", window.SHINAGAWA_GYOSEI.fiscalYears.length, "gyosei.html", "年度数", window.SHINAGAWA_GYOSEI.updatedAt, null],
      ["政務活動費", seimu.fiscalYears.length, "seimu.html", "年度数", null, seimu.checkedAt],
      ["政治資金", funding.organizations.length, "seijishikin.html", "団体数", null, funding.checkedAt],
      kosaihiCard({ title: "区長交際費", ...kosaihi.kucho }, "kucho-kosaihi.html"),
      kosaihiCard({ title: "議長交際費", ...kosaihi.gicho }, "gicho-kosaihi.html"),
      ["区の意見募集・結果", window.SHINAGAWA_PUBLIC_COMMENTS.items.length, "kumin-no-koe.html", "案件数（" + fiscalLabel(Math.min(...window.SHINAGAWA_PUBLIC_COMMENTS.items.map(item => item.fiscalYear))) + "以降）", null, window.SHINAGAWA_PUBLIC_COMMENTS.fetchedAt],
      ["しなトーク（区のオンライン意見交換）", talk.items.length, "kumin-no-koe.html#shinatalk", "取り組み数" + (talkSince ? "（" + talkSince + "以降に始まったもの）" : "") + "。パブリックコメントとは別に数える", null, talk.fetchedAt],
      ["ニュース", news.items.length, "https://shinagawakugiakidb.firebaseapp.com/news.html", null, null, fetched],
      ["イベント", events.events.length, "https://shinagawakugiakidb.firebaseapp.com/events.html", null, null, null]
    ];
    root.innerHTML = `<h2 class="visually-hidden">収録しているデータ</h2><div class="civic-grid">${cards.map(([label, total, url, period, update, retrieved]) => `<article class="civic-card">
      <h3>${link(label, url)}</h3><p>収録数 ${count.format(total)}</p>
      ${terms([["対象範囲", esc(period)], ["台帳の内容更新日", esc(update)], ["取得・確認の記録", esc(retrieved)]])}</article>`).join("")}</div>
      <h2>議案データの年別更新記録</h2>${list(byYear.filter(item => item.bills?.length).map(item => esc(item.label + "　" + (item.updatedAt || "更新日未収録"))))}
      <p>案件別の審議日、表決の内訳、事業別の決算額などには未収録の項目があります。</p>`;
  }

  /** 区議会の日程（本会議・委員会）の購読案内。.ics は公開時のビルドで作る（scripts/build_civic_feeds.mjs）ので、公開サイトでだけ出す。
   * @returns {string} */
  function councilCalendarSection() {
    if (location.hostname !== "taku3516.github.io") return "";
    return `<section aria-labelledby="council-calendar-title"><h2 id="council-calendar-title">区議会の日程をカレンダーで購読</h2>
      <p>${link("区議会の日程（本会議・委員会）の .ics", "exports/shinagawa-gikai.ics")}　<span class="civic-note">Googleカレンダーなどの「URLで追加」に、このリンクのURLを貼ると、本会議と委員会の日程が入ります。日程が変わると自動で更新されます。日程は変わることがあるので、公式サイトでも確認してください。</span></p></section>`;
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function follow(root) {
    const key = "shinagawa-civic-follow-v1";
    let state = { follows: [], read: [] };
    let warning = "";
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (saved && Array.isArray(saved.follows) && Array.isArray(saved.read)) state = saved;
    } catch (error) {
      console.warn("フォロー設定を読み込めません。", error);
      warning = "フォロー設定を読み込めませんでした。";
    }
    const kinds = ["議員", "会派", "議案", "事業", "地域", "政策分野", "キーワード"];
    const initialKey = params.get("value") || "";
    const billFollows = state.follows.filter(item => item.kind === "議案").map(item => item.value);
    if (params.get("kind") === "議案") billFollows.push(initialKey);
    const billYears = billFollows.filter(value => typeof value === "string").map(value => value.match(/^([rh]\d{2})-[^:]+:/)?.[1]).filter(Boolean);
    await Promise.all([load(["news-items"]), civic.loadYears([...new Set([db.site.defaultYear, ...billYears])])]);
    // 区の意見募集としなトークも新着に含める。読めなければそれぞれだけ除いて出す
    const comments = await Promise.allSettled([load(["public-comments"]), civic.loadScript("public-comment-feed.js"), civic.loadScript("data/shinatalk.js")]);
    const commentFailure = comments.slice(0, 2).find(result => result.status === "rejected");
    if (commentFailure) console.warn("区の意見募集を新着に読み込めませんでした", commentFailure.reason);
    if (comments[2].status === "rejected") console.warn("しなトークを新着に読み込めませんでした", comments[2].reason);
    const commentFeed = window.SHINAGAWA_PUBLIC_COMMENT_FEED;
    const commentItems = commentFailure ? [] : commentFeed.feedItems(window.SHINAGAWA_PUBLIC_COMMENTS.items);
    if (commentFeed && window.SHINAGAWA_SHINATALK) commentItems.push(...commentFeed.talkFeedItems(window.SHINAGAWA_SHINATALK.items));
    const bills = civic.bills();
    const feed = [
      ...window.SHINAGAWA_NEWS.items.map(item => ({
        id: "news:" + item.id, title: item.title, url: item.url, date: item.publishedAt?.slice(0, 10),
        body: [item.tags, item.locations, item.summary], note: item.dateKind === "collected" ? "取得日" : "公開日"
      })),
      ...commentItems,
      ...bills.map(item => ({ id: item.id, title: item.title, url: civic.billUrl(item), date: item.updatedAt,
        body: [item.tags, item.proposer, item.summary], note: "年別台帳の更新日", type: "議案" }))
    ].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    const initialTitle = bills.find(item => item.id === initialKey)?.title || initialKey;
    root.innerHTML = `<p>フォローと既読はこのブラウザ内に保存します。新着は収録されたニュース、区の意見募集、しなトーク、直近年の議案とフォローした議案から探します。</p>
      <form class="civic-controls">${select("kind", "フォロー対象", kinds, params.get("kind") || "キーワード")}
      ${input("value", "対象・キーワード", initialTitle)}<button>フォローする</button></form>
      <p role="status">${esc(warning)}</p>
      ${councilCalendarSection()}
      <div data-follows></div>
      <details><summary>フォロー設定をリセット</summary><button type="button" data-reset>フォローと既読の設定を消去</button></details>
      ${location.hostname === "taku3516.github.io" ? '<p><a href="exports/shinagawa-updates.xml">サイト全体の更新RSSを購読</a></p>' : ""}
      <h2>フォロー対象の新着</h2><div class="civic-controls"><label><input type="checkbox" data-unread> 未読のみ</label></div>
      <div class="civic-stack" data-feed></div>`;
    const form = root.querySelector("form");
    const status = root.querySelector("[role=status]");
    const followed = root.querySelector("[data-follows]");
    const outlet = root.querySelector("[data-feed]");
    const save = () => {
      try { localStorage.setItem(key, JSON.stringify(state)); }
      catch (error) {
        console.warn("フォロー設定を保存できません。", error);
        status.textContent = "このブラウザに保存できません。ページを閉じるまで設定を保持します。";
      }
    };
    const render = () => {
      followed.innerHTML = list(state.follows.map((item, index) => `${esc(item.kind)} ／ ${esc(item.label)} <button type="button" data-remove="${index}">解除</button>`), "フォロー対象は未登録です。");
      const unread = root.querySelector("[data-unread]").checked;
      const rows = feed.filter(item => (!unread || !state.read.includes(item.id)) && state.follows.some(followed =>
        followed.kind === "議案" && followed.value.includes(":") && item.type === "議案" ? followed.value === item.id
          : matches([item.title, item.body], followed.label)));
      outlet.innerHTML = rows.slice(0, 60).map(item => `<article class="civic-card"><h3>${link(item.title, item.url)}</h3>
        <p>${esc(item.note)} ${esc(item.date || "未収録")}</p>
        <button type="button" data-read="${esc(item.id)}">${state.read.includes(item.id) ? "未読に戻す" : "既読にする"}</button></article>`).join("") || "<p>該当する新着はありません。</p>";
      const rss = root.querySelector("[data-rss]");
      if (rss) rss.onclick = () => {
        const xml = rows.map(item => {
          const url = new URL(item.url, "https://taku3516.github.io/shinagawa-gikai-db/");
          if (url.protocol !== "https:") return "";
          return `<item><title>${esc(item.title)}</title><link>${esc(url.href)}</link><guid isPermaLink="false">${esc(item.id)}</guid></item>`;
        }).join("");
        civic.download("shinagawa-follow.xml", '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>品川区議会DB フォロー中の新着</title><link>https://taku3516.github.io/shinagawa-gikai-db/</link><description>フォロー条件に一致したニュース・議案</description>' + xml + "</channel></rss>", "application/rss+xml");
      };
    };
    root.querySelector("[data-unread]").addEventListener("change", render);
    outlet.insertAdjacentHTML("beforebegin", '<p><button type="button" data-rss>該当する新着のRSSファイルを保存</button></p>');
    form.addEventListener("submit", event => {
      event.preventDefault();
      const kind = form.elements.kind.value;
      const label = form.elements.value.value.trim();
      const value = kind === "議案" && label === initialTitle ? initialKey : label;
      if (!label || !kinds.includes(kind)) return;
      if (!state.follows.some(item => item.kind === kind && item.value === value)) state.follows.push({ kind, value, label });
      status.textContent = label + "をフォローしています。";
      save();
      render();
    });
    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.hasAttribute("data-reset")) state = { follows: [], read: [] };
      else if (button.hasAttribute("data-remove")) state.follows.splice(Number(button.dataset.remove), 1);
      else if (button.hasAttribute("data-read")) {
        const id = button.dataset.read;
        state.read = state.read.includes(id) ? state.read.filter(value => value !== id) : state.read.concat(id);
      } else return;
      status.textContent = "フォロー設定を更新しました。";
      save();
      render();
      const replacement = [...outlet.querySelectorAll("[data-read]")].find(item => item.dataset.read === button.dataset.read);
      (replacement || form.querySelector("button")).focus();
    });
    render();
  }

  /** 西暦の年度を「令和6年度」の形にする。 @param {number} year @returns {string} */
  function fiscalLabel(year) {
    const [era, offset] = year >= 2019 ? ["令和", 2018] : ["平成", 1988];
    const number = year - offset;
    return `${era}${number === 1 ? "元" : number}年度`;
  }

  /** "2025-02-01" を「2025年2月1日」にする。 @param {string|null} iso @returns {string} */
  function jaDate(iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    return match ? `${match[1]}年${Number(match[2])}月${Number(match[3])}日` : "";
  }

  /**
   * 案件の状態を決める。結果公表ページがあれば「結果公表済み」、
   * 募集ページだけなら今日の日付と募集期間で「募集予定・募集中・結果公表待ち」に分ける。
   * @param {{status: string, start: string|null, end: string|null}} item @param {string} date
   * @returns {{key: string, label: string}}
   */
  function commentState(item, date) {
    if (item.status === "result") return { key: "result", label: "結果公表済み" };
    if (item.start && date < item.start) return { key: "upcoming", label: "募集予定" };
    if (!item.end || date <= item.end) return { key: "open", label: "募集中" };
    return { key: "waiting", label: "募集終了・結果公表待ち" };
  }

  /** @param {number|null} value @param {string} unit @returns {string} */
  function amount(value, unit) {
    return Number.isFinite(value) ? value.toLocaleString("ja-JP") + unit : "";
  }

  /** @param {object} item @param {{label: string}} state @param {Record<string, object[]>|null} council 委員会での報告（照合データ。読めなければ null） @param {Record<string, object[]>|null} jigyo この計画を挙げる事業（照合データ。読めなければ null） @returns {string} */
  function commentRow(item, state, council, jigyo) {
    const period = item.start ? `${jaDate(item.start)} 〜 ${jaDate(item.end)}` : jaDate(item.end) + "まで";
    const outcome = state.key === "result" ? amount(item.opinions, "件の意見") : (item.resultPlanned ? item.resultPlanned + "に結果公表予定" : "");
    // 区のサイトから消えた資料は保存版へ案内する。保存版も無い資料は名前だけ出す
    const docs = item.documents.map(doc => doc.url
      ? `${link(doc.label, doc.url)}（${esc(doc.kind)}${item.archive ? "・保存版" : ""}）`
      : `${esc(doc.label)}（${esc(doc.kind)}・区のサイトから削除され、保存版もありません）`);
    // 区のサイトから消えた案件ページは Web Archive の保存版へ案内する
    const pageLink = item.archive
      ? `${link("品川区の案件ページ（保存版）", item.url)}　<span class="civic-note">区のサイトからは削除されています。${esc(jaDate(item.archive.capturedAt))}に Web Archive が保存したものです。</span>`
      : link("品川区の案件ページ", item.url);
    // 委員会での報告（素案・パブコメ結果・策定）。照合データを読めなかったときは欄ごと出さない
    const reports = council ? (council[item.id] || []).map(entry =>
      `${esc(jaDate(entry.date))} ${esc(entry.committee)}：${link(entry.title, entry.url)}`) : null;
    const councilSection = reports === null ? "" : `<p class="label-heading">委員会での報告</p>${list(reports, "対応する委員会の議題は見つかっていません")}
        <p class="civic-note">件名と時期から自動で照合しています。リンク先は会議録のうち、その議題の質疑の始まりです（全文が未掲載の回は会議ページ）。</p>`;
    // この計画を根拠・目的に挙げる事業（事務事業評価シート）。照合データを読めなかったときは欄ごと出さない
    const projects = jigyo ? (jigyo[item.id] || []).map(entry =>
      `${link(entry.name, "jigyo.html?id=" + encodeURIComponent(entry.id))}（${esc(entry.section)}・評価シートの${esc(entry.field)}に記載／${esc(entry.years.join("・"))}評価）`) : null;
    const jigyoSection = projects === null ? "" : `<p class="label-heading">この計画を挙げている事業</p>${list(projects, "事務事業評価シートに、この計画名を挙げた事業は見つかっていません")}`;
    return `<article class="civic-result-row" id="pc-${esc(item.id)}">
      <h3>${link(item.title, item.url)}</h3>
      <p><span class="civic-result-row__result">${esc(state.label)}</span><br><span class="civic-note">${esc(period)}</span></p>
      <p>${esc(outcome)}${reports?.length ? `<br><span class="civic-note">委員会での報告 ${reports.length}件</span>` : ""}</p>
      <div class="civic-result-row__extra"><details><summary>案件番号${esc(item.id)}の詳細と資料（${docs.length}件）</summary>
        ${terms([
          ["募集期間", esc(period)],
          ["応募者数", esc(state.key === "result" ? amount(item.applicants, "人") : "結果の公表時に区が公表")],
          ["意見件数", esc(state.key === "result" ? amount(item.opinions, "件") : "結果の公表時に区が公表")],
          ["結果の公表", esc(state.key === "result" ? "公表済み" : item.resultPlanned ? item.resultPlanned + "の予定" : "")],
          ["担当課", esc(item.department)]
        ])}
        <p class="label-heading">区が公表した資料</p>${list(docs, "資料の掲載はありません")}
        ${councilSection}
        ${jigyoSection}
        <p>${pageLink}</p></details></div></article>`;
  }

  /**
   * しなトークの取り組みの実施状況。期間だけで決め、意見を受け付けているかは推測しない
   * （区は受付の締切をプロセスの期間ではなく段階の日程で示すため）。
   * @param {{start: string|null, end: string|null}} item @param {string} date @returns {string}
   */
  function talkState(item, date) {
    if (item.start && date < item.start) return "開始前";
    if (item.end && date > item.end) return "終了";
    return "実施中";
  }

  /** しなトークの取り組み1件。 @param {object} item @param {string} date @param {(item: object) => string} calendarLink @returns {string} */
  function talkRow(item, date, calendarLink) {
    const period = (from, to) => from || to ? `${jaDate(from) || "未定"} 〜 ${jaDate(to) || "未定"}` : "日程未定";
    const current = item.steps.find(step => step.active);
    const steps = item.steps.map(step => `${step.active ? "<strong>" : ""}${esc(step.title)}${step.active ? "（現在）</strong>" : ""}　<span class="civic-note">${esc(period(step.start, step.end))}</span>`);
    return `<article class="civic-result-row" id="talk-${esc(item.id)}">
      <h3>${link(item.title, item.url)}</h3>
      <p><span class="civic-talk__badge">しなトーク</span> <span class="civic-result-row__result">${esc(talkState(item, date))}</span><br><span class="civic-note">${esc(period(item.start, item.end))}</span></p>
      <p>${current ? `区が示している段階：${esc(current.title)}${current.end ? `（${esc(jaDate(current.end))}まで）` : ""}` : ""}${item.ways.length ? `<br><span class="civic-note">参加の方法：${esc(item.ways.join("・"))}</span>` : ""}</p>
      <div class="civic-result-row__extra"><details><summary>段階と日程（${steps.length}段階）</summary>
        ${item.subtitle ? `<p>${esc(item.subtitle)}</p>` : ""}${list(steps, "段階の掲載はありません")}
        <p>${link("しなトークの取り組みページ", item.url)}</p></details>${calendarLink(item) ? `<p>${calendarLink(item)}</p>` : ""}</div></article>`;
  }

  /**
   * 区の意見募集・結果で、パブコメとしなトークのどちらを表示するか。
   * 案件・取り組みへのリンク（#pc-・#talk-・#shinatalk）を ?kind= より優先する。
   * @param {string} search location.search @param {string} hash location.hash @returns {"pc"|"talk"}
   */
  function voiceSource(search, hash) {
    if (/^#(talk-|shinatalk$)/.test(hash)) return "talk";
    if (/^#pc-/.test(hash)) return "pc";
    return new URLSearchParams(search).get("kind") === "talk" ? "talk" : "pc";
  }

  /** しなトークの別枠。データが無ければ何も出さない。 @param {string} date @param {(item: object) => string} calendarLink @returns {string} */
  function talkSection(date, calendarLink) {
    const talk = window.SHINAGAWA_SHINATALK;
    if (!talk?.items?.length) return "";
    return `<section class="civic-card civic-talk" aria-labelledby="shinatalk"><h2 id="shinatalk">しなトーク（区のオンライン意見交換）</h2>
      <p>「しながわオープントーク（しなトーク）」は、品川区がテーマごとにアンケートや意見の投稿を募るオンラインの場です。<strong>パブリックコメント（意見公募手続）とは別の取り組み</strong>で、年度別の件数や応募者数の集計には含めていません。結果の公表の仕方は取り組みごとに異なります。</p>
      <p class="civic-note">${talk.items.length}件を収録（${esc(jaDate(talk.fetchedAt))}取得）。段階の名前と日程は、しなトークに区が掲載したものです。出典：${link(talk.source.label, talk.source.url)}</p>
      <div class="civic-results">${talk.items.map(item => talkRow(item, date, calendarLink)).join("")}</div></section>`;
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function voice(root) {
    // 委員会との照合・しなトークは補助の情報なので、読めなくても一覧は出す
    const [, councilLoad, jigyoLoad, talkLoad] = await Promise.allSettled([civic.loadScript("data/public-comments.js"),
      civic.loadScript("data/public-comment-council.js"), civic.loadScript("data/public-comment-jigyo.js"), civic.loadScript("data/shinatalk.js")]);
    if (!window.SHINAGAWA_PUBLIC_COMMENTS) throw new Error("区の意見募集のデータを読み込めませんでした。");
    if (councilLoad.status === "rejected") console.warn("委員会との照合データを読み込めませんでした", councilLoad.reason);
    if (jigyoLoad.status === "rejected") console.warn("事業ごとの記録との照合データを読み込めませんでした", jigyoLoad.reason);
    if (talkLoad.status === "rejected") console.warn("しなトークのデータを読み込めませんでした", talkLoad.reason);
    const council = window.SHINAGAWA_PUBLIC_COMMENT_COUNCIL?.items || null;
    const jigyo = window.SHINAGAWA_PUBLIC_COMMENT_JIGYO?.items || null;
    const pc = window.SHINAGAWA_PUBLIC_COMMENTS;
    const date = civic.today();
    const items = pc.items.map(item => ({ ...item, state: commentState(item, date) }));
    const years = [...new Set(items.map(item => item.fiscalYear))].sort((a, b) => b - a);
    const count = new Map(years.map(year => [year, items.filter(item => item.fiscalYear === year).length]));
    // 最初と最後の年度の間で、1件も収録していない年度（古い順）
    const gaps = years.length ? Array.from({ length: years[0] - years[years.length - 1] + 1 }, (_, index) => years[years.length - 1] + index)
      .filter(year => !count.has(year)) : [];
    const states = [["", "すべて"], ["open", "募集中"], ["waiting", "募集終了・結果公表待ち"], ["result", "結果公表済み"]];
    const query = new URLSearchParams(location.search);
    let year = Number(query.get("nendo")) || 0;
    if (!count.has(year)) year = 0;
    const openNow = items.filter(item => item.state.key === "open");
    // しなトークで、最初の段階がまだ終わっていない取り組み（カレンダーに入れる意味があるもの）
    const talkUpcoming = (window.SHINAGAWA_SHINATALK?.items || []).filter(item => item.steps[0]?.end && item.steps[0].end >= date);
    // 締切をカレンダーに入れるリンク。部品を読めなければリンクだけ出さない（一覧は出す）
    let calendarLink = () => "";
    let talkCalendarLink = () => "";
    if (openNow.length || talkUpcoming.length) {
      const loaded = await Promise.allSettled([civic.loadScript("events-ics.js"), civic.loadScript("public-comment-feed.js")]);
      const failed = loaded.find(result => result.status === "rejected");
      if (failed) console.warn("カレンダー用の部品を読み込めませんでした", failed.reason);
      else {
        const siteBase = new URL(".", location.href).href;
        const events = new Map(window.SHINAGAWA_PUBLIC_COMMENT_FEED.deadlineEvents(openNow, date, siteBase).map(event => [event.id, event]));
        calendarLink = item => {
          const event = events.get("public-comment-" + item.id);
          return event ? link("締切をGoogleカレンダーに追加", window.SHINAGAWA_EVENTS_ICS.googleCalendarUrl(event, null, siteBase)) : "";
        };
        // しなトークは締切ではなく「最初の段階の終了日」なので、リンクの文言もそう書く
        const talkEvents = new Map(window.SHINAGAWA_PUBLIC_COMMENT_FEED.talkDeadlineEvents(talkUpcoming, date, siteBase).map(event => [event.id, event]));
        talkCalendarLink = item => {
          const event = talkEvents.get("shinatalk-" + item.id);
          return event ? link(`「${item.steps[0].title}」の終了日をGoogleカレンダーに追加`, window.SHINAGAWA_EVENTS_ICS.googleCalendarUrl(event, null, siteBase)) : "";
        };
      }
    }
    // 購読用の .ics は公開時のビルドで作るので、公開サイトでだけ案内する
    const subscribe = location.hostname === "taku3516.github.io"
      ? `<p>${link("すべての締切をカレンダーで購読する（.ics）", "exports/shinagawa-public-comments.ics")}　<span class="civic-note">新しい意見募集が始まると自動で予定に加わります。しなトークの最初の段階の終了日も入ります。</span></p>` : "";

    const talk = talkSection(date, talkCalendarLink);
    // しなトークが読めなかったときは切り替えを出さず、パブコメだけを表示する
    let source = talk ? voiceSource(location.search, location.hash) : "pc";
    const sources = [["pc", "パブリックコメント", items.length], ["talk", "しなトーク", window.SHINAGAWA_SHINATALK?.items?.length || 0]];
    root.innerHTML = `<p>品川区が実施したパブリックコメント（意見公募手続）を年度ごとにまとめています。意見の提出方法と個人情報の取扱いは品川区の募集ページで確認できます。</p>
      ${talk ? `<p>区のオンライン意見交換の場「しなトーク」の取り組みは、パブリックコメントとは分けてまとめています。下の切り替えで<a href="#shinatalk">「しなトーク」</a>を選ぶと表示します。</p>` : ""}
      <p>意見募集は任意参加です。区民全体の世論を代表する調査とは性質が異なります。ご意見の要旨と区の考え方は、各案件の資料（区が公表したPDF）でご覧ください。</p>
      ${openNow.length ? `<section class="civic-card" aria-labelledby="pc-open"><h2 id="pc-open">いま意見を出せる案件</h2>
        ${list(openNow.map(item => `${link(item.title, item.url)}　<strong>${esc(jaDate(item.end))}まで</strong>${calendarLink(item) ? `<br>${calendarLink(item)}` : ""}`))}
        ${subscribe}</section>` : ""}
      ${talk ? `<div class="chips" role="group" aria-label="表示する意見募集">
        ${sources.map(([key, label, total]) => `<button type="button" data-source="${key}" aria-pressed="${key === source}">${esc(label)}<span class="chips__count">${total}件</span></button>`).join("")}
      </div>` : ""}
      <div data-source-panel="pc"${source === "pc" ? "" : " hidden"}>
      <h2>年度別の実施状況</h2>
      <p class="civic-note">${esc(fiscalLabel(years[years.length - 1]))}〜${esc(fiscalLabel(years[0]))}の${items.length}件を収録（${esc(jaDate(pc.fetchedAt))}取得）。${gaps.length ? `${esc(gaps.map(fiscalLabel).join("・"))}は収録していません（案件が無かった年度と、区のサイトにも保存版にも案件ページが残っていない年度です）。` : ""}出典：${link(pc.source.label, pc.source.url)}</p>
      ${items.some(item => item.archive) ? `<p class="civic-note">区のサイトから削除された年度の案件は、Web Archive の保存版から収録しています。</p>` : ""}
      <div class="chips" role="group" aria-label="表示する年度">
        ${[0, ...years].map(value => `<button type="button" data-nendo="${value}" aria-pressed="${value === year}">${esc(value ? fiscalLabel(value) : "すべての年度")}<span class="chips__count">${value ? count.get(value) : items.length}件</span></button>`).join("")}
      </div>
      <form class="civic-controls" role="search">${select("state", "状態", states, query.get("state") || "")}${input("q", "件名・担当課で探す", query.get("q") || "")}<button>絞り込む</button></form>
      <p role="status" data-summary></p><div data-list></div>
      </div>
      ${talk ? `<div data-source-panel="talk"${source === "talk" ? "" : " hidden"}>${talk}</div>` : ""}
      <h2>サイト独自の意見募集</h2><p>受付サービスの接続待ちです。</p>`;

    const form = root.querySelector("form");
    const outlet = root.querySelector("[data-list]");
    const summary = root.querySelector("[data-summary]");
    const render = () => {
      const fields = filters(form);
      const shown = items.filter(item => (!year || item.fiscalYear === year)
        && (!fields.get("state") || item.state.key === fields.get("state"))
        && matches([item.title, item.department, item.id], fields.get("q")));
      // 合計は件数が公表された案件（結果公表済み）だけで出す。未公表を0件と読ませない
      const totals = group => {
        const counted = group.filter(item => Number.isFinite(item.opinions));
        if (!counted.length) return "";
        const sum = key => counted.reduce((total, item) => total + (item[key] || 0), 0);
        return `結果公表済み${counted.length}件の応募者 計${amount(sum("applicants"), "人")}・意見 計${amount(sum("opinions"), "件")}`;
      };
      const overall = totals(shown);
      summary.textContent = `${year ? fiscalLabel(year) : "すべての年度"}：${shown.length}件` + (overall ? `（${overall}）` : "");
      outlet.innerHTML = shown.length ? years.filter(value => shown.some(item => item.fiscalYear === value)).map(value => {
        const group = shown.filter(item => item.fiscalYear === value);
        return `<section aria-labelledby="pc-year-${value}"><h2 id="pc-year-${value}">${esc(fiscalLabel(value))}（${group.length}件）</h2>
          ${totals(group) ? `<p class="civic-note">${esc(totals(group))}</p>` : ""}
          <div class="civic-results">${group.map(item => commentRow(item, item.state, council, jigyo)).join("")}</div></section>`;
      }).join("") : '<p class="civic-note">条件に合う案件はありません。</p>';
    };
    const saveQuery = () => {
      const url = new URL(location.href);
      const params = filters(form);
      if (year) params.set("nendo", String(year));
      if (source === "talk") params.set("kind", "talk");
      // 切り替えた後に読み込み直しても戻らないよう、もう一方を指す # は外す
      if (/^#(pc-|talk-|shinatalk$)/.test(url.hash) && voiceSource("", url.hash) !== source) url.hash = "";
      [...params.keys()].filter(key => !params.get(key)).forEach(key => params.delete(key));
      url.search = params.toString();
      history.replaceState(null, "", url);
    };
    root.querySelector("[aria-label='表示する年度']").addEventListener("click", event => {
      const button = event.target.closest("[data-nendo]");
      if (!button) return;
      year = Number(button.dataset.nendo);
      root.querySelectorAll("[data-nendo]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      saveQuery();
      render();
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      saveQuery();
      render();
    });
    /** パブコメ／しなトークを切り替える。 @param {"pc"|"talk"} next @returns {void} */
    const showSource = next => {
      source = next;
      root.querySelectorAll("[data-source]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.source === next)));
      root.querySelectorAll("[data-source-panel]").forEach(panel => { panel.hidden = panel.dataset.sourcePanel !== next; });
    };
    // 描画が非同期のため、#pc-案件番号 へのリンクは描画後に移動して詳細を開く
    // しなトーク（#shinatalk・#talk-識別子）は、隠れている枠を先に表示してから移動する
    // 「戻る」で # が消えたときも表示を URL に合わせ直す（URL と表示を食い違わせない）。移動だけを省く
    const jump = () => {
      if (talk) showSource(voiceSource(location.search, location.hash));
      if (!/^#(pc-|talk-|shinatalk$)/.test(location.hash)) return;
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      target.querySelector("details")?.setAttribute("open", "");
      target.scrollIntoView();
    };
    root.querySelector("[aria-label='表示する意見募集']")?.addEventListener("click", event => {
      const button = event.target.closest("[data-source]");
      if (!button) return;
      showSource(button.dataset.source);
      saveQuery();
    });
    window.addEventListener("hashchange", jump);
    render();
    jump();
    voiceDraft(root);
  }

  /** 端末内だけで使う意見の下書きフォーム。 @param {HTMLElement} root @returns {void} */
  function voiceDraft(root) {
    root.insertAdjacentHTML("beforeend", `
      <details><summary>意見を提出する前に端末で下書きを作る</summary>
      <form data-draft><div class="civic-controls">${select("stance", "意見の分類", ["期待", "懸念", "その他", "判断できない"])}</div>
        <label>意見 <textarea name="comment" rows="5" required maxlength="2000"></textarea></label>
        <p>氏名や連絡先は入力せずにお使いください。下書きは送信されません。</p>
        <button>下書きをテキストに保存</button></form></details>`);
    const form = root.querySelector("form[data-draft]");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const fields = filters(form);
      civic.download("shinagawa-voice-draft.txt", fields.get("stance") + "\n\n" + fields.get("comment"), "text/plain;charset=utf-8");
    });
  }

  window.SHINAGAWA_SERVICES = { exportsPage, statusPage, follow, voice, voiceSource };
})();
