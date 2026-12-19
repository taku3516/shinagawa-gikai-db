#!/usr/bin/env python3
"""法禅寺・宝塔寺の指定文化財ページに名が書かれた人物5人（法然・良源・大竹昌言・言誉・大部）を確かめる。

像や絵は人の没後に作られたもの。本人が品川に居たとは書かず、「伝わる」「関わる」にとどめる。
法禅寺の開山は「と伝えられる」だけなので、言誉は certainty を fact にしない。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent

# id: (名前, 生年, 没年, certainty, 地点, 結ぶ出来事)
PEOPLE = {
    "pe-honen": ("法然", 1133, 1212, "fact", "pl-2de8c135d9", "ev-designation-19810212"),
    "pe-ryogen": ("良源（元三大師）", 912, 985, "fact", "pl-90816b720e", "ev-designation-19810212"),
    "pe-otake-masatoki": ("大竹昌言", None, None, "fact", "pl-2de8c135d9", "ev-designation-19830312"),
    "pe-gonyo": ("言誉", None, None, "tradition", "pl-2de8c135d9", "ev-designation-19810212"),
    "pe-obe-busshi": ("大部（大仏師）", None, None, "fact", "pl-2de8c135d9", "ev-designation-19810212"),
}


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class HozenjiPeopleTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.people = {p["id"]: p for p in load("rekishi-people.js", "window.SHINAGAWA_DB.rekishiPeople")["items"]}
        cls.events = {e["id"]: e for e in load("rekishi-events.js", "window.SHINAGAWA_DB.rekishiEvents")["items"]}

    def test_people_exist(self) -> None:
        for pid, (name, born, died, certainty, place, _event) in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.people)
                p = self.people[pid]
                self.assertEqual(p["name"], name)
                self.assertEqual((p.get("birthYear"), p.get("deathYear")), (born, died))
                self.assertEqual(p["certainty"], certainty)
                self.assertIn(place, p["relatedPlaces"])
                expected = {"sgw-bunkazai", "tendai-gansan-daishi"} if pid == "pe-ryogen" else {"sgw-bunkazai"}
                self.assertEqual({s["ref"] for s in p["sources"]}, expected)

    def test_events_link_people(self) -> None:
        for pid, (*_head, event) in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.events[event]["relatedPeople"])

    def test_gonyo_is_tradition_and_says_so(self) -> None:
        p = self.people["pe-gonyo"]
        self.assertIn("伝え", p["summary"] + p["description"])

    def test_honen_does_not_claim_he_made_the_statue(self) -> None:
        """像は室町か鎌倉時代の作。法然本人が品川に像を遺したとは書かない。"""
        p = self.people["pe-honen"]
        self.assertIn("伝わる", p["shinagawaRelation"])
        self.assertNotIn("法然が彫", p["description"])

    def test_ryogen_gansan_origin_is_death_day_and_conflict_recorded(self) -> None:
        """元三大師の「元三」は正月三日の命日に由来する。詳細ページの「誕生」は誤りなので variants に残す。"""
        p = self.people["pe-ryogen"]
        self.assertNotIn("生まれた", p["description"])
        self.assertIn("亡くなった", p["description"])
        self.assertTrue(p.get("variants"))
        claim = " ".join(v["claim"] for v in p["variants"])
        self.assertIn("生まれた", claim)
        self.assertIn("亡くなった", claim)

    def test_no_duplicate_names(self) -> None:
        names = [p["name"] for p in self.people.values()]
        for _pid, (name, *_r) in PEOPLE.items():
            self.assertEqual(names.count(name), 1, name)


if __name__ == "__main__":
    unittest.main()
