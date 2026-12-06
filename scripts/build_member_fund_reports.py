#!/usr/bin/env python3
"""現職区議の政治資金の資料（data/member-fund-reports.js）を、対応表から作る。

`data/members.js` の `fundReports` が空の議員について、`scripts/member-fund-orgs.tsv`
（議員ID・状態・団体ID・根拠）に書いた対応だけを出す。団体は `data/seijishikin.js` の
政治団体名簿にあるものに限り、収支報告書は団体の最新年分の公表資料へのリンクにする。

- link   … 同一人物と確認できたもの。資料リンクを出す
- review … 候補はあるが確認できていないもの。リンクは出さず、理由を示す
- none   … 名簿に該当する団体がないもの。リンクは出さず、理由を示す

どの議員にも、リンクか理由のどちらかが必ずある（検査で確かめる）。

使い方:
    python3 scripts/build_member_fund_reports.py          # data/member-fund-reports.js を書く
    python3 scripts/build_member_fund_reports.py --check  # 書かずに、今のファイルと一致するか確かめる
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Optional

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scripts.resolve_speaker import _load_js  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
TABLE_PATH = ROOT / "scripts" / "member-fund-orgs.tsv"
OUT_PATH = DATA / "member-fund-reports.js"

STATUSES = ("link", "review", "none")
# 画面に出す理由。議員ごとの細かい根拠は対応表に残し、画面には一般的な言い方だけを出す
REASONS = {
    "review": "区内の政治団体名簿に候補はありますが、同一人物と確認できていないため掲載していません。",
    "none": "区内の政治団体名簿（東京都選挙管理委員会の公表分から収録）に、氏名が一致する団体がありません。"
            "議員本人の資金管理団体は、東京都選挙管理委員会の収支報告書で確認してください。",
}


def year_of(report: dict) -> int:
    """「2025年分」の年。読めなければ0。"""
    match = re.match(r"(\d{4})", str(report.get("year", "")))
    return int(match.group(1)) if match else 0


def latest_report(org: dict) -> Optional[dict]:
    """団体の最新年分の収支報告書。無ければ None。"""
    reports = [report for report in org.get("reports") or [] if report.get("url")]
    return max(reports, key=year_of) if reports else None


def parse_table(text: str) -> list[dict]:
    """対応表（タブ区切り）を行にする。空行と # で始まる行は読み飛ばす。"""
    rows: list[dict] = []
    for number, line in enumerate(text.splitlines(), start=1):
        if not line.strip() or line.startswith("#"):
            continue
        cells = line.split("\t")
        if len(cells) < 4:
            raise ValueError(f"{number}行目：列が足りません（議員ID・状態・団体ID・根拠の4列）")
        member_id, status, orgs, note = (cell.strip() for cell in cells[:4])
        if status not in STATUSES:
            raise ValueError(f"{number}行目：状態は {'/'.join(STATUSES)} のどれかにしてください: {status}")
        org_ids = [item for item in re.split(r"[,、]", orgs) if item and item != "-"]
        if status == "link" and not org_ids:
            raise ValueError(f"{number}行目：link には団体IDが要ります")
        rows.append({"memberId": member_id, "status": status, "orgIds": org_ids, "note": note})
    return rows


def build(members: list[dict], orgs: list[dict], rows: list[dict]) -> dict:
    """対応表から、議員ごとの資料リンク（reports）と、載せない理由（unfilled）を作る。"""
    member_by_id = {member["id"]: member for member in members}
    org_by_id = {org["id"]: org for org in orgs}
    reports: dict[str, list[dict]] = {}
    unfilled: dict[str, str] = {}
    for row in rows:
        member_id = row["memberId"]
        member = member_by_id.get(member_id)
        if member is None:
            raise ValueError(f"名簿にない議員ID: {member_id}")
        if member.get("fundReports"):
            raise ValueError(f"{member_id} は data/members.js に政治資金の資料が既にあります（対応表から外してください）")
        if member_id in reports or member_id in unfilled:
            raise ValueError(f"{member_id} が対応表に2回あります")
        if row["status"] != "link":
            unfilled[member_id] = REASONS[row["status"]]
            continue
        links = []
        for org_id in row["orgIds"]:
            org = org_by_id.get(org_id)
            if org is None:
                raise ValueError(f"{member_id}：団体名簿にない団体ID {org_id}")
            report = latest_report(org)
            if report is None:
                raise ValueError(f"{member_id}：{org_id} に公表済みの収支報告書のリンクがありません")
            links.append({"label": f"{org['name']}（{report['year']}）", "url": report["url"]})
        reports[member_id] = links
    return {"reports": reports, "unfilled": unfilled}


def load_members() -> list[dict]:
    return _load_js(DATA / "members.js", "membersData")["members"]


def build_all() -> dict:
    orgs = load_organizations()
    rows = parse_table(TABLE_PATH.read_text(encoding="utf-8"))
    return build(load_members(), orgs, rows)


BARE_KEY_RE = re.compile(r'([{,]\s*)([A-Za-z_]\w*)\s*:')


def parse_org_line(line: str) -> dict:
    """政治団体名簿の1行（`{ id: "other-001", name: "…", reports: [{ year: "…" }] },`）を読む。
    名簿はキーを引用符で囲まない JS の書き方で、1団体が1行に収まっている。"""
    return json.loads(BARE_KEY_RE.sub(lambda match: f'{match.group(1)}"{match.group(2)}":', line.strip().rstrip(",")))


def load_organizations() -> list[dict]:
    """data/seijishikin.js の政治団体名簿（node 無しで読む）。"""
    text = (DATA / "seijishikin.js").read_text(encoding="utf-8")
    orgs = [parse_org_line(line) for line in text.splitlines() if line.startswith('    { id: "')]
    if not orgs:
        raise SystemExit("data/seijishikin.js から政治団体名簿を読み取れませんでした")
    return orgs


def render(result: dict) -> str:
    body = json.dumps({"reports": dict(sorted(result["reports"].items())),
                       "unfilled": dict(sorted(result["unfilled"].items()))},
                      ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（現職区議の政治資金の資料。名簿に無い分の補い）\n"
        "// scripts/build_member_fund_reports.py が scripts/member-fund-orgs.tsv と政治団体名簿（data/seijishikin.js）から生成。手で編集しない。\n"
        "// reports は同一人物と確認できた団体の最新年分の収支報告書、unfilled は載せない議員の理由。\n"
        f"window.SHINAGAWA_MEMBER_FUND_REPORTS = {body};\n"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="書き込まず、今のファイルと一致するか確かめる")
    args = parser.parse_args()

    result = build_all()
    print(f"リンクを出す {len(result['reports'])}人 ／ 理由を示す {len(result['unfilled'])}人")
    content = render(result)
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
