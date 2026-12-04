#!/usr/bin/env python3
"""区長交際費の公式ページ・明細PDF解析（prepare_kucho_kosaihi.py）の検査。

通信はしない。年度ページのHTML断片と、PDFの文字（Glyph）を模したものだけを読む。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import prepare_kucho_kosaihi as kucho  # noqa: E402
from pdf_text import Glyph  # noqa: E402

YEAR_PAGE = """
<title>令和7年度分区長交際費の支出状況｜品川区公式ウェブサイト</title>
<table><tr><th>年</th><th>月</th><th>件数</th><th>金額（円）</th></tr>
<tr><td>令和7年</td><td>12月</td><td>2</td><td>15,000</td></tr>
<tr><td>令和8年</td><td>1月</td><td>0</td><td>0</td></tr></table>
<a href="../../_res/projects/default_project/_page_/001/005/166/reiwa7_10.pdf">令和7年12月分 （PDF 43.2 KB）</a>
"""


def text_glyphs(x: float, y: float, text: str, width: float = 6.0) -> list[Glyph]:
    """左端 x・下端 y から、1文字ずつ横に並べた Glyph を作る。"""
    return [Glyph(x + i * width, y, x + (i + 1) * width, y + 10, char) for i, char in enumerate(text)]


def detail_page(rows: list[tuple[str, str, str]], total: tuple[str, str]) -> list[Glyph]:
    """明細PDF1頁分。日は右寄せ、件名は x=115 から、金額は x=480 から置く。"""
    glyphs = text_glyphs(96, 640, "日") + text_glyphs(276, 640, "件名") + text_glyphs(468, 640, "金額(円）")
    y = 620.0
    for day, title, amount in rows:
        glyphs += text_glyphs(110 - 6 * len(day), y, day) + text_glyphs(115, y, title) + text_glyphs(480, y, amount)
        y -= 18
    glyphs += text_glyphs(240, 90, "合計") + text_glyphs(430, 90, f"{total[0]} 件") + text_glyphs(480, 90, total[1])
    return glyphs


class YearPageTest(unittest.TestCase):
    def test_reads_fiscal_year_months_and_pdfs(self) -> None:
        page = kucho.parse_year_page(YEAR_PAGE, "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1005166.html")
        self.assertEqual((page["id"], page["label"]), ("r07", "令和7年度"))
        self.assertEqual([(m["id"], m["label"], m["count"], m["amount"]) for m in page["months"]],
                         [("r07-12", "12月", 2, 15000), ("r07-01", "1月", 0, 0)])
        self.assertEqual(page["months"][0]["pdf"],
                         "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_10.pdf")
        # 0件の月にはPDFが無い
        self.assertIsNone(page["months"][1]["pdf"])

    def test_fiscal_order_runs_april_to_march(self) -> None:
        self.assertLess(kucho.fiscal_order("r07-12"), kucho.fiscal_order("r07-01"))
        self.assertLess(kucho.fiscal_order("r07-04"), kucho.fiscal_order("r07-12"))


OLD_YEAR_PAGE = """
<title>令和元年度分｜品川区</title>
<div id="contents-detail"><h2>令和元年度分</h2>
<table class="base-data"><tbody>
<tr><td><strong>年</strong></td><td><strong>月</strong></td><td><strong>件数</strong></td><td><strong>金額（円）</strong></td></tr>
<tr><td rowspan="9">平成31年</td><td>4月</td><td>7&nbsp;</td><td>44,000</td></tr>
<tr><td>5月</td><td>19</td><td>134,500</td></tr>
<tr><td>令和2年</td><td>2月</td><td>16</td><td>140,000</td></tr>
<tr><td></td><td>3月</td><td>0</td><td>0</td></tr>
</tbody></table>
<a href="./../../../ct/pdf/reiwa1_1.pdf">平成31年4月分(PDF : 56KB)</a>
<a href="./../../../ct/pdf/reiwa1_2.pdf">令和元年5月分(PDF : 71KB)</a>
<a href="./../../../ct/pdf/reiwa1_11.pdf">令和2年2月分(PDF : 75KB)</a>
</div>"""
OLD_YEAR_URL = ("https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/"
                "kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa1.html")

MONTH_PAGE = """<div id="contents-detail"><h2>平成30年1月分</h2><table>
<tr><th>月</th><th>日</th><th>件名</th><th>金額（円）</th></tr>
<tr><td>1</td><td>5</td><td>東京都品川歯科医師会新年会</td><td>10,000</td></tr>
<tr><td>1</td><td>30</td><td>東京青年会議所品川区委員会新年賀詞交歓会</td><td>15,000</td></tr>
<tr><td colspan="3">合 計</td><td>25,000</td></tr>
</table></div>"""


class OldYearPageTest(unittest.TestCase):
    """平成29年度〜令和3年度は旧区サイトの年度ページ（Web Archive の保存版）から読む。"""

    def test_reads_months_with_blank_year_cells_and_era_labels(self) -> None:
        year = kucho.parse_old_year_page(OLD_YEAR_PAGE, OLD_YEAR_URL)
        self.assertEqual((year["id"], year["label"]), ("r01", "令和元年度"))
        self.assertEqual([(m["id"], m["count"], m["amount"]) for m in year["months"]],
                         [("r01-04", 7, 44000), ("r01-05", 19, 134500), ("r01-02", 16, 140000), ("r01-03", 0, 0)])
        # 「平成31年4月分」「令和元年5月分」のリンクも月に結び付ける
        self.assertTrue(year["months"][0]["pdf"].endswith("/ct/pdf/reiwa1_1.pdf"))
        self.assertTrue(year["months"][1]["pdf"].endswith("/ct/pdf/reiwa1_2.pdf"))
        self.assertIsNone(year["months"][3]["pdf"])

    def test_heisei_year_id(self) -> None:
        page = OLD_YEAR_PAGE.replace("令和元年度分", "平成29年度分").replace("平成31年", "平成29年").replace("令和2年", "平成30年")
        page = page.replace("令和元年5月分", "平成29年5月分").replace("令和2年2月分", "平成30年2月分")
        year = kucho.parse_old_year_page(page, OLD_YEAR_URL)
        self.assertEqual((year["id"], year["label"], year["months"][2]["id"]), ("h29", "平成29年度", "h29-02"))

    def test_month_page_items_and_total(self) -> None:
        items, total = kucho.parse_month_page(MONTH_PAGE)
        self.assertEqual(items, [{"day": 5, "title": "東京都品川歯科医師会新年会", "amount": 10000},
                                 {"day": 30, "title": "東京青年会議所品川区委員会新年賀詞交歓会", "amount": 15000}])
        self.assertEqual(total, (2, 25000))

    def test_year_table_error_is_corrected_with_two_sources_and_recorded(self) -> None:
        # 平成30年度の年度ページは平成31年1月を971,000円とするが、明細PDF（明細の和・合計行）と
        # 旧区サイトの月ごとのページはどちらも86件・671,000円。裏付けのある値に直し、食い違いを残す
        month = {"id": "h30-01", "label": "1月", "count": 86, "amount": 971000, "pdf": None}
        kucho.correct_year_table(month)
        self.assertEqual(month["amount"], 671000)
        self.assertEqual(month["discrepancy"]["tableAmount"], 971000)
        self.assertIn("971,000円", month["discrepancy"]["note"])
        # 公式の表が直されて食い違いが無くなったら、記録の方を外すよう止める
        fixed = {"id": "h30-01", "label": "1月", "count": 86, "amount": 671000, "pdf": None}
        with self.assertRaises(ValueError):
            kucho.correct_year_table(fixed)
        other = {"id": "h30-02", "label": "2月", "count": 22, "amount": 176500, "pdf": None}
        kucho.correct_year_table(other)
        self.assertNotIn("discrepancy", other)

    def test_old_years_are_listed_with_snapshots(self) -> None:
        self.assertEqual([year_id for year_id, *_ in kucho.OLD_YEARS], ["r03", "r02", "r01", "h30", "h29"])
        for _, url, snapshot in kucho.OLD_YEARS:
            self.assertIn("/sisyutuzyoukyou/", url)
            self.assertRegex(snapshot, r"^\d{14}$")


class ArchiveFileTest(unittest.TestCase):
    """過年度（旧区サイトの保存版）は data/kucho-kosaihi-archive.json に持ち、ふだんの更新では取り直さない。"""

    def test_archive_file_holds_the_old_years(self) -> None:
        years = kucho.load_archive_years()
        self.assertEqual([year["id"] for year in years], ["r04", "r03", "r02", "r01", "h30", "h29"])
        for year in years:
            self.assertIn("archive", year)
            if year["id"] == "r04":
                # 令和4年度だけは国立国会図書館の WARP の保存版（Web Archive には年度の途中の保存しか無い）
                self.assertEqual(year["archive"]["service"], "warp")
                self.assertEqual(year["sourceUrl"], f"https://warp.ndl.go.jp/web/{year['archive']['snapshot']}/{year['archive']['original']}")
            else:
                self.assertTrue(year["sourceUrl"].startswith("https://web.archive.org/web/"))

    def test_normal_update_does_not_touch_web_archive(self) -> None:
        # 区サイトの年度だけを取り、過年度はファイルから合流させる。Web Archive を呼んだら失敗にする
        original = (kucho.build_years, kucho.build_old_years, kucho.write_output)
        calls: dict[str, object] = {}
        kucho.build_years = lambda source: [{"id": "r08", "label": "令和8年度", "complete": False, "periods": []}]
        kucho.build_old_years = lambda: self.fail("ふだんの更新で Web Archive を取りに行っています")
        kucho.write_output = lambda years, checked_at: calls.setdefault("years", [year["id"] for year in years])
        try:
            kucho.main(["--checked-at", "2026-11-30"])
        finally:
            kucho.build_years, kucho.build_old_years, kucho.write_output = original
        self.assertEqual(calls["years"], ["r08", "r04", "r03", "r02", "r01", "h30", "h29"])

    def test_refresh_rebuilds_the_archive_file_only_when_asked(self) -> None:
        original = (kucho.build_years, kucho.build_old_years, kucho.write_output, kucho.write_archive)
        written: dict[str, object] = {}
        kucho.build_years = lambda source: []
        kucho.build_old_years = lambda: [{"id": "h29", "label": "平成29年度", "periods": []}]
        kucho.write_output = lambda years, checked_at: written.setdefault("output", [year["id"] for year in years])
        kucho.write_archive = lambda years: written.setdefault("archive", [year["id"] for year in years])
        try:
            kucho.main(["--refresh-archive", "--checked-at", "2026-11-30"])
        finally:
            kucho.build_years, kucho.build_old_years, kucho.write_output, kucho.write_archive = original
        # WARP の年度（令和4年度）は取り直せないので、Web Archive から作り直すときも残す
        self.assertEqual(written, {"archive": ["r04", "h29"], "output": ["r04", "h29"]})


WARP_YEAR_PAGE = """
<title>令和4年度分｜品川区</title>
<div id="contents-detail"><h2>令和4年度分</h2>
<table class="base-data"><tbody>
<tr><td><strong>年</strong></td><td><strong>月</strong></td><td><strong>件数</strong></td><td><strong>金額（円）</strong></td></tr>
<tr><td rowspan="9">令和4年</td><td>10月</td><td>0</td><td>0</td></tr>
<tr><td>11月</td><td>2</td><td>5,000</td></tr>
<tr><td>令和5年</td><td>3月</td><td>0</td><td>0</td></tr>
</tbody></table>
<a href="/20260207/20260206160251/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_1.pdf">令和4年11月分(PDF : 38KB)</a>
</div>"""


class WarpYearTest(unittest.TestCase):
    """令和4年度は WARP の保存版から読む。WARP は robots.txt で機械取得を禁じているので、通信せず保存済みのファイルだけを読む。"""

    def test_warp_year_is_listed(self) -> None:
        self.assertEqual([year_id for year_id, *_ in kucho.WARP_YEARS], ["r04"])
        for _, url, snapshot in kucho.WARP_YEARS:
            self.assertTrue(url.endswith("/sisyutuzyoukyou/reiwa4.html"))
            self.assertRegex(snapshot, r"^\d{14}$")

    def test_replay_url_is_the_one_the_pdf_was_read_from(self) -> None:
        # 閲覧URLの日時（日本時間）から、保存されたPDFを引ける再生用のURL（日付/世界時の14桁）を作る
        self.assertEqual(kucho.warp_replay("20260207010251", "https://example.test/a.pdf"),
                         "https://warp.ndl.go.jp/20260207/20260206160251/https://example.test/a.pdf")

    def test_strip_warp_restores_original_links(self) -> None:
        page = kucho.strip_warp(WARP_YEAR_PAGE)
        self.assertIn('href="https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_1.pdf"', page)
        self.assertNotIn("warp.ndl.go.jp", page)

    def test_import_reads_saved_files_and_checks_totals(self) -> None:
        import tempfile
        from unittest import mock
        items = [{"day": 19, "title": "三木小学校開校100周年を祝う会", "amount": 2000},
                 {"day": 27, "title": "視覚障害者福祉協会創立50周年記念式典", "amount": 3000}]
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(kucho, "WARP_YEARS", [("r04", OLD_YEAR_URL.replace("reiwa1", "reiwa4"), "20260207010251")]), \
                mock.patch.object(kucho, "fetch", lambda url: self.fail(f"通信しています: {url}")), \
                mock.patch.object(kucho, "parse_detail_pdf", lambda data: (items, (2, 5000))):
            Path(folder, "reiwa4.html").write_text(WARP_YEAR_PAGE, encoding="utf-8")
            Path(folder, "pdf").mkdir()
            Path(folder, "pdf", "reiwa4_1.pdf").write_bytes(b"%PDF")
            [year] = kucho.import_warp_years(Path(folder))
        self.assertEqual((year["id"], year["complete"]), ("r04", True))
        self.assertEqual(year["archive"], {"original": OLD_YEAR_URL.replace("reiwa1", "reiwa4"), "capturedAt": "2026-02-07",
                                           "service": "warp", "snapshot": "20260207010251"})
        self.assertEqual(year["sourceUrl"], f"https://warp.ndl.go.jp/web/20260207010251/{year['archive']['original']}")
        november = [period for period in year["periods"] if period["id"] == "r04-11"][0]
        self.assertEqual(november["items"], items)
        self.assertEqual(november["document"], {
            "label": "11月分の明細（PDF・保存版）",
            "url": "https://warp.ndl.go.jp/20260207/20260206160251/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_1.pdf"})

    def test_import_only_does_not_update_from_the_ward_site(self) -> None:
        import tempfile
        from unittest import mock
        written: dict[str, object] = {}
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(kucho, "import_warp_years", lambda path: [{"id": "r04", "archive": {"service": "warp"}}]), \
                mock.patch.object(kucho, "write_archive", lambda years: written.setdefault("archive", [y["id"] for y in years])), \
                mock.patch.object(kucho, "build_years", lambda source: self.fail("取り込み専用なのに通常の更新へ進んでいます")), \
                mock.patch.object(kucho, "write_output", lambda *a: self.fail("取り込み専用なのに出力を書いています")):
            self.assertEqual(kucho.main(["--import-warp", folder]), 0)
        self.assertIn("r04", written["archive"])

    def test_import_stops_when_detail_does_not_match_the_month_table(self) -> None:
        import tempfile
        from unittest import mock
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(kucho, "WARP_YEARS", [("r04", OLD_YEAR_URL.replace("reiwa1", "reiwa4"), "20260207010251")]), \
                mock.patch.object(kucho, "parse_detail_pdf", lambda data: ([{"day": 1, "title": "件名", "amount": 4000}], (1, 4000))):
            Path(folder, "reiwa4.html").write_text(WARP_YEAR_PAGE, encoding="utf-8")
            Path(folder, "pdf").mkdir()
            Path(folder, "pdf", "reiwa4_1.pdf").write_bytes(b"%PDF")
            with self.assertRaises(ValueError):
                kucho.import_warp_years(Path(folder))


class OldYearsProgressTest(unittest.TestCase):
    """--refresh-archive は10分近くかかるので、月を1つ読むごとに進み具合を1行出す。"""

    def test_prints_one_line_per_month(self) -> None:
        import contextlib
        import io
        original = (kucho.OLD_YEARS, kucho.fetch_archive, kucho.latest_snapshot, kucho.parse_detail_pdf)
        kucho.OLD_YEARS = [("r01", OLD_YEAR_URL, "20220707100344")]
        kucho.fetch_archive = lambda url: OLD_YEAR_PAGE.encode("utf-8")
        kucho.latest_snapshot = lambda url: "20220126000000"
        # 明細PDFの中身は月別表どおりの1件にする（照合は通す）
        totals = {"reiwa1_1.pdf": (7, 44000), "reiwa1_2.pdf": (19, 134500), "reiwa1_11.pdf": (16, 140000)}
        current: list[str] = []
        kucho.fetch_archive = lambda url: (current.append(url.rsplit("/", 1)[-1]) or OLD_YEAR_PAGE.encode("utf-8"))
        def detail(data: bytes) -> tuple[list[dict], tuple[int, int]]:
            count, amount = totals[current[-1]]
            items = [{"day": 1, "title": "件名", "amount": amount}] + [{"day": 1, "title": "件名", "amount": 0}] * (count - 1)
            return items, (count, amount)
        kucho.parse_detail_pdf = detail
        stderr = io.StringIO()
        try:
            with contextlib.redirect_stderr(stderr):
                years = kucho.build_old_years()
        finally:
            kucho.OLD_YEARS, kucho.fetch_archive, kucho.latest_snapshot, kucho.parse_detail_pdf = original
        self.assertEqual([year["id"] for year in years], ["r01"])
        lines = stderr.getvalue().splitlines()
        # 支出のある月ごとに1行（3月は0件なので読むものが無い）
        for month in ("r01-04", "r01-05", "r01-02"):
            self.assertTrue(any(month in line for line in lines), (month, lines))


class DetailPageTest(unittest.TestCase):
    def test_columns_split_by_position_not_by_text(self) -> None:
        # 件名が数字で始まっても、日の列とは混ざらない
        glyphs = detail_page([("9", "50周年記念式典", "4,000"), ("27", "区長香典", "10,000")], ("2", "14,000"))
        items, total = kucho.parse_detail_page(glyphs)
        self.assertEqual(items, [{"day": 9, "title": "50周年記念式典", "amount": 4000},
                                 {"day": 27, "title": "区長香典", "amount": 10000}])
        self.assertEqual(total, (2, 14000))

    def test_wrapped_title_joins_the_row_above(self) -> None:
        glyphs = detail_page([("12", "東京青年会議所", "12,000")], ("1", "12,000"))
        glyphs += text_glyphs(115, 611, "春季例会")  # 同じ欄の2行目（日・金額が無い）
        items, _ = kucho.parse_detail_page(glyphs)
        self.assertEqual(items[0]["title"], "東京青年会議所春季例会")


class VerifyTest(unittest.TestCase):
    def test_items_must_match_month_table(self) -> None:
        month = {"id": "r07-12", "count": 2, "amount": 15000}
        good = [{"day": 1, "title": "a", "amount": 5000}, {"day": 2, "title": "b", "amount": 10000}]
        kucho.verify_month(month, good, (2, 15000))
        with self.assertRaises(ValueError):
            kucho.verify_month(month, good[:1], (1, 5000))
        with self.assertRaises(ValueError):
            kucho.verify_month(month, good, (2, 16000))

    def test_transcribed_months_match_official_totals(self) -> None:
        # 文字を取り出せないPDFは画像から書き写している。月別表の値と合うこと
        expected = {"r05-04": (4, 34000), "r08-09": (1, 10000)}
        self.assertEqual(set(kucho.TRANSCRIBED), set(expected))
        for period_id, (count, amount) in expected.items():
            items = kucho.TRANSCRIBED[period_id]["items"]
            self.assertEqual((len(items), sum(item["amount"] for item in items)), (count, amount), period_id)


class GuideTest(unittest.TestCase):
    def test_guide_lists_publication_categories_standards_transcribed_and_contact(self) -> None:
        guide = kucho.guide("2026-11-30")
        headings = [entry["heading"] for entry in guide]
        self.assertEqual(headings, ["公開のしかた", "区分", "支出の基準", "書き写した月", "過去の年度", "問い合わせ先"])
        past = next(entry for entry in guide if entry["heading"] == "過去の年度")["text"]
        # 平成29年度〜令和3年度は旧区サイトの保存版から。令和4年度は載せていない理由も書く
        self.assertIn("平成29年度〜令和3年度", past)
        self.assertIn("令和4年度", past)
        text = " ".join(entry["text"] for entry in guide)
        self.assertIn("令和8年11月30日", text)
        # 書き写した月は TRANSCRIBED から作る（年度の1〜3月は暦の翌年）
        self.assertIn("令和5年4月分・令和8年9月分", text)
        self.assertIn(kucho.CONTACT, text)
        standards = next(entry for entry in guide if entry["heading"] == "支出の基準")
        self.assertEqual(standards["link"]["url"], "gicho-kosaihi.html#standards-root")

    def test_calendar_label_of_transcribed_month(self) -> None:
        self.assertEqual(kucho.month_label("r07-01"), "令和8年1月")
        self.assertEqual(kucho.month_label("r05-04"), "令和5年4月")

    def test_contact_must_appear_on_official_page(self) -> None:
        kucho.check_contact(f"<p>{kucho.CONTACT}</p>")
        with self.assertRaises(ValueError):
            kucho.check_contact("<p>総務課 広報担当</p>")


if __name__ == "__main__":
    unittest.main()
