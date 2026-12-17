"""現在の町名が地名の由来事典にそろっていることを確かめる。

町名の一覧は住居表示新旧対照表の25町名に、対照表に無い八潮・東八潮を足した27件。
由来を確かめていない町名は、由来を空にする。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402
from prepare_rekishi_places import TOWN_AREAS  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent

TOWNS = (
    "北品川 東品川 南品川 西品川 広町 上大崎 東五反田 西五反田 大崎 大井 東大井 南大井 西大井 勝島 "
    "小山 小山台 荏原 平塚 旗の台 中延 西中延 東中延 戸越 豊町 二葉 八潮 東八潮"
).split()


def items() -> list[dict]:
    source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
    return extract_object(source, "window.SHINAGAWA_DB.rekishiNames")["items"]


class CurrentTownTests(unittest.TestCase):
    def test_all_current_towns_are_listed_once(self) -> None:
        current = [x["name"] for x in items() if x["nameKind"] == "current-town"]
        self.assertEqual(sorted(current), sorted(TOWNS))

    def test_current_towns_have_reading_and_source(self) -> None:
        for town in (x for x in items() if x["nameKind"] == "current-town"):
            with self.subTest(town=town["name"]):
                self.assertTrue(town.get("kana"))
                self.assertTrue(town["sources"])

    def test_districts_match_the_places_table(self) -> None:
        # 地図の地点と地名で、同じ町が別の地区にならないようにする
        for town in (x for x in items() if x["nameKind"] == "current-town"):
            with self.subTest(town=town["name"]):
                self.assertEqual(town["areas"], [TOWN_AREAS[town["name"]]])

    def test_old_town_links_follow_the_address_table(self) -> None:
        by_name = {x["name"]: x for x in items() if x["nameKind"] == "current-town"}
        by_id = {x["id"]: x["name"] for x in items()}
        linked = {by_id[i] for i in by_name["東大井"]["relatedNames"]}
        self.assertIn("大井鮫洲町", linked)
        self.assertIn("大井北浜川町", linked)
        self.assertIn("戸越村", {by_id[i] for i in by_name["戸越"]["relatedNames"]})


if __name__ == "__main__":
    unittest.main()
