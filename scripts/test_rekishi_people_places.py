#!/usr/bin/env python3
"""墓や像など、品川の地点にゆかりがある人物を確かめる。"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent

# id: (生年, 没年, 品川との関わりの出典)。生没年がはっきりしない人は None
PEOPLE = {
    "pe-sakamoto-ryoma": (1836, 1867, "sgw-kanko-ryoma-zo"),
    "pe-shimakura-chiyoko": (1938, 2013, "sgw-kanko-oyama-bochi"),
    "pe-ito-ittosai": (None, None, "sgw-kanko-tenmyokokuji"),
    "pe-rikkansai-soan": (1694, 1726, "sgw-kanko-oyama-bochi"),
    "pe-oshima-ryota": (1718, 1787, "sgw-kanko-raifukuji"),
    "pe-furuya-toyokichi": (1849, 1908, "sgw-kanko-ryusuin"),
    "pe-kawakami-fuhaku": (1719, 1807, "sgw-kanko-seikoin"),
    "pe-kume-keiichiro": (1866, 1934, "sgw-kanko-kume-museum"),
}


def load(name: str, key: str) -> dict:
    text = (ROOT / "data" / name).read_text(encoding="utf-8")
    return extract_object(text, key)


class PeoplePlacesTest(unittest.TestCase):
    def test_people_are_recorded_with_sources(self) -> None:
        items = load("rekishi-people.js", "rekishiPeople")["items"]
        people = {p["id"]: p for p in items}
        sources = {s["id"] for s in load("rekishi.js", "rekishi")["sources"]}
        for person_id, (born, died, ref) in PEOPLE.items():
            with self.subTest(person_id):
                self.assertIn(person_id, people)
                person = people[person_id]
                self.assertEqual(person.get("birthYear"), born)
                self.assertEqual(person.get("deathYear"), died)
                self.assertIn(ref, {s["ref"] for s in person["sources"]})
                self.assertIn(ref, sources)

    def test_tradition_is_not_shown_as_fact(self) -> None:
        """龍馬の砲台警備は伝承なので「確認済み」にしない。"""
        items = load("rekishi-people.js", "rekishiPeople")["items"]
        ryoma = next(p for p in items if p["id"] == "pe-sakamoto-ryoma")
        self.assertEqual(ryoma["certainty"], "tradition")

    def test_fuhaku_tower_is_in_the_garden(self) -> None:
        """不白の塔は、出典では墓地ではなく庭園にある。"""
        items = load("rekishi-people.js", "rekishiPeople")["items"]
        fuhaku = next(p for p in items if p["id"] == "pe-kawakami-fuhaku")
        for field in ("description", "shinagawaRelation"):
            self.assertIn("庭園", fuhaku[field])
            self.assertNotIn("墓地", fuhaku[field])


if __name__ == "__main__":
    unittest.main()
