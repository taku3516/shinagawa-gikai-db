#!/usr/bin/env python3
"""品川区の公式ページ「品川区名誉区民」から起こした人物を確かめる。

住んだ場所は公式ページに無いので、特定の地区には割り当てず区全域にする。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent
REF = "sgw-meiyo-kumin"

# id: (生年, 没年)
PEOPLE = {
    "pe-ishii-tetsutaro": (1893, 1978),
    "pe-okimura-shinakichi": (1899, 1984),
    "pe-hori-ryujo": (1897, 1984),
    "pe-taga-eitaro": (1910, 2001),
    "pe-tsuji-kiyoaki": (1913, 1991),
    "pe-hattori-ryoichi": (1907, 1993),
    "pe-ogawa-hirooki": (1925, 2017),
    "pe-ishii-denichiro": (1923, 2015),
}


def load(name: str, key: str) -> dict:
    source = (ROOT / "data" / name).read_text(encoding="utf-8")
    return extract_object(source, f"window.SHINAGAWA_DB.{key}")


class HonoraryCitizensTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.people = {p["id"]: p for p in load("rekishi-people.js", "rekishiPeople")["items"]}
        cls.events = load("rekishi-events.js", "rekishiEvents")["items"]

    def test_all_eight_with_years_and_source(self) -> None:
        for pid, years in PEOPLE.items():
            person = self.people[pid]
            self.assertEqual((person["birthYear"], person["deathYear"]), years, pid)
            self.assertIn(REF, {s["ref"] for s in person["sources"]}, pid)

    def test_areas_are_not_guessed(self) -> None:
        for pid in PEOPLE:
            self.assertEqual(self.people[pid]["areas"], ["ward"], pid)

    def test_taga_is_linked_from_the_mayoral_election_events(self) -> None:
        linked = [e for e in self.events if "pe-taga-eitaro" in e.get("relatedPeople", [])]
        # 準公選・公選復活の2件に、後任の髙橋久二の就任（多賀の在任の終わり）を加えた3件。
        self.assertEqual(
            sorted(e["id"] for e in linked),
            ["ev-1972-kucho-junkosen-jorei", "ev-1975-kucho-koosen-fukkatsu", "ev-1987-takahashi-kucho-shonin"],
        )


if __name__ == "__main__":
    unittest.main()
