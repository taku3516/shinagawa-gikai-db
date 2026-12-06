#!/usr/bin/env python3
"""現職区議の「選挙・得票」の履歴（data/member-election-history.js）を選挙アーカイブから作る。

選挙アーカイブ（data/elections.js）の候補者は議員IDを持たず、氏名だけで持っている。
そこで氏名（名簿の表記と people.js の別表記）で照合する。元職の履歴（former-members.js）と同じ書式にする。

載せるもの
- 区議選・区議補選：氏名が一致したもの。同じ選挙に同じ氏名の候補が2人いれば決められないので載せない
- 区長選・区長再選挙：氏名が一致し、かつ候補者の年齢が名簿の生年と合うもの（前後1歳まで許容）。
  生年が分からない議員は年齢で裏付けられないので載せない

載せないもの
- 都議選・衆院選など：年齢の裏付けが取れず、同姓同名の別人の可能性がある

使い方:
    python3 scripts/build_member_election_history.py          # data/member-election-history.js を書く
    python3 scripts/build_member_election_history.py --check  # 書かずに、今のファイルと一致するか確かめる
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Optional

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scripts.resolve_speaker import _load_js  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OUT_PATH = DATA / "member-election-history.js"

WARD_TYPES = ("ward-assembly", "ward-assembly-by")
MAYOR_TYPE = "ward-mayor"
ERA_BASE = {"大正": 1911, "昭和": 1925, "平成": 1988, "令和": 2018}
BIRTH_RE = re.compile(r"^(?:(大正|昭和|平成|令和)(元|\d+)|(\d{4}))年(\d{1,2})月(?:(\d{1,2})日)?$")
ROLE_RE = re.compile(r"[（(].*?[）)]")

Birth = tuple[int, int, Optional[int]]


def normalize_name(value: object) -> str:
    """氏名の突き合わせ用の形。空白と、名簿に付く役職（「（議長）」）を落とす。"""
    return re.sub(r"\s+", "", ROLE_RE.sub("", unicodedata.normalize("NFKC", str(value or "")))).lower()


def parse_birth(text: object) -> Optional[Birth]:
    """名簿の生年月日（昭和34年9月1日／1954年2月）を（年, 月, 日|None）にする。"""
    match = BIRTH_RE.match(unicodedata.normalize("NFKC", str(text or "")).strip())
    if not match:
        return None
    era, era_year, western, month, day = match.groups()
    if western:
        year = int(western)
    else:
        year = ERA_BASE[era] + (1 if era_year == "元" else int(era_year))
    return year, int(month), int(day) if day else None


def age_on(birth: Birth, date_iso: str) -> int:
    """投票日の年齢。日が分からなければ月初で数える。"""
    year, month, day = birth
    ey, em, ed = (int(part) for part in date_iso.split("-"))
    return ey - year - (1 if (em, ed) < (month, day or 1) else 0)


def age_consistent(birth: Birth, age: int, date_iso: str) -> bool:
    """候補者の年齢が生年と合うか。数え方や日の欠けによる前後1歳は許容する。"""
    return abs(age_on(birth, date_iso) - age) <= 1


def name_forms(member: dict, people: dict[str, dict]) -> set[str]:
    """名簿の氏名と、人物台帳の別表記（かな↔漢字・改姓）。"""
    forms = [member.get("name"), *((people.get(member["id"]) or {}).get("aliases") or [])]
    return {normalize_name(form) for form in forms if normalize_name(form)}


def history_line(election: dict, candidate: dict) -> str:
    """元職の履歴と同じ書式：2023 品川区議会議員選挙：当選（6,016票・4.6%）。"""
    detail = candidate["votesDisplay"] + (f"・{candidate['voteShare']}" if candidate.get("voteShare") else "")
    return f"{election['electionDate'][:4]} {election['title']}：{candidate['result']}（{detail}）"


def build_history(member: dict, elections: list[dict], people: dict[str, dict]) -> tuple[list[str], list[str]]:
    """1人分の履歴（新しい順）と、決められなくて載せなかった照合の説明。"""
    forms = name_forms(member, people)
    birth = parse_birth(member.get("birth"))
    rows: list[tuple[str, str]] = []
    notes: list[str] = []
    for election in elections:
        if election["type"] not in (*WARD_TYPES, MAYOR_TYPE):
            continue
        matched = [c for c in election.get("candidates") or [] if normalize_name(c.get("name")) in forms]
        if not matched:
            continue
        label = f"{election['electionDate']} {election['title']}"
        if len(matched) > 1:
            notes.append(f"{label}：同じ氏名の候補が{len(matched)}人いて決められない")
            continue
        candidate = matched[0]
        if election["type"] == MAYOR_TYPE:
            if birth is None or candidate.get("age") is None:
                notes.append(f"{label}：生年または候補者の年齢が無く、同一人物と確認できない")
                continue
            if not age_consistent(birth, int(candidate["age"]), election["electionDate"]):
                notes.append(f"{label}：候補者の年齢が名簿の生年と合わない")
                continue
        rows.append((election["electionDate"], history_line(election, candidate)))
    return [line for _, line in sorted(rows, reverse=True)], notes


def load_members() -> list[dict]:
    return _load_js(DATA / "members.js", "membersData")["members"]


def build_all() -> dict:
    """現職全員の履歴と、載せなかった照合の説明。"""
    elections = _load_js(DATA / "elections.js", "electionsData")["elections"]
    people = {person["id"]: person for person in _load_js(DATA / "people.js", "peopleData")["people"]}
    history: dict[str, list[str]] = {}
    notes: dict[str, list[str]] = {}
    for member in load_members():
        lines, skipped = build_history(member, elections, people)
        if lines:
            history[member["id"]] = lines
        if skipped:
            notes[member["id"]] = skipped
    return {"history": history, "notes": notes}


def render(history: dict[str, list[str]]) -> str:
    body = json.dumps(dict(sorted(history.items())), ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（現職区議の選挙・得票の履歴）\n"
        "// scripts/build_member_election_history.py が選挙アーカイブ（data/elections.js）から氏名照合で生成。手で編集しない。\n"
        "// 区議選・補選は氏名の一致、区長選は氏名に加えて候補者の年齢が名簿の生年と合うものだけ。\n"
        f"window.SHINAGAWA_DB = window.SHINAGAWA_DB || {{ site: null, years: {{}} }};\n"
        f"window.SHINAGAWA_DB.memberElectionHistory = {body};\n"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="書き込まず、今のファイルと一致するか確かめる")
    args = parser.parse_args()

    result = build_all()
    members = load_members()
    print(f"履歴あり {len(result['history'])}/{len(members)}人 "
          f"・{sum(len(lines) for lines in result['history'].values())}件")
    for member_id, skipped in result["notes"].items():
        for note in skipped:
            print(f"載せない {member_id}: {note}")
    content = render(result["history"])
    if args.check:
        if not OUT_PATH.exists() or OUT_PATH.read_text(encoding="utf-8") != content:
            print(f"{OUT_PATH.relative_to(ROOT)} が元データと食い違っています。再生成してください", file=sys.stderr)
            return 1
        print(f"{OUT_PATH.relative_to(ROOT)} は元データと一致しています")
        return 0
    OUT_PATH.write_text(content, encoding="utf-8")
    print(f"{OUT_PATH.relative_to(ROOT)} を書き込みました")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
