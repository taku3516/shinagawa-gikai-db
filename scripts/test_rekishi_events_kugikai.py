#!/usr/bin/env python3
"""区議会の節目（選挙・定数・区制70年）が、出典付きで年表に載っていることを確かめる。"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent
TAYORI = "sgikai-tayori-259"
ENKAKU = "sgw-ku-no-enkaku"


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class KugikaiEventsTest(unittest.TestCase):
    def setUp(self) -> None:
        items = load("rekishi-events.js", "rekishiEvents")["items"]
        self.events: dict[str, dict] = {e["id"]: e for e in items}

    def refs(self, event_id: str) -> set[str]:
        return {s["ref"] for s in self.events[event_id]["sources"]}

    def test_sources_are_registered_with_url(self) -> None:
        sources = {s["id"]: s for s in load("rekishi.js", "rekishi")["sources"]}
        for ref in (TAYORI, ENKAKU):
            with self.subTest(ref):
                self.assertTrue(sources[ref]["url"].startswith("https://"))

    def test_first_election_has_turnout_and_records_seat_conflict(self) -> None:
        event = self.events["ev-1947-ward-togo-process"]
        self.assertIn("62.86%", event["description"])
        self.assertIn(TAYORI, self.refs(event["id"]))
        # 区の沿革は当初の定数を44名とし、45人当選と合わないので記録する
        self.assertTrue(any("44" in v["claim"] and v["ref"] == ENKAKU for v in event["variants"]))

    def test_second_election(self) -> None:
        event = self.events["ev-1951-kugikai-senkyo"]
        self.assertEqual(event["year"], 1951)
        self.assertIn("77.59%", event["summary"])
        self.assertEqual(self.refs(event["id"]), {TAYORI})

    def test_seat_increase(self) -> None:
        event = self.events["ev-1959-kugikai-teisu"]
        self.assertEqual(event["year"], 1959)
        self.assertIn("48", event["summary"])
        self.assertEqual(self.refs(event["id"]), {ENKAKU})

    def test_70th_anniversary_cites_tayori(self) -> None:
        self.assertIn(TAYORI, self.refs("ev-2017-kusei-70shunen"))


if __name__ == "__main__":
    unittest.main()
