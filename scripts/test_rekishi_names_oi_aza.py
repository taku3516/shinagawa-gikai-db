"""旧町名（大井の小字に由来するもの）に、続資料編（一）の由来が載っていることを確かめる。

 - 住居表示新旧対照表から起こした旧町名のうち、地名辞典に載るものは origin に由来が入っていること
 - 由来が不明と区史が書くものは origin を空にし、不明と書いてあること
 - 続資料編（一）が出典に入り、locator に底本のページがあること
 - 説が分かれるものは variants に並んでいること
 - 「由来は分かりません」という古い注記が残っていないこと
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
STALE_NOTES = ("由来は確認できていません", "由来はこの資料からは分かりません")

# ID → (地名, origin を持つか, 確かさ, variants の最低件数, origin か description に入るはずの語)
TARGETS: dict[str, tuple[str, bool, str, int, str]] = {
    "nm-22d5f5ec": ("大井鎧町", True, "tradition", 0, "鎧武者"),
    "nm-513b2b1d": ("大井庚塚町", True, "tradition", 0, "庚塚稲荷"),
    "nm-9022811a": ("大井倉田町", True, "estimate", 2, "郷蔵"),
    "nm-8fdf19ba": ("大井滝王子町", True, "fact", 0, "滝王子稲荷"),
    "nm-db024c16": ("大井山中町", True, "estimate", 0, "森林"),
    "nm-f2ceb41c": ("大井森下町", False, "fact", 0, "稲荷森"),
    "nm-20630d2c": ("大井森前町", False, "fact", 0, "稲荷森"),
    "nm-cefcb28a": ("大井原町", True, "estimate", 0, "台地"),
    "nm-fcab1c33": ("大井金子町", True, "tradition", 0, "長者"),
    "nm-fc7b40c1": ("大井元芝町", True, "estimate", 0, "柴村"),
    "nm-dadd43ae": ("大井立会町", True, "estimate", 0, "立会原"),
    "nm-c5706f2b": ("大井関ヶ原町", True, "estimate", 0, "堰"),
    "nm-dbc67c5e": ("大井権現町", True, "fact", 0, "蔵王権現"),
    "nm-52b3fb08": ("大井水神町", True, "fact", 0, "九頭竜権現"),
    "nm-1c9f5015": ("大井鹿島町", True, "fact", 0, "鹿島社"),
    "nm-957fb5f7": ("大井出石町", False, "fact", 0, "出石谷"),
    "nm-d5d7d37b": ("大井坂下町", True, "estimate", 0, "八景坂"),
    "nm-651681f8": ("大井海岸町", True, "fact", 0, "海辺"),
    "nm-d2454e41": ("大井林町", True, "fact", 0, "御林町"),
    "nm-667e9dc3": ("大井寺下町", True, "tradition", 1, "万福寺"),
    "nm-ec9c7b31": ("大井南浜川町", True, "fact", 0, "浜川"),
    "nm-9996f40b": ("大井北浜川町", True, "fact", 0, "浜川"),
}


def load_names() -> dict[str, dict]:
    source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
    data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
    return {item["id"]: item for item in data["items"]}


class OiAzaOriginTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.names = load_names()

    def test_targets_exist_and_keep_name(self) -> None:
        for name_id, (name, *_rest) in TARGETS.items():
            self.assertIn(name_id, self.names, name_id)
            self.assertEqual(self.names[name_id]["name"], name, name_id)

    def test_origin_presence(self) -> None:
        for name_id, (_n, has_origin, *_rest) in TARGETS.items():
            origin = self.names[name_id].get("origin")
            if has_origin:
                self.assertTrue(origin, f"{name_id} の origin が空")
            else:
                self.assertFalse(origin, f"{name_id} は由来不明なので origin は空のはず")
                text = self.names[name_id]["summary"] + self.names[name_id]["description"]
                self.assertIn("由来", text, f"{name_id} に由来が不明と書いていない")

    def test_certainty(self) -> None:
        for name_id, (_n, _o, certainty, *_rest) in TARGETS.items():
            self.assertEqual(self.names[name_id]["certainty"], certainty, name_id)

    def test_key_word_is_present(self) -> None:
        for name_id, (_n, _o, _c, _v, word) in TARGETS.items():
            item = self.names[name_id]
            text = (item.get("origin") or "") + item["description"]
            self.assertIn(word, text, f"{name_id} に「{word}」が無い")

    def test_zokushiryo_is_cited_with_page(self) -> None:
        for name_id in TARGETS:
            sources = self.names[name_id]["sources"]
            zoku = [s for s in sources if s["ref"] == REF]
            self.assertTrue(zoku, f"{name_id} に続資料編（一）の出典が無い")
            for source in zoku:
                self.assertRegex(source["locator"], r"\d+(〜\d+)?頁", name_id)
            # 住居表示新旧対照表の出典も残っている（旧町名の存在の根拠）
            self.assertTrue(
                any(s["ref"] == "adeac-shinagawa" for s in sources), f"{name_id} の対照表の出典が消えた"
            )

    def test_variants_are_cited(self) -> None:
        for name_id, (_n, _o, _c, minimum, _w) in TARGETS.items():
            variants = self.names[name_id].get("variants", [])
            self.assertGreaterEqual(len(variants), minimum, name_id)
            for variant in variants:
                self.assertTrue(variant.get("claim"), name_id)
                self.assertTrue(variant.get("ref"), name_id)
                self.assertRegex(variant.get("locator", ""), r"\d+(〜\d+)?頁", name_id)

    def test_stale_notes_are_removed(self) -> None:
        for name_id in TARGETS:
            item = self.names[name_id]
            text = item["summary"] + item["description"]
            for note in STALE_NOTES:
                self.assertNotIn(note, text, f"{name_id} に古い注記が残っている")

    def test_housing_numbers_kept(self) -> None:
        # 住居表示の対応（件数つき）は、由来を足しても残る
        for name_id in TARGETS:
            self.assertRegex(self.names[name_id]["description"], r"住居表示の新旧対照表", name_id)
            self.assertRegex(self.names[name_id]["description"], r"\d+件の住所", name_id)


if __name__ == "__main__":
    unittest.main()
