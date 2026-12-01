#!/usr/bin/env python3
"""正式本会議録から、議案の審議経過を照合するための発言候補を出す。"""

from __future__ import annotations

import argparse
from collections.abc import Iterator
import json
from pathlib import Path
import re
import sys
import unicodedata

MINUTES = re.compile(r"window\.SHINAGAWA_DB\.registerMinutes\((\{.*\})\);\s*$", re.DOTALL)
AGENDA = re.compile(r"^(?P<agenda>(?:追加)?日程(?:\([0-9]+\))?第[0-9]+)\s*\n"
                    r"(?P<number>(?:議員提出)?第[0-9]+号\s*議案)\s*(?P<title>[^\n]+)", re.MULTILINE)
REFERRAL = re.compile(r"付託いたします|付託することに決定")
DECISION = re.compile(r"可決いたしました|否決されました|否決いたしました|"
                      r"(?:同意|認定|承認)することに決定|推薦のとおり賛成することに決定")


def read_minutes(path: Path) -> dict:
    match = MINUTES.search(path.read_text(encoding="utf-8"))
    if not match:
        raise ValueError("本会議録の登録データが見つかりません")
    minutes = json.loads(match[1])
    if minutes.get("sourceType") != "formal":
        raise ValueError("正式会議録を指定してください")
    return minutes


def candidates(minutes: dict) -> Iterator[dict]:
    for voice in minutes["voices"]:
        speaker = voice["speaker"]
        if not (speaker.startswith(("議長", "副議長", "仮議長")) or speaker.endswith("議長")):
            continue
        original = voice["text"]
        normalized = unicodedata.normalize("NFKC", original)
        evidence = dict(date=minutes["dateIso"], url=minutes["sourceUrl"], voice=voice["i"], text=original)
        for match in AGENDA.finditer(normalized):
            yield dict(evidence, stage="上程", agenda=match["agenda"],
                       number=re.sub(r"\s+", "", match["number"]), title=match["title"])
        # 付託・表決は直前の案件を自動で割り当てず、発言から対象を確認する。
        for stage, pattern in (("委員会付託", REFERRAL), ("表決", DECISION)):
            if pattern.search(normalized):
                yield dict(evidence, stage=stage)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("minutes", type=Path, nargs="+", help="正式会議録の登録用JSファイル")
    args = parser.parse_args()
    failed = False
    for path in args.minutes:
        try:
            for record in candidates(read_minutes(path)):
                print(json.dumps(record, ensure_ascii=False))
        except (OSError, ValueError, KeyError, TypeError) as error:
            print(f"{path}: {error}", file=sys.stderr)
            failed = True
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
