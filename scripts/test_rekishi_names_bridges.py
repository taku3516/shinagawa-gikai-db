"""地名の由来事典に足した目黒川の橋18件と、品川橋の由来を確かめる。

出典は「しながわ百科」（品川区教育委員会『品川区の橋と坂』などを引いて、
橋ごとに場所・名称の由来を載せるサイト）。リポジトリの本物のデータで、
 - 橋が種類「川・橋・池」で載り、出典の資源番号が付いていること
 - 由来が書かれていない橋は origin を空にし、書かれた橋には由来が入ること
 - 説が分かれる橋は variants に残すこと
 - 品川橋に由来と別称が入ったこと
を確かめる。
"""

from __future__ import annotations

import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
REF = "shinagawa-hyakka"

# ID → (名前, 地区, 出典の資源番号)
NEW: dict[str, tuple[str, list[str], int]] = {
    "nm-showa-bashi": ("昭和橋", ["shinagawa"], 1011),
    "nm-shin-shinagawa-bashi": ("新品川橋", ["shinagawa"], 1012),
    "nm-suzaki-bashi": ("洲崎橋", ["shinagawa"], 1013),
    "nm-tokai-bashi": ("東海橋", ["shinagawa"], 1014),
    "nm-egawa-bashi": ("荏川橋", ["shinagawa"], 1015),
    "nm-yojin-bashi": ("要津橋", ["shinagawa"], 1016),
    "nm-mitake-bashi": ("三岳橋", ["shinagawa", "osaki"], 1017),
    "nm-morinaga-bashi": ("森永橋", ["shinagawa", "osaki"], 1018),
    "nm-yamamoto-bashi": ("山本橋", ["osaki"], 1019),
    "nm-osaki-bashi": ("大崎橋", ["osaki"], 1021),
    "nm-fureai-k-bashi": ("ふれあいK字橋", ["osaki"], 1022),
    "nm-gotanda-ohashi": ("五反田大橋", ["osaki"], 1023),
    "nm-motomura-bashi": ("本村橋", ["osaki"], 1024),
    "nm-yayama-bashi": ("谷山橋", ["osaki"], 1025),
    "nm-ichiba-bashi": ("市場橋", ["osaki"], 1026),
    "nm-kamenoko-bashi": ("亀の甲橋", ["osaki"], 1027),
    "nm-irugi-bashi": ("居木橋", ["osaki"], 890),
    "nm-onari-bashi": ("御成橋", ["osaki"], 914),
}

# 名の付け方が資料に書かれていない橋
UNKNOWN_ORIGIN = {
    "nm-yojin-bashi", "nm-osaki-bashi", "nm-fureai-k-bashi", "nm-gotanda-ohashi",
}

# 説や別称を variants に並べた数
VARIANTS = {
    "nm-yayama-bashi": 1,
    "nm-onari-bashi": 1,
    "nm-ichiba-bashi": 1,
    "nm-shinagawa-bashi": 3,
}


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class BridgeNamesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.names = {item["id"]: item for item in data["items"]}
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"]: s for s in rekishi["sources"]}

    def test_source_is_in_the_ledger(self) -> None:
        self.assertIn(REF, self.ledger)
        self.assertIn("hagure.jp", self.ledger[REF]["url"])

    def test_all_bridges_exist_as_water(self) -> None:
        for name_id, (name, areas, _) in NEW.items():
            with self.subTest(name=name):
                self.assertIn(name_id, self.names)
                item = self.names[name_id]
                self.assertEqual(item["name"], name)
                self.assertEqual(item["nameKind"], "water")
                self.assertEqual(item["areas"], areas)
                self.assertTrue(item["kana"])
                self.assertTrue(item["description"])

    def test_cited_with_the_resource_number(self) -> None:
        for name_id, (name, _, number) in NEW.items():
            with self.subTest(name=name):
                sources = [s for s in self.names[name_id]["sources"] if s["ref"] == REF]
                self.assertEqual(len(sources), 1)
                self.assertIn(f"資源No.{number}", sources[0]["locator"])

    def test_origin_filled_or_marked_unknown(self) -> None:
        for name_id, (name, _, _) in NEW.items():
            with self.subTest(name=name):
                item = self.names[name_id]
                if name_id in UNKNOWN_ORIGIN:
                    self.assertIsNone(item["origin"])
                    self.assertIn("由来", item["summary"])
                else:
                    self.assertTrue(item["origin"])

    def test_variants(self) -> None:
        for name_id, count in VARIANTS.items():
            with self.subTest(name=name_id):
                variants = self.names[name_id].get("variants", [])
                self.assertEqual(len(variants), count)
                for variant in variants:
                    self.assertEqual(variant["ref"], REF)
                    self.assertIn("資源No.", variant["locator"])

    def test_shinagawa_bashi_gains_origin_and_other_names(self) -> None:
        item = self.names["nm-shinagawa-bashi"]
        self.assertTrue(item["origin"])
        self.assertIn("品川宿", item["origin"])
        text = "".join(v["claim"] for v in item["variants"])
        for word in ("境橋", "行合橋", "中の橋"):
            self.assertIn(word, text)
        # 前の版の事実（高札場・待機所）は残っていること
        self.assertIn("高札場", item["description"])
        self.assertIn("交通待機所", item["description"])
        refs = {s["ref"] for s in item["sources"]}
        self.assertTrue({"sgw-kushi-tsushi-ge", "bunka-online", REF} <= refs)

    def test_ichiba_bashi_uses_primary_sources_for_the_move(self) -> None:
        # 荏原市場の大田市場への移転は平成元年。しながわ百科の平成16年は食い違いとして残す
        item = self.names["nm-ichiba-bashi"]
        self.assertIn("平成元年", item["description"])
        self.assertNotIn("平成16年に大田市場", item["description"])
        self.assertIn("平成16年", item["variants"][0]["claim"])
        refs = {s["ref"] for s in item["sources"]}
        self.assertTrue({"tokyo-shijo-rekishi", "tokyo-ebara-seika-enkaku"} <= refs)
        for ref in ("tokyo-shijo-rekishi", "tokyo-ebara-seika-enkaku"):
            self.assertIn(ref, self.ledger)

    def test_unconfirmed_names_are_not_asserted(self) -> None:
        # 出典が命名理由を述べていない橋は、概要でも理由を断定しない
        for name_id in ("nm-fureai-k-bashi", "nm-gotanda-ohashi"):
            self.assertIsNone(self.names[name_id]["origin"])
            self.assertIn("由来", self.names[name_id]["summary"])

    def test_hearsay_is_tradition(self) -> None:
        # 「と言われる」と伝わる由来は確認済みにしない
        for name_id in ("nm-irugi-bashi", "nm-onari-bashi"):
            self.assertEqual(self.names[name_id]["certainty"], "tradition")

    def test_links_to_existing_places(self) -> None:
        links = {
            "nm-suzaki-bashi": "nm-suzaki",
            "nm-egawa-bashi": "nm-egawa-cho",
            "nm-yayama-bashi": "nm-yatsuyama-mura",
            "nm-irugi-bashi": "nm-irugibashi-mura",
        }
        for name_id, other in links.items():
            self.assertIn(other, self.names[name_id]["relatedNames"])
        for item in self.names.values():
            for other in item.get("relatedNames", []):
                self.assertIn(other, self.names, f"{item['id']} → {other}")

    def test_dates_are_carried_into_descriptions(self) -> None:
        checks = {
            "nm-suzaki-bashi": ("昭和3年",),
            "nm-egawa-bashi": ("昭和3年", "昭和2年"),
            "nm-tokai-bashi": ("大正14年", "平成9年"),
            "nm-yojin-bashi": ("明治6年", "昭和41年"),
            "nm-gotanda-ohashi": ("昭和33年", "寛文11年"),
            "nm-onari-bashi": ("大正7年", "2004年"),
        }
        for name_id, words in checks.items():
            text = self.names[name_id]["description"]
            for word in words:
                self.assertIn(word, text, f"{name_id}: {word}")

    def test_ids_unique(self) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        for name_id in list(NEW) + ["nm-shinagawa-bashi"]:
            self.assertEqual(len(re.findall(rf'"id": "{name_id}"', source)), 1)


if __name__ == "__main__":
    unittest.main()
