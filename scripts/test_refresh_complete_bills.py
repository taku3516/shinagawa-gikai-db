"""refresh_complete_bills.py（台帳の議案だけを公式の議案一覧から作り直す）の検査。"""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import refresh_complete_bills as rb  # noqa: E402


def bill(meeting: str, number: str, title: str = "", result: str = "原案可決") -> dict:
    return {"meetingId": meeting, "number": number, "title": f"{number} {title}".strip(), "result": result}


class MergeTest(unittest.TestCase):
    def test_会期の議案だけを公式の順で入れ替え_ほかの会期はそのまま(self) -> None:
        current = [bill("r04-1t", "第10号 議案", "条例"), bill("r04-3t", "第70号 議案", "条例"),
                   bill("r04-3t", "第71号 議案", "条例"), bill("r04-4t", "第101号 議案", "条例")]
        official = [bill("r04-3t", "第70号 議案", "条例"), bill("r04-3t", "第71号 議案", "条例"),
                    bill("r04-3t", "第72号 議案", "育児休業")]
        merged, report = rb.merge_meeting_bills(current, "r04-3t", official)
        self.assertEqual([b["number"] for b in merged],
                         ["第10号 議案", "第70号 議案", "第71号 議案", "第72号 議案", "第101号 議案"])
        self.assertEqual(report.added, ["第72号 議案"])
        self.assertEqual(report.changed, [])

    def test_題名の抜けた重複は1件にまとまり_変わった議案として報告する(self) -> None:
        # 令和元年第2回の第66号は、題名の無い同じ行が2件入っていた
        current = [bill("r01-2t", "第６６号 議案"), bill("r01-2t", "第６６号 議案")]
        official = [bill("r01-2t", "第６６号 議案", "指定管理者の指定について")]
        merged, report = rb.merge_meeting_bills(current, "r01-2t", official)
        self.assertEqual([b["title"] for b in merged], ["第６６号 議案 指定管理者の指定について"])
        self.assertEqual(report.changed, ["第６６号 議案"])
        self.assertEqual(report.duplicates_removed, ["第６６号 議案"])

    def test_公式の一覧から議案が消えるときは書かずに止める(self) -> None:
        current = [bill("r04-3t", "第70号 議案"), bill("r04-3t", "第71号 議案")]
        with self.assertRaises(rb.RefreshError):
            rb.merge_meeting_bills(current, "r04-3t", [bill("r04-3t", "第70号 議案")])

    def test_件名に題名を補う以外の変更があれば止める(self) -> None:
        # 抜けていた題名を補うのはよいが、議決結果などが変わるのは読み取りの誤りを疑う
        current = [bill("r04-3t", "第70号 議案", "条例")]
        with self.assertRaises(rb.RefreshError):
            rb.merge_meeting_bills(current, "r04-3t", [bill("r04-3t", "第70号 議案", "条例", result="否決")])
        with self.assertRaises(rb.RefreshError):
            rb.merge_meeting_bills(current, "r04-3t", [bill("r04-3t", "第70号 議案", "別の条例")])

    def test_補った件名にファイル情報が残るなら止める(self) -> None:
        # 令和2年第3回臨時会の第99号は件名欄に資料が2つ並び「…条例(.doc.41KB) 区長の意見」と読めてしまう
        current = [bill("r02-3r", "第99号議案")]
        official = [bill("r02-3r", "第99号議案", "区民投票条例(.doc.41KB) 区長の意見")]
        with self.assertRaises(rb.RefreshError):
            rb.merge_meeting_bills(current, "r02-3r", official)

    def test_台帳の書式を崩さずに読み書きできる(self) -> None:
        bills = [bill("r04-3t", "第70号 議案", "条例")]
        source = "/* 見出し */\n(() => {\n  year.bills = " + rb.dump(bills) + ";\n  year.petitions = [];\n})();\n"
        start, end, parsed = rb.locate_bills(source)
        self.assertEqual(parsed, bills)
        self.assertEqual(source[:start] + rb.dump(parsed) + source[end:], source)


if __name__ == "__main__":
    unittest.main()
