#!/usr/bin/env python3
"""台帳（data/<年ID>-complete.js）のうち、指定した会期の議案だけを公式の議案一覧から作り直す。

prepare_history.py の議案一覧の読み取りを直したとき（行の開きタグ <tr> の抜け、
「議　　案」の空白）に、抜けていた議案を台帳に足すための道具。台帳全体を作り直す
build_history_supplements.py は質問・答弁の要約キューが要るため、議案の部分だけを扱う。

  ・ほかの会期の議案、請願・陳情、質問の部分には触れない
  ・その会期の既存の議案番号が1つでも公式の一覧から消えるときは、書かずに止める
  ・既存の議案で認める変更は、以前の読み取りで抜けた題名を件名に補うことだけ。
    提出者・要旨・議決結果・リンクが変わるときは止める
  ・加わった議案、件名を補った議案、解けた重複をすべて報告する

実行例:
  python3 scripts/refresh_complete_bills.py --meetings r01-2t r04-3t          # 報告だけ
  python3 scripts/refresh_complete_bills.py --meetings r01-2t r04-3t --write  # 書く

公式ページは prepare_history.py と同じ取得・キャッシュ（scripts/cache/history）を使う。
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Optional

ROOT = Path(__file__).resolve().parents[1]
BILLS_START = "  year.bills = "
BILLS_END = ";\n  year.petitions = "
OFFICIAL_LIST_LABEL = "公式の議案一覧を見る"
# 件名に残ってはいけないファイル情報（例: 「(.doc.41KB)」）
FILE_INFO = re.compile(r"\.(?:pdf|docx?|xlsx?)\b", re.I)


class RefreshError(Exception):
    """入れ替えると既存の議案が失われるなど、書いてはいけないとき。"""


@dataclass
class Report:
    added: list[str] = field(default_factory=list)
    changed: list[str] = field(default_factory=list)
    duplicates_removed: list[str] = field(default_factory=list)


def number_key(number: str) -> str:
    """議案番号の突き合わせ用の形（空白を落とす）。"""
    return re.sub(r"\s+", "", number)


def dump(bills: list[dict]) -> str:
    """build_history_supplements.py と同じ書式（2字下げのJSON）。"""
    return json.dumps(bills, ensure_ascii=False, indent=2)


def locate_bills(source: str) -> tuple[int, int, list[dict]]:
    """台帳の本文から議案の配列の位置（開始・終了）と中身を取り出す。"""
    start = source.find(BILLS_START)
    end = source.find(BILLS_END, start)
    if start < 0 or end < 0:
        raise RefreshError("台帳に year.bills の配列が見つかりません")
    start += len(BILLS_START)
    try:
        bills = json.loads(source[start:end])
    except json.JSONDecodeError as error:
        raise RefreshError(f"台帳の議案の配列を読めません: {error}") from error
    if dump(bills) != source[start:end]:
        raise RefreshError("台帳の議案の配列の書式が想定と違うため、書き直すと差分が広がります")
    return start, end, bills


def merge_meeting_bills(current: list[dict], meeting_id: str, official: list[dict]) -> tuple[list[dict], Report]:
    """会期の議案を公式の一覧の順で入れ替える。既存の番号が消えるときは止める。"""
    old = [bill for bill in current if bill.get("meetingId") == meeting_id]
    if not old:
        raise RefreshError(f"{meeting_id}: 台帳にこの会期の議案がありません")
    if not official:
        raise RefreshError(f"{meeting_id}: 公式の一覧から議案を読めませんでした")
    new_keys = [number_key(bill["number"]) for bill in official]
    if len(set(new_keys)) != len(new_keys):
        raise RefreshError(f"{meeting_id}: 公式の一覧の読み取りで同じ番号が2回出ました")
    old_by_key: dict[str, list[dict]] = {}
    for bill in old:
        old_by_key.setdefault(number_key(bill["number"]), []).append(bill)
    lost = [items[0]["number"] for key, items in old_by_key.items() if key not in new_keys]
    if lost:
        raise RefreshError(f"{meeting_id}: 公式の一覧に無い議案があります（書きません）: {lost}")

    report = Report()
    for bill in official:
        previous = old_by_key.get(number_key(bill["number"]))
        if previous is None:
            report.added.append(bill["number"])
            continue
        if len(previous) > 1:
            report.duplicates_removed.append(bill["number"])
        for item in previous:
            if item == bill:
                continue
            # 認める変更は、以前の読み取りで抜けた題名を件名の後ろに補うことだけ
            fields = {key for key in set(item) | set(bill) if item.get(key) != bill.get(key)}
            if fields != {"title"} or not bill["title"].startswith(item["title"]):
                raise RefreshError(f"{meeting_id} {bill['number']}: 件名に題名を補う以外の変更があります"
                                   f"（{sorted(fields)}）。読み取りの誤りを疑い、書きません")
            if FILE_INFO.search(bill["title"]):
                # 件名欄に資料が2つ以上並ぶと、ファイル情報や添付の名前まで件名に混ざる
                raise RefreshError(f"{meeting_id} {bill['number']}: 補った件名にファイル情報が残っています"
                                   f"（{bill['title']}）。書きません")
            if bill["number"] not in report.changed:
                report.changed.append(bill["number"])

    first = next(index for index, bill in enumerate(current) if bill.get("meetingId") == meeting_id)
    rest = [bill for bill in current if bill.get("meetingId") != meeting_id]
    merged = rest[:first] + official + rest[first:]
    return merged, report


def official_bills(meeting_id: str, current: list[dict]) -> list[dict]:
    """台帳に記録された公式の議案一覧のページを読み、直した読み取りで議案を取り出す。"""
    sys.path.insert(0, str(ROOT / "scripts"))
    import prepare_history  # beautifulsoup4 を使う（requirements-history.txt）

    urls = {link["url"] for bill in current if bill.get("meetingId") == meeting_id
            for link in bill.get("links", []) if link.get("label") == OFFICIAL_LIST_LABEL}
    if len(urls) != 1:
        raise RefreshError(f"{meeting_id}: 公式の議案一覧のURLが1つに決まりません: {sorted(urls)}")
    url = urls.pop()
    return prepare_history.parse_proposals_and_petitions(prepare_history.fetch(url), url, meeting_id)[0]


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n", 1)[0])
    parser.add_argument("--meetings", nargs="+", required=True, help="会期ID（例: r04-3t）")
    parser.add_argument("--write", action="store_true", help="報告に問題が無ければ台帳に書く")
    args = parser.parse_args(argv)

    by_year: dict[str, list[str]] = {}
    for meeting_id in args.meetings:
        if not re.fullmatch(r"(?:h\d\d|r\d\d)-\d[tr]", meeting_id):
            print(f"会期IDの形が違います: {meeting_id}")
            return 1
        by_year.setdefault(meeting_id.split("-")[0], []).append(meeting_id)

    for year, meetings in by_year.items():
        path = ROOT / f"data/{year}-complete.js"
        source = path.read_text(encoding="utf-8")
        try:
            start, end, bills = locate_bills(source)
            for meeting_id in meetings:
                bills, report = merge_meeting_bills(bills, meeting_id, official_bills(meeting_id, bills))
                print(f"{meeting_id}: 追加 {len(report.added)} {report.added}")
                if report.changed:
                    print(f"  中身が変わった議案 {report.changed}")
                if report.duplicates_removed:
                    print(f"  重複を1件にした議案 {report.duplicates_removed}")
        except RefreshError as error:
            print(error)
            return 1
        if args.write:
            path.write_text(source[:start] + dump(bills) + source[end:], encoding="utf-8")
            print(f"{path.relative_to(ROOT)} を書きました")
    return 0


if __name__ == "__main__":
    sys.exit(main())
