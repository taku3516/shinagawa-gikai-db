"""八ッ山橋の項目に、名の由来と橋の歴史が入ったことを確かめる。

出典はしながわ観光協会「八ツ山橋」と、品川宿百科（しながわ百景No.017）の項。
二つの資料のあいだには食い違い（岬か洲か、大正の架け替えの年）があるので、
本文で一方に決めず variants に残す。リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
KANKO = "sgw-kanko-yatsuyama-bashi"
HYAKKA = "shinagawa-shukuhyakka"


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class YatsuyamaBashiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.item = next(i for i in data["items"] if i["id"] == "nm-yatsuyama-bashi")
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"]: s for s in rekishi["sources"]}

    def test_sources_are_in_the_ledger(self) -> None:
        for ref in (KANKO, HYAKKA):
            self.assertIn(ref, self.ledger)
        self.assertIn("shinagawa-kanko.or.jp", self.ledger[KANKO]["url"])
        self.assertIn("hagure.jp/sina", self.ledger[HYAKKA]["url"])

    def test_origin_stays_empty_but_place_name_is_explained(self) -> None:
        # 出典は八ッ山の地名の由来を述べるだけで、橋名との関係は述べていない
        self.assertIsNone(self.item["origin"])
        self.assertIn("由来", self.item["summary"])
        self.assertEqual(self.item["certainty"], "fact")
        # 確認できた八ッ山の由来は、橋の説明として載せる
        self.assertIn("八つ", self.item["description"])

    def test_disagreements_are_kept_as_variants(self) -> None:
        claims = "".join(v["claim"] for v in self.item["variants"])
        self.assertIn("岬", claims)
        self.assertIn("洲", claims)
        self.assertIn("大正3年", claims)
        for variant in self.item["variants"]:
            self.assertIn(variant["ref"], (KANKO, HYAKKA))
            self.assertTrue(variant["locator"])

    def test_history_of_the_bridge(self) -> None:
        text = self.item["description"]
        for word in ("明治5年", "跨線橋", "御殿山", "昭和60年", "ゴジラ"):
            self.assertIn(word, text)
        # 前の版の事実（電車の開通、新八ッ山橋）は残っていること
        for word in ("明治37年5月8日", "大正14年3月11日", "昭和38年5月"):
            self.assertIn(word, text)

    def test_sources_keep_old_and_add_new(self) -> None:
        refs = {s["ref"] for s in self.item["sources"]}
        self.assertTrue({"sgw-kushi-tsushi-ge", KANKO, HYAKKA} <= refs)
        self.assertIn("nm-yatsuyama", self.item["relatedNames"])


if __name__ == "__main__":
    unittest.main()
