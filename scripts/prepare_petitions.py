#!/usr/bin/env python3
"""請願・陳情を1件ずつ追える台帳（data/petitions.js）を生成する。

年データ（data/h13.js〜data/r08.js と data/*-complete.js）には、請願・陳情が
「どの定例会で、どう議決されたか」という単位で入っている。同じ請願・陳情が
継続審査で複数の定例会にまたがると、その数だけ別々の行として現れる。

このスクリプトは、

1. 受理番号（例: 令和5年陳情第31号）で名寄せして1件＝1案件にまとめ、
2. 定例会ごとの議決結果を受理順の審査経過として並べ、
3. 委員会会議録データ（data/*-committees-part-*.js）の議題名から
   同じ受理番号を参照している委員会審査を紐付ける。

外部サイトへは接続せず、リポジトリ内の公開済みデータだけを読む。番号が
欠けている行は、委員会会議録の議題名と件名が一致する場合にかぎり元号年を
補い（推測での補完はしない）、確定できないものは未確定として書き出す。
"""

from __future__ import annotations

import argparse
import json
import re
import unicodedata
from collections import OrderedDict
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OUT_PATH = DATA / "petitions.js"
OFFICIAL_PATH = DATA / "petitions-official.js"
LEDGER_PATH = ROOT / "docs" / "petition-inventory.md"

DECODER = json.JSONDecoder()
ZEN_DIGITS = str.maketrans("０１２３４５６７８９", "0123456789")

# 受理番号（例: 令和5年 陳情第31号 / 平成30年請願第1号 / 令和2年陳情第48-2号）
NUMBER_RE = re.compile(r"^(平成|令和)(元|\d{1,2})年(請願|陳情)第(\d{1,3})(?:-(\d{1,2}))?号$")
# 平成の会期資料には「14年 請願第23号」のように元号を省いた番号がある。
HEISEI_SHORT_NUMBER_RE = re.compile(r"^(\d{1,2})年(請願|陳情)第(\d{1,3})(?:-(\d{1,2}))?号$")
# 元号年が欠けた番号（例: 陳情第5号）。年データの取り込み時に列がずれた行で現れる。
BARE_NUMBER_RE = re.compile(r"^(請願|陳情)第(\d{1,3})(?:-(\d{1,2}))?号$")
# 元号年だけの値（例: 令和元年）
ERA_ONLY_RE = re.compile(r"^(平成|令和)(元|\d{1,2})年$")
# 委員会の議題名に現れる受理番号
REFERENCE_RE = re.compile(r"(平成|令和)(元|\d{1,2})年(請願|陳情)第(\d{1,3})(?:-(\d{1,2}))?号")

ERA_BASE = {"平成": 1988, "令和": 2018}
ERA_PREFIX = {"平成": "h", "令和": "r"}
KIND_PREFIX = {"請願": "s", "陳情": "c"}

# 議決結果の分類。公式ページの表記をそのまま残しつつ、一覧の絞り込み用に束ねる。
CLOSED_RESULTS = ("採択", "不採択", "趣旨採択", "取り下げ", "撤回", "みなし")
PENDING_RESULTS = ("継続審査", "閉会中の継続審査")
# 議員の任期満了などで結論が出ないまま終わったもの。継続審査とも議決とも違う。
UNFINISHED_RESULTS = ("審議未了", "審査未了")


def compact(value: str) -> str:
    """全角数字を半角にし、空白を落とした比較用の文字列を返す。"""
    return re.sub(r"\s+", "", (value or "").translate(ZEN_DIGITS))


def title_key(value: str) -> str:
    """件名の表記ゆれ（読点・かっこ・空白）を落とした照合用キーを返す。"""
    return re.sub(r"[\s、。，．,.・「」『』（）()［］\[\]〔〕【】]", "", compact(value))


def read_json_value(text: str, marker: str):
    """`marker` の直後に現れる JSON 値（配列またはオブジェクト）を読む。"""
    index = text.find(marker)
    if index < 0:
        return None
    cursor = index + len(marker)
    while cursor < len(text) and text[cursor] not in "[{":
        if not text[cursor].isspace() and text[cursor] not in "=:":
            return None
        cursor += 1
    if cursor >= len(text):
        return None
    value, _ = DECODER.raw_decode(text, cursor)
    return value


def load_site() -> dict:
    text = (DATA / "site.js").read_text(encoding="utf-8")
    return {"years": read_json_value(text, '"years"') or []}


def load_year(meta: dict) -> dict:
    """年データ本体を読み、`-complete.js` があれば請願・陳情を差し替える。"""
    path = DATA / Path(meta["file"]).name
    text = path.read_text(encoding="utf-8")
    year = read_json_value(text, 'years["%s"]' % meta["id"])
    if year is None:
        raise SystemExit(f"{path.name} から年データを読み取れませんでした")
    supplement = meta.get("supplement")
    if supplement:
        sup_text = (DATA / Path(supplement).name).read_text(encoding="utf-8")
        petitions = read_json_value(sup_text, "year.petitions =")
        if petitions is not None:
            year["petitions"] = petitions
    return year


def load_committee_sessions(year_id: str) -> list[dict]:
    """委員会データの分割ファイルから会議一覧を読む（質疑本文は使わない）。"""
    sessions: list[dict] = []
    for path in sorted(DATA.glob(f"{year_id}-committees-part-*.js")):
        value = read_json_value(path.read_text(encoding="utf-8"), "push(...")
        if value:
            sessions.extend(value)
    return sessions


def parse_number(value: str, year_id: str) -> tuple[str, int, str, int, str | None] | None:
    """受理番号を (元号, 年, 種別, 番号, 枝番) に分解する。読めなければ None。"""
    normalized = compact(value).replace("－", "-")
    match = NUMBER_RE.fullmatch(normalized)
    if match:
        era, year_text, kind, number, branch = match.groups()
        return era, 1 if year_text == "元" else int(year_text), kind, int(number), branch

    # 略記の数字は受理年。継続審査では会議が開かれた年と異なる。
    meeting_year = re.fullmatch(r"h(\d{2})", year_id)
    short = HEISEI_SHORT_NUMBER_RE.fullmatch(normalized)
    if meeting_year and short:
        year_text, kind, number, branch = short.groups()
        accepted_year = int(year_text)
        if 1 <= accepted_year <= int(meeting_year[1]):
            return "平成", accepted_year, kind, int(number), branch
    return None


def era_label(era: str, year_number: int) -> str:
    return f"{era}元年" if year_number == 1 else f"{era}{year_number}年"


def western_year(era: str, year_number: int) -> int:
    return ERA_BASE[era] + year_number


def petition_key(era: str, year_number: int, kind: str, number: int, branch: str | None) -> str:
    suffix = f"-{branch}" if branch else ""
    return f"{era}{year_number}-{kind}-{number}{suffix}"


def petition_id(era: str, year_number: int, kind: str, number: int, branch: str | None) -> str:
    suffix = f"-{branch}" if branch else ""
    return f"p-{ERA_PREFIX[era]}{year_number:02d}-{KIND_PREFIX[kind]}{number}{suffix}"


def number_label(era: str, year_number: int, kind: str, number: int, branch: str | None) -> str:
    suffix = f"-{branch}" if branch else ""
    return f"{era_label(era, year_number)}{kind}第{number}{suffix}号"


def result_status(result: str, reference: bool = False) -> str:
    """議決結果を「審議終了 / 継続審査 / 審議未了 / 参考送付 / 結果未収録」に束ねる。"""
    if not result:
        # 参考送付は委員会に付託されず議決もされない。未収録とは分けて扱う。
        return "参考送付" if reference else "結果未収録"
    if any(word in result for word in UNFINISHED_RESULTS):
        return "審議未了"
    if any(word in result for word in PENDING_RESULTS):
        return "継続審査"
    if any(word in result for word in CLOSED_RESULTS):
        return "審議終了"
    return "その他"


def normalize_records(meta: dict, year: dict) -> tuple[list[dict], list[dict]]:
    """1年分の請願・陳情行を正規化する。戻り値は (正規化済み, 取り込めなかった行)。

    `-complete.js` の一部の年は、公式ページの表から取り込む際に列がずれており、
    受理番号の欄に元号年だけ（または空）が入り、議決結果の欄に「陳情第5号」の
    ような番号が入っている。その形が明確な行は番号として読み直し、議決結果は
    「未収録」として扱う（結果を推測して埋めることはしない）。
    """
    meeting_names = {m.get("id"): m.get("name") for m in year.get("meetings") or []}
    meeting_order = {m.get("id"): i for i, m in enumerate(year.get("meetings") or [])}
    records: list[dict] = []
    dropped: list[dict] = []
    # 番号欄が壊れた行が重複かどうかを見分けるため、読める行の件名を先に集める
    readable_titles = {
        (raw.get("meetingId") or "", title_key(raw.get("title") or ""))
        for raw in year.get("petitions") or []
        if parse_number(raw.get("number") or "", meta["id"])
    }

    for raw in year.get("petitions") or []:
        raw_number = raw.get("number") or ""
        raw_result = raw.get("result") or ""
        title = (raw.get("title") or "").strip()
        parsed = parse_number(raw_number, meta["id"])
        result = raw_result.strip()
        normalized_result = re.sub(r"\s+", "", result)
        if normalized_result in CLOSED_RESULTS + PENDING_RESULTS + UNFINISHED_RESULTS:
            result = normalized_result
        number_note = ""

        if parsed is None:
            bare = BARE_NUMBER_RE.match(compact(raw_result))
            era_only = ERA_ONLY_RE.match(compact(raw_number))
            if bare and (era_only or not compact(raw_number)):
                # 列ずれ行。番号は結果欄の値、議決結果は公式ページから取り込めていない。
                kind, number, branch = bare.group(1), int(bare.group(2)), bare.group(3)
                result = ""
                number_note = "公式ページの取り込み時に列がずれているため、議決結果は未収録です。"
                if era_only:
                    era = era_only.group(1)
                    year_number = 1 if era_only.group(2) == "元" else int(era_only.group(2))
                    parsed = (era, year_number, kind, number, branch)
                else:
                    parsed = (None, None, kind, number, branch)
            elif len(compact(raw_number)) > 60 and (raw.get("meetingId") or "", title_key(title)) in readable_titles:
                # 番号欄に表の列全体が流れ込んだ行。同じ会議に同じ件名の正常な行があるため重複。
                dropped.append({"reason": "番号欄が壊れた重複行", "record": raw})
                continue
            else:
                dropped.append({"reason": "受理番号を読み取れない行", "record": raw})
                continue

        era, year_number, kind, number, branch = parsed
        meeting_id = raw.get("meetingId") or ""
        records.append({
            "yearId": meta["id"],
            "yearLabel": meta["label"],
            "meetingId": meeting_id,
            "meetingName": meeting_names.get(meeting_id, meeting_id),
            "meetingOrder": meeting_order.get(meeting_id, 99),
            "era": era,
            "eraYear": year_number,
            "kind": kind,
            "number": number,
            "branch": branch,
            "title": title,
            "result": result,
            "note": number_note or raw.get("note", ""),
            "links": raw.get("links") or [],
        })

    # 同じ会議に同じ件名・結果の行が2つ以上ある場合は、後から現れた壊れた行を落とす。
    return records, dropped


def collect_committee_references(year_id: str) -> list[dict]:
    """委員会の議題名から請願・陳情の参照を抜き出す。"""
    references: list[dict] = []
    for session in load_committee_sessions(year_id):
        for topic in session.get("topics") or []:
            topic_title = topic.get("title") or ""
            matches = list(REFERENCE_RE.finditer(compact(topic_title).replace("－", "-")))
            if not matches:
                continue
            seen = set()
            for match in matches:
                era, year_text, kind, number, branch = match.groups()
                year_number = 1 if year_text == "元" else int(year_text)
                key = petition_key(era, year_number, kind, int(number), branch)
                if key in seen:
                    continue
                seen.add(key)
                references.append({
                    "key": key,
                    "era": era,
                    "eraYear": year_number,
                    "kind": kind,
                    "number": int(number),
                    "branch": branch,
                    "yearId": year_id,
                    "sessionId": session.get("id"),
                    "meetingId": session.get("meetingId"),
                    "committee": session.get("committee"),
                    "date": session.get("date"),
                    "dateIso": session.get("dateIso"),
                    "status": session.get("status"),
                    "topicId": topic.get("id"),
                    "topicTitle": topic_title,
                    "exchanges": len(topic.get("exchanges") or []),
                })
    return references


# 議題名に番号が残らない委員会は、委員長が番号と件名を告げて採決・議題に供した発言（会議録全文）から結ぶ
BASIS_MINUTES_INTRO = "委員長の導入・採決の発言に番号と件名あり（議題名には番号が残っていない会議）"
BASIS_MINUTES_NUMBER = "委員長の発言に受理年・種別・番号あり（複数の案件をまとめて進める発言で、件名は読み上げられていない）"
BASIS_MINUTES_GROUP = "委員長が、同一の内容の請願・陳情をまとめて一括で議題に供した発言（番号と件名は直前の議事の見出しに並ぶ）"
BASIS_MINUTES_HEADING = "議事の見出しに番号と件名があり、直後の委員長の発言がその案件を名指しして審査に入る"
MINUTES_TOPIC_TITLE = "請願・陳情の審査（会議録の発言から）"
MINUTES_KANJI_DIGITS = str.maketrans("〇一二三四五六七八九", "0123456789")  # 台帳の「2002年度」と会議録の「二〇〇二年度」
MINUTES_LIST_NUMBER_RE = re.compile(r"\((\d{1,2})\)$")  # 見出しの一覧の項番（番号の直前の「(5)」）
MINUTES_EXCLUDED_COMMITTEES = ("決算特別委員会",)
MINUTES_REFERENCE_RE = re.compile(r"(?:(平成|令和)(元|\d{1,2})年度?)?(請願|陳情)第(\d{1,3})(?:-(\d{1,2}))?号")
MINUTES_VERB_RE = re.compile(
    r"議題に供|議題とし|議題と(?:いた|致)し|議題にいたし|採決|説明を?(?:お願|願|求め)|審査|付託"
    r"|朗読|お諮り|ご異議|取扱い|態度の表明|取り下げ|取下げ|了承"
    r"|議[題案][にと]供")  # 「議題と供します」「議案に供します」の言い間違い・書き間違い（「決定」は意見書の経過説明にも出るので入れない）
# 件名に含まれうる言葉（説明を求める・審査を求める）を除いた、導入・採決の言葉。件名の終わりが見つからないときに使う
MINUTES_STRICT_VERB_RE = re.compile(r"議題に供|議題とし|議題と(?:いた|致)し|採決|議[題案][にと]供")
# 番号と件名を告げた文の次の文が、同じ案件を指して導入の言葉を述べる書き出し（例:「本件は初めて取り上げますので、書記に朗読させます」）
MINUTES_GROUP_RE = re.compile(r"一括(?:して)?議[題案]")
MINUTES_SAME_RE = re.compile(r"同一|同じ")
MINUTES_FOLLOW_RE = re.compile(r"^(?:本件|本請願|本陳情|これも)")  # 「これら」は複数の案件を指すので入れない
MINUTES_DIVIDER_RE = re.compile(r"─{3,}")  # 発言の末尾に付く、次の議事の見出しの区切り線
MINUTES_WINDOW = 200
MINUTES_TITLE_HEAD = 10
MINUTES_MIN_TITLE_HEAD = 8


def nfkc(value: object) -> str:
    """NFKC にして空白を除く（全角の数字・かっこ・ダッシュを半角にそろえる）。"""
    text = re.sub(r"\s+", "", unicodedata.normalize("NFKC", "" if value is None else str(value)))
    return text.replace("請請願", "請願")  # 会議録の書き間違い（「請請願第13号」）


def load_chair_voices(session: dict) -> list[tuple[int, str, str]]:
    """委員会の会議録全文（data/minutes/<年>/<会議ID>.js）から、委員長・副委員長の発言を（発言番号, 話者, 本文）で読む。
    全文が無い会議は空。本文は照合に使うだけで、データには書き出さない。"""
    path = DATA / "minutes" / session["id"].split("-")[0] / f"{session['id']}.js"
    if not path.exists():
        return []
    minutes = read_json_value(path.read_text(encoding="utf-8"), "registerMinutes(")
    if not minutes:
        raise SystemExit(f"{path.name} から会議録を読み取れませんでした")
    return [(voice["i"], voice["speaker"], voice["text"]) for voice in minutes["voices"]
            if "委員長" in voice.get("speaker", "")]


def minutes_references(item: dict, sessions_of, voices_of, years_of=None) -> list[dict]:
    """案件を、委員長が番号と件名を告げて採決・議題に供した発言のある委員会に結ぶ（議題名に番号が残らない会議）。
    sessions_of(年ID) は委員会の会議一覧、voices_of(会議) は（発言番号, 話者, 本文）の一覧、
    years_of(案件) は審査経過のない案件の年の候補（付託日から決める）。
    番号の後ろの同じ文に導入・採決の言葉があり、同じ発言に件名の頭があること。受理年が書かれていれば案件と同じであること。
    参考送付（付託されていない）と、決算特別委員会は結ばない。"""
    if item.get("status") == "参考送付":
        return []
    head = title_key(nfkc(item.get("title")))[:MINUTES_TITLE_HEAD]
    if len(head) < MINUTES_MIN_TITLE_HEAD:
        return []
    branch = item.get("branch")
    rows: list[dict] = []
    # 公式ページだけの案件は審査経過がなく年が分からないので、付託日からの年の候補（years_of）を使う
    year_ids = item.get("yearIds") or (years_of(item) if years_of else [])
    for year_id in year_ids:
        for session in sessions_of(year_id):
            if not session.get("hasFullText") or session.get("committee") in MINUTES_EXCLUDED_COMMITTEES:
                continue
            voices = voices_of(session)
            basis, index = BASIS_MINUTES_INTRO, minutes_voice_index(item, head, branch, voices)
            if index is None:
                # 件名を読み上げず、受理年つきの番号だけで進める発言（複数の案件をまとめて審査する会議）
                basis, index = BASIS_MINUTES_NUMBER, minutes_number_voice_index(item, branch, voices)
            if index is None:
                # 同一の内容の案件を一括で議題に供す発言（番号と件名は直前の見出しの一覧にある）
                basis, index = BASIS_MINUTES_GROUP, minutes_group_voice_index(item, head, branch, voices)
            if index is None:
                continue
            rows.append(minutes_row(year_id, session, index, basis))
    if not rows:
        # どの会議も発言だけでは結べない案件にかぎり、議事の見出しと直後の発言の組から結ぶ
        for year_id in year_ids:
            for session in sessions_of(year_id):
                if not session.get("hasFullText") or session.get("committee") in MINUTES_EXCLUDED_COMMITTEES:
                    continue
                index = minutes_heading_voice_index(item, branch, voices_of(session))
                if index is not None:
                    rows.append(minutes_row(year_id, session, index, BASIS_MINUTES_HEADING))
    rows.sort(key=lambda row: (row["dateIso"], row["sessionId"]))
    return rows


def minutes_row(year_id: str, session: dict, index: int, basis: str) -> dict:
    """会議録の発言から結んだ委員会審査の行。"""
    return {
        "yearId": year_id, "sessionId": session["id"], "committee": session.get("committee", ""),
        "date": session.get("date", ""), "dateIso": session.get("dateIso", ""), "status": session.get("status", ""),
        "topicId": "", "topicTitle": MINUTES_TOPIC_TITLE, "exchanges": 0,
        "voiceIndex": index, "basis": basis,
    }


def minutes_heading_voice_index(item: dict, branch, voices: list[tuple[int, str, str]]):
    """委員長の発言の区切り線より後ろ（次の議事の見出し）に受理年つきの番号と件名があり、
    直後の委員長の発言が、件名でその案件を名指しするか、見出しの項番を挙げて一括議題にして審査に入るとき、
    直後の発言番号を返す。無ければ None。"""
    def plain(value: object) -> str:
        return nfkc(value).translate(MINUTES_KANJI_DIGITS)

    head = title_key(plain(item.get("title")))[:MINUTES_TITLE_HEAD]
    if len(head) < MINUTES_MIN_TITLE_HEAD:
        return None
    chair = [voice for voice in voices if "委員長" in voice[1]]
    for (_, _, text), (next_index, _, next_text) in zip(chair, chair[1:]):
        body = nfkc(text)  # 番号を読むので、漢数字は件名の照合のときだけそろえる
        divider = MINUTES_DIVIDER_RE.search(body)
        if not divider:
            continue
        heading = body[divider.end():]
        for match in MINUTES_REFERENCE_RE.finditer(heading):
            era, year_text, kind, number, match_branch = match.groups()
            if (not era or kind != item["kind"] or int(number) != item["number"]
                    or (match_branch or None) != (branch or None)
                    or era_label(era, 1 if year_text == "元" else int(year_text)) != item.get("acceptedYear")):
                continue
            if not title_key(plain(heading[match.end():])).startswith(head):
                continue
            intro = MINUTES_DIVIDER_RE.split(nfkc(next_text))[0]
            listed = MINUTES_LIST_NUMBER_RE.search(heading[:match.start()])
            named = head in title_key(plain(intro)) or bool(
                listed and listed.group(0) in intro and MINUTES_GROUP_RE.search(intro))
            if named and MINUTES_VERB_RE.search(intro):
                return next_index
    return None


def minutes_voice_index(item: dict, head: str, branch, voices: list[tuple[int, str, str]]):
    """委員長の発言のうち、案件の番号の後ろに導入・採決の言葉が続き、件名の頭も同じ発言にある最初の発言番号。無ければ None。"""
    for index, speaker, text in voices:
        if "委員長" not in speaker:
            continue
        body = nfkc(text)
        divider = MINUTES_DIVIDER_RE.search(body)
        if divider:
            body = body[:divider.start()]  # 区切り線より後ろは次の議事の見出しで、この発言が告げた案件ではない
        if head not in title_key(body):
            continue
        for match in MINUTES_REFERENCE_RE.finditer(body):
            era, year_text, kind, number, match_branch = match.groups()
            if kind != item["kind"] or int(number) != item["number"] or (match_branch or None) != (branch or None):
                continue
            if era and era_label(era, 1 if year_text == "元" else int(year_text)) != item.get("acceptedYear"):
                continue
            sentence, follow = sentence_and_follow(body, match.end())
            if minutes_has_verb(sentence, item.get("title"), follow):
                return index
    return None


# 公式ページだけで審査経過のない案件は、公式の委員会採決日と同じ日の同名の委員会に結ぶ
BASIS_OFFICIAL_DATE = "公式サイトの委員会採決日と同じ日の同名の委員会（会議録の全文では番号と件名を確かめられていない）"
OFFICIAL_DATE_RE = re.compile(r"^(平成|令和)(元|\d{1,2})年(\d{1,2})月(\d{1,2})日")


def official_date_iso(value: object) -> str | None:
    """公式ページの和暦の日付（例:「令和8年9月24日」）を 2026-09-24 の形にする。読めなければ None。"""
    match = OFFICIAL_DATE_RE.match(nfkc(value))
    if not match:
        return None
    era, year_text, month, day = match.groups()
    year = ERA_BASE[era] + (1 if year_text == "元" else int(year_text))
    return f"{year}-{int(month):02d}-{int(day):02d}"


def official_date_references(item: dict, referred: str, sessions_on, voices_of, year_of) -> list[dict]:
    """公式ページだけの案件（定例会ごとの審査経過なし）を、公式の委員会採決日と同じ日の同名の委員会に結ぶ。
    sessions_on(日付) はその日の委員会の会議一覧、voices_of(会議) は委員長の発言、year_of(会議) は年ID。
    同じ日に同名の会議が1つに決まるときだけ結ぶ。会議録の全文に番号と件名が確かめられれば、その発言を根拠にする。
    参考送付（付託されていない）は結ばない。"""
    if item.get("history") or item.get("status") == "参考送付" or not referred:
        return []
    iso = official_date_iso((item.get("official") or {}).get("committeeVoteDate"))
    if not iso:
        return []
    found = [session for session in sessions_on(iso) if session.get("committee") == referred]
    if len(found) != 1:
        return []
    session = found[0]
    row = {
        "yearId": year_of(session), "sessionId": session["id"], "committee": session.get("committee", ""),
        "date": session.get("date", ""), "dateIso": session.get("dateIso", ""), "status": session.get("status", ""),
        "topicId": "", "topicTitle": MINUTES_TOPIC_TITLE, "exchanges": 0, "basis": BASIS_OFFICIAL_DATE,
    }
    head = title_key(nfkc(item.get("title")))[:MINUTES_TITLE_HEAD]
    if session.get("hasFullText") and len(head) >= MINUTES_MIN_TITLE_HEAD:
        index = minutes_voice_index(item, head, item.get("branch"), voices_of(session))
        if index is not None:
            row.update({"voiceIndex": index, "basis": BASIS_MINUTES_INTRO})
    return [row]


def minutes_number_voice_index(item: dict, branch, voices: list[tuple[int, str, str]]):
    """委員長の発言のうち、受理年つきの案件番号（例:「令和3年陳情第10号」）の後ろに導入・採決の言葉が続く最初の発言番号。
    件名は求めない（まとめて朗読したあとに番号だけで進める発言）。受理年が書かれていなければ結ばない。
    件名の中の言葉は導入とみなさない。発言末尾の次の議事の見出しは読まない。"""
    title = title_key(nfkc(item.get("title")))
    for index, speaker, text in voices:
        if "委員長" not in speaker:
            continue
        body = nfkc(text)
        divider = MINUTES_DIVIDER_RE.search(body)
        if divider:
            body = body[:divider.start()]
        for match in MINUTES_REFERENCE_RE.finditer(body):
            era, year_text, kind, number, match_branch = match.groups()
            if not era or kind != item["kind"] or int(number) != item["number"] or (match_branch or None) != (branch or None):
                continue
            if era_label(era, 1 if year_text == "元" else int(year_text)) != item.get("acceptedYear"):
                continue
            sentence, follow = sentence_and_follow(body, match.end())
            if any(verb.group(0) not in title for verb in MINUTES_VERB_RE.finditer(sentence)):
                return index
    return None


def minutes_group_voice_index(item: dict, head: str, branch, voices: list[tuple[int, str, str]]):
    """同一の内容の請願・陳情をまとめて一括で議題に供した委員長の発言番号。無ければ None。
    その発言に「同一」と「一括して議題」があり、案件の受理年つきの番号と件名の頭が、
    直前の委員長の発言の末尾（次の議事の見出し）かその発言の中に並んでいること。
    「(1)、(2)、(5)を一括」のように一部だけまとめる発言は、「同一」の言葉が無いので結ばない。"""
    previous_tail = ""
    for index, speaker, text in voices:
        if "委員長" not in speaker:
            continue
        body = nfkc(text)
        divider = MINUTES_DIVIDER_RE.search(body)
        own = body[:divider.start()] if divider else body
        if MINUTES_GROUP_RE.search(own) and MINUTES_SAME_RE.search(own):
            scope = previous_tail + own
            if head in title_key(scope) and _lists_number(item, branch, scope):
                return index
        last = MINUTES_DIVIDER_RE.findall(body) and body[[m.end() for m in MINUTES_DIVIDER_RE.finditer(body)][-1]:]
        previous_tail = last or ""
    return None


def _lists_number(item: dict, branch, text: str) -> bool:
    """文の中に、案件の受理年つきの番号（例:「平成19年請願第10号」「平成21年度請願第25号」）があるか。"""
    for match in MINUTES_REFERENCE_RE.finditer(text):
        era, year_text, kind, number, match_branch = match.groups()
        if (era and kind == item["kind"] and int(number) == item["number"] and (match_branch or None) == (branch or None)
                and era_label(era, 1 if year_text == "元" else int(year_text)) == item.get("acceptedYear")):
            return True
    return False


def sentence_and_follow(body: str, end: int) -> tuple[str, str]:
    """番号の直後から句点までの文と、その次の文を返す（次の文が無ければ空）。"""
    rest = body[end:end + MINUTES_WINDOW * 2]
    parts = rest.split("。")
    return parts[0][:MINUTES_WINDOW], parts[1] if len(parts) > 1 else ""


def minutes_has_verb(sentence: str, title: object, follow: str = "") -> bool:
    """番号の後ろの文に、導入・採決の言葉があるか。件名の中の言葉（「説明を求める陳情」など）は数えない。
    件名の終わりが文の中に見つかれば、その後ろだけを調べる。見つからなければ、件名に出にくい言葉だけで調べる。
    文が件名で終わっていて導入の言葉が無いとき、次の文が「本件は…」と同じ案件を指して述べていればそちらを見る。"""
    if _sentence_has_verb(sentence, title):
        return True
    return bool(MINUTES_FOLLOW_RE.match(follow) and MINUTES_VERB_RE.search(follow))


def _sentence_has_verb(sentence: str, title: object) -> bool:
    kept = [(i, ch) for i, ch in enumerate(sentence) if title_key(ch)]  # 読点・かっこを除いた文字と、元の位置
    flat = "".join(ch for _, ch in kept)
    wanted = title_key(nfkc(title))
    position = flat.find(wanted) if wanted else -1
    if position >= 0:
        tail = sentence[kept[position + len(wanted) - 1][0] + 1:]
        return bool(MINUTES_VERB_RE.search(tail))
    return bool(MINUTES_STRICT_VERB_RE.search(sentence))


def load_official() -> list[dict]:
    """公式サイトから取得した情報（scripts/fetch_petitions.py の出力）を読む。

    ファイルが無い場合は空で返す。GitHub Actions で収集する前でも、年データだけで
    台帳を作れるようにするため。
    """
    if not OFFICIAL_PATH.exists():
        return []
    items: list[dict] = []
    for line in OFFICIAL_PATH.read_text(encoding="utf-8").splitlines():
        stripped = line.strip().rstrip(",")
        if stripped.startswith("{") and stripped.endswith("}"):
            try:
                items.append(json.loads(stripped))
            except json.JSONDecodeError:
                continue
    return items


def official_by_key(official: list[dict]) -> dict[str, dict]:
    return {
        petition_key(item["era"], item["eraYear"], item["kind"], item["number"], item["branch"]): item
        for item in official
    }


def resolve_era_from_official(records: list[dict], official: list[dict]) -> int:
    """元号年が欠けた行を、公式ページの一覧と件名が一致する場合に補う。

    公式ページは受理番号と件名を並べて掲載しているため、委員会会議録より確実。
    """
    by_kind_number: dict[tuple[str, int, str | None], list[dict]] = {}
    for item in official:
        by_kind_number.setdefault((item["kind"], item["number"], item["branch"]), []).append(item)

    resolved = 0
    for record in records:
        if record["era"]:
            continue
        candidates = by_kind_number.get((record["kind"], record["number"], record["branch"]), [])
        key = title_key(record["title"])
        matched = [item for item in candidates if title_key(item.get("title", "")) == key]
        if len(matched) != 1:
            # 件名が完全一致しない場合は、先頭12文字での一致まで許す（表記ゆれ対策）
            matched = [
                item for item in candidates
                if key[:12] and title_key(item.get("title", "")).startswith(key[:12])
            ]
        if len({(item["era"], item["eraYear"]) for item in matched}) != 1:
            continue
        record["era"] = matched[0]["era"]
        record["eraYear"] = matched[0]["eraYear"]
        record["note"] = " ".join(filter(None, [
            record.get("note", ""),
            "受理年は公式ページの一覧から補いました。",
        ])).strip()
        resolved += 1
    return resolved


def resolve_missing_era(records: list[dict], references: list[dict]) -> int:
    """元号年が欠けた行を、委員会の議題名から一意に決まる場合だけ補う。"""
    by_kind_number: dict[tuple[str, int, str | None], list[dict]] = {}
    for reference in references:
        by_kind_number.setdefault(
            (reference["kind"], reference["number"], reference["branch"]), []
        ).append(reference)

    resolved = 0
    for record in records:
        if record["era"]:
            continue
        candidates = by_kind_number.get((record["kind"], record["number"], record["branch"]), [])
        eras = {(item["era"], item["eraYear"]) for item in candidates}
        if len(eras) == 1:
            era, year_number = next(iter(eras))
        else:
            # 複数の年に同じ番号がある場合は、件名が一致する議題だけを見る。
            key = title_key(record["title"])[:12]
            narrowed = {
                (item["era"], item["eraYear"])
                for item in candidates
                if key and key in title_key(item["topicTitle"])
            }
            if len(narrowed) != 1:
                continue
            era, year_number = next(iter(narrowed))
        record["era"] = era
        record["eraYear"] = year_number
        record["note"] = " ".join(filter(None, [
            record.get("note", ""),
            "受理年は委員会会議録の議題名から補いました。",
        ])).strip()
        resolved += 1
    return resolved


def build_meetings(records: list[dict]) -> "OrderedDict[str, dict]":
    """定例会の表示名と公式リンクの一覧を作る。

    会期で共通の公式資料だけを集約する。会議録は案件ごとに違うので、
    ここには入れず build_items で審査経過に持たせる。
    """
    meetings: "OrderedDict[str, dict]" = OrderedDict()
    for record in sorted(records, key=lambda r: (r["yearId"], r["meetingOrder"])):
        common = [link for link in record["links"] if link.get("type") != "minutes"]
        meeting = meetings.get(record["meetingId"])
        if meeting is None:
            meetings[record["meetingId"]] = {
                "yearId": record["yearId"],
                "yearLabel": record["yearLabel"],
                "name": record["meetingName"],
                "links": common,
            }
        else:
            links = {link["url"]: link for link in meeting["links"]}
            for link in common:
                links.setdefault(link["url"], link)
            meeting["links"] = list(links.values())
    return meetings


OFFICIAL_FIELDS = (
    "committee", "receivedDate", "receivedDateIso", "referredDate",
    "committeeVoteDate", "plenaryVoteDate", "committeeResult", "plenaryResult", "note",
    "reference",
)


def is_subsequence(short: str, long: str) -> bool:
    """`short` の文字が `long` に同じ順で現れるか（略称と正式名称の照合用）。"""
    position = 0
    for char in short:
        position = long.find(char, position)
        if position < 0:
            return False
        position += 1
    return True


def build_committee_names(references: list[dict]) -> dict[str, str]:
    """公式ページの略称を、会議録に出てくる正式な委員会名へ対応づける表を作る。

    公式ページの付託委員会は「行革」「議運」「オリパラ」のような略称で、
    会議録側は「行財政改革特別委員会」「議会運営委員会」のような正式名称。
    会議録に実在する名前だけを候補にし、略称の文字が同じ順で現れる名前が
    1つに定まるときだけ対応づける（推測で名前を作らない）。
    """
    full_names = sorted({r["committee"] for r in references if r.get("committee")})
    mapping: dict[str, str] = {}
    for name in full_names:
        mapping[name] = name
    return mapping


def committee_name(value: str, known: dict[str, str] | None = None,
                   others: dict[str, str] | None = None) -> str:
    """公式ページの表記（例:「文教」）を委員会名（例:「文教委員会」）にそろえる。

    known（議題名に受理番号がある委員会）で1つに決まらないときだけ、others（収録した全委員会）を見る。
    先に全委員会を見ると「行革」のように候補が増えて、決まっていた名前が決まらなくなる。
    """
    value = (value or "").strip()
    if not value:
        return ""
    for table in (known, others):
        if not table:
            continue
        if value in table:
            return table[value]
        matches = [name for name in table if is_subsequence(value, name)]
        if len(matches) == 1:
            return matches[0]
    return value if value.endswith("委員会") else f"{value}委員会"


def official_block(item: dict) -> dict:
    """公式ページ由来の項目だけを取り出す（空の項目は落とす）。"""
    block = {field: item.get(field, "") for field in OFFICIAL_FIELDS if item.get(field)}
    if item.get("sourceUrl"):
        block["url"] = item["sourceUrl"]
    return block


def committee_row(c: dict) -> dict:
    """台帳に書く委員会審査の行。会議録の発言から結んだ行は、根拠と発言番号（あれば）を持つ。"""
    return {
        **({"voiceIndex": c["voiceIndex"]} if "voiceIndex" in c else {}),
        **({"basis": c["basis"]} if "basis" in c else {}),
        "yearId": c["yearId"],
        "sessionId": c["sessionId"],
        "committee": c["committee"],
        "date": c["date"],
        "dateIso": c["dateIso"],
        "status": c["status"],
        "topicId": c["topicId"],
        "topicTitle": c["topicTitle"],
        "exchanges": c["exchanges"],
    }


def build_items(records: list[dict], references: list[dict], official: list[dict], minutes_lookup=None,
                official_lookup=None, all_committees: dict[str, str] | None = None) -> list[dict]:
    """受理番号で名寄せし、審査経過・委員会審査・公式ページの情報を持つ一覧にする。"""
    references_by_key: dict[str, list[dict]] = {}
    for reference in references:
        references_by_key.setdefault(reference["key"], []).append(reference)
    official_index = official_by_key(official)
    known_committees = build_committee_names(references)

    grouped: "OrderedDict[str, dict]" = OrderedDict()
    for record in records:
        if record["era"]:
            key = petition_key(record["era"], record["eraYear"], record["kind"], record["number"], record["branch"])
            item_id = petition_id(record["era"], record["eraYear"], record["kind"], record["number"], record["branch"])
            label = number_label(record["era"], record["eraYear"], record["kind"], record["number"], record["branch"])
            accepted_year = era_label(record["era"], record["eraYear"])
            sort_year = western_year(record["era"], record["eraYear"])
        else:
            # 受理年が確定しない行は、種別・番号・件名が完全に一致するものだけまとめる。
            key = f"未確定-{record['kind']}-{record['number']}-{title_key(record['title'])}"
            item_id = f"p-x-{record['yearId']}-{KIND_PREFIX[record['kind']]}{record['number']}"
            label = f"{record['kind']}第{record['number']}号"
            accepted_year = ""
            sort_year = 0

        item = grouped.get(key)
        if item is None:
            item = {
                "id": item_id,
                "key": key,
                "kind": record["kind"],
                "number": record["number"],
                "branch": record["branch"],
                "acceptedYear": accepted_year,
                "numberLabel": label,
                "sortYear": sort_year,
                "title": record["title"],
                "history": [],
                "committees": [],
                "notes": [],
            }
            grouped[key] = item
        if record["note"] and record["note"] not in item["notes"]:
            item["notes"].append(record["note"])
        item["history"].append({
            "yearId": record["yearId"],
            "meetingId": record["meetingId"],
            "meetingName": record["meetingName"],
            "meetingOrder": record["meetingOrder"],
            "title": record["title"],
            "result": record["result"],
            # 会議録はその案件の議事を指すので、定例会ではなく審査経過の側に持つ
            "links": [link for link in record.get("links") or [] if link.get("type") == "minutes"],
        })

    # id の重複（受理年が確定しない行）に連番を振る
    used_ids: dict[str, int] = {}
    for item in grouped.values():
        base_id = item["id"]
        count = used_ids.get(base_id, 0)
        used_ids[base_id] = count + 1
        if count:
            item["id"] = f"{base_id}-{count + 1}"

    # 会期別の年データに審査経過がなく、公式ページの一覧にある案件を足す
    known_keys = set(grouped.keys())
    for item in official:
        key = petition_key(item["era"], item["eraYear"], item["kind"], item["number"], item["branch"])
        if key in known_keys:
            continue
        grouped[key] = {
            "id": petition_id(item["era"], item["eraYear"], item["kind"], item["number"], item["branch"]),
            "key": key,
            "kind": item["kind"],
            "number": item["number"],
            "branch": item["branch"],
            "acceptedYear": era_label(item["era"], item["eraYear"]),
            "numberLabel": number_label(item["era"], item["eraYear"], item["kind"], item["number"], item["branch"]),
            "sortYear": western_year(item["era"], item["eraYear"]),
            "title": item.get("title", ""),
            "history": [],
            "committees": [],
            # 参考送付は審査自体が無いので「未収録」とは書かない
            "notes": ["この案件は公式ページの一覧から収録しています。"
                      + ("" if item.get("reference") else "定例会ごとの審査経過は未収録です。")],
        }

    for item in grouped.values():
        item["history"].sort(key=lambda h: (h["yearId"], h["meetingOrder"]))
        official_item = official_index.get(item.get("key", ""))
        if official_item:
            item["official"] = official_block(official_item)
            abbreviation = item["official"].get("committee", "")
            full_name = committee_name(abbreviation, known_committees, all_committees)
            if full_name != committee_name(abbreviation, known_committees):
                # 略称に「委員会」を付けても正しい名前にならないときだけ、画面用の正式名を持つ
                item["official"]["committeeName"] = full_name
            if not item["title"]:
                item["title"] = official_item.get("title", "")
        if not item["history"]:
            # 公式ページだけの案件。定例会ごとの記録がないため、公式の議決結果を使う。
            official_data = item.get("official", {})
            item["firstYearId"] = ""
            item["firstMeetingId"] = ""
            item["firstMeetingLabel"] = official_data.get("referredDate", "") or "公式ページのみ"
            item["latestMeetingLabel"] = official_data.get("plenaryVoteDate", "") or "公式ページのみ"
            item["latestResult"] = official_data.get("plenaryResult") or official_data.get("committeeResult") or ""
            item["status"] = result_status(item["latestResult"], official_data.get("reference", False))
            item["meetingCount"] = 0
            item["yearIds"] = []
            referred = committee_name(official_data.get("committee", ""), known_committees, all_committees)
            item["committeeNames"] = [referred] if referred else []
            if official_lookup is not None:
                item["committees"] = [committee_row(c) for c in official_lookup(item, referred)]
            if not item["committees"] and minutes_lookup is not None:
                # 採決日が無い（継続審査など）案件は、付託日以降の委員会の会議録で番号と件名から結ぶ
                item["committees"] = [committee_row(c) for c in minutes_lookup(item)]
                if item["committees"]:
                    # 公式ページの委員会名は略称のことがあるので、会議録の正式な委員会名に置き換える
                    item["committeeNames"] = sorted({row["committee"] for row in item["committees"] if row["committee"]})
            item["exchangeCount"] = 0
            item.pop("key", None)
            continue
        first = item["history"][0]
        last = item["history"][-1]
        # 件名は最初に付託された定例会の表記を採る（公式ページの表記ゆれ対策）
        item["title"] = first["title"] or item["title"] or ""
        item["firstYearId"] = first["yearId"]
        item["firstMeetingId"] = first["meetingId"]
        item["firstMeetingLabel"] = first["meetingName"]
        item["latestResult"] = last["result"]
        item["latestMeetingLabel"] = last["meetingName"]
        official_data = item.get("official", {})
        plenary_result = official_data.get("plenaryResult", "")
        if result_status(last["result"]) == "継続審査" and result_status(plenary_result) == "審議未了":
            # 会期での継続審査は履歴に残し、案件全体には公式一覧の結末を使う。
            item["latestResult"] = plenary_result
            item["latestResultSourceLabel"] = official_data.get("plenaryVoteDate") or "公式一覧"
        elif not item["latestResult"]:
            # 年データの取り込みで議決結果が欠けている行は、公式ページの結果で補う
            fallback = plenary_result or official_data.get("committeeResult") or ""
            if fallback:
                item["latestResult"] = fallback
                item["notes"] = [
                    note for note in item["notes"]
                    if "議決結果は未収録" not in note
                ] + ["議決結果は公式ページの一覧から補いました。"]
        item["status"] = result_status(
            item["latestResult"], item.get("official", {}).get("reference", False)
        )
        item["meetingCount"] = len(item["history"])
        item["yearIds"] = sorted({entry["yearId"] for entry in item["history"]})
        # 定例会の名前と公式資料は meetings 表から引く。件名が定例会ごとに違う場合だけ残す。
        item["history"] = [{
            "meetingId": entry["meetingId"],
            "result": entry["result"],
            **({"title": entry["title"]} if entry["title"] and entry["title"] != item["title"] else {}),
            **({"links": entry["links"]} if entry["links"] else {}),
        } for entry in item["history"]]

        committees = references_by_key.get(item["key"], [])
        if not committees and minutes_lookup is not None:
            committees = minutes_lookup(item)  # 議題名で結べない案件は、委員長の導入・採決の発言から結ぶ
        committees = sorted(committees, key=lambda c: (c.get("dateIso") or "", c.get("committee") or ""))
        item["committees"] = [committee_row(c) for c in committees]
        # 委員会名は、会議録で質疑が見つかった委員会と、公式ページの付託先を合わせる
        names = {c["committee"] for c in committees if c.get("committee")}
        referred = committee_name(item.get("official", {}).get("committee", ""), known_committees, all_committees)
        if referred:
            names.add(referred)
        item["committeeNames"] = sorted(names)
        item["exchangeCount"] = sum(c["exchanges"] for c in committees)
        item.pop("key", None)

    items = list(grouped.values())
    items.sort(key=lambda item: (
        -item["sortYear"],
        0 if item["kind"] == "請願" else 1,
        item["number"],
        item["branch"] or "",
    ))
    return items


def js_payload(items: list[dict], meetings: dict, summary: dict) -> str:
    dumps = lambda value: json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    lines = [
        "// 品川区議会DB 請願・陳情の台帳（scripts/prepare_petitions.py で生成）",
        "window.SHINAGAWA_PETITIONS = {",
        f"  generatedAt: {dumps(summary['generatedAt'])},",
        f"  summary: {dumps(summary)},",
        f"  meetings: {dumps(meetings)},",
        "  items: [",
    ]
    lines += [f"    {dumps(item)}," for item in items]
    lines += ["  ]", "};", ""]
    return "\n".join(lines)


def ledger_markdown(summary: dict, items: list[dict], meetings: dict, dropped: list[dict]) -> str:
    lines = [
        "# 請願・陳情データの収録状況",
        "",
        "`scripts/prepare_petitions.py` が `data/petitions.js` を生成したときの記録です。",
        "リポジトリ内の年データ、委員会データ、公式の審議状況から取得済みの一覧を使っています。",
        "",
        f"- 生成日: {summary['generatedAt']}",
        f"- 収録案件数: {summary['itemCount']}件（延べ審査 {summary['recordCount']}件）",
        f"- 委員会審査を紐付けられた案件: {summary['withCommittee']}件",
        f"- 受理年を委員会会議録から補った行: {summary['eraResolved']}件",
        f"- 受理年が未確定の案件: {summary['unresolvedItems']}件",
        f"- 取り込めなかった行: {len(dropped)}件",
        "",
        "## 年ごとの件数",
        "",
        "| 年 | 延べ審査件数 |",
        "|---|---|",
    ]
    for year_id, count in summary["recordsByYear"].items():
        lines.append(f"| {year_id} | {count} |")
    lines += [
        "",
        "## 議決結果の内訳（最新の審査時点）",
        "",
        "| 結果 | 件数 |",
        "|---|---|",
    ]
    for result, count in summary["resultCounts"].items():
        lines.append(f"| {result or '未収録'} | {count} |")

    unresolved = [item for item in items if not item["acceptedYear"]]
    if unresolved:
        lines += [
            "",
            "## 受理年が未確定の案件",
            "",
            "公式ページの取り込み時に受理番号の列がずれており、委員会会議録の議題名からも",
            "受理年を一意に決められなかったものです。番号と件名はそのまま掲載しています。",
            "",
            "| 番号 | 件名 | 定例会 |",
            "|---|---|---|",
        ]
        for item in unresolved:
            names = " / ".join(
                meetings.get(entry["meetingId"], {}).get("name", entry["meetingId"])
                for entry in item["history"]
            )
            lines.append(f"| {item['numberLabel']} | {item['title']} | {names} |")

    if dropped:
        lines += ["", "## 取り込めなかった行", "", "| 理由 | 件名 |", "|---|---|"]
        for entry in dropped:
            lines.append(f"| {entry['reason']} | {(entry['record'].get('title') or '')[:60]} |")

    lines += [
        "",
        "## 残っている作業（公式サイトへ接続できる環境で実施）",
        "",
        "| 残作業 | 参照先 |",
        "|---|---|",
        "| 受理日・付託委員会の不足分を照合 | https://gikai.city.shinagawa.tokyo.jp/katsudou/petition |",
        "| 議決結果が未収録の案件と、年データで審査経過を確認できない会期の照合 | 各定例会の公式資料と正式会議録 |",
        "",
        "必要なドメイン: `gikai.city.shinagawa.tokyo.jp` / `kaigiroku.city.shinagawa.tokyo.jp`",
        "",
    ]

    return "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="ファイルを書かずに件数だけ表示する")
    args = parser.parse_args()

    site = load_site()
    official = load_official()
    records: list[dict] = []
    references: list[dict] = []
    dropped: list[dict] = []
    records_by_year: "OrderedDict[str, int]" = OrderedDict()

    for meta in site["years"]:
        if not meta.get("available"):
            continue
        year = load_year(meta)
        year_records, year_dropped = normalize_records(meta, year)
        year_references = collect_committee_references(meta["id"])
        resolve_missing_era(year_records, year_references)
        records.extend(year_records)
        references.extend(year_references)
        dropped.extend(year_dropped)
        if year_records:
            records_by_year[meta["id"]] = len(year_records)

    # 年をまたぐ継続審査があるため、年内で決まらなかった行は全年の参照でもう一度試す。
    era_resolved = sum(1 for record in records if "受理年は委員会会議録" in (record.get("note") or ""))
    era_resolved += resolve_missing_era(records, references)
    # 公式ページの一覧があれば、そちらでも受理年の補完を試みる（委員会会議録より確実）
    era_resolved += resolve_era_from_official(records, official)

    meetings = build_meetings(records)
    sessions_cache: dict[str, list[dict]] = {}

    def sessions_of(year_id: str) -> list[dict]:
        if year_id not in sessions_cache:
            sessions_cache[year_id] = load_committee_sessions(year_id)
        return sessions_cache[year_id]

    sessions_by_date: dict[str, list[dict]] = {}
    year_by_session: dict[str, str] = {}
    for meta in site["years"]:
        for session in sessions_of(meta["id"]):
            sessions_by_date.setdefault(session.get("dateIso", ""), []).append(session)
            year_by_session[session["id"]] = meta["id"]

    def years_after_referral(item: dict) -> list[str]:
        """審査経過のない案件の年の候補。公式ページの付託日（無ければ受付日）から1年半以内の委員会がある年。"""
        official_data = item.get("official") or {}
        start = official_date_iso(official_data.get("referredDate") or official_data.get("receivedDate"))
        if not start:
            return []
        end = (date.fromisoformat(start) + timedelta(days=550)).isoformat()
        return [meta["id"] for meta in site["years"]
                if any(start <= session.get("dateIso", "") <= end for session in sessions_of(meta["id"]))]

    items = build_items(
        records, references, official,
        minutes_lookup=lambda item: minutes_references(item, sessions_of, load_chair_voices, years_after_referral),
        official_lookup=lambda item, referred: official_date_references(
            item, referred, lambda iso: sessions_by_date.get(iso, []), load_chair_voices,
            lambda session: year_by_session[session["id"]]),
        all_committees={session["committee"]: session["committee"]
                        for sessions in sessions_by_date.values() for session in sessions if session.get("committee")})

    result_counts: "OrderedDict[str, int]" = OrderedDict()
    for item in items:
        result_counts[item["latestResult"]] = result_counts.get(item["latestResult"], 0) + 1
    summary = {
        "generatedAt": date.today().isoformat(),
        "itemCount": len(items),
        "recordCount": len(records),
        "withCommittee": sum(1 for item in items if item["committees"]),
        "eraResolved": era_resolved,
        "unresolvedItems": sum(1 for item in items if not item["acceptedYear"]),
        "withOfficial": sum(1 for item in items if item.get("official")),
        "officialOnlyItems": sum(1 for item in items if not item["history"]),
        "recordsByYear": records_by_year,
        "resultCounts": result_counts,
        "yearsCovered": sorted(records_by_year.keys(), reverse=True),
    }

    print(f"案件 {summary['itemCount']}件 / 延べ審査 {summary['recordCount']}件")
    print(f"委員会審査あり {summary['withCommittee']}件 / 受理年未確定 {summary['unresolvedItems']}件")
    print(f"取り込めなかった行 {len(dropped)}件")
    if args.dry_run:
        return

    OUT_PATH.write_text(js_payload(items, meetings, summary), encoding="utf-8")
    LEDGER_PATH.write_text(ledger_markdown(summary, items, meetings, dropped), encoding="utf-8")
    print(f"書き出し: {OUT_PATH.relative_to(ROOT)} / {LEDGER_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
