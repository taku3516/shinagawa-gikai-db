#!/usr/bin/env python3
"""区立図書館「品川ゆかりの人物」から起こした人物のうち、後から足した分を確かめる。

このページは没年を書き換えないまま公開されていることがある（笹本恒子は
「1914～」のまま）。没年は別の出典で確かめ、その出典も人物に残す。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent


def load(name: str, key: str) -> dict:
    source = (ROOT / "data" / name).read_text(encoding="utf-8")
    return extract_object(source, f"window.SHINAGAWA_DB.{key}")


class PeopleFromLibraryTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.people = {p["id"]: p for p in load("rekishi-people.js", "rekishiPeople")["items"]}

    def test_sasamoto_has_both_years(self) -> None:
        person = self.people["pe-sasamoto-tsuneko"]
        self.assertEqual((person["birthYear"], person["deathYear"]), (1914, 2022))

    def test_sasamoto_death_year_has_its_own_source(self) -> None:
        refs = {s["ref"] for s in self.people["pe-sasamoto-tsuneko"]["sources"]}
        self.assertEqual(refs, {"sgw-library", "capa-sasamoto"})


if __name__ == "__main__":
    unittest.main()
