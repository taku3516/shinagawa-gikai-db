#!/usr/bin/env python3
"""区のサイトから消えた年度のパブリックコメントを、Web Archive の保存版から取り出す。

令和3年度（2021-001〜005）は旧サイトの年度一覧と案件ページ・資料PDFが 2026年10月の
リニューアルで消え、301転送もない。保存版の一覧と案件ページを scripts/public_comments.py と
同じ処理で読み、data/public-comments-archive.json に書き出す。毎週の取得はこのファイルを
合流させるので、区のサイトに無い年度も一覧から落ちない。

- 案件ページは保存版へ案内し、元のURLと保存日（archive）を残す
- 資料は保存版があればそこへ案内する。無ければ url を null にして元のURLだけ残す

使い方:
    python3 scripts/public_comments_archive.py --write
    python3 scripts/public_comments_archive.py           # 結果を表示するだけ

一度作れば足りる（保存版は書き換わらない）ため、定期実行には入れない。
"""

from __future__ import annotations

import argparse
import json
import sys
import time
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))

import public_comments  # noqa: E402

USER_AGENT = public_comments.USER_AGENT
ARCHIVE_HOSTS = {"web.archive.org", "archive.org"}
REQUEST_INTERVAL = 2.0  # Web Archive への連続アクセスを避けるための待ち時間（秒）

# 旧サイトの年度一覧。区のサイトでは 404。保存版の日時は一覧の更新日（令和7年6月11日）より後のもの
SOURCES = [
    {
        "label": "令和3年度パブリックコメント実施状況（旧品川区公式サイト）",
        "url": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-zyouhoukoukai/kuseizyoho-zyouhoukoukai-pabukome/20250508145507.html",
        "snapshot": "20260811205844",
    },
]

_last_request_at = 0.0


def wayback_url(timestamp: str, url: str) -> str:
    """閲覧用の保存版URL。"""
    return f"https://web.archive.org/web/{timestamp}/{url}"


def captured_on(timestamp: str) -> str:
    """保存日時（20240621022203）を日付（2024-06-21）にする。"""
    return date(int(timestamp[:4]), int(timestamp[4:6]), int(timestamp[6:8])).isoformat()


def archived_item(detail: dict, timestamp: str, document_snapshots: dict[str, str]) -> dict:
    """案件ページの読み取り結果を、保存版へ案内する形にする。

    document_snapshots は資料の元URL → 保存日時。保存版の無い資料は含まない。
    """
    original = detail["url"]
    documents = []
    for doc in detail["documents"]:
        snapshot = document_snapshots.get(doc["url"])
        documents.append({**doc, "url": wayback_url(snapshot, doc["url"]) if snapshot else None, "original": doc["url"]})
    return {
        **detail,
        "url": wayback_url(timestamp, original),
        "archive": {"original": original, "capturedAt": captured_on(timestamp)},
        "documents": documents,
    }


def fetch(url: str) -> str:
    """Web Archive からだけ取得する。"""
    if urlparse(url).hostname not in ARCHIVE_HOSTS:
        raise ValueError(f"許可していないホストです: {url}")
    global _last_request_at
    wait = REQUEST_INTERVAL - (time.monotonic() - _last_request_at)
    if wait > 0:
        time.sleep(wait)
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            return response.read().decode("utf-8")
    finally:
        _last_request_at = time.monotonic()


def raw(timestamp: str, url: str) -> str:
    """保存版の元のHTML（Web Archive の書き換えを外したもの）を取る。"""
    return fetch(f"https://web.archive.org/web/{timestamp}id_/{url}")


def latest_snapshot(url: str) -> str | None:
    """正常（200）に保存された最新の日時を返す。保存が無ければ None。"""
    query = "https://archive.org/wayback/available?url=" + urllib.parse.quote(url.split("://", 1)[1], safe="/")
    closest = json.loads(fetch(query)).get("archived_snapshots", {}).get("closest")
    return closest["timestamp"] if closest and closest.get("status") == "200" else None


def collect() -> list[dict]:
    items = []
    for source in SOURCES:
        targets = public_comments.parse_index(raw(source["snapshot"], source["url"]), source["url"])
        if not targets:
            raise RuntimeError(f"保存版の一覧から案件が見つかりません: {source['url']}")
        for target in targets:
            timestamp = latest_snapshot(target["url"])
            if timestamp is None:
                raise RuntimeError(f"案件ページの保存版がありません: {target['id']} {target['url']}")
            detail = public_comments.parse_detail(raw(timestamp, target["url"]), target["url"])
            if detail["id"] != target["id"]:
                raise RuntimeError(f"一覧と案件ページの番号が合いません: {target['id']} / {detail['id']}")
            snapshots = {doc["url"]: stamp for doc in detail["documents"] if (stamp := latest_snapshot(doc["url"]))}
            items.append(archived_item(detail, timestamp, snapshots))
    return sorted(items, key=lambda item: item["id"], reverse=True)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--write", action="store_true", help="data/public-comments-archive.json を書き出す")
    args = parser.parse_args()
    items = collect()
    for item in items:
        saved = sum(doc["url"] is not None for doc in item["documents"])
        print(item["id"], item["archive"]["capturedAt"], item["start"], item["end"], item["applicants"], item["opinions"],
              f"資料{saved}/{len(item['documents'])}件保存版あり", item["title"], file=sys.stderr)
    if args.write:
        payload = {
            "note": "scripts/public_comments_archive.py が Web Archive の保存版から生成。手で編集しない。",
            "sources": [{"label": source["label"], "url": wayback_url(source["snapshot"], source["url"]),
                         "original": source["url"], "capturedAt": captured_on(source["snapshot"])} for source in SOURCES],
            "items": items,
        }
        public_comments.ARCHIVE_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"{len(items)}件を {public_comments.ARCHIVE_PATH.relative_to(public_comments.ROOT)} に書き出しました", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
