#!/usr/bin/env python3
"""区の指定文化財ページに名が書かれた作者・撰者5人（日什・椎名良寛・天倫宗忽・神田宗庭貞信・沖冠岳）を確かめる。

本人が品川に住んだかは出典に無いので、関係欄は「作品・品が伝わる」と書き、住んだとは書かない。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent

# id: (名前, 生年, 没年, 地点, 結ぶ出来事)
PEOPLE = {
    "pe-nisshu": ("日什", None, None, "pl-11e5d5f153", "ev-designation-19830312"),
    "pe-shiina-ryokan": ("椎名良寛", None, None, "pl-f0dec3262a", "ev-1978-first-designation"),
    "pe-tenrin-soku": ("天倫宗忽", 1626, 1697, "pl-f0dec3262a", "ev-1978-first-designation"),
    "pe-kanda-sotei-sadanobu": ("神田宗庭貞信", 1765, 1800, "pl-2de8c135d9", "ev-designation-19810212"),
    "pe-oki-kangaku": ("沖冠岳", 1817, 1876, "pl-aea9363b40", "ev-1978-first-designation"),
}


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class HeritageMakersTest(unittest.TestCase):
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
                expected = {"sgw-bunkazai", "ehime-art-oki-kangaku"} if pid == "pe-oki-kangaku" else {"sgw-bunkazai"}
                self.assertEqual({s["ref"] for s in p["sources"]}, expected)

    def test_relation_says_works_remain_not_residence(self) -> None:
        for pid in PEOPLE:
            with self.subTest(pid):
                relation = self.people[pid]["shinagawaRelation"]
                self.assertIn("伝わる", relation)

    def test_events_link_people(self) -> None:
        for pid, (_n, _b, _d, _p, event) in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.events[event]["relatedPeople"])

    def test_oki_birthplace_conflict_is_recorded_not_asserted(self) -> None:
        """出身は区の解説（土佐）と愛媛県美術館（今治）で食い違う。要約では断定せず variants に残す。"""
        p = self.people["pe-oki-kangaku"]
        self.assertNotIn("土佐", p["summary"])
        self.assertNotIn("今治", p["summary"])
        claim = " ".join(v["claim"] for v in p["variants"])
        self.assertIn("土佐", claim)
        self.assertIn("今治", claim)

    def test_new_people_are_not_duplicates(self) -> None:
        names = [p["name"] for p in self.people.values()]
        for _pid, (name, *_rest) in PEOPLE.items():
            self.assertEqual(names.count(name), 1, name)


if __name__ == "__main__":
    unittest.main()
