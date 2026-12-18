"""地名の由来事典に足した立会川の橋（浜川橋・弁天橋・桜橋）と、月見橋の由来を確かめる。

出典は NPO法人しながわ花海道「名のある橋と坂」（『新編武蔵風土記稿』などを引く）と、
しながわ百科（浜川橋（涙橋）の項）。リポジトリの本物のデータで、
 - 新しい橋が「川・橋・池」で載り、出典の箇所が書かれていること
 - 出典自身が推測としている由来は「推定」にし、確認済みにしないこと
 - 涙橋の通称は言い伝えとして別に残すこと
 - 月見橋に旧名と由来の説が入ったこと
を確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
NPO = "shinagawa-hanakaido"

# ID → (名前, 確からしさ)
NEW = {
    "nm-hamakawa-bashi": ("浜川橋", "fact"),
    "nm-benten-bashi": ("弁天橋", "estimate"),
    "nm-sakura-bashi": ("桜橋", "estimate"),
}


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class TachiaiBridgesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.names = {item["id"]: item for item in data["items"]}
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"]: s for s in rekishi["sources"]}

    def test_source_is_in_the_ledger(self) -> None:
        self.assertIn(NPO, self.ledger)
        self.assertIn("hanakaido.org", self.ledger[NPO]["url"])

    def test_new_bridges_are_water_with_origin(self) -> None:
        for name_id, (name, certainty) in NEW.items():
            with self.subTest(name=name):
                item = self.names[name_id]
                self.assertEqual(item["name"], name)
                self.assertEqual(item["nameKind"], "water")
                self.assertEqual(item["certainty"], certainty)
                self.assertTrue(item["origin"])
                self.assertTrue(item["kana"])
                self.assertIn("nm-tachiai-gawa", item["relatedNames"])
                self.assertIn(NPO, {s["ref"] for s in item["sources"]})
                for source in item["sources"]:
                    self.assertIn(source["ref"], self.ledger)

    def test_hamakawa_bashi_has_nickname_as_tradition(self) -> None:
        item = self.names["nm-hamakawa-bashi"]
        self.assertIn("浜川", item["origin"])
        self.assertIn("nm-hamakawa-cho", item["relatedNames"])
        claims = "".join(v["claim"] for v in item["variants"])
        self.assertIn("涙橋", claims)
        self.assertIn("言い伝え", claims)
        self.assertIn("昭和9年", item["description"])
        refs = {s["ref"] for s in item["sources"]}
        self.assertTrue({"sgw-kushi-zokushiryo-1", "shinagawa-hyakka"} <= refs)

    def test_tsukimi_bashi_gains_old_name_and_origin(self) -> None:
        item = self.names["nm-tsukimi-bashi"]
        self.assertTrue(item["origin"])
        self.assertIn("下立会橋", item["origin"] + item["description"])
        self.assertIn("月見台", item["origin"])
        # 推測を含む由来は確認済みにしない
        self.assertEqual(item["certainty"], "estimate")
        self.assertNotIn("書かれていません", item["summary"])
        # 前の版の事実（暗渠になった年）は残っていること
        self.assertIn("昭和44年", item["description"])
        self.assertIn("昭和47年", item["description"])
        refs = {s["ref"] for s in item["sources"]}
        self.assertTrue({"tokyo-tachiaigawa-seibi-2015", NPO} <= refs)

    def test_inferred_origins_are_attributed(self) -> None:
        # 出典自身が「思われる」「考えられる」とする由来は、本文でも断定しない
        for name_id in ("nm-benten-bashi", "nm-sakura-bashi", "nm-tsukimi-bashi"):
            origin = self.names[name_id]["origin"]
            self.assertRegex(origin, "考えられる|思われる|とみられる|ようだ")


if __name__ == "__main__":
    unittest.main()
