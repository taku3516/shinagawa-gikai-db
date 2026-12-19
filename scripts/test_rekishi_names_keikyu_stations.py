"""京急本線の品川区内5駅（北品川・新馬場・青物横丁・鮫洲・立会川）が、地名の由来事典に載っていることを確かめる。

 - 京急電鉄の駅紹介ページを出典台帳に持ち、各駅の項目から参照すること
 - 由来を述べない北品川駅は origin を空にして「由来」に触れること
 - 「らしい」「伝えられる」とされる由来は estimate / tradition にすること
 - 区の地名の項目（鮫洲・立会川・青物横町・北馬場町・南馬場町）と結ぶこと
 - 開業・改称・移設の年月日を、ページが述べたとおりに書くこと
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
REF = "keikyu-kakueki"

# 名前 → (origin を持つか, 確かさ, 本文に入るはずの語, 結ぶ項目名)
TARGETS: dict[str, tuple[bool, str, str, list[str]]] = {
    "北品川駅": (False, "fact", "八ッ山停留場", ["北品川"]),
    "新馬場駅": (True, "fact", "馬場", ["北馬場町", "南馬場町"]),
    "青物横丁駅": (True, "estimate", "青物", ["青物横町"]),
    "鮫洲駅": (True, "tradition", "鮫洲崎", ["鮫洲"]),
    "立会川駅": (True, "tradition", "滝間川", ["立会川"]),
}


class KeikyuStationsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
        cls.items = data["items"]
        cls.by_name: dict[str, list[dict]] = {}
        for item in cls.items:
            cls.by_name.setdefault(item["name"], []).append(item)
        meta = (ROOT / "data" / "rekishi.js").read_text(encoding="utf-8")
        cls.ledger = extract_object(meta, "window.SHINAGAWA_DB.rekishi")
        cls.source_ids = {s["id"] for s in cls.ledger.get("sources", [])}

    def item(self, name: str) -> dict:
        found = self.by_name.get(name, [])
        self.assertEqual(len(found), 1, f"{name} は1件だけあるはずです（{len(found)}件）")
        return found[0]

    def test_ledger_has_keikyu(self) -> None:
        self.assertIn(REF, self.source_ids)
        entry = next(s for s in self.ledger["sources"] if s["id"] == REF)
        self.assertTrue(entry["url"].startswith("https://www.keikyu.co.jp/"))
        self.assertEqual(entry["publisher"], "京浜急行電鉄")

    def test_all_targets_exist_once(self) -> None:
        for name in TARGETS:
            self.item(name)

    def test_origin_certainty_and_keyword(self) -> None:
        for name, (has_origin, certainty, word, _rel) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["certainty"], certainty, name)
            if has_origin:
                self.assertTrue(it["origin"], f"{name} に origin がありません")
            else:
                self.assertIsNone(it["origin"], name)
                self.assertIn("由来", it["summary"] + it["description"], name)
            body = (it.get("origin") or "") + it["summary"] + it["description"]
            self.assertIn(word, body, f"{name} に「{word}」が入っていません")

    def test_kind_area_and_category(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertIn("placename", it["categories"], name)
            self.assertIn("transport", it["categories"], name)

    def test_source_is_keikyu_only_and_dated(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            refs = [s for s in it["sources"] if s["ref"] == REF]
            self.assertTrue(refs, name)
            self.assertIn("駅", refs[0]["locator"], name)
            # 開業の年月日がある
            self.assertRegex(it["description"], r"明治37年（1904年）5月8日|昭和51年（1976年）10月15日", name)

    def test_related_names(self) -> None:
        ids = {i["id"] for i in self.items}
        for name, (_o, _c, _w, related) in TARGETS.items():
            it = self.item(name)
            got = {r for r in it.get("relatedNames") or []}
            self.assertTrue(got <= ids, name)
            for rel_name in related:
                targets = [x["id"] for x in self.by_name.get(rel_name, [])]
                self.assertTrue(targets, f"{rel_name} が事典にありません")
                self.assertTrue(got & set(targets), f"{name} が {rel_name} と結ばれていません")

    def test_aomono_yokocho_rename_is_unknown(self) -> None:
        it = self.item("青物横丁駅")
        self.assertIn("記録", it["description"])
        self.assertIn("横町", it["description"])

    def test_station_moved_and_renamed(self) -> None:
        self.assertIn("昭和19年（1944年）5月", self.item("鮫洲駅")["description"])
        self.assertIn("大正13年（1924年）4月", self.item("北品川駅")["description"])
        self.assertIn("北馬場駅", self.item("新馬場駅")["description"])

    def test_tachiai_has_other_theories(self) -> None:
        it = self.item("立会川駅")
        self.assertIn("さまざまな説", it["origin"] + it["description"])


if __name__ == "__main__":
    unittest.main()
