/*
 * 区議会の会期と日程（data/council-sessions.js）から、会期の進み具合と購読用の .ics を作る。
 *
 * 会期の表示（トップ・会議のまとめ）も、購読用の .ics（scripts/build_civic_feeds.mjs）も、
 * ここを通して同じデータを読む。進捗率は手で持たず、いつも日付から計算する。
 * 日付は日本時間の暦日（"2026-12-03"）。日数の数え方は civic-data.js の sessionProgress に合わせる。
 */
(() => {
  "use strict";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  /**
   * 今日の日付で、見せる会期と段階を決める。会期中の会期があればそれ、なければ次に始まる会期、
   * それも無ければ直近に閉会した会期。
   * @param {Array<{start: string, end: string}>} sessions @param {string} date
   * @returns {{session: object, phase: "upcoming"|"active"|"ended"}|null}
   */
  function pickSession(sessions, date) {
    const sorted = [...sessions].sort((a, b) => a.start.localeCompare(b.start));
    const active = sorted.find(item => item.start <= date && date <= item.end);
    if (active) return { session: active, phase: "active" };
    const next = sorted.find(item => item.start > date);
    if (next) return { session: next, phase: "upcoming" };
    const last = sorted.at(-1);
    return last ? { session: last, phase: "ended" } : null;
  }

  /**
   * 会議の指定がないときに見せる会議。今日までに始まった会期のうち、いちばん新しいもの
   * （会期中ならその会期になる）。その年の会議に当てはまる会期が無ければ null。
   * @param {Array<{id: string}>} meetings @param {Array<{id: string, start: string}>} sessions @param {string} date
   * @returns {string|null}
   */
  function defaultMeetingId(meetings, sessions, date) {
    const ids = new Set(meetings.map(item => item.id));
    const started = sessions
      .filter(item => ids.has(item.id) && item.start <= date)
      .sort((a, b) => a.start.localeCompare(b.start));
    return started.at(-1)?.id ?? null;
  }

  /**
   * 会期から決まらないときに見せる会議。ふつうは先頭の会議。
   * 年初の臨時会が先頭の年は、第1回定例会があればそちらを出す。会議が無ければ null。
   * @param {Array<{id: string, type?: string}>} meetings
   * @returns {string|null}
   */
  function fallbackMeetingId(meetings) {
    const [first] = meetings;
    if (!first) return null;
    const regular = first.type === "臨時会" ? meetings.find(item => item.id.endsWith("-1t")) : null;
    return (regular || first).id;
  }

  /**
   * 会期の日程を、済んだ・今日・これからに分ける（日付だけで決まる）。
   * @param {{events: Array<string[]>}} session @param {string} date
   * @returns {{past: string[][], today: string[][], upcoming: string[][]}}
   */
  function splitEvents(session, date) {
    const rows = [...session.events].sort((a, b) => a[0].localeCompare(b[0]) || (a[3] || "").localeCompare(b[3] || ""));
    return {
      past: rows.filter(row => row[0] < date),
      today: rows.filter(row => row[0] === date),
      upcoming: rows.filter(row => row[0] > date)
    };
  }

  /** @param {string[]} row @returns {string} */
  function eventRow(row) {
    const [day, label, kind, time] = row;
    const text = `${Number(day.slice(5, 7))}月${Number(day.slice(8, 10))}日`;
    return `<li><time datetime="${esc(day)}">${esc(text)}</time> ${time ? esc(time) + " " : ""}${esc(label)}<span class="civic-note">（${esc(kind)}）</span></li>`;
  }

  /** @param {string} title @param {string[][]} rows @param {boolean} [open] @returns {string} */
  function eventGroup(title, rows, open = false) {
    if (!rows.length) return "";
    return `<details${open ? " open" : ""}><summary>${esc(title)}（${rows.length}件）</summary><ul>${rows.map(eventRow).join("")}</ul></details>`;
  }

  /**
   * 会期の進み具合を表示する HTML。会期前は開会までの日数、会期中は経過率と日程の消化、閉会後は閉会の表示。
   * @param {object} session @param {string} date 今日（日本時間）
   * @param {{heading?: boolean}} [options] heading を false にすると、会期名の見出しを出さない（会議の見出しの下に置くとき）
   * @returns {string}
   */
  function renderSession(session, date, options = {}) {
    const info = window.SHINAGAWA_CIVIC.sessionProgress(session, date);
    const split = splitEvents(session, date);
    const total = session.events.length;
    let status = "";
    if (info.state === "upcoming") {
      status = `<p>開会まであと${info.daysUntil}日</p>`;
    } else if (info.state === "active") {
      status = `<p>会期${info.day}日目（全${info.duration}日）、あと${info.remaining}日</p>
        <progress value="${info.day}" max="${info.duration}" aria-label="予定会期の暦日の経過率"></progress>
        <p>予定会期の暦日の経過率 ${info.percent}%　日程は全${total}件のうち、済んだものが${split.past.length}件</p>`;
    } else {
      status = `<p>この会期は閉会しました（全${info.duration}日）。日程はすべて済んでいます。</p>`;
    }
    const heading = options.heading === false ? `<h3>会期の進み具合</h3>` : `<h2>${esc(session.name)}</h2>`;
    return `${heading}<p>${esc(session.start)} 〜 ${esc(session.end)}（公式予定）</p>
      <p><time datetime="${esc(date)}">${esc(date)}</time>（日本時間）</p>
      ${status}
      ${eventGroup("今日の日程", split.today, true)}
      ${eventGroup("これからの日程", split.upcoming, info.state !== "ended")}
      ${eventGroup("済んだ日程", split.past)}
      <p><a href="${esc(session.source.url)}">公式日程（${esc(session.source.label)}）</a> ／ <a href="gian.html">議案トラッカー</a></p>`;
  }

  const BUDGET_COMMITTEE = /^(予算|決算)特別委員会$/;
  // 会期の日程が「常任委員会」とまとめて書く5つの委員会
  const STANDING_COMMITTEES = new Set(["総務委員会", "区民委員会", "厚生委員会", "建設委員会", "文教委員会"]);

  /**
   * 委員会の名前を、会期の日程で使う総称にする。総称の無い委員会（議会運営委員会など）は名前のまま返す。
   * @param {string} title @returns {string}
   */
  function committeeLabel(title) {
    if (STANDING_COMMITTEES.has(title)) return "常任委員会";
    if (/特別委員会$/.test(title) && !BUDGET_COMMITTEE.test(title)) return "特別委員会";
    return title;
  }

  /**
   * 収集した委員会（data/events.js）に、会期の日程の開会時刻を付ける。委員会ページには時刻が載っていないため。
   * 同じ日に常任委員会と議会運営委員会が別の時刻で開かれることがあるので、日付と委員会の種類の両方が合う行だけを使う。
   * 合う行が無い・公式にも時刻が無い・時刻が1つに決まらないときは、時刻を付けず終日のままにする。
   * @param {object[]} committees @param {object[]} sessions
   * @returns {object[]} 元の予定は書き換えず、時刻を付けたものは写しを返す
   */
  function withSessionTimes(committees, sessions) {
    const rows = sessions.flatMap(session => session.events).filter(([, , kind]) => kind === "委員会");
    return committees.map(item => {
      if (item.startTime || item.dates.length !== 1) return item;
      const label = committeeLabel(item.title);
      const times = new Set(rows.filter(([day, name]) => day === item.dates[0] && name === label).map(([, , , time]) => time || ""));
      const [time] = times;
      if (times.size !== 1 || !time) return item;
      return { ...item, startTime: time, timeText: `${time}開会（会期の日程による）` };
    });
  }

  /**
   * 購読用の .ics（events-ics.js の buildCalendar）に渡せる予定にする。
   * 本会議と、予算・決算特別委員会は、会期の日程が持っている。そのほかの委員会は、区議会の委員会ページから
   * 集めた data/events.js が持っているので、その日に収集済みの委員会があれば、ここでは作らない（同じ予定が2回入らないようにする）。
   * 収集済みの委員会が1件もない日（まだ掲載されていない先の日程）だけ、会期の日程の行（「常任委員会」などの総称）で補う。
   * 会期側の名前は総称で、収集側は個別の委員会名なので、名前では照合せず日付で見分ける。
   * @param {object[]} sessions @param {string} siteBase
   * @param {{has: function(string): boolean}} [collectedDays] 収集済みの委員会がある日（YYYY-MM-DD）。渡さなければ委員会は補わない
   * @returns {object[]}
   */
  function plenaryEvents(sessions, siteBase, collectedDays) {
    const rows = [];
    const used = new Map();
    for (const session of sessions) {
      for (const [day, label, kind, time] of session.events) {
        const plenary = kind === "本会議";
        const budget = BUDGET_COMMITTEE.test(label);
        const supplement = !plenary && !budget && collectedDays && typeof collectedDays.has === "function" && !collectedDays.has(day);
        if (!plenary && !budget && !supplement) continue;
        const heading = plenary ? (label === "本会議" ? "本会議" : `本会議（${label}）`) : label;
        // 同じ日に同じ種別が2行あるときは、2行目から番号を付ける（1行目のIDは変えない。購読中の予定が二重にならないように）
        const id = `council-${plenary ? "plenary" : budget ? "budget" : "committee"}-${session.id}-${day.replace(/-/g, "")}`;
        const count = (used.get(id) || 0) + 1;
        used.set(id, count);
        rows.push({
          id: count > 1 ? `${id}-${count}` : id,
          title: `${session.name} ${heading}`, summary: plenary && label !== "本会議" ? label : `${session.name}の${plenary ? "本会議" : label}${supplement ? "（会期の日程による。個別の委員会は掲載され次第、委員会ページで確認できます）" : ""}`,
          url: session.source.url, source: "品川区議会 区議会の日程", sourceId: "council-schedule",
          category: "区議会", dates: [day], startTime: time || "", endTime: "", timeText: time ? `${time}開会` : "",
          place: plenary ? "議場" : "", application: "", deadline: "", periods: [], confidence: "published"
        });
      }
    }
    return rows;
  }

  window.SHINAGAWA_COUNCIL = { pickSession, defaultMeetingId, fallbackMeetingId, splitEvents, renderSession, plenaryEvents, withSessionTimes };
})();
