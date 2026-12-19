"""品川区の公園名（文庫の森・戸越公園）が、地名の由来事典に載っていることを確かめる。

 - しながわ観光協会の2ページを出典台帳に持ち、各項目から参照すること
 - 文庫の森は、三井文庫にちなむ名付けを由来として持つこと
 - 戸越公園は、名の由来が述べられていないので origin を空にし「由来」に触れること
 - 開園・移管の年や、公園の所在（豊町）が、ページどおりに書かれていること
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
PARKS_REF = "shinagawa-kanko-parks"
TOGOSHI_REF = "shinagawa-kanko-togoshi-park"


class ParksTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        cls.items = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")["items"]
        cls.by_name = {}
        for i in cls.items:
            cls.by_name.setdefault(i["name"], []).append(i)
        meta = (ROOT / "data" / "rekishi.js").read_text(encoding="utf-8")
        cls.sources = {s["id"]: s for s in extract_object(meta, "window.SHINAGAWA_DB.rekishi")["sources"]}

    def item(self, name: str) -> dict:
        found = self.by_name.get(name, [])
        self.assertEqual(len(found), 1, f"{name} は1件だけあるはずです（{len(found)}件）")
        return found[0]

    def test_ledger(self) -> None:
        for ref, url in ((PARKS_REF, "https://shinagawa-kanko.or.jp/featured/parks/"),
                         (TOGOSHI_REF, "https://shinagawa-kanko.or.jp/spot/togoshipark/")):
            self.assertIn(ref, self.sources)
            self.assertEqual(self.sources[ref]["url"], url)
            self.assertEqual(self.sources[ref]["publisher"], "しながわ観光協会")

    def test_bunko_no_mori(self) -> None:
        it = self.item("文庫の森")
        self.assertTrue(it["origin"])
        self.assertIn("三井文庫", it["origin"])
        self.assertIn("1918年", it["origin"] + it["description"])
        self.assertEqual(it["certainty"], "fact")
        self.assertEqual(it["nameKind"], "other")
        self.assertEqual(it["areas"], ["ebara"])
        self.assertEqual(it["sources"][0]["ref"], PARKS_REF)

    def test_togoshi_park(self) -> None:
        it = self.item("戸越公園")
        self.assertIsNone(it["origin"])
        self.assertIn("由来", it["summary"] + it["description"])
        text = it["summary"] + it["description"]
        for word in ("細川", "昭和10年（1935年）", "昭和25年（1950年）"):
            self.assertIn(word, text)
        self.assertEqual(it["areas"], ["ebara"])
        self.assertEqual(it["sources"][0]["ref"], TOGOSHI_REF)

    def test_dated_present_tense(self) -> None:
        # 防災備蓄倉庫としての使用などは、ページの掲載時点であることを示す
        it = self.item("文庫の森")
        self.assertIn("2023年", it["description"])

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in ("文庫の森", "戸越公園"):
            rel = self.item(name).get("relatedNames") or []
            self.assertTrue(rel, name)
            for r in rel:
                self.assertIn(r, ids)
        self.assertIn(self.item("豊町")["id"], self.item("文庫の森")["relatedNames"])
        self.assertIn(self.item("戸越村")["id"], self.item("戸越公園")["relatedNames"])


if __name__ == "__main__":
    unittest.main()
