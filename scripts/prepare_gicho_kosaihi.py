#!/usr/bin/env python3
"""品川区議会の「議長交際費の支出状況」から data/gicho-kosaihi.js を作る。

公式ページは年度ごとに1ページで、3か月ごとの表（table.kosaihi）が並ぶ。
最新年度は /about/role/spending、過去年度は /about/role/spending/r7 のように年号数字で引ける。
平成23〜29年度（/h23〜/h29）も同じ形で区議会サイトに残っている（最新ページからはリンクされない）。
令和3年度（/r3）は区議会サイトから消えたため Web Archive の保存版から読む。
平成30年度〜令和2年度と平成22年度も区議会サイトから消えている。Web Archive には無いが、国立国会図書館
インターネット資料収集保存事業（WARP）が年度終了後に保存していた（WARP_PAGES。元のURLは旧い構成の /spending/h30 など）。
WARP は robots.txt で機械取得を禁じているので、このスクリプトは WARP に通信しない。ブラウザで開いて保存した
HTML を --import-warp で読み、結果を data/gicho-kosaihi-archive.json に持つ。ふだんの更新はそのファイルを合流させる。
平成22年度の表は書き方が古く、備考が1行ずつ別の行になっている。平成21年度以前は WARP にも見つからなかった。

使い方:
    python3 scripts/prepare_gicho_kosaihi.py              # 公式サイトから取得
    python3 scripts/prepare_gicho_kosaihi.py --from-dir D # 保存済み HTML（r8.html など）を読む
    python3 scripts/prepare_gicho_kosaihi.py --import-warp D  # WARP で保存した r2.html r1.html h30.html h22.html を読み、過年度ファイルを作り直す（通信しない）

区分名は公式の表記のまま持つ（令和5年度以前などは「儀礼(お祝い)」「儀礼(香典等)」の区分）。
各表の合計行と、区分別の行を足した数字が合わなければ止める。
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
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "data" / "gicho-kosaihi.js"
BASE_URL = "https://gikai.city.shinagawa.tokyo.jp/about/role/spending"
STANDARDS_URL = "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/spending.pdf"
USER_AGENT = "shinagawa-gikai-db (+https://taku3516.github.io/shinagawa-gikai-db/)"
# 品川区議会議長交際費支出基準（STANDARDS_URL のPDF）。議長決定の基準なので条文のまま持つ。
# PDFの「長」は康熙部首の字形（U+2ED1）で埋め込まれているため、通常の漢字に直して書き写した。
# 基準が改まったら PDF を読み直してここを直す。
STANDARDS = {
    "label": "品川区議会議長交際費支出基準（PDF）",
    "url": STANDARDS_URL,
    "title": "品川区議会議長交際費支出基準",
    "decided": "2024-06-17",
    "decidedLabel": "令和6年6月17日議長決定",
    "applied": "2024-06-17",
    "appliedLabel": "令和6年6月17日適用",
    "articles": [
        {"number": 1, "heading": "目的",
         "text": "この基準は、品川区議会議長交際費（以下「交際費」という。）の適正かつ公平な執行を図るために必要な事項を定めることを目的とする。"},
        {"number": 2, "heading": "交際費", "text": "交際費は次の各号に掲げる経費を言う。", "items": [
            "品川区議会議長（以下「議長」という。）またはその代理者が品川区議会（以下「区議会」という）を代表して、"
            "外部の関係機関その他区議会と関わりのあるものと交際するにあたり、議会運営上特に必要があり、"
            "かつ社会通念上妥当であると認められる経費。",
            "副議長が議長とともにそれぞれの役職をもって出席する会議等にかかる経費。",
            "その他、議長が特に必要と認める経費。",
        ]},
        {"number": 3, "heading": "支出の相手方",
         "text": "支出の相手方は、区議会および区政運営に深い関係を有する個人または団体とする。"},
        {"number": 4, "heading": "支出項目",
         "text": "交際費の内容は別表に定めるとおりとし、支出は予算の範囲内で、かつ必要最小限でなければならない。"},
        {"number": 5, "heading": "交際費の公表",
         "text": "交際費の公正と透明性を高めるため、支出状況を区議会のホームページで公表する。"},
        {"number": 6, "heading": "その他",
         "text": "支出基準については、社会経済情勢の変化等に十分考慮し、適正な執行を図るため、適宜見直しを行う。"},
    ],
    # 別表
    "table": [
        {"category": "接遇", "content": "国、他の地方公共団体、各種関係団体、議長表敬者等との接遇・折衝等の経費"},
        {"category": "儀礼", "content": "慶事、弔事、餞別、見舞等に要する経費"},
        {"category": "会費", "content": "関係団体等が主催する行事の会費又は会費相当の経費"},
        {"category": "その他", "content": "議会運営上、特に議長が重要であると判断し必要であると認める経費"},
    ],
}
# 最新ページからリンクされない過去年度のページ（URL, 保存版の日時）。日時があれば Web Archive の保存版から読む
PAST_PAGES = [(f"{BASE_URL}/r3", "20260123041556")] + [(f"{BASE_URL}/h{year}", None) for year in range(29, 22, -1)]
# WARP に保存されていたページ（元のURL, 保存日時）。元のURLは当時の区議会サイトの構成（/about/role が付かない）。
# 保存日時は閲覧URL（https://warp.ndl.go.jp/web/{日時}/{元のURL}）が引ける日本時間の14桁。どれも年度の終了後の保存
WARP = "warp"
WARP_BASE_URL = "https://gikai.city.shinagawa.tokyo.jp/spending"
WARP_PAGES = [
    (f"{WARP_BASE_URL}/r2", "20210808213732"),
    (f"{WARP_BASE_URL}/r1", "20210808213742"),
    (f"{WARP_BASE_URL}/h30", "20210808213752"),
    (f"{WARP_BASE_URL}/h22", "20160212164208"),
]
# 過年度（WARP の保存版から読んだ年度）。--import-warp のときだけ作り直す
ARCHIVE = ROOT / "data" / "gicho-kosaihi-archive.json"
# 公式の表で区分の和と合計行が合わない期間。どちらが正しいか裏付けが無いので、公式の値のまま持ち食い違いを記録する
KNOWN_MISMATCHES = {
    "h29-q2": "公式の表では、区分の金額の和と合計行が合いません（会費12,000円と儀礼(香典等)50,920円の和が、合計行より2,000円多い）。"
              "どちらが正しいか確かめられる資料が無いため、公式の表のまま載せています。",
}
ERAS = {"令和": "r", "平成": "h"}
# 始まりの月 → 年度内の何番目の3か月か
QUARTER_BY_START = {4: 1, 7: 2, 10: 3, 1: 4}

# 令和元年度は「元」と書く。4〜6月は「平成31年4月～令和元年6月」のように元号をまたぐ
CAPTION_RE = re.compile(r"(令和|平成)(\d+|元)年度.*?\((?:令和|平成)(?:\d+|元)年(\d+)月[～~〜](?:(?:令和|平成)(?:\d+|元)年)?(\d+)月\)")
# 区分の行。th に属性があるもの（平成の表）もある。th の中身は </th> を越えない（見出し行と続けて読まない）
ROW_RE = re.compile(
    r"<tr>\s*<th\b[^>]*>((?:(?!</th>).)*)</th>\s*<td[^>]*>(.*?)</td>\s*<td[^>]*>(.*?)</td>\s*<td[^>]*>(.*?)</td>\s*</tr>", re.S)


def text(fragment: str) -> str:
    """タグを外し、実体参照を1回だけ戻し、空白（全角を含む）を1つにまとめる。"""
    plain = html.unescape(re.sub(r"<[^>]+>", "", fragment))
    return re.sub(r"[\s　]+", " ", plain).strip()


def number(fragment: str) -> int:
    digits = re.sub(r"\D", "", unicodedata.normalize("NFKC", text(fragment)))
    return int(digits) if digits else 0


def parse_caption(caption: str) -> tuple[str, str, str, str, int]:
    """表の見出しから (年度ID, 年度名, 期間ID, 期間名, 始まりの月) を返す。"""
    # 令和3年度の保存版は「12 月」のように空白が入るので、空白を除いてから読む
    normalized = re.sub(r"\s", "", unicodedata.normalize("NFKC", text(caption)))
    match = CAPTION_RE.search(normalized)
    if not match:
        raise ValueError(f"表の見出しを読めません: {normalized}")
    era = match.group(1)
    fiscal = 1 if match.group(2) == "元" else int(match.group(2))
    start, end = int(match.group(3)), int(match.group(4))
    if start not in QUARTER_BY_START:
        raise ValueError(f"3か月の区切りではありません: {normalized}")
    year_id = f"{ERAS[era]}{fiscal:02d}"
    label = f"{era}{'元' if fiscal == 1 else fiscal}年度"
    return year_id, label, f"{year_id}-q{QUARTER_BY_START[start]}", f"{start}月〜{end}月", start


def split_notes(cell: str, count: int) -> list[str]:
    """備考欄を1項目ずつに分ける。

    <br> は項目の区切りにも、1項目の折り返しにも使われている。
    「・」で始まる行がある欄では、「・」の無い行を前の項目の続きとみなす。
    「・」が無い欄で件数が1件なら、全体で1項目とする。
    """
    lines = [text(line) for line in re.split(r"<br\s*/?>", cell)]
    lines = [line for line in lines if line]
    if not lines:
        return []
    if any(line.startswith("・") for line in lines):
        notes: list[str] = []
        for line in lines:
            if line.startswith("・") or not notes:
                notes.append(line.lstrip("・").strip())
            else:
                notes[-1] = f"{notes[-1]} {line}"
        return notes
    if count == 1:
        return [" ".join(lines)]
    return lines


CELL_RE = re.compile(r"<(t[hd])\b([^>]*)>(.*?)</\1>", re.S)


def attribute(attrs: str, name: str) -> int:
    """セルの rowspan などの数値属性。無ければ1。"""
    found = re.search(rf'{name}="?(\d+)', attrs)
    return int(found.group(1)) if found else 1


def clean_name(fragment: str) -> str:
    """区分名から空白（全角を含む）を除く。「会　費」「合　計」と空白が入っている表がある。"""
    return re.sub(r"\s", "", unicodedata.normalize("NFKC", text(fragment)))


def parse_old_rows(table: str) -> tuple[list[dict], dict | None]:
    """平成22年度の書き方（備考が1行ずつ別の行になる表）から、区分別の行と合計行を読む。

    区分の行は「区分(th)・件数・金額・備考」。件数と金額のセルは備考の行数だけ rowspan で伸び、
    続く行は備考だけのセルになる。儀礼は上位の見出し(th rowspan=2)の下に「お祝い」「香典等」が並ぶので、
    現行の表と同じ「儀礼(お祝い)」の区分名にする。
    """
    rows = [[(tag, attrs, inner) for tag, attrs, inner in CELL_RE.findall(tr)]
            for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", table, re.S)]
    breakdown, total, parent, index = [], None, None, 0
    while index < len(rows):
        cells = rows[index]
        index += 1
        if not cells or cells[0][0] != "th" or clean_name(cells[0][2]) == "支出項目":
            continue
        if len(cells) >= 2 and cells[1][0] == "th":
            # 上位の見出し（儀礼）と下位の区分（お祝い）が同じ行にある
            parent, cells = clean_name(cells[0][2]), cells[1:]
            name = f"{parent}({clean_name(cells[0][2])})"
        elif parent and attribute(cells[0][1], "colspan") == 1:
            name = f"{parent}({clean_name(cells[0][2])})"
        else:
            parent, name = None, clean_name(cells[0][2])
        if len(cells) < 4:
            raise ValueError(f"区分の行を読めません: {name}")
        entry = {"category": name, "count": number(cells[1][2]), "amount": number(cells[2][2])}
        if name == "合計":
            total = entry
            continue
        notes = [text(cells[3][2])]
        for _ in range(attribute(cells[1][1], "rowspan") - 1):
            # 備考だけの行（件数・金額のセルは上の行から伸びている）
            notes.append(text(rows[index][0][2]))
            index += 1
        entry["notes"] = [note for note in notes if note]
        breakdown.append(entry)
    return breakdown, total


def parse_tables(page: str) -> list[dict]:
    """1ページ分の表を、期間ごとの辞書にする（並びはページの順）。"""
    periods = []
    for attrs, table in re.findall(r"<table\b([^>]*)>(.*?)</table>", page, re.S):
        caption = re.search(r"<caption>(.*?)</caption>", table, re.S)
        if not caption:
            raise ValueError("見出しの無い表があります")
        year_id, year_label, period_id, label, _ = parse_caption(caption.group(1))
        breakdown, total = [], None
        if 'class="kosaihi"' not in attrs:
            breakdown, total = parse_old_rows(table)
        for category, count, amount, notes in (ROW_RE.findall(table) if 'class="kosaihi"' in attrs else []):
            # 平成の表は「会 費」「合 計」と区分名に空白が入っている
            name = clean_name(category)
            entry = {"category": name, "count": number(count), "amount": number(amount)}
            if name == "合計":
                total = entry
                continue
            entry["notes"] = split_notes(notes, entry["count"])
            breakdown.append(entry)
        if total is None or not breakdown:
            raise ValueError(f"{period_id}: 合計行か区分の行がありません")
        period = {"yearId": year_id, "yearLabel": year_label, "id": period_id, "label": label,
                  "count": total["count"], "amount": total["amount"], "breakdown": breakdown}
        for key in ("count", "amount"):
            summed = sum(entry[key] for entry in breakdown)
            if summed == total[key]:
                continue
            if key == "amount" and period_id in KNOWN_MISMATCHES:
                period["discrepancy"] = {"breakdownAmount": summed, "note": KNOWN_MISMATCHES[period_id]}
                continue
            raise ValueError(f"{period_id}: 区分の{key}の和 {summed} が合計行 {total[key]} と違います")
        periods.append(period)
    return periods


def sort_years(years: list[dict]) -> list[dict]:
    """令和（r）を平成（h）より前に、同じ元号の中は新しい順に並べる。"""
    return sorted(years, key=lambda year: (year["id"][0] == "r", year["id"]), reverse=True)


def build_years(pages: list[tuple]) -> list[dict]:
    """(公式URL, HTML[, 保存版の日時[, 保存先]]) の組から、新しい年度順の fiscalYears を作る。"""
    years: dict[str, dict] = {}
    for url, page, *rest in pages:
        snapshot = rest[0] if rest else None
        service = rest[1] if len(rest) > 1 else None
        for period in parse_tables(page):
            year = years.setdefault(period["yearId"], {
                "id": period["yearId"], "label": period["yearLabel"], "complete": False,
                "sourceUrl": url, "periods": []})
            if snapshot and "archive" not in year:
                # 区議会サイトから消えた年度ページは保存版へ案内し、元のURLと保存日を残す
                year["archive"] = {"original": url, "capturedAt": f"{snapshot[:4]}-{snapshot[4:6]}-{snapshot[6:8]}"}
                if service == WARP:
                    # WARP の閲覧URLは14桁の保存日時でしか引けないので、日時も残す
                    year["archive"].update({"service": WARP, "snapshot": snapshot})
            if year["sourceUrl"] != url:
                raise ValueError(f"{year['id']} が2つのページに載っています: {year['sourceUrl']} / {url}")
            if any(existing["id"] == period["id"] for existing in year["periods"]):
                raise ValueError(f"{period['id']} が重複しています")
            year["periods"].append({key: period[key] for key in ("id", "label", "count", "amount", "breakdown", "discrepancy") if key in period})
    for year in years.values():
        archive = year.get("archive")
        if archive and archive.get("service") == WARP:
            year["sourceUrl"] = f"https://warp.ndl.go.jp/web/{archive['snapshot']}/{archive['original']}"
        elif archive:
            year["sourceUrl"] = f"https://web.archive.org/web/{archive['capturedAt'].replace('-', '')}/{archive['original']}"
        year["periods"].sort(key=lambda period: period["id"])
        year["complete"] = any(period["id"].endswith("-q4") for period in year["periods"])
    return sort_years(list(years.values()))


def categories(years: list[dict]) -> list[str]:
    """使われている区分名を、新しい年度から出てきた順に並べる。"""
    seen: list[str] = []
    for year in years:
        for period in year["periods"]:
            for row in period["breakdown"]:
                if row["category"] not in seen:
                    seen.append(row["category"])
    return seen


def fetch(url: str) -> str:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8")


def load_pages(from_dir: Path | None) -> list[tuple[str, str]]:
    """最新ページと、そこから張られた過去年度ページを読む。"""
    if from_dir:
        latest = (from_dir / "latest.html") if (from_dir / "latest.html").exists() else None
        pages = []
        for path in sorted(from_dir.glob("*.html")):
            suffix = "" if path == latest else f"/{path.stem}"
            pages.append((BASE_URL + suffix, path.read_text(encoding="utf-8")))
        return pages
    latest_page = fetch(BASE_URL)
    pages = [(BASE_URL, latest_page)]
    past = {url for url, _ in PAST_PAGES}
    for suffix in sorted(set(re.findall(r"/about/role/spending/(r\d+)", latest_page)), reverse=True):
        if f"{BASE_URL}/{suffix}" in past:
            continue
        time.sleep(2)
        pages.append((f"{BASE_URL}/{suffix}", fetch(f"{BASE_URL}/{suffix}")))
    for url, snapshot in PAST_PAGES:
        time.sleep(2)
        page = fetch(f"https://web.archive.org/web/{snapshot}id_/{url}" if snapshot else url)
        pages.append((url, page, snapshot))
    return pages


def import_warp_pages(folder: Path) -> list[dict]:
    """WARP で開いて保存したHTML（r2.html など。名前は元のURLの末尾）から、過年度を作る。通信しない。"""
    pages = []
    for url, snapshot in WARP_PAGES:
        path = folder / f"{url.rsplit('/', 1)[-1]}.html"
        pages.append((url, path.read_text(encoding="utf-8"), snapshot, WARP))
    return build_years(pages)


def load_archive_years() -> list[dict]:
    """過年度ファイル（WARP の保存版から読んだ年度）を読む。"""
    return json.loads(ARCHIVE.read_text(encoding="utf-8"))["fiscalYears"]


def write_archive(years: list[dict]) -> None:
    payload = {"note": "scripts/prepare_gicho_kosaihi.py --import-warp が国立国会図書館の WARP の保存版（ブラウザで保存したHTML）から作る。手で直さないこと。",
               "fiscalYears": years}
    ARCHIVE.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def render(years: list[dict], checked_at: str) -> str:
    dataset = {
        "id": "gicho",
        "title": "議長交際費",
        "holder": "品川区議会議長",
        "description": "議長が議会を代表して外部と交際するために支出する経費です。品川区議会は3か月ごとに、"
                       "支出項目別の件数・金額と内容（備考）を公開しています。区分の呼び方は時期によって違い、"
                       "公式の表記のまま載せています。",
        "officialUrl": BASE_URL,
        "officialLabel": "品川区議会の議長交際費ページ",
        "standards": STANDARDS,
        "periodUnit": "quarter",
        "categories": categories(years),
        "checkedAt": checked_at,
        "fiscalYears": years,
    }
    body = json.dumps(dataset, ensure_ascii=False, indent=2)
    return ("// 品川区議会議長交際費の支出状況（表示は gicho-kosaihi.html と kosaihi-page.js）\n"
            "// scripts/prepare_gicho_kosaihi.py が公式ページから作る。手で直さないこと。\n"
            "// 書式は data/kucho-kosaihi.js と共通。docs/data-schema.md の「交際費」を参照。\n"
            "window.SHINAGAWA_KOSAIHI = window.SHINAGAWA_KOSAIHI || {};\n"
            f"window.SHINAGAWA_KOSAIHI.gicho = {body};\n")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--from-dir", type=Path, help="保存済みHTMLのフォルダ（最新ページは latest.html、過去は r7.html など）")
    parser.add_argument("--import-warp", type=Path, dest="import_warp",
                        help="WARP で保存したHTML（r2.html r1.html h30.html h22.html）のフォルダ。過年度ファイルを作り直す（通信しない）")
    parser.add_argument("--checked-at", default=date.today().isoformat())
    args = parser.parse_args()
    if args.import_warp:
        # 取り込み専用。公式サイトや Web Archive への通常の更新には進まない（通信しない）
        archived = import_warp_pages(args.import_warp)
        write_archive(archived)
        print(f"{ARCHIVE.relative_to(ROOT)}: {len(archived)}年度を書き出しました（通信なし。data/gicho-kosaihi.js は通常の更新で作り直します）")
        return 0
    years = sort_years(build_years(load_pages(args.from_dir)) + load_archive_years())
    OUTPUT.write_text(render(years, args.checked_at), encoding="utf-8")
    periods = sum(len(year["periods"]) for year in years)
    print(f"{OUTPUT.relative_to(ROOT)}: {len(years)}年度・{periods}期間を書き出しました")
    return 0


if __name__ == "__main__":
    sys.exit(main())
