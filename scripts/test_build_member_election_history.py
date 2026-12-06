"""現職議員の選挙・得票の履歴（氏名照合）の検査。"""

from __future__ import annotations

import unittest

from scripts import build_member_election_history as hist


def election(eid: str, kind: str, date: str, title: str, candidates: list[dict]) -> dict:
    return {"id": eid, "type": kind, "electionDate": date, "title": title, "candidates": candidates}


def candidate(name: str, result: str = "当選", votes: str = "6,016票", share: str | None = "4.6%", **extra) -> dict:
    row = {"name": name, "result": result, "votesDisplay": votes, **extra}
    if share:
        row["voteShare"] = share
    return row


class BirthAndAgeTest(unittest.TestCase):
    def test_parse_japanese_era_and_western(self) -> None:
        self.assertEqual(hist.parse_birth("昭和34年9月1日"), (1959, 9, 1))
        self.assertEqual(hist.parse_birth("平成元年5月3日"), (1989, 5, 3))
        self.assertEqual(hist.parse_birth("1954年2月"), (1954, 2, None))
        self.assertEqual(hist.parse_birth("昭和36年3月"), (1961, 3, None))

    def test_unparseable_is_none(self) -> None:
        self.assertIsNone(hist.parse_birth(""))
        self.assertIsNone(hist.parse_birth("不明"))

    def test_age_on_election_day(self) -> None:
        self.assertEqual(hist.age_on((1959, 9, 1), "2022-10-02"), 63)
        # 誕生日の前の投票日は1つ若い
        self.assertEqual(hist.age_on((1959, 9, 1), "2022-08-31"), 62)

    def test_age_without_day_is_a_range_check(self) -> None:
        # 生まれた日が分からなければ、前後1歳までは同じ年齢とみなす
        self.assertTrue(hist.age_consistent((1976, 5, None), 46, "2022-10-02"))
        self.assertFalse(hist.age_consistent((1976, 5, None), 60, "2022-10-02"))


class NameFormsTest(unittest.TestCase):
    def test_roster_name_and_aliases(self) -> None:
        forms = hist.name_forms({"id": "a", "name": "安藤　たい作"}, {"a": {"aliases": ["安藤泰作"]}})
        self.assertEqual(forms, {"安藤たい作", "安藤泰作"})

    def test_role_in_parentheses_is_dropped(self) -> None:
        forms = hist.name_forms({"id": "a", "name": "渡辺　ゆういち（議長）"}, {})
        self.assertEqual(forms, {"渡辺ゆういち"})


class HistoryLineTest(unittest.TestCase):
    def test_line_with_share(self) -> None:
        e = election("e1", "ward-assembly", "2023-04-23", "品川区議会議員選挙", [])
        self.assertEqual(hist.history_line(e, candidate("x")), "2023 品川区議会議員選挙：当選（6,016票・4.6%）")

    def test_line_without_share(self) -> None:
        e = election("e1", "ward-assembly", "2011-04-24", "品川区議会議員選挙", [])
        self.assertEqual(hist.history_line(e, candidate("x", votes="2,673票", share=None)),
                         "2011 品川区議会議員選挙：当選（2,673票）")


class BuildHistoryTest(unittest.TestCase):
    def setUp(self) -> None:
        self.member = {"id": "m1", "name": "山本　やすゆき", "birth": "昭和51年5月15日"}
        self.elections = [
            election("w23", "ward-assembly", "2023-04-23", "品川区議会議員選挙", [candidate("山本 やすゆき")]),
            election("w19", "ward-assembly", "2019-04-21", "品川区議会議員選挙",
                     [candidate("山本 やすゆき", "落選", "1,000票", "0.8%")]),
            election("by", "ward-assembly-by", "2022-10-02", "品川区議会議員補欠選挙", [candidate("山本 やすゆき", "落選")]),
            election("mayor", "ward-mayor", "2022-10-02", "品川区長選挙", [candidate("山本やすゆき", "落選", age=46)]),
            election("other", "ward-assembly", "2015-04-26", "品川区議会議員選挙", [candidate("別の人")]),
        ]

    def test_ward_elections_by_name_newest_first(self) -> None:
        lines, notes = hist.build_history(self.member, self.elections[:3] + self.elections[4:], {})
        self.assertEqual([line[:4] for line in lines], ["2023", "2022", "2019"])
        self.assertEqual(notes, [])

    def test_mayor_election_needs_age_to_match(self) -> None:
        lines, _ = hist.build_history(self.member, self.elections, {})
        self.assertIn("2022 品川区長選挙：落選（6,016票・4.6%）", lines)

    def test_mayor_candidate_with_a_different_age_is_not_the_member(self) -> None:
        elections = [election("mayor", "ward-mayor", "2022-10-02", "品川区長選挙", [candidate("山本やすゆき", "落選", age=70)])]
        lines, notes = hist.build_history(self.member, elections, {})
        self.assertEqual(lines, [])
        self.assertEqual(len(notes), 1)

    def test_mayor_candidate_is_skipped_when_birth_is_unknown(self) -> None:
        member = {**self.member, "birth": ""}
        elections = [election("mayor", "ward-mayor", "2022-10-02", "品川区長選挙", [candidate("山本やすゆき", "落選", age=46)])]
        lines, notes = hist.build_history(member, elections, {})
        self.assertEqual(lines, [])
        self.assertEqual(len(notes), 1)

    def test_other_election_types_are_never_added(self) -> None:
        # 都議選・衆院選は年齢の裏付けが取れないので、氏名が一致しても載せない
        elections = [election("t", "tokyo-assembly", "2009-07-12", "東京都議会議員選挙", [candidate("山本やすゆき")])]
        self.assertEqual(hist.build_history(self.member, elections, {}), ([], []))

    def test_same_name_twice_in_one_election_is_not_decided(self) -> None:
        elections = [election("w23", "ward-assembly", "2023-04-23", "品川区議会議員選挙",
                              [candidate("山本 やすゆき"), candidate("山本やすゆき", "落選")])]
        lines, notes = hist.build_history(self.member, elections, {})
        self.assertEqual(lines, [])
        self.assertEqual(len(notes), 1)


class RealDataTest(unittest.TestCase):
    def test_every_current_member_has_a_ward_election_line(self) -> None:
        result = hist.build_all()
        members = hist.load_members()
        self.assertEqual(set(result["history"]), {member["id"] for member in members})
        for member_id, lines in result["history"].items():
            with self.subTest(member=member_id):
                self.assertTrue(any("区議会議員" in line for line in lines))


if __name__ == "__main__":
    unittest.main()
