#!/usr/bin/env python3
"""地点データ（data/rekishi-places.js）の heritage にある指定年月日から、
文化財の指定の出来事の下書きを作る。

区の「指定文化財」一覧が出典。指定日ごとに1件の出来事にし、指定された
項目の名称と、その項目がある地点を結ぶ。説明は一覧にある事実（名称・種別・
指定年月日・所在地点）だけから組み立て、解説文は書き写さない。

すでに別の出来事が受け持つ日は作らない。
  - 昭和53年の2日（ev-1978-first-designation が受け持つ）
  - 年表に日付つきで既にある日（yearText の月日で判定する）

実行例:
  python3 scripts/draft_designation_events.py > scripts/out/designation-draft.json
  python3 scripts/merge_rekishi_events.py scripts/out/designation-draft.json
"""

from __future__ import annotations

import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object
from prepare_rekishi_places import KUNI_DESIGNATED

ROOT = Path(__file__).resolve().parents[1]
VERIFIED_AT = "2026-12-19"
SKIP_DATES = {"1978-11-22", "1978-02-14"}
# 場所の名前ではなく管理者の名前になっている地点（「〜の」を付けない）
MANAGER_SUFFIX = ("管理", "内")


def load(name: str, key: str) -> dict[str, Any]:
    return extract_object((ROOT / "data" / name).read_text(encoding="utf-8"), key)


def wareki(date: str) -> str:
    """'1980-03-11' -> '昭和55年（1980年）3月11日'。改元の年は月で分ける。"""
    y, m, d = (int(x) for x in date.split("-"))
    if y >= 2019 and (y, m) >= (2019, 5):
        name, n = "令和", y - 2018
    elif y >= 1989:
        name, n = "平成", y - 1988
    else:
        name, n = "昭和", y - 1925
    num = "元" if n == 1 else str(n)
    return f"{name}{num}年（{y}年）{m}月{d}日"


def short_date(date: str) -> str:
    return wareki(date).replace("（", "\0").split("\0")[0] + re.sub(r"^.*）", "", wareki(date))


def norm(name: str) -> str:
    return re.sub(r"[\s　]", "", name)


def label(place_name: str, item_name: str) -> str:
    """項目の名称。地点名が項目名に入っていなければ「地点の項目」にする。"""
    if place_name in item_name or place_name.endswith(MANAGER_SUFFIX) or place_name in ("町会管理", "土地所有者管理"):
        return item_name
    return f"{place_name}の{item_name}"


def kuni_source(name: str, owner: str | None) -> str | None:
    """区の一覧に指定日の欄が無い国指定分の、日付の確認元（手で確かめた記録）。"""
    found = KUNI_DESIGNATED.get((name.strip(), (owner or "").strip())) or KUNI_DESIGNATED.get((name.strip(), None))
    return found["source"] if found else None


def sources_of(rows: list[tuple[dict[str, Any], dict[str, Any]]], when: str) -> tuple[list[dict[str, str]], str]:
    """指定日を確かめた実際の出典と、説明の末尾の一文を返す。

    区の指定は区の一覧そのものが日付の出典。国・都の指定は一覧に日付の欄が無く、
    国指定文化財等データベースか文化遺産オンラインで確かめた日付なので、そちらを出典にする。
    """
    short = when.split("（")[0] + when.split("）")[1]
    if all(h["designator"] == "区" for _, h in rows):
        return ([{"ref": "sgw-bunkazai", "locator": f"各地区の指定文化財一覧（指定年月日 {short}）"}],
                "指定年月日は区の「指定文化財」一覧による。")
    out: list[dict[str, str]] = []
    for p, h in rows:
        if h["designator"] == "区":
            ref = {"ref": "sgw-bunkazai", "locator": f"各地区の指定文化財一覧（指定年月日 {short}）"}
        elif any(s["ref"] == "bunka-online" for s in p.get("sources", [])):
            loc = next(s["locator"] for s in p["sources"] if s["ref"] == "bunka-online")
            ref = {"ref": "bunka-online", "locator": loc}
        else:
            detail = kuni_source(h["name"], h.get("owner"))
            if detail is None:
                raise SystemExit(f"国・都の指定日の確認元が見つかりません: {h['name']}")
            ref = {"ref": "kunishitei", "locator": detail}
        if ref not in out:
            out.append(ref)
    return out, "指定年月日は、区の一覧に欄が無いため、国指定文化財等データベースまたは文化遺産オンラインで確かめた。"


def covered_dates(events: list[dict[str, Any]]) -> set[str]:
    out: set[str] = set()
    for e in events:
        m = re.search(r"(\d+)月(\d+)日", e.get("yearText", ""))
        if "指定" in e["name"] and e.get("year") and m:
            out.add(f"{e['year']:04d}-{int(m.group(1)):02d}-{int(m.group(2)):02d}")
    return out


def build() -> list[dict[str, Any]]:
    places = load("rekishi-places.js", "rekishiPlaces")["items"]
    events = load("rekishi-events.js", "rekishiEvents")["items"]
    skip = SKIP_DATES | covered_dates(events)
    groups: dict[str, dict[tuple[str, str], tuple[dict[str, Any], dict[str, Any]]]] = defaultdict(dict)
    for p in places:
        for h in p.get("heritage", []):
            d = h.get("designatedOn")
            if d and d not in skip:
                groups[d][(p["id"], norm(h["name"]))] = (p, h)
    drafts = []
    for date in sorted(groups):
        rows = list(groups[date].values())
        y = int(date[:4])
        dz = "区の" if all(h["designator"] == "区" for _, h in rows) else (
            "国の" if all(h["designator"] == "国" for _, h in rows) else "国または都の")
        kinds: dict[str, int] = defaultdict(int)
        for _, h in rows:
            kinds[h["kind"]] += 1
        kind_text = "・".join(f"{k}{n}件" for k, n in kinds.items())
        names = [label(p["name"], h["name"]) for p, h in rows]
        when = wareki(date)
        if len(rows) == 1:
            ev_name = f"{names[0]}が{dz}指定文化財（{rows[0][1]['kind']}）となる"
            summary = f"{when}、{names[0]}が{dz}指定文化財（{rows[0][1]['kind']}）に指定された。"
        else:
            rest = len(rows) - 1
            ev_name = (f"区が{names[0]}ほか{rest}件を指定文化財に指定する" if dz == "区の"
                       else f"{names[0]}ほか{rest}件が{dz}指定文化財となる")
            summary = f"{when}、{len(rows)}件（{kind_text}）が{dz}指定文化財に指定された。"
        srcs, tail = sources_of(rows, when)
        description = "指定されたのは、" + "、".join(names) + "。" + tail
        pids = list(dict.fromkeys(p["id"] for p, _ in rows))
        areas = sorted({a for p, _ in rows for a in p.get("areas", [])})
        cats = ["culture"]
        if any("temple" in p.get("categories", []) for p, _ in rows):
            cats.append("temple")
        if any(h["kind"] in ("史跡", "旧跡") for _, h in rows):
            cats.append("site")
        if any(h["kind"] == "天然記念物" for _, h in rows):
            cats.append("nature")
        drafts.append({
            "id": f"ev-designation-{date.replace('-', '')}",
            "name": ev_name, "summary": summary, "description": description,
            "year": y, "yearEnd": None, "yearText": when,
            "era": "showa-post" if date < "1989-01-08" else "heisei-reiwa",
            "areas": areas, "categories": cats, "certainty": "fact",
            "relatedEvents": [], "relatedPeople": [], "relatedPlaces": pids,
            "sources": srcs,
            "verifiedAt": VERIFIED_AT,
        })
    return drafts


if __name__ == "__main__":
    print(json.dumps(build(), ensure_ascii=False, indent=2))
