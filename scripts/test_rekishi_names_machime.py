"""品川地区の町目・耕地名が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「品川地区の地名」の町目・耕地名・字名を、項目として持つこと
 - 由来を述べない項目は origin を空にして「由来」に触れること
 - 区史が推測にとどめる由来は estimate、「という」の伝聞は tradition にすること
 - 同名の別の土地（大崎の大崎耕地・南品川宿と北品川宿の池下耕地）と区別できること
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

# 名前 → (origin を持つか, 確かさ, 本文に入るはずの語, 主な地区)
TARGETS: dict[str, tuple[bool, str, str, str]] = {
    "池下耕地（北品川宿）": (True, "fact", "溜池", "shinagawa"),
    "居木橋耕地": (True, "fact", "入会地", "osaki"),
    "川添耕地": (True, "fact", "目黒川", "osaki"),
    "大崎耕地（北品川宿）": (True, "estimate", "大崎村", "osaki"),
    "河原耕地": (True, "estimate", "御成橋", "osaki"),
    "宮脇": (True, "fact", "東海寺公用記録", "shinagawa"),
    "山ノ下": (True, "estimate", "八ッ山", "shinagawa"),
    "北三ッ木": (True, "estimate", "地租改正", "osaki"),
    "南品川宿の町目（二〜七丁目）": (True, "estimate", "門前町廃止", "shinagawa"),
    "根河原耕地": (True, "estimate", "山裾", "shinagawa"),
    "株木耕地": (True, "estimate", "記録がない", "shinagawa"),
    "大崎耕地（南品川宿）": (False, "fact", "入会地", "osaki"),
    "石地耕地": (True, "tradition", "やせた耕地", "shinagawa"),
    "池下耕地（南品川宿）": (True, "fact", "溜池", "shinagawa"),
    "三竹（二日五日市村）": (True, "fact", "三竹稲荷社", "shinagawa"),
}


class MachimeTest(unittest.TestCase):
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

    def test_origin_certainty_and_keyword(self) -> None:
        for name, (has_origin, certainty, word, _area) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["certainty"], certainty, name)
            if has_origin:
                self.assertTrue(it["origin"], f"{name} に origin がありません")
            else:
                self.assertIsNone(it["origin"], f"{name} は origin を空にします")
                text = (it.get("summary") or "") + (it.get("description") or "")
                self.assertIn("由来", text, f"{name} は由来に触れてください")
            body = (it.get("origin") or "") + it["summary"] + it["description"]
            self.assertIn(word, body, f"{name} に「{word}」が入っていません")

    def test_kind_area_and_category(self) -> None:
        for name, (_o, _c, _w, area) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertIn(area, it["areas"], name)
            self.assertEqual(it["categories"], ["placename"], name)

    def test_zoku1_source_has_page(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            refs = [s for s in it["sources"] if s["ref"] == REF]
            self.assertTrue(refs, f"{name} に続資料編（一）の出典がありません")
            for s in refs:
                self.assertIn("品川地区の地名", s["locator"], name)
                self.assertTrue(PAGE.search(s["locator"]), f"{name}: {s['locator']}")

    def test_variants_are_cited(self) -> None:
        for name in ("根河原耕地", "三竹（二日五日市村）"):
            it = self.item(name)
            self.assertTrue(it.get("variants"), f"{name} に variants がありません")
            for v in it["variants"]:
                self.assertEqual(v["ref"], REF)
                self.assertTrue(PAGE.search(v["locator"]), name)

    def test_machime_ranges(self) -> None:
        it = self.item("南品川宿の町目（二〜七丁目）")
        text = it["description"]
        self.assertIn("二丁目", text)
        self.assertIn("七丁目", text)

    def test_same_name_is_distinguished(self) -> None:
        # 大崎地区の「大崎耕地」「池下」などと取り違えない
        self.assertIn("池下", self.item("池下耕地（北品川宿）")["name"])
        self.assertNotEqual(
            self.item("池下耕地（北品川宿）")["id"], self.item("池下耕地（南品川宿）")["id"]
        )

    def test_dated_facilities(self) -> None:
        # 区史が挙げる御殿山小学校は、今もあるかのように書かない
        text = self.item("池下耕地（北品川宿）")["description"]
        self.assertIn("区史", text)

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")


if __name__ == "__main__":
    unittest.main()
