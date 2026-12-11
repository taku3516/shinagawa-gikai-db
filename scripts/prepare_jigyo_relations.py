#!/usr/bin/env python3
"""事務事業の事業名と、会議録の質疑・請願を結ぶ関連データ（data/jigyo-relations.js）を生成する。

外部サイトへは接続せず、リポジトリ内の公開済みデータだけを読む。

結ぶのは、画面に出せる確実な根拠があるものだけ。
- 議員（委員会は「○○委員」、本会議は「○○議員」）の発言に、事業名がそのまま書かれている
  → 「この事業名に言及した質疑」。発言番号を持ち、会議録のその発言へ飛べる
- 委員会の議題名に事業名が書かれている
- 請願・陳情の件名に事業名が書かれている

結ばない（件数だけ報告する）もの。
- 事業名が4文字以下（「広報活動」など、一般の語と区別できない）
- 同じ評価年度に同名の事業が2つ以上ある（どちらの事業の話か決められない）
- 議会側の発言（委員長・議長・区の答弁）。事業に触れた「質疑」ではなく進行・答弁のため
- 事業名の一部だけが一致するもの、似た名前

事業名は、より長い事業名の一部として現れただけなら数えない
（「総合防災訓練運営事業」の発言は「防災訓練運営事業」への言及にしない）。

使い方:
    python3 scripts/prepare_jigyo_relations.py          # data/jigyo-relations.js を書く
    python3 scripts/prepare_jigyo_relations.py --check  # 書かずに、今のファイルと一致するか確かめる
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path
from typing import Callable, Optional

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scripts import prepare_petitions as pp  # noqa: E402
from scripts.prepare_petitions import load_committee_sessions, read_json_value  # noqa: E402,F401

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OUT_PATH = DATA / "jigyo-relations.js"
SEARCH_PATH = DATA / "jigyo-search.js"

# 評価シートを収録している評価年度（data/jimujigyo-<キー>.js）
SHEET_KEYS = ("r05", "r06", "r07")
# 質疑を探す会議録の年（評価対象の実施年度とその前後を含む）
CORPUS_YEARS = ("r04", "r05", "r06", "r07", "r08")
# これより短い事業名は、一般の語と区別できないので結ばない
MIN_NAME_LENGTH = 5
PREFIX = 4

WHITESPACE_RE = re.compile(r"\s+")
# 会議録の1発言: ["c"|"p"|"t", 会議ID, 発言番号, 日付, 発言者, 議員ID|None, 会議名]
Hit = list
Resolver = Callable[[str, str], Optional[str]]


def normalize_text(value: object) -> str:
    """突き合わせ用の形にする。全角半角・空白・英字の大小の揺れを吸収する。画面側（civic-finance.js）と同じ規則。"""
    if not value:
        return ""
    return WHITESPACE_RE.sub("", unicodedata.normalize("NFKC", str(value))).lower()


def classify_names(names_by_year: dict[str, list[str]]) -> tuple[dict[str, str], set[str], set[str]]:
    """事業名を、結べるもの・短すぎるもの・同名があるものに分ける。

    結べるものは {正規化した名前: 元の表記}。同名かどうかは、どの評価年度であっても
    1年度のうちに2回以上現れたら同名とみなし、その名前はどの年度でも結ばない。
    """
    counts_by_year = {year: Counter(normalize_text(name) for name in names if normalize_text(name))
                      for year, names in names_by_year.items()}
    display: dict[str, str] = {}
    for year in sorted(names_by_year):
        for name in names_by_year[year]:
            display.setdefault(normalize_text(name), name)
    short = {key for key in display if len(key) < MIN_NAME_LENGTH}
    ambiguous = {key for key in display if key not in short
                 and any(counts.get(key, 0) > 1 for counts in counts_by_year.values())}
    eligible = {key: name for key, name in display.items() if key not in short and key not in ambiguous}
    return eligible, short, ambiguous


def eligible_names(names_by_year: dict[str, list[str]]) -> tuple[dict[str, str], dict[str, int]]:
    """結べる事業名と、結ばなかった理由ごとの件数。"""
    eligible, short, ambiguous = classify_names(names_by_year)
    return eligible, {"short": len(short), "ambiguous": len(ambiguous)}


def build_index(names: set[str] | dict[str, str]) -> dict[str, list[str]]:
    """先頭4文字 → その文字で始まる名前（長い順）。本文を全名前と突き合わせずに済ませるための索引。"""
    index: dict[str, list[str]] = defaultdict(list)
    for name in names:
        index[name[:PREFIX]].append(name)
    return {prefix: sorted(items, key=lambda item: (-len(item), item)) for prefix, items in index.items()}


def find_mentions(text: str, index: dict[str, list[str]]) -> set[str]:
    """正規化済みの本文に現れる事業名。より長い名前の一部として現れただけのものは除く。"""
    if len(text) < MIN_NAME_LENGTH:
        return set()
    grams = {text[i:i + PREFIX] for i in range(len(text) - PREFIX + 1)}
    spans: list[tuple[int, int, str]] = []
    for gram in grams & index.keys():
        for name in index[gram]:
            start = text.find(name)
            while start >= 0:
                spans.append((start, start + len(name), name))
                start = text.find(name, start + 1)
    found: set[str] = set()
    for start, end, name in spans:
        inside_longer = any(o_start <= start and end <= o_end and (o_end - o_start) > (end - start)
                            for o_start, o_end, _ in spans)
        if not inside_longer:
            found.add(name)
    return found


def is_member_speaker(speaker: str, kind: str) -> bool:
    """議員本人の発言か。委員長・議長・区の答弁は含めない。"""
    suffix = "議員" if kind == "plenary" else "委員"
    return bool(speaker) and speaker.endswith(suffix)


def people_by_name(people: list) -> dict[str, list]:
    """氏名（正規化）→ 人物。名簿の表記ゆれ（forms）も引けるようにする。"""
    index: dict[str, list] = defaultdict(list)
    for person in people:
        seen: set[str] = set()
        for form in [person.name, *(getattr(person, "forms", None) or [])]:
            key = normalize_text(form)
            if key and key not in seen:
                seen.add(key)
                index[key].append(person)
    return dict(index)


def plenary_member(speaker: str, date_iso: str, index: dict[str, list]) -> Optional[str]:
    """本会議の発言者「まつざわ和昌議員」を議員IDにする。その日在職の同名が1人だけのときに限る。"""
    name = normalize_text(speaker[:-2] if speaker.endswith("議員") else speaker)
    people = {person.id: person for person in index.get(name, []) if person.in_office(date_iso)}
    return next(iter(people)) if len(people) == 1 else None


def speech_hits(doc: dict, kind: str, index: dict[str, list[str]], resolve: Resolver) -> dict[str, list[Hit]]:
    """会議録1回分から、議員の発言に出てくる事業名ごとの発言を拾う（1発言1件）。"""
    code = "p" if kind == "plenary" else "c"
    venue = "本会議" if kind == "plenary" else doc.get("venue", "")
    found: dict[str, list[Hit]] = defaultdict(list)
    for voice in doc.get("voices") or []:
        speaker = voice.get("speaker", "")
        if not is_member_speaker(speaker, kind):
            continue
        for name in find_mentions(normalize_text(voice.get("text")), index):
            found[name].append([code, doc["id"], voice["i"], doc["dateIso"], speaker,
                                resolve(speaker, doc["dateIso"]), venue])
    return dict(found)


def topic_hits(session: dict, index: dict[str, list[str]]) -> dict[str, list[Hit]]:
    """委員会の議題名に事業名がある会議。全文掲載済みなら最初の質疑の発言番号を持つ（無ければ0）。"""
    found: dict[str, list[Hit]] = defaultdict(list)
    for topic in session.get("topics") or []:
        voices = [item["voiceIndex"] for item in topic.get("exchanges") or [] if item.get("voiceIndex")]
        voice = min(voices) if session.get("hasFullText") and voices else 0
        for name in find_mentions(normalize_text(topic.get("title")), index):
            found[name].append(["t", session["id"], voice, session["dateIso"], "", None, session.get("committee", "")])
    return dict(found)


def petition_matches(petitions: list[dict], index: dict[str, list[str]]) -> dict[str, list[dict]]:
    """件名に事業名がある請願・陳情。"""
    found: dict[str, list[dict]] = defaultdict(list)
    for petition in petitions:
        for name in find_mentions(normalize_text(petition.get("title")), index):
            found[name].append({"id": petition["id"], "numberLabel": petition.get("numberLabel", ""),
                                "title": petition.get("title", "")})
    return dict(found)


def merge_hits(into: dict[str, list[Hit]], found: dict[str, list[Hit]]) -> None:
    """発言を事業名ごとに足す。重複は除き、日付・会議・発言番号の順に並べる。"""
    for name, hits in found.items():
        merged = {tuple(hit): hit for hit in [*into.get(name, []), *hits]}
        into[name] = sorted(merged.values(), key=lambda hit: (hit[3], hit[1], hit[2], hit[0]))


# ---------------------------------------------------------------- 読み込み

def load_project_names() -> dict[str, list[str]]:
    """評価年度ごとの事業名（評価シートの小事業名）。"""
    names: dict[str, list[str]] = {}
    for key in SHEET_KEYS:
        text = (DATA / f"jimujigyo-{key}.js").read_text(encoding="utf-8")
        sheets = read_json_value(text, f"window.SHINAGAWA_JIMUJIGYO_{key.upper()} =")
        if sheets is None:
            raise SystemExit(f"data/jimujigyo-{key}.js から事業を読み取れませんでした")
        names[key] = [project["name"] for project in sheets["projects"] if project.get("name")]
    return names


def load_petitions() -> list[dict]:
    """請願台帳（data/petitions.js）の全件。台帳は1行1件で書かれている。"""
    text = (DATA / "petitions.js").read_text(encoding="utf-8")
    return [json.loads(line.strip().rstrip(",")) for line in text.splitlines()
            if line.startswith('    {"id":"p-')]


def load_minutes(year_id: str, minutes_id: str) -> Optional[dict]:
    """会議録の全文1回分（data/minutes/<年>/<ID>.js）。"""
    path = DATA / "minutes" / year_id / f"{minutes_id}.js"
    if not path.exists():
        return None
    doc = read_json_value(path.read_text(encoding="utf-8"), "registerMinutes(")
    if doc is None:
        raise SystemExit(f"{path.relative_to(ROOT)} から会議録を読み取れませんでした")
    return doc


def load_plenary_days(year_id: str) -> list[dict]:
    """その年に開かれた本会議の日。年をまたいだ会議の日は目次が両方の年に載るので、開催した年でだけ数える。"""
    path = DATA / f"{year_id}-plenary-minutes.js"
    if not path.exists():
        return []
    days = read_json_value(path.read_text(encoding="utf-8"), "year.plenaryMinutes =") or []
    return [day for day in days if day["id"].startswith(f"{year_id}-")]


def build_resolvers() -> tuple[Resolver, Resolver]:
    """（委員会の発言者, 本会議の発言者）を議員IDにする関数。委員会は画面と同じ対応表を使う。"""
    from build_speaker_members import lookup
    from resolve_speaker import Registry

    text = (DATA / "speaker-members.js").read_text(encoding="utf-8")
    spans = read_json_value(text, "window.SHINAGAWA_DB.speakerMembers =") or {}
    names = people_by_name(Registry.from_data_dir().people)
    return (lambda speaker, day: lookup(spans, speaker, day),
            lambda speaker, day: plenary_member(speaker, day, names))


def build_all() -> tuple[dict[str, dict], dict]:
    """全事業名の関連と、報告用の集計を返す。"""
    names_by_year = load_project_names()
    eligible, short, ambiguous = classify_names(names_by_year)
    index = build_index(eligible)
    ambiguous_index = build_index(ambiguous)
    committee_resolver, plenary_resolver = build_resolvers()

    hits: dict[str, list[Hit]] = {}
    ambiguous_voices: Counter = Counter()
    stats: dict = {"years": {}, "voices": 0, "withoutFullText": []}
    for year_id in CORPUS_YEARS:
        row = {"committees": 0, "plenary": 0, "hits": 0}
        for session in load_committee_sessions(year_id):
            merge_hits(hits, topic_hits(session, index))
            if not session.get("hasFullText"):
                stats["withoutFullText"].append(session["id"])
                continue
            doc = load_minutes(year_id, session["id"])
            if doc is None:
                stats["withoutFullText"].append(session["id"])
                continue
            doc["venue"] = session.get("committee", "")
            found = speech_hits(doc, "committee", index, committee_resolver)
            merge_hits(hits, found)
            row["committees"] += 1
            row["hits"] += sum(len(items) for items in found.values())
            for voice in doc.get("voices") or []:
                if is_member_speaker(voice.get("speaker", ""), "committee"):
                    ambiguous_voices.update(find_mentions(normalize_text(voice.get("text")), ambiguous_index))
        for day in load_plenary_days(year_id):
            doc = load_minutes(year_id, day["id"]) if day.get("hasFullText") else None
            if doc is None:
                stats["withoutFullText"].append(day["id"])
                continue
            found = speech_hits(doc, "plenary", index, plenary_resolver)
            merge_hits(hits, found)
            row["plenary"] += 1
            row["hits"] += sum(len(items) for items in found.values())
            for voice in doc.get("voices") or []:
                if is_member_speaker(voice.get("speaker", ""), "plenary"):
                    ambiguous_voices.update(find_mentions(normalize_text(voice.get("text")), ambiguous_index))
        stats["years"][year_id] = row

    petitions = petition_matches(load_petitions(), index)
    relations: dict[str, dict] = {}
    for name in sorted(set(hits) | set(petitions)):
        entry: dict = {}
        if hits.get(name):
            entry["q"] = hits[name]
        if petitions.get(name):
            entry["p"] = petitions[name]
        relations[name] = entry
    stats.update({
        "eligible": len(eligible), "short": len(short), "ambiguous": len(ambiguous),
        "ambiguousVoices": sum(ambiguous_voices.values()), "ambiguousNames": len(ambiguous_voices),
        "withQuestions": sum(1 for entry in relations.values() if entry.get("q")),
        "withPetitions": sum(1 for entry in relations.values() if entry.get("p")),
        "questionCount": sum(len(entry.get("q", [])) for entry in relations.values()),
    })
    return relations, stats


def render(relations: dict[str, dict], generated_at: str) -> str:
    body = json.dumps({"generatedAt": generated_at, "names": relations},
                      ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（事業名 → その事業名に言及した質疑・議題・請願）\n"
        "// scripts/prepare_jigyo_relations.py が評価シート・会議録全文・請願台帳から生成。手で編集しない。\n"
        "// キーは事業名を正規化した形（NFKC・空白除去・小文字）。q は発言/議題 [種別(c委員会,p本会議,t議題名), 会議ID,\n"
        "// 発言番号(0=無し), 日付, 発言者, 議員ID|null, 会議名]、p は件名に事業名のある請願・陳情。\n"
        f"window.SHINAGAWA_JIGYO_RELATIONS = {body};\n"
    )


def build_search_index(names: dict[str, dict]) -> dict[str, dict]:
    """横断検索用の小さい索引。事業ごとに、質疑の件数・質疑した議員のID・関連請願の件数だけを持つ。

    発言ごとの会議ID・発言番号は検索に使わないので載せない（関連データ本体は検索ページには重い）。
    議員IDは氏名に直す表が検索ページにあるので、IDのまま持つ。
    """
    index: dict[str, dict] = {}
    for key, entry in sorted(names.items()):
        hits = entry.get("q") or []
        members = sorted({hit[5] for hit in hits if hit[5]})
        index[key] = {"n": len(hits), "m": members, "p": len(entry.get("p") or [])}
    return index


def render_search(index: dict[str, dict], generated_at: str) -> str:
    body = json.dumps({"generatedAt": generated_at, "names": index}, ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（横断検索用: 事業名 → 質疑の件数・質疑した議員ID・関連請願の件数）\n"
        "// scripts/prepare_jigyo_relations.py が data/jigyo-relations.js と同時に生成。手で編集しない。\n"
        "// キーは事業名を正規化した形。n は質疑・議題の件数、m は質疑した議員ID、p は関連請願・陳情の件数。\n"
        f"window.SHINAGAWA_JIGYO_SEARCH_INDEX = {body};\n"
    )


def read_generated_search() -> dict:
    value = read_json_value(SEARCH_PATH.read_text(encoding="utf-8"), "window.SHINAGAWA_JIGYO_SEARCH_INDEX =")
    if value is None:
        raise SystemExit(f"{SEARCH_PATH.name} から検索用の索引を読み取れませんでした")
    return value


def read_generated() -> dict:
    value = read_json_value(OUT_PATH.read_text(encoding="utf-8"), "window.SHINAGAWA_JIGYO_RELATIONS =")
    if value is None:
        raise SystemExit(f"{OUT_PATH.name} から関連データを読み取れませんでした")
    return value


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="書き込まず、今のファイルと一致するか確かめる")
    args = parser.parse_args()

    relations, stats = build_all()
    for year_id, row in stats["years"].items():
        print(f"{year_id}: 委員会{row['committees']}回 本会議{row['plenary']}日 言及{row['hits']}発言")
    print(f"事業名: 結べる{stats['eligible']} / 短い{stats['short']} / 同名{stats['ambiguous']}")
    print(f"合計: 言及あり{stats['withQuestions']}事業 {stats['questionCount']}件 / 請願あり{stats['withPetitions']}事業")
    print(f"結ばなかった同名の事業名への言及: {stats['ambiguousNames']}名 {stats['ambiguousVoices']}発言")
    if stats["withoutFullText"]:
        print(f"全文が無く発言を探せなかった会議: {len(stats['withoutFullText'])}回")

    # 日付は内容が変わらない限り据え置く（再生成のたびに差分が出ないように）
    generated_at = date.today().isoformat()
    if OUT_PATH.exists():
        current = read_generated()
        if current.get("names") == relations:
            generated_at = current.get("generatedAt", generated_at)
    content = render(relations, generated_at)
    index = build_search_index(relations)
    search_at = generated_at
    if SEARCH_PATH.exists():
        current_index = read_generated_search()
        if current_index.get("names") == index:
            search_at = current_index.get("generatedAt", search_at)
    search_content = render_search(index, search_at)
    if args.check:
        stale = [path.name for path, text in ((OUT_PATH, content), (SEARCH_PATH, search_content))
                 if not path.exists() or path.read_text(encoding="utf-8") != text]
        if stale:
            print(f"data/{', data/'.join(stale)} が元データと食い違っています。再生成してください", file=sys.stderr)
            return 1
        print("data/jigyo-relations.js と data/jigyo-search.js は元データと一致しています")
        return 0
    OUT_PATH.write_text(content, encoding="utf-8")
    SEARCH_PATH.write_text(search_content, encoding="utf-8")
    print(f"{OUT_PATH.relative_to(ROOT)} と {SEARCH_PATH.relative_to(ROOT)} を書き込みました")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
