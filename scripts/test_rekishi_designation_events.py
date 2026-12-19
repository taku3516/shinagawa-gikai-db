#!/usr/bin/env python3
"""地点データにある文化財の指定日が、すべて年表に載っていることを確かめる。

地点（data/rekishi-places.js）の heritage に指定年月日があるのに、その日の
指定を述べる出来事が年表に無い、という取りこぼしを防ぐ。
"""

import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent


def load(name: str, key: str) -> dict:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


class DesignationEventsTest(unittest.TestCase):
    def test_every_designation_date_has_an_event(self) -> None:
        places = load("rekishi-places.js", "rekishiPlaces")["items"]
        events = load("rekishi-events.js", "rekishiEvents")["items"]
        dates = {h["designatedOn"] for p in places for h in p.get("heritage", []) if h.get("designatedOn")}
        # 同じ日に別の事柄がまとめられている昭和53年の2日は、既存の1件が受け持つ
        dates -= {"1978-11-22", "1978-02-14"}
        covered = set()
        for e in events:
            if "指定" not in e["name"] or not e.get("year"):
                continue
            m = re.search(r"(\d+)月(\d+)日", e.get("yearText", ""))
            if m:
                covered.add(f"{e['year']:04d}-{int(m.group(1)):02d}-{int(m.group(2)):02d}")
        self.assertEqual(sorted(dates - covered), [])

    def test_designation_events_are_linked_to_places(self) -> None:
        events = load("rekishi-events.js", "rekishiEvents")["items"]
        places = {p["id"] for p in load("rekishi-places.js", "rekishiPlaces")["items"]}
        for e in events:
            if e["id"].startswith("ev-designation-"):
                with self.subTest(e["id"]):
                    self.assertTrue(e["relatedPlaces"], "指定の出来事は地点に結ぶ")
                    self.assertTrue(set(e["relatedPlaces"]) <= places)
                    self.assertTrue(e["sources"])
                    for source in e["sources"]:
                        self.assertIn(source["ref"], {"sgw-bunkazai", "kunishitei", "bunka-online"})
                    if re.search(r"(国または都の|国の)指定文化財", e["summary"]):
                        self.assertNotEqual([s["ref"] for s in e["sources"]], ["sgw-bunkazai"],
                                            "国・都の指定日は区の一覧に欄が無いので、確認元を出典にする")


if __name__ == "__main__":
    unittest.main()
