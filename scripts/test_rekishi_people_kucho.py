#!/usr/bin/env python3
"""区長選の記録から起こした歴代区長（髙橋久二・濱野健・森沢恭子）を確かめる。

生年は出典に無いので null のままにする。選挙の事実は data/elections.js と突き合わせる。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent
PEOPLE = {
    "pe-takahashi-kyuji": "髙橋久二",
    "pe-hamano-ken": "濱野健",
    "pe-morisawa-kyoko": "森沢きょうこ",
}


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class KuchoPeopleTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.people = {p["id"]: p for p in load("rekishi-people.js", "window.SHINAGAWA_DB.rekishiPeople")["items"]}
        cls.events = {e["id"]: e for e in load("rekishi-events.js", "window.SHINAGAWA_DB.rekishiEvents")["items"]}
        cls.ledger = {s["id"] for s in load("rekishi.js", "window.SHINAGAWA_DB.rekishi")["sources"]}

    def test_people_exist_with_sources(self) -> None:
        for pid, name in PEOPLE.items():
            with self.subTest(pid):
                self.assertIn(pid, self.people)
                person = self.people[pid]
                self.assertEqual(person["name"], name)
                self.assertIsNone(person.get("birthYear"), "生年は出典に無い")
                self.assertEqual(person["certainty"], "fact")
                for source in person["sources"]:
                    self.assertIn(source["ref"], self.ledger)

    def test_elections_match_the_archive(self) -> None:
        """当選した選挙の年が、選挙アーカイブの当選者と一致する。"""
        data = load("elections.js", "window.SHINAGAWA_DB.electionsData")["elections"]
        won: dict[str, list[str]] = {}
        for e in data:
            if e["type"] != "ward-mayor":
                continue
            for c in e["candidates"]:
                if c["result"] == "当選":
                    key = c["name"].replace(" ", "")
                    won.setdefault(key, []).append(e["electionDate"][:4])
        self.assertEqual(sorted(won["高橋久二"]), ["1987", "1991", "1995", "1999", "2003"])
        self.assertEqual(sorted(won["森沢きょうこ"]), ["2022", "2026"])
        hamano = [y for name, years in won.items() if name in ("浜野健", "はまの健") for y in years]
        self.assertEqual(sorted(hamano), ["2006", "2010", "2014", "2018"])

    def test_events_link_people(self) -> None:
        self.assertIn("pe-takahashi-kyuji", self.events["ev-2006-hamano-kucho-shunin"]["relatedPeople"])
        self.assertIn("pe-hamano-ken", self.events["ev-2006-hamano-kucho-shunin"]["relatedPeople"])
        self.assertIn("pe-takahashi-kyuji", self.events["ev-1987-takahashi-kucho-shonin"]["relatedPeople"])
        self.assertIn("pe-morisawa-kyoko", self.events["ev-2022-kucho-saisenkyo"]["relatedPeople"])

    def test_2026_election_is_recorded(self) -> None:
        e = self.events["ev-2026-kucho-senkyo-morisawa"]
        self.assertEqual(e["year"], 2026)
        self.assertIn("pe-morisawa-kyoko", e["relatedPeople"])
        self.assertIn("103,407", e["summary"])

    def test_hamano_spelling_variant_is_recorded(self) -> None:
        """広報の「濱野」と区の選挙結果の「はまの」の表記差を variants に残す。"""
        variants = self.people["pe-hamano-ken"].get("variants") or []
        self.assertTrue(any("はまの" in v["claim"] for v in variants))

    def test_2022_runoff_is_stated_as_recorded(self) -> None:
        """10月の区長選は当選者が出ず、12月4日に再選挙が行われた（選挙の記録による）。"""
        e = self.events["ev-2022-kucho-saisenkyo"]
        self.assertEqual(e["year"], 2022)
        self.assertIn("12月4日", e["yearText"] + e["summary"])
        self.assertIn("10月2日", e["summary"] + e["description"])


if __name__ == "__main__":
    unittest.main()
