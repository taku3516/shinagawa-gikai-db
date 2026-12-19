"""品川宿の門前町屋が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「品川地区の地名」の門前町屋（寺社ごとの門前）を、項目として持つこと
 - 門前町屋そのものの説明（寺社奉行から町奉行へ、明治3年の廃止）があること
 - 俗称（青物横町・虚空蔵横丁など）が別項目として引けること
 - 由来を示さない項目は origin を空にして「由来」に触れること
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

# 名前 → (origin を持つか, 確かさ, origin か summary か description に入るはずの語)
TARGETS: dict[str, tuple[bool, str, str]] = {
    "門前町屋": (True, "fact", "町奉行"),
    "稲荷門前": (True, "fact", "貞享"),
    "東海寺門前": (True, "fact", "長者町"),
    "清徳寺門前": (True, "fact", "第一京浜"),
    "正徳寺門前": (True, "fact", "宝暦"),
    "養願寺門前": (True, "fact", "虚空蔵"),
    "善福寺門前": (True, "fact", "歩行新宿"),
    "貴布袮門前": (True, "fact", "天王横"),
    "貴布袮社地門前": (True, "fact", "御朱印地"),
    "本栄寺門前": (True, "fact", "万治"),
    "蓮長寺門前": (True, "fact", "元禄"),
    "妙蓮寺門前": (True, "fact", "延享"),
    "願行寺門前": (True, "fact", "火災"),
    "海蔵寺門前": (True, "fact", "南馬場町"),
    "常行寺門前": (True, "fact", "承応"),
    "長徳寺門前": (True, "fact", "延享"),
    "妙国寺門前": (True, "fact", "青物"),
    "妙国寺裏新門前": (True, "fact", "新長屋"),
    "品川寺門前": (True, "fact", "水月観"),
    "海雲寺門前": (True, "fact", "寛永"),
    "海晏寺門前": (True, "fact", "鮫洲"),
    "青物横町": (True, "fact", "青物市"),
    "虚空蔵横丁": (True, "fact", "虚空蔵菩薩"),
    "長者町": (False, "fact", "清徳寺"),
    "宮門前": (True, "fact", "貴布袮社"),
    "熊野門前": (True, "fact", "熊野社"),
}


class MonzenTest(unittest.TestCase):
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
            self.assertEqual(it["areas"], ["shinagawa"], name)
            self.assertEqual(it["categories"], ["placename"], name)

    def test_zoku1_source_has_page(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            refs = [s for s in it["sources"] if s["ref"] == REF]
            self.assertTrue(refs, f"{name} に続資料編（一）の出典がありません")
            for s in refs:
                self.assertIn("品川地区の地名", s["locator"], name)
                self.assertTrue(PAGE.search(s["locator"]), f"{name}: {s['locator']}")

    def test_overview_explains_the_system(self) -> None:
        it = self.item("門前町屋")
        text = it["origin"] + it["description"]
        for word in ("寺社奉行", "延享", "明治3年", "お茶壺"):
            self.assertIn(word, text)

    def test_monzen_items_link_to_overview_and_neighbours(self) -> None:
        overview = self.item("門前町屋")["id"]
        for name in TARGETS:
            # 宮門前・熊野門前は俗称なので、元の門前町屋へつなぐ
            if name.endswith("門前") and name not in ("宮門前", "熊野門前"):
                self.assertIn(overview, self.item(name).get("relatedNames", []), name)
        self.assertIn(self.item("北馬場町")["id"], self.item("稲荷門前")["relatedNames"])
        self.assertIn(self.item("南馬場町")["id"], self.item("海蔵寺門前")["relatedNames"])
        self.assertIn(self.item("青物横町")["id"], self.item("妙国寺門前")["relatedNames"])

    def test_aoimono_cites_both_temples(self) -> None:
        it = self.item("青物横町")
        pages = " ".join(s["locator"] for s in it["sources"] if s["ref"] == REF)
        self.assertIn("50〜51頁", pages)
        self.assertIn("51〜52頁", pages)

    def test_joggyoji_new_gate_contradiction_is_recorded_not_asserted(self) -> None:
        # 区史は新門前の成立（明和5年）より前の年（延享3年）に町奉行支配となったと書く。
        # 食い違う年を事実として並べず、variants に原文の記述を残す。
        it = self.item("常行寺門前")
        self.assertNotIn("1768年）に成立し、延享3年", it["description"])
        claims = " ".join(v["claim"] for v in it.get("variants", []))
        self.assertIn("食い違い", claims)
        self.assertIn("明和5年", claims)
        self.assertIn("延享3年", claims)

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")


if __name__ == "__main__":
    unittest.main()
