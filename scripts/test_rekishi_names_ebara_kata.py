"""荏原地区の方角を表す字名（戸越村・小山村・中延村）が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「荏原地区の地名」の未収録だった5節を、項目として持つこと
 - 区史が推測にとどめる由来は estimate にすること
 - 「上」「東」のような短い名は村名を付けて区別すること
 - 続資料編（一）が出典に入り、locator に底本のページがあること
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
REF = "sgw-kushi-zokushiryo-1"
PAGE = re.compile(r"\d+(〜\d+)?頁")

# 名前 → 本文に入るはずの語
TARGETS: dict[str, str] = {
    "東耕地（戸越村）": "地租改正",
    "北耕地（戸越村）": "平塚1丁目",
    "中三谷": "村の中心",
    "上（中延村）": "上流",
    "東（中延村）": "東部",
}


class EbaraKataTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
        cls.items = data["items"]
        cls.by_name: dict[str, list[dict]] = {}
        for item in cls.items:
            cls.by_name.setdefault(item["name"], []).append(item)

    def item(self, name: str) -> dict:
        found = self.by_name.get(name, [])
        self.assertEqual(len(found), 1, f"{name} は1件だけあるはずです（{len(found)}件）")
        return found[0]

    def test_all_targets_exist_once(self) -> None:
        for name in TARGETS:
            self.item(name)

    def test_estimate_origin_and_keyword(self) -> None:
        for name, word in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["certainty"], "estimate", name)
            self.assertTrue(it["origin"], f"{name} に origin がありません")
            body = it["origin"] + it["summary"] + it["description"]
            self.assertIn(word, body, f"{name} に「{word}」が入っていません")

    def test_kind_area_and_category(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertEqual(it["areas"], ["ebara"], name)
            self.assertEqual(it["categories"], ["placename"], name)

    def test_zoku1_source_has_page(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            refs = [s for s in it["sources"] if s["ref"] == REF]
            self.assertTrue(refs, f"{name} に続資料編（一）の出典がありません")
            for s in refs:
                self.assertIn("荏原地区の地名", s["locator"], name)
                self.assertTrue(PAGE.search(s["locator"]), f"{name}: {s['locator']}")

    def test_current_town_stated(self) -> None:
        # 区史の記す現在の町名の対応が本文にあること
        expect = {
            "東耕地（戸越村）": "西品川3丁目",
            "北耕地（戸越村）": "平塚2丁目",
            "上（中延村）": "荏原6丁目",
            "東（中延村）": "東中延2丁目",
        }
        for name, word in expect.items():
            it = self.item(name)
            self.assertIn(word, it["description"] + it["origin"], name)

    def test_short_names_carry_village(self) -> None:
        # 単独の「上」「東」は他の村と取り違えるので項目名にしない
        self.assertNotIn("上", self.by_name)
        self.assertNotIn("東", self.by_name)

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")

    def test_links(self) -> None:
        ids = {i["id"]: i["name"] for i in self.items}
        self.assertIn("戸越村", [ids[r] for r in self.item("東耕地（戸越村）")["relatedNames"]])
        self.assertIn("三谷", [ids[r] for r in self.item("中三谷")["relatedNames"]])
        self.assertIn("中延村", [ids[r] for r in self.item("上（中延村）")["relatedNames"]])


if __name__ == "__main__":
    unittest.main()
