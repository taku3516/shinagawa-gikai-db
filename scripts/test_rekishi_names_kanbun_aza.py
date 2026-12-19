"""寛文11年検地帳に記載された大崎村の「その他の字名」が、地名の由来事典に載っていることを確かめる。

 - 続資料編（一）「大崎地区の地名」のまとめ節に挙がる字名を、項目として持つこと
 - 区史が推測にとどめる由来は estimate にすること
 - 場所が不明なものは、場所を特定したように書かないこと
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

# 名前 → (本文に入るはずの語, 場所が不明か)
TARGETS: dict[str, tuple[str, bool]] = {
    "とうちゃうやつ": ("道場", False),
    "田あらい": ("暴れ川", True),
    "ちゃの木下": ("茶ノ木下耕地", False),
    "くろなし": ("畦道", True),
    "道下": ("中原街道", False),
    "雉子宮池ノ下": ("迅速測図", False),
    "鷹番ノ下": ("飼付場", True),
}


class KanbunAzaTest(unittest.TestCase):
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
        for name, (word, _unknown) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["certainty"], "estimate", name)
            self.assertTrue(it["origin"], f"{name} に origin がありません")
            body = it["origin"] + it["summary"] + it["description"]
            self.assertIn(word, body, f"{name} に「{word}」が入っていません")

    def test_unknown_place_is_stated(self) -> None:
        for name, (_word, unknown) in TARGETS.items():
            if unknown:
                it = self.item(name)
                self.assertIn("場所は不明", it["summary"] + it["description"], name)

    def test_kind_area_and_category(self) -> None:
        for name in TARGETS:
            it = self.item(name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertEqual(it["areas"], ["osaki"], name)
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
        self.assertFalse(self.item("ちゃの木下").get("kana"))

    def test_variants_for_田あらい(self) -> None:
        it = self.item("田あらい")
        text = " ".join(v["claim"] for v in it.get("variants", []))
        self.assertIn("田洗い", text)
        self.assertIn("田荒い", text)

    def test_links(self) -> None:
        self.assertIn(self.item("道場谷")["id"], self.item("とうちゃうやつ")["relatedNames"])
        self.assertIn(self.item("坂下")["id"], self.item("雉子宮池ノ下")["relatedNames"])
        self.assertIn(self.item("野守")["id"], self.item("鷹番ノ下")["relatedNames"])

    def test_related_names_exist(self) -> None:
        ids = {i["id"] for i in self.items}
        for name in TARGETS:
            for rid in self.item(name).get("relatedNames") or []:
                self.assertIn(rid, ids, f"{name}: {rid}")


if __name__ == "__main__":
    unittest.main()
