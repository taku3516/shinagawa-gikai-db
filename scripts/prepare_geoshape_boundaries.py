#!/usr/bin/env python3
"""Geoshapeリポジトリ（CODH）の品川区の境界から、古地図ページ用のデータを作る。

作るもの（data/rekishi-boundaries.js）:
  - 品川区の区域の変遷。「歴史的行政区域データセットβ版」の市区町村ID 13109A1968 の
    基準日ごとのGeoJSONを、形が変わった時点ごとにまとめる。
  - 町丁・字等の境界。「国勢調査町丁・字等別境界データセット」の令和2年版。

どちらもCC BY 4.0。クレジットは data の sources に持たせ、画面に出す。
外部ライブラリを使わず、標準ライブラリだけで動く。出力は file:// でも読める JavaScript 形式。

  python3 scripts/prepare_geoshape_boundaries.py            # 配信元から取得して書き出す
  python3 scripts/prepare_geoshape_boundaries.py --source-dir DIR   # 取得済みのファイルから作る
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path
from typing import Any

BASE_URL = "https://geoshape.ex.nii.ac.jp"
CITY_ID = "13109A1968"
CITY_PAGE = f"{BASE_URL}/city/resource/{CITY_ID}.html"
TOWN_TOPOJSON = f"{BASE_URL}/ka/topojson/2020/13/r2ka13109.topojson"
USER_AGENT = "shinagawa-gikai-db-boundary-updater/1.0 (+https://github.com/taku3516/shinagawa-gikai-db)"
ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "data" / "rekishi-boundaries.js"

# 形が同じかどうかを見るときの桁（約10m）。これより小さい違いは、配信元データの
# 更新による揺れとみなして、同じ形にまとめる。
COMPARE_DIGITS = 4
# 書き出す座標の桁（約1m）。画面で見分けられる細かさがあれば足りる。
OUTPUT_DIGITS = 5
# 配信元に負担をかけないための待ち時間（秒）
FETCH_INTERVAL = 0.3

SOURCES: dict[str, dict[str, str]] = {
    "hensen": {
        "label": "行政界変遷データベース（筑波大学）",
        "credit": "『歴史的行政区域データセットβ版』（CODH作成） doi:10.20676/00000447。"
                  "元データは筑波大学「行政界変遷データベース」。座標を丸めて掲載。CC BY 4.0",
        "url": "https://geoshape.ex.nii.ac.jp/city/",
    },
    "kokudo": {
        "label": "国土数値情報「行政区域データ」（国土交通省）",
        "credit": "『歴史的行政区域データセットβ版』（CODH作成） doi:10.20676/00000447。"
                  "元データは国土数値情報「行政区域データ」（国土交通省）を加工。座標を丸めて掲載。CC BY 4.0",
        "url": "https://geoshape.ex.nii.ac.jp/city/",
    },
    "town": {
        "label": "令和2年国勢調査 町丁・字等別境界",
        "credit": "『国勢調査町丁・字等別境界データセット』（CODH作成）"
                  "「令和2年国勢調査町丁・字等別境界データ」（e-Stat）を加工 doi:10.20676/00000450。"
                  "座標を丸めて掲載。CC BY 4.0（元データの利用規約は e-Stat）",
        "url": "https://geoshape.ex.nii.ac.jp/ka/resource/13109.html",
    },
}


class BoundaryError(Exception):
    """配信元のデータが想定と違うとき。黙って飲み込まず、何が違うかを言う。"""


def source_kind(properties: dict[str, Any]) -> str:
    """地物の出どころ。行政界変遷DBのものだけが STARTYEAR / ENDYEAR を持つ。"""
    return "hensen" if "STARTYEAR" in properties or "ENDYEAR" in properties else "kokudo"


def _round_ring(ring: list[list[float]], digits: int) -> list[list[float]]:
    rounded: list[list[float]] = []
    for point in ring:
        pair = [round(point[0], digits), round(point[1], digits)]
        if not rounded or rounded[-1] != pair:
            rounded.append(pair)
    # 丸めて先頭と終点が別の点になることは無いが、閉じていなければ閉じる
    if rounded and rounded[0] != rounded[-1]:
        rounded.append(list(rounded[0]))
    return rounded


def round_geometry(geometry: dict[str, Any], digits: int) -> dict[str, Any]:
    """座標を丸め、並んだ同じ点を1つにする。Polygon は MultiPolygon にそろえる。"""
    kind = geometry.get("type")
    if kind == "Polygon":
        polygons = [geometry["coordinates"]]
    elif kind == "MultiPolygon":
        polygons = geometry["coordinates"]
    else:
        raise BoundaryError(f"面ではない地物です: {kind}")
    result: list[list[list[list[float]]]] = []
    for polygon in polygons:
        rings = [_round_ring(ring, digits) for ring in polygon]
        # 点が3つに満たない環は面にならない。外側の環が潰れたら面ごと捨てる
        if not rings or len(rings[0]) < 4:
            continue
        result.append([ring for ring in rings if len(ring) >= 4])
    if not result:
        raise BoundaryError("丸めたあと、面が1つも残りませんでした")
    return {"type": "MultiPolygon", "coordinates": result}


# 荏原区は1932年に品川区と別に置かれ、1947年3月15日に品川区へ合併した。
# 行政界変遷DBのこの時期の品川区の形は品川区だけの区域なので、荏原区の形を添えて描く。
EBARA_ID = "13C0010001"
EBARA_MERGER = "1947-03-15"
EBARA_NOTE = "当時は別の区だった荏原区（1947年3月に品川区へ合併）の区域も、あわせて描いています。"


def group_snapshots(snapshots: list[tuple[str, str, dict[str, Any]]]) -> list[dict[str, Any]]:
    """(基準日, 出典, 形) の並びを、形が変わった時点ごとにまとめる。

    出典ごとに日付順に見て、続けて同じ形なら1つにする。出典が違えば形が同じでも
    まとめない（実線と点線を取り違えさせないため）。
    """
    by_source: dict[str, list[tuple[str, dict[str, Any]]]] = {}
    for day, source, geometry in sorted(snapshots, key=lambda item: item[0]):
        by_source.setdefault(source, []).append((day, geometry))

    groups: list[dict[str, Any]] = []
    for source, items in by_source.items():
        previous_key: str | None = None
        for day, geometry in items:
            key = json.dumps(round_geometry(geometry, COMPARE_DIGITS)["coordinates"])
            if key == previous_key:
                groups[-1]["to"] = day
                groups[-1]["count"] += 1
                continue
            previous_key = key
            groups.append({
                "id": f"{source}-{day.replace('-', '')}",
                "source": source,
                "from": day,
                "to": day,
                "count": 1,
                "geometry": round_geometry(geometry, OUTPUT_DIGITS),
            })
    groups.sort(key=lambda g: (g["from"], g["source"]))
    for group in groups:
        group["note"] = ""
    return groups


def as_parts(groups: list[dict[str, Any]], name: str) -> None:
    """1つの区域の形を、名前を付けた区域（parts）の並びにする。"""
    for group in groups:
        group["parts"] = [{"name": name, "geometry": group.pop("geometry")}]


def attach_companions(groups: list[dict[str, Any]], name: str, companions: list[dict[str, Any]]) -> None:
    """合併前の時点の形に、別の区の形を添える。同じ時点の形が無ければ止める。"""
    for group in groups:
        if group["source"] != "hensen" or group["to"] >= EBARA_MERGER:
            continue
        found = next((c for c in companions if c["from"] <= group["from"] <= c["to"]), None)
        if found is None:
            raise BoundaryError(f"{name}の形がありません（{group['from']} の時点）")
        group["parts"].append({"name": name, "geometry": found["geometry"]})
        group["note"] = EBARA_NOTE


# 1932年10月に品川区・荏原区ができる前の、現在の品川区に重なる町村（荏原郡）。
# 配信元の荏原郡の町村のうち、現在の区域に重なる割合を測って選んだ（5%以上）。
# 大井町 約16%、大崎町 約14%、品川町 約12〜19%、平塚村 約24%（1927年から荏原町 約24%）。
# 残りの町村（大森町・入新井町・馬込村・碑衾村・目黒村など）は0.3%以下で、境界線のずれにすぎない。
OLD_TOWNS: list[tuple[str, str]] = [
    ("品川町", "13B0020015"),
    ("大井町", "13B0020007"),
    ("大崎町", "13B0020008"),
    ("平塚村", "13B0020016"),
    ("荏原町", "13C0030001"),
]
OLD_NOTE = ("1932年10月に品川区・荏原区ができる前の町村です。現在の品川区の区域の一部"
            "（海側の埋立地など）は、これらの町村の区域に含まれていません。")


def combine_periods(towns: list[tuple[str, list[dict[str, Any]]]], dates: list[str]) -> list[dict[str, Any]]:
    """町村ごとの形を、同じ基準日に並べる。どれかの町村の形が変わるたびに、新しい時点にする。"""
    periods: list[dict[str, Any]] = []
    previous: tuple[str | None, ...] | None = None
    for day in sorted(dates):
        found = [(name, next((g for g in groups if g["from"] <= day <= g["to"]), None)) for name, groups in towns]
        key = tuple(g["id"] if g else None for _, g in found)
        parts = [{"name": name, "geometry": g["geometry"]} for name, g in found if g]
        if not parts:
            continue
        if key == previous:
            periods[-1]["to"] = day
            periods[-1]["count"] += 1
            continue
        previous = key
        periods.append({"id": f"kokudo-{day.replace('-', '')}", "source": "kokudo", "from": day, "to": day,
                        "count": 1, "parts": parts, "note": OLD_NOTE})
    if not periods:
        raise BoundaryError("町村の形が1つもありません")
    return periods


def decode_topojson(topology: dict[str, Any], object_name: str) -> list[dict[str, Any]]:
    """TopoJSONの1つのオブジェクトを、GeoJSONの地物の並びにする。"""
    objects = topology.get("objects") or {}
    if object_name not in objects:
        raise BoundaryError(f"TopoJSONに {object_name} がありません（あるのは {', '.join(objects) or 'なし'}）")
    transform = topology.get("transform")
    arcs: list[list[list[float]]] = []
    for arc in topology.get("arcs", []):
        points: list[list[float]] = []
        x = y = 0
        for dx, dy in arc:
            if transform:
                # 量子化されたTopoJSONは、2点目以降が直前との差分
                x += dx
                y += dy
                points.append([x * transform["scale"][0] + transform["translate"][0],
                               y * transform["scale"][1] + transform["translate"][1]])
            else:
                points.append([dx, dy])
        arcs.append(points)

    def ring(refs: list[int]) -> list[list[float]]:
        points: list[list[float]] = []
        for ref in refs:
            part = arcs[ref] if ref >= 0 else arcs[~ref][::-1]
            # 弧のつなぎ目の点は前の弧の終点と重なるので、2本目からは先頭を除く
            points.extend(part if not points else part[1:])
        return points

    features: list[dict[str, Any]] = []
    for item in objects[object_name].get("geometries", []):
        if item["type"] == "Polygon":
            coordinates = [[ring(r) for r in item["arcs"]]]
        elif item["type"] == "MultiPolygon":
            coordinates = [[ring(r) for r in polygon] for polygon in item["arcs"]]
        else:
            raise BoundaryError(f"面ではない地物です: {item['type']}")
        features.append({"type": "Feature", "properties": item.get("properties") or {},
                         "geometry": {"type": "MultiPolygon", "coordinates": coordinates}})
    return features


# 国勢調査の境界で、水面（東京湾側）の調査区に付く区画種別。名前も人口も無く、町丁ではない
WATER_AREA_HCODE = 8154


def is_water_area(feature: dict[str, Any]) -> bool:
    properties = feature["properties"]
    return not properties.get("S_NAME") and properties.get("HCODE") == WATER_AREA_HCODE


def town_record(feature: dict[str, Any]) -> dict[str, Any]:
    """町丁・字等の地物から、画面に必要な項目だけを残す。"""
    properties = feature["properties"]
    code, name = properties.get("KEY_CODE"), properties.get("S_NAME")
    if not code or not name:
        raise BoundaryError(f"町丁の名前か符号がありません: {properties}")
    record: dict[str, Any] = {"code": str(code), "name": str(name),
                              "geometry": round_geometry(feature["geometry"], OUTPUT_DIGITS)}
    # 国勢調査の人口・世帯数は、無い（秘匿など）ことがあるので、あるものだけ載せる
    for key, field in (("population", "JINKO"), ("households", "SETAI")):
        value = properties.get(field)
        if isinstance(value, int) and value >= 0:
            record[key] = value
    return record


def build_payload(snapshots: list[dict[str, Any]], towns: list[dict[str, Any]], updated_at: str) -> dict[str, Any]:
    if not snapshots:
        raise BoundaryError("区域の変遷が1つもありません")
    return {
        "schemaVersion": 1,
        "updatedAt": updated_at,
        "note": "品川区の区域の変遷と、町丁・字等の境界です。配信元データの精度の限界により、"
                "当時の行政区域を正確に表しているとは限りません。",
        "sources": SOURCES,
        "snapshots": snapshots,
        "towns": towns,
    }


def render_js(payload: dict[str, Any]) -> str:
    header = (
        "// 品川区議会DB データファイル（古地図ページに重ねる境界）\n"
        "//\n"
        "// 品川区の区域の変遷と、町丁・字等の境界。scripts/prepare_geoshape_boundaries.py が作る。\n"
        "// 配信元は CODH の Geoshape リポジトリ（CC BY 4.0）。クレジットは sources のとおり。\n"
        "// 手で書き換えない（作り直すと消える）。\n"
        "window.SHINAGAWA_DB = window.SHINAGAWA_DB || { site: null, years: {} };\n"
    )
    body = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    return f"{header}window.SHINAGAWA_DB.rekishiBoundaries = {body};\n"


# ---- 取得 ----

def fetch_bytes(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            return response.read()
    except (urllib.error.URLError, TimeoutError) as error:
        raise BoundaryError(f"取得できませんでした: {url}（{error}）") from error


def snapshot_dates(page_html: str) -> list[str]:
    """市区町村IDのページの表から、基準日（YYYYMMDD）を日付順に取り出す。"""
    days = sorted(set(re.findall(r'<tr class="r[01]" id="(\d{8})"', page_html)))
    if not days:
        raise BoundaryError("基準日の表を読み取れませんでした。配信元のページの作りが変わった可能性があります")
    return days


def load_source(source_dir: Path | None, relative: str, url: str) -> bytes:
    """取得済みのディレクトリがあればそこから、無ければ配信元から読む。"""
    if source_dir is not None:
        path = source_dir / relative
        if not path.exists():
            raise BoundaryError(f"取得済みのファイルがありません: {path}")
        return path.read_bytes()
    time.sleep(FETCH_INTERVAL)
    return fetch_bytes(url)


def iso(day: str) -> str:
    return f"{day[:4]}-{day[4:6]}-{day[6:]}"


def collect_city(source_dir: Path | None, city_id: str, page_name: str, prefix: str) -> tuple[list[dict[str, Any]], list[str]]:
    page = load_source(source_dir, page_name, f"{BASE_URL}/city/resource/{city_id}.html").decode("utf-8")
    snapshots: list[tuple[str, str, dict[str, Any]]] = []
    days = snapshot_dates(page)
    for day in days:
        url = f"{BASE_URL}/city/geojson/{day}/13/{city_id}.geojson"
        data = json.loads(load_source(source_dir, f"{prefix}{day}.geojson", url))
        features = data.get("features") or []
        if len(features) != 1:
            raise BoundaryError(f"{day} の地物が1件ではありません（{len(features)}件）")
        feature = features[0]
        snapshots.append((iso(day), source_kind(feature.get("properties") or {}), feature["geometry"]))
    return group_snapshots(snapshots), [iso(day) for day in days]


def collect(source_dir: Path | None) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    groups, _ = collect_city(source_dir, CITY_ID, "city.html", "g")
    as_parts(groups, "品川区")
    attach_companions(groups, "荏原区", collect_city(source_dir, EBARA_ID, "ebara.html", "e")[0])
    old_towns: list[tuple[str, list[dict[str, Any]]]] = []
    old_dates: set[str] = set()
    for name, city_id in OLD_TOWNS:
        town_groups, days = collect_city(source_dir, city_id, f"{city_id}.html", f"{city_id}-")
        old_towns.append((name, town_groups))
        old_dates.update(days)
    groups = combine_periods(old_towns, sorted(old_dates)) + groups
    topology = json.loads(load_source(source_dir, "ka2020.topojson", TOWN_TOPOJSON))
    towns = [town_record(f) for f in decode_topojson(topology, "town") if not is_water_area(f)]
    towns.sort(key=lambda t: t["code"])
    return groups, towns


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source-dir", type=Path, help="取得済みのファイルを置いたディレクトリ（city.html, g*.geojson, ka2020.topojson）")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args(argv)
    try:
        snapshots, towns = collect(args.source_dir)
        payload = build_payload(snapshots, towns, date.today().isoformat())
    except (BoundaryError, json.JSONDecodeError, OSError) as error:
        print(f"失敗しました: {error}", file=sys.stderr)
        return 1
    args.output.write_text(render_js(payload), encoding="utf-8")
    print(f"区域の変遷 {len(snapshots)} 件、町丁 {len(towns)} 件を {args.output} に書きました。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
