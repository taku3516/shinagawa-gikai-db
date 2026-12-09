"""年データを定例会の資料から作り直しても、臨時会が残ることを確かめる。"""
from __future__ import annotations

import copy
import unittest
from pathlib import Path

from keep_rinjikai import keep_rinjikai

SCRIPTS = Path(__file__).resolve().parent


def meeting(mid: str, kind: str = "定例会", **extra: object) -> dict:
    return {"id": mid, "type": kind, **extra}


CURRENT = {
    "yearSummary": {"text": "臨時会1回は、正式会議録から議案を掲載しています。"},
    "meetings": [meeting("h21-1r", "臨時会", billsSection={"lead": "正式会議録から"}), meeting("h21-1t"),
                 meeting("h21-2t")],
    "bills": [{"meetingId": "h21-1r", "title": "臨時"}, {"meetingId": "h21-1t", "title": "古い"}],
}
REBUILT = {
    "yearSummary": {"text": "定例会について掲載しています。"},
    "meetings": [meeting("h21-1t"), meeting("h21-2t")],
    "bills": [{"meetingId": "h21-1t", "title": "新しい"}, {"meetingId": "h21-2t", "title": "次"}],
}


class KeepRinjikaiTest(unittest.TestCase):
    def test_臨時会の会議と議案と説明文が元の位置に残る(self) -> None:
        result = keep_rinjikai(CURRENT, copy.deepcopy(REBUILT))
        self.assertEqual([m["id"] for m in result["meetings"]], ["h21-1r", "h21-1t", "h21-2t"])
        self.assertEqual([b["title"] for b in result["bills"]], ["臨時", "新しい", "次"])
        self.assertEqual(result["yearSummary"], CURRENT["yearSummary"])

    def test_作り直しで壊れた臨時会の見出しは元に戻す(self) -> None:
        data = copy.deepcopy(CURRENT)
        data["meetings"][0].pop("billsSection")
        data["bills"] = copy.deepcopy(REBUILT["bills"])
        result = keep_rinjikai(CURRENT, data)
        self.assertEqual(result["meetings"][0], CURRENT["meetings"][0])
        self.assertEqual(len(result["meetings"]), 3)

    def test_年の最後の臨時会は末尾に残る(self) -> None:
        current = {"meetings": [meeting("h22-1t"), meeting("h22-1r", "臨時会")], "bills": []}
        result = keep_rinjikai(current, {"meetings": [meeting("h22-1t")], "bills": []})
        self.assertEqual([m["id"] for m in result["meetings"]], ["h22-1t", "h22-1r"])

    def test_臨時会が無い年は何も変えない(self) -> None:
        result = keep_rinjikai(REBUILT, copy.deepcopy(CURRENT))
        self.assertEqual(result, CURRENT)

    def test_年データを書き換えるスクリプトは臨時会を残す(self) -> None:
        for name in ("add_heisei_bills.py", "build_heisei_year.py"):
            self.assertIn("keep_rinjikai(", (SCRIPTS / name).read_text(encoding="utf-8"), name)


if __name__ == "__main__":
    unittest.main()
