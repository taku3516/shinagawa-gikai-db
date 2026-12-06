"""現職議員の政治資金の紐付け表（根拠・理由つき）の検査。"""

from __future__ import annotations

import unittest

from scripts import build_member_fund_reports as fund

ORGS = [
    {"id": "other-001", "name": "せらく真央後援会", "reports": [
        {"year": "2024年分", "url": "https://example.test/24"}, {"year": "2025年分", "url": "https://example.test/25"}]},
    {"id": "other-002", "name": "別の会", "reports": []},
]


class LatestReportTest(unittest.TestCase):
    def test_latest_year_is_chosen_whatever_the_order(self) -> None:
        self.assertEqual(fund.latest_report(ORGS[0]), {"year": "2025年分", "url": "https://example.test/25"})

    def test_no_report_gives_none(self) -> None:
        self.assertIsNone(fund.latest_report(ORGS[1]))


class ParseOrgLineTest(unittest.TestCase):
    def test_bare_keys_become_json(self) -> None:
        line = '    { id: "other-014", name: "おぎの後援会", reports: [{ year: "2025年分", url: "https://example.test/a" }] },'
        self.assertEqual(fund.parse_org_line(line), {
            "id": "other-014", "name": "おぎの後援会", "reports": [{"year": "2025年分", "url": "https://example.test/a"}]})

    def test_all_organizations_are_read(self) -> None:
        orgs = fund.load_organizations()
        self.assertGreaterEqual(len(orgs), 100)
        self.assertEqual(len({org["id"] for org in orgs}), len(orgs))


class ParseTableTest(unittest.TestCase):
    def test_rows_and_comments(self) -> None:
        text = "# 見出し\nseraku\tlink\tother-001\t団体名に議員名\nando\tnone\t\t該当なし\n\n"
        self.assertEqual(fund.parse_table(text), [
            {"memberId": "seraku", "status": "link", "orgIds": ["other-001"], "note": "団体名に議員名"},
            {"memberId": "ando", "status": "none", "orgIds": [], "note": "該当なし"},
        ])

    def test_unknown_status_is_an_error(self) -> None:
        with self.assertRaises(ValueError):
            fund.parse_table("a\tmaybe\t\t理由\n")

    def test_link_needs_an_org(self) -> None:
        with self.assertRaises(ValueError):
            fund.parse_table("a\tlink\t\t理由\n")


class BuildTest(unittest.TestCase):
    members = [{"id": "seraku", "fundReports": []}, {"id": "ando", "fundReports": []},
               {"id": "nishimura", "fundReports": []}, {"id": "done", "fundReports": [{"label": "x", "url": "u"}]}]

    def rows(self, *rows: dict) -> list[dict]:
        return list(rows)

    def test_link_produces_a_report_with_org_name_and_year(self) -> None:
        result = fund.build(self.members, ORGS, [{"memberId": "seraku", "status": "link", "orgIds": ["other-001"], "note": "n"}])
        self.assertEqual(result["reports"], {"seraku": [{"label": "せらく真央後援会（2025年分）", "url": "https://example.test/25"}]})
        self.assertEqual(result["unfilled"], {})

    def test_review_and_none_are_reported_with_a_reason(self) -> None:
        result = fund.build(self.members, ORGS, [
            {"memberId": "nishimura", "status": "review", "orgIds": [], "note": "n"},
            {"memberId": "ando", "status": "none", "orgIds": [], "note": "n"}])
        self.assertEqual(result["reports"], {})
        self.assertEqual(set(result["unfilled"]), {"nishimura", "ando"})
        self.assertNotEqual(result["unfilled"]["nishimura"], result["unfilled"]["ando"])

    def test_unknown_org_is_an_error(self) -> None:
        with self.assertRaises(ValueError):
            fund.build(self.members, ORGS, [{"memberId": "seraku", "status": "link", "orgIds": ["nope"], "note": "n"}])

    def test_org_without_any_report_is_an_error(self) -> None:
        with self.assertRaises(ValueError):
            fund.build(self.members, ORGS, [{"memberId": "seraku", "status": "link", "orgIds": ["other-002"], "note": "n"}])

    def test_member_who_already_has_reports_is_an_error(self) -> None:
        with self.assertRaises(ValueError):
            fund.build(self.members, ORGS, [{"memberId": "done", "status": "none", "orgIds": [], "note": "n"}])

    def test_unknown_member_is_an_error(self) -> None:
        with self.assertRaises(ValueError):
            fund.build(self.members, ORGS, [{"memberId": "ghost", "status": "none", "orgIds": [], "note": "n"}])


class RealDataTest(unittest.TestCase):
    def test_every_member_without_reports_has_a_link_or_a_reason(self) -> None:
        # 受け入れ条件：紐付け可能な議員は全員表示され、残りは議員ごとに理由がある
        members = fund.load_members()
        result = fund.build_all()
        empty = {member["id"] for member in members if not member.get("fundReports")}
        self.assertEqual(set(result["reports"]) | set(result["unfilled"]), empty)
        self.assertFalse(set(result["reports"]) & set(result["unfilled"]))


if __name__ == "__main__":
    unittest.main()
