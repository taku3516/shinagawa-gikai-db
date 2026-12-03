#!/usr/bin/env python3
"""品川区議会の「議決議案と各議員の賛否の状況」PDFを data/votes.js へ変換する。

会期ごとの日程ページから賛否のPDFを探し、文字の位置から表を組み立てる。
読み取った結果は、次の検査にすべて通った会期だけを書き出す。1つでも落ちた会期は
書き出さずに理由を報告する（黙って推測で埋めない）。

  ・列番号が 1 から抜けなく並び、頁をまたいで議員名・会派の並びが同じ
  ・議員名がすべて人物台帳の1人に結び付く
  ・記号が 〇×欠除－棄 のどれかで、空欄はどの行でも議長の1列だけ
  ・表の行がすべて議案台帳の議案に1対1で結び付く
  ・会派の略称が凡例（会派名：略称…正式名）に載っている

PDFの作り方は年によって違う。反対が「×」でなく「✕」（U+2715）、賛成が「〇」でなく
「○」（U+25CB）の年があり、会派の略称も年によって意味が違う（令和元年の「自民」は
品川区議会自民党、「自・無」は自民・無所属・子ども未来）。そのため、略称の正式名は
会期ごとに凡例から読んで持つ。

使い方:
  python3 scripts/prepare_votes.py --fetch      # 日程ページとPDFを scripts/cache/votes/ に取る
  python3 scripts/prepare_votes.py --report     # 読み取りと検査の結果だけを表示する
  python3 scripts/prepare_votes.py --write      # 検査に通った会期を data/votes.js に書く

PDFの読み取りは標準ライブラリだけの scripts/pdf_text.py で行う（AGENTS.md の規約）。
縦書き（Identity-V）・TrueType・オブジェクトストリーム・罫線に対応し、45会期のPDFで
pdfminer.six と同じ文字・図形の箱になることを確かめてある。
"""

from __future__ import annotations

import argparse
import json
import re
import statistics
import subprocess
import sys
import time
import unicodedata
import urllib.request
from collections import Counter
from dataclasses import dataclass, field
from datetime import date
from pathlib import Path
from typing import Optional

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "scripts" / "cache" / "votes"
OUTPUT = ROOT / "data" / "votes.js"
SITE = "https://gikai.city.shinagawa.tokyo.jp"
PDF_PREFIX = SITE + "/wp-content/themes/shinagawakugikai/pdf/"
USER_AGENT = "shinagawa-gikai-db vote importer"
FETCH_INTERVAL = 1.0

# 表の記号。字形の違いは同じ意味にそろえる
SYMBOLS = {
    "〇": "〇", "○": "〇", "◯": "〇",
    "×": "×", "✕": "×", "╳": "×",
    "欠": "欠", "除": "除", "棄": "棄",
    "－": "－", "−": "－", "―": "－",
}
CHAIR = "長"
# 欄内の「※」印の意味。欄外の注記を人が読んで確かめたものだけを載せる（会期, 印）→ 記号
FOOTNOTE_MARKS = {
    # このPDFでは欄外の「表決不参加」「議長の職務」の印に文字コードの対応表がない。
    ("h30-2r", "(cid:718)"): "不",
    ("h30-2r", "(cid:734)"): CHAIR,
    # 「※1 議長は公務出張のため表決前に退席しました。」
    # 「※2 ※1を受け議事の進行を副議長が行ったため、表決には加わりませんでした。」
    ("r07-2r", "※1"): "－",
    ("r07-2r", "※2"): CHAIR,
    # 「※議事の進行を副議長が行ったため、表決には加わりません。」
    ("r05-1r", "※"): CHAIR,
}
UNAFFILIATED = "無所属"
BILL_PATTERN = re.compile(r"第\s*([0-9]+)号議案")
SECRET_BALLOT_NOTICE = "無記名投票による表決のため、賛否は公表できません"
# 議長の欄の縦書き（例:「議長は表決に加わりません。」）に使われる字
CHAIR_TEXT = "議長は表決に加わりません。、"
# 議長も表決に加わる議案の注記（地方自治法の特別多数議決）
VOTING_CHAIR_PATTERN = re.compile(r"議長を含む")
# 採決の段階（議決結果の欄）。1つの議案番号に記号の行が2行以上あるときだけ使う
STAGE_PATTERN = re.compile(r"(修正案|原案)(?:可決|否決)?")
# 議案でない議決（議案台帳に載らない）。表に行があっても取り込まない
NON_BILL_PATTERN = re.compile(r"議員派遣の件")
MEETING_PATTERN = re.compile(r"^[hr]\d\d-\d[tr]$")
# 平成29年第3回定例会の原本は38列で、見出し番号だけが32の次に34へ飛ぶ。
PRINTED_COLUMN_LABELS = {"h29-3t": (*range(1, 33), *range(34, 40))}


class VoteTableError(Exception):
    """表の形が想定と違い、読み取りを信用できないとき。"""


# --------------------------------------------------------------------- 文字の箱


@dataclass(frozen=True)
class Glyph:
    """1文字分の箱（左下原点）。"""

    text: str
    x0: float
    y0: float
    x1: float
    y1: float

    @property
    def cx(self) -> float:
        return (self.x0 + self.x1) / 2

    @property
    def cy(self) -> float:
        return (self.y0 + self.y1) / 2

    @property
    def size(self) -> float:
        return max(self.x1 - self.x0, self.y1 - self.y0)


@dataclass(frozen=True)
class Rule:
    """横の罫線（左端・右端・高さ）。"""

    x0: float
    x1: float
    y: float


@dataclass
class Page:
    glyphs: list[Glyph]
    rules: list[Rule]


def read_pdf(path: Path) -> list[Page]:
    """PDFの各頁から文字と横の罫線を取り出す（標準ライブラリだけの pdf_text.py で読む）。"""
    sys.path.insert(0, str(ROOT / "scripts"))
    import pdf_text  # 同じ scripts/ にある標準ライブラリだけのPDF読み取り

    try:
        doc = pdf_text.Document(path.read_bytes())
        contents = [pdf_text.page_content(doc, page) for page in doc.pages()]
    except pdf_text.PdfError as error:
        raise VoteTableError(f"PDFを読めません: {error}") from error
    pages: list[Page] = []
    for content in contents:
        glyphs = [Glyph(g.text, g.x0, g.y0, g.x1, g.y1) for g in content.glyphs if g.text.strip()]
        rules = [Rule(s.x0, s.x1, (s.y0 + s.y1) / 2) for s in content.shapes
                 if s.y1 - s.y0 < 1.5 and s.x1 - s.x0 > 20]
        pages.append(Page(glyphs, rules))
    return pages


# --------------------------------------------------------------------- 表の読み取り


@dataclass
class TableRow:
    number: str          # 例: "第12号議案"（議員提出かどうかは議案台帳との照合で決める）
    page: int
    cy: float
    symbols: list[str]   # 列ごとの記号。空欄は ""
    unknown: list[tuple[int, str]] = field(default_factory=list)  # 記号でない文字（列, 文字）。議長の欄の縦書き以外は誤り
    text: str = ""       # 議案番号の行の文字（件名や欄内の注記を含む）
    stage: str = ""      # 1つの議案を2回以上採決した行の段階（「修正案」「原案」）。普通の行は空


@dataclass
class Table:
    names: list[str]
    groups: list[str]
    group_names: dict[str, str]
    rows: list[TableRow] = field(default_factory=list)
    member_marker: dict[int, float] = field(default_factory=dict)  # 頁 → 種別欄の「議員提出」の高さ
    skipped: list[str] = field(default_factory=list)               # 取り込まない議案以外の行


def _clusters(values: list[tuple[float, object]], tolerance: float) -> list[list[object]]:
    """高さの近いものをまとめる（上から順）。"""
    groups: list[tuple[float, list[object]]] = []
    for y, item in sorted(values, key=lambda pair: -pair[0]):
        if groups and abs(groups[-1][0] - y) <= tolerance:
            groups[-1][1].append(item)
        else:
            groups.append((y, [item]))
    return [items for _, items in groups]


def column_centers(glyphs: list[Glyph], printed_labels: tuple[int, ...] = ()) -> tuple[list[float], float]:
    """列番号（1, 2, … N）の並ぶ行から、列の中心と列番号の高さを決める。

    数字を高さでまとめ、隣り合う数字をつないで番号にする。1 から抜けなく
    並ぶ行のうち最も長いものを列番号の行とみなす。原本と照合済みの番号列が
    指定された会期では、その並びに一致する行だけを使う。
    """
    digits = [g for g in glyphs if unicodedata.normalize("NFKC", g.text).isdigit()]
    best: tuple[list[float], float] = ([], 0.0)
    for cluster in _clusters([(g.cy, g) for g in digits], 1.5):
        line = sorted(cluster, key=lambda g: g.x0)
        numbers: list[tuple[str, float, float]] = []  # (番号, 左端, 右端)
        for glyph in line:
            digit = unicodedata.normalize("NFKC", glyph.text)
            if numbers and glyph.x0 - numbers[-1][2] < glyph.size * 0.6:
                text, left, _ = numbers[-1]
                numbers[-1] = (text + digit, left, glyph.x1)
            else:
                numbers.append((digit, glyph.x0, glyph.x1))
        values = tuple(int(text) for text, _, _ in numbers)
        expected = printed_labels or tuple(range(1, len(values) + 1))
        if len(values) >= 10 and values == expected and len(values) > len(best[0]):
            best = ([(left + right) / 2 for _, left, right in numbers], statistics.mean(g.cy for g in line))
    if not best[0]:
        raise VoteTableError("原本と照合済みの列番号の行が見つかりません" if printed_labels
                             else "1 から並ぶ列番号の行が見つかりません")
    return best


def parse_legend(glyphs: list[Glyph]) -> dict[str, str]:
    """「会派名：略称…正式名　略称…正式名」の凡例を読む。凡例の無い頁（2頁目以降）は空。"""
    for cluster in _clusters([(g.cy, g) for g in glyphs], 1.5):
        line = sorted(cluster, key=lambda g: g.x0)
        text = ""
        for index, glyph in enumerate(line):
            if index and glyph.x0 - line[index - 1].x1 > glyph.size * 0.5:
                text += " "
            text += glyph.text
        if "会派名" not in text:
            continue
        body = re.split(r"会派名\s*[：:]", text, maxsplit=1)[-1]
        if re.search(r"\(cid:\d+\)", body):
            raise VoteTableError(f"会派名の凡例に未変換の文字があります: {body!r}")
        legend: dict[str, str] = {}
        for token in body.split():
            if "…" not in token:
                raise VoteTableError(f"会派名の凡例を区切れません: {token!r}")
            short, full = token.split("…", 1)
            legend[short.strip("・")] = full.strip("…")
        return legend
    return {}


def spanning_rules(rules: list[Rule], left: float, right: float, low: float, high: float, gap: float = 0.0) -> list[float]:
    """low〜high の高さにあり、left〜right を覆う横線の高さ（下から順）。

    議長の欄は縦書きのため上下の欄とつながり、横線がそこで途切れて左右と議長の欄の
    数本に分かれて引かれることがある。同じ高さの線分をつないでから覆い方を見る。
    議長の欄そのものに線が無いこともあるので、gap までの切れ目を1か所だけ許す。
    """
    rows: list[tuple[float, list[tuple[float, float]]]] = []
    for rule in sorted((r for r in rules if low < r.y < high), key=lambda r: r.y):
        if rows and abs(rows[-1][0] - rule.y) <= 1.2:
            rows[-1][1].append((rule.x0, rule.x1))
        else:
            rows.append((rule.y, [(rule.x0, rule.x1)]))
    found: list[float] = []
    for y, segments in rows:
        reach = None
        skipped = False
        # 表の左側（種別・番号・件名）の線分は見ない。賛否の列にかかる線分だけをつなぐ
        for x0, x1 in sorted(seg for seg in segments if seg[1] > left):
            if reach is None:
                if x0 > left:
                    break
                reach = x1
            elif x0 <= reach + 2:
                reach = max(reach, x1)
            elif not skipped and x0 <= reach + gap:
                skipped = True
                reach = max(reach, x1)
            else:
                break
        if reach is not None and reach >= right:
            found.append(round(y, 1))
    return found


def overflow_glyphs(glyphs: list[Glyph], left: float) -> set[Glyph]:
    """件名欄から右へはみ出し、賛否の列に重なった文字を返す。

    長い件名は欄で切れて見えるが、文字としてはPDFに残り、記号の列の上に乗る。
    件名の文字は前の字の右端に次の字の左端がぴったり接して並び、記号はその並びに
    重なる位置にある（高さ・大きさ・列の中心からのずれでは区別できない）。そこで
    表の左側の字から、右端に最もぴったり接する次の字を1字ずつたどり、たどれた字を
    はみ出しとみなす。件名の「欠」「除」「棄」などを記号と取り違えないため、記号の
    判定より先に除く。
    """
    found: set[Glyph] = set()
    for cluster in _clusters([(g.cy, g) for g in glyphs], 1.0):
        line = sorted(cluster, key=lambda g: g.x0)
        starts = [g for g in line if g.cx < left]
        if not starts:
            continue
        reach = max(starts, key=lambda g: g.x1)
        while True:
            following = [g for g in line if g.cx > reach.cx and g not in found and abs(g.cy - reach.cy) < 0.3]
            if not following:
                break
            best = min(following, key=lambda g: abs(g.x0 - reach.x1))
            if abs(best.x0 - reach.x1) >= reach.size * 0.3:
                break
            if best.cx >= left:
                found.add(best)
            reach = best
    return found


def parse_page(page: Page, page_number: int, printed_labels: tuple[int, ...] = ()) -> Table:
    """1頁分の表を読む。"""
    glyphs = page.glyphs
    cols, number_y = column_centers(glyphs, printed_labels)
    pitch = statistics.median(b - a for a, b in zip(cols, cols[1:]))
    left, right = cols[0] - pitch / 2, cols[-1] + pitch / 2

    def col_of(x: float) -> Optional[int]:
        index = min(range(len(cols)), key=lambda i: abs(cols[i] - x))
        return index if abs(cols[index] - x) < pitch * 0.45 else None

    # 記号の行（列番号より下）。件名欄からはみ出して列に重なった文字は除く
    overflow = overflow_glyphs(glyphs, left)
    in_table = [g for g in glyphs if g.cy < number_y - 1 and col_of(g.cx) is not None and g not in overflow]
    symbol_glyphs = [g for g in in_table if g.text in SYMBOLS]
    if not symbol_glyphs:
        raise VoteTableError(f"{page_number}頁に記号がありません")
    row_clusters = [c for c in _clusters([(g.cy, g) for g in symbol_glyphs], 1.5) if len(c) >= len(cols) // 2]
    if not row_clusters:
        raise VoteTableError(f"{page_number}頁に記号の行がありません")
    first_row_y = max(statistics.mean(g.cy for g in c) for c in row_clusters)

    # 見出しの罫線：列番号の下、最初の行の上。下から「見出しの下端」「議員名と会派の境」
    spanning = spanning_rules(page.rules, left + pitch, right - pitch, first_row_y, number_y - 2, gap=pitch * 1.2)
    merged: list[float] = []
    for y in spanning:
        if not merged or y - merged[-1] > 2.5:
            merged.append(y)
    if len(merged) < 2:
        raise VoteTableError(f"{page_number}頁の見出しの罫線が足りません（{merged}）")
    header_bottom, divider = merged[0], merged[1]

    names = ["" for _ in cols]
    groups = ["" for _ in cols]
    for glyph in sorted(glyphs, key=lambda g: (-g.cy, g.x0)):
        index = col_of(glyph.cx)
        if index is None:
            continue
        if divider < glyph.cy < number_y - 2:
            names[index] += glyph.text
        elif header_bottom < glyph.cy < divider:
            groups[index] += glyph.text

    # 議案番号：表の左側の文字を高さでまとめ、行ごとに「第N号議案」を探す
    label_lines: list[tuple[float, str, str]] = []
    stage_lines: list[tuple[float, str]] = []
    for cluster in _clusters([(g.cy, g) for g in glyphs if g.cx < left and g.cy < header_bottom], 1.5):
        line = sorted(cluster, key=lambda g: g.x0)
        text = unicodedata.normalize("NFKC", "".join(g.text for g in line))
        match = BILL_PATTERN.search(text)
        cy = statistics.mean(g.cy for g in line)
        # 平成29年第1回臨時会では議決後の議長交代を説明する欄外の※に文字対応表がない。
        if text.startswith("※") or re.match(r"^\(cid:734\)第[0-9]+号議案の議決後", text):
            continue
        if match:
            label_lines.append((cy, f"第{int(match.group(1))}号議案", text))
        elif NON_BILL_PATTERN.search(text):
            label_lines.append((cy, "", text))
        else:
            stage = STAGE_PATTERN.fullmatch(re.sub(r"\s+", "", text))
            if stage:
                stage_lines.append((cy, stage.group(1)))

    table = Table(names=names, groups=groups, group_names=parse_legend(glyphs))
    row_ys = sorted((statistics.mean(g.cy for g in c), c) for c in row_clusters)
    row_pitch = statistics.median(b[0] - a[0] for a, b in zip(row_ys, row_ys[1:])) if len(row_ys) > 1 else 30.0
    assignments: list[tuple[float, list[Glyph], int]] = []
    for y, cluster in sorted(row_ys, key=lambda pair: -pair[0]):
        nearest = sorted(range(len(label_lines)), key=lambda i: abs(label_lines[i][0] - y))
        if not nearest or abs(label_lines[nearest[0]][0] - y) > row_pitch * 0.6:
            raise VoteTableError(f"{page_number}頁の高さ {y:.0f} の行に議案番号がありません")
        assignments.append((y, cluster, nearest[0]))
    rows_per_label = Counter(label for _, _, label in assignments)
    stages_seen: dict[int, set[str]] = {}
    for y, cluster, label in assignments:
        number = label_lines[label][1]
        stage = ""
        if rows_per_label[label] > 1:
            # 1つの議案番号に記号の行が2行以上：修正案と原案の採決など。議決結果の欄の段階で区別する
            near = [s for s in stage_lines if abs(s[0] - y) <= row_pitch * 0.5]
            stage = min(near, key=lambda s: abs(s[0] - y))[1] if near else ""
            if not stage or stage in stages_seen.setdefault(label, set()):
                raise VoteTableError(f"{page_number}頁の議案番号 {number} が2行に当たり、採決の段階（修正案・原案）で区別できません")
            stages_seen[label].add(stage)
        symbols = ["" for _ in cols]
        for glyph in cluster:
            index = col_of(glyph.cx)
            if symbols[index]:
                raise VoteTableError(f"{page_number}頁 {number} の{index + 1}列目に記号が2つあります")
            symbols[index] = SYMBOLS[glyph.text]
        # 記号の行にある記号でない文字は控えておく。議長の列が決まってから、それ以外の列にあれば誤りにする
        unknown = [(col_of(g.cx), g.text) for g in in_table if abs(g.cy - y) <= 1.5 and g.text not in SYMBOLS]
        if not number:
            table.skipped.append(f"{page_number}頁 議員派遣の件")
            continue
        table.rows.append(TableRow(number, page_number, y, symbols, unknown, label_lines[label][2], stage))
    missing: list[str] = []
    for index, (cy, number, _) in enumerate(label_lines):
        if index in rows_per_label:
            continue
        # 無記名投票は、同じ高さの表決欄に公式の非公表注記がある場合だけ除く。
        note_glyphs = sorted((g for g in glyphs if g.cx >= left and abs(g.cy - cy) <= 2), key=lambda g: g.cx)
        notice = re.sub(r"\s+", "", "".join(g.text for g in note_glyphs))
        if number and SECRET_BALLOT_NOTICE in notice:
            table.skipped.append(f"{page_number}頁 {number}（無記名投票）")
        else:
            missing.append(number)
    if missing:
        raise VoteTableError(f"{page_number}頁に記号の行の無い議案番号があります: {missing}")

    # 種別の欄の「議員提出」（縦書き）の高さ。区長提出と同じ番号がある議案の区別に使う
    vertical = sorted((g for g in glyphs if g.cx < left and g.text in "議員提出"), key=lambda g: -g.cy)
    for index in range(len(vertical) - 3):
        run = vertical[index:index + 4]
        if "".join(g.text for g in run) == "議員提出" and max(g.cx for g in run) - min(g.cx for g in run) < 3:
            table.member_marker[page_number] = run[0].cy
            break
    return table


def parse_table(pages: list[Page], printed_labels: tuple[int, ...] = ()) -> Table:
    """全頁を読み、議員名・会派の並びが頁をまたいで同じことを確かめてつなぐ。"""
    tables = [parse_page(page, number, printed_labels) for number, page in enumerate(pages, start=1)]
    first = tables[0]
    # 議長の欄の縦書き（「議長は表決に加わりません。」）が、行の少ない頁では見出しまで
    # 伸びて議員名に混じることがある。その字を除いて比べ、見出しは1頁目のものを使う
    def bare(values: list[str]) -> list[str]:
        return [re.sub(f"[{CHAIR_TEXT}]", "", value) for value in values]

    for table in tables[1:]:
        if bare(table.names) != bare(first.names) or bare(table.groups) != bare(first.groups):
            raise VoteTableError("頁によって議員名・会派の並びが違います")
        first.rows.extend(table.rows)
        first.skipped.extend(table.skipped)
        first.member_marker.update(table.member_marker)
        for short, full in table.group_names.items():
            if first.group_names.setdefault(short, full) != full:
                raise VoteTableError(f"頁によって会派 {short} の正式名が違います")
    return first


# --------------------------------------------------------------------- 名寄せ・照合


def normalize_name(name: str) -> str:
    """空白と字形の揺れを落として突き合わせ用の形にする。"""
    return re.sub(r"[\s　]+", "", unicodedata.normalize("NFKC", str(name)))


def name_index(people: list[dict], extra_forms: dict[str, list[str]]) -> dict[str, set[str]]:
    """氏名の表記 → 人物IDの集合。表記が2人に当たるときは集合に2人入る。"""
    index: dict[str, set[str]] = {}
    for person in people:
        forms = [person.get("name", ""), *(person.get("aliases") or []), *extra_forms.get(person["id"], [])]
        for form in forms:
            if form:
                index.setdefault(normalize_name(form), set()).add(person["id"])
    return index


def resolve_names(names: list[str], index: dict[str, set[str]]) -> list[str]:
    ids: list[str] = []
    for name in names:
        found = index.get(normalize_name(name), set())
        if len(found) != 1:
            reason = "人物台帳にありません" if not found else f"{len(found)}人に当たります: {sorted(found)}"
            raise VoteTableError(f"議員名 {name!r} を結び付けられません（{reason}）")
        ids.append(next(iter(found)))
    if len(set(ids)) != len(ids):
        raise VoteTableError("同じ議員が2つの列に結び付きました")
    return ids


def resolve_marks(rows: list[TableRow], session_id: str) -> list[str]:
    """行ごとに記号列を確定する。議事を進行した人（表決に加わらない）は「長」にする。

    ・空欄は、その行で議事を進行した人の1欄だけ。議長が会期の途中で替わる
      （臨時会で議長選挙がある）ことがあるので、議長の列は行ごとに決める
    ・「※1」などの印は、欄外の注記を人が読んで FOOTNOTE_MARKS に登録した意味に置き換える。
      登録の無い印があれば止まる
    ・それ以外の欄に記号でない文字があれば止まる（議長の欄の縦書きは除く）
    """
    result: list[str] = []
    for row in rows:
        marks: dict[int, str] = {}
        for column, text in row.unknown:
            marks[column] = marks.get(column, "") + text
        symbols = list(row.symbols)
        for column, text in list(marks.items()):
            meaning = FOOTNOTE_MARKS.get((session_id, unicodedata.normalize("NFKC", text)))
            if meaning is None and not text.startswith("※") and not text.startswith("(cid:"):
                continue
            if meaning is None:
                raise VoteTableError(f"{row.page}頁 {row.number} の{column + 1}列目の注記 {text!r} の意味が未登録です"
                                     "（欄外の注記を読み、FOOTNOTE_MARKS に足す）")
            if symbols[column]:
                raise VoteTableError(f"{row.page}頁 {row.number} の{column + 1}列目に記号と注記の両方があります")
            symbols[column] = meaning
            del marks[column]
        blanks = [i for i, symbol in enumerate(symbols) if not symbol]
        presiding = blanks + [i for i, symbol in enumerate(symbols) if symbol == CHAIR]
        # 「本議案は議長を含む出席議員の3分の2以上…」（特別多数議決）は議長も表決に加わる
        if not presiding and VOTING_CHAIR_PATTERN.search(row.text):
            stray = [text for text in marks.values() if not text.startswith("※")]
            if stray:
                raise VoteTableError(f"{row.page}頁 {row.number} に読めない記号 {stray} があります")
            result.append("".join(symbols))
            continue
        if len(presiding) != 1:
            raise VoteTableError(f"{row.page}頁 {row.number} で、空欄（議事進行）が1欄になりません"
                                 f"（{[i + 1 for i in presiding]}列目）")
        chair = presiding[0]
        stray = [text for column, text in marks.items() if column != chair and not text.startswith("※")]
        if stray:
            raise VoteTableError(f"{row.page}頁 {row.number} に読めない記号 {stray} があります")
        symbols[chair] = CHAIR
        result.append("".join(symbols))
    return result


def match_bills(rows: list[TableRow], ledger: list[dict], member_marker: dict[int, float]) -> list[str]:
    """表の行を議案台帳の番号（例: "第12号議案"・"議員提出第3号議案"）に結び付ける。

    区長提出と議員提出は番号が重なることがある。議員提出は表の最後にまとまって並ぶので、
    同じ番号が両方にあるときは、種別の欄の「議員提出」より下の行を議員提出とする。
    """
    # 台帳の番号の書き方は年で違う（令和8年は「第57号」、ほかは「第57号議案」）。表の書き方にそろえて
    # 突き合わせ、返すのは台帳の書き方（画面の議案IDと同じ形）にする
    ledger_keys: dict[str, str] = {}
    for bill in ledger:
        key = normalize_name(bill["number"])
        ledger_keys[key if key.endswith("議案") else key + "議案"] = key
    available = set(ledger_keys)
    taken: set[str] = set()
    result: list[str] = []
    member_block = False
    staged: dict[str, str] = {}  # 2回以上採決した議案の、表の番号 → 結び付けた台帳の番号
    for row in rows:
        if row.stage and row.number in staged:
            result.append(staged[row.number])
            continue
        mayor, member = row.number, "議員提出" + row.number
        marker = member_marker.get(row.page)
        below_marker = marker is not None and row.cy <= marker + 1
        options = [key for key in (mayor, member) if key in available and key not in taken]
        if member_block or (member in options and (mayor not in options or below_marker)):
            choice = member
        elif mayor in options:
            choice = mayor
        else:
            raise VoteTableError(f"{row.page}頁の {row.number} が議案台帳に見当たりません")
        if choice not in options:
            raise VoteTableError(f"{row.page}頁の {row.number} を議員提出として台帳に結び付けられません")
        member_block = member_block or choice == member
        taken.add(choice)
        result.append(ledger_keys[choice])
        if row.stage:
            staged[row.number] = ledger_keys[choice]
    return result


@dataclass
class Session:
    id: str
    name: str
    file: str
    checked_at: str
    groups: list[tuple[str, list[str]]]
    group_names: dict[str, str]
    rows: list[tuple]                 # (議案番号, 頁, 記号列[, 採決の段階])
    unmatched: list[str]              # 台帳にあるが表に無い議案（決算の認定など）


def build_session(meeting: dict, pdf: Path, url: str, checked_at: str,
                  ledger: list[dict], index: dict[str, set[str]]) -> Session:
    """1会期分を読み、すべての検査に通ったら Session を返す。"""
    table = parse_table(read_pdf(pdf), PRINTED_COLUMN_LABELS.get(meeting["id"], ()))
    ids = resolve_names(table.names, index)

    if any(not group for group in table.groups):
        raise VoteTableError("会派の欄が空の列があります")
    for group in set(table.groups) - {UNAFFILIATED}:
        if group not in table.group_names:
            raise VoteTableError(f"会派 {group} が凡例にありません（凡例: {table.group_names}）")

    marks = resolve_marks(table.rows, meeting["id"])

    numbers = match_bills(table.rows, ledger, table.member_marker)

    # 列の並びのまま、同じ会派が続く範囲ごとにまとめる
    groups: list[tuple[str, list[str]]] = []
    for group, member_id in zip(table.groups, ids):
        if groups and groups[-1][0] == group:
            groups[-1][1].append(member_id)
        else:
            if any(existing == group for existing, _ in groups):
                raise VoteTableError(f"会派 {group} の列が離れて並んでいます")
            groups.append((group, [member_id]))

    rows = [(number, row.page, symbols, row.stage) for number, row, symbols in zip(numbers, table.rows, marks)]
    used = set(numbers)
    unmatched = [bill["number"] for bill in ledger if normalize_name(bill["number"]) not in used]
    file = url.rsplit("/", 1)[-1]
    return Session(meeting["id"], meeting["name"], file, checked_at, groups,
                   {g: table.group_names[g] for g, _ in groups if g != UNAFFILIATED}, rows, unmatched)


# --------------------------------------------------------------------- 入出力


def load_ledger() -> tuple[list[dict], dict[str, list[dict]]]:
    """会期一覧と会期ごとの議案台帳を node で読む（全件版 *-complete.js を含む）。"""
    script = r"""
      global.window = {};
      const fs = require("fs");
      require("./data/site.js");
      for (const year of window.SHINAGAWA_DB.site.years.filter(year => year.available)) {
        require("./" + year.file);
        if (year.supplement) require("./" + year.supplement);
      }
      const meetings = [], bills = {};
      for (const year of Object.values(window.SHINAGAWA_DB.years)) {
        for (const m of year.meetings || []) meetings.push({ id: m.id, name: m.name || m.label });
        for (const b of year.bills || []) (bills[b.meetingId] ??= []).push({ number: b.number, proposer: b.proposer });
      }
      process.stdout.write(JSON.stringify({ meetings, bills }));
    """
    output = subprocess.run(["node", "-e", script], cwd=ROOT, check=True, capture_output=True, text=True).stdout
    data = json.loads(output)
    meetings = [m for m in data["meetings"] if MEETING_PATTERN.match(m["id"])]
    return meetings, data["bills"]


def load_people() -> tuple[list[dict], dict[str, list[str]]]:
    sys.path.insert(0, str(ROOT / "scripts"))
    from resolve_speaker import _load_js  # 名簿ファイルの読み方をそろえる

    people = _load_js(ROOT / "data" / "people.js", "peopleData")["people"]
    members = _load_js(ROOT / "data" / "members.js", "membersData")["members"]
    former = _load_js(ROOT / "data" / "former-members.js", "formerMembersData")["members"]
    extra: dict[str, list[str]] = {}
    for item in [*members, *former]:
        extra.setdefault(item["id"], []).extend(v for v in (item.get("name"), item.get("kana")) if v)
    return people, extra


def schedule_url(meeting_id: str) -> str:
    era, rest = meeting_id.split("-")
    if meeting_id == "r01-1t":
        # 2019年の第1回定例会は改元前に開催された。
        era = "h31"
    # 平成の定例会の入口は、令和の入口と違って末尾に t が付かない。
    suffix = "" if era.startswith("h") and rest[1] == "t" else rest[1]
    return f"{SITE}/katsudou/honkaigi-schedule/{era}_0{rest[0]}{suffix}"


def find_pdf_url(page_html: str) -> Optional[str]:
    """日程ページから「賛否」と書かれたPDFのリンクを1つ探す。2つ以上なら決めない。"""
    found = []
    for match in re.finditer(r'<a[^>]+href="([^"]+\.pdf)"[^>]*>(.*?)</a>', page_html, re.S):
        if "賛否" in re.sub(r"<[^>]+>", "", match.group(2)):
            found.append(match.group(1))
    found = list(dict.fromkeys(found))
    if len(found) > 1:
        raise VoteTableError(f"賛否のPDFが2つあります: {found}")
    return found[0] if found else None


def fetch(url: str, path: Path) -> None:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=60) as response:
        path.write_bytes(response.read())
    time.sleep(FETCH_INTERVAL)


def cached_source(meeting_id: str, download: bool) -> Optional[tuple[Path, str, str]]:
    """会期のPDF（キャッシュ）とURL・取得日を返す。賛否のPDFが無い会期は None。"""
    CACHE.mkdir(parents=True, exist_ok=True)
    meta_path = CACHE / f"{meeting_id}.json"
    pdf_path = CACHE / f"{meeting_id}.pdf"
    if meta_path.exists() and pdf_path.exists():
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        return pdf_path, meta["url"], meta["checkedAt"]
    if not download:
        return None
    page_path = CACHE / f"page_{meeting_id}.html"
    fetch(schedule_url(meeting_id), page_path)
    href = find_pdf_url(page_path.read_text(encoding="utf-8", errors="replace"))
    if not href:
        return None
    url = href if href.startswith("http") else SITE + href
    if not url.startswith(PDF_PREFIX):
        raise VoteTableError(f"想定外の場所のPDFです: {url}")
    fetch(url, pdf_path)
    checked_at = date.today().isoformat()
    meta_path.write_text(json.dumps({"url": url, "checkedAt": checked_at}, ensure_ascii=False), encoding="utf-8")
    return pdf_path, url, checked_at


OUTPUT_HEADER = [
    "// 品川区議会DB データファイル（会派別・議員別の表決）",
    "// 自動生成: python3 scripts/prepare_votes.py --write。手で編集しない。",
    "// 出典は会期ごとの「議決議案と各議員の賛否の状況」（区議会公式PDF）。",
    "(() => {",
    "  const add = window.SHINAGAWA_CIVIC_SOURCES.addVoteSession;",
]
OUTPUT_LINE = re.compile(r'^  add\("([hr]\d\d-\d[tr])", (\{.*\})\);$')


def row_entry(row: tuple, common: str) -> list:
    """1行分の書き出し。[番号, 頁]、記号が共通と違えば [番号, 頁, 記号列]、
    採決の段階があれば [番号, 頁, 記号列（共通と同じなら null）, 段階]。"""
    number, page, symbols = row[0], row[1], row[2]
    stage = row[3] if len(row) > 3 else ""
    if stage:
        return [number, page, None if symbols == common else symbols, stage]
    return [number, page] if symbols == common else [number, page, symbols]


def session_line(session: Session) -> str:
    """1会期分の行。共通の記号列を1本持ち、違う行だけ記号を書く。"""
    # いちばん多い記号列。同じ数なら表で先に出るものにする（実行ごとに出力が変わらないように）
    counts: dict[str, int] = {}
    for row in session.rows:
        counts[row[2]] = counts.get(row[2], 0) + 1
    common = max(counts, key=lambda symbols: counts[symbols])
    payload = {
        "name": session.name, "file": session.file, "checkedAt": session.checked_at,
        "groups": [[group, " ".join(members)] for group, members in session.groups],
        "groupNames": session.group_names,
        "common": common,
        "rows": [row_entry(row, common) for row in session.rows],
    }
    return f"  add({json.dumps(session.id)}, {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))});"


def render_lines(lines: dict[str, str]) -> str:
    return "\n".join([*OUTPUT_HEADER, *(lines[key] for key in sorted(lines)), "})();"]) + "\n"


def render(sessions: list[Session]) -> str:
    """data/votes.js の本文（作り直した会期だけから組み立てる）。"""
    return render_lines({session.id: session_line(session) for session in sessions})


def parse_output(text: str) -> dict[str, str]:
    """既存の data/votes.js から、会期ID → その会期の行 を取り出す。"""
    lines: dict[str, str] = {}
    for line in text.splitlines():
        match = OUTPUT_LINE.match(line)
        if match:
            lines[match.group(1)] = line
    return lines


def merge_output(existing: str, sessions: list[Session]) -> str:
    """作り直した会期だけを差し替え、ほかの会期は前回の行のまま残す。

    `--only` の部分実行や、キャッシュの無い環境で一部の会期を読めなかったときに、
    既存の表決を消さないため。1会期も作り直せなかったときは書かずに止める。
    """
    if not sessions:
        raise VoteTableError("作り直せた会期が1つも無いため、data/votes.js を書きません")
    lines = parse_output(existing)
    lines.update({session.id: session_line(session) for session in sessions})
    return render_lines(lines)


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n", 1)[0])
    parser.add_argument("--fetch", action="store_true", help="キャッシュに無い日程ページ・PDFを取得する")
    parser.add_argument("--write", action="store_true",
                        help="検査に通った会期を data/votes.js で差し替える（作り直さなかった会期は前回のまま残す）")
    parser.add_argument("--report", action="store_true", help="会期ごとの結果を表示する")
    parser.add_argument("--only", nargs="*", help="この会期IDだけを処理する")
    args = parser.parse_args(argv)

    meetings, ledger = load_ledger()
    people, extra = load_people()
    index = name_index(people, extra)

    sessions: list[Session] = []
    failures: list[tuple[str, str]] = []
    for meeting in meetings:
        if args.only and meeting["id"] not in args.only:
            continue
        try:
            source = cached_source(meeting["id"], download=args.fetch)
            if source is None:
                failures.append((meeting["id"], "賛否のPDFがキャッシュに無い、または公開されていません"))
                continue
            pdf, url, checked_at = source
            session = build_session(meeting, pdf, url, checked_at, ledger.get(meeting["id"], []), index)
        except VoteTableError as error:
            failures.append((meeting["id"], str(error)))
            continue
        sessions.append(session)
        if args.report:
            split = sum("×" in row[2] for row in session.rows)
            extra_note = f" 台帳のみ: {session.unmatched}" if session.unmatched else ""
            print(f"OK  {session.id} {session.name} {len(session.groups)}会派 "
                  f"{sum(len(m) for _, m in session.groups)}列 {len(session.rows)}件（割れ {split}）{extra_note}")
    for meeting_id, reason in failures:
        print(f"NG  {meeting_id} {reason}")
    print(f"検査に通った会期 {len(sessions)} / 落ちた会期 {len(failures)}")

    if args.write:
        existing = OUTPUT.read_text(encoding="utf-8") if OUTPUT.exists() else ""
        try:
            text = merge_output(existing, sessions)
        except VoteTableError as error:
            print(error)
            return 1
        kept = sorted(set(parse_output(existing)) - {session.id for session in sessions})
        OUTPUT.write_text(text, encoding="utf-8")
        print(f"{OUTPUT.name} の {len(sessions)} 会期を作り直しました"
              + (f"（前回のまま残した会期 {len(kept)}: {' '.join(kept)}）" if kept else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
