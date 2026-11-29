"""prepare_chokai_boundaries.py の、公式Shapeと現行の住所一覧の町会名の対応を確かめる。"""

from __future__ import annotations

import unittest

from scripts import prepare_chokai_boundaries as pb


class AssociationLookupTest(unittest.TestCase):
    def test_same_name_matches_itself(self) -> None:
        lookup = pb.association_lookup(["戸越六丁目町会"])
        self.assertEqual(lookup[pb.name_key("戸越六丁目町会")], "戸越六丁目町会")

    def test_yutaka6_area_belongs_to_togoshi6_after_merge(self) -> None:
        # 2026年10月の区の住所一覧では、豊町六丁目町会の区域（豊町6丁目4〜21番・27〜31番）が
        # そのまま戸越六丁目町会の欄に移った。Shapeは古い名前のまま残っているので付け替える。
        lookup = pb.association_lookup(["戸越六丁目町会"])
        self.assertEqual(lookup[pb.name_key("豊町六丁目町会")], "戸越六丁目町会")

    def test_yutaka6_is_kept_while_it_is_still_listed(self) -> None:
        # 住所一覧に豊町六丁目町会が載っている間は、付け替えない
        lookup = pb.association_lookup(["戸越六丁目町会", "豊町六丁目町会"])
        self.assertEqual(lookup[pb.name_key("豊町六丁目町会")], "豊町六丁目町会")


if __name__ == "__main__":
    unittest.main()
