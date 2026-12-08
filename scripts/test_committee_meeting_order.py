"""委員会データが年データへ会議を足すときの並びを確かめる。

令和8年は開催月の順に並んでいるので月の位置に差し込み、令和7年以前は
「定例会・臨時会のあとに委員会」の並びを変えない。
"""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import prepare_committees as pc  # noqa: E402


def merged_ids(payload: str, year_id: str, base: list[dict]) -> list[str]:
    """生成したJavaScriptを実行し、会議IDの並びを返す。"""
    script = (
        f"global.window={{SHINAGAWA_DB:{{years:{{{year_id}:{{meetings:{json.dumps(base)}}}}}}}}};"
        f"{payload};"
        f"console.log(JSON.stringify(window.SHINAGAWA_DB.years.{year_id}.meetings.map((m)=>m.id)))"
    )
    result = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True)
    return json.loads(result.stdout)


def shell(meeting_id: str, month_label: str) -> dict:
    return {"id": meeting_id, "monthLabel": month_label}


class MeetingOrderTest(unittest.TestCase):
    def tearDown(self) -> None:
        pc.configure_year(2026)

    def test_r08_inserts_by_month(self) -> None:
        pc.configure_year(2026)
        base = [shell("r08-m01", "1月"), shell("r08-3t", "9月〜10月"), shell("r08-4t", "12月")]
        added = [shell("r08-m11", "11月"), shell("r08-3t", "9月〜10月")]
        self.assertEqual(
            merged_ids(pc.js_payload([], [], added), "r08", base),
            ["r08-m01", "r08-3t", "r08-m11", "r08-4t"],
        )

    def test_past_year_appends(self) -> None:
        pc.configure_year(2025)
        base = [shell("r07-1t", "2月〜3月"), shell("r07-4t", "11月〜12月")]
        added = [shell("r07-cm01", "1月")]
        self.assertEqual(
            merged_ids(pc.js_payload([], [], added), "r07", base),
            ["r07-1t", "r07-4t", "r07-cm01"],
        )

    def test_committed_file_matches_generator(self) -> None:
        """手で直した data/r08-committees.js が、生成の形とずれないようにする。"""
        pc.configure_year(2026)
        marker = "  const knownMeetingIds"
        generated = pc.js_payload([], [], [])
        committed = (Path(__file__).resolve().parents[1] / "data" / "r08-committees.js").read_text(encoding="utf-8")
        self.assertEqual(committed[committed.index(marker):], generated[generated.index(marker):])


class MeetingAssignmentTest(unittest.TestCase):
    def tearDown(self) -> None:
        pc.configure_year(2026)

    def test_r08_december_belongs_to_fourth_session(self) -> None:
        pc.configure_year(2026)
        for day in ("2026-12-02", "2026-12-07", "2026-12-16"):
            self.assertEqual(pc.meeting_id_for(day, "総務委員会"), "r08-4t", day)
        # 前後の月の振り分けは変えない
        self.assertEqual(pc.meeting_id_for("2026-10-22", "総務委員会"), "r08-3t")
        self.assertEqual(pc.meeting_id_for("2026-11-09", "総務委員会"), "r08-m11")

    def test_past_year_december_stays_monthly(self) -> None:
        pc.configure_year(2025)
        self.assertEqual(pc.meeting_id_for("2025-12-05", "総務委員会"), "r07-cm12")

    def test_r08_second_session_includes_late_june(self) -> None:
        pc.configure_year(2026)
        for day in ("2026-06-24", "2026-06-29", "2026-06-30", "2026-07-09"):
            self.assertEqual(pc.meeting_id_for(day, "総務委員会"), "r08-2t", day)
        # 前後の区切りは変えない
        self.assertEqual(pc.meeting_id_for("2026-06-12", "総務委員会"), "r08-m06")
        self.assertEqual(pc.meeting_id_for("2026-07-27", "総務委員会"), "r08-m0708")

    def test_committed_r08_sessions_match_generator(self) -> None:
        """掲載中の委員会の振り分け先が、生成の判定とずれないようにする。"""
        pc.configure_year(2026)
        script = (
            "const fs=require('fs');const year={meetings:[]};"
            "global.window={SHINAGAWA_DB:{years:{r08:year}}};"
            "const run=(n)=>eval(fs.readFileSync('data/'+n,'utf8'));"
            "run('r08-committees.js');year.committeeDataParts.forEach(run);"
            "console.log(JSON.stringify(year.committeeSessions.map("
            "(s)=>[s.dateIso,s.committee,s.meetingId])))"
        )
        root = Path(__file__).resolve().parents[1]
        result = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True, cwd=root)
        rows = json.loads(result.stdout)
        self.assertTrue(rows)
        wrong = [row for row in rows if pc.meeting_id_for(row[0], row[1]) != row[2]]
        self.assertEqual(wrong, [])


if __name__ == "__main__":
    unittest.main()
