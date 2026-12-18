"""古戸越橋の項目に、読みの訂正と橋の事実が入ったことを確かめる。

出典はしながわ百科（古戸越橋・しながわ中央公園の項）と、アクティオ「Aktio Note」の
連載記事。どの資料も橋名が付いた理由は述べていないので、origin は空のままにする。
 - 読みは出典どおり「ことごえばし」にする
 - 橋の下の水路を、資料によって品川用水とも古戸越川とも書くので variants に残す
リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
AKTIO = "aktio-kotogoegawa"


def load(var: str, path: str) -> dict:
    source = (ROOT / "data" / path).read_text(encoding="utf-8")
    return extract_object(source, var)


class KodogoeBashiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = load("window.SHINAGAWA_DB.rekishiNames", "rekishi-names.js")
        cls.item = next(i for i in data["items"] if i["id"] == "nm-kodogoe-bashi")
        rekishi = load("window.SHINAGAWA_DB.rekishi", "rekishi.js")
        cls.ledger = {s["id"]: s for s in rekishi["sources"]}

    def test_reading_follows_the_sources(self) -> None:
        # 橋の柱にも「ことごえばし」と刻まれている（しながわ百科）
        self.assertEqual(self.item["kana"], "ことごえばし")

    def test_aktio_is_in_the_ledger(self) -> None:
        self.assertIn(AKTIO, self.ledger)
        self.assertIn("note.aktio.co.jp", self.ledger[AKTIO]["url"])

    def test_origin_stays_empty_because_no_source_says_why(self) -> None:
        self.assertIsNone(self.item["origin"])
        self.assertIn("由来", self.item["summary"])
        self.assertEqual(self.item["certainty"], "fact")

    def test_facts_from_the_new_sources(self) -> None:
        text = self.item["description"]
        for word in ("昭和8年2月", "古戸越川", "平成28年", "避難路"):
            self.assertIn(word, text)

    def test_waterway_disagreement_is_kept(self) -> None:
        claims = "".join(v["claim"] for v in self.item["variants"])
        self.assertIn("品川用水", claims)
        self.assertIn("古戸越川", claims)
        for variant in self.item["variants"]:
            self.assertTrue(variant["locator"])
            self.assertIn(variant["ref"], self.ledger)

    def test_sources_keep_old_and_add_new(self) -> None:
        refs = {s["ref"] for s in self.item["sources"]}
        self.assertTrue({"sgw-rekishikan-kaisetsu-15", "shinagawa-hyakka", AKTIO} <= refs)
        self.assertIn("nm-shinagawa-yosui", self.item["relatedNames"])


if __name__ == "__main__":
    unittest.main()
