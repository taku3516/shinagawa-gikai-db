"""地名の由来事典に足した、ライトアップされている橋4件と、森永橋の補足を確かめる。

出典は品川区「ヒカリの水辺プロジェクト」（13橋の場所の一覧）、しながわ観光協会
「しながわの水辺を彩るライトアップ」、しながわ百科（かもめ橋の項）。
 - 4橋が「川・橋・池」で載り、場所が区の一覧どおりであること
 - 名の付け方が書かれているのは鈴懸歩道橋だけで、ほかは由来を空にすること
 - 資料のあいだの食い違い（かもめ橋の形式）を variants に残すこと
 - 森永橋に、橋が架けられた事情が足されたこと
をリポジトリの本物のデータで確かめる。
小関橋は、読みを確かめられる資料が無いので足さない。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
CITY = "sgw-hikari-mizube"
KANKO = "sgw-kanko-lightup-bridges"
HYAKKA = "shinagawa-hyakka"

# ID → (名前, 地区)
NEW = {
    "nm-suzukake-hodokyo": ("鈴懸歩道橋", ["shinagawa", "osaki"]),
    "nm-kamome-bashi": ("かもめ橋", ["oi", "yashio"]),
    "nm-katsushima-bashi": ("勝島橋", ["oi", "yashio"]),
    "nm-aile-bashi": ("アイル橋", ["shinagawa"]),
}
UNKNOWN_ORIGIN = {
    "nm-kamome-bashi", "nm-katsushima-bashi", "nm-aile-bashi",
}
VARIANTS = {"nm-kamome-bashi": 1}


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class LightupBridgesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.names = {item["id"]: item for item in data["items"]}
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"]: s for s in rekishi["sources"]}

    def test_sources_are_in_the_ledger(self) -> None:
        self.assertIn("city.shinagawa.tokyo.jp", self.ledger[CITY]["url"])
        self.assertEqual(self.ledger[CITY]["publisher"], "品川区")
        self.assertIn("shinagawa-kanko.or.jp", self.ledger[KANKO]["url"])

    def test_all_exist_as_water(self) -> None:
        for name_id, (name, areas) in NEW.items():
            with self.subTest(name=name):
                item = self.names[name_id]
                self.assertEqual(item["name"], name)
                self.assertEqual(item["nameKind"], "water")
                self.assertEqual(item["areas"], areas)
                self.assertTrue(item["kana"])
                self.assertTrue(item["description"])
                self.assertIn(CITY, {s["ref"] for s in item["sources"]})
                for source in item["sources"]:
                    self.assertIn(source["ref"], self.ledger)
                    self.assertTrue(source["locator"])

    def test_origin_only_where_the_source_says(self) -> None:
        for name_id, (name, _) in NEW.items():
            with self.subTest(name=name):
                item = self.names[name_id]
                if name_id in UNKNOWN_ORIGIN:
                    self.assertIsNone(item["origin"])
                    self.assertIn("由来", item["summary"])
                else:
                    self.assertTrue(item["origin"])

    def test_suzukake_comes_from_the_plane_trees(self) -> None:
        item = self.names["nm-suzukake-hodokyo"]
        self.assertIn("プラタナス", item["origin"])
        self.assertIn("鈴懸", item["origin"])
        self.assertEqual(item["certainty"], "fact")
        self.assertIn(KANKO, {s["ref"] for s in item["sources"]})

    def test_variants(self) -> None:
        for name_id, count in VARIANTS.items():
            variants = self.names[name_id].get("variants", [])
            self.assertEqual(len(variants), count)
            for variant in variants:
                self.assertIn(variant["ref"], self.ledger)
                self.assertTrue(variant["locator"])
        text = "".join(v["claim"] for v in self.names["nm-kamome-bashi"]["variants"])
        self.assertIn("斜張橋", text)
        self.assertIn("吊り橋", text)

    def test_locations_follow_the_city_list(self) -> None:
        checks = {
            "nm-kamome-bashi": ("京浜運河", "勝島1丁目", "八潮5丁目"),
            "nm-katsushima-bashi": ("京浜運河", "勝島1丁目", "八潮4丁目"),
            "nm-aile-bashi": ("天王洲南運河", "東品川2丁目", "東品川3丁目"),
            "nm-suzukake-hodokyo": ("目黒川", "北品川5丁目", "大崎1丁目"),
        }
        for name_id, words in checks.items():
            for word in words:
                self.assertIn(word, self.names[name_id]["description"], f"{name_id}: {word}")

    def test_related_names_resolve(self) -> None:
        for name_id in NEW:
            related = self.names[name_id]["relatedNames"]
            for other in related:
                self.assertIn(other, self.names)
        self.assertIn("nm-keihin-unga", self.names["nm-kamome-bashi"]["relatedNames"])
        self.assertIn("nm-meguro-gawa", self.names["nm-suzukake-hodokyo"]["relatedNames"])

    def test_morinaga_bashi_gains_the_reason_it_was_built(self) -> None:
        item = self.names["nm-morinaga-bashi"]
        self.assertIn("通勤", item["description"])
        self.assertIn(KANKO, {s["ref"] for s in item["sources"]})
        # 前の版の事実は残っていること
        self.assertIn("森永製菓", item["origin"])


if __name__ == "__main__":
    unittest.main()
