"""大崎地区の村名（居木橋村・谷山村・下大崎村）に、区史が述べる名の起こりを足したことを確かめる。

 - 居木橋村は、橋の名からという説とゆるぎの松の説を区別して持つこと
 - 谷山村は、読みの食い違い（やつやま・ややま）を variants に残すこと
 - 下大崎村は、上下に分かれたことを由来として持つこと
 - 出典に続資料編（一）と通史編（上）があり、locator にページがあること
 - 区史が確かめていないことを断定していないこと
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
ZOKU = "sgw-kushi-zokushiryo-1"
JO = "sgw-kushi-tsushi-jo"
PAGE = re.compile(r"\d+(〜\d+)?頁")


class MuraOriginTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
        cls.by_id = {i["id"]: i for i in data["items"]}

    def item(self, item_id: str) -> dict:
        self.assertIn(item_id, self.by_id)
        return self.by_id[item_id]

    def refs(self, it: dict, ref: str) -> list[dict]:
        return [s for s in it["sources"] if s["ref"] == ref]

    def test_irugibashi_origin(self) -> None:
        it = self.item("nm-irugibashi-mura")
        self.assertTrue(it["origin"])
        self.assertIn("居木橋", it["origin"])
        self.assertIn("ゆるぎの松", it["origin"] + " ".join(v["claim"] for v in it.get("variants", [])))
        # 居木橋の「居木」の由来は区史でも不明
        self.assertIn("不明", it["origin"] + it["description"])
        self.assertEqual(it["certainty"], "estimate")

    def test_irugibashi_variant_is_cited(self) -> None:
        it = self.item("nm-irugibashi-mura")
        self.assertTrue(it.get("variants"))
        for v in it["variants"]:
            self.assertEqual(v["ref"], ZOKU)
            self.assertTrue(PAGE.search(v["locator"]))

    def test_yatsuyama_reading_variants(self) -> None:
        it = self.item("nm-yatsuyama-mura")
        text = " ".join(v["claim"] for v in it.get("variants", []))
        self.assertIn("ややま", text)
        self.assertIn("やつやま", text)
        # 由来は区史にも述べられていない
        self.assertIsNone(it["origin"])
        self.assertIn("由来", it["summary"] + it["description"])
        self.assertEqual(it["areas"], ["osaki"])

    def test_shimoosaki_origin(self) -> None:
        it = self.item("nm-shimoosaki-mura")
        self.assertTrue(it["origin"])
        self.assertIn("大崎村", it["origin"])
        self.assertIn("元禄", it["origin"] + it["description"])
        self.assertIn("北品川宿", it["description"])
        self.assertEqual(it["certainty"], "estimate")

    def test_sources_have_pages(self) -> None:
        for item_id in ("nm-irugibashi-mura", "nm-yatsuyama-mura", "nm-shimoosaki-mura"):
            it = self.item(item_id)
            for ref in (ZOKU, JO):
                found = self.refs(it, ref)
                self.assertTrue(found, f"{item_id} に {ref} の出典がありません")
                for s in found:
                    self.assertTrue(PAGE.search(s["locator"]), f"{item_id}: {s['locator']}")

    def test_old_sources_kept(self) -> None:
        # 文化財の出典を落とさない
        for item_id in ("nm-irugibashi-mura", "nm-yatsuyama-mura", "nm-shimoosaki-mura"):
            self.assertTrue(self.refs(self.item(item_id), "sgw-bunkazai"), item_id)


if __name__ == "__main__":
    unittest.main()
