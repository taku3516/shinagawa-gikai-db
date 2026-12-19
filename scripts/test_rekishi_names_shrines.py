"""寺社の名・通称（誕生八幡・重箱稲荷・妙見八幡・桐ケ谷氷川神社・蛇窪神社・八幡山）が事典に載っていることを確かめる。

 - しながわ観光協会の3ページ（初詣特集・御朱印特集 大崎・荏原エリア・法蓮寺）を出典台帳に持つこと
 - 名の由来を述べるものは origin を持ち、述べないもの（蛇窪神社）は origin を空にして「由来」に触れること
 - 「呼ぶ人もいるそうです」とされる桐ケ谷氷川神社は tradition にすること
 - ページの掲載・更新の年を本文に書くこと
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
HATSUMOUDE = "shinagawa-kanko-hatsumoude"
GOSYUIN2 = "shinagawa-kanko-gosyuin2"
HOURENJI = "shinagawa-kanko-hourenji"

# 名前 → (origin を持つか, 確かさ, 出典ref, 本文に入る語, 結ぶ項目名)
TARGETS = {
    "誕生八幡神社": (True, "tradition", HATSUMOUDE, "太田道灌", "上大崎"),
    "重箱稲荷": (True, "tradition", HATSUMOUDE, "家光", "誕生八幡神社"),
    "妙見八幡": (True, "fact", GOSYUIN2, "妙見菩薩", "小山"),
    "桐ケ谷氷川神社": (True, "tradition", GOSYUIN2, "桐ケ谷村", "桐ヶ谷村"),
    "蛇窪神社": (False, "fact", GOSYUIN2, "令和元年（2019年）5月", "上蛇窪村"),
    "八幡山（法蓮寺の山号）": (True, "fact", HOURENJI, "旗岡八幡神社", "旗の台"),
}


class ShrinesTest(unittest.TestCase):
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
        urls = {
            HATSUMOUDE: "https://shinagawa-kanko.or.jp/featured/hatsumoude/",
            GOSYUIN2: "https://shinagawa-kanko.or.jp/featured/gosyuin2/",
            HOURENJI: "https://shinagawa-kanko.or.jp/spot/hourenji/",
        }
        for ref, url in urls.items():
            self.assertIn(ref, self.sources)
            self.assertEqual(self.sources[ref]["url"], url)
            self.assertEqual(self.sources[ref]["publisher"], "しながわ観光協会")

    def test_origin_certainty_and_source(self) -> None:
        for name, (has_origin, certainty, ref, word, _rel) in TARGETS.items():
            it = self.item(name)
            self.assertEqual(it["certainty"], certainty, name)
            self.assertEqual(it["nameKind"], "other", name)
            self.assertEqual(it["categories"], ["placename", "temple"], name)
            self.assertEqual(it["sources"][0]["ref"], ref, name)
            if has_origin:
                self.assertTrue(it["origin"], name)
            else:
                self.assertIsNone(it["origin"], name)
                self.assertIn("由来", it["summary"] + it["description"], name)
            body = (it["origin"] or "") + it["summary"] + it["description"]
            self.assertIn(word, body, name)

    def test_page_year_is_written(self) -> None:
        for name in TARGETS:
            self.assertRegex(self.item(name)["description"], r"20\d\d年", name)

    def test_related_names(self) -> None:
        ids = {i["id"] for i in self.items}
        for name, (_o, _c, _r, _w, rel) in TARGETS.items():
            it = self.item(name)
            got = set(it["relatedNames"])
            self.assertTrue(got <= ids, name)
            targets = {x["id"] for x in self.by_name[rel]}
            self.assertTrue(got & targets, f"{name} が {rel} と結ばれていません")

    def test_jubako_not_dated_by_invention(self) -> None:
        # 家光が鷹狩りに来た年は、ページに書かれていないので年を創作しない
        it = self.item("重箱稲荷")
        self.assertNotRegex(it["origin"], r"\d{4}年")

    def test_hebikubo_cites_both_pages(self) -> None:
        # 創建の地と時期は初詣特集に、通称の変更は御朱印特集にある。本文が頼る出典を両方持つ
        refs = {s["ref"] for s in self.item("蛇窪神社")["sources"]}
        self.assertEqual(refs, {GOSYUIN2, HATSUMOUDE})

    def test_legends_are_tradition(self) -> None:
        # 道灌・家光の逸話は、既存の雉子ノ宮と同じく史料の裏付けが無い伝承として扱う
        for name in ("誕生八幡神社", "重箱稲荷"):
            self.assertEqual(self.item(name)["certainty"], "tradition", name)

    def test_tanjo_hachiman_dates(self) -> None:
        it = self.item("誕生八幡神社")
        self.assertIn("文明年間（1469〜1487年）", it["origin"])
        self.assertIn("宇美八幡", it["origin"])


if __name__ == "__main__":
    unittest.main()
