#!/usr/bin/env python3
"""議案と、委員会の議題・請願を結ぶ関連データ（data/bill-relations.js）を生成する。

外部サイトへは接続せず、リポジトリ内の公開済みデータだけを読む。

結ぶのは、画面に出せる確実な根拠があるものだけ。
- 委員会の議題名に、その議案の番号が書かれている（議題名は公式会議録の見出し）
  → 関連資料「委員会での審査」として、会議録ページの議題につなぐ
- 同じ議題（同じ会議・同じ議題ID）で請願・陳情も審査された
  → 関連請願。請願台帳（data/petitions.js）の紐付けを使う

次は結ばない。
- 同じ委員会・同じ日に審査されただけの組み合わせ（中身が無関係なことが多い）
- 件名のキーワードが似ているだけの組み合わせ
- 議案番号が無い議案（平成15〜25年の議案は番号が収録されていない）

使い方:
    python3 scripts/prepare_bill_relations.py          # data/bill-relations.js を書く
    python3 scripts/prepare_bill_relations.py --check  # 書かずに、今のファイルと一致するか確かめる
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path
from typing import Optional

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scripts import prepare_petitions as pp  # noqa: E402
from scripts.prepare_petitions import load_committee_sessions, read_json_value  # noqa: E402,F401

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OUT_PATH = DATA / "bill-relations.js"

BASIS_TOPIC_NUMBER = "委員会の議題名に議案番号あり"
BASIS_SAME_TOPIC = "同じ議題で審査"

# 議題名の中の議案番号。「議員提出第４号議案」と「第４号議案」は別の議案なので、前置きで区別する。
# 「第１９号・第２１号議案」のように、末尾にだけ「議案」が付く併記もある。末尾が「議案」で終わる並びだけを拾う
# （「令和８年請願第１号・第２号」のような請願・陳情の並びは「議案」で終わらないので拾わない）
BILL_RUN_RE = re.compile(r"((?:議員提出)?第\d{1,3}号(?:[・、](?:議員提出)?第\d{1,3}号)*)議案")
BILL_TOKEN_RE = re.compile(r"(議員提出)?第(\d{1,3})号")
# 委員長の「審査順を変更します」という発言が、そのまま議題名になっている会議がある。
# そこに出てくる番号は、審査する議案ではなく、順番の説明で触れただけのもの。
# ・「順番を入れ替え」までの部分に出てくる番号は、審査順の説明なので捨てる
# ・「第10号議案からの審査」「第72号議案なのですが」のように、説明のために挙げた番号も捨てる
ORDER_CHANGE_RE = re.compile(r"順(?:番|序)[^。]{0,12}?(?:入れ[替か]え|変更|変え)(?:さ?せて?いただき|て|、|ます)?")
# 前の議案の採決結果や、直前の議案の終了を告げてから「次に」「まず」と続ける発言も同じ。
# 最後の接続語より後ろに議案番号があれば、審査するのはその後ろの議案。前に出てくる番号は振り返りで触れただけ
TRANSITION_RE = re.compile(r"次に|続きまして|引き続き|それでは|まず|初めに|はじめに")
MENTION_ONLY_RE = re.compile(
    r"(?:議員提出)?第\d{1,3}号議案(?:から(?:の)?審査|なのですが|[^。第]{0,40}?でありますが)")
BILL_KEY = tuple[str, int]


def compact(value: str) -> str:
    """全角数字を半角にし、空白を落とす（prepare_petitions と同じ正規化）。"""
    return pp.compact(value)


def bill_numbers(topic_title: str) -> set[BILL_KEY]:
    """議題名に書かれた議案番号を（提出者の区分, 番号）の集合で返す。請願・陳情の番号は拾わない。"""
    found: set[BILL_KEY] = set()
    text = compact(topic_title)
    change = ORDER_CHANGE_RE.search(text)
    if change:
        text = text[change.end():]
    text = MENTION_ONLY_RE.sub("", text)
    # 最後の接続語の後ろに議案番号があるときだけ切る（無ければ、前の番号を捨てすぎない）
    transitions = list(TRANSITION_RE.finditer(text))
    if transitions and BILL_RUN_RE.search(text[transitions[-1].end():]):
        text = text[transitions[-1].end():]
    for run in BILL_RUN_RE.finditer(text):
        tokens = list(BILL_TOKEN_RE.finditer(run.group(1)))
        # 前置きの無い番号は、並びの先頭と同じ提出者とみなす（「議員提出第１号・第２号議案」）
        default = "議員提出" if tokens[0].group(1) else "区長提出"
        for token in tokens:
            found.add(("議員提出" if token.group(1) else default, int(token.group(2))))
    return found


def bill_key(bill: dict) -> Optional[BILL_KEY]:
    """議案の番号（「第108号 議案」など）を（提出者の区分, 番号）にする。番号が無ければ None。"""
    match = re.fullmatch(r"(議員提出)?第(\d{1,3})号議案", compact(str(bill.get("number", ""))))
    if not match:
        return None
    return ("議員提出" if match.group(1) else "区長提出", int(match.group(2)))


def bill_id(bill: dict) -> str:
    """画面（civic-data.js の billId）と同じ議案ID。既存URLを保つため recordKey を番号より優先する。
    番号は NFKC にして空白を除く。"""
    number = re.sub(r"\s+", "", str(bill.get("number", "")).translate(pp.ZEN_DIGITS)).lower()
    return f"{bill['meetingId']}:{bill.get('recordKey') or number}"


def build_relations(year_id: str, bills: list[dict], sessions: list[dict],
                    petitions_by_topic: dict[tuple[str, str], list[dict]]) -> dict[str, dict]:
    """1年分の議案と委員会会議を突き合わせる。関連のある議案だけを議案IDで返す。"""
    topics_by_number: dict[BILL_KEY, list[tuple[dict, dict]]] = {}
    for session in sessions:
        for topic in session.get("topics") or []:
            for key in bill_numbers(topic.get("title") or ""):
                topics_by_number.setdefault(key, []).append((session, topic))

    # 同じ年に同じ番号の別の議案があれば（臨時会と定例会で番号が重なる年がある）、どちらか決められないので結ばない
    ids_by_key: dict[BILL_KEY, set[str]] = {}
    for bill in bills:
        key = bill_key(bill)
        if key is not None:
            ids_by_key.setdefault(key, set()).add(bill_id(bill))

    result: dict[str, dict] = {}
    for bill in bills:
        key = bill_key(bill)
        if key is None or key not in topics_by_number or len(ids_by_key[key]) > 1:
            continue
        committees: list[dict] = []
        petitions: list[dict] = []
        seen_petitions: set[str] = set()
        for session, topic in topics_by_number[key]:
            row = {
                "sessionId": session["id"], "topicId": topic["id"], "committee": session.get("committee", ""),
                "date": session.get("date", ""), "dateIso": session.get("dateIso", ""),
                "topicTitle": topic.get("title", ""), "basis": BASIS_TOPIC_NUMBER,
            }
            # 全文掲載済みの会議は、議題の見出しが画面に出ない。最初の質疑の発言へ飛べるよう発言番号を持つ
            voices = [item["voiceIndex"] for item in topic.get("exchanges") or [] if item.get("voiceIndex")]
            if session.get("hasFullText") and voices:
                row["voiceIndex"] = min(voices)
            committees.append(row)
            for petition in petitions_by_topic.get((session["id"], topic["id"]), []):
                if petition["id"] in seen_petitions:
                    continue
                seen_petitions.add(petition["id"])
                petitions.append({**petition, "basis": BASIS_SAME_TOPIC,
                                  "sessionId": session["id"], "topicId": topic["id"]})
        entry: dict = {"committees": sorted(committees, key=lambda row: (row["dateIso"], row["topicId"]))}
        if petitions:
            entry["petitions"] = petitions
        result[bill_id(bill)] = entry
    return result


def is_year_end_review(session: dict) -> bool:
    """1月の委員会か。議案番号は暦年ごとの連番で、1月は前年の第4回定例会などで付託された議案を審査する。
    当年の議案は、第1回定例会（2月）より前には提出されていない。"""
    return str(session.get("dateIso", ""))[5:7] == "01"


def merge_relations(into: dict[str, dict], found: dict[str, dict]) -> None:
    """議案IDごとの関連を足し合わせる。前年の議案には、前年自身の会議と翌年1月の会議の両方から結ばれる。"""
    for key, entry in found.items():
        merged = into.setdefault(key, {"committees": []})
        merged["committees"] = sorted(merged["committees"] + entry["committees"],
                                      key=lambda row: (row["dateIso"], row["topicId"]))
        if entry.get("petitions"):
            known = {row["id"] for row in merged.get("petitions", [])}
            merged.setdefault("petitions", []).extend(row for row in entry["petitions"] if row["id"] not in known)


def build_year_relations(bills: list[dict], previous_bills: list[dict], sessions: list[dict],
                         petitions_by_topic: dict[tuple[str, str], list[dict]]) -> dict[str, dict]:
    """1年分の委員会会議を、結ぶ議案の年を分けて突き合わせる。
    1月の会議は前年の議案に、2月以降の会議は当年の議案に結ぶ（年をまたぐ審査を同番号の別の議案に結ばない）。"""
    year_end = [session for session in sessions if is_year_end_review(session)]
    ordinary = [session for session in sessions if not is_year_end_review(session)]
    result = build_relations("", bills, ordinary, petitions_by_topic)
    merge_relations(result, build_relations("", previous_bills, year_end, petitions_by_topic))
    return result


def load_bills(meta: dict) -> list[dict]:
    """年データ本体の議案を読み、`-complete.js` があればそちらの全件に差し替える（画面と同じ順）。"""
    year = pp.load_year(meta)
    bills = year.get("bills") or []
    supplement = meta.get("supplement")
    if supplement:
        text = (DATA / Path(supplement).name).read_text(encoding="utf-8")
        full = read_json_value(text, "year.bills =")
        if full is not None:
            bills = full
    return bills


def load_petitions_by_topic() -> dict[tuple[str, str], list[dict]]:
    """請願台帳から、（会議ID, 議題ID）ごとに審査された請願・陳情を引く。"""
    text = (DATA / "petitions.js").read_text(encoding="utf-8")
    # 台帳は1行1件（末尾にカンマ）で書かれているので、行ごとに読む
    items = [json.loads(line.strip().rstrip(",")) for line in text.splitlines()
             if line.startswith('    {"id":"p-')]
    index: dict[tuple[str, str], list[dict]] = {}
    for item in items:
        for committee in item.get("committees") or []:
            row = {"id": item["id"], "numberLabel": item.get("numberLabel", ""), "title": item.get("title", "")}
            index.setdefault((committee["sessionId"], committee["topicId"]), []).append(row)
    return index


def build_all() -> tuple[dict[str, dict], dict[str, dict]]:
    """全年の関連と、年ごとの件数（報告用）を返す。"""
    petitions_by_topic = load_petitions_by_topic()
    years = pp.load_site()["years"]  # 新しい年が先頭。次の要素が前年
    all_bills = {meta["id"]: load_bills(meta) for meta in years}
    relations: dict[str, dict] = {}
    stats: dict[str, dict] = {}
    for index, meta in enumerate(years):
        year_id = meta["id"]
        bills = all_bills[year_id]
        previous = all_bills[years[index + 1]["id"]] if index + 1 < len(years) else []
        sessions = load_committee_sessions(year_id)
        found = build_year_relations(bills, previous, sessions, petitions_by_topic)
        merge_relations(relations, found)
        stats[year_id] = {
            "bills": len({bill_id(bill) for bill in bills}),
            "numbered": len({bill_id(bill) for bill in bills if bill_key(bill)}),
            "related": len(found),
            "withPetitions": sum(1 for entry in found.values() if entry.get("petitions")),
            "sessions": len(sessions),
        }
    return relations, stats


def render(relations: dict[str, dict], generated_at: str) -> str:
    body = json.dumps({"generatedAt": generated_at, "bills": dict(sorted(relations.items()))},
                      ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（議案ID → 関連する委員会の議題・請願）\n"
        "// scripts/prepare_bill_relations.py が議案・委員会議題・請願台帳から生成。手で編集しない。\n"
        "// 結ぶのは、議題名に議案番号がある場合と、同じ議題で請願も審査された場合だけ。\n"
        f"window.SHINAGAWA_BILL_RELATIONS = {body};\n"
    )


def read_generated() -> dict:
    """生成済みの data/bill-relations.js を読む。"""
    value = read_json_value(OUT_PATH.read_text(encoding="utf-8"), "window.SHINAGAWA_BILL_RELATIONS =")
    if value is None:
        raise SystemExit(f"{OUT_PATH.name} から関連データを読み取れませんでした")
    return value


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="書き込まず、今のファイルと一致するか確かめる")
    args = parser.parse_args()

    relations, stats = build_all()
    for year_id, row in stats.items():
        print(f"{year_id}: 議案{row['bills']}件 番号あり{row['numbered']}件 関連{row['related']}件 "
              f"請願あり{row['withPetitions']}件 委員会{row['sessions']}回")
    print(f"合計: 関連 {len(relations)}件 / 関連請願あり {sum(1 for e in relations.values() if e.get('petitions'))}件")

    # 日付は内容が変わらない限り据え置く（再生成のたびに差分が出ないように）
    generated_at = date.today().isoformat()
    if OUT_PATH.exists():
        current = read_generated()
        if current.get("bills") == dict(sorted(relations.items())):
            generated_at = current.get("generatedAt", generated_at)
    content = render(relations, generated_at)
    if args.check:
        if not OUT_PATH.exists() or OUT_PATH.read_text(encoding="utf-8") != content:
            print("data/bill-relations.js が元データと食い違っています。再生成してください", file=sys.stderr)
            return 1
        print("data/bill-relations.js は元データと一致しています")
        return 0
    OUT_PATH.write_text(content, encoding="utf-8")
    print(f"{OUT_PATH.relative_to(ROOT)} を書き込みました")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
