"""大崎地区の小字・町名が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「大崎地区の地名」の小字・字名を、項目として持つこと
 - 由来を示さない項目は origin を空にして「由来」に触れること
 - 区史が「推定」「考えられる」にとどめる由来は certainty を estimate にすること
 - 同じ名の別の土地（荏原地区の本村など）と区別できる名で載ること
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

# 名前 → (origin を持つか, 確かさ, 本文に入るはずの語)
TARGETS: dict[str, tuple[bool, str, str]] = {
    # 上大崎村
    "子之神下": (True, "fact", "子之神社"),
    "本村（上大崎村）": (True, "estimate", "目黒川沿い"),
    "本村附（上大崎村）": (True, "fact", "そば"),
    "本村附川通": (True, "fact", "川沿い"),
    "川通": (True, "fact", "元禄10年"),
    "田中": (True, "estimate", "水田"),
    "西之谷": (True, "estimate", "もっとも西側"),
    "森ヶ崎（上大崎村）": (True, "estimate", "三日月藩"),
    "三嶋下": (True, "fact", "三島社"),
    "鳥久保": (False, "fact", "崩壊地形"),
    "清水久保": (True, "estimate", "湧き水"),
    "中丸（上大崎村）": (True, "estimate", "台地の先端"),
    "池之谷（上大崎村）": (True, "fact", "溜池"),
    "上之谷": (True, "estimate", "篠之谷"),
    "天久保": (True, "estimate", "窪地"),
    "今里（上大崎村）": (False, "fact", "今里村"),
    # 下大崎村
    "宝塔寺門前": (True, "fact", "万治"),
    "本立寺門前": (True, "fact", "貞享"),
    "了真寺門前": (True, "fact", "承応"),
    "台町裏": (True, "fact", "品川台町"),
    "篠之谷": (True, "estimate", "篠竹"),
    "霞ヶ崎": (True, "estimate", "眺め"),
    "霞ヶ崎下": (True, "fact", "雉ノ宮池ノ下"),
    "坂下": (True, "estimate", "相生坂"),
    "袖ヶ崎下": (True, "fact", "水田"),
    "道場谷": (True, "estimate", "修行"),
    "池下": (True, "estimate", "溜池"),
    "鳥居土": (True, "estimate", "湿地"),
    "谷在家": (False, "fact", "在家"),
    "下耕地": (True, "estimate", "堀"),
    # 桐ヶ谷村
    "幡ヶ谷（桐ヶ谷村）": (True, "estimate", "八幡社"),
    "幡ヶ谷下": (False, "fact", "幡ヶ谷耕地"),
    "幡ヶ谷上": (False, "fact", "はたがやの上"),
    "花ヶ谷": (True, "estimate", "かむろ草"),
    "上の池": (True, "fact", "二ッ池"),
    "座頭窪": (False, "fact", "座頭"),
    "山伏塚": (True, "estimate", "第六天社"),
    "原（桐ヶ谷村）": (True, "estimate", "平坦"),
    "向原": (True, "estimate", "向こう側"),
    "第六天": (True, "fact", "第六天社"),
    "谷之中": (True, "estimate", "谷間"),
    "宮之上": (True, "fact", "氷川神社"),
    "宮之下": (True, "estimate", "氷川神社"),
    "亀之甲": (True, "fact", "亀の子島"),
    "根加良美": (False, "fact", "搦"),
    "小平": (True, "estimate", "傾斜地"),
    "谷戸（桐ヶ谷村）": (True, "estimate", "羅漢寺川"),
    "谷戸窪": (True, "fact", "谷筋"),
    "芦原": (False, "fact", "芦野新田"),
    # 居木橋村
    "八重苅": (True, "estimate", "湿地"),
    "原畑通": (True, "estimate", "畑地"),
    "寺田": (True, "estimate", "観音寺"),
    "宮前（居木橋村）": (True, "estimate", "五社明神社"),
    "辻田": (False, "fact", "辻田耕地"),
    "松之木": (True, "estimate", "ゆるぎの松"),
    "本村（居木橋村）": (True, "estimate", "洪水"),
    "百反": (True, "tradition", "百段"),
    # 谷山村
    "松葉": (False, "fact", "検地帳"),
    "峰原": (True, "estimate", "高くなっている"),
    "池之台": (True, "estimate", "品川用水"),
    "野崎": (False, "fact", "三角形"),
    "大境": (True, "estimate", "桐ヶ谷村境"),
    "本村附（谷山村）": (False, "fact", "集落の中心"),
    "峰下": (True, "estimate", "峰原"),
}


class OsakiAzaTest(unittest.TestCase):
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
            self.assertIn("osaki", it["areas"], name)
            self.assertEqual(it["categories"], ["placename"], name)

    def test_zoku1_source_has_page(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            refs = [s for s in it["sources"] if s["ref"] == REF]
            self.assertTrue(refs, f"{name} に続資料編（一）の出典がありません")
            for s in refs:
                self.assertIn("大崎地区の地名", s["locator"], name)
                self.assertTrue(PAGE.search(s["locator"]), f"{name}: {s['locator']}")

    def test_kana_only_when_source_gives_it(self) -> None:
        # 区史が疑問符つきで示す読みは載せない
        self.assertFalse(self.item("谷之中").get("kana"))

    def test_variants_are_cited(self) -> None:
        for name in ("三嶋下", "亀之甲", "道場谷", "鳥居土", "霞ヶ崎", "花ヶ谷", "下耕地"):
            it = self.item(name) if name in self.by_name else None
            if it is None:
                continue
            self.assertTrue(it.get("variants"), f"{name} に variants がありません")
            for v in it["variants"]:
                self.assertEqual(v["ref"], REF)
                self.assertTrue(PAGE.search(v["locator"]), name)

    def test_monzen_link_to_overview(self) -> None:
        overview = self.by_name["門前町屋"][0]["id"]
        for name in ("宝塔寺門前", "本立寺門前", "了真寺門前"):
            self.assertIn(overview, self.item(name)["relatedNames"], name)

    def test_same_name_elsewhere_is_distinguished(self) -> None:
        # 荏原地区の「本村」「谷戸」と取り違えない
        self.assertEqual(self.by_name["本村"][0]["areas"], ["ebara"])
        self.assertEqual(self.by_name["谷戸"][0]["areas"], ["ebara"])

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")


if __name__ == "__main__":
    unittest.main()
