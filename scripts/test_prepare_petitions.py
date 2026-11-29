"""平成の会期資料から請願・陳情の審査経過を復元する検査。"""

from __future__ import annotations

import unittest

from scripts import prepare_petitions as petitions


class HistoricalPetitionsTest(unittest.TestCase):
    def test_heisei_14_fourth_session_preserves_accepted_year_and_branches(self) -> None:
        meta = next(year for year in petitions.load_site()["years"] if year["id"] == "h14")
        records, dropped = petitions.normalize_records(meta, petitions.load_year(meta))
        self.assertEqual(dropped, [])
        records = [record for record in records if record["meetingId"] == "h14-4t"]
        self.assertEqual(len(records), 18)

        references = petitions.collect_committee_references("h14")
        items = {item["id"]: item for item in petitions.build_items(records, references, [])}
        self.assertEqual(items["p-h13-s12"]["history"], [
            {"meetingId": "h14-4t", "result": "不採択"},
        ])
        self.assertEqual(items["p-h14-s30"]["latestResult"], "継続審査")
        self.assertEqual(items["p-h14-s30-2"]["latestResult"], "趣旨採択")
        branch = items["p-h14-s30-2"]
        self.assertIn("h14-20021127-16", [row["sessionId"] for row in branch["committees"]])
        self.assertGreaterEqual(branch["exchangeCount"], 52)

    def test_spaced_decision_is_searchable_as_adopted(self) -> None:
        records, dropped = petitions.normalize_records(
            {"id": "h24", "label": "平成24年"},
            {"petitions": [{"meetingId": "h24-1t", "number": "２４年 請願第１号", "result": "採 択"}]},
        )
        self.assertEqual(dropped, [])
        item, = petitions.build_items(records, [], [])
        self.assertEqual(item["latestResult"], "採択")
        self.assertEqual(item["status"], "審議終了")

    def test_fullwidth_dashes_and_cross_year_hearings(self) -> None:
        rows = [
            ("h16", "１６年 請願第２８－２号", "継続審査"),
            ("h17", "16年 請願第28-2号", "採択"),
        ]
        records = []
        for year, number, result in rows:
            parsed, dropped = petitions.normalize_records(
                {"id": year, "label": f"平成{year[1:]}年"},
                {"petitions": [{"meetingId": f"{year}-1t", "number": number, "result": result}]},
            )
            self.assertEqual(dropped, [])
            records.extend(parsed)

        item, = petitions.build_items(records, [], [])
        self.assertEqual(item["id"], "p-h16-s28-2")
        self.assertEqual(item["history"], [
            {"meetingId": "h16-1t", "result": "継続審査"},
            {"meetingId": "h17-1t", "result": "採択"},
        ])

    def test_incomplete_or_impossible_number_remains_unresolved(self) -> None:
        for year, number in [
            ("h15", "15年第1号"), ("h15", "16年 請願第1号"), ("r02", "2年 陳情第1号"),
        ]:
            with self.subTest(year=year, number=number):
                records, dropped = petitions.normalize_records(
                    {"id": year, "label": year},
                    {"petitions": [{"meetingId": f"{year}-1t", "number": number}]},
                )
                self.assertEqual(records, [])
                self.assertEqual(len(dropped), 1)

    def test_numbers_verified_in_committee_minutes_stay_separate(self) -> None:
        metas = {year["id"]: year for year in petitions.load_site()["years"]}
        records = []
        for year_id in ("h15", "h16"):
            meta = metas[year_id]
            parsed, dropped = petitions.normalize_records(meta, petitions.load_year(meta))
            self.assertEqual(dropped, [])
            records.extend(parsed)
        items = {item["id"]: item for item in petitions.build_items(records, [], [])}
        self.assertIn("イラク問題の平和的解決", items["p-h15-s1"]["title"])
        self.assertEqual(items["p-h16-c3"]["title"], "宮下公園に関する陳情")
        self.assertEqual(items["p-h16-c3"]["latestResult"], "不採択")
        self.assertEqual(
            [row for row in items["p-h16-s3"]["history"] if row["meetingId"] == "h16-2t"],
            [{"meetingId": "h16-2t", "result": "継続審査"}],
        )
