"""prepare_seimu.py の年度ページの読み取りを確かめる。

平成29年度の年度ページ（/state-affairs/h29）は区議会サイトから消え、同じアドレスは
議長交際費のページへ転送される。資料PDFは区議会サイトに残っているので、年度ページだけを
Web Archive の保存版から読み、資料へのリンクは区議会サイトのURLのまま使う。
"""

from __future__ import annotations

import unittest

from scripts import prepare_seimu as ps

PAGE = """<html><body><h1>平成29年度政務活動費収支報告</h1>
<p><a href="https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/state-affairs_29.pdf">平成29年度収支一覧(PDF)</a></p>
<table>
<tr><th>品川区議会自民党・子ども未来</th>
<td><a href="https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/ji_29.pdf">政務活動のあらまし(PDF)</a></td>
<td><a href="https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/ji_2901.pdf">収支報告書(PDF)</a></td></tr>
<tr><th>無所属議員（松澤利行議員）</th>
<td><a href="https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/ma_29.pdf">政務活動のあらまし(PDF)</a></td>
<td><a href="https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/ma_2901.pdf">収支報告書(PDF)</a></td></tr>
</table></body></html>"""

H29 = "https://gikai.city.shinagawa.tokyo.jp/state-affairs/h29"


class ArchivedPeriodTest(unittest.TestCase):
    def setUp(self) -> None:
        self.requested: list[str] = []

        def fake_fetch(url: str) -> str:
            self.requested.append(url)
            return PAGE

        self.original_fetch = ps.fetch
        ps.fetch = fake_fetch

    def tearDown(self) -> None:
        ps.fetch = self.original_fetch

    def test_reads_the_year_page_from_the_snapshot(self) -> None:
        period = ps.parse_period("h29", "通年", H29, "20190822113005")
        # 区議会サイトの同じアドレスは別のページへ転送されるので、保存版の元のHTMLを読む
        self.assertEqual(self.requested, ["https://web.archive.org/web/20190822113005id_/" + H29])
        self.assertEqual(period["sourceUrl"], "https://web.archive.org/web/20190822113005/" + H29)
        self.assertEqual(period["archive"], {"original": H29, "capturedAt": "2019-08-22"})

    def test_documents_keep_the_official_urls(self) -> None:
        period = ps.parse_period("h29", "通年", H29, "20190822113005")
        self.assertEqual(period["summaryDocument"]["url"],
                         "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/state-affairs_29.pdf")
        self.assertEqual([(r["id"], r["kind"], r["name"]) for r in period["recipients"]],
                         [("h29-01", "会派", "品川区議会自民党・子ども未来"), ("h29-02", "議員", "無所属議員（松澤利行議員）")])
        self.assertTrue(all(d["url"].startswith("https://gikai.city.shinagawa.tokyo.jp/") for r in period["recipients"] for d in r["documents"]))

    def test_live_pages_have_no_archive(self) -> None:
        period = ps.parse_period("r07", "通年", "https://gikai.city.shinagawa.tokyo.jp/state-affairs/r07")
        self.assertEqual(self.requested, ["https://gikai.city.shinagawa.tokyo.jp/state-affairs/r07"])
        self.assertNotIn("archive", period)


class MissingRowTagTest(unittest.TestCase):
    """令和元年度（5月〜翌3月）の年度ページは、松本ときひろ議員の行だけ <tr> の開始タグが抜けている。"""

    def test_row_without_opening_tr_is_read(self) -> None:
        page = """<a href="https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/state-affairs_r01_05.pdf">令和元年度収支一覧(PDF)(5月〜3月)</a>
<table><tbody>
<tr>
<th>無所属議員（西本たか子議員）</th>
<td><a href="https://example.invalid/nishimoto_r0105_01.pdf">政務活動のあらまし(PDF)</a></td>
<td><a href="https://example.invalid/nishimoto_r0105_02.pdf">収支報告書(PDF)</a></td>
</tr>
<th>無所属議員（松本ときひろ議員）</th>
<td><a href="https://example.invalid/matsumoto_r0105_01.pdf">政務活動のあらまし(PDF)</a></td>
<td><a href="https://example.invalid/matsumoto_r0105_02.pdf">収支報告書(PDF)</a></td>
</tr>
<tr>
<th>無所属議員（横山由香理議員）</th>
<td><a href="https://example.invalid/yokoyama_r0105_02.pdf">収支報告書(PDF)</a></td>
</tr>
</tbody></table>"""
        original = ps.fetch
        ps.fetch = lambda url: page
        try:
            period = ps.parse_period("r01_5", "5月〜翌3月", f"{ps.BASE_URL}/r01_5")
        finally:
            ps.fetch = original
        self.assertEqual([r["name"] for r in period["recipients"]],
                         ["無所属議員（西本たか子議員）", "無所属議員（松本ときひろ議員）", "無所属議員（横山由香理議員）"])
        self.assertEqual([len(r["documents"]) for r in period["recipients"]], [2, 2, 1])


class YearTest(unittest.TestCase):
    def test_numeric_year_from_label(self) -> None:
        self.assertEqual(ps.start_year("令和7年度"), 2025)
        self.assertEqual(ps.start_year("令和元年度"), 2019)
        self.assertEqual(ps.start_year("平成29年度"), 2017)


if __name__ == "__main__":
    unittest.main()
