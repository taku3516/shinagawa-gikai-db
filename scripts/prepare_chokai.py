#!/usr/bin/env python3
"""品川区公式ページから町会・自治会の住所区域データを生成する。

出力はブラウザから file:// で開いても読める JavaScript 形式にする。
外部ライブラリは使わず、GitHub Actions の Python 標準環境だけで動作する。
"""

from __future__ import annotations

import argparse
import csv
import html
import io
import json
import re
import sys
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path


INDEX_URL = "https://www.city.shinagawa.tokyo.jp/kurashi/community/1004639/index.html"
CSV_URL = "https://www.opendata.metro.tokyo.lg.jp/shinagawa/131091_shinagawaku_chokai.csv"
OFFICIAL_MAP_URL = (
    "https://www.city.shinagawa.tokyo.jp/kurashi/community/1004639/"
    "1004654.html"
)
CENTERS_URL = (
    "https://www.city.shinagawa.tokyo.jp/kurashi/community/1008160/"
    "1008161.html"
)
USER_AGENT = (
    "shinagawa-gikai-db-chokai-updater/1.0 "
    "(+https://github.com/taku3516/shinagawa-gikai-db)"
)
DEFAULT_OUTPUT = Path(__file__).resolve().parents[1] / "data" / "chokai.js"


def fetch_text(url: str) -> str:
    request = urllib.request.Request(
        url,
        headers={"User-Agent": USER_AGENT, "Accept": "text/html,text/csv;q=0.9,*/*;q=0.8"},
    )
    with urllib.request.urlopen(request, timeout=45) as response:
        raw = response.read()
        encoding = response.headers.get_content_charset() or "utf-8"
    return raw.decode(encoding, errors="replace")


def clean_text(value: str) -> str:
    value = html.unescape(value).replace("\u3000", " ").replace("\xa0", " ")
    return re.sub(r"\s+", " ", value).strip()


def name_key(value: str) -> str:
    value = unicodedata.normalize("NFKC", value)
    value = re.sub(r"[（(][ぁ-んァ-ヶー・･\s]+[）)]", "", value)
    value = value.replace("ヶ", "ケ").replace("ヵ", "カ")
    value = value.replace("ッ", "ツ")
    value = value.translate(str.maketrans("一二三四五六七八九", "123456789"))
    return re.sub(r"[^0-9A-Za-zぁ-んァ-ヶ一-龥々]", "", value)


def display_name(value: str) -> str:
    value = value.split("→", 1)[0]
    value = re.sub(r"[（(][ぁ-んァ-ヶー・･\s]+[）)]", "", value)
    return clean_text(value)


class ChokaiPageParser(HTMLParser):
    """地域センターページの見出し、更新日、町会・自治会の表を読む。

    2026年10月のリニューアル後の表は「町会・自治会名」「地域」の2列で、
    地域の欄は箇条書き（li）か段落（p）で1区域ずつ書かれる。
    町会名の欄にはホームページへのリンクが並ぶことがあるため、リンクの文字は読まない。
    """

    _BLOCK_TAGS = {"li", "p", "br", "div"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.heading = ""
        self.updated = ""
        # 表の各行。1行はセルの並びで、1セルは (リンクを除いた文字, 区切りごとの文字の並び)
        self.rows: list[list[tuple[str, list[str]]]] = []
        self._heading_tag = ""
        self._heading_parts: list[str] = []
        self._row: list[tuple[str, list[str]]] | None = None
        self._cell_parts: list[str] | None = None
        self._cell_blocks: list[str] = []
        self._block_parts: list[str] = []
        self._link_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in {"h1", "h2"} and not self.heading and not self._heading_tag:
            self._heading_tag = tag
            self._heading_parts = []
        elif tag == "tr":
            self._row = []
        elif tag in {"td", "th"} and self._row is not None:
            self._cell_parts = []
            self._cell_blocks = []
            self._block_parts = []
        elif tag == "a" and self._cell_parts is not None:
            self._link_depth += 1
        elif tag in self._BLOCK_TAGS and self._cell_parts is not None:
            self._end_block()

    def handle_endtag(self, tag: str) -> None:
        if tag == self._heading_tag:
            self.heading = clean_text("".join(self._heading_parts))
            self._heading_tag = ""
        elif tag == "a" and self._link_depth:
            self._link_depth -= 1
        elif tag in self._BLOCK_TAGS and self._cell_parts is not None:
            self._end_block()
        elif tag in {"td", "th"} and self._cell_parts is not None and self._row is not None:
            self._end_block()
            self._row.append((clean_text("".join(self._cell_parts)), self._cell_blocks))
            self._cell_parts = None
            self._link_depth = 0
        elif tag == "tr" and self._row is not None:
            if self._row:
                self.rows.append(self._row)
            self._row = None

    def handle_data(self, data: str) -> None:
        if self._heading_tag:
            self._heading_parts.append(data)
        if self._cell_parts is not None and not self._link_depth:
            self._cell_parts.append(data)
            self._block_parts.append(data)
        if not self.updated:
            match = re.search(r"更新日[：:]\s*([^\r\n<]+)", data)
            if match:
                self.updated = clean_text(match.group(1))

    def _end_block(self) -> None:
        text = clean_text("".join(self._block_parts))
        if text:
            self._cell_blocks.append(text)
        self._block_parts = []


def split_area(text: str) -> tuple[str, str]:
    """「北品川1丁目1番～4番」を町丁目「北品川1丁目」と番地「1番～4番」に分ける。

    区の表はすべての区域を町丁目から書く。読めない書き方は推測せずに止める。
    """
    match = re.match(r"^(\S+?\d+丁目)\s*(\S.*)$", clean_text(text))
    if not match:
        raise RuntimeError(f"町丁目と番地を読み取れない区域があります: {text}")
    return match.group(1), match.group(2)


class RegionLinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.links: list[tuple[str, str]] = []
        self._href = ""
        self._parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "a":
            self._href = dict(attrs).get("href") or ""
            self._parts = []

    def handle_data(self, data: str) -> None:
        if self._href:
            self._parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "a" and self._href:
            label = clean_text("".join(self._parts))
            if "地域センター管内の町会・自治会" in label:
                self.links.append((self._href, label))
            self._href = ""
            self._parts = []


class CenterParser(HTMLParser):
    """公式施設一覧の各行から地域センターの表示座標を読む。"""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.rows: list[tuple[str, list[str]]] = []
        self._in_row = False
        self._parts: list[str] = []
        self._links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "tr":
            self._in_row = True
            self._parts = []
            self._links = []
        elif self._in_row and tag == "a":
            href = dict(attrs).get("href") or ""
            if href:
                self._links.append(href)

    def handle_data(self, data: str) -> None:
        if self._in_row:
            self._parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "tr" and self._in_row:
            self.rows.append((clean_text(" ".join(self._parts)), self._links))
            self._in_row = False

    def centers(self) -> dict[str, dict[str, float | str]]:
        result: dict[str, dict[str, float | str]] = {}
        for text, links in self.rows:
            match = re.search(r"((?:品川|大崎|大井|荏原|八潮)(?:第[一二三四五])?地域センター)", text)
            if not match:
                continue
            for link in links:
                point = map_point(link)
                if point:
                    result[match.group(1)] = {"lat": point[0], "lon": point[1], "officialMapUrl": link}
                    break
        return result


def map_point(url: str) -> tuple[float, float] | None:
    """施設一覧の地図リンクから (緯度, 経度) を読む。読めなければ None。

    リニューアル前は区の地図サービス（wagmap、mpy=緯度&mpx=経度）、
    リニューアル後は Google マップ（?q=緯度,経度）へリンクしている。
    """
    parsed = urllib.parse.urlparse(url)
    query = urllib.parse.parse_qs(parsed.query)
    try:
        if "wagmap.jp" in parsed.netloc and "mpx" in query and "mpy" in query:
            return float(query["mpy"][0]), float(query["mpx"][0])
        if parsed.netloc.endswith("google.com") and parsed.path.startswith("/maps") and "q" in query:
            lat, lon = query["q"][0].split(",", 1)
            return float(lat), float(lon)
    except ValueError:
        return None
    return None

def parse_csv_names(csv_text: str) -> dict[str, dict[str, str]]:
    rows = csv.DictReader(io.StringIO(csv_text.lstrip("\ufeff")))
    result: dict[str, dict[str, str]] = {}
    for row in rows:
        name = clean_text(row.get("名称", ""))
        if name:
            result[name_key(name)] = {
                "name": name,
                "kana": clean_text(row.get("名称_カナ", "")),
            }
    return result


def parse_region(page_text: str, url: str, csv_names: dict[str, dict[str, str]]) -> dict:
    parser = ChokaiPageParser()
    parser.feed(page_text)
    region_name = re.sub(r"管内.*$", "", parser.heading).strip()
    associations: dict[str, dict] = {}
    for row in parser.rows:
        if len(row) < 2 or "町会・自治会名" in row[0][0]:
            continue
        raw_name, area_texts = row[0][0], row[1][1]
        if not raw_name or not area_texts:
            continue
        parsed_name = display_name(raw_name)
        for town, address_range in map(split_area, area_texts):
            canonical = csv_names.get(name_key(parsed_name), {})
            key = canonical.get("name") or parsed_name
            association = associations.setdefault(
                key,
                {
                    "name": key,
                    "kana": canonical.get("kana", ""),
                    "areas": [],
                },
            )
            area = {"town": town, "range": address_range}
            if area not in association["areas"]:
                association["areas"].append(area)
    return {
        "name": region_name,
        "sourceUrl": url,
        "sourceUpdated": parser.updated,
        "associations": list(associations.values()),
    }


def build_data(index_text: str, csv_text: str, centers_text: str) -> dict:
    link_parser = RegionLinkParser()
    link_parser.feed(index_text)
    if len(link_parser.links) != 13:
        raise RuntimeError(f"地域センターページを13件取得できませんでした: {len(link_parser.links)}件")

    csv_names = parse_csv_names(csv_text)
    center_parser = CenterParser()
    center_parser.feed(centers_text)
    centers = center_parser.centers()
    regions = []
    for href, _ in link_parser.links:
        url = urllib.parse.urljoin(INDEX_URL, href)
        region = parse_region(fetch_text(url), url, csv_names)
        if not region["associations"]:
            raise RuntimeError(f"町会データを取得できませんでした: {url}")
        if region["name"] not in centers:
            raise RuntimeError(f"地域センターの表示座標を取得できませんでした: {region['name']}")
        region["center"] = centers[region["name"]]
        regions.append(region)

    all_names = {association["name"] for region in regions for association in region["associations"]}
    all_name_keys = {name_key(name) for name in all_names}
    unmatched_csv = sorted(item["name"] for key, item in csv_names.items() if key not in all_name_keys)
    return {
        "schemaVersion": 1,
        "source": {
            "areaIndexUrl": INDEX_URL,
            "associationCsvUrl": CSV_URL,
            "officialMapUrl": OFFICIAL_MAP_URL,
            "centersUrl": CENTERS_URL,
            "credit": (
                "町会名: 東京都オープンデータカタログ（CC BY 4.0）、"
                "住所区域・地域センター所在地: 品川区公式サイト"
            ),
        },
        "regionCount": len(regions),
        "associationCount": len(all_names),
        "regions": regions,
        "unmatchedCsvNames": unmatched_csv,
    }


def render_javascript(data: dict) -> str:
    payload = json.dumps(data, ensure_ascii=False, indent=2, sort_keys=False)
    return (
        "// このファイルは scripts/prepare_chokai.py で自動生成されます。\n"
        "window.SHINAGAWA_DB = window.SHINAGAWA_DB || {};\n"
        f"window.SHINAGAWA_DB.chokai = {payload};\n"
    )


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--check", action="store_true", help="生成結果が既存ファイルと同じか確認する")
    args = parser.parse_args()
    try:
        data = build_data(fetch_text(INDEX_URL), fetch_text(CSV_URL), fetch_text(CENTERS_URL))
    except (OSError, RuntimeError, urllib.error.URLError) as error:
        print(f"町会データの取得に失敗しました: {error}", file=sys.stderr)
        return 1

    rendered = render_javascript(data)
    if args.check:
        if not args.output.exists() or args.output.read_text(encoding="utf-8") != rendered:
            print("町会データに更新があります")
            return 1
        print("町会データは最新です")
        return 0

    args.output.parent.mkdir(parents=True, exist_ok=True)
    previous = args.output.read_text(encoding="utf-8") if args.output.exists() else ""
    if previous == rendered:
        print(f"変更なし: {args.output}")
    else:
        args.output.write_text(rendered, encoding="utf-8")
        print(
            f"更新: {args.output} "
            f"({data['regionCount']}地域、{data['associationCount']}町会・自治会)"
        )
        if data["unmatchedCsvNames"]:
            print(f"住所表とCSVで名称不一致: {len(data['unmatchedCsvNames'])}件")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
