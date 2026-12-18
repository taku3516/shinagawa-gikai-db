"""地名の由来事典に足した川・用水・運河・橋の9件を確かめる。

 - 種類「川など水に関するもの」(water) で載り、既存の年表や出典に根拠があること
 - 名の由来が出典に書かれていないものは origin を空にし、書いたものだけ入れること
 - 目黒川の古名のように説が分かれるものは variants に残すこと
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent

# ID → (名前, 地区)
NEW: dict[str, tuple[str, list[str]]] = {
    "nm-meguro-gawa": ("目黒川", ["shinagawa", "osaki"]),
    "nm-ebara-gawa": ("荏原川", ["shinagawa", "osaki"]),
    "nm-shinagawa-yosui": ("品川用水", ["shinagawa", "oi", "ebara"]),
    "nm-mita-yosui": ("三田用水", ["shinagawa", "osaki"]),
    "nm-keihin-unga": ("京浜運河", ["shinagawa", "oi", "yashio"]),
    "nm-shinagawa-bashi": ("品川橋", ["shinagawa"]),
    "nm-yatsuyama-bashi": ("八ッ山橋", ["shinagawa"]),
    "nm-tsukimi-bashi": ("月見橋", ["oi"]),
    "nm-kodogoe-bashi": ("古戸越橋", ["osaki"]),
}

# 名の由来が出典に書かれていないもの（origin を空にする）
UNKNOWN_ORIGIN = {
    "nm-meguro-gawa", "nm-ebara-gawa", "nm-keihin-unga",
    "nm-yatsuyama-bashi", "nm-kodogoe-bashi",
}

# 説が分かれるものの variants の数
VARIANTS = {"nm-meguro-gawa": 3}

# 使ってよい出典（すでに台帳にあるもの）
ALLOWED_REFS = {
    "sgw-kushi-zokushiryo-1", "sgw-kushi-tsushi-jo", "sgw-kushi-tsushi-ge",
    "tokyo-megurogawa-seibi-2024", "tokyo-tachiaigawa-seibi-2015",
    "sgw-rekishikan-kaisetsu-15", "bunka-online", "tokyo-kaijo-koen-shokai", "shinagawa-hyakka",
    "shinagawa-hanakaido", "sgw-kanko-yatsuyama-bashi", "shinagawa-shukuhyakka",
    "aktio-kotogoegawa",
    "sgw-hikari-mizube",
    "sgw-kanko-lightup-bridges",
}


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class WaterNamesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.names = {item["id"]: item for item in data["items"]}
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"] for s in rekishi["sources"]}

    def test_all_exist_as_water(self) -> None:
        for name_id, (name, areas) in NEW.items():
            with self.subTest(name=name):
                self.assertIn(name_id, self.names)
                item = self.names[name_id]
                self.assertEqual(item["name"], name)
                self.assertEqual(item["nameKind"], "water")
                self.assertEqual(item["areas"], areas)
                self.assertTrue(item.get("kana"))
                self.assertTrue(item["description"])

    def test_sources_are_in_the_ledger(self) -> None:
        for name_id, (name, _) in NEW.items():
            with self.subTest(name=name):
                sources = self.names[name_id]["sources"]
                self.assertTrue(sources)
                for source in sources:
                    self.assertIn(source["ref"], ALLOWED_REFS)
                    self.assertIn(source["ref"], self.ledger)
                    self.assertTrue(source["locator"])

    def test_zokushiryo_locators_have_pages(self) -> None:
        # 続資料編1は「〜頁」の書式でページを示す
        for name_id in NEW:
            for source in self.names[name_id]["sources"] + self.names[name_id].get("variants", []):
                if source.get("ref") == "sgw-kushi-zokushiryo-1":
                    self.assertRegex(source["locator"], r"\d+(〜\d+)?頁$")

    def test_origin_only_where_the_source_says(self) -> None:
        for name_id, (name, _) in NEW.items():
            with self.subTest(name=name):
                item = self.names[name_id]
                if name_id in UNKNOWN_ORIGIN:
                    self.assertIsNone(item["origin"])
                    self.assertIn("由来", item["summary"])
                else:
                    self.assertTrue(item["origin"])

    def test_variants_for_disputed_names(self) -> None:
        for name_id, count in VARIANTS.items():
            variants = self.names[name_id].get("variants", [])
            self.assertEqual(len(variants), count)
            for variant in variants:
                self.assertIn(variant["ref"], ALLOWED_REFS)

    def test_old_names_of_meguro_gawa(self) -> None:
        # 目黒川の古名「品川」「荏原川」と、下無川説が書かれていること
        text = "".join(v["claim"] for v in self.names["nm-meguro-gawa"]["variants"])
        for word in ("品川", "荏原川", "下無川"):
            self.assertIn(word, text)

    def test_related_names_resolve_and_link(self) -> None:
        for name_id in NEW:
            for other in self.names[name_id].get("relatedNames", []):
                self.assertIn(other, self.names, f"{name_id} → {other}")
        self.assertIn("nm-meguro-gawa", self.names["nm-ebara-gawa"]["relatedNames"])
        self.assertIn("nm-yatsuyama", self.names["nm-yatsuyama-bashi"]["relatedNames"])
        self.assertIn("nm-tachiai-gawa", self.names["nm-tsukimi-bashi"]["relatedNames"])
        self.assertIn("nm-shinagawa-yosui", self.names["nm-kodogoe-bashi"]["relatedNames"])

    def test_hearsay_and_inference_are_not_marked_confirmed(self) -> None:
        # 古名は推測に基づくので「確認済み」にしない
        for name_id in ("nm-meguro-gawa", "nm-ebara-gawa"):
            self.assertNotEqual(self.names[name_id]["certainty"], "fact")

    def test_dates_are_real_in_descriptions(self) -> None:
        # 年表に載せた数字が説明に正しく写っていること
        checks = {
            "nm-shinagawa-yosui": ("寛文7年", "昭和29年"),
            "nm-mita-yosui": ("享保7年",),
            "nm-kodogoe-bashi": ("平成28年",),
            "nm-tsukimi-bashi": ("昭和44年", "昭和47年"),
            "nm-keihin-unga": ("昭和3年", "昭和13年", "昭和14年"),
        }
        for name_id, words in checks.items():
            text = self.names[name_id]["description"]
            for word in words:
                self.assertIn(word, text, f"{name_id}: {word}")

    def test_ids_are_unique_and_new(self) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        for name_id in NEW:
            self.assertEqual(len(re.findall(rf'"id": "{name_id}"', source)), 1)


if __name__ == "__main__":
    unittest.main()
