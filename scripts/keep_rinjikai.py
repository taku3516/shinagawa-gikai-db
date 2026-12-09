"""年データを作り直すときに、臨時会の記録を残す。

臨時会は定例会の資料ページに無く、会議録全文から手で収録している。
定例会の資料から年データを組み直すと消えてしまうため、書き出す前に戻す。
"""
from __future__ import annotations


def keep_rinjikai(current: dict, data: dict) -> dict:
    """current にある臨時会の会議・議案・請願陳情・年の説明文を data に戻して返す。"""
    old = current.get("meetings") or []
    special = [m for m in old if m.get("type") == "臨時会"]
    if not special:
        return data
    ids = {m["id"] for m in special}

    meetings = [m for m in data.get("meetings") or [] if m["id"] not in ids]
    for meeting in special:
        # 元の並びで後ろにあった会議の直前へ戻す。無ければ末尾
        later = {m["id"] for m in old[old.index(meeting) + 1:]}
        at = next((i for i, m in enumerate(meetings) if m["id"] in later), len(meetings))
        meetings.insert(at, meeting)
    data["meetings"] = meetings

    order = {m["id"]: i for i, m in enumerate(meetings)}
    for key in ("bills", "petitions"):
        rows = [r for r in data.get(key) or [] if r.get("meetingId") not in ids]
        rows += [r for r in current.get(key) or [] if r.get("meetingId") in ids]
        # 並べ替えは安定なので、同じ会議の中の順番は変わらない
        data[key] = sorted(rows, key=lambda r: order.get(r.get("meetingId"), len(order)))

    if current.get("yearSummary"):
        data["yearSummary"] = current["yearSummary"]
    return data
