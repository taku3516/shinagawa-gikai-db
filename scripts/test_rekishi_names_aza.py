"""地名辞典（続資料編（一））から足した小字・町・村の地名を確かめる。

 - 28件が、出典とページ付きで載っていること
 - 由来を確かめたものは origin があり、由来が不明のものは不明と書いてあること
 - 説が分かれるものは、説の数だけ variants に並べてあること
 - 地区が、地名辞典の節と現在の町の位置に合っていること
を、リポジトリの本物のデータで確かめる。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
REF = "sgw-kushi-zokushiryo-1"

# ID → (地名, 種類, 地区)
NEW_NAMES: dict[str, tuple[str, str, list[str]]] = {
    "nm-gotenyama": ("御殿山", "other", ["shinagawa"]),
    "nm-ippongi": ("一本木", "other", ["shinagawa"]),
    "nm-egawa-cho": ("荏川町", "other", ["shinagawa"]),
    "nm-futsuka-itsukaichi-mura": ("二日五日市村", "old-village", ["shinagawa"]),
    "nm-minami-shinagawa-ryoshi-machi": ("南品川猟師町", "other", ["shinagawa"]),
    "nm-minami-shinagawa-shinkaiba": ("南品川新開場", "other", ["shinagawa"]),
    "nm-asahi-cho": ("朝日町", "other", ["shinagawa"]),
    "nm-tennozu": ("天王洲", "other", ["shinagawa"]),
    "nm-maura": ("真浦", "other", ["shinagawa"]),
    "nm-nagamine-cho": ("永峰町", "other", ["osaki"]),
    "nm-rokken-jaya-cho": ("六軒茶屋町", "other", ["osaki"]),
    "nm-chiyogasaki": ("千代ヶ崎", "other", ["osaki"]),
    "nm-choja-maru": ("長者丸", "other", ["osaki"]),
    "nm-shirogane-saru-machi": ("白金猿町", "other", ["osaki"]),
    "nm-shinagawa-dai-machi": ("品川台町", "other", ["shinagawa", "osaki"]),
    "nm-hiraoka": ("平岡", "other", ["osaki"]),
    "nm-sodegasaki": ("袖ヶ崎", "other", ["osaki"]),
    "nm-nomori": ("野守", "other", ["osaki"]),
    "nm-kirigaya-mura": ("桐ヶ谷村", "old-village", ["osaki"]),
    "nm-kamuro-yama": ("禿山", "other", ["osaki"]),
    "nm-ohayashi-ryoshi-machi": ("御林猟師町", "other", ["oi"]),
    "nm-hamakawa-cho": ("浜川町", "other", ["oi"]),
    "nm-sanjukken-ya-cho": ("三十軒家町", "other", ["oi"]),
    "nm-suisha-zu": ("水車洲", "other", ["oi"]),
    "nm-ipponmatsu": ("一本松", "other", ["oi"]),
    "nm-tachiai-gawa": ("立会川", "water", ["oi"]),
    "nm-gongendai": ("権現台", "other", ["osaki", "oi"]),
    "nm-sekigahara": ("関ヶ原", "other", ["oi"]),
}

# 由来が分からないと、辞典自身が書いているもの
UNKNOWN_ORIGIN = {"nm-maura"}

# 説が分かれ、別説を variants に並べたもの（ID → 別説の数）
VARIANTS: dict[str, int] = {
    "nm-gotenyama": 1,  # 品川御殿説を origin に、太田道灌の館説を variants に
    "nm-shirogane-saru-machi": 1,  # 「去る町」説を origin に、庚申の「申町」説を variants に
    "nm-hiraoka": 1,  # 地形説を origin に、旗本の抱屋敷説を variants に
    "nm-sodegasaki": 1,  # 袖に似た地形を origin に、「大崎」を改めた説を variants に
    "nm-tachiai-gawa": 4,  # 区史が挙げる四説。有力とされる説は origin に書く
}


def load_names() -> dict[str, dict]:
    source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
    data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
    return {item["id"]: item for item in data["items"]}


class AzaNamesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.names = load_names()

    def test_all_names_exist_with_kind_and_area(self) -> None:
        for name_id, (name, kind, areas) in NEW_NAMES.items():
            with self.subTest(name=name):
                self.assertIn(name_id, self.names)
                item = self.names[name_id]
                self.assertEqual(item["name"], name)
                self.assertEqual(item["nameKind"], kind)
                self.assertEqual(item["areas"], areas)
                self.assertTrue(item.get("kana"))

    def test_cited_with_page(self) -> None:
        for name_id, (name, _, _) in NEW_NAMES.items():
            with self.subTest(name=name):
                cited = [s for s in self.names[name_id]["sources"] if s["ref"] == REF]
                self.assertTrue(cited, "続資料編（一）の出典が無い")
                for source in cited:
                    self.assertRegex(source["locator"], r"\d+(〜\d+)?頁")

    def test_origin_is_filled_or_marked_unknown(self) -> None:
        for name_id, (name, _, _) in NEW_NAMES.items():
            with self.subTest(name=name):
                item = self.names[name_id]
                if name_id in UNKNOWN_ORIGIN:
                    self.assertIsNone(item["origin"])
                    self.assertIn("由来は不明", item["summary"])
                else:
                    self.assertTrue(item["origin"])

    def test_variants_are_listed_with_sources(self) -> None:
        for name_id, count in VARIANTS.items():
            with self.subTest(name=NEW_NAMES[name_id][0]):
                variants = self.names[name_id].get("variants", [])
                self.assertEqual(len(variants), count)
                for variant in variants:
                    self.assertEqual(variant["ref"], REF)
                    self.assertRegex(variant["locator"], r"\d+(〜\d+)?頁")

    def test_related_names_resolve(self) -> None:
        for name_id in NEW_NAMES:
            for other in self.names[name_id].get("relatedNames", []):
                self.assertIn(other, self.names, f"{name_id} → {other}")

    def test_related_names_link_old_towns(self) -> None:
        # 旧町名（住居表示の前の町名）の項へ結ぶ
        self.assertIn("nm-3f3c8946", self.names["nm-tennozu"]["relatedNames"])  # 天王洲町
        self.assertIn("nm-898acd95", self.names["nm-choja-maru"]["relatedNames"])  # 上大崎長者丸
        self.assertIn("nm-dbc67c5e", self.names["nm-gongendai"]["relatedNames"])  # 大井権現町
        self.assertIn("nm-c5706f2b", self.names["nm-sekigahara"]["relatedNames"])  # 大井関ヶ原町

    def test_hearsay_is_marked_as_tradition(self) -> None:
        # 「〜といわれる」「〜という」と伝わる由来は、確認済みにしない
        for name_id in ("nm-gotenyama", "nm-ippongi", "nm-egawa-cho", "nm-kamuro-yama", "nm-chiyogasaki"):
            with self.subTest(name=NEW_NAMES[name_id][0]):
                self.assertEqual(self.names[name_id]["certainty"], "tradition")

    def test_oi_names_follow_the_oi_section(self) -> None:
        # 大井地区の節から起こした地名は、出典の見出しが「大井地区の地名」
        for name_id in ("nm-ohayashi-ryoshi-machi", "nm-hamakawa-cho", "nm-ipponmatsu", "nm-tachiai-gawa"):
            with self.subTest(name=NEW_NAMES[name_id][0]):
                locators = [s["locator"] for s in self.names[name_id]["sources"] if s["ref"] == REF]
                self.assertTrue(all(loc.startswith("大井地区の地名") for loc in locators))

    def test_ids_are_unique_and_names_not_duplicated(self) -> None:
        source = (ROOT / "data" / "rekishi-names.js").read_text(encoding="utf-8")
        data = extract_object(source, "window.SHINAGAWA_DB.rekishiNames")
        ids = [x["id"] for x in data["items"]]
        self.assertEqual(len(ids), len(set(ids)))
        for name_id, (name, _, _) in NEW_NAMES.items():
            same = [x for x in data["items"] if x["name"] == name]
            self.assertEqual([x["id"] for x in same], [name_id], name)


if __name__ == "__main__":
    unittest.main()
