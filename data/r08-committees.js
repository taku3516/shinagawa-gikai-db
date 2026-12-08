/* 令和8年の全委員会 質問・答弁要約データ。scripts/prepare_committees.py で生成。 */
(() => {
  "use strict";
  const year = window.SHINAGAWA_DB && window.SHINAGAWA_DB.years && window.SHINAGAWA_DB.years.r08;
  if (!year) throw new Error("令和8年データの読み込み後に r08-committees.js を読み込んでください");
  year.updatedAt = "2026-11-29";
  year.committeeSessions = [];
  year.committeePending = [];
  year.committeeDataParts = ["r08-committees-part-01.js","r08-committees-part-02.js","r08-committees-part-03.js","r08-committees-part-04.js","r08-committees-part-05.js","r08-committees-part-06.js","r08-committees-part-07.js","r08-committees-part-08.js","r08-committees-part-09.js","r08-committees-part-10.js","r08-committees-part-11.js","r08-committees-part-12.js","r08-committees-part-13.js","r08-committees-part-14.js"];
  const committeeMeetings = [{"id":"r08-m11","monthLabel":"11月","name":"11月の委員会","summary":"2026年11月4日〜9日に開催された委員会9会議の会議録を掲載しています。","detailTitle":"令和8年 11月の委員会","detailLead":"公式会議録の全文を、要約せずそのまま掲載しています。正式会議録が公開される前の会議は、校正原稿から質問・答弁を抜き出して掲載しています。","events":[],"links":[{"type":"official","label":"公式の会議録検索","url":"https://gikai.city.shinagawa.tokyo.jp/search"}]}];
  const knownMeetingIds = new Set((year.meetings || []).map((meeting) => meeting.id));
  // 令和8年の会議は開催月の順に並んでいるので、末尾に足さず、開催月の位置に差し込む
  const startMonth = (meeting) => Number.parseInt(meeting.monthLabel, 10);
  const meetings = (year.meetings || []).slice();
  committeeMeetings.filter((meeting) => !knownMeetingIds.has(meeting.id)).forEach((meeting) => {
    const next = meetings.findIndex((other) => startMonth(other) > startMonth(meeting));
    meetings.splice(next < 0 ? meetings.length : next, 0, meeting);
  });
  year.meetings = meetings;
})();
