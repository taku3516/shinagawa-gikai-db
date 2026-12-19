"""商店街の名（戸越銀座商店街・北品川商店街）が、地名の由来事典に載っていることを確かめる。

 - しながわ観光協会の2ページを出典台帳に持ち、各項目から参照すること
 - 戸越銀座は、関東大震災の銀座のレンガを敷いたことによる命名を由来として持つこと
 - 北品川商店街は、街の名の由来ではなく「発足のきっかけ」であることを本文で区別すること
 - 成立年の書かれていない戸越銀座に、年を創作しないこと
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FEATURE_REF = "shinagawa-kanko-shotengai"
TOGOSHIGINZA_REF = "shinagawa-kanko-togoshiginza"


class ShotengaiTest(unittest.TestCase):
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
        for ref, url in ((FEATURE_REF, "https://shinagawa-kanko.or.jp/featured/shotengai/"),
                         (TOGOSHIGINZA_REF, "https://shinagawa-kanko.or.jp/spot/togoshiginza/")):
            self.assertIn(ref, self.sources)
            self.assertEqual(self.sources[ref]["url"], url)
            self.assertEqual(self.sources[ref]["publisher"], "しながわ観光協会")

    def test_togoshiginza(self) -> None:
        it = self.item("戸越銀座商店街")
        self.assertEqual(it["certainty"], "fact")
        self.assertEqual(it["nameKind"], "other")
        self.assertEqual(it["areas"], ["ebara"])
        self.assertIn("関東大震災", it["origin"])
        self.assertIn("レンガ", it["origin"])
        refs = {s["ref"] for s in it["sources"]}
        self.assertIn(TOGOSHIGINZA_REF, refs)
        self.assertIn(FEATURE_REF, refs)
        # 成立年はページに書かれていないので、年を創作しない
        self.assertIn("成立の年", it["description"])

    def test_kita_shinagawa_shotengai(self) -> None:
        it = self.item("北品川商店街")
        self.assertEqual(it["areas"], ["shinagawa"])
        self.assertIn("1959年ごろ", it["description"] + it["origin"])
        self.assertIn("街灯会", it["origin"])
        # 「北品川」という名の意味ではなく発足のきっかけだと区別する
        self.assertIn("発足", it["origin"])
        self.assertIn("町名", it["description"])
        self.assertEqual(it["sources"][0]["ref"], FEATURE_REF)

    def test_dated_page(self) -> None:
        for name in ("戸越銀座商店街", "北品川商店街"):
            self.assertRegex(self.item(name)["description"], r"20\d\d年", name)

    def test_related_names(self) -> None:
        ids = {i["id"] for i in self.items}
        for name, rel in (("戸越銀座商店街", "戸越村"), ("北品川商店街", "北品川")):
            it = self.item(name)
            got = set(it["relatedNames"])
            self.assertTrue(got <= ids, name)
            self.assertTrue(got & {x["id"] for x in self.by_name[rel]}, f"{name} が {rel} と結ばれていません")
        self.assertIn(self.item("戸越公園")["id"], self.item("戸越銀座商店街")["relatedNames"])


if __name__ == "__main__":
    unittest.main()
