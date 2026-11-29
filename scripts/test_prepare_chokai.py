"""prepare_chokai.py の地域センターページの読み取りを確かめる。

2026年10月の区公式サイトのリニューアル後、町会・自治会の表は
「町会・自治会名」「地域」の2列になり、地域の欄は箇条書き（li）か段落（p）で
「北品川1丁目1番～4番」のように町丁目と番地を続けて書く形になった。
"""

from __future__ import annotations

import unittest

from scripts import prepare_chokai as pc


# 実際のページから、読み取りに関わる書き方だけを抜き出した見本
REGION_PAGE = """
<html><body>
<h1>品川第一地域センター管内の町会・自治会</h1>
<p>更新日：2026年10月1日</p>
<table>
<thead><tr><th scope="col">町会・自治会名</th><th scope="col">地域</th></tr></thead>
<tbody>
<tr><td>北品川一丁目町会</td>
<td><ul><li>北品川1丁目1番～4番</li><li>北品川2丁目3番（1～3号、18号～）</li></ul></td></tr>
<tr><td>小関親睦(こせきしんぼく)会 <p><a href="http://koseki.example/">小関親睦会ホームページ<span class="small">（外部リンク）</span></a></p></td>
<td><ul><li>北品川5丁目3番～9番</li></ul></td></tr>
<tr><td><p>西品川三栄会</p> <p><a href="https://example.invalid/">西品川三栄会ホームページ（外部リンク）</a></p></td>
<td><p>大崎1丁目全域</p></td></tr>
<tr><td>豊町4丁目町会<br> <a href="http://yutaka4.example/">豊町4丁目町会ホームページ（外部リンク）</a></td>
<td><p>豊町4丁目2番～25番</p><p>豊町5丁目1番</p></td></tr>
<tr><td>大井庚塚町会</td>
<td><ul><li>大井7丁目1番、4番（19～21号）、27番、 29～30番を除く全域</li></ul></td></tr>
</tbody>
</table>
<h2>お問い合わせ</h2>
</body></html>
"""

CSV_NAMES = {
    pc.name_key("北品川一丁目町会"): {"name": "北品川一丁目町会", "kana": "キタシナガワイッチョウメチョウカイ"},
    pc.name_key("西品川三栄会"): {"name": "西品川三栄会", "kana": "ニシシナガワサンエイカイ"},
}


class ParseRegionTest(unittest.TestCase):
    def setUp(self) -> None:
        self.region = pc.parse_region(REGION_PAGE, "https://example.invalid/1004641.html", CSV_NAMES)
        self.by_name = {item["name"]: item for item in self.region["associations"]}

    def test_region_name_and_updated_date_come_from_h1_page(self) -> None:
        self.assertEqual(self.region["name"], "品川第一地域センター")
        self.assertEqual(self.region["sourceUpdated"], "2026年10月1日")

    def test_reads_every_association_row(self) -> None:
        self.assertEqual(
            list(self.by_name),
            ["北品川一丁目町会", "小関親睦会", "西品川三栄会", "豊町4丁目町会", "大井庚塚町会"],
        )

    def test_link_text_and_reading_are_not_part_of_the_name(self) -> None:
        # ホームページへのリンクは名前に含めず、読み仮名の括弧も外す
        for name in self.by_name:
            self.assertNotIn("ホームページ", name)
            self.assertNotIn("こせき", name)

    def test_csv_name_and_kana_are_used_when_matched(self) -> None:
        self.assertEqual(self.by_name["北品川一丁目町会"]["kana"], "キタシナガワイッチョウメチョウカイ")
        self.assertEqual(self.by_name["小関親睦会"]["kana"], "")

    def test_list_items_are_split_into_town_and_range(self) -> None:
        self.assertEqual(
            self.by_name["北品川一丁目町会"]["areas"],
            [
                {"town": "北品川1丁目", "range": "1番～4番"},
                {"town": "北品川2丁目", "range": "3番（1～3号、18号～）"},
            ],
        )

    def test_paragraph_cells_are_read_as_areas(self) -> None:
        self.assertEqual(self.by_name["西品川三栄会"]["areas"], [{"town": "大崎1丁目", "range": "全域"}])
        self.assertEqual(
            self.by_name["豊町4丁目町会"]["areas"],
            [
                {"town": "豊町4丁目", "range": "2番～25番"},
                {"town": "豊町5丁目", "range": "1番"},
            ],
        )

    def test_range_keeps_the_official_wording(self) -> None:
        self.assertEqual(
            self.by_name["大井庚塚町会"]["areas"],
            [{"town": "大井7丁目", "range": "1番、4番（19～21号）、27番、 29～30番を除く全域"}],
        )


class SplitAreaTest(unittest.TestCase):
    def test_split_area(self) -> None:
        self.assertEqual(pc.split_area("八潮5丁目8番42号"), ("八潮5丁目", "8番42号"))
        self.assertEqual(pc.split_area("小山3丁目全域"), ("小山3丁目", "全域"))
        self.assertEqual(pc.split_area("南品川2丁目14番（1～6号、14～17号、7号の一部）"),
                         ("南品川2丁目", "14番（1～6号、14～17号、7号の一部）"))

    def test_unreadable_area_is_rejected(self) -> None:
        # 町丁目を読めない書き方は推測せず、読み取りを止めて知らせる
        with self.assertRaises(RuntimeError):
            pc.split_area("一部の地域")


class CenterParserTest(unittest.TestCase):
    def centers(self, href: str) -> dict:
        parser = pc.CenterParser()
        parser.feed(
            "<table><tr><td><a href='/c/1.html'>品川第一地域センター</a></td>"
            f"<td><a href='{href}'>北品川3-11-16</a></td></tr></table>"
        )
        return parser.centers()

    def test_reads_google_maps_link_used_after_renewal(self) -> None:
        # リニューアル後の施設一覧は所在地を Google マップ（?q=緯度,経度）へリンクする
        center = self.centers("https://www.google.com/maps?q=35.6166735628033,139.739998199231")["品川第一地域センター"]
        self.assertEqual((center["lat"], center["lon"]), (35.6166735628033, 139.739998199231))
        self.assertEqual(center["officialMapUrl"], "https://www.google.com/maps?q=35.6166735628033,139.739998199231")

    def test_still_reads_wagmap_link(self) -> None:
        center = self.centers("https://www2.wagmap.jp/shinagawa/Map?mps=10000&amp;mpx=139.74&amp;mpy=35.61")["品川第一地域センター"]
        self.assertEqual((center["lat"], center["lon"]), (35.61, 139.74))

    def test_row_without_map_link_is_skipped(self) -> None:
        self.assertEqual(self.centers("https://example.invalid/"), {})


class EmptyPageTest(unittest.TestCase):
    def test_page_without_table_has_no_associations(self) -> None:
        region = pc.parse_region("<h1>品川第一地域センター管内の町会・自治会</h1>", "https://example.invalid/", {})
        self.assertEqual(region["associations"], [])


if __name__ == "__main__":
    unittest.main()
