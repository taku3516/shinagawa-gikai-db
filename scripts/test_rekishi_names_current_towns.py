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

# 続資料編（一）が名の起こりを説明している町（町名 → 確からしさ）
WITH_ORIGIN = {
    "北品川": "estimate", "南品川": "estimate", "上大崎": "estimate",
    "東五反田": "estimate", "西五反田": "estimate", "広町": "fact",
    "勝島": "fact", "小山": "estimate", "平塚": "estimate",
    "旗の台": "tradition", "中延": "estimate", "戸越": "estimate",
}
# 元の町名に方角などが付いた町（町名 → 由来を読む項目のID）
DERIVED = {
    "東品川": "nm-shinagawa", "西品川": "nm-shinagawa", "西大井": "nm-oi",
    "東大井": "nm-oi", "南大井": "nm-oi",
    "小山台": "nm-town-koyama", "西中延": "nm-town-nakanobu",
    "東中延": "nm-town-nakanobu",
}
REF = "sgw-kushi-zokushiryo-1"


def towns_by_name() -> dict[str, dict]:
    return {x["name"]: x for x in items() if x["nameKind"] == "current-town"}


class TownOriginTests(unittest.TestCase):
    def test_origins_are_cited_with_page(self) -> None:
        towns = towns_by_name()
        for name, certainty in WITH_ORIGIN.items():
            with self.subTest(town=name):
                self.assertTrue(towns[name].get("origin"))
                self.assertEqual(towns[name]["certainty"], certainty)
                cited = [s for s in towns[name]["sources"] if s["ref"] == REF]
                self.assertTrue(cited)
                for source in cited:
                    self.assertRegex(source["locator"], r"\d+(〜\d+)?頁")

    def test_derived_towns_point_to_the_parent_name(self) -> None:
        towns = towns_by_name()
        for name, parent in DERIVED.items():
            with self.subTest(town=name):
                self.assertIsNone(towns[name]["origin"])
                self.assertIn(parent, towns[name]["relatedNames"])

    def test_unexplained_towns_stay_unknown(self) -> None:
        # 昭和16年に生まれた町名だが、辞典に名の起こりは書かれていない
        for name in ("豊町", "二葉"):
            with self.subTest(town=name):
                town = towns_by_name()[name]
                self.assertIsNone(town["origin"])
                self.assertIn("昭和16年", town["description"])
                self.assertIn(REF, [s["ref"] for s in town["sources"]])


if __name__ == "__main__":
    unittest.main()
