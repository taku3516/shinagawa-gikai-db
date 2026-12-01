from pathlib import Path
import unittest

from bill_timeline_candidates import candidates, read_minutes


class BillTimelineCandidatesTest(unittest.TestCase):
    def test_grouped_agenda_and_chair_decisions(self) -> None:
        path = Path(__file__).resolve().parents[1] / "data/minutes/h26/h26-20141128-honkaigi.js"
        found = list(candidates(read_minutes(path)))
        self.assertEqual(
            [(row["number"], row["voice"]) for row in found if row["stage"] == "上程"],
            [("第79号議案", 5), ("第80号議案", 5), ("第81号議案", 5)],
        )
        self.assertEqual([row["voice"] for row in found if row["stage"] == "委員会付託"], [9])
        # 委員長の報告中に出る「可決」は本会議の議決候補に含めない。
        self.assertEqual([row["voice"] for row in found if row["stage"] == "表決"], [14, 18])

    def test_amendment_and_remaining_original_have_separate_evidence(self) -> None:
        path = Path(__file__).resolve().parents[1] / "data/minutes/h27/h27-20151209-honkaigi.js"
        found = list(candidates(read_minutes(path)))
        self.assertTrue(any(row.get("number") == "議員提出第12号議案" for row in found))
        decisions = {row["voice"] for row in found if row["stage"] == "表決"}
        self.assertTrue({54, 55}.issubset(decisions))

    def test_chair_label_in_recent_minutes(self) -> None:
        path = Path(__file__).resolve().parents[1] / "data/minutes/r08/r08-20260709-honkaigi.js"
        found = list(candidates(read_minutes(path)))
        self.assertTrue(any(row["stage"] == "上程" for row in found))
        self.assertTrue(any(row["stage"] == "表決" for row in found))
