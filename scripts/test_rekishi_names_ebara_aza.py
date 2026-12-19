"""荏原地区の小字・村の由来が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「荏原地区の地名」の小字と村を、項目として持つこと
 - 由来を示す項目は origin を持ち、区史が由来を示さないものは origin を空にして「由来」に触れること
 - 続資料編（一）が出典に入り、locator に底本のページがあること
 - 同じ名が複数の村にある小字は、村名で区別されていること
 - 既存の戸越村・中延村・上蛇窪村に、続資料編（一）の記述が足されていること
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

# 名前 → (origin を持つか, 確かさ, origin か summary か description に入るはずの語)
TARGETS: dict[str, tuple[bool, str, str]] = {
    # 上蛇窪村
    "谷戸": (True, "estimate", "集落"),
    "フカンボウ": (True, "estimate", "深田"),
    "塚田": (True, "estimate", "塚"),
    "前田（上蛇窪村）": (True, "estimate", "上神明社"),
    "谷中": (True, "estimate", "湿地"),
    "関根": (True, "estimate", "堰"),
    "中通（上蛇窪村）": (True, "estimate", "中通耕地"),
    "宮前（上蛇窪村）": (True, "fact", "上神明社"),
    "大原（上蛇窪村）": (True, "estimate", "平坦な台地"),
    "左近山": (True, "tradition", "名主"),
    # 下蛇窪村
    "下村": (True, "estimate", "鎧ヶ台"),
    "西耕地（下蛇窪村）": (True, "estimate", "長徳寺"),
    "道上": (True, "estimate", "品川出道"),
    "上ヶ谷西": (False, "fact", "上ヶ谷"),
    "大間窪": (True, "estimate", "窪地"),
    "宮田": (True, "estimate", "神田"),
    "原（下蛇窪村）": (True, "estimate", "大塚原"),
    "中谷戸": (True, "estimate", "集落"),
    # 戸越村
    "唐ヶ崎": (True, "estimate", "微高地"),
    "辻": (True, "estimate", "十字路"),
    "中通（戸越村）": (True, "estimate", "碑文谷道"),
    "藪清水": (True, "estimate", "戸越八幡神社"),
    "岩清水": (True, "estimate", "湧き水"),
    "鎗ヶ崎": (True, "estimate", "槍"),
    "中原": (True, "fact", "中原街道"),
    "道栄窪": (True, "estimate", "地蔵の辻"),
    "一本杉": (True, "estimate", "杉"),
    "宮前（戸越村）": (True, "estimate", "戸越八幡神社"),
    "古戸越": (False, "fact", "古戸越橋"),
    "後地": (False, "fact", "後地小学校"),
    "鴈間": (True, "estimate", "雁"),
    "田向": (True, "estimate", "鎮守"),
    # 小山村
    "小山村": (True, "estimate", "尾山"),
    "小山御林": (True, "fact", "御林"),
    "平塚（小字）": (True, "estimate", "塚"),
    "滝ノ原": (True, "estimate", "高台"),
    "三谷": (True, "estimate", "新田"),
    "池之谷": (True, "fact", "弁天池"),
    "根川原": (True, "fact", "台地の麓"),
    "大上": (True, "estimate", "上流"),
    "平滝": (True, "estimate", "滝原"),
    "南耕地（小山村）": (True, "estimate", "向井"),
    # 中延村
    "本村": (True, "estimate", "高札"),
    "セト原": (True, "estimate", "中原街道"),
    "大原（中延村）": (True, "estimate", "大原北"),
    "天沼": (True, "estimate", "雨水"),
    "丸山": (False, "fact", "入城塚"),
    "滝合": (True, "estimate", "立会川"),
    "矢之橋": (True, "tradition", "矢"),
    "谷向": (False, "fact", "細川家"),
    "牧野": (True, "tradition", "長岡藩"),
    "源氏前": (True, "estimate", "旗岡八幡神社"),
    "四段田": (True, "estimate", "四反"),
    "屋鋪下": (True, "estimate", "鏑木家"),
    "清水頭": (True, "estimate", "亀"),
    "向（中延村）": (True, "estimate", "立会川"),
    "一町目": (True, "estimate", "一町免"),
}

VILLAGE_ITEMS = {"小山村": "old-village"}


class EbaraAzaTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
        cls.items = data["items"]
        cls.by_name = {}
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

    def test_kind_and_area(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            self.assertEqual(it["nameKind"], VILLAGE_ITEMS.get(name, "other"), name)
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

    def test_same_name_in_several_villages_is_disambiguated(self) -> None:
        for base in ("前田", "中通", "宮前", "大原", "西耕地", "原", "南耕地", "向"):
            self.assertNotIn(base, self.by_name, f"{base} は村名で区別してください")

    def test_hiratsuka_cites_three_villages(self) -> None:
        it = self.item("平塚（小字）")
        pages = " ".join(s["locator"] for s in it["sources"] if s["ref"] == REF)
        for page in ("108", "111〜112", "117"):
            self.assertIn(page, pages)

    def test_variants_are_cited(self) -> None:
        for name in ("辻", "三谷", "大間窪", "谷向", "後地", "下村"):
            it = self.item(name)
            self.assertTrue(it.get("variants"), f"{name} に異説がありません")
            for v in it["variants"]:
                self.assertEqual(v["ref"], REF, name)
                self.assertTrue(PAGE.search(v["locator"]), name)

    def test_existing_nakanobu_mura_now_has_origin(self) -> None:
        it = self.item("中延村")
        self.assertTrue(it["origin"])
        self.assertNotIn("由来は確認できていません", it["summary"])
        self.assertEqual(it["certainty"], "estimate")
        self.assertTrue(any(s["ref"] == REF for s in it["sources"]))
        self.assertIn("下中延村", it["description"])

    def test_existing_togoshi_mura_has_yatogoe_variant(self) -> None:
        it = self.item("戸越村")
        claims = " ".join(v["claim"] for v in it["variants"])
        self.assertIn("谷戸越", claims)
        self.assertTrue(any(s["ref"] == REF for s in it["sources"]))

    def test_existing_kamihebikubo_mura_has_hibi_variant(self) -> None:
        it = self.item("上蛇窪村")
        claims = " ".join(v["claim"] for v in it["variants"])
        self.assertIn("兵備", claims)
        self.assertIn("神明", it["description"])
        self.assertTrue(any(s["ref"] == REF for s in it["sources"]))

    def test_koyama_mura_links_its_aza(self) -> None:
        mura = self.item("小山村")
        related = set(mura.get("relatedNames") or [])
        for name in ("小山御林", "滝ノ原", "三谷", "池之谷"):
            self.assertIn(self.item(name)["id"], related, name)

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")


if __name__ == "__main__":
    unittest.main()
