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
- 議案番号が無く、番号を確実に決められない議案（ただし平成13・14年の決算は、議案番号が元から無い認定で、
  決算をまとめて審査した同じ年の決算特別委員会の全会議に、根拠を区別してつなぐ）
  （平成15〜25年の議案は番号が収録されていない。同じ会議の本会議の会議録に「第○号議案 件名」があり、
  提出者も一致し、一対一で決まるものだけ、番号を復元して上の根拠に乗せる）

使い方:
    python3 scripts/prepare_bill_relations.py          # data/bill-relations.js を書く
    python3 scripts/prepare_bill_relations.py --check  # 書かずに、今のファイルと一致するか確かめる
"""

from __future__ import annotations

import argparse
import bisect
import json
import re
import shutil
import subprocess
import sys
import unicodedata
from datetime import date
from pathlib import Path
from typing import NamedTuple, Optional

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scripts import prepare_petitions as pp  # noqa: E402
from scripts.prepare_petitions import load_committee_sessions, read_json_value  # noqa: E402,F401

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OUT_PATH = DATA / "bill-relations.js"
SEARCH_PATH = DATA / "bill-search.js"

BASIS_TOPIC_NUMBER = "委員会の議題名に議案番号あり"
BASIS_SAME_TOPIC = "同じ議題で審査"
BASIS_SETTLEMENT = "同じ年の決算特別委員会（決算をまとめて審査。この決算だけの審査ではない）"
SETTLEMENT_COMMITTEE = "決算特別委員会"
SETTLEMENT_TOPIC_TITLE = "決算全体の審査"
BASIS_RECOVERED_NUMBER = "委員会の議題名に議案番号あり（番号は同じ会議の本会議の会議録で件名と対応）"
BASIS_MINUTES_INTRO = "委員長の導入・採決の発言に議案番号と件名あり（議題名には番号が残っていない会議）"
MINUTES_INTRO_TOPIC_TITLE = "議案の審査（会議録の発言から）"
BASIS_MINUTES_UNEI = "議会運営委員会が議員提出議案の扱い・案文を協議（委員長の発言に件名と決定の言葉あり。付託された審査ではない）"
UNEI_COMMITTEE = "議会運営委員会"
UNEI_TOPIC_TITLE = "議員提出議案の協議（会議録の発言から）"
BASIS_MINUTES_HEADING = "会議録の議事の見出しに議案番号と件名あり（議題名には番号が残っておらず、導入の発言も拾えない会議）"
# 議事日程の説明（議会運営委員会）や決算の審査（決算特別委員会）は、議案ごとの審査ではない
INTRO_EXCLUDED_COMMITTEES = ("議会運営委員会", "決算特別委員会")

BASIS_DRAFT_INTRO = "校正原稿の委員長の導入発言に議案番号と件名あり（議題名には先頭の議案しか載っていない）"
# 令和8年第3回定例会の委員会（校正原稿PDF。全文ファイルが無い）は、一括議題や審査順を変えた議案の番号が、議題名に載らない。
# 公式の校正原稿で委員長が「次に、⑷第１０１号議案および⑻第１０５号議案…を議題に供します」と告げているのを読んで、
# 発言がどの議題（会議ID, 議題ID）に入っているかを、議題の発言の内容と照らして決めた。校正原稿が正式会議録に置き換わったら、
# 議題名・発言の全文から結べるので、この表は要らなくなる（test が、表の会議・議題・議案が今のデータに在ることを確かめる）。
# ・厚生委員会 2026.09.24ko.pdf：第101・105号（⑷⑻の一括）、第84号（⑼ 補正予算の厚生委員会所管分。陳情の審査順を入れ替える前に審査）
# ・文教委員会 2026.09.24bu.pdf：第87〜90号（⑵〜⑸の一括。第91号の直後に審査）
# ・総務委員会 2026.09.24so.pdf：第93・94号（⑵⑶の一括。第92号の直後に審査）
DRAFT_INTRO_BILLS: dict[tuple[str, str], tuple[BILL_KEY, ...]] = {
    ("r08-20260924-7", "topic-03"): (("区長提出", 101), ("区長提出", 105), ("区長提出", 84)),
    ("r08-20260924-9", "topic-02"): tuple(("区長提出", number) for number in (87, 88, 89, 90)),
    ("r08-20260924-5", "topic-01"): (("区長提出", 93), ("区長提出", 94)),
}

TABLE_BASIS_SUFFIX = "（番号は本会議の会議録の件名・説明と照らした対応表による）"


class TableRow(NamedTuple):
    key: tuple[str, int]
    evidence: str  # 本会議で番号の直後に述べられる、その議案だけの語（test が会議録と突き合わせる）
    committee_title: str = ""  # 委員長が読み上げた件名が、収録の件名と違うときの読み


def _mayor(number: int, evidence: str, committee_title: str = "") -> TableRow:
    return TableRow(("区長提出", number), evidence, committee_title)


_CARE_INSURANCE = "品川区介護保険制度に関する条例の一部を改正する条例"
# 規則では番号を決められない議案の対応表。議案ID → 番号と根拠。1件ずつ本会議の会議録の説明を読んで決めた。
# 同じ件名の議案が並ぶ会議（指定管理者・専決処分・補正予算・条例改正）と、収録の件名が会議録と違う議案、
# 委員長が年度を「第20年度」と読み違えて記録された議案。規則を増やすより、取り違えが起きにくい。
MINUTES_NUMBER_BILLS: dict[str, TableRow] = {
    "h24-4t:record-n6b8y9": _mayor(83, "都知事選挙"),
    "h24-4t:record-5xt70m": _mayor(85, "区民住宅の明渡し"),
    "h23-4t:record-76lcr2": _mayor(68, "区営住宅全13施設"),
    "h23-4t:record-1gd9me7": _mayor(69, "区民住宅のうちファミー"),
    "h22-1t:record-7zopqu": _mayor(40, "区民住宅の明け渡し"),
    "h22-1t:record-1findib": _mayor(41, "土地収用事件"),
    "h21-1t:record-72hvkr": _mayor(3, "7億1,774万1,000円"),
    "h21-1t:record-raqlmg": _mayor(48, "定額給付金"),
    "h21-1t:record-xgnbiv": _mayor(5, "老人保健医療特別会計補正予算", "第20年度品川区老人保健医療特別会計補正予算"),
    "h20-1t:record-10bg5di": _mayor(3, "老人保健医療特別会計補正予算", "第19年度品川区老人保健医療特別会計補正予算"),
    "h18-1t:record-5trd0t": _mayor(21, "基礎賦課額の保険料率"),
    "h18-1t:record-nr3fdr": _mayor(43, "公的年金控除"),
    "h18-3t:record-kp16l9": _mayor(70, "廃止および認定"),
    "h18-3t:record-x443zn": _mayor(71, "道路線の廃止について"),
    "h17-4t:record-gqx9mc": _mayor(101, "品川区営住宅の管理"),
    "h16-1t:record-4d492t": _mayor(31, "心身障害者福祉会館"),
    "h16-1t:record-1u9j0dn": _mayor(32, "ぷりすくーる西五反田"),
    "h23-2t:record-1axhs46": _mayor(44, "清水台小学校", "清水台小学校(2)棟)改築その他工事請負契約"),
    "h18-2t:record-1kpcb7n": _mayor(55, "品川区立幼稚園条例", "品川区立幼稚園条例の一部を改正する条例"),
    "h15-1t:record-12zesyv": _mayor(14, "歩行喫煙", "品川区歩行喫煙および吸い殻・空き缶等の投げ捨ての防止に関する条例"),
    "h15-1t:record-ccwaqq": _mayor(16, "品川区手数料条例", "品川区手数料条例の一部を改正する条例"),
    "h15-1t:record-upv0bp": _mayor(17, "本人確認", "品川区証明書の交付、届出等に係る本人確認に関する条例"),
    "h15-1t:record-ztl17y": _mayor(20, "保険料率", _CARE_INSURANCE),
    "h15-1t:record-nws65h": TableRow(("議員提出", 2), "品川区介護保険制度", _CARE_INSURANCE),
}


def match_title(bill: dict) -> object:
    """委員長の発言と照合する件名。対応表に委員長の読みがあれば、それを使う。"""
    row = MINUTES_NUMBER_BILLS.get(bill_id(bill))
    return row.committee_title if row and row.committee_title else bill.get("title")


# 議題名の中の議案番号。「議員提出第４号議案」と「第４号議案」は別の議案なので、前置きで区別する。
# 「第１９号・第２１号議案」のように、末尾にだけ「議案」が付く併記もある。末尾が「議案」で終わる並びだけを拾う
# （「令和８年請願第１号・第２号」のような請願・陳情の並びは「議案」で終わらないので拾わない）
# 議題名に「第９２議案」のように「号」が抜けているものがある（令和8年9月の総務委員会）ので、号は省けるものとして読む
BILL_RUN_RE = re.compile(r"((?:議員提出)?第\d{1,3}号?(?:[・、](?:議員提出)?第\d{1,3}号?)*)議案")
BILL_TOKEN_RE = re.compile(r"(議員提出)?第(\d{1,3})号?")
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
BILL_LOST_PREFIX_RE = re.compile(r"^の(\d{1,3})号議案")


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
    # 議題名の頭が切れて「の８４号議案、…」と「第」が欠けているもの（平成19年の文教委員会）。頭にあるときだけ読む
    lost = BILL_LOST_PREFIX_RE.match(text)
    if lost:
        found.add(("区長提出", int(lost.group(1))))
    return found


def bill_key(bill: dict) -> Optional[BILL_KEY]:
    """議案の番号（「第108号 議案」など）を（提出者の区分, 番号）にする。番号が無ければ None。
    区分は、番号に「議員提出」が付いていればそれ、無ければ提出者の欄で決める
    （令和元年第1回臨時会の議員提出第3号議案は、番号が「第3号 議案」とだけ書かれている）。"""
    # 令和8年第1回臨時会は、番号が「第56号」とだけ書かれている（件名の頭に「第56号」が付く）
    match = re.fullmatch(r"(議員提出)?第(\d{1,3})号(?:議案)?", compact(str(bill.get("number", ""))))
    if not match:
        return None
    return ("議員提出" if match.group(1) else proposer_kind(bill), int(match.group(2)))


def js_normalize(value: object) -> str:
    """画面（civic-data.js の normalize）と同じ。NFKC にして空白を除き、小文字にする。"""
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", "" if value is None else str(value))).lower()


def js_key_for(text: str) -> str:
    """画面（civic-data.js の keyFor）と同じ FNV-1a ハッシュ。36進で返す。"""
    value = 2166136261
    for char in text:
        value = ((value ^ ord(char)) * 16777619) & 0xFFFFFFFF
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    out = ""
    while True:
        value, rest = divmod(value, 36)
        out = digits[rest] + out
        if value == 0:
            return out


def bill_id(bill: dict) -> str:
    """画面（civic-data.js の billId）と同じ議案ID。既存URLを保つため recordKey を番号より優先する。
    番号も無ければ、件名・要旨・リンクのハッシュ（record-…）。tests が全議案で画面のIDと一致を確かめる。"""
    identity = bill.get("recordKey") or js_normalize(bill.get("number"))
    if not identity:
        parts = [bill.get("title"), bill.get("summary"), *[link.get("url") for link in bill.get("links") or []]]
        identity = "record-" + js_key_for("|".join(js_normalize(part) for part in parts))
    return f"{bill['meetingId']}:{identity}"


# 本会議の会議録で、議案の番号と件名が並ぶ言い方（「第６１号議案、品川区…条例について」）。
# 件名は、「について」・読点・併記の「および」などの手前まで（補正予算の「（第５号）」の号数は件名に含める）。
# 「第１００号議案、第１０２号議案および…」のように番号が続くときは、次の番号を件名と取り違えない
PLENARY_BILL_RE = re.compile(
    r"(議員提出)?第(\d{1,3})号議案[、,，]?(?!(?:議員提出)?第\d)"
    r"([^。「」、,]{4,90}?)(?=について|[、,。]|および|並びに|$)")
# 件名の照合に使う最小の長さ（これより短い件名は、別の議案の件名の一部に当たりやすい）
MIN_TITLE_LENGTH = 6


def plenary_bill_titles(text: str) -> list[tuple[BILL_KEY, str]]:
    """本会議の発言から、（議案番号, 件名）の組を読む。件名は NFKC・空白除去・末尾の「について」を除いた形。"""
    found: list[tuple[BILL_KEY, str]] = []
    for match in PLENARY_BILL_RE.finditer(js_normalize(text)):
        title = re.sub(r"について$", "", match.group(3))
        # 議事日程の羅列（「…請負契約日程第16第113号議案…」）は、区切りが無く次の議案まで件名に入る。取り違えの元なので捨てる
        if re.search(r"日程第|号議案", title):
            continue
        found.append((("議員提出" if match.group(1) else "区長提出", int(match.group(2))), title))
    return found


def plenary_minutes_path(day_id: str) -> Path:
    """本会議の全文の置き場所。年をまたいだ日もあるので、目次の年ではなく日のIDの年から決める。"""
    return DATA / "minutes" / day_id.split("-")[0] / f"{day_id}.js"


def load_plenary_bill_titles(year_id: str) -> dict[str, dict[str, set[BILL_KEY]]]:
    """1年分の本会議の会議録から、会議ID → 件名 → 議案番号の集合 を作る。"""
    index_path = DATA / f"{year_id}-plenary-minutes.js"
    if not index_path.exists():
        return {}
    days = pp.read_json_value(index_path.read_text(encoding="utf-8"), "year.plenaryMinutes =") or []
    result: dict[str, dict[str, set[BILL_KEY]]] = {}
    for day in days:
        path = plenary_minutes_path(day["id"])
        if not path.exists():
            continue
        doc = pp.read_json_value(path.read_text(encoding="utf-8"), "registerMinutes(")
        if doc is None:
            raise SystemExit(f"{path.relative_to(ROOT)} から会議録を読み取れませんでした")
        titles = result.setdefault(day["meetingId"], {})
        for voice in doc.get("voices") or []:
            for key, title in plenary_bill_titles(voice.get("text") or ""):
                titles.setdefault(title, set()).add(key)
    return result


# 本会議の議案説明（と委員長報告）は、指定管理者の指定を「第96号議案、指定管理者の指定について。本案は、品川区立○○の管理を行わせるため、…
# 指定する団体の名称は、△△で、指定期間は、平成23年4月1日から平成28年3月31日までの5年間であります」と、番号つきで施設・団体・期間を述べる。
# 議案の件名はどれも「指定管理者の指定について」で番号も無いので、議案の要旨（施設の名称・指定管理者・指定期間）と突き合わせて番号を決める
DESIGNATION_RE = re.compile(
    r"第(\d{1,3})号議案(?:[、,]指定管理者の指定について[。、]?(?:ご報告申し上げます[。、]?)?本案は[、,]?|は[、,]|[、,])((?:(?!号議案)[^。]){1,200}?)の管理を行わせるため"
    r".{0,160}?指定期間は[、,]?(.+?)(?:までの|まで|の)\d*年間")
DESIGNATION_SUMMARY_RE = re.compile(r"施設の名称\s*(.+?)\s*・?\s*指定管理者\s*(.+?)\s*・?\s*指定(?:期間|管理者)\s*(.+)$", re.S)
_DESIGNATIONS: dict[str, dict[str, dict[int, tuple[str, str]]]] = {}


def load_plenary_designations(year_id: str) -> dict[str, dict[int, tuple[str, str]]]:
    """1年分の本会議の会議録から、会議ID → 議案番号 → （施設の名称の文, 指定期間）を作る。「品川区立」は除き、NFKC・空白除去ずみ。"""
    if year_id not in _DESIGNATIONS:
        found: dict[str, dict[int, tuple[str, str]]] = {}
        index_path = DATA / f"{year_id}-plenary-minutes.js"
        days = (pp.read_json_value(index_path.read_text(encoding="utf-8"), "year.plenaryMinutes =") or []) if index_path.exists() else []
        for day in days:
            path = plenary_minutes_path(day["id"])
            doc = pp.read_json_value(path.read_text(encoding="utf-8"), "registerMinutes(") if path.exists() else None
            for voice in (doc or {}).get("voices") or []:
                for match in DESIGNATION_RE.finditer(js_normalize(voice.get("text") or "")):
                    entry = (match.group(2).replace("品川区立", ""), match.group(3))
                    found.setdefault(day["meetingId"], {}).setdefault(int(match.group(1)), entry)
        _DESIGNATIONS[year_id] = found
    return _DESIGNATIONS[year_id]


def designation_facilities_match(facilities: list[str], text: str) -> bool:
    """議案の要旨の施設名が、本会議の説明の施設の文と合うか。
    - 施設名がすべて文に含まれる（「A、BおよびC」と「高齢者住宅AおよびB」のように、続く施設名の頭の共通部分が省かれることもある）
    - 「○○ほか19施設」「区営住宅13施設」「区民住宅のうち…を除く21施設」のように施設数で述べるときは、先頭の施設か分類名が合い、施設数が同じ"""
    if not facilities:
        return False
    trimmed = [facilities[0]]
    for previous, name in zip(facilities, facilities[1:]):
        common = 0
        while common < min(len(previous), len(name)) and previous[common] == name[common]:
            common += 1
        trimmed.append(name[common:] if common >= 3 and len(name) - common >= 3 else name)
    if all(name in text for name in trimmed):
        return True
    counted = re.search(r"(\d+)施設", text)
    others = "ほか" in text
    if not counted or int(counted.group(1)) != len(facilities) - (1 if others else 0):
        return False
    if others:
        return facilities[0] in text
    category = text.split("のうち")[0] if "のうち" in text else re.sub(r"\d+施設.*$", "", text)
    category = re.sub(r"^品川", "", category).strip("「」")
    excluded = "を除く" in text and any(name in text for name in facilities)
    return bool(category) and not excluded and all(category in name for name in facilities)


def designation_keys(bills: list[dict]) -> dict[str, BILL_KEY]:
    """同じ件名の「指定管理者の指定について」が並ぶ会議で、議案の要旨の施設の名称・指定期間が、本会議の説明と合う番号を復元する。
    議案の施設がすべて説明の施設の文に含まれ、指定期間が同じ番号がちょうど1つで、その番号に合う議案もちょうど1つのときだけ。"""
    result: dict[str, BILL_KEY] = {}
    by_meeting: dict[str, list[dict]] = {}
    for bill in bills:
        if bill_key(bill) is None and "指定管理者の指定" in js_normalize(bill.get("title")):
            by_meeting.setdefault(bill["meetingId"], []).append(bill)
    for meeting, group in by_meeting.items():
        entries = load_plenary_designations(meeting.split("-")[0]).get(meeting, {})
        matches: dict[str, set[int]] = {}
        for bill in group:
            summary = DESIGNATION_SUMMARY_RE.search(str(bill.get("summary") or ""))
            if not summary:
                continue
            facilities = [js_normalize(name).replace("品川区立", "") for name in summary.group(1).split()]
            period = re.sub(r"[~〜～]", "から", js_normalize(summary.group(3).split()[0]))
            matches[bill_id(bill)] = {number for number, (text, entry_period) in entries.items()
                                      if entry_period == period and designation_facilities_match(facilities, text)}
        claimed: dict[int, int] = {}
        for numbers in matches.values():
            for number in numbers:
                claimed[number] = claimed.get(number, 0) + 1
        for bill in group:
            numbers = matches.get(bill_id(bill), set())
            if len(numbers) == 1 and claimed[next(iter(numbers))] == 1:
                result[bill_id(bill)] = ("区長提出", next(iter(numbers)))
    return result


def proposer_kind(bill: dict) -> str:
    """議案の提出者を「議員提出」か「区長提出」に分ける。"""
    return "議員提出" if "議員" in str(bill.get("proposer", "")) else "区長提出"


def titles_overlap(first: str, second: str) -> bool:
    """件名の一方が他方を含むか（短すぎる件名は照合しない）。"""
    if len(first) < MIN_TITLE_LENGTH or len(second) < MIN_TITLE_LENGTH:
        return False
    return first in second or second in first


def recover_bill_keys(bills: list[dict], titles_by_meeting: dict[str, dict[str, set[BILL_KEY]]]) -> dict[str, BILL_KEY]:
    """番号の無い議案の番号を、同じ会議の本会議の会議録から復元する。議案ID → 番号。
    次のすべてを満たすときだけ復元し、迷うときは結ばない。
    - 議案の会議IDと、会議録の会議IDが同じ
    - 提出者（区長提出・議員提出）が番号の区分と同じ
    - 件名が重なる番号がちょうど1つ
    - 同じ会議に、件名の重なる別の議案が無い（補正予算のように同名が並ぶ議案を取り違えない）"""
    recovered: dict[str, BILL_KEY] = {}
    for bill in bills:
        if bill_key(bill) is not None:
            continue
        title = js_normalize(bill.get("title"))
        kind = proposer_kind(bill)
        found = {key for known, keys in titles_by_meeting.get(bill["meetingId"], {}).items()
                 if titles_overlap(title, known) for key in keys if key[0] == kind}
        # 同名の議案が並ぶ（補正予算など）と、どれがどの番号か決められない。別の行なら、同じIDでも競合として数える
        rivals = [other for other in bills if other is not bill and other["meetingId"] == bill["meetingId"]
                  and titles_overlap(title, js_normalize(other.get("title")))]
        if len(found) == 1 and not rivals:
            recovered[bill_id(bill)] = next(iter(found))
        else:
            key = exact_title_key(bill, bills, titles_by_meeting)
            if key is not None:
                recovered[bill_id(bill)] = key
    # 同じ件名が並ぶ指定管理者の指定は、議案の要旨と本会議の説明（施設・期間）で突き合わせる
    for bid, key in designation_keys(bills).items():
        recovered.setdefault(bid, key)
    # 規則で決められない（または読みが違う）議案は、対応表の番号を使う
    for bill in bills:
        row = MINUTES_NUMBER_BILLS.get(bill_id(bill))
        if row and bill_key(bill) is None:
            recovered[bill_id(bill)] = row.key
    return recovered


def clean_known_title(title: str) -> str:
    """会議録の件名から、見出しの罫線と「につきまして（は）」「の2議案」を除く。"""
    return re.sub(r"[─━―ー-]+$|につきましては?$|の\d議案$", "", title)


def exact_title_key(bill: dict, bills: list[dict], titles_by_meeting: dict[str, dict[str, set[BILL_KEY]]]) -> Optional[BILL_KEY]:
    """件名の一部が重なる議案が並ぶ会議（「職員の給与に関する条例…」と「幼稚園教育職員の給与に関する条例…」など）で、
    件名が本会議の会議録の件名（「、」の手前で切れた件名を含む）と完全に一致する番号を復元する。
    重なる議案のすべてが、完全に一致する件名と番号を1つずつ持ち、番号が互いに違うときだけ。
    同じ件名の議案が並ぶ（指定管理者の指定など）ときや、一致しない議案が混じるときは復元しない。"""
    known = titles_by_meeting.get(bill["meetingId"], {})

    def exact(other: dict) -> set[BILL_KEY]:
        title = re.sub(r"について$", "", js_normalize(other.get("title")))
        # 会議録の件名が「、」の手前で切れる会議（「職員の勤務時間」）もある。切れた件名とも一致とみなす
        # 「および」の手前で切れる件名（「品川区長」）や、見出しの罫線・「につきまして」が付いた件名もある
        spellings = {title, title.split("、")[0], title.split("および")[0]}
        return {key for known_title, keys in known.items() if clean_known_title(known_title) in spellings
                for key in keys if key[0] == proposer_kind(other)}

    title = js_normalize(bill.get("title"))
    group = [other for other in bills if other["meetingId"] == bill["meetingId"]
             and proposer_kind(other) == proposer_kind(bill)
             and (other is bill or titles_overlap(title, js_normalize(other.get("title"))))]
    keys = [exact(other) for other in group]
    if any(len(found) != 1 for found in keys):
        return None
    numbers = [next(iter(found)) for found in keys]
    if len(set(numbers)) != len(numbers):
        return None
    return next(iter(exact(bill)))


def build_relations(year_id: str, bills: list[dict], sessions: list[dict],
                    petitions_by_topic: dict[tuple[str, str], list[dict]],
                    recovered: Optional[dict[str, BILL_KEY]] = None) -> dict[str, dict]:
    """1年分の議案と委員会会議を突き合わせる。関連のある議案だけを議案IDで返す。
    recovered は、番号の無い議案の復元した番号（議案ID → 番号）。復元した番号で結んだ関連は、根拠を区別する。"""
    recovered = recovered or {}

    def key_of(bill: dict) -> Optional[BILL_KEY]:
        return bill_key(bill) or recovered.get(bill_id(bill))

    topics_by_number: dict[BILL_KEY, list[tuple[dict, dict]]] = {}
    for session in sessions:
        for topic in session.get("topics") or []:
            for key in bill_numbers(topic.get("title") or ""):
                topics_by_number.setdefault(key, []).append((session, topic))

    # 同じ年に同じ番号の別の議案があれば（臨時会と定例会で番号が重なる年がある）、どちらか決められないので結ばない
    ids_by_key: dict[BILL_KEY, set[str]] = {}
    for bill in bills:
        key = key_of(bill)
        if key is not None:
            ids_by_key.setdefault(key, set()).add(bill_id(bill))

    result: dict[str, dict] = {}
    for bill in bills:
        key = key_of(bill)
        if key is None or key not in topics_by_number or len(ids_by_key[key]) > 1:
            continue
        basis = BASIS_TOPIC_NUMBER if bill_key(bill) else BASIS_RECOVERED_NUMBER
        committees: list[dict] = []
        petitions: list[dict] = []
        seen_petitions: set[str] = set()
        for session, topic in topics_by_number[key]:
            row = {
                "sessionId": session["id"], "topicId": topic["id"], "committee": session.get("committee", ""),
                "date": session.get("date", ""), "dateIso": session.get("dateIso", ""),
                "topicTitle": topic.get("title", ""), "basis": basis,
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


def settlement_relations(bills: list[dict], sessions: list[dict],
                         recovered: Optional[dict[str, BILL_KEY]] = None) -> dict[str, dict]:
    """番号の無い決算（平成13・14年。決算の認定で、議案番号が元から無い）を、同じ年の決算特別委員会の全会議につなぐ。
    決算特別委員会は5つの決算をまとめて審査するので、決算ごとの審査ではない。根拠の文言でそう区別する。
    議題の見出しは会議ごとに崩れていて決算を決められないので、議題ではなく会議ごとにつなぐ（発言番号は付けない）。
    番号のある議案と、番号を復元した議案は対象にしない（議題名の番号で結ぶ）。"""
    recovered = recovered or {}
    meetings = [session for session in sessions if session.get("committee") == SETTLEMENT_COMMITTEE]
    if not meetings:
        return {}
    rows = [{
        "sessionId": session["id"], "topicId": "", "committee": session.get("committee", ""),
        "date": session.get("date", ""), "dateIso": session.get("dateIso", ""),
        "topicTitle": SETTLEMENT_TOPIC_TITLE, "basis": BASIS_SETTLEMENT,
    } for session in sorted(meetings, key=lambda item: (item.get("dateIso", ""), item["id"]))]
    result: dict[str, dict] = {}
    for bill in bills:
        if bill_key(bill) is not None or bill_id(bill) in recovered:
            continue
        if js_normalize(bill.get("title")).endswith("歳入歳出決算"):
            result[bill_id(bill)] = {"committees": [dict(row) for row in rows]}
    return result


# 委員長の導入（「…を議題に供します」）と採決（「…を採決いたします」）の発言。議案番号の後ろ200字・同じ文の内に動詞がある
INTRO_NUMBER_RE = re.compile(r"(議員提出)?(?:議案第(\d{1,3})号|第(\d{1,3})号議案)")
INTRO_VERB_RE = re.compile(r"議題に供|議題とし|議題と(?:いた|致)し|議題に(?:いた|致)し|採決|説明を?(?:お願|願|求め)|可決決定")
# 議事の見出し。「(8) 第91号議案 件名」のように、括弧つきの議事番号から始まる行
HEADING_RE = re.compile(r"\((\d+)\)(?:の)?(議員提出)?第(\d{1,3})号議案")
HEADING_TITLE_HEAD = 6
HEADING_WINDOW = 60
INTRO_WINDOW = 200
INTRO_TITLE_HEAD = 10
INTRO_TITLE_PREFIX_RE = re.compile(r"^(?:議員提出)?第\d+号議案")
Voices = list[tuple[int, str, str]]  # （発言番号, 話者, 本文）


def intro_mentions(voices: Voices) -> dict[BILL_KEY, list[tuple[int, str]]]:
    """委員長の発言のうち、議案番号の直後に導入・採決の動詞が続くものを、議案の番号ごとに集める。"""
    found: dict[BILL_KEY, list[tuple[int, str]]] = {}
    for index, speaker, text in voices:
        if "委員長" not in speaker:
            continue
        body = compact(text)
        for match in INTRO_NUMBER_RE.finditer(body):
            sentence = body[match.end():match.end() + INTRO_WINDOW].split("。")[0]
            if not INTRO_VERB_RE.search(sentence):
                continue
            key = ("議員提出" if match.group(1) else "区長提出", int(match.group(2) or match.group(3)))
            found.setdefault(key, []).append((index, body))
    return found


def intro_title_head(title: object) -> str:
    """件名の照合に使う先頭部分。番号の接頭辞を除く。短すぎる件名は空（取り違えを避けて照合しない）。"""
    head = INTRO_TITLE_PREFIX_RE.sub("", compact(js_normalize(title)))[:INTRO_TITLE_HEAD]
    return head if len(head) >= MIN_TITLE_LENGTH else ""


def heading_mentions(voices: Voices) -> dict[BILL_KEY, list[tuple[int, str]]]:
    """議事の見出し「(8) 第91号議案 件名」を、議案の番号ごとに集める（見出しの直後の本文を添える）。
    見出しは話者に付かない行なので、話者は問わない。括弧つきの議事番号が無い本文中の言及は拾わない。"""
    found: dict[BILL_KEY, list[tuple[int, str]]] = {}
    for index, _speaker, text in voices:
        body = js_normalize(text)
        for match in HEADING_RE.finditer(body):
            key = ("議員提出" if match.group(2) else "区長提出", int(match.group(3)))
            found.setdefault(key, []).append((index, body[match.end():match.end() + HEADING_WINDOW]))
    return found


def heading_voice_index(voices: Voices, key: BILL_KEY, title: object,
                        mentions: Optional[dict[BILL_KEY, list[tuple[int, str]]]] = None) -> Optional[int]:
    """議案（番号と件名）が議事の見出しに載っている最初の発言番号。無ければ None。見出しの番号の直後（読点なし）に件名の頭があること。"""
    head = intro_title_head(title)[:HEADING_TITLE_HEAD]
    if len(head) < HEADING_TITLE_HEAD:
        return None
    mentions = mentions if mentions is not None else heading_mentions(voices)
    for index, after in mentions.get(key, []):
        if after.startswith(head):  # 見出しは番号のすぐ後に件名が続く。読点をはさむ文（導入の発言など）は見出しではない
            return index
    return None


def intro_voice_index(voices: Voices, key: BILL_KEY, title: object,
                      mentions: Optional[dict[BILL_KEY, list[tuple[int, str]]]] = None) -> Optional[int]:
    """議案（番号と件名）を委員長が導入・採決した最初の発言番号。無ければ None。同じ発言に件名もあることを求める。"""
    head = intro_title_head(title)
    if not head:
        return None
    mentions = mentions if mentions is not None else intro_mentions(voices)
    for index, body in mentions.get(key, []):
        # 件名の頭は NFKC なので、発言も同じ正規化にそろえる（全角かっこ「（仮称）」などを一致させる）
        if head in js_normalize(body):
            return index
    return None


def intro_relations(bills: list[dict], sessions: list[dict], voices_of,
                    recovered: Optional[dict[str, BILL_KEY]] = None,
                    known: Optional[dict[str, set[str]]] = None) -> dict[str, dict]:
    """議題名に議案番号が残らない会議を、委員長の導入・採決の発言から結ぶ。
    known は、すでに議題名で結べた（議案ID → 会議ID）。その会議には足さない。
    議会運営委員会と決算特別委員会は対象にしない。同じ年に同じ番号の別の議案があれば、結ばない。"""
    recovered = recovered or {}
    known = known or {}

    def key_of(bill: dict) -> Optional[BILL_KEY]:
        return bill_key(bill) or recovered.get(bill_id(bill))

    ids_by_key: dict[BILL_KEY, set[str]] = {}
    for bill in bills:
        key = key_of(bill)
        if key is not None:
            ids_by_key.setdefault(key, set()).add(bill_id(bill))
    candidates = [bill for bill in bills if key_of(bill) is not None and len(ids_by_key[key_of(bill)]) == 1]
    if not candidates:
        return {}
    result: dict[str, dict] = {}
    for session in sessions:
        if session.get("committee") in INTRO_EXCLUDED_COMMITTEES:
            continue
        voices = voices_of(session)
        mentions, headings = intro_mentions(voices), heading_mentions(voices)
        referrals = referral_mentions(voices)
        if not mentions and not headings and not referrals:
            continue
        for bill in candidates:
            bid = bill_id(bill)
            if session["id"] in known.get(bid, set()):
                continue
            # 委員長の導入・採決の発言を優先し、無ければ議事の見出しで結ぶ
            basis, index = BASIS_MINUTES_INTRO, intro_voice_index([], key_of(bill), match_title(bill), mentions)
            if index is None:
                basis, index = BASIS_MINUTES_HEADING, heading_voice_index([], key_of(bill), match_title(bill), headings)
            if index is None and referrals.get(key_of(bill)):
                basis, index = BASIS_MINUTES_REFERRAL, referrals[key_of(bill)][0]
            if index is None:
                continue
            row = {
                "sessionId": session["id"], "topicId": "", "committee": session.get("committee", ""),
                "date": session.get("date", ""), "dateIso": session.get("dateIso", ""),
                "topicTitle": MINUTES_INTRO_TOPIC_TITLE, "basis": basis, "voiceIndex": index,
            }
            result.setdefault(bid, {"committees": []})["committees"].append(row)
    for entry in result.values():
        entry["committees"].sort(key=lambda row: (row["dateIso"], row["sessionId"]))
    return result


# 件名を読み上げず、「本委員会に付託されております…第75号議案、これを審査を行いたい」と番号で審査を始める委員長の発言
BASIS_MINUTES_REFERRAL = "委員長が、付託された議案の番号を挙げて審査を始める発言あり（件名は読み上げていない）"
REFERRAL_REVIEW_RE = re.compile(r"審査を?(?:行|いた|致|し)")


def referral_mentions(voices: Voices) -> dict[BILL_KEY, list[int]]:
    """委員長の発言のうち、同じ文に「付託」と「審査を行う」があり、議案番号を挙げているものを、議案の番号ごとに集める。"""
    found: dict[BILL_KEY, list[int]] = {}
    for index, speaker, text in voices:
        if "委員長" not in speaker:
            continue
        for sentence in compact(text).split("。"):
            if "付託" not in sentence or not REFERRAL_REVIEW_RE.search(sentence):
                continue
            for match in INTRO_NUMBER_RE.finditer(sentence):
                key = ("議員提出" if match.group(1) else "区長提出", int(match.group(2) or match.group(3)))
                found.setdefault(key, []).append(index)
    return found


# 議会運営委員会が、議員提出議案の扱いや案文を決める発言。件名の前80字・後120字の内に決定の動詞がある
UNEI_VERB_RE = re.compile(r"議題に供|議題とし|議題と(?:いた|致)し|お諮り|ご異議|決定いたし|決定します|了承")
# 件名を読み上げず「議員提出第2号議案として、明日の本会議で取り上げ、議決する」と番号だけで扱いを告げる発言
UNEI_NUMBER_VERB_RE = re.compile(r"取り上げ|議決|取扱い|取り扱い|議題に供|お諮り|ご異議|決定いたし|了承")
UNEI_WINDOW_BEFORE = 80
UNEI_WINDOW_AFTER = 120
# 議会運営委員会は似た件名（広域連合議会の報告と議員の選挙、条例と施行規程）を続けて扱うので、件名は長く照合する
UNEI_TITLE_HEAD = 20


def unei_title_head(title: object) -> str:
    """議会運営委員会の発言との照合に使う件名の先頭部分（intro_title_head より長い）。短すぎる件名は空。"""
    head = INTRO_TITLE_PREFIX_RE.sub("", compact(js_normalize(title)))[:UNEI_TITLE_HEAD]
    return head if len(head) >= MIN_TITLE_LENGTH else ""


def unei_voice_index(voices: Voices, title: object, number: Optional[int] = None) -> Optional[int]:
    """議会運営委員会の委員長が、議案の件名を挙げて決定の言葉を述べた最初の発言番号。無ければ None。
    件名を挙げず「議員提出第2号議案として…取り上げ、議決する」と番号で告げる発言も、number があれば読む。
    議員提出議案は議会運営委員会が案文や扱いを協議し、本会議だけで議決する。人事案件などの区長提出議案は、ここでは結ばない。"""
    head = unei_title_head(title)
    for index, speaker, text in voices:
        if "委員長" not in speaker:
            continue
        body = js_normalize(text)
        for match in re.finditer(re.escape(head), body) if head else ():
            if UNEI_VERB_RE.search(body[max(0, match.start() - UNEI_WINDOW_BEFORE):match.end() + UNEI_WINDOW_AFTER]):
                return index
        if number is not None:
            for match in re.finditer(rf"議員提出第{number}号議案", body):
                if UNEI_NUMBER_VERB_RE.search(body[match.end():match.end() + UNEI_WINDOW_AFTER].split("。")[0]):
                    return index
    return None


def unei_relations(bills: list[dict], sessions: list[dict], voices_of,
                   recovered: Optional[dict[str, BILL_KEY]] = None,
                   known: Optional[dict[str, set[str]]] = None) -> dict[str, dict]:
    """議員提出議案を、議会運営委員会で協議された会議に結ぶ（議題名に番号が残らない会議なので、発言から読む）。
    同じ年に同じ件名の議員提出議案が別にあれば、どちらの協議か分けられないので結ばない。"""
    recovered = recovered or {}
    known = known or {}
    candidates = []
    for bill in bills:
        key = bill_key(bill) or recovered.get(bill_id(bill))
        if key is not None and key[0] == "議員提出":
            candidates.append(bill)
    heads: dict[str, int] = {}
    for bill in candidates:
        head = unei_title_head(bill.get("title"))
        heads[head] = heads.get(head, 0) + 1
    numbers: dict[int, int] = {}
    for bill in candidates:
        number = (bill_key(bill) or recovered.get(bill_id(bill)))[1]
        numbers[number] = numbers.get(number, 0) + 1
    # 同じ件名が年内に複数あれば件名では分けられない（番号の読みだけを使う）。同じ番号が複数あれば番号では分けられない
    unique_heads = {bill_id(bill) for bill in candidates if heads[unei_title_head(bill.get("title"))] == 1}
    candidates = [bill for bill in candidates if bill_id(bill) in unique_heads
                  or numbers[(bill_key(bill) or recovered.get(bill_id(bill)))[1]] == 1]
    result: dict[str, dict] = {}
    for session in sessions:
        if session.get("committee") != UNEI_COMMITTEE or not session.get("hasFullText"):
            continue
        voices = voices_of(session)
        for bill in candidates:
            bid = bill_id(bill)
            if session["id"] in known.get(bid, set()):
                continue
            number = (bill_key(bill) or recovered.get(bill_id(bill)))[1]
            # 件名での照合は、同じ件名の議案が年内に1つのときだけ。番号での照合は、同じ番号が1つのときだけ
            index = unei_voice_index(voices, bill.get("title") if bid in unique_heads else "",
                                     number if numbers[number] == 1 else None)
            if index is None:
                continue
            result.setdefault(bid, {"committees": []})["committees"].append({
                "sessionId": session["id"], "topicId": "", "committee": session.get("committee", ""),
                "date": session.get("date", ""), "dateIso": session.get("dateIso", ""),
                "topicTitle": UNEI_TOPIC_TITLE, "basis": BASIS_MINUTES_UNEI, "voiceIndex": index,
            })
    for entry in result.values():
        entry["committees"].sort(key=lambda row: (row["dateIso"], row["sessionId"]))
    return result


def is_year_end_review(session: dict) -> bool:
    """1月の委員会か。議案番号は暦年ごとの連番で、1月は前年の第4回定例会などで付託された議案を審査する。
    当年の議案は、第1回定例会（2月）より前には提出されていない。"""
    return str(session.get("dateIso", ""))[5:7] == "01"


def in_january_session(session: dict, bills: list[dict]) -> bool:
    """当年の1月の臨時会の期間（議案の提出日から採決日まで）に開かれた委員会か。"""
    date = str(session.get("dateIso", ""))
    return any(str(bill.get("introducedOn", ""))[5:7] == "01"
               and bill["introducedOn"] <= date <= str(bill.get("voteDate", ""))
               for bill in bills)


def draft_intro_relations(bills: list[dict], sessions: list[dict], recovered: Optional[dict[str, BILL_KEY]] = None,
                          known: Optional[dict[str, set[str]]] = None) -> dict[str, dict]:
    """DRAFT_INTRO_BILLS の表のとおり、議題名に番号が載らない議案を、校正原稿で審査された議題に結ぶ。
    同じ年に同じ番号の別の議案があれば結ばない。議題名の番号で結んだ会議には足さない（known）。"""
    recovered = recovered or {}
    known = known or {}
    by_key: dict[BILL_KEY, list[dict]] = {}
    for bill in bills:
        key = bill_key(bill) or recovered.get(bill_id(bill))
        if key is not None:
            by_key.setdefault(key, []).append(bill)
    result: dict[str, dict] = {}
    for session in sessions:
        for topic in session.get("topics") or []:
            for key in DRAFT_INTRO_BILLS.get((session["id"], topic["id"]), ()):
                if len(by_key.get(key, [])) != 1:
                    continue
                bid = bill_id(by_key[key][0])
                if session["id"] in known.get(bid, set()):
                    continue
                row = {
                    "sessionId": session["id"], "topicId": topic["id"], "committee": session.get("committee", ""),
                    "date": session.get("date", ""), "dateIso": session.get("dateIso", ""),
                    "topicTitle": topic.get("title", ""), "basis": BASIS_DRAFT_INTRO,
                }
                result.setdefault(bid, {"committees": []})["committees"].append(row)
    return result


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
                         petitions_by_topic: dict[tuple[str, str], list[dict]],
                         recovered: Optional[dict[str, BILL_KEY]] = None, voices_of=None) -> dict[str, dict]:
    """1年分の委員会会議を、結ぶ議案の年を分けて突き合わせる。
    1月の会議は前年の議案に、2月以降の会議は当年の議案に結ぶ（年をまたぐ審査を同番号の別の議案に結ばない）。
    ただし当年の1月に臨時会があれば、その期間の会議は当年の議案に結ぶ。
    voices_of（会議 → 委員長を含む発言の一覧）を渡すと、議題名に番号が残らない会議を、導入・採決の発言からも結ぶ。"""
    year_end = [session for session in sessions
                if is_year_end_review(session) and not in_january_session(session, bills)]
    ordinary = [session for session in sessions if session not in year_end]
    result = build_relations("", bills, ordinary, petitions_by_topic, recovered)
    merge_relations(result, settlement_relations(bills, ordinary, recovered))
    merge_relations(result, build_relations("", previous_bills, year_end, petitions_by_topic, recovered))
    merge_relations(result, draft_intro_relations(bills, ordinary, recovered,
                                                  {bid: {row["sessionId"] for row in entry["committees"]} for bid, entry in result.items()}))
    if voices_of is not None:
        known = {bid: {row["sessionId"] for row in entry["committees"]} for bid, entry in result.items()}
        merge_relations(result, intro_relations(bills, ordinary, voices_of, recovered, known))
        merge_relations(result, intro_relations(previous_bills, year_end, voices_of, recovered, known))
        merge_relations(result, unei_relations(bills, ordinary, voices_of, recovered, known))
        merge_relations(result, unei_relations(previous_bills, year_end, voices_of, recovered, known))
    return result


_SCREEN_BILLS: Optional[dict] = None


def screen_bills() -> dict[str, list[dict]]:
    """画面と同じ手順（年データ → 補助JS）で適用した議案を、年IDごとに返す。

    補助JSは `year.bills.push(...)` や `.concat(...)` で議案を足す（令和8年の第3回定例会、
    平成30年〜令和7年の決算など）。文字列として読むと取りこぼすので、Node で実際に適用する。
    """
    global _SCREEN_BILLS
    if _SCREEN_BILLS is None:
        if shutil.which("node") is None:
            raise SystemExit("議案の読み込みに node が必要です（画面と同じ順に補助JSを適用するため）")
        run = subprocess.run(["node", str(ROOT / "scripts" / "dump_year_bills.cjs")], cwd=ROOT,
                             capture_output=True, text=True, encoding="utf-8")
        if run.returncode != 0:
            raise SystemExit(f"議案の読み込みに失敗しました:\n{run.stderr}")
        _SCREEN_BILLS = json.loads(run.stdout)
    return _SCREEN_BILLS


def load_bills(meta: dict) -> list[dict]:
    """画面に出る議案を、画面と同じ順で返す。"""
    bills = screen_bills().get(meta["id"])
    if bills is None:
        raise SystemExit(f"{meta['id']} の議案を読み取れませんでした")
    return bills


def load_chair_voices(session: dict) -> Voices:
    """委員会の会議録全文（data/minutes/<年>/<会議ID>.js）から、委員長・副委員長の発言と、議事の見出しを含む発言を読む。
    全文が無い会議は空。本文は照合に使うだけで、データには書き出さない。"""
    path = DATA / "minutes" / session["id"].split("-")[0] / f"{session['id']}.js"
    if not path.exists():
        return []
    minutes = read_json_value(path.read_text(encoding="utf-8"), "registerMinutes(")
    if not minutes:
        raise SystemExit(f"{path.name} から会議録を読み取れませんでした")
    return [(voice["i"], voice["speaker"], voice["text"]) for voice in minutes["voices"]
            if "委員長" in voice.get("speaker", "") or HEADING_RE.search(compact(voice.get("text", "")))]


def load_petitions_by_topic() -> dict[tuple[str, str], list[dict]]:
    """請願台帳から、（会議ID, 議題ID）ごとに審査された請願・陳情を引く。"""
    text = (DATA / "petitions.js").read_text(encoding="utf-8")
    # 台帳は1行1件（末尾にカンマ）で書かれているので、行ごとに読む
    items = [json.loads(line.strip().rstrip(",")) for line in text.splitlines()
             if line.startswith('    {"id":"p-')]
    index: dict[tuple[str, str], list[dict]] = {}
    for item in items:
        for committee in item.get("committees") or []:
            if not committee.get("topicId"):
                continue  # 会議録の発言から結んだ行は議題を持たない。議案側の導入・見出しの行（議題ID空）に請願が付かないよう除く
            row = {"id": item["id"], "numberLabel": item.get("numberLabel", ""), "title": item.get("title", "")}
            index.setdefault((committee["sessionId"], committee["topicId"]), []).append(row)
    return index


def build_all(use_minutes: bool = True) -> tuple[dict[str, dict], dict[str, dict]]:
    """全年の関連と、年ごとの件数（報告用）を返す。use_minutes を False にすると、会議録の発言からの関連を作らない。"""
    petitions_by_topic = load_petitions_by_topic()
    years = pp.load_site()["years"]  # 新しい年が先頭。次の要素が前年
    all_bills = {meta["id"]: load_bills(meta) for meta in years}
    # 番号の無い議案の番号を、同じ会議の本会議の会議録から復元する（確実な一対一のときだけ）
    recovered: dict[str, BILL_KEY] = {}
    for meta in years:
        if any(bill_key(bill) is None for bill in all_bills[meta["id"]]):
            recovered.update(recover_bill_keys(all_bills[meta["id"]], load_plenary_bill_titles(meta["id"])))
    relations: dict[str, dict] = {}
    stats: dict[str, dict] = {}
    for index, meta in enumerate(years):
        year_id = meta["id"]
        bills = all_bills[year_id]
        previous = all_bills[years[index + 1]["id"]] if index + 1 < len(years) else []
        sessions = load_committee_sessions(year_id)
        found = build_year_relations(bills, previous, sessions, petitions_by_topic, recovered,
                                     load_chair_voices if use_minutes else None)
        merge_relations(relations, found)
        stats[year_id] = {
            "bills": len({bill_id(bill) for bill in bills}),
            "numbered": len({bill_id(bill) for bill in bills if bill_key(bill)}),
            "recovered": len({bill_id(bill) for bill in bills if bill_id(bill) in recovered}),
            "related": len(found),
            "withPetitions": sum(1 for entry in found.values() if entry.get("petitions")),
            "sessions": len(sessions),
        }
    mark_table_basis(relations)
    return relations, stats


def mark_table_basis(relations: dict[str, dict]) -> None:
    """対応表で番号を決めた議案の根拠に、そのことを書き添える。"""
    for bid in MINUTES_NUMBER_BILLS:
        for row in relations.get(bid, {}).get("committees", []):
            basis = BASIS_TOPIC_NUMBER if row["basis"] == BASIS_RECOVERED_NUMBER else row["basis"]
            row["basis"] = basis + TABLE_BASIS_SUFFIX


# 委員会に付託せず本会議で直ちに採決した議案（人事の同意・推薦、議員提出の決議など）。
# 「本件につきましては（会議規則の規定により、委員会付託を省略し、）直ちに採決いたします」の形と、
# 「追加日程第3および追加日程第4の2件につきましては、直ちに採決」のように見出しの日程番号で対象を指定する形を読む
AGENDA_RE = re.compile(r"議題に供します|議題といたします|議題とします")
AGENDA_HEADING_END_RE = re.compile(r"本件|説明|〔|初め|まず")
# 見出しの1項目の始まり（「日程第3」「追加日程第1」「追加日程(3)第1」）
AGENDA_ITEM_RE = re.compile(r"(?:追加)?日程(?:\(\d+\))?第(\d{1,3})")
AGENDA_BILL_RE = re.compile(r"^(議員提出)?第(\d{1,3})号議案")
# 「次に、日程第18議員派遣の件を議題に供します」のように、件名が「議題に供します」の前にある形
AGENDA_BEFORE_RE = re.compile(r"(?:追加)?日程(?:\(\d+\))?第(\d{1,3})([^。]{2,60}?)を$")
IMMEDIATE_TAIL = (r"(?:[^。]{0,40}?規定により[、,]?)?(?:いずれも[、,]?)?"
                  r"(?:(?:委員会(?:の)?付託|議案説明)を省略(?:して|し)[、,]?)?直ちに採決を?(?:いたします|することに)")
IMMEDIATE_RE = re.compile(r"本(?:件|案)(?:につきまして|について)?は[、,]?" + IMMEDIATE_TAIL)
NAMED_ITEMS = r"(?:追加)?日程第\d{1,3}(?:(?:および|並びに|、|,|から)[、,]?(?:追加)?(?:日程)?第\d{1,3}(?:まで)?)*"
IMMEDIATE_NAMED_RE = re.compile("(" + NAMED_ITEMS + r")(?:の\d+件)?につきましては[、,]?" + IMMEDIATE_TAIL)
IMMEDIATE_DECIDED_RE = re.compile(r"直ちに採決することに決定|ご異議なしと認め[、,]?さよう決定")
COMMITTEE_REFERRED_RE = re.compile(r"に付託(?:いた|し)|付託表")
# 見出しの議案を1件ずつ説明・採決する議事は、「本件」がどれを指すか決められないので採らない
ONE_BY_ONE_RE = re.compile(r"日程第\d+(?:について)[、,]?(?:提案理由の)?説明")
KANJI_NUMBER_RE = re.compile(r"第([一二三四五六七八九十百]+)")
KANJI_DIGITS = {char: index for index, char in enumerate("一二三四五六七八九", 1)}


def kanji_to_int(text: str) -> int:
    """「五十九」のような漢数字を数にする（百の位まで）。"""
    total = current = 0
    for char in text:
        if char in KANJI_DIGITS:
            current = KANJI_DIGITS[char]
        else:
            total += (current or 1) * (100 if char == "百" else 10)
            current = 0
    return total + current


def named_item_numbers(named: str) -> set[int]:
    """「日程第3から日程第5まで」「日程第2および日程第3」の日程番号を、範囲を広げて返す。"""
    numbers: set[int] = set()
    previous = None
    for match in re.finditer(r"(から[、,]?(?:追加)?(?:日程)?)?第(\d{1,3})", named):
        number = int(match.group(2))
        if match.group(1) and previous is not None:
            numbers.update(range(previous, number + 1))
        numbers.add(number)
        previous = number
    return numbers


def heading_items(heading: str) -> list[dict]:
    """議事の見出しを、日程番号・議案番号（無ければ None）・件名の一覧にする。"""
    parts = list(AGENDA_ITEM_RE.finditer(heading))
    items = []
    for match, following in zip(parts, parts[1:] + [None]):
        text = heading[match.end():following.start() if following else len(heading)]
        text = re.sub(r"[─━]+", "", text).strip("、。,")
        bill = AGENDA_BILL_RE.match(text)
        key = ("議員提出" if bill.group(1) else "区長提出", int(bill.group(2))) if bill else None
        items.append({"item": int(match.group(1)), "key": key, "title": text[bill.end():] if bill else text})
    return items


def agenda_items(voices: list[dict]) -> list[dict]:
    """本会議1日ぶんの発言から、議事の見出しの項目を読む。
    直ちに採決した項目には、その旨を諮った発言番号 voiceIndex を付ける（付託などは None）。"""
    texts = [KANJI_NUMBER_RE.sub(lambda m: f"第{kanji_to_int(m.group(1))}", js_normalize(voice.get("text") or ""))
             for voice in voices]
    full = "".join(texts)
    starts: list[int] = []
    position = 0
    for text in texts:
        starts.append(position)
        position += len(text)
    agendas = list(AGENDA_RE.finditer(full))
    found: list[dict] = []
    for agenda, following in zip(agendas, agendas[1:] + [None]):
        begin = agenda.start()
        segment = full[begin:following.start() if following else len(full)]
        heading_end = AGENDA_HEADING_END_RE.search(segment)
        items = heading_items(segment[:heading_end.start()] if heading_end else segment)
        if not items:
            before = AGENDA_BEFORE_RE.search(full[max(0, begin - 120):begin].removesuffix("一括"))
            if before:
                items = heading_items(f"日程第{before.group(1)}{before.group(2)}")
        decided: dict[int, int] = {}  # 見出しの何番目の項目か → 諮った位置

        def confirmed(asked: re.Match) -> bool:
            return bool(IMMEDIATE_DECIDED_RE.search(segment, asked.start()))

        for asked in IMMEDIATE_NAMED_RE.finditer(segment):
            if confirmed(asked):
                numbers = named_item_numbers(asked.group(1))
                for index, item in enumerate(items):
                    if item["item"] in numbers:
                        decided[index] = asked.start()
        asked = IMMEDIATE_RE.search(segment)
        if (asked and confirmed(asked) and not COMMITTEE_REFERRED_RE.search(segment)
                and not (len(items) > 1 and ONE_BY_ONE_RE.search(segment))):
            for index in range(len(items)):
                decided.setdefault(index, asked.start())
        for index, item in enumerate(items):
            voice = None
            if index in decided:
                voice = voices[bisect.bisect_right(starts, begin + decided[index]) - 1]["i"]
            found.append({**item, "voiceIndex": voice})
    return found


def immediate_decisions(voices: list[dict]) -> dict[BILL_KEY, int]:
    """直ちに採決した議案の番号と、その旨を諮った発言番号を読む。"""
    return {item["key"]: item["voiceIndex"] for item in agenda_items(voices)
            if item["key"] and item["voiceIndex"]}


def agenda_title(title: object) -> str:
    """件名の照合用の形。番号の表記・末尾のかっこ書き・「について」を除く。"""
    text = re.sub(r"^(?:.*?号\s*議案)+", "", js_normalize(title or ""))
    return re.sub(r"について$", "", re.sub(r"\([^()]*\)$", "", text))


def titles_match(bill_title: str, item_title: str) -> bool:
    """件名が同じか。要旨が「…につき意見を求めること」の手前で終わる収録だけは、前方一致を認める。"""
    return bool(bill_title) and (item_title == bill_title or item_title.startswith(bill_title + "につき"))


def immediate_relations(bills: list[dict], days: list[dict], committees: dict[str, dict],
                        recovered: Optional[dict[str, BILL_KEY]] = None) -> dict[str, dict]:
    """直ちに採決した議案を、議案ID → 本会議の日と発言番号 にする。
    付託された委員会審査がある議案は除く（議会運営委員会の協議は付託ではないので残す）。
    番号の分からない議案は件名で結ぶ。同じ会議の同じ件名の項目が、すべて直ちに採決された場合に限る。"""
    by_meeting: dict[str, list[tuple[dict, dict]]] = {}
    for day in days:
        for item in agenda_items(day["voices"]):
            entry = {"dayId": day["id"], "date": day["date"], "voiceIndex": item["voiceIndex"]}
            by_meeting.setdefault(day["meetingId"], []).append((item, entry))
    result: dict[str, dict] = {}
    for bill in bills:
        identifier = bill_id(bill)
        reviewed = committees.get(identifier, {}).get("committees", [])
        if any(row["committee"] != UNEI_COMMITTEE for row in reviewed):
            continue
        items = by_meeting.get(bill.get("meetingId"), [])
        key = bill_key(bill) or (recovered or {}).get(identifier)
        if key:
            matched = [entry for item, entry in items if item["key"] == key and entry["voiceIndex"]]
        else:
            title = agenda_title(bill.get("title"))
            same = [(item, entry) for item, entry in items
                    if titles_match(title, agenda_title(item["title"]))
                    and (item["key"] is None or item["key"][0] == proposer_kind(bill))]
            matched = [entry for _, entry in same] if all(entry["voiceIndex"] for _, entry in same) else []
        if matched:
            result[identifier] = matched[-1] if key else matched[0]
    return result


def load_plenary_days(year_id: str) -> list[dict]:
    """1年分の本会議の会議録を、目次の情報に発言を足した形で読む。"""
    index_path = DATA / f"{year_id}-plenary-minutes.js"
    if not index_path.exists():
        return []
    days = []
    for day in pp.read_json_value(index_path.read_text(encoding="utf-8"), "year.plenaryMinutes =") or []:
        path = plenary_minutes_path(day["id"])
        if not path.exists():
            continue
        doc = pp.read_json_value(path.read_text(encoding="utf-8"), "registerMinutes(")
        if doc is None:
            raise SystemExit(f"{path.relative_to(ROOT)} から会議録を読み取れませんでした")
        days.append({**day, "voices": doc.get("voices") or []})
    return days


def build_immediate(relations: dict[str, dict]) -> dict[str, dict]:
    """全年の「直ちに採決した議案」を作る。"""
    result: dict[str, dict] = {}
    for meta in pp.load_site()["years"]:
        bills = load_bills(meta)
        recovered = recover_bill_keys(bills, load_plenary_bill_titles(meta["id"]))
        result.update(immediate_relations(bills, load_plenary_days(meta["id"]), relations, recovered))
    return result


def render(relations: dict[str, dict], generated_at: str, immediate: Optional[dict[str, dict]] = None) -> str:
    body = json.dumps({"generatedAt": generated_at, "bills": dict(sorted(relations.items())),
                       "immediate": dict(sorted((immediate or {}).items()))},
                      ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（議案ID → 関連する委員会の議題・請願）\n"
        "// scripts/prepare_bill_relations.py が議案・委員会議題・請願台帳から生成。手で編集しない。\n"
        "// 結ぶのは、議題名に議案番号がある場合（番号の無い年は本会議の会議録で復元）と、同じ議題で請願も審査された場合だけ。\n"
        "// 番号の無い平成13・14年の決算だけは、同じ年の決算特別委員会の全会議につなぐ（まとめて審査した会議）。\n"
        "// 議題名に番号が残らない会議は、委員長が番号と件名を告げて議題に供した・採決した発言（会議録全文）から結ぶ。\n"
        "// 議員提出議案は、議会運営委員会の委員長が件名を挙げて決めた発言（会議録全文）から結ぶ（付託された審査ではなく、扱い・案文の協議）。\n"
        "// 導入の発言も拾えない会議は、議事の見出し「(8) 第91号議案 件名」（会議録全文）から結ぶ。\n"
        "// immediate は、委員会に付託せず本会議で直ちに採決した議案（本会議の会議録の発言があるものだけ）。\n"
        f"window.SHINAGAWA_BILL_RELATIONS = {body};\n"
    )


def build_search_index(relations: dict[str, dict], immediate: dict[str, dict]) -> dict:
    """横断検索用の小さい索引。議案ごとに、審査した委員会と日付だけを持つ。

    会議録の発言番号や議題名の断片は検索に使わないので載せない（関連データ本体は1.4MBあり、検索ページには重い）。
    委員会名は表にまとめ、議案側は表の番号と日付で持つ。
    """
    rows: dict[str, set[tuple[str, str]]] = {}
    for key, entry in relations.items():
        for row in entry.get("committees", []):
            if row.get("committee") and row.get("dateIso"):
                rows.setdefault(key, set()).add((row["committee"], row["dateIso"]))
    names = sorted({name for pairs in rows.values() for name, _ in pairs})
    number = {name: i for i, name in enumerate(names)}
    bills = {key: [[number[name], date_iso] for name, date_iso in sorted(pairs, key=lambda p: (p[1], p[0]))]
             for key, pairs in sorted(rows.items())}
    return {"committees": names, "bills": bills, "immediate": sorted(immediate)}


def render_search(index: dict, generated_at: str) -> str:
    body = json.dumps({"generatedAt": generated_at, **index}, ensure_ascii=False, separators=(",", ":"))
    return (
        "// 品川区議会DB データファイル（横断検索用: 議案ID → 審査した委員会と日付）\n"
        "// scripts/prepare_bill_relations.py が data/bill-relations.js と同時に生成。手で編集しない。\n"
        "// bills は [委員会名の表の番号, 審査の日付]。immediate は委員会に付託せず本会議で直ちに採決した議案。\n"
        f"window.SHINAGAWA_BILL_SEARCH_INDEX = {body};\n"
    )


def read_generated_search() -> dict:
    """生成済みの data/bill-search.js を読む。"""
    value = read_json_value(SEARCH_PATH.read_text(encoding="utf-8"), "window.SHINAGAWA_BILL_SEARCH_INDEX =")
    if value is None:
        raise SystemExit(f"{SEARCH_PATH.name} から検索用の索引を読み取れませんでした")
    return value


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
        print(f"{year_id}: 議案{row['bills']}件 番号あり{row['numbered']}件 復元{row['recovered']}件 関連{row['related']}件 "
              f"請願あり{row['withPetitions']}件 委員会{row['sessions']}回")
    print(f"合計: 関連 {len(relations)}件 / 関連請願あり {sum(1 for e in relations.values() if e.get('petitions'))}件")

    immediate = build_immediate(relations)
    print(f"委員会に付託せず直ちに採決: {len(immediate)}件")

    # 日付は内容が変わらない限り据え置く（再生成のたびに差分が出ないように）
    generated_at = date.today().isoformat()
    if OUT_PATH.exists():
        current = read_generated()
        if (current.get("bills") == dict(sorted(relations.items()))
                and current.get("immediate") == dict(sorted(immediate.items()))):
            generated_at = current.get("generatedAt", generated_at)
    content = render(relations, generated_at, immediate)
    index = build_search_index(relations, immediate)
    search_at = generated_at
    if SEARCH_PATH.exists():
        current_index = read_generated_search()
        if {k: current_index.get(k) for k in index} == index:
            search_at = current_index.get("generatedAt", search_at)
    search_content = render_search(index, search_at)
    if args.check:
        stale = [path.name for path, text in ((OUT_PATH, content), (SEARCH_PATH, search_content))
                 if not path.exists() or path.read_text(encoding="utf-8") != text]
        if stale:
            print(f"data/{', data/'.join(stale)} が元データと食い違っています。再生成してください", file=sys.stderr)
            return 1
        print("data/bill-relations.js と data/bill-search.js は元データと一致しています")
        return 0
    OUT_PATH.write_text(content, encoding="utf-8")
    SEARCH_PATH.write_text(search_content, encoding="utf-8")
    print(f"{OUT_PATH.relative_to(ROOT)} と {SEARCH_PATH.relative_to(ROOT)} を書き込みました")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
