#!/usr/bin/env python3
"""収集した委員会に、会期の日程の開会時刻を付ける処理の検査。"""

from __future__ import annotations

import io
import json
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))

import collect_events  # noqa: E402
import council_times  # noqa: E402

DAY = "2030-01-08"
STANDING = (DAY, "常任委員会", "委員会", "10:00")
STEERING = (DAY, "議会運営委員会", "委員会", "12:45")
SPECIAL = (DAY, "特別委員会", "委員会", "10:00")
BUDGET = (DAY, "予算特別委員会", "委員会", "09:30")


def committee(title: str, day: str = DAY, **extra: str) -> dict:
    """委員会ページから集めた形の予定を作る（時刻は空）。"""
    return {
        "id": f"{title}{day}", "title": title, "sourceId": "gikai-committee",
        "dates": [day], "startTime": "", "endTime": "", "timeText": "", **extra,
    }


def timed(event: dict, *rows: tuple[str, str, str, str]) -> tuple[str, str]:
    """1件に時刻を付けた結果の（開会時刻, 時刻の説明）を返す。"""
    [result] = council_times.with_session_times([event], list(rows))
    return result["startTime"], result["timeText"]


class WithSessionTimesTest(unittest.TestCase):
    def test_常任委員会の時刻を5つの委員会に付ける(self) -> None:
        for title in ("総務委員会", "区民委員会", "厚生委員会", "建設委員会", "文教委員会"):
            self.assertEqual(
                timed(committee(title), STANDING, STEERING),
                ("10:00", "10:00開会（会期の日程による）"), title)

    def test_同じ日でも種類ごとに自分の時刻を使う(self) -> None:
        self.assertEqual(timed(committee("議会運営委員会"), STANDING, STEERING)[0], "12:45")
        self.assertEqual(timed(committee("SDGs推進特別委員会"), STEERING, SPECIAL)[0], "10:00")
        self.assertEqual(timed(committee("予算特別委員会"), SPECIAL, BUDGET)[0], "09:30")

    def test_決められないときは終日のままにする(self) -> None:
        cases = [
            ("ほかの種類の時刻は使わない", committee("議会運営委員会"), [STANDING]),
            ("予算特別委員会の時刻は使わない", committee("SDGs推進特別委員会"), [BUDGET]),
            ("日程に無い日", committee("総務委員会", "2030-01-20"), [STANDING]),
            ("公式にも時刻が無い", committee("議会運営委員会"), [(DAY, "議会運営委員会", "委員会", "")]),
            ("時刻が2通りある", committee("総務委員会"), [STANDING, (DAY, "常任委員会", "委員会", "13:00")]),
            ("本会議の行は見ない", committee("総務委員会"), [(DAY, "常任委員会", "本会議", "13:00")]),
            ("種類の分からない委員会", committee("名前の分からない委員会"), [STANDING]),
        ]
        for label, event, rows in cases:
            with self.subTest(label):
                self.assertEqual(timed(event, *rows), ("", ""))

    def test_前回付けた時刻は会期の日程に合わせて付け直す(self) -> None:
        before = committee("総務委員会", startTime="10:00", timeText="10:00開会（会期の日程による）")
        changed = (DAY, "常任委員会", "委員会", "13:00")
        self.assertEqual(timed(before, changed), ("13:00", "13:00開会（会期の日程による）"))
        self.assertEqual(timed(before), ("", ""), "日程から消えたら終日に戻す")

    def test_収集元に時刻があれば変えない(self) -> None:
        own = committee("総務委員会", startTime="11:00", timeText="午前11時")
        self.assertEqual(timed(own, STANDING), ("11:00", "午前11時"))

    def test_区議会の委員会のほかは変えない(self) -> None:
        event = {**committee("総務委員会"), "sourceId": "city-calendar"}
        self.assertEqual(timed(event, STANDING), ("", ""))

    def test_渡した予定を書き換えない(self) -> None:
        event = committee("総務委員会")
        council_times.with_session_times([event], [STANDING])
        self.assertEqual(event["startTime"], "")


class ReadSessionRowsTest(unittest.TestCase):
    def read(self, text: str) -> list[tuple[str, str, str, str]]:
        """一時ファイルに書いた会期の日程を読む。"""
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "council-sessions.js"
            path.write_text(text, encoding="utf-8")
            return council_times.read_session_rows(path)

    def test_日程の行を読む(self) -> None:
        self.assertEqual(
            self.read('events: [\n["2030-01-08", "常任委員会", "委員会", "10:00"],\n["2030-01-09", "議会運営委員会", "委員会", ""]\n]'),
            [STANDING, ("2030-01-09", "議会運営委員会", "委員会", "")])

    def test_読めない行があれば黙って飛ばさない(self) -> None:
        for text in ("events: []",
                     '["2030-01-08", "常任委員会", "委員会", "10:00"],\n["2030-01-09", "特別委員会", "委員会", "午前10時"]',
                     '["2030-01-08", "常任委員会", "委員会"]'):
            with self.subTest(text), self.assertRaises(ValueError):
                self.read(text)


class RealDataTest(unittest.TestCase):
    """件数や日付は決め打ちしない（収集は毎日進み、古い日は外れていく）。"""

    def test_日程に時刻がある日の委員会はすべて時刻つきになる(self) -> None:
        rows = council_times.read_session_rows(council_times.DEFAULT_SESSIONS)
        events = collect_events.read_existing(collect_events.DEFAULT_OUTPUT)["events"]
        committees = [event for event in events if event["sourceId"] == "gikai-committee"]
        self.assertTrue(committees)
        scheduled = {
            day for day, label, kind, time in rows
            if kind == "委員会" and time and label not in ("予算特別委員会", "決算特別委員会")
        }
        for event in council_times.with_session_times(committees, rows):
            with self.subTest(f"{event['dates']} {event['title']}"):
                if event["dates"][0] in scheduled:
                    self.assertRegex(event["startTime"], r"^\d{2}:\d{2}$")
                else:
                    self.assertEqual(event["startTime"], "")


class CollectEventsTest(unittest.TestCase):
    def run_main(self, folder: Path, *args: str) -> tuple[int, str, str]:
        """収集の処理を、一時フォルダのデータに対して動かす。"""
        out, err = io.StringIO(), io.StringIO()
        argv = ["collect_events.py", "--output", str(folder / "events.js"), "--sessions", str(folder / "sessions.js"), *args]
        with mock.patch.object(sys, "argv", argv), redirect_stdout(out), redirect_stderr(err):
            code = collect_events.main()
        return code, out.getvalue(), err.getvalue()

    def prepare(self, folder: Path, sessions: str) -> None:
        """委員会が1件だけのイベントデータと、会期の日程を置く。"""
        payload = {"generatedAt": "2030-01-01T00:00:00Z", "events": [committee("総務委員会")], "holidays": ["2030-01-01"]}
        (folder / "events.js").write_text("window.SHINAGAWA_EVENTS = " + json.dumps(payload, ensure_ascii=False) + ";\n", encoding="utf-8")
        (folder / "sessions.js").write_text(sessions, encoding="utf-8")

    def test_通信せずに時刻だけを付け直す(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            folder = Path(name)
            self.prepare(folder, '["2030-01-08", "常任委員会", "委員会", "10:00"]')
            with mock.patch.object(collect_events, "fetch", side_effect=AssertionError("通信しない")):
                code, out, _ = self.run_main(folder, "--session-times-only")
                self.assertEqual(code, 0)
                self.assertIn("更新しました", out)
                self.assertIn("変更なし", self.run_main(folder, "--session-times-only")[1])
            saved = collect_events.read_existing(folder / "events.js")
            self.assertEqual(saved["events"][0]["startTime"], "10:00")
            self.assertEqual((saved["generatedAt"], saved["holidays"]), ("2030-01-01T00:00:00Z", ["2030-01-01"]), "ほかの値は変えない")

    def test_時刻だけの付け直しは日程が読めなければ何も書かずに失敗する(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            folder = Path(name)
            self.prepare(folder, "こわれたファイル")
            before = (folder / "events.js").read_text(encoding="utf-8")
            code, _, err = self.run_main(folder, "--session-times-only")
            self.assertEqual(code, 1)
            self.assertIn("会期の日程", err)
            self.assertEqual((folder / "events.js").read_text(encoding="utf-8"), before)

    def test_収集したときにも時刻が付く(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            folder = Path(name)
            day = collect_events.datetime.now(collect_events.timezone.utc).date().isoformat()
            (folder / "sessions.js").write_text(f'["{day}", "常任委員会", "委員会", "10:00"]', encoding="utf-8")
            with mock.patch.object(collect_events, "collect_city", return_value=([], [])), \
                    mock.patch.object(collect_events, "collect_kanko", return_value=[]), \
                    mock.patch.object(collect_events, "events_from_news", return_value=[]), \
                    mock.patch.object(collect_events, "collect_gikai", return_value=[committee("総務委員会", day)]):
                self.assertEqual(self.run_main(folder)[0], 0)
                self.assertEqual(collect_events.read_existing(folder / "events.js")["events"][0]["startTime"], "10:00")
                # 会期の日程が読めなくても、イベントの収集そのものは止めない
                (folder / "sessions.js").write_text("こわれたファイル", encoding="utf-8")
                code, _, err = self.run_main(folder)
                self.assertEqual(code, 0)
                self.assertIn("会期の日程", err)
                self.assertEqual(len(collect_events.read_existing(folder / "events.js")["events"]), 1)


if __name__ == "__main__":
    unittest.main()
