#!/usr/bin/env python3
"""品川区の「区長交際費の支出状況」から data/kucho-kosaihi.js を作る。

一覧ページ（/kucho/kosaihi/index.html）から年度ごとのページをたどる。年度ページには
月ごとの件数・金額の表と、月ごとの明細PDF（日・件名・金額）がある。0件の月にPDFは無い。

使い方:
    python3 scripts/prepare_kucho_kosaihi.py              # 公式サイトから取得（PDFごとに2秒あける）
    python3 scripts/prepare_kucho_kosaihi.py --from-dir D # 保存済みの index.html・年度ページ・pdf/ を読む
    python3 scripts/prepare_kucho_kosaihi.py --refresh-archive  # 過年度を Web Archive から読み直す（ふだんは不要）
    python3 scripts/prepare_kucho_kosaihi.py --import-warp D    # WARP で保存した令和4年度の HTML・PDF（通信しない）を読み、過年度ファイルへ加える

明細PDFに区分の欄は無いので、区分は作らない。
明細の件数・金額の和が、PDFの合計行と年度ページの月別表の両方と合わなければ止める。

平成29年度〜令和3年度は、旧区サイト（2026年10月のリニューアルで消え、転送も無い）の年度ページと
明細PDFを Web Archive の保存版から読む（OLD_YEARS）。明細PDFの保存版が無い7か月は、旧区サイトの
月ごとのページ（日・件名・金額の表）の保存版から読む（OLD_MONTH_PAGES）。どちらも月別表と照合する。
保存版は変わらないので、読んだ結果は data/kucho-kosaihi-archive.json に持ち、ふだんの更新ではそれを合流させる
（Web Archive を80回ほど取りに行かずに済み、Web Archive の不調で最新年度の更新が止まらない）。
令和4年度は Web Archive の保存版が年度の途中（令和4年7月）のものしか無い。国立国会図書館の WARP が
年度の終了後（令和5年4月の更新後）に保存した年度ページと明細PDF4本から読む（WARP_YEARS）。
WARP は robots.txt で機械取得を禁じているので、通信しない。ブラウザで開いて保存した HTML と PDF
（reiwa4.html、pdf/reiwa4_1.pdf〜）を --import-warp で読み、結果を同じ archive.json に持つ。
"""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
import time
import unicodedata
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path
from urllib.parse import urljoin

sys.path.insert(0, str(Path(__file__).resolve().parent))

import pdf_text  # noqa: E402
from pdf_text import Glyph  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "data" / "kucho-kosaihi.js"
# 過年度（旧区サイトの保存版から読んだ年度）。--refresh-archive のときだけ作り直す
ARCHIVE = ROOT / "data" / "kucho-kosaihi-archive.json"
INDEX_URL = "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/index.html"
USER_AGENT = "shinagawa-gikai-db (+https://taku3516.github.io/shinagawa-gikai-db/)"
WAIT_SECONDS = 2

# 文字を取り出せない明細PDFは、PDFを画像として見て書き写した。月別表の件数・金額と照合する。
#   r05-04: 一部の文字の対応表（ToUnicode）が無く、Adobe-Japan1 の表にも無い字がある
#   r08-09: 文字ではなく図形で描かれていて、文字の層が無い
TRANSCRIBED = {
    "r05-04": {"pdf": "reiwa5_1.pdf", "items": [
        {"day": 9, "title": "陸上自衛隊第一師団創立六十一周年・練馬駐屯地創設七十二周年記念式典", "amount": 4000},
        {"day": 12, "title": "東京青年会議所品川区委員会OB・OG会春季例会", "amount": 12000},
        {"day": 16, "title": "東京宮古同郷会総会懇談会", "amount": 8000},
        {"day": 27, "title": "江東区長香典", "amount": 10000},
    ]},
    "r08-09": {"pdf": "reiwa9.pdf", "items": [
        {"day": 8, "title": "昭和医科大学理事長香典", "amount": 10000},
    ]},
}


# 旧区サイトの年度ページ・月ごとのページの所在（URLと保存版の日時）は kucho_kosaihi_archive.py にある
from kucho_kosaihi_archive import OLD_MONTH_PAGES, OLD_SITE, OLD_YEARS, WARP_YEARS  # noqa: E402,F401

ERAS = {"令和": ("r", 2018), "平成": ("h", 1988)}
# 旧区サイトの年度ページの月別表の誤り。別々の資料2つで裏付けを取った値に直し、表の値を discrepancy に残す
YEAR_TABLE_ERRORS = {
    # 明細PDF（heisei30_9.pdf の明細の和と合計行）と、旧区サイトの月ごとのページ（平成31年2月5日更新）は
    # どちらも86件・671,000円。年度ページの月別表だけが971,000円
    "h30-01": {"table": 971000, "corrected": 671000,
               "note": "年度ページの月別表は971,000円としていますが、明細PDF（明細の和と合計行）と"
                       "旧区サイトの月ごとのページはどちらも671,000円です。671,000円で載せています。"},
}

# 年度ページの「お問い合わせ」に載っている担当。ページから消えたら止めて、ここを直す
CONTACT = "総務課 秘書担当"


def month_label(period_id: str) -> str:
    """期間ID（r07-01 など）を暦の年月（令和8年1月）にする。年度の1〜3月は翌年。"""
    fiscal, month = int(period_id[1:3]), int(period_id[-2:])
    return f"令和{fiscal + (1 if month < 4 else 0)}年{month}月"


def date_label(iso: str) -> str:
    """ISO日付（2026-11-30）を令和の日付（令和8年11月30日）にする。"""
    year, month, day = (int(part) for part in iso.split("-"))
    return f"令和{year - 2018}年{month}月{day}日"


def check_contact(page: str) -> None:
    if CONTACT not in text(page):
        raise ValueError(f"公式ページの問い合わせ先に「{CONTACT}」が見当たりません。CONTACT を確かめてください")


def guide(checked_at: str) -> list[dict]:
    """ページの「このページの見方」。公式ページと明細PDFから確かめられることだけを書く。"""
    transcribed = "・".join(f"{month_label(period_id)}分" for period_id in sorted(TRANSCRIBED))
    return [
        {"heading": "公開のしかた",
         "text": "品川区は、月ごとの件数・金額の表と、月ごとの明細PDF（日・件名・金額）を公開しています。件数が0の月には明細PDFがありません。"},
        {"heading": "区分",
         "text": "明細PDFに区分（会費・香典などの種類）の欄はありません。このページでも区分では分けていません。"},
        {"heading": "支出の基準",
         "text": f"品川区の区長交際費のページには、支出の基準は掲載されていません（{date_label(checked_at)}確認）。"
                 "議長交際費は、議長が決定した支出基準が公開されています。",
         "link": {"label": "議長交際費の支出基準を見る", "url": "gicho-kosaihi.html#standards-root"}},
        {"heading": "書き写した月",
         "text": f"{transcribed}の明細PDFは文字を取り出せないため、PDFを画像として見て書き写しました。"
                 "件数・金額が公式の月別表と一致することを確かめています。"},
        {"heading": "過去の年度",
         "text": "平成29年度〜令和3年度は、2026年10月のリニューアルで消えた旧区サイトの年度ページと明細PDFを、"
                 "Web Archive の保存版から載せています。明細PDFの保存版が無い月は、旧区サイトの月ごとのページの保存版から載せ、"
                 "どちらも件数・金額が年度ページの月別表と一致することを確かめています。"
                 "令和4年度は、年度ページの保存版が年度の途中のものしか無いため載せていません。"},
        {"heading": "問い合わせ先",
         "text": f"品川区 {CONTACT}（品川区の区長交際費のページに記載）"},
    ]


def text(fragment: str) -> str:
    plain = html.unescape(re.sub(r"<[^>]+>", "", fragment))
    return re.sub(r"[\s　]+", " ", plain).strip()


def number(value: str) -> int:
    digits = re.sub(r"\D", "", unicodedata.normalize("NFKC", value))
    return int(digits) if digits else 0


def fiscal_order(period_id: str) -> int:
    """年度内の並び順（4月が0、翌3月が11）。"""
    return (int(period_id[-2:]) + 8) % 12


def fiscal_year_of(reiwa: int, month: int) -> int:
    return reiwa if month >= 4 else reiwa - 1


def parse_year_page(page: str, url: str) -> dict:
    """年度ページから、年度と月ごとの件数・金額・明細PDFのURLを読む。"""
    title = unicodedata.normalize("NFKC", text(re.search(r"<title>(.*?)</title>", page, re.S).group(1)))
    match = re.search(r"令和(\d+)年度", title)
    if not match:
        raise ValueError(f"年度が読めません: {title}")
    fiscal = int(match.group(1))
    year_id = f"r{fiscal:02d}"

    pdfs: dict[tuple[int, int], str] = {}
    for href, label in re.findall(r'<a[^>]+href="([^"]+\.pdf)"[^>]*>(.*?)</a>', page, re.S):
        found = re.search(r"令和(\d+)年(\d+)月分", unicodedata.normalize("NFKC", text(label)))
        if found:
            pdfs[(int(found.group(1)), int(found.group(2)))] = urljoin(url, href)

    months = []
    table = re.search(r"<table.*?</table>", page, re.S)
    if not table:
        raise ValueError(f"{year_id}: 月別の表がありません")
    for cells in re.findall(r"<tr>(.*?)</tr>", table.group(0), re.S):
        values = [unicodedata.normalize("NFKC", text(cell)) for cell in re.findall(r"<td[^>]*>(.*?)</td>", cells, re.S)]
        if not values:
            continue
        found = re.fullmatch(r"令和(\d+)年 ?(\d+)月", f"{values[0]} {values[1]}".replace("  ", " "))
        if len(values) != 4 or not found:
            raise ValueError(f"{year_id}: 月別の表の行を読めません: {values}")
        reiwa, month = int(found.group(1)), int(found.group(2))
        if fiscal_year_of(reiwa, month) != fiscal:
            raise ValueError(f"{year_id}: 年度の外の月があります: {values}")
        months.append({"id": f"{year_id}-{month:02d}", "label": f"{month}月", "count": number(values[2]),
                       "amount": number(values[3]), "pdf": pdfs.pop((reiwa, month), None)})
    if pdfs:
        raise ValueError(f"{year_id}: 月別の表に無い月の明細PDFがあります: {sorted(pdfs)}")
    months.sort(key=lambda month: fiscal_order(month["id"]))
    return {"id": year_id, "label": f"令和{fiscal}年度", "url": url, "months": months}


def era_year(era: str, year: str) -> int:
    """「令和」「元」などを西暦にする。"""
    return ERAS[era][1] + (1 if year == "元" else int(year))


def parse_old_year_page(page: str, url: str) -> dict:
    """旧区サイトの年度ページから、年度と月ごとの件数・金額・明細PDFのURLを読む。

    年の欄は年が変わる行にだけ書かれ、ほかの行は空か省かれている。件数には &nbsp; が混じる。
    """
    title = unicodedata.normalize("NFKC", text(re.search(r"<title>(.*?)</title>", page, re.S).group(1)))
    match = re.search(r"(令和|平成)(元|\d+)年度", title)
    if not match:
        raise ValueError(f"年度が読めません: {title}")
    prefix, _ = ERAS[match.group(1)]
    fiscal_number = 1 if match.group(2) == "元" else int(match.group(2))
    fiscal = era_year(match.group(1), match.group(2))
    year_id = f"{prefix}{fiscal_number:02d}"
    label = f"{match.group(1)}{'元' if fiscal_number == 1 else fiscal_number}年度"

    pdfs: dict[tuple[int, int], str] = {}
    for href, link in re.findall(r'<a[^>]+href="([^"]+\.pdf)"[^>]*>(.*?)</a>', page, re.S):
        found = re.search(r"(令和|平成)(元|\d+)年(\d+)月分", unicodedata.normalize("NFKC", text(link)))
        if found:
            pdfs[(era_year(found.group(1), found.group(2)), int(found.group(3)))] = urljoin(url, href)

    table = re.search(r"<table.*?</table>", page, re.S)
    if not table:
        raise ValueError(f"{year_id}: 月別の表がありません")
    months, calendar_year = [], None
    for cells in re.findall(r"<tr[^>]*>(.*?)</tr>", table.group(0), re.S):
        values = [re.sub(r"\s", "", unicodedata.normalize("NFKC", text(cell))) for cell in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", cells, re.S)]
        if not values or values[-1].startswith("金額"):
            continue
        if len(values) == 4:
            found = re.fullmatch(r"(令和|平成)(元|\d+)年", values[0])
            if found:
                calendar_year = era_year(found.group(1), found.group(2))
            elif values[0]:
                raise ValueError(f"{year_id}: 年の欄を読めません: {values}")
            values = values[1:]
        month_match = re.fullmatch(r"(\d+)月", values[0]) if len(values) == 3 else None
        if not month_match or calendar_year is None:
            raise ValueError(f"{year_id}: 月別の表の行を読めません: {values}")
        month = int(month_match.group(1))
        if (calendar_year if month >= 4 else calendar_year - 1) != fiscal:
            raise ValueError(f"{year_id}: 年度の外の月があります: {calendar_year}年{month}月")
        months.append({"id": f"{year_id}-{month:02d}", "label": f"{month}月", "count": number(values[1]),
                       "amount": number(values[2]), "pdf": pdfs.pop((calendar_year, month), None)})
    if pdfs:
        raise ValueError(f"{year_id}: 月別の表に無い月の明細PDFがあります: {sorted(pdfs)}")
    months.sort(key=lambda month: fiscal_order(month["id"]))
    return {"id": year_id, "label": label, "url": url, "months": months}


def correct_year_table(month: dict) -> None:
    """年度ページの月別表の既知の誤りを直し、表の値を discrepancy に残す。"""
    error = YEAR_TABLE_ERRORS.get(month["id"])
    if not error:
        return
    if month["amount"] != error["table"]:
        raise ValueError(f"{month['id']}: 月別表が {month['amount']} 円になっています。YEAR_TABLE_ERRORS を見直してください")
    month["amount"] = error["corrected"]
    month["discrepancy"] = {"tableAmount": error["table"], "note": error["note"]}


def parse_month_page(page: str) -> tuple[list[dict], tuple[int, int] | None]:
    """旧区サイトの月ごとのページ（月・日・件名・金額の表）から (明細, 合計行の (件数, 金額)) を返す。"""
    table = re.search(r"<table.*?</table>", page, re.S)
    if not table:
        raise ValueError("月ごとのページに表がありません")
    items: list[dict] = []
    total = None
    for cells in re.findall(r"<tr[^>]*>(.*?)</tr>", table.group(0), re.S):
        values = [unicodedata.normalize("NFKC", text(cell)) for cell in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", cells, re.S)]
        if not values or values[0] == "月":
            continue
        if re.fullmatch(r"(合)?計", re.sub(r"\s", "", values[0])):
            total = (len(items), number(values[-1]))
            continue
        if len(values) != 4 or not values[0].isdigit() or not values[1].isdigit():
            raise ValueError(f"月ごとのページの行を読めません: {values}")
        items.append({"day": int(values[1]), "title": values[2], "amount": number(values[3])})
    return items, total


def _column_text(glyphs: list[Glyph]) -> str:
    """1つの欄の文字を、行まとめの規則（pdf_text.group_lines）で文字列にする。"""
    ordered = sorted(glyphs, key=lambda glyph: (-round(glyph.y0), glyph.x0))
    return "".join(line[4] for line in pdf_text.group_lines(ordered)).strip()


def parse_detail_page(glyphs: list[Glyph]) -> tuple[list[dict], tuple[int, int] | None]:
    """明細PDF1頁分の文字から (明細, 合計行の (件数, 金額)) を返す。

    列は文字の位置で分ける。件名の欄の左端は見出しより下にある数字以外の文字の最も左、
    日の欄はそれより左で終わる文字、金額の欄は見出し「金額」の少し左から。
    """
    visible = [glyph for glyph in glyphs if glyph.text.strip()]
    heads = [glyph for glyph in visible if glyph.text == "日"]
    amount_heads = [glyph for glyph in visible if glyph.text == "金"]
    if not heads or not amount_heads:
        return [], None
    head_y = max(glyph.y0 for glyph in heads)
    amount_left = max(amount_heads, key=lambda glyph: glyph.y0).x0 - 15
    body = [glyph for glyph in visible if glyph.y1 < head_y]
    titles = [glyph for glyph in body if not glyph.text.isdigit() and glyph.x0 < amount_left]
    if not titles:
        return [], None
    title_left = min(glyph.x0 for glyph in titles)

    rows: list[list[Glyph]] = []
    for glyph in sorted(body, key=lambda glyph: -glyph.y0):
        if rows and abs(rows[-1][0].y0 - glyph.y0) <= 3:
            rows[-1].append(glyph)
        else:
            rows.append([glyph])

    items: list[dict] = []
    total = None
    for row in rows:
        day = _column_text([glyph for glyph in row if glyph.x1 <= title_left - 2])
        title = _column_text([glyph for glyph in row if glyph.x1 > title_left - 2 and glyph.x0 < amount_left])
        amount = _column_text([glyph for glyph in row if glyph.x0 >= amount_left])
        if "合計" in title:
            count = re.search(r"(\d+)\s*件", unicodedata.normalize("NFKC", title))
            total = (int(count.group(1)) if count else 0, number(amount))
            continue
        if title and not day and not amount and items:
            items[-1]["title"] += title  # 件名が欄の中で折り返している
            continue
        if not (day.isdigit() and title and re.fullmatch(r"[\d,]+", amount)):
            raise ValueError(f"明細の行を読めません: 日={day!r} 件名={title!r} 金額={amount!r}")
        items.append({"day": int(day), "title": title, "amount": number(amount)})
    return items, total


def parse_detail_pdf(data: bytes) -> tuple[list[dict], tuple[int, int] | None]:
    doc = pdf_text.Document(data)
    items: list[dict] = []
    total = None
    for page in doc.pages():
        page_items, page_total = parse_detail_page(pdf_text.page_glyphs(doc, page))
        items += page_items
        total = page_total or total
    return items, total


def verify_month(month: dict, items: list[dict], total: tuple[int, int] | None) -> None:
    """明細の和を、PDFの合計行と年度ページの月別表の両方と照合する。"""
    summed = (len(items), sum(item["amount"] for item in items))
    expected = (month["count"], month["amount"])
    if summed != expected:
        raise ValueError(f"{month['id']}: 明細の和 {summed} が月別表 {expected} と違います")
    if total is not None and total != expected:
        raise ValueError(f"{month['id']}: PDFの合計行 {total} が月別表 {expected} と違います")


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read()


class Source:
    """公式サイトから取るか、保存済みのフォルダから読むか。"""

    def __init__(self, from_dir: Path | None) -> None:
        self.from_dir = from_dir

    def page(self, url: str) -> str:
        if self.from_dir:
            return (self.from_dir / url.rsplit("/", 1)[-1]).read_text(encoding="utf-8")
        time.sleep(WAIT_SECONDS)
        return fetch(url).decode("utf-8")

    def pdf(self, url: str) -> bytes:
        if self.from_dir:
            return (self.from_dir / "pdf" / url.rsplit("/", 1)[-1]).read_bytes()
        time.sleep(WAIT_SECONDS)
        return fetch(url)


def build_years(source: Source) -> list[dict]:
    index = source.page(INDEX_URL)
    links = [urljoin(INDEX_URL, href) for href, label in re.findall(r'<a[^>]+href="([^"]+/kosaihi/\d+\.html)"[^>]*>(.*?)</a>', index, re.S)
             if "区長交際費の支出状況" in text(label)]
    years = []
    for url in dict.fromkeys(links):
        page = source.page(url)
        check_contact(page)
        year = parse_year_page(page, url)
        periods = []
        for month in year["months"]:
            period = {key: month[key] for key in ("id", "label", "count", "amount")}
            if month["pdf"]:
                if month["id"] in TRANSCRIBED:
                    transcribed = TRANSCRIBED[month["id"]]
                    if not month["pdf"].endswith("/" + transcribed["pdf"]):
                        raise ValueError(f"{month['id']}: 書き写した明細と公式PDFのファイル名が違います")
                    items, total = transcribed["items"], None
                else:
                    items, total = parse_detail_pdf(source.pdf(month["pdf"]))
                verify_month(month, items, total)
                period["document"] = {"label": f"{month['label']}分の明細（PDF）", "url": month["pdf"]}
                period["items"] = items
            elif month["count"]:
                raise ValueError(f"{month['id']}: 支出があるのに明細PDFがありません")
            periods.append(period)
        years.append({"id": year["id"], "label": year["label"],
                      "complete": any(period["id"].endswith("-03") for period in periods),
                      "sourceUrl": url, "periods": periods})
    if not years:
        raise ValueError("一覧ページから年度ページを見つけられません")
    return sorted(years, key=lambda year: year["id"], reverse=True)


def wayback(snapshot: str, url: str, raw: bool = False) -> str:
    """保存版のURL。raw なら Web Archive の書き換えを外した元のファイル。"""
    return f"https://web.archive.org/web/{snapshot}{'id_' if raw else ''}/{url}"


def fetch_archive(url: str) -> bytes:
    """Web Archive から取る。接続を切られることがあるので、間を空けて数回試す。"""
    last_error: Exception | None = None
    for attempt in range(4):
        time.sleep(WAIT_SECONDS)
        try:
            return fetch(url)
        except (OSError, ValueError) as error:  # URLError・接続リセットなど
            last_error = error
            time.sleep(10 * (attempt + 1))
    raise RuntimeError(f"取得できませんでした: {url} ({last_error})")


def latest_snapshot(url: str) -> str | None:
    """CDX で、正常（200）に保存された最新の日時を引く。"""
    rows = fetch_archive("https://web.archive.org/cdx/search/cdx?output=txt&fl=timestamp,statuscode&url="
                         + url.split("://", 1)[1]).decode("utf-8")
    stamps = [row.split()[0] for row in rows.splitlines() if row.split()[1:] == ["200"]]
    return max(stamps) if stamps else None


def calendar_month(period_id: str) -> tuple[int, int]:
    """期間ID（h29-01 など）を暦の (西暦, 月) にする。"""
    prefix, number, month = period_id[0], int(period_id[1:3]), int(period_id[-2:])
    base = {"r": 2018, "h": 1988}[prefix] + number
    return (base + (1 if month < 4 else 0), month)


def build_old_years() -> list[dict]:
    """旧区サイトの年度ページ・明細PDF・月ごとのページを Web Archive の保存版から読む。"""
    years = []
    for year_id, url, snapshot in OLD_YEARS:
        year = parse_old_year_page(fetch_archive(wayback(snapshot, url, raw=True)).decode("utf-8"), url)
        if year["id"] != year_id:
            raise ValueError(f"{url}: 年度が {year['id']} です（{year_id} のはず）")
        periods = []
        for month in year["months"]:
            correct_year_table(month)
            period = {key: month[key] for key in ("id", "label", "count", "amount", "discrepancy") if key in month}
            if month["count"]:
                # --refresh-archive は10分近くかかるので、どの月を読んでいるかを出す
                print(f"  {month['id']} {month['count']}件", file=sys.stderr, flush=True)
                pdf_snapshot = latest_snapshot(month["pdf"]) if month["pdf"] else None
                if pdf_snapshot:
                    items, total = parse_detail_pdf(fetch_archive(wayback(pdf_snapshot, month["pdf"], raw=True)))
                    document = {"label": f"{month['label']}分の明細（PDF・保存版）", "url": wayback(pdf_snapshot, month["pdf"])}
                elif month["id"] in OLD_MONTH_PAGES:
                    page_url, page_snapshot = OLD_MONTH_PAGES[month["id"]]
                    page = fetch_archive(wayback(page_snapshot, page_url, raw=True)).decode("utf-8")
                    heading = re.search(r"(令和|平成)(元|\d+)年(\d+)月分",
                                        unicodedata.normalize("NFKC", text(page[page.find('id="contents-detail"'):][:3000])))
                    if not heading or (era_year(heading.group(1), heading.group(2)), int(heading.group(3))) != calendar_month(month["id"]):
                        raise ValueError(f"{month['id']}: 月ごとのページの見出しが別の月です: {heading and heading.group(0)}")
                    items, total = parse_month_page(page)
                    document = {"label": f"{month['label']}分の明細（旧区サイトのページ・保存版）", "url": wayback(page_snapshot, page_url)}
                else:
                    raise ValueError(f"{month['id']}: 明細PDFの保存版も月ごとのページも見つかりません")
                verify_month(month, items, total)
                period["document"] = document
                period["items"] = items
            periods.append(period)
        years.append({"id": year["id"], "label": year["label"],
                      "complete": any(period["id"].endswith("-03") for period in periods),
                      "sourceUrl": wayback(snapshot, url),
                      "archive": {"original": url, "capturedAt": f"{snapshot[:4]}-{snapshot[4:6]}-{snapshot[6:8]}"},
                      "periods": periods})
        print(f"{year['id']}: {sum(len(p.get('items', [])) for p in periods)}件", file=sys.stderr)
    return years


def warp_inner(snapshot: str) -> str:
    """閲覧URLの日時（日本時間）を、再生用のURLに使う世界時の14桁にする。"""
    return (datetime.strptime(snapshot, "%Y%m%d%H%M%S") - timedelta(hours=9)).strftime("%Y%m%d%H%M%S")


def warp_replay(snapshot: str, url: str) -> str:
    """WARP が保存したファイル（PDFなど）を直接引ける再生用のURL。"""
    return f"https://warp.ndl.go.jp/{snapshot[:8]}/{warp_inner(snapshot)}/{url}"


def strip_warp(page: str) -> str:
    """WARP が書き換えたリンク（/日付/世界時14桁/元のURL）を、元のURLに戻す。"""
    return re.sub(r'(href|src)="/\d{8}/\d{14}[a-z_]*/(https?://[^"]+)"', r'\1="\2"', page)


def import_warp_years(folder: Path) -> list[dict]:
    """WARP で保存した年度ページとPDF（folder/reiwa4.html、folder/pdf/reiwa4_1.pdf など）から過年度を作る。通信しない。"""
    years = []
    for year_id, url, snapshot in WARP_YEARS:
        page = strip_warp((folder / url.rsplit("/", 1)[-1]).read_text(encoding="utf-8"))
        year = parse_old_year_page(page, url)
        if year["id"] != year_id:
            raise ValueError(f"{url}: 年度が {year['id']} です（{year_id} のはず）")
        periods = []
        for month in year["months"]:
            correct_year_table(month)
            period = {key: month[key] for key in ("id", "label", "count", "amount", "discrepancy") if key in month}
            if month["count"]:
                if not month["pdf"]:
                    raise ValueError(f"{month['id']}: 支出があるのに明細PDFがありません")
                items, total = parse_detail_pdf((folder / "pdf" / month["pdf"].rsplit("/", 1)[-1]).read_bytes())
                verify_month(month, items, total)
                period["document"] = {"label": f"{month['label']}分の明細（PDF・保存版）", "url": warp_replay(snapshot, month["pdf"])}
                period["items"] = items
            periods.append(period)
        years.append({"id": year["id"], "label": year["label"],
                      "complete": any(period["id"].endswith("-03") for period in periods),
                      "sourceUrl": f"https://warp.ndl.go.jp/web/{snapshot}/{url}",
                      "archive": {"original": url, "capturedAt": f"{snapshot[:4]}-{snapshot[4:6]}-{snapshot[6:8]}",
                                  "service": "warp", "snapshot": snapshot},
                      "periods": periods})
    return years


def render(years: list[dict], checked_at: str) -> str:
    dataset = {
        "id": "kucho",
        "title": "区長交際費",
        "holder": "品川区長",
        "description": "区長が区を代表して外部と交際するために支出する経費です。品川区は月ごとの件数・金額と、"
                       "日・件名・金額を並べた月ごとの明細PDFを公開しています。明細に区分の欄はありません。",
        "officialUrl": INDEX_URL,
        "officialLabel": "品川区の区長交際費ページ",
        "standards": None,
        "periodUnit": "month",
        "categories": [],
        "checkedAt": checked_at,
        "guide": guide(checked_at),
        "fiscalYears": years,
    }
    body = json.dumps(dataset, ensure_ascii=False, indent=2)
    return ("// 品川区長交際費の支出状況（表示は kucho-kosaihi.html と kosaihi-page.js）\n"
            "// scripts/prepare_kucho_kosaihi.py が公式ページと明細PDFから作る。手で直さないこと。\n"
            "// 書式は data/gicho-kosaihi.js と共通。docs/data-schema.md の「交際費」を参照。\n"
            "window.SHINAGAWA_KOSAIHI = window.SHINAGAWA_KOSAIHI || {};\n"
            f"window.SHINAGAWA_KOSAIHI.kucho = {body};\n")


def load_archive_years() -> list[dict]:
    """過年度ファイル（旧区サイトの保存版から読んだ年度）を読む。"""
    return json.loads(ARCHIVE.read_text(encoding="utf-8"))["fiscalYears"]


def write_archive(years: list[dict]) -> None:
    payload = {"note": "scripts/prepare_kucho_kosaihi.py --refresh-archive が旧区サイトの Web Archive 保存版から作る。手で直さないこと。",
               "fiscalYears": years}
    ARCHIVE.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def write_output(years: list[dict], checked_at: str) -> None:
    OUTPUT.write_text(render(years, checked_at), encoding="utf-8")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--from-dir", type=Path, help="保存済みの index.html・年度ページ（1005166.html など）・pdf/ のフォルダ")
    parser.add_argument("--checked-at", default=date.today().isoformat())
    parser.add_argument("--refresh-archive", action="store_true",
                        help="過年度を Web Archive から読み直して data/kucho-kosaihi-archive.json を作り直す（WARP の年度は残す）")
    parser.add_argument("--import-warp", type=Path, dest="import_warp",
                        help="WARP で保存した年度ページ・PDF（reiwa4.html と pdf/）のフォルダ。通信せず過年度ファイルへ加える")
    args = parser.parse_args(argv)
    if args.refresh_archive or args.import_warp:
        kept = [year for year in load_archive_years() if year["archive"].get("service") == "warp"] if args.refresh_archive else load_archive_years()
        if args.refresh_archive:
            old_years = build_old_years() + kept
        else:
            replaced = {year["id"] for year in import_warp_years(args.import_warp)}
            old_years = [year for year in kept if year["id"] not in replaced] + import_warp_years(args.import_warp)
        old_years.sort(key=lambda year: (year["id"][0] == "r", year["id"]), reverse=True)
        write_archive(old_years)
        if args.import_warp and not args.refresh_archive:
            # 取り込み専用。区サイトへの通常の更新には進まない（通信しない）
            print(f"{ARCHIVE.relative_to(ROOT)}: {len(old_years)}年度を書き出しました（通信なし。data/kucho-kosaihi.js は通常の更新で作り直します）")
            return 0
    else:
        old_years = load_archive_years()
    years = build_years(Source(args.from_dir)) + old_years
    # 令和（r）を平成（h）より前に、同じ元号の中は新しい順に並べる
    years.sort(key=lambda year: (year["id"][0] == "r", year["id"]), reverse=True)
    write_output(years, args.checked_at)
    items = sum(len(period.get("items", [])) for year in years for period in year["periods"])
    print(f"{OUTPUT.relative_to(ROOT)}: {len(years)}年度・{items}件の明細を書き出しました")
    return 0


if __name__ == "__main__":
    sys.exit(main())
