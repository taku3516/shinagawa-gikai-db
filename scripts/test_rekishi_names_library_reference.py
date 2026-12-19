"""品川区立図書館「レファレンス事例集」にある地名（島津山・池田山・花房山）が事典に載っていることを確かめる。

 - 図書館のレファレンス事例集を出典台帳に持ち、各項目から参照すること
 - いずれも通称で、由来は大名の下屋敷・華族の邸であること
 - 回答の「時点」の年を本文に書くこと（現況の言い換えを避ける）
 - 区史料（十三）「品川の地名」という回答の根拠資料を本文に書くこと
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
REF = "sgw-library-reference"

# 名前 → (本文に入る語, 回答の時点の年, 結ぶ項目名)
TARGETS = {
    "島津山": ("島津侯爵邸", "2007年", "東五反田"),
    "池田山": ("池田家", "2007年", "東五反田"),
    "花房山": ("花房子爵", "2000年", "上大崎"),
}


class LibraryReferenceTest(unittest.TestCase):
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
        self.assertIn(REF, self.sources)
        entry = self.sources[REF]
        self.assertEqual(entry["url"], "https://library.city.shinagawa.tokyo.jp/tabid/176/Default.aspx")
        self.assertEqual(entry["publisher"], "品川区立図書館")

    def test_origin_and_source(self) -> None:
        for name, (word, _year, _rel) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertEqual(it["certainty"], "fact", name)
            self.assertTrue(it["origin"], name)
            self.assertIn(word, it["origin"], name)
            self.assertIn("通称", it["summary"] + it["description"], name)
            self.assertEqual(it["areas"], ["osaki"], name)
            self.assertEqual(it["sources"][0]["ref"], REF, name)

    def test_answer_date_and_basis_are_written(self) -> None:
        for name, (_w, year, _rel) in TARGETS.items():
            body = self.item(name)["description"]
            self.assertIn(year, body, name)
            self.assertIn("品川の地名", body, name)

    def test_shimazuyama_has_two_stages(self) -> None:
        # 島津山は、伊達家下屋敷があり、のちに島津侯爵邸ができたという二段の経緯
        o = self.item("島津山")["origin"]
        self.assertIn("伊達家", o)
        self.assertIn("下屋敷", o)

    def test_hanabusayama_residence_checked(self) -> None:
        d = self.item("花房山")["description"]
        self.assertIn("上大崎3丁目", d)

    def test_related_names(self) -> None:
        ids = {i["id"] for i in self.items}
        for name, (_w, _y, rel) in TARGETS.items():
            got = set(self.item(name)["relatedNames"])
            self.assertTrue(got <= ids, name)
            self.assertTrue(got & {x["id"] for x in self.by_name[rel]}, f"{name} が {rel} と結ばれていません")


if __name__ == "__main__":
    unittest.main()
