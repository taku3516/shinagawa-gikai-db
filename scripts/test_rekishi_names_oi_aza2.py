"""大井地区の小字・町名・耕地名が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「大井地区の地名」の字名・耕地名を、項目として持つこと
 - 由来を述べない項目は origin を空にして「由来」に触れること
 - 区史が推定にとどめる由来は estimate、「という」の伝聞は tradition にすること
 - 荏原地区・大崎地区と同名のもの（本村・田向・丸山）は村名を付けて区別すること
 - 区史刊行当時の施設は、今もあるかのような書き方をしないこと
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

# 名前 → (origin を持つか, 確かさ, 本文に入るはずの語)
TARGETS: dict[str, tuple[bool, str, str]] = {
    "御林町": (True, "fact", "官林"),
    "山之内": (True, "fact", "御林山"),
    "上芝・下芝": (False, "fact", "竹芝"),
    "品川原": (False, "fact", "雲雀"),
    "浜川西通耕地": (True, "fact", "諏訪社"),
    "神明腰": (True, "estimate", "神明社"),
    "十王堂下": (True, "tradition", "十王堂"),
    "柳下": (True, "tradition", "柳の清水"),
    "六反田耕地": (True, "estimate", "五反田"),
    "江川耕地": (True, "estimate", "溝"),
    "下ノ田耕地": (False, "fact", "一町免"),
    "柳土手": (True, "tradition", "品川用水"),
    "五反田耕地": (False, "fact", "柳土手"),
    "高田耕地": (True, "estimate", "八景坂"),
    "田畑耕地": (False, "fact", "蔵王権現"),
    "川通耕地": (True, "estimate", "立会川沿い"),
    "経塚通": (True, "tradition", "経読地蔵"),
    "本村（大井村）": (True, "fact", "鹿島神社"),
    "札場": (True, "fact", "高札場"),
    "田向（大井村）": (True, "fact", "田地を隔てて"),
    "田端": (True, "estimate", "台地の端"),
    "南ヵ谷": (True, "estimate", "郷蔵"),
    "丸山（大井村）": (False, "fact", "大場氏"),
    "後川": (True, "estimate", "裏"),
    "内野": (True, "estimate", "不入斗村"),
    "井ノ頭": (True, "tradition", "白鳥池"),
    "狐窪": (True, "estimate", "狐"),
    "大塚": (True, "tradition", "大きな塚"),
    "谷垂耕地": (True, "estimate", "伊藤博文"),
    "篠谷耕地": (True, "tradition", "篠竹"),
}


class OiAza2Test(unittest.TestCase):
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
        for name, (has_origin, certainty, word) in TARGETS.items():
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
        for name in TARGETS:
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertIn("oi", it["areas"], name)
            self.assertEqual(it["categories"], ["placename"], name)

    def test_zoku1_source_has_page(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            refs = [s for s in it["sources"] if s["ref"] == REF]
            self.assertTrue(refs, f"{name} に続資料編（一）の出典がありません")
            for s in refs:
                self.assertIn("大井地区の地名", s["locator"], name)
                self.assertTrue(PAGE.search(s["locator"]), f"{name}: {s['locator']}")

    def test_variants_are_cited(self) -> None:
        for name in ("浜川西通耕地", "後川", "南ヵ谷", "谷垂耕地"):
            it = self.item(name)
            self.assertTrue(it.get("variants"), f"{name} に variants がありません")
            for v in it["variants"]:
                self.assertEqual(v["ref"], REF)
                self.assertTrue(PAGE.search(v["locator"]), name)

    def test_same_name_elsewhere_is_distinguished(self) -> None:
        for name in ("本村", "田向", "丸山"):
            for it in self.by_name.get(name, []):
                self.assertNotIn("oi", it["areas"], f"{name} は村名付きで載せます")

    def test_facilities_are_dated(self) -> None:
        # 丸山：区史が挙げる東急バスの操車場は区史刊行当時のもの
        self.assertIn("区史の刊行当時", self.item("丸山（大井村）")["description"])

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")


if __name__ == "__main__":
    unittest.main()
