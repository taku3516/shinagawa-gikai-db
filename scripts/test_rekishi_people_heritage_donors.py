#!/usr/bin/env python3
"""品川神社の鳥居・燈籠、宝塔寺の不動明王図、光福寺の大井の井に名が書かれた人物5人を確かめる。

堀田正盛・後藤光利・亀岡政重は寄進者・工人、狩野洞雲は鑑定書の筆者。本人が品川に住んだかは
出典に無いので「伝わる」「寄進した」にとどめる。了海の生年は寺伝だけなので certainty は tradition。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent

# id: (名前, 生年, 没年, certainty, 地点, 結ぶ出来事)
PEOPLE = {
    "pe-hotta-masamori": ("堀田正盛", None, None, "fact", "pl-4c9cb3c9e5", "ev-1978-first-designation"),
    "pe-goto-mitsutoshi": ("後藤八郎兵衛光利", None, None, "fact", "pl-85a192b2c3", "ev-1978-first-designation"),
    "pe-kameoka-masashige": ("亀岡久兵衛政重", None, None, "fact", "pl-85a192b2c3", "ev-1978-first-designation"),
    "pe-kano-undo-masunobu": ("狩野洞雲益信", 1625, 1694, "fact", "pl-90816b720e", "ev-designation-19810212"),
    "pe-ryokai": ("了海", None, None, "tradition", "pl-3963af8d45", "ev-1978-first-designation"),
}


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class DonorsTest(unittest.TestCase):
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
                self.assertEqual({s["ref"] for s in p["sources"]}, {"sgw-bunkazai"})

    def test_events_link_people(self) -> None:
        for pid, (*_head, event) in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.events[event]["relatedPeople"])

    def test_ryokai_is_tradition_and_says_so(self) -> None:
        p = self.people["pe-ryokai"]
        self.assertIn("寺伝", p["summary"] + p["description"])
        self.assertIsNone(p["birthYear"])

    def test_no_duplicate_names(self) -> None:
        names = [p["name"] for p in self.people.values()]
        for _pid, (name, *_r) in PEOPLE.items():
            self.assertEqual(names.count(name), 1, name)


if __name__ == "__main__":
    unittest.main()
