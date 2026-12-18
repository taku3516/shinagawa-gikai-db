"""地名の由来事典に足した、八潮橋と平塚橋を確かめる。

出典はしながわ百科（八潮橋・品川用水 平塚橋の碑の項）。どちらも橋名の理由は
書かれていないので、origin は空のままにする。
 - 八潮橋：八潮団地と東品川を結ぶ運河の橋
 - 平塚橋：品川用水と旧中原街道が交わるあたりにあった橋（いまは解説板だけ）
 - しながわ百科が品川用水の完成を「寛政九年（1669年）」と書く食い違いを variants に残す
リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
HYAKKA = "shinagawa-hyakka"


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class YashioHiratsukaBridgesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.names = {item["id"]: item for item in data["items"]}
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"]: s for s in rekishi["sources"]}

    def test_both_exist_as_water_without_origin(self) -> None:
        for name_id, name, kana in (
            ("nm-yashio-bashi", "八潮橋", "やしおばし"),
            ("nm-hiratsuka-bashi", "平塚橋", "ひらつかばし"),
        ):
            with self.subTest(name=name):
                item = self.names[name_id]
                self.assertEqual((item["name"], item["kana"]), (name, kana))
                self.assertEqual(item["nameKind"], "water")
                self.assertIsNone(item["origin"])
                self.assertIn("由来", item["summary"])
                self.assertEqual(item["certainty"], "fact")
                self.assertTrue(item["description"])
                for source in item["sources"]:
                    self.assertEqual(source["ref"], HYAKKA)
                    self.assertIn(source["ref"], self.ledger)
                    self.assertTrue(source["locator"])
                for other in item["relatedNames"]:
                    self.assertIn(other, self.names)

    def test_yashio_bashi_facts(self) -> None:
        item = self.names["nm-yashio-bashi"]
        self.assertIn("414", item["description"])
        self.assertIn("東品川", item["description"])
        self.assertIn("資源No.741", item["sources"][0]["locator"])
        self.assertIn("nm-yashio", item["relatedNames"])

    def test_hiratsuka_bashi_facts(self) -> None:
        item = self.names["nm-hiratsuka-bashi"]
        self.assertIn("旧中原街道", item["description"])
        self.assertIn("平成13年", item["description"])
        self.assertIn("nm-shinagawa-yosui", item["relatedNames"])
        self.assertIn("nm-town-hiratsuka", item["relatedNames"])
        self.assertIn("資源No.782", item["sources"][0]["locator"])

    def test_source_year_error_is_recorded(self) -> None:
        variants = self.names["nm-hiratsuka-bashi"]["variants"]
        self.assertEqual(len(variants), 1)
        claim = variants[0]["claim"]
        for word in ("寛政九年", "1669", "寛文"):
            self.assertIn(word, claim)
        self.assertEqual(variants[0]["ref"], HYAKKA)
        self.assertTrue(variants[0]["locator"])
        # 本文は、出典が誤っている完成年を採らない
        self.assertNotIn("寛政", self.names["nm-hiratsuka-bashi"]["description"])


if __name__ == "__main__":
    unittest.main()
