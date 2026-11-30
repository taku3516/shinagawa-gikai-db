#!/usr/bin/env python3
"""品川区議会公式サイトから政務活動費の公開資料台帳を生成する。"""

from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import re
import urllib.request
from pathlib import Path
from urllib.parse import urljoin


BASE_URL = "https://gikai.city.shinagawa.tokyo.jp/state-affairs"
# (年度ID, 年度名, 期間名, 年度ページ, 保存版の日時)
# 平成26年度〜令和2年度の年度ページは区議会サイトから消えている（平成29年度などは同じアドレスが
# 議長交際費のページへ転送される）。資料PDFは区議会サイトに残っているので、年度ページだけを
# Web Archive の保存版から読む。保存日時はどれも年度の収支一覧の公表より後のもの。
PAGE_DEFS = (
    ("r07", "令和7年度", "通年", f"{BASE_URL}/r07", None),
    ("r06", "令和6年度", "通年", f"{BASE_URL}/r06", None),
    ("r05", "令和5年度", "5月〜翌3月", f"{BASE_URL}/r05_1", None),
    ("r05", "令和5年度", "4月", f"{BASE_URL}/r05_2", None),
    ("r04", "令和4年度", "通年", f"{BASE_URL}/r04", None),
    ("r03", "令和3年度", "通年", f"{BASE_URL}/r03", None),
    ("r02", "令和2年度", "通年", f"{BASE_URL}/r02", "20250425022353"),
    # 改選の年は令和5年度と同じく2期間。4月分の年度ページは「平成31年度」と書かれている
    ("r01", "令和元年度", "5月〜翌3月", f"{BASE_URL}/r01_5", "20250517015653"),
    ("r01", "令和元年度", "4月", f"{BASE_URL}/h31_4", "20250517031120"),
    ("h30", "平成30年度", "通年", f"{BASE_URL}/h30", "20240419150854"),
    ("h29", "平成29年度", "通年", f"{BASE_URL}/h29", "20190822113005"),
    ("h28", "平成28年度", "通年", f"{BASE_URL}/h28", "20250419141346"),
    ("h27", "平成27年度", "5月〜翌3月", f"{BASE_URL}/h27_5", "20250709125329"),
    ("h27", "平成27年度", "4月", f"{BASE_URL}/h27_4", "20250420071128"),
    ("h26", "平成26年度", "通年", f"{BASE_URL}/h26", "20250522231031"),
)
ERAS = {"令和": 2018, "平成": 1988}


def fetch(url: str) -> str:
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "shinagawa-gikai-db/1.0 (public data indexer)"},
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8")


def plain_text(markup: str) -> str:
    text = re.sub(r"<[^>]+>", " ", markup)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def anchors(markup: str, base_url: str) -> list[dict[str, str]]:
    found = []
    pattern = re.compile(
        r"<a\b[^>]*?href=(?P<quote>['\"])(?P<href>.*?)(?P=quote)[^>]*>(?P<label>.*?)</a>",
        re.IGNORECASE | re.DOTALL,
    )
    for match in pattern.finditer(markup):
        label = plain_text(match.group("label"))
        if label:
            found.append({"label": label, "url": urljoin(base_url, html.unescape(match.group("href")))})
    return found


def start_year(label: str) -> int:
    """「令和7年度」「平成29年度」から年度の始まる年を返す。"""
    match = re.match(r"(令和|平成)(元|\d+)年度", label)
    if not match:
        raise ValueError(f"年度を読めません: {label}")
    return ERAS[match.group(1)] + (1 if match.group(2) == "元" else int(match.group(2)))


def parse_period(page_id: str, period_label: str, page_url: str, snapshot: str | None = None) -> dict:
    """年度ページから収支一覧と会派・議員別の資料を読む。snapshot があれば保存版から読む。"""
    markup = fetch(f"https://web.archive.org/web/{snapshot}id_/{page_url}" if snapshot else page_url)
    page_links = anchors(markup, page_url)
    summary = next((link for link in page_links if "収支一覧" in link["label"]), None)
    if not summary:
        raise RuntimeError(f"収支一覧PDFが見つかりません: {page_url}")

    recipients = []
    # 行は交付先名の <th> を起点に、次の <th> か表の終わりまでとする。
    # 令和元年度（5月〜翌3月）の年度ページは <tr> の開始タグが抜けた行があり、<tr>…</tr> では読み落とす
    heads = list(re.finditer(r"<th\b[^>]*>(.*?)</th>", markup, re.IGNORECASE | re.DOTALL))
    for index, name_match in enumerate(heads):
        end = heads[index + 1].start() if index + 1 < len(heads) else len(markup)
        table_end = re.search(r"</table>", markup[name_match.end():end], re.IGNORECASE)
        row = markup[name_match.end():name_match.end() + table_end.start()] if table_end else markup[name_match.end():end]
        name = plain_text(name_match.group(1))
        documents = [
            link for link in anchors(row, page_url)
            if "政務活動のあらまし" in link["label"] or "収支報告書" in link["label"]
        ]
        if name and documents:
            recipients.append({
                "id": f"{page_id}-{len(recipients) + 1:02d}",
                "name": name,
                "kind": "議員" if "議員" in name else "会派",
                "documents": documents,
            })

    if not recipients:
        raise RuntimeError(f"会派・議員別資料が見つかりません: {page_url}")

    period = {
        "id": page_id,
        "label": period_label,
        "sourceUrl": page_url,
        "summaryDocument": summary,
        "recipients": recipients,
    }
    if snapshot:
        # 年度ページは保存版へ案内し、元のURLと保存日を残す（資料PDFは区議会サイトのURLのまま）
        period["sourceUrl"] = f"https://web.archive.org/web/{snapshot}/{page_url}"
        period["archive"] = {
            "original": page_url,
            "capturedAt": dt.date(int(snapshot[:4]), int(snapshot[4:6]), int(snapshot[6:8])).isoformat(),
        }
    return period


def parse_rules() -> list[dict[str, str]]:
    markup = fetch(BASE_URL)
    expected = ("政務活動費の交付に関する条例", "政務活動費に関する運用指針")
    result = []
    for link in anchors(markup, BASE_URL):
        if any(label in link["label"] for label in expected):
            result.append(link)
    if len(result) != 2:
        raise RuntimeError(f"条例・運用指針PDFの件数が想定外です: {len(result)}")
    return result


def build_data() -> dict:
    years: dict[str, dict] = {}
    for year_id, year_label, period_label, page_url, snapshot in PAGE_DEFS:
        page_id = page_url.rstrip("/").split("/")[-1]
        period = parse_period(page_id, period_label, page_url, snapshot)
        if year_id not in years:
            years[year_id] = {
                "id": year_id,
                "label": year_label,
                "year": start_year(year_label),
                "periods": [],
            }
        years[year_id]["periods"].append(period)

    for year in years.values():
        year["recipientCount"] = sum(len(period["recipients"]) for period in year["periods"])
        year["documentCount"] = sum(
            1 + sum(len(recipient["documents"]) for recipient in period["recipients"])
            for period in year["periods"]
        )

    return {
        "title": "政務活動費",
        "officialUrl": BASE_URL,
        "checkedAt": dt.date.today().isoformat(),
        "overview": {
            "description": "会派または議員が行う調査研究、研修、広報、会議への参加など、区政の課題や区民の意思を把握して区政に反映させる活動に必要な経費として交付されます。",
            "monthlyAmount": 190000,
            "caucusRule": "会派の所属議員数に月額19万円を乗じた金額",
            "memberRule": "議員1人につき月額19万円",
        },
        "rules": parse_rules(),
        "fiscalYears": list(years.values()),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="data/seimu.js")
    args = parser.parse_args()

    data = build_data()
    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    output.write_text(
        "// 品川区議会公式サイトの政務活動費公開資料（scripts/prepare_seimu.py で更新）\n"
        f"window.SHINAGAWA_SEIMU = {payload};\n",
        encoding="utf-8",
    )

    periods = sum(len(year["periods"]) for year in data["fiscalYears"])
    recipients = sum(year["recipientCount"] for year in data["fiscalYears"])
    documents = sum(year["documentCount"] for year in data["fiscalYears"])
    print(f"years={len(data['fiscalYears'])} periods={periods} recipients={recipients} documents={documents}")


if __name__ == "__main__":
    main()
