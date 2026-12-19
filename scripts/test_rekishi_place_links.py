#!/usr/bin/env python3
"""出来事・人物と地図の地点の結びつきを確かめる。"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object
from rekishi_place_links import EVENT_LINKS, PERSON_LINKS, apply_links

ROOT = Path(__file__).resolve().parent.parent


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class ApplyLinksTest(unittest.TestCase):
    def test_adds_when_missing_and_dedups(self) -> None:
        text = '{"id": "a",\n  "relatedPeople": [],\n  "sources": []\n},\n{"id": "b",\n  "relatedPlaces": ["x"],\n  "sources": []\n}'
        out = apply_links(text, "a", ["p1"])
        self.assertIn('"relatedPlaces": ["p1"],\n  "sources"', out)
        out = apply_links(out, "b", ["x", "y"])
        self.assertIn('"relatedPlaces": ["x", "y"]', out)
        self.assertEqual(out.count('"p1"'), 1)


class DataLinksTest(unittest.TestCase):
    def test_links_are_in_the_data(self) -> None:
        events = {e["id"]: e for e in load("rekishi-events.js", "rekishiEvents")["items"]}
        people = {p["id"]: p for p in load("rekishi-people.js", "rekishiPeople")["items"]}
        places = {p["id"] for p in load("rekishi-places.js", "rekishiPlaces")["items"]}
        for table, links in ((events, EVENT_LINKS), (people, PERSON_LINKS)):
            for item_id, ids in links.items():
                with self.subTest(item_id):
                    self.assertIn(item_id, table)
                    for place_id in ids:
                        self.assertIn(place_id, places)
                        self.assertIn(place_id, table[item_id].get("relatedPlaces", []))

    def test_oyama_graves_are_not_on_tokaiji_itself(self) -> None:
        """大山墓地（北品川4丁目）は東海寺（3丁目）と別の場所。墓所の関係は東海寺に結ばない。"""
        events = {e["id"]: e for e in load("rekishi-events.js", "rekishiEvents")["items"]}
        people = {p["id"]: p for p in load("rekishi-people.js", "rekishiPeople")["items"]}
        for pid in ("pe-inoue-masaru", "pe-shimakura-chiyoko", "pe-rikkansai-soan",
                    "pe-sanjo-sanetomi", "pe-hosokawa-mitsunao", "pe-koide-yoshichika", "pe-ito-koan"):
            self.assertNotIn("pl-f0dec3262a", people[pid].get("relatedPlaces", []))
        self.assertEqual(events["ev-1637-tokaiji-yochi-sesshu"]["relatedPlaces"], [])
        for eid in ("ev-1926-takuan-mabuchi-shiseki", "ev-1873-kogyosha", "ev-1639-tokaiji-meimei-rinsenin"):
            self.assertNotIn("pl-f0dec3262a", events[eid]["relatedPlaces"])


if __name__ == "__main__":
    unittest.main()
