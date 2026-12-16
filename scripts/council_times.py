#!/usr/bin/env python3
"""区議会の委員会の予定に、会期の日程の開会時刻を付ける。

委員会ページ（「予定・結果」の表）には開催日と付議事件だけがあり、時刻が載っていない。
時刻は会期の日程にあり、data/council-sessions.js が持っている。収集のたびに
（collect_events.py）ここを通して data/events.js に入れるので、イベントの画面にも、
購読用の .ics（イベント全体・区議会の日程）にも、同じ時刻が出る。
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SESSIONS = ROOT / "data" / "council-sessions.js"
COMMITTEE_SOURCE = "gikai-committee"

# 会期の日程が「常任委員会」とまとめて書く5つの委員会
STANDING_COMMITTEES = {"総務委員会", "区民委員会", "厚生委員会", "建設委員会", "文教委員会"}
BUDGET_COMMITTEES = {"予算特別委員会", "決算特別委員会"}

# 委員会ページではなく会期の日程から付けた時刻だと分かるようにする印。
# 付け直すときに、収集元が持っていた時刻と見分けるのにも使う。
SESSION_NOTE = "（会期の日程による）"

# 会期の日程の1行。[日付, 内容, 種別, 開会時刻]
_ROW = re.compile(r'\["(\d{4}-\d{2}-\d{2})",\s*"([^"]+)",\s*"(本会議|委員会)",\s*"(\d{2}:\d{2}|)"\]')

SessionRow = tuple  # (日付, 内容, 種別, 開会時刻)


def read_session_rows(path: Path = DEFAULT_SESSIONS) -> list[SessionRow]:
    """会期の日程の行を読む。JSONではない（キーに引用符が無い）ので、行の形だけを拾う。

    書き方が変わって読めない行が出たら、黙って飛ばさず ValueError にする。
    飛ばすと、その日の委員会だけ時刻が消えても気づけない。
    """
    text = path.read_text(encoding="utf-8")
    rows = [match.groups() for match in _ROW.finditer(text)]
    expected = text.count('["')
    if not rows or len(rows) != expected:
        raise ValueError(f"{path.name} の {expected} 行のうち {len(rows)} 行しか読めません")
    return rows


def committee_label(title: str) -> str:
    """委員会の名前を、会期の日程で使う総称にする。総称の無い委員会は名前のまま返す。"""
    if title in STANDING_COMMITTEES:
        return "常任委員会"
    if title.endswith("特別委員会") and title not in BUDGET_COMMITTEES:
        return "特別委員会"
    return title


def session_time(title: str, day: str, rows: list[SessionRow]) -> str:
    """その日のその委員会の開会時刻。決められないときは空文字。

    同じ日に常任委員会と議会運営委員会が別の時刻で開かれることがあるので、
    日付と委員会の種類の両方が合う行だけを見る。公式にも時刻が無い行や、
    時刻が2通りある日は、推測で選ばない。
    """
    label = committee_label(title)
    times = {
        time for row_day, name, kind, time in rows
        if kind == "委員会" and row_day == day and name == label
    }
    return times.pop() if len(times) == 1 else ""


def with_session_times(events: list[dict], rows: list[SessionRow]) -> list[dict]:
    """区議会の委員会に開会時刻を付けた一覧を返す。渡した予定は書き換えない。

    前にここで付けた時刻は、会期の日程が変わっていれば付け直す。
    """
    result = []
    for event in events:
        own_time = event.get("startTime") and not str(event.get("timeText") or "").endswith(SESSION_NOTE)
        if event.get("sourceId") != COMMITTEE_SOURCE or own_time or len(event.get("dates") or []) != 1:
            result.append(event)
            continue
        time = session_time(event.get("title", ""), event["dates"][0], rows)
        result.append({**event, "startTime": time, "timeText": f"{time}開会{SESSION_NOTE}" if time else ""})
    return result
