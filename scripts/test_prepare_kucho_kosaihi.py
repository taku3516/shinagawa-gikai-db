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
        self.assertEqual(headings, ["公開のしかた", "区分", "支出の基準", "書き写した月", "問い合わせ先"])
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
