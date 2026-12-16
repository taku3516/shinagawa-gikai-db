// 区議会の会期と日程（data/council-sessions.js）から、会期の進み具合と購読用の .ics を作る処理を確かめる。
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, mkdirSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

const context = createContext({ window: {}, URLSearchParams, TextEncoder });
const load = path => runInContext(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), context, { filename: path });
for (const path of ["data/site.js", "civic-data.js", "events-ics.js", "data/council-sessions.js", "council-schedule.js", "data/events.js", "data/r08.js"]) load(path);
// vm の中で作った値は別の realm なので、比べる前に JSON で通常の値へ直す
const plain = value => JSON.parse(JSON.stringify(value));
const { SHINAGAWA_COUNCIL_SESSIONS: { sessions }, SHINAGAWA_COUNCIL: council, SHINAGAWA_EVENTS_ICS: ics, SHINAGAWA_EVENTS: events } = context.window;
const r08 = context.window.SHINAGAWA_DB.years.r08;
const BASE = "https://taku3516.github.io/shinagawa-gikai-db/";

test("会期前・会期中・閉会後で、表示する会期と段階が切り替わる", () => {
  const pick = date => { const result = council.pickSession(plain(sessions), date); return result && [result.session.id, result.phase]; };
  assert.deepEqual(pick("2026-02-01"), ["r08-1t", "upcoming"], "最初の会期の前は、その会期の開会待ち");
  assert.deepEqual(pick("2026-02-18"), ["r08-1t", "active"], "開会日から会期中");
  assert.deepEqual(pick("2026-03-27"), ["r08-1t", "active"], "閉会日まで会期中");
  assert.deepEqual(pick("2026-04-10"), ["r08-1r", "upcoming"], "会期の合間は、次の会期の開会待ち");
  assert.deepEqual(pick("2026-12-07"), ["r08-4t", "active"]);
  assert.deepEqual(pick("2026-12-17"), ["r08-4t", "active"]);
  assert.deepEqual(pick("2026-12-18"), ["r08-4t", "ended"], "最後の会期のあとは、直近の閉会した会期");
  assert.equal(council.pickSession([], "2026-12-07"), null);
});

test("日程は、済んだもの・今日・これからに分け、日付で決まる（手入力の進捗はない）", () => {
  const session = plain(sessions.find(item => item.id === "r08-4t"));
  const split = date => { const result = council.splitEvents(session, date); return [result.past.length, result.today.length, result.upcoming.length]; };
  assert.deepEqual(split("2026-12-01"), [0, 0, 11]);
  assert.deepEqual(split("2026-12-07"), [3, 1, 7], "12/7は常任委員会がある日");
  assert.deepEqual(split("2026-12-08"), [4, 3, 4], "12/8は常任委員会と、追加された議会運営委員会・本会議がある日");
  assert.deepEqual(split("2026-12-18"), [11, 0, 0]);
  for (const key of ["progress", "percent", "done"]) assert.ok(!(key in session), `${key} を手で持たない`);
});

test("会期の開始・終了は、その会期の最初と最後の本会議の日と一致する", () => {
  for (const session of sessions) {
    const plenary = session.events.filter(row => row[2] === "本会議").map(row => row[0]).sort();
    assert.equal(session.start, plenary[0], session.id);
    assert.equal(session.end, plenary.at(-1), session.id);
    assert.ok(session.events.every(row => /^\d{4}-\d{2}-\d{2}$/.test(row[0]) && ["本会議", "委員会"].includes(row[2]) && /^(\d{2}:\d{2})?$/.test(row[3])), session.id);
    assert.ok(session.source.url.startsWith("https://gikai.city.shinagawa.tokyo.jp/schedule/"), session.id);
  }
});

test("年データの会議の日付と、会期データが食い違わない（二重管理を防ぐ）", () => {
  const dateOf = text => { const m = /^(\d+)月(\d+)日$/.exec(text); return m && `2026-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`; };
  for (const session of sessions) {
    const meeting = r08.meetings.find(item => item.id === session.id);
    assert.ok(meeting, `${session.id} が年データにある`);
    assert.equal(meeting.name, session.name);
    for (const event of meeting.events || []) {
      const day = dateOf(event.date);
      if (day) assert.ok(session.events.some(row => row[0] === day), `${session.id} ${event.date} ${event.title}`);
    }
  }
  // 委員会は区議会の委員会ページから集めた events.js と日付が合う（収集の範囲に入る日だけ）
  const committeeDays = new Set(events.events.filter(item => item.sourceId === "gikai-committee").flatMap(item => item.dates));
  const first = [...committeeDays].sort()[0];
  for (const session of sessions) {
    for (const [day, label, kind] of session.events) {
      // 予算・決算特別委員会は収集していないので、会期の日程から .ics に入れる（council-schedule.js）
      if (kind === "委員会" && !/^(予算|決算)特別委員会$/.test(label) && day >= first && day <= "2026-12-08") assert.ok(committeeDays.has(day), `${session.id} ${day} ${label}`);
    }
  }
});

test("本会議の日程が、時刻つきの .ics の予定になる", () => {
  const plenary = plain(council.plenaryEvents(plain(sessions), BASE));
  const sessionRows = sessions.flatMap(session => session.events.filter(row => row[2] === "本会議" || /^(予算|決算)特別委員会$/.test(row[1])));
  assert.equal(plenary.length, sessionRows.length, "本会議と予算・決算特別委員会");
  assert.ok(plenary.some(event => event.title === "令和8年第3回定例会 決算特別委員会" && event.dates[0] === "2026-10-02" && event.startTime === "09:30"));
  const dec3 = plenary.find(event => event.dates[0] === "2026-12-03");
  assert.equal(dec3.title, "令和8年第4回定例会 本会議（一般質問）");
  assert.equal(dec3.startTime, "13:00");
  assert.equal(dec3.url, "https://gikai.city.shinagawa.tokyo.jp/schedule/20843.html");
  assert.equal(new Set(plenary.map(event => event.id)).size, plenary.length, "予定ごとに別のIDにする");
  const text = ics.buildCalendar(plenary, "品川区議会の日程", "説明", BASE, new Date(Date.UTC(2026, 11, 7)));
  assert.match(text, /DTSTART;TZID=Asia\/Tokyo:20261203T130000/);
  assert.match(text, /DTSTART;TZID=Asia\/Tokyo:20260218T130000/);
  assert.equal(text.split("BEGIN:VEVENT").length - 1, plenary.length);
});

test("公開ビルドが作る区議会の .ics は、本会議と委員会を両方含み、日付が元データと合う", () => {
  const out = mkdtempSync(join(tmpdir(), "council-ics-"));
  for (const dir of ["data", "exports"]) mkdirSync(join(out, dir));
  const run = spawnSync("node", [new URL("build_civic_feeds.mjs", import.meta.url).pathname, out], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  assert.ok(readdirSync(join(out, "exports")).includes("shinagawa-gikai.ics"));
  const text = readFileSync(join(out, "exports", "shinagawa-gikai.ics"), "utf8");
  const committees = events.events.filter(item => item.sourceId === "gikai-committee");
  const ownRows = sessions.flatMap(session => session.events.filter(row => row[2] === "本会議" || /^(予算|決算)特別委員会$/.test(row[1]))).length;
  // 収集済みの委員会が無い日の委員会行は、会期の日程で補う。収集は毎日進むので、どの日が補完の側かは決め打ちしない
  const collected = new Set(committees.flatMap(item => item.dates));
  const supplemented = sessions.flatMap(session => session.events.filter(row => row[2] === "委員会" && !/^(予算|決算)特別委員会$/.test(row[1]) && !collected.has(row[0])));
  assert.ok(supplemented.length > 0, "補完される委員会行がある");
  assert.equal(text.split("BEGIN:VEVENT").length - 1, ownRows + committees.length + supplemented.length, "本会議・予算決算特別委員会＋収集済みの委員会＋補完した委員会");
  for (const [day, label, , time] of supplemented) {
    const start = time ? `DTSTART;TZID=Asia/Tokyo:${day.replace(/-/g, "")}T${time.replace(":", "")}00` : `DTSTART;VALUE=DATE:${day.replace(/-/g, "")}`;
    assert.ok(text.includes(start), `補完した ${day} ${label} が入る`);
  }
  // 収集の前は会期の日程の行から、収集の後は収集した委員会に会期の時刻を付けて入るので、どちらでも時刻つきになる
  assert.match(text, /DTSTART;TZID=Asia\/Tokyo:20261216T103000/, "12/16 の議会運営委員会が時刻つきで入る");
  // 収集した委員会は、時刻が付くものは時刻つき、付かないものは終日の予定になる
  const starts = new Map(text.split("BEGIN:VEVENT").slice(1).map(block => [/^UID:([^\r\n]+)/m.exec(block)[1], /^DTSTART[^:]*:([^\r\n]+)/m.exec(block)[1]]));
  const timed = plain(council.withSessionTimes(plain(committees), plain(sessions)));
  assert.ok(timed.some(item => item.startTime), "時刻の付く委員会がある");
  for (const item of timed) {
    const day = item.dates[0].replace(/-/g, "");
    const expected = item.startTime ? `${day}T${item.startTime.replace(":", "")}00` : day;
    assert.equal(starts.get(`${item.id}-${day}@shinagawa-gikai-db`), expected, `${item.dates[0]} ${item.title}`);
  }
  assert.match(text, /SUMMARY:令和8年第4回定例会 本会議（委員長報告・表決）/);
  assert.match(text, /X-WR-CALNAME:品川区議会の日程（本会議・委員会）/);
  // 同じ予定が2回入らない（IDが重ならない）
  const uids = [...text.matchAll(/^UID:(.+)$/gm)].map(match => match[1]);
  assert.equal(new Set(uids).size, uids.length);
});

test("収集済みの委員会がある日は、会期の日程から委員会を重ねて作らない", () => {
  const rows = plain(council.plenaryEvents(plain(sessions), BASE, new Set(["2026-12-09"])));
  assert.ok(!rows.some(event => event.dates[0] === "2026-12-09" && /committee/.test(event.id)), "12/9 は収集済み扱いなので作らない");
  assert.ok(rows.some(event => event.dates[0] === "2026-12-10" && /committee/.test(event.id)), "12/10 は補う");
  assert.ok(rows.some(event => event.dates[0] === "2026-12-16" && event.startTime === "10:30" && /committee/.test(event.id)), "12/16 は会期の日程の時刻つきで補う");
  const none = plain(council.plenaryEvents(plain(sessions), BASE));
  assert.ok(!none.some(event => /committee/.test(event.id)), "収集済みの日付を渡さなければ委員会は補わない");
});

test("同じ日に補う委員会が2つあっても、予定のIDは重ならない", () => {
  const rows = plain(council.plenaryEvents(plain(sessions), BASE, new Set()));
  const day = rows.filter(event => event.dates[0] === "2026-12-08" && /committee/.test(event.id));
  assert.deepEqual(day.map(event => event.startTime), ["10:00", "12:45"]);
  assert.equal(new Set(rows.map(event => event.id)).size, rows.length);
  assert.equal(day[0].id, "council-committee-r08-4t-20261208", "1件目のIDは変えない（購読中の予定が二重にならないように）");
});

test("収集した委員会に、会期の日程の開会時刻を付ける（日付と委員会の種類が合う行だけ）", () => {
  const session = events => [{ id: "t", name: "試験", start: "2030-01-01", end: "2030-01-31", source: { url: "" }, events }];
  const item = (title, day, startTime = "") => ({ id: `${title}${day}`, title, dates: [day], startTime, timeText: startTime });
  const time = (title, day, rows, startTime) => {
    const [result] = plain(council.withSessionTimes([item(title, day, startTime)], session(rows)));
    return [result.startTime, result.timeText];
  };
  const standing = ["2030-01-08", "常任委員会", "委員会", "10:00"], unei = ["2030-01-08", "議会運営委員会", "委員会", "12:45"];
  const special = ["2030-01-09", "特別委員会", "委員会", "10:00"], budget = ["2030-01-10", "予算特別委員会", "委員会", "09:30"];
  for (const title of ["総務委員会", "区民委員会", "厚生委員会", "建設委員会", "文教委員会"]) {
    assert.deepEqual(time(title, "2030-01-08", [standing, unei]), ["10:00", "10:00開会（会期の日程による）"], title);
  }
  assert.equal(time("議会運営委員会", "2030-01-08", [standing, unei])[0], "12:45");
  assert.equal(time("SDGs推進特別委員会", "2030-01-09", [special])[0], "10:00");
  // 合う行が無い・時刻が空・決められないときは、推測で埋めない
  assert.deepEqual(time("議会運営委員会", "2030-01-08", [standing]), ["", ""], "常任委員会の時刻を流用しない");
  assert.deepEqual(time("総務委員会", "2030-01-20", [standing]), ["", ""], "日程に無い日");
  assert.deepEqual(time("SDGs推進特別委員会", "2030-01-10", [budget]), ["", ""], "予算特別委員会の時刻を流用しない");
  assert.deepEqual(time("議会運営委員会", "2030-01-08", [["2030-01-08", "議会運営委員会", "委員会", ""]]), ["", ""], "公式にも時刻が無い");
  assert.deepEqual(time("総務委員会", "2030-01-08", [standing, ["2030-01-08", "常任委員会", "委員会", "13:00"]]), ["", ""], "時刻が2通りある");
  assert.deepEqual(time("総務委員会", "2030-01-08", [["2030-01-08", "総務委員会", "本会議", "13:00"]]), ["", ""], "本会議の行は見ない");
  assert.deepEqual(time("名前の分からない委員会", "2030-01-08", [standing]), ["", ""], "種類が分からない委員会");
  assert.equal(time("総務委員会", "2030-01-08", [standing], "11:00")[0], "11:00", "すでに時刻があれば変えない");
  // 元のデータは書き換えない
  const source = item("総務委員会", "2030-01-08");
  council.withSessionTimes([source], session([standing]));
  assert.equal(source.startTime, "");
});

test("実データ：会期の日程に時刻がある日の委員会は、すべて時刻つきになる", () => {
  const committees = plain(events.events.filter(item => item.sourceId === "gikai-committee"));
  const timed = plain(council.withSessionTimes(committees, plain(sessions)));
  assert.equal(timed.length, committees.length);
  const scheduled = new Set(sessions.flatMap(session => session.events.filter(row => row[2] === "委員会" && row[3] && !/^(予算|決算)特別委員会$/.test(row[1])).map(row => row[0])));
  for (const item of timed) {
    if (scheduled.has(item.dates[0])) assert.match(item.startTime, /^\d{2}:\d{2}$/, `${item.dates[0]} ${item.title}`);
    else assert.equal(item.startTime, "", `${item.dates[0]} ${item.title} は会期の日程に無い`);
  }
});

test("会議の指定がないときは、開催中の会期、無ければ直近に始まった会期を選ぶ", () => {
  const meetings = [{ id: "r08-m01" }, ...plain(sessions).map(item => ({ id: item.id }))];
  const pick = date => council.defaultMeetingId(meetings, plain(sessions), date);
  assert.equal(pick("2026-02-17"), null, "最初の会期の前は決めない（先頭の会議のまま）");
  assert.equal(pick("2026-02-18"), "r08-1t");
  assert.equal(pick("2026-04-10"), "r08-1t", "会期の合間は、直前に始まった会期");
  assert.equal(pick("2026-12-08"), "r08-4t");
  assert.equal(pick("2027-01-05"), "r08-4t", "閉会後も、直近の会期");
  assert.equal(council.defaultMeetingId([{ id: "r07-1t" }], plain(sessions), "2026-12-08"), null, "その年の会議に無い会期は選ばない");
  assert.equal(council.defaultMeetingId(meetings, [], "2026-12-08"), null);
});

test("会期で決まらない年は先頭の会議。年初の臨時会が先頭なら、第1回定例会を出す", () => {
  const pick = meetings => council.fallbackMeetingId(meetings);
  const regular = { id: "h21-1t", type: "定例会" };
  assert.equal(pick([{ id: "h21-1r", type: "臨時会" }, regular]), "h21-1t");
  assert.equal(pick([regular, { id: "h21-2r", type: "臨時会" }]), "h21-1t");
  assert.equal(pick([{ id: "h13-1r", type: "臨時会" }, { id: "h13-2t", type: "定例会" }]), "h13-1r", "第1回定例会が無い年は先頭");
  assert.equal(pick([{ id: "r08-m01" }, { id: "r08-1t", type: "定例会" }]), "r08-m01", "臨時会でない先頭はそのまま");
  assert.equal(pick([]), null);
  const html = readFileSync(new URL("../kaigi.html", import.meta.url), "utf8");
  assert.match(html, /SHINAGAWA_COUNCIL\.fallbackMeetingId\(/);
});

test("会議のまとめは、会議の指定がないとき、開催中の会期を選ぶ", () => {
  const html = readFileSync(new URL("../kaigi.html", import.meta.url), "utf8");
  assert.match(html, /SHINAGAWA_COUNCIL\.defaultMeetingId\(/);
});

test("令和8年の会議は、委員会を足したあとも開催月の順に並ぶ", () => {
  load("data/r08-complete.js");
  load("data/r08-committees.js");
  const months = plain(r08.meetings).map(item => Number.parseInt(item.monthLabel, 10));
  assert.deepEqual(months, [...months].sort((a, b) => a - b));
  const ids = plain(r08.meetings).map(item => item.id);
  assert.equal(ids.indexOf("r08-m11") + 1, ids.indexOf("r08-4t"), "11月の委員会は第4回定例会の前");
});
