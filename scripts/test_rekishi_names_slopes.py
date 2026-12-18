"""品川区公式「品川の坂」から足した、坂26件を確かめる。

 - 26件が、種類「坂」で、出典（保存版）とともに載っていること
 - 公式が由来を不明とする坂は、由来を空にして、不明と書いてあること
 - 説が分かれる坂と、一覧と個別ページで場所が食い違う坂は、variants に残してあること
 - 地区が、坂のある町の位置に合っていること
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402
from prepare_rekishi_places import TOWN_AREAS  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
REF = "sgw-saka"

# ID → (坂の名前, 地区)
SLOPES: dict[str, tuple[str, list[str]]] = {
    "nm-saka-yatsuyama": ("八ツ山の坂", ["shinagawa"]),
    "nm-saka-gotenyama": ("御殿山の坂", ["shinagawa"]),
    "nm-saka-james": ("ゼームス坂", ["shinagawa"]),
    "nm-saka-yurei": ("ゆうれい坂", ["shinagawa"]),
    "nm-saka-sendai": ("仙台坂", ["shinagawa"]),
    "nm-saka-konome": ("木の芽坂", ["oi"]),
    "nm-saka-inu": ("犬坂", ["oi"]),
    "nm-saka-hermann": ("ヘルマン坂", ["oi"]),
    "nm-saka-gonnosuke": ("権之助坂", ["osaki"]),
    "nm-saka-gyonin": ("行人坂", ["osaki"]),
    "nm-saka-ishiko": ("石古坂", ["osaki"]),
    "nm-saka-kamuro": ("かむろ坂", ["osaki", "ebara"]),
    "nm-saka-aioi": ("相生坂", ["osaki"]),
    "nm-saka-kirigaya": ("桐ヶ谷坂", ["osaki", "ebara"]),
    "nm-saka-minehara": ("峰原坂", ["osaki"]),
    "nm-saka-hyakutan": ("百反坂", ["osaki"]),
    "nm-saka-edomi": ("江戸見坂", ["ebara"]),
    "nm-saka-hachiman-koyama": ("八幡坂（小山）", ["ebara"]),
    "nm-saka-kaburagi": ("鏑木坂", ["ebara"]),
    "nm-saka-saikachi": ("さいかち坂", ["ebara"]),
    "nm-saka-kanariya": ("カナリヤ坂", ["ebara"]),
    "nm-saka-heiwa": ("平和坂", ["osaki"]),
    "nm-saka-mitsui": ("三井坂", ["ebara"]),
    "nm-saka-hachiman-togoshi": ("八幡坂（戸越）", ["ebara"]),
    "nm-saka-miyamae": ("宮前坂", ["ebara"]),
    "nm-saka-shimizu": ("清水坂", ["ebara"]),
}

# 公式が由来を不明とする、または書いていない坂
UNKNOWN_ORIGIN = {"nm-saka-inu", "nm-saka-shimizu", "nm-saka-hachiman-togoshi"}

# 別説や、一覧との場所の食い違いを variants に並べた数
VARIANTS: dict[str, int] = {
    "nm-saka-yatsuyama": 4,  # 丘の名の三説＋一覧と個別ページの場所の食い違い
    "nm-saka-gonnosuke": 1,  # 年貢の訴えのほかに、私財で坂を切り開いたという一説
    "nm-saka-ishiko": 2,  # 石ころ説を origin に、屋敷説と清流説を variants に
    "nm-saka-saikachi": 1,  # さいかち原説を origin に、木説を variants に
    "nm-saka-kamuro": 1,  # 場所の食い違い
    "nm-saka-minehara": 1,
    "nm-saka-james": 1,
    "nm-saka-hachiman-koyama": 1,
    "nm-saka-mitsui": 1,
}


def load_names() -> dict[str, dict]:
    source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
    data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
    return {item["id"]: item for item in data["items"]}


def load_sources() -> dict[str, dict]:
    source = (ROOT / "data" / "rekishi.js").read_text(encoding="utf-8")
    data = extract_object(source, "window.SHINAGAWA_DB.rekishi")
    return {item["id"]: item for item in data["sources"]}


class SlopeNamesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.names = load_names()

    def test_all_slopes_exist_with_kind_and_area(self) -> None:
        for slope_id, (name, areas) in SLOPES.items():
            with self.subTest(slope=name):
                self.assertIn(slope_id, self.names)
                item = self.names[slope_id]
                self.assertEqual(item["name"], name)
                self.assertEqual(item["nameKind"], "slope")
                self.assertEqual(item["areas"], areas)
                self.assertTrue(item.get("kana"))

    def test_every_slope_kind_is_in_this_list(self) -> None:
        listed = {i for i, x in self.names.items() if x["nameKind"] == "slope"}
        self.assertEqual(listed, set(SLOPES))

    def test_cited_with_the_saved_official_page(self) -> None:
        sources = load_sources()
        self.assertIn(REF, sources)
        self.assertIn("web.archive.org", sources[REF]["url"])  # 公式ページは改修で消えたので保存版を指す
        for slope_id, (name, _) in SLOPES.items():
            with self.subTest(slope=name):
                refs = [s["ref"] for s in self.names[slope_id]["sources"]]
                self.assertIn(REF, refs)

    def test_origin_is_filled_or_marked_unknown(self) -> None:
        for slope_id, (name, _) in SLOPES.items():
            with self.subTest(slope=name):
                item = self.names[slope_id]
                if slope_id in UNKNOWN_ORIGIN:
                    self.assertIsNone(item["origin"])
                    self.assertTrue(
                        "由来は不明" in item["summary"] or "由来は明記されていません" in item["summary"],
                        item["summary"],
                    )
                else:
                    self.assertTrue(item["origin"])

    def test_variants_are_listed_with_sources(self) -> None:
        for slope_id, count in VARIANTS.items():
            with self.subTest(slope=SLOPES[slope_id][0]):
                variants = self.names[slope_id].get("variants", [])
                self.assertEqual(len(variants), count)
                for variant in variants:
                    self.assertEqual(variant["ref"], REF)
                    self.assertTrue(variant["locator"])

    def test_areas_follow_the_town_of_the_slope(self) -> None:
        # 「場所」に書かれた町の地区と、地区別の対応表が食い違わないこと
        towns = {
            "nm-saka-yatsuyama": "北品川", "nm-saka-gotenyama": "北品川", "nm-saka-james": "南品川",
            "nm-saka-gonnosuke": "上大崎", "nm-saka-ishiko": "西五反田", "nm-saka-aioi": "東五反田",
            "nm-saka-kaburagi": "旗の台", "nm-saka-heiwa": "西品川", "nm-saka-mitsui": "戸越",
            "nm-saka-miyamae": "戸越",
        }
        for slope_id, town in towns.items():
            with self.subTest(slope=SLOPES[slope_id][0]):
                self.assertIn(TOWN_AREAS[town], self.names[slope_id]["areas"])

    def test_hearsay_is_marked_as_tradition(self) -> None:
        # 「といわれています」と伝わる由来は、確認済みにしない
        for slope_id in ("nm-saka-yurei", "nm-saka-sendai", "nm-saka-gonnosuke", "nm-saka-aioi", "nm-saka-hyakutan"):
            with self.subTest(slope=SLOPES[slope_id][0]):
                self.assertEqual(self.names[slope_id]["certainty"], "tradition")

    def test_related_names_resolve(self) -> None:
        for slope_id in SLOPES:
            for other in self.names[slope_id].get("relatedNames", []):
                self.assertIn(other, self.names, f"{slope_id} → {other}")

    def test_slopes_link_their_places(self) -> None:
        self.assertIn("nm-gotenyama", self.names["nm-saka-gotenyama"]["relatedNames"])
        self.assertIn("nm-kamuro-yama", self.names["nm-saka-kamuro"]["relatedNames"])
        self.assertIn("nm-kirigaya-mura", self.names["nm-saka-kirigaya"]["relatedNames"])
        self.assertIn("nm-yatsuyama", self.names["nm-saka-yatsuyama"]["relatedNames"])


if __name__ == "__main__":
    unittest.main()
