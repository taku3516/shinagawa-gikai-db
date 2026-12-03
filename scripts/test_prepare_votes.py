"""prepare_votes.py の部品ごとのテスト。実物のPDFは使わず、小さな表を合成して確かめる。"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import prepare_votes as pv  # noqa: E402

COLUMNS = 12
LEFT = 400.0
PITCH = 20.0
NUMBER_Y = 700.0
DIVIDER = 640.0
HEADER_BOTTOM = 610.0
ROW_YS = [590.0, 560.0, 530.0]


def glyph(text: str, cx: float, cy: float, size: float = 8.0) -> pv.Glyph:
    return pv.Glyph(text, cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2)


def synthetic_page(rows: list[tuple[str, str]], chair: int = 3, legend: str = "会派名：自…自民党　公…公明党") -> pv.Page:
    """列番号・議員名・会派・凡例・議案番号と記号の行を持つ小さな表。

    rows は（議案番号の文字列, 記号列）。記号列の空白は空欄、「長」は書かない。
    """
    glyphs: list[pv.Glyph] = []
    centers = [LEFT + PITCH * i for i in range(COLUMNS)]
    for number, cx in enumerate(centers, start=1):
        digits = str(number)
        for offset, digit in enumerate(digits):
            glyphs.append(glyph(digit, cx - (len(digits) - 1) * 2.5 + offset * 5, NUMBER_Y, 5))
    for index, cx in enumerate(centers):
        glyphs.append(glyph("議", cx, 680))
        glyphs.append(glyph(chr(ord("一") if index == 0 else 0x4E00 + index * 7), cx, 670))
        group = "自民" if index < 6 else ("公明" if index < 9 else "無所属")
        for offset, char in enumerate(group):
            glyphs.append(glyph(char, cx, 630 - offset * 6))
    x = 300.0
    for char in legend:
        glyphs.append(glyph(char, x, 760))
        x += 14 if char == "　" else 8
    for (label, symbols), cy in zip(rows, ROW_YS):
        for offset, char in enumerate(label):
            glyphs.append(glyph(char, 200 + offset * 8, cy))
        for index, symbol in enumerate(symbols):
            if index != chair and symbol != " ":
                glyphs.append(glyph(symbol, centers[index], cy))
    rules = [pv.Rule(LEFT - 20, LEFT + PITCH * COLUMNS, y) for y in (NUMBER_Y - 8, DIVIDER, HEADER_BOTTOM, 500.0)]
    return pv.Page(glyphs, rules)


class ColumnTest(unittest.TestCase):
    def test_two_digit_numbers_join_and_must_start_from_one(self) -> None:
        centers, y = pv.column_centers(synthetic_page([("第1号議案", "〇" * COLUMNS)]).glyphs)
        self.assertEqual(len(centers), COLUMNS)
        self.assertAlmostEqual(centers[10], LEFT + PITCH * 10, delta=1)
        self.assertAlmostEqual(y, NUMBER_Y, delta=1)

    def test_missing_number_row_is_an_error(self) -> None:
        with self.assertRaises(pv.VoteTableError):
            pv.column_centers([glyph("3", 10, 10), glyph("4", 20, 10)])

    def test_verified_printed_labels_keep_the_physical_columns(self) -> None:
        labels = (1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13)
        expected = [LEFT + PITCH * index for index in range(len(labels))]
        glyphs = [glyph(digit, center + 5 * offset - 2.5 * (len(str(label)) - 1), NUMBER_Y, 5)
                  for label, center in zip(labels, expected) for offset, digit in enumerate(str(label))]
        with self.assertRaises(pv.VoteTableError):
            pv.column_centers(glyphs)
        with self.assertRaises(pv.VoteTableError):
            pv.column_centers(glyphs, (*labels[:-1], 14))
        self.assertEqual(pv.column_centers(glyphs, labels), (expected, NUMBER_Y))


class LegendTest(unittest.TestCase):
    def test_short_names_map_to_full_names(self) -> None:
        page = synthetic_page([("第1号議案", "〇" * COLUMNS)], legend="会派名：自・無…自民・無所属・子ども未来　自民…品川区議会自民党")
        self.assertEqual(pv.parse_legend(page.glyphs), {"自・無": "自民・無所属・子ども未来", "自民": "品川区議会自民党"})

    def test_unmapped_character_in_a_group_name_is_an_error(self) -> None:
        page = synthetic_page([("第1号議案", "〇" * COLUMNS)], legend="会派名：民・無…民(cid:2576)党・無所属クラブ")
        with self.assertRaisesRegex(pv.VoteTableError, "未変換"):
            pv.parse_legend(page.glyphs)


class PageTest(unittest.TestCase):
    def test_number_with_a_space_is_read(self) -> None:
        page = synthetic_page([("第 1号議案", "〇" * COLUMNS)])
        self.assertEqual(pv.parse_page(page, 1).rows[0].number, "第1号議案")

    def test_footnote_referencing_a_previous_bill_is_not_a_bill_row(self) -> None:
        page = synthetic_page([("第38号議案", "〇" * COLUMNS)])
        for i, text in enumerate(["(cid:734)", *"第38号議案の議決後、議長を交代"]):
            page.glyphs.append(glyph(text, 200 + i * 8, 480))
        table = pv.parse_page(page, 1)
        self.assertEqual([row.number for row in table.rows], ["第38号議案"])

    def test_secret_ballot_without_individual_marks_is_reported(self) -> None:
        page = synthetic_page([("第1号議案", "〇" * COLUMNS), ("第2号議案", " " * COLUMNS)])
        with self.assertRaisesRegex(pv.VoteTableError, "記号の行の無い議案番号"):
            pv.parse_page(page, 1)
        note = "無記名投票による表決のため、賛否は公表できません。"
        page.glyphs.extend(glyph(char, LEFT + offset * 6, ROW_YS[1], 5) for offset, char in enumerate(note))
        table = pv.parse_page(page, 1)
        self.assertEqual([row.number for row in table.rows], ["第1号議案"])
        self.assertEqual(table.skipped, ["1頁 第2号議案（無記名投票）"])

    def test_reads_names_groups_and_symbols_by_position(self) -> None:
        rows = [("第1号議案", "〇〇〇 〇〇〇〇〇〇〇〇"), ("第2号議案", "〇✕〇 〇〇〇〇〇欠〇○")]
        table = pv.parse_page(synthetic_page(rows), 1)
        self.assertEqual(table.groups[:2], ["自民", "自民"])
        self.assertEqual(table.groups[-1], "無所属")
        self.assertEqual([row.number for row in table.rows], ["第1号議案", "第2号議案"])
        # 「✕」「○」は「×」「〇」にそろえ、議長の空欄は "" のまま
        self.assertEqual(table.rows[1].symbols[:4], ["〇", "×", "〇", ""])
        self.assertEqual(table.rows[1].symbols[-1], "〇")

    def test_one_bill_voted_twice_reads_the_stage_of_each_row(self) -> None:
        # 令和2年第3回臨時会の第99号議案は、修正案と原案の2回採決。議案番号は2行の間に1つだけで、
        # 議決結果の欄に「修正案」「原案」と書いてある
        page = synthetic_page([("", "〇×〇 〇〇〇〇〇〇〇〇"), ("", "×〇〇 〇〇〇〇〇〇〇〇")])
        page.glyphs.extend(glyph(char, 200 + offset * 8, (ROW_YS[0] + ROW_YS[1]) / 2) for offset, char in enumerate("第99号議案"))
        page.glyphs.extend(glyph(char, 340 + offset * 8, ROW_YS[0] + 2) for offset, char in enumerate("修正案"))
        page.glyphs.extend(glyph(char, 340 + offset * 8, ROW_YS[1] + 2) for offset, char in enumerate("原案"))
        table = pv.parse_page(page, 1)
        self.assertEqual([(row.number, row.stage) for row in table.rows], [("第99号議案", "修正案"), ("第99号議案", "原案")])

    def test_one_bill_on_two_rows_without_stages_is_an_error(self) -> None:
        page = synthetic_page([("", "〇×〇 〇〇〇〇〇〇〇〇"), ("", "×〇〇 〇〇〇〇〇〇〇〇")])
        page.glyphs.extend(glyph(char, 200 + offset * 8, (ROW_YS[0] + ROW_YS[1]) / 2) for offset, char in enumerate("第99号議案"))
        with self.assertRaises(pv.VoteTableError):
            pv.parse_page(page, 1)

    def test_unknown_mark_in_a_cell_is_an_error(self) -> None:
        # 読めない字は頁では控えるだけ。議長の列が決まった時点で、それ以外の列にあれば誤り
        rows = [("第1号議案", "〇〇〇 〇〇〇〇〇〇〇〇"), ("第2号議案", "〇?〇 〇〇〇〇〇〇〇〇")]
        table = pv.parse_page(synthetic_page(rows), 1)
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_marks(table.rows, "r99-1t")

    def test_long_title_running_into_the_columns_is_not_read_as_marks(self) -> None:
        # 件名「…除却…」が欄からはみ出して1〜2列目に重なっても、記号「除」とは読まない
        rows = [("第1号議案", "〇〇〇 〇〇〇〇〇〇〇〇"), ("第2号議案", "〇〇〇 〇〇〇〇〇〇〇〇")]
        page = synthetic_page(rows)
        title = "建物の除却に関する条例"
        start = LEFT - PITCH / 2 - len(title) * 8 + 24
        page.glyphs.extend(glyph(char, start + offset * 8, ROW_YS[1] + 0.4) for offset, char in enumerate(title))
        table = pv.parse_page(page, 1)
        self.assertEqual(table.rows[1].symbols[:2], ["〇", "〇"])
        self.assertEqual(pv.resolve_marks(table.rows, "r99-1t")[1][3], "長")

    def test_vertical_text_in_the_chair_column_is_allowed(self) -> None:
        rows = [("第1号議案", "〇〇〇 〇〇〇〇〇〇〇〇"), ("第2号議案", "〇〇〇 〇〇〇〇〇〇〇〇")]
        page = synthetic_page(rows)
        page.glyphs.append(glyph("表", LEFT + PITCH * 3, ROW_YS[0]))
        table = pv.parse_page(page, 1)
        self.assertEqual(pv.resolve_marks(table.rows, "r99-1t"), ["〇〇〇長〇〇〇〇〇〇〇〇"] * 2)

    def test_chair_can_change_between_rows(self) -> None:
        # 臨時会で議長選挙があると、議事を進行する人（空欄）が行によって替わる
        rows = [pv.TableRow("第1号議案", 1, 500, ["〇", "", "〇"]), pv.TableRow("第2号議案", 1, 470, ["", "〇", "〇"])]
        self.assertEqual(pv.resolve_marks(rows, "r99-1t"), ["〇長〇", "長〇〇"])

    def test_chair_votes_only_when_the_row_says_so(self) -> None:
        # 特別多数議決（議長を含む出席議員の3分の2以上）の行だけは、空欄が無くてよい
        special = pv.TableRow("第35号議案", 1, 500, ["〇", "〇", "〇"], [], "第35号議案※地方自治法の規定に基づき、本議案は議長を含む出席議員の3分の2以上")
        self.assertEqual(pv.resolve_marks([special], "r99-1t"), ["〇〇〇"])
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_marks([pv.TableRow("第36号議案", 1, 470, ["〇", "〇", "〇"])], "r99-1t")

    def test_two_blanks_in_a_row_is_an_error(self) -> None:
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_marks([pv.TableRow("第1号議案", 1, 500, ["", "", "〇"])], "r99-1t")

    def test_footnote_marks_need_a_registered_meaning(self) -> None:
        row = pv.TableRow("第144号議案", 1, 500, ["〇", "", "", "〇"], [(1, "※"), (1, "１"), (2, "※"), (2, "２")])
        # 令和7年第2回臨時会：※1 は議長の退席、※2 は議事を進行した副議長
        self.assertEqual(pv.resolve_marks([row], "r07-2r"), ["〇－長〇"])
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_marks([row], "r99-1t")

    def test_h30_extraordinary_footnotes_are_session_specific(self) -> None:
        row = pv.TableRow("第1号議案", 1, 436, ["〇", "", ""], [(1, "(cid:718)"), (2, "(cid:734)")])
        self.assertEqual(pv.resolve_marks([row], "h30-2r"), ["〇不長"])
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_marks([row], "h30-1r")

    def test_row_without_bill_number_is_an_error(self) -> None:
        rows = [("第1号議案", "〇〇〇 〇〇〇〇〇〇〇〇"), ("（件名だけ）", "〇〇〇 〇〇〇〇〇〇〇〇")]
        with self.assertRaises(pv.VoteTableError):
            pv.parse_page(synthetic_page(rows), 1)


class MatchTest(unittest.TestCase):
    ledger = [{"number": "第1号 議案"}, {"number": "第2号 議案"}, {"number": "議員提出 第1号 議案"}]

    def row(self, number: str, cy: float = 500.0, page: int = 1) -> pv.TableRow:
        return pv.TableRow(number, page, cy, [])

    def test_mayor_bills_first_then_member_bills_with_the_same_number(self) -> None:
        rows = [self.row("第1号議案"), self.row("第2号議案"), self.row("第1号議案")]
        self.assertEqual(pv.match_bills(rows, self.ledger, {}), ["第1号議案", "第2号議案", "議員提出第1号議案"])

    def test_ledger_numbers_without_the_word_bill_still_match(self) -> None:
        # 令和8年の台帳は「第57号」と書く。表決のIDは台帳の書き方（画面の議案IDと同じ）にする
        ledger = [{"number": "第57号"}, {"number": "第56号"}]
        rows = [self.row("第56号議案"), self.row("第57号議案")]
        self.assertEqual(pv.match_bills(rows, ledger, {}), ["第56号", "第57号"])

    def test_stages_of_one_bill_share_the_ledger_number(self) -> None:
        rows = [pv.TableRow("第99号議案", 1, 500, [], stage="修正案"), pv.TableRow("第99号議案", 1, 470, [], stage="原案")]
        self.assertEqual(pv.match_bills(rows, [{"number": "第99号議案"}], {}), ["第99号議案", "第99号議案"])

    def test_number_missing_from_the_ledger_is_an_error(self) -> None:
        with self.assertRaises(pv.VoteTableError):
            pv.match_bills([self.row("第9号議案")], self.ledger, {})

    def test_member_block_does_not_fall_back_to_mayor_bills(self) -> None:
        rows = [self.row("第1号議案"), self.row("第1号議案"), self.row("第2号議案")]
        with self.assertRaises(pv.VoteTableError):
            pv.match_bills(rows, self.ledger, {})


class NameTest(unittest.TestCase):
    def test_spacing_and_aliases_resolve_to_one_person(self) -> None:
        index = pv.name_index([{"id": "a", "name": "石田　秀男", "aliases": []},
                               {"id": "b", "name": "あくつ　広王", "aliases": ["阿久津広王"]}], {})
        self.assertEqual(pv.resolve_names(["石田秀男", "阿久津 広王"], index), ["a", "b"])

    def test_unknown_or_shared_name_is_an_error(self) -> None:
        index = pv.name_index([{"id": "a", "name": "高橋　しんじ"}, {"id": "b", "name": "高橋しんじ"}], {})
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_names(["高橋しんじ"], index)
        with self.assertRaises(pv.VoteTableError):
            pv.resolve_names(["存在しない人"], index)


class OutputTest(unittest.TestCase):
    def session(self, session_id: str, symbols: str = "〇長〇") -> pv.Session:
        return pv.Session(session_id, f"{session_id}の会期", f"{session_id}.pdf", "2026-11-29",
                          [("自民", ["a", "b", "c"])], {"自民": "品川区議会自民党"}, [("第1号議案", 1, symbols)], [])

    def test_partial_run_keeps_sessions_it_did_not_rebuild(self) -> None:
        existing = pv.render([self.session("r01-1r"), self.session("r08-3t")])
        # r08-3t だけを作り直す（--only r08-3t など）。r01-1r は前回のまま残る
        merged = pv.merge_output(existing, [self.session("r08-3t", "×長〇")])
        self.assertEqual(sorted(pv.parse_output(merged)), ["r01-1r", "r08-3t"])
        self.assertIn('"common":"×長〇"', pv.parse_output(merged)["r08-3t"])
        self.assertEqual(pv.parse_output(merged)["r01-1r"], pv.parse_output(existing)["r01-1r"])

    def test_partial_run_keeps_existing_heisei_votes(self) -> None:
        previous = pv.render([self.session("h30-2t"), self.session("r08-3t")])
        updated = pv.merge_output(previous, [self.session("r08-3t", "×長〇")])
        self.assertEqual(set(pv.parse_output(updated)), {"h30-2t", "r08-3t"})

    def test_nothing_rebuilt_means_nothing_written(self) -> None:
        # キャッシュの無い環境で全会期が落ちても、既存の表決を空のファイルで上書きしない
        with self.assertRaises(pv.VoteTableError):
            pv.merge_output(pv.render([self.session("r01-1r")]), [])

    def test_common_marks_are_chosen_the_same_way_every_run(self) -> None:
        # 出現回数が同じ記号列が2つあるときは、表で先に出るほうを共通の記号列にする
        session = pv.Session("r01-1r", "会期", "a.pdf", "2026-11-29", [("自民", ["a", "b", "c"])], {"自民": "自民党"},
                             [("第1号議案", 1, "×長〇"), ("第2号議案", 1, "〇長〇")], [])
        self.assertIn('"common":"×長〇"', pv.session_line(session))

    def test_stage_is_written_after_the_marks(self) -> None:
        # 段階のある行は [番号, 頁, 記号列（共通と同じなら null）, 段階]
        session = pv.Session("r02-3r", "会期", "a.pdf", "2026-11-29", [("自民", ["a", "b", "c"])], {"自民": "自民党"},
                             [("第99号議案", 1, "×長〇", "修正案"), ("第99号議案", 1, "〇長〇", "原案"),
                              ("第100号議案", 1, "〇長〇")], [])
        line = pv.session_line(session)
        self.assertIn('["第99号議案",1,"×長〇","修正案"]', line)
        self.assertIn('["第99号議案",1,null,"原案"]', line)
        self.assertIn('["第100号議案",1]', line)

    def test_first_run_without_existing_file(self) -> None:
        self.assertEqual(sorted(pv.parse_output(pv.merge_output("", [self.session("r01-1r")]))), ["r01-1r"])


class LinkTest(unittest.TestCase):
    def test_schedule_urls_follow_the_era_and_meeting_type(self) -> None:
        for meeting_id, slug in [
            ("h30-2t", "h30_02"),
            ("h30-2r", "h30_02r"),
            ("r01-1t", "h31_01"),
            ("r06-4t", "r06_04t"),
            ("r05-1r", "r05_01r"),
        ]:
            with self.subTest(meeting_id=meeting_id):
                self.assertEqual(pv.schedule_url(meeting_id), f"{pv.SITE}/katsudou/honkaigi-schedule/{slug}")

    def test_finds_the_single_vote_pdf(self) -> None:
        html = '<a href="/pdf/a.pdf">日程</a><a href="/pdf/r03_01t_04.pdf">議決議案と各議員の<b>賛否</b>の状況</a>'
        self.assertEqual(pv.find_pdf_url(html), "/pdf/r03_01t_04.pdf")

    def test_two_vote_pdfs_are_not_guessed(self) -> None:
        html = '<a href="/a.pdf">賛否1</a><a href="/b.pdf">賛否2</a>'
        with self.assertRaises(pv.VoteTableError):
            pv.find_pdf_url(html)


class HeiseiSessionTest(unittest.TestCase):
    def test_ledger_reads_the_heisei_supplement(self) -> None:
        meetings, bills = pv.load_ledger()
        self.assertIn("h30-2t", {meeting["id"] for meeting in meetings})
        self.assertEqual(len(bills["h30-2t"]), 30)

if __name__ == "__main__":
    unittest.main()
