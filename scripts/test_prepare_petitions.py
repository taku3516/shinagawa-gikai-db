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


class ShiftedColumnsTest(unittest.TestCase):
    """公式ページから取り込んだ際に列がずれた請願・陳情の行は、公式の表のとおりに直してある。"""

    def test_列がずれた行が年データに残っていない(self) -> None:
        shifted = []
        for meta in petitions.load_site()["years"]:
            for raw in petitions.load_year(meta).get("petitions") or []:
                if petitions.parse_number(raw.get("number") or "", meta["id"]) is None \
                        and petitions.BARE_NUMBER_RE.match(petitions.compact(raw.get("result") or "")):
                    shifted.append((meta["id"], raw.get("meetingId"), raw.get("title", "")[:20]))
        self.assertEqual(shifted, [])

    def _items(self) -> dict:
        metas = {year["id"]: year for year in petitions.load_site()["years"]}
        records = []
        for year_id in ("h30", "r01"):
            parsed, _ = petitions.normalize_records(metas[year_id], petitions.load_year(metas[year_id]))
            records.extend(parsed)
        return {item["id"]: item for item in petitions.build_items(records, [], [])}

    def test_令和元年第2回定例会の結果が公式の表と一致する(self) -> None:
        items = self._items()

        def first(item_id: str) -> str:
            return next(row for row in items[item_id]["history"] if row["meetingId"] == "r01-2t")["result"]

        self.assertEqual(first("p-r01-c17"), "継続審査")  # 羽田増便の説明会（建設委員会）
        self.assertEqual(first("p-r01-c22"), "継続審査")
        self.assertEqual(first("p-r01-s12"), "不採択")    # 沖縄県民投票の意見書（総務委員会）

    def test_平成30年の結果が公式の表と一致する(self) -> None:
        items = self._items()
        row = next(row for row in items["p-h30-s6"]["history"] if row["meetingId"] == "h30-1t")
        self.assertEqual(row["result"], "不採択")  # 核兵器禁止条約の請願（総務委員会）

    def test_台帳に議決結果が未収録の注記が残っていない(self) -> None:
        text = (petitions.DATA / "petitions.js").read_text(encoding="utf-8")
        self.assertNotIn("議決結果は未収録", text)
