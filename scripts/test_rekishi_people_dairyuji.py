#!/usr/bin/env python3
"""大龍寺・養玉院の区指定文化財の公式ページから起こした人物5人を確かめる。

作者・開山・肖像の主を、区の「指定文化財」ページに書かれた範囲だけで人物にする。
本人が品川に住んだかどうかは出典に無いので、関係欄で「作品・像が伝わる」と書く。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent

# id: (名前, 生年, 没年, 地点, 結ぶ出来事)
PEOPLE = {
    "pe-erin-shoki": ("慧林性機", 1609, 1681, "pl-9751f82c34", "ev-1703-dairyuji-obaku"),
    "pe-dokutan-shoei": ("独湛性瑩", 1628, 1706, "pl-9751f82c34", "ev-designation-19850314"),
    "pe-tani-buncho": ("谷文晁", None, None, "pl-9751f82c34", "ev-designation-19850314"),
    "pe-sengai-gibon": ("仙がい義梵", 1751, 1837, "pl-9751f82c34", "ev-designation-19850314"),
    "pe-nenkai": ("念海", None, None, "pl-84abe86d27", "ev-designation-19910326"),
}


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class DairyujiPeopleTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.people = {p["id"]: p for p in load("rekishi-people.js", "window.SHINAGAWA_DB.rekishiPeople")["items"]}
        cls.events = {e["id"]: e for e in load("rekishi-events.js", "window.SHINAGAWA_DB.rekishiEvents")["items"]}
        cls.ledger = {s["id"] for s in load("rekishi.js", "window.SHINAGAWA_DB.rekishi")["sources"]}

    def test_people_exist_with_official_source(self) -> None:
        for pid, (name, born, died, place, _event) in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.people)
                p = self.people[pid]
                self.assertEqual(p["name"], name)
                self.assertEqual((p.get("birthYear"), p.get("deathYear")), (born, died))
                self.assertEqual(p["certainty"], "fact")
                self.assertIn(place, p["relatedPlaces"])
                refs = {s["ref"] for s in p["sources"]}
                expected = {"sgw-bunkazai", "liu-erin-2019"} if pid == "pe-erin-shoki" else {"sgw-bunkazai"}
                self.assertEqual(refs, expected)
                self.assertTrue(refs <= self.ledger)

    def test_relation_does_not_claim_residence(self) -> None:
        """本人が品川に住んだとは書かない。作品や像が伝わることだけを書く。"""
        for pid in ("pe-dokutan-shoei", "pe-tani-buncho", "pe-sengai-gibon"):
            with self.subTest(pid):
                self.assertIn("伝わる", self.people[pid]["shinagawaRelation"])

    def test_erin_conversion_is_not_his_own_act(self) -> None:
        """慧林性機は元禄16年（1703年）より前の天和元年（1681年）に没している。
        改宗を本人の活動として書かず、食い違いを variants に残す。"""
        p = self.people["pe-erin-shoki"]
        self.assertLess(p["deathYear"], 1703)
        self.assertTrue(any("1681" in v["claim"] for v in p["variants"]))
        self.assertNotIn("寺を黄檗宗に改めた", p["summary"])
        self.assertTrue(any("1681" in v["claim"] for v in self.events["ev-1703-dairyuji-obaku"]["variants"]))

    def test_events_link_people(self) -> None:
        for pid, (_n, _b, _d, _p, event) in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.events[event]["relatedPeople"])


if __name__ == "__main__":
    unittest.main()
