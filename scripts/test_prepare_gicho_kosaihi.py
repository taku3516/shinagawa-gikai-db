#!/usr/bin/env python3
"""議長交際費の公式ページ解析（prepare_gicho_kosaihi.py）の検査。

通信はしない。保存済みHTMLの形を模した断片だけを読む。
"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import prepare_gicho_kosaihi as gicho  # noqa: E402


def table(caption: str, rows: str) -> str:
    return f'<table class="kosaihi"><caption>{caption}</caption><tbody>{rows}</tbody></table>'


def row(category: str, count: str, amount: str, notes: str = "") -> str:
    return (f'<tr>\n<th>{category}</th>\n<td class="count">{count}</td>\n'
            f'<td class="price">{amount}</td>\n<td>{notes}</td>\n</tr>')


class ParsePeriodTest(unittest.TestCase):
    def test_caption_gives_year_and_quarter(self) -> None:
        # 全角数字と、閉じ括弧だけ半角の表記が実際にある
        self.assertEqual(gicho.parse_caption("令和５年度支出状況（令和５年７月～令和５年９月)"),
                         ("r05", "令和5年度", "r05-q2", "7月〜9月", 7))
        self.assertEqual(gicho.parse_caption("令和4年度支出状況（令和5年1月～3月)"),
                         ("r04", "令和4年度", "r04-q4", "1月〜3月", 1))

    def test_rows_keep_official_categories_and_check_total(self) -> None:
        html = table("令和8年度支出状況（令和8年4月～令和8年6月)",
                     row("会費", "2", "15,000", "・総会<br />\n・懇親会")
                     + row("儀礼(香典等)", "1", "10,000", "区職員死亡香典")
                     + row("合計", "3", "25,000"))
        [period] = gicho.parse_tables(html)
        self.assertEqual(period["count"], 3)
        self.assertEqual(period["amount"], 25000)
        self.assertEqual([r["category"] for r in period["breakdown"]], ["会費", "儀礼(香典等)"])
        self.assertEqual(period["breakdown"][0]["notes"], ["総会", "懇親会"])

    def test_mismatched_total_is_an_error(self) -> None:
        html = table("令和8年度支出状況（令和8年4月～令和8年6月)",
                     row("会費", "2", "15,000") + row("合計", "2", "16,000"))
        with self.assertRaises(ValueError):
            gicho.parse_tables(html)


class HeiseiPageTest(unittest.TestCase):
    """平成23〜29年度のページ（区議会サイトに現存）と令和3年度のページ（保存版）の書き方。"""

    def test_heisei_caption(self) -> None:
        self.assertEqual(gicho.parse_caption("平成23年度支出状況（平成24年１月～３月）"),
                         ("h23", "平成23年度", "h23-q4", "1月〜3月", 1))
        self.assertEqual(gicho.parse_caption("平成28年度支出状況（平成28年4月〜6月)"),
                         ("h28", "平成28年度", "h28-q1", "4月〜6月", 4))

    def test_caption_with_space_before_month(self) -> None:
        # 令和3年度の保存版は「12 月」と空白が入っている
        self.assertEqual(gicho.parse_caption("令和3年度支出状況（令和3年10月～12 月)"),
                         ("r03", "令和3年度", "r03-q3", "10月〜12月", 10))

    def test_header_row_and_attributes_and_spaced_labels(self) -> None:
        # 見出し行（thead）が先にあり、区分名は「会 費」「合 計」と空白入り、th に属性がある
        html = ('<table class="kosaihi"><caption>平成23年度支出状況（平成24年１月～３月）</caption>'
                '<thead class="none"> <tr> <th>支出項目</th> <th>件数</th> <th>金額(円)</th> <th>備考</th> </tr> </thead><tbody>'
                + row('会 費', "２", "15,000", "総会<br />懇親会").replace("<th>", '<th valign="center">')
                + '<tr> <th>儀礼(お祝い)</th> <td class="count">０</td> <td valign="center" align="right">０</td> <td>&nbsp;</td> </tr>'
                + row("合 計", "２", "15,000") + "</tbody></table>")
        [period] = gicho.parse_tables(html)
        self.assertEqual([r["category"] for r in period["breakdown"]], ["会費", "儀礼(お祝い)"])
        self.assertEqual((period["count"], period["amount"]), (2, 15000))
        self.assertEqual(period["breakdown"][1]["notes"], [])

    def test_known_official_mismatch_is_recorded_not_fixed(self) -> None:
        # 平成29年度7〜9月は公式の表で区分の和（62,920円）と合計行（60,920円）が合わない。
        # どちらが正しいか裏付けが無いので、公式の値のまま持ち、食い違いを記録する
        html = table("平成29年度支出状況（平成29年7月〜9月)",
                     row("会費", "2", "12,000") + row("儀礼(香典等)", "5", "50,920") + row("合計", "7", "60,920"))
        [period] = gicho.parse_tables(html)
        self.assertEqual((period["count"], period["amount"]), (7, 60920))
        self.assertEqual(period["discrepancy"]["breakdownAmount"], 62920)
        self.assertIn("合計行", period["discrepancy"]["note"])

    def test_page_list_includes_heisei_and_archived_reiwa3(self) -> None:
        urls = [url for url, _ in gicho.PAST_PAGES]
        self.assertEqual(urls[0], gicho.BASE_URL + "/r3")
        self.assertEqual(urls[1:], [f"{gicho.BASE_URL}/h{year}" for year in range(29, 22, -1)])


class SplitNotesTest(unittest.TestCase):
    def test_bulleted_cell_joins_wrapped_lines(self) -> None:
        cell = "・総会<br />\n・しながわシティフットサルクラブ2024/2025シーズン<br />\nキックオフパーティー"
        self.assertEqual(gicho.split_notes(cell, 2),
                         ["総会", "しながわシティフットサルクラブ2024/2025シーズン キックオフパーティー"])

    def test_unbulleted_single_item_is_one_note(self) -> None:
        cell = "しながわシティバスケットボール<br />2023/2024シーズンティップオフパーティ"
        self.assertEqual(gicho.split_notes(cell, 1),
                         ["しながわシティバスケットボール 2023/2024シーズンティップオフパーティ"])

    def test_unbulleted_lines_stay_separate(self) -> None:
        self.assertEqual(gicho.split_notes("区議会議員死亡生花代<br />\n区職員死亡香典", 2),
                         ["区議会議員死亡生花代", "区職員死亡香典"])

    def test_escaped_text_is_decoded_once(self) -> None:
        self.assertEqual(gicho.split_notes("・A&amp;B", 1), ["A&B"])


class StandardsTest(unittest.TestCase):
    def test_standards_carry_decision_date_articles_and_table(self) -> None:
        standards = gicho.STANDARDS
        self.assertEqual(standards["decided"], "2024-06-17")
        self.assertEqual(standards["applied"], "2024-06-17")
        self.assertEqual([article["number"] for article in standards["articles"]], [1, 2, 3, 4, 5, 6])
        # 別表の支出項目は、現行の公式の表の区分と同じ4つ
        self.assertEqual([row["category"] for row in standards["table"]], ["接遇", "儀礼", "会費", "その他"])
        # 「長」は康熙部首（U+2ED1 など）ではなく通常の漢字で持つ
        text = repr(standards)
        self.assertNotIn("\u2ed1", text.lower())
        self.assertNotIn("\u2fa7", text.lower())

    def test_rendered_data_keeps_standards(self) -> None:
        rendered = gicho.render([], "2026-11-30")
        self.assertIn('"decided": "2024-06-17"', rendered)
        self.assertIn("慶事、弔事、餞別、見舞等に要する経費", rendered)


if __name__ == "__main__":
    unittest.main()
