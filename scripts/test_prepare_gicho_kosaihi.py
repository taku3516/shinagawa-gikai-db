#!/usr/bin/env python3
"""議長交際費の公式ページ解析（prepare_gicho_kosaihi.py）の検査。

通信はしない。保存済みHTMLの形を模した断片だけを読む。
"""

from __future__ import annotations

import re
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

    def test_page_list_includes_heisei_and_archived_years(self) -> None:
        urls = [url for url, _ in gicho.PAST_PAGES]
        self.assertEqual(urls[0], gicho.BASE_URL + "/r3")
        # 平成23〜29年度は区議会サイトに現存する（保存版を使わない）
        live = [url for url, snapshot in gicho.PAST_PAGES if snapshot is None]
        self.assertEqual(live, [f"{gicho.BASE_URL}/h{year}" for year in range(29, 22, -1)])


OLD_H22_PAGE = """<table border="1">
<caption>平成22年度支出状況（平成22年10月～12月）</caption>
<thead><tr><th colspan="2">支出項目</th><th>件　数</th><th>金額（円）</th><th>備　考</th></tr></thead>
<tbody>
<tr><th colspan="2" rowspan="2">会　費</th><td rowspan="2" class="count">９</td><td rowspan="2" class="price">55,000</td><td>品川区少年野球大会閉会式懇親会</td></tr>
<tr><td>江戸伝統芸能まつり</td></tr>
<tr><th rowspan="2">儀　礼</th><th>お祝い</th><td valign="center" align="center">&nbsp;</td><td valign="center" align="right">&nbsp;</td><td>&nbsp;</td></tr>
<tr><th>香典等</th><td class="count">２</td><td class="price">20,000</td><td>元議員死亡に伴う香典、生花代</td></tr>
<tr><th colspan="2">接遇経費</th><td valign="center" align="center">&nbsp;</td><td valign="center" align="right">&nbsp;</td><td>&nbsp;</td></tr>
<tr><th colspan="2">合　計</th><td class="count">11</td><td class="price">75,000</td><td valign="top" align="center">&nbsp;</td></tr>
</tbody></table>"""


class ReiwaGannenAndOldTableTest(unittest.TestCase):
    """平成30年度〜令和2年度と平成22年度は、区議会サイトから消えたページを国立国会図書館の保存版（WARP）から読む。"""

    def test_gannen_caption_and_mixed_era_period(self) -> None:
        # 令和元年度の見出しは「元」を使い、4〜6月は平成31年4月から令和元年6月までにまたがる
        self.assertEqual(gicho.parse_caption("令和元年度支出状況（平成31年4月～令和元年6月)"),
                         ("r01", "令和元年度", "r01-q1", "4月〜6月", 4))
        self.assertEqual(gicho.parse_caption("令和元年度支出状況（令和元年7月～令和元年9月)"),
                         ("r01", "令和元年度", "r01-q2", "7月〜9月", 7))
        self.assertEqual(gicho.parse_caption("令和元年度支出状況（令和２年1月～3月)"),
                         ("r01", "令和元年度", "r01-q4", "1月〜3月", 1))
        self.assertEqual(gicho.parse_caption("平成30年度支出状況（平成30年10月〜12月)"),
                         ("h30", "平成30年度", "h30-q3", "10月〜12月", 10))

    def test_old_table_keeps_official_categories_and_notes(self) -> None:
        [period] = gicho.parse_tables(OLD_H22_PAGE)
        self.assertEqual((period["id"], period["count"], period["amount"]), ("h22-q3", 11, 75000))
        self.assertEqual([r["category"] for r in period["breakdown"]], ["会費", "儀礼(お祝い)", "儀礼(香典等)", "接遇経費"])
        self.assertEqual(period["breakdown"][0]["notes"], ["品川区少年野球大会閉会式懇親会", "江戸伝統芸能まつり"])
        self.assertEqual((period["breakdown"][0]["count"], period["breakdown"][0]["amount"]), (9, 55000))
        self.assertEqual(period["breakdown"][1], {"category": "儀礼(お祝い)", "count": 0, "amount": 0, "notes": []})
        self.assertEqual(period["breakdown"][2]["notes"], ["元議員死亡に伴う香典、生花代"])

    def test_old_table_total_mismatch_is_an_error(self) -> None:
        with self.assertRaises(ValueError):
            gicho.parse_tables(OLD_H22_PAGE.replace('<td class="price">75,000</td>', '<td class="price">76,000</td>'))

    def test_warp_pages_are_listed_with_their_snapshot(self) -> None:
        # WARP に保存されていた当時の元のURL（区議会サイトの旧い構成で、/about/role は付かない）
        old = "https://gikai.city.shinagawa.tokyo.jp/spending"
        self.assertEqual({url: snapshot for url, snapshot in gicho.WARP_PAGES}, {
            f"{old}/r2": "20210808213732",
            f"{old}/r1": "20210808213742",
            f"{old}/h30": "20210808213752",
            f"{old}/h22": "20160212164208",
        })

    def test_year_from_warp_points_to_the_warp_snapshot(self) -> None:
        url = "https://gikai.city.shinagawa.tokyo.jp/spending/h30"
        [year] = gicho.build_years([(url, table("平成30年度支出状況（平成30年4月〜6月)", row("会費", "1", "5,000") + row("合計", "1", "5,000")),
                                     "20210808213752", "warp")])
        self.assertEqual(year["archive"], {"original": url, "capturedAt": "2021-08-08", "service": "warp", "snapshot": "20210808213752"})
        self.assertEqual(year["sourceUrl"], f"https://warp.ndl.go.jp/web/20210808213752/{url}")

    def test_year_from_web_archive_keeps_its_url_form(self) -> None:
        url = f"{gicho.BASE_URL}/r3"
        [year] = gicho.build_years([(url, table("令和3年度支出状況（令和3年4月～6月)", row("会費", "1", "5,000") + row("合計", "1", "5,000")),
                                     "20260123041556")])
        self.assertEqual(year["archive"], {"original": url, "capturedAt": "2026-01-23"})
        self.assertEqual(year["sourceUrl"], f"https://web.archive.org/web/20260123/{url}")


class WarpArchiveTest(unittest.TestCase):
    """WARP は robots.txt で機械取得を禁じているので、通信せず、保存済みのHTMLからだけ読む。"""

    def test_archive_file_holds_the_warp_years(self) -> None:
        years = gicho.load_archive_years()
        self.assertEqual([year["id"] for year in years], ["r02", "r01", "h30", "h22"])
        for year in years:
            self.assertEqual(year["archive"]["service"], "warp", year["id"])
            self.assertEqual(year["sourceUrl"], f"https://warp.ndl.go.jp/web/{year['archive']['snapshot']}/{year['archive']['original']}")
            self.assertTrue(year["complete"], year["id"])
            self.assertEqual([period["id"] for period in year["periods"]], [f"{year['id']}-q{n}" for n in range(1, 5)])

    def test_import_reads_saved_pages_without_network(self) -> None:
        import tempfile
        pages = {"r2": "令和2年度支出状況（令和2年4月～6月)", "r1": "令和元年度支出状況（平成31年4月～令和元年6月)",
                 "h30": "平成30年度支出状況（平成30年4月〜6月)", "h22": "平成22年度支出状況（平成22年4月〜6月)"}
        original = gicho.fetch
        gicho.fetch = lambda url: self.fail("保存済みのHTMLから読むはずが、通信しています")
        try:
            with tempfile.TemporaryDirectory() as folder:
                for name, caption in pages.items():
                    Path(folder, f"{name}.html").write_text(table(caption, row("会費", "1", "5,000") + row("合計", "1", "5,000")), encoding="utf-8")
                years = gicho.import_warp_pages(Path(folder))
        finally:
            gicho.fetch = original
        self.assertEqual([year["id"] for year in years], ["r02", "r01", "h30", "h22"])

    def test_missing_saved_page_is_an_error(self) -> None:
        import tempfile
        with tempfile.TemporaryDirectory() as folder, self.assertRaises(FileNotFoundError):
            gicho.import_warp_pages(Path(folder))

    def test_import_only_writes_the_archive_and_does_not_update_from_the_network(self) -> None:
        import tempfile
        from unittest import mock
        written: dict[str, object] = {}
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(gicho, "import_warp_pages", lambda path: [{"id": "h30"}]), \
                mock.patch.object(gicho, "write_archive", lambda years: written.setdefault("archive", years)), \
                mock.patch.object(gicho, "load_pages", lambda from_dir: self.fail("取り込み専用なのに通常の更新へ進んでいます")), \
                mock.patch.object(sys, "argv", ["prepare_gicho_kosaihi.py", "--import-warp", folder]):
            self.assertEqual(gicho.main(), 0)
        self.assertEqual(written, {"archive": [{"id": "h30"}]})

    def test_normal_update_merges_the_archive_and_never_calls_warp(self) -> None:
        import tempfile
        from unittest import mock
        live = [(f"{gicho.BASE_URL}/r7", table("令和7年度支出状況（令和7年4月～6月)", row("会費", "1", "5,000") + row("合計", "1", "5,000")))]
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(gicho, "load_pages", lambda from_dir: live), \
                mock.patch.object(gicho, "ROOT", Path(folder)), \
                mock.patch.object(gicho, "OUTPUT", Path(folder, "out.js")), \
                mock.patch.object(gicho, "fetch", lambda url: self.fail(f"通信しています: {url}")), \
                mock.patch.object(sys, "argv", ["prepare_gicho_kosaihi.py", "--checked-at", "2026-12-04"]):
            gicho.main()
            written = Path(folder, "out.js").read_text(encoding="utf-8")
        self.assertEqual(re.findall(r'"id": "([rh]\d\d)"', written), ["r07", "r02", "r01", "h30", "h22"])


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
