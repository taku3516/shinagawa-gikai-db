"""品川地区の小字・町名の由来が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「品川地区の地名」の小字・町名を、項目として持つこと
 - 由来を示す項目は origin を持ち、区史が由来を示さないものは origin を空にして「由来」に触れること
 - 続資料編（一）が出典に入り、locator に底本のページがあること
 - 異説・別表記は variants に出典付きで並ぶこと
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

# 名前 → (origin を持つか, 確かさ, origin か summary か description に入るはずの語, 地区)
TARGETS: dict[str, tuple[bool, str, str, list[str]]] = {
    "小泉長屋": (True, "tradition", "小泉屋", ["shinagawa"]),
    "溜屋横町": (False, "fact", "鳥海橋", ["shinagawa"]),
    "芝の前": (True, "estimate", "竹柴の浦", ["shinagawa"]),
    "百段": (True, "estimate", "段々", ["osaki"]),
    "小関耕地": (True, "estimate", "関所", ["shinagawa"]),
    "山の腰": (True, "estimate", "御殿山", ["shinagawa"]),
    "会下の台": (True, "tradition", "清台寺", ["shinagawa"]),
    "北品川入谷": (False, "fact", "枝郷", ["osaki"]),
    "山岸": (True, "estimate", "切り立った", ["shinagawa"]),
    "天王横町": (True, "fact", "牛頭天王", ["shinagawa"]),
    "後路町": (True, "estimate", "裏手", ["shinagawa"]),
    "御蔵山": (True, "fact", "郷倉", ["shinagawa"]),
    "南馬場町": (True, "tradition", "鈴木道胤", ["shinagawa"]),
    "三軒家町": (True, "tradition", "三軒", ["shinagawa"]),
    "三ッ木耕地": (True, "estimate", "高台", ["osaki"]),
    "三岳耕地": (True, "fact", "三岳権現社", ["osaki", "shinagawa"]),
    "浅間台": (True, "estimate", "富士山", ["shinagawa"]),
    "苗木原": (True, "tradition", "苗木", ["osaki"]),
    "裏五丁目": (True, "fact", "妙国寺", ["shinagawa"]),
    "観音前": (True, "tradition", "観音堂", ["shinagawa"]),
    "利田新地": (True, "fact", "利田吉左衛門", ["shinagawa"]),
    "三ッ木台": (True, "estimate", "入会地", ["osaki"]),
    "山崎耕地": (True, "estimate", "外れ", ["osaki"]),
}


class ShinagawaAzaTest(unittest.TestCase):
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
        for name, (has_origin, certainty, word, _areas) in TARGETS.items():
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
        for name, (_o, _c, _w, areas) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertEqual(it["areas"], areas, name)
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
        for name in ("山の腰", "会下の台", "後路町", "御蔵山", "三ッ木耕地", "三岳耕地", "浅間台", "百段"):
            it = self.item(name)
            self.assertTrue(it.get("variants"), f"{name} に異説・別表記がありません")
            for v in it["variants"]:
                self.assertEqual(v["ref"], REF, name)
                self.assertTrue(PAGE.search(v["locator"]), name)

    def test_asaman_dai_cites_both_villages(self) -> None:
        it = self.item("浅間台")
        pages = " ".join(s["locator"] for s in it["sources"] if s["ref"] == REF)
        self.assertIn("36頁", pages)
        self.assertIn("42〜43頁", pages)

    def test_school_is_dated_to_the_book(self) -> None:
        # 学校名が今も残るかのように書かない（閉校・統合がありうる）
        it = self.item("浅間台")
        self.assertIn("区史の刊行当時", it["description"])

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")

    def test_baba_machi_pair_is_linked(self) -> None:
        self.assertIn(self.item("北馬場町")["id"], self.item("南馬場町")["relatedNames"])


if __name__ == "__main__":
    unittest.main()
