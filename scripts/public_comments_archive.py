#!/usr/bin/env python3
"""区のサイトから消えた年度のパブリックコメントを、Web Archive の保存版から取り出す。

平成25〜令和3年度は、旧サイトの年度一覧と案件ページ・資料PDFが 2026年10月の
リニューアルで消え、301転送もない（令和元年度の2019-007だけは現行サイトにも残る）。保存版の一覧と案件ページを scripts/public_comments.py と
同じ処理で読み、data/public-comments-archive.json に書き出す。毎週の取得はこのファイルを
合流させるので、区のサイトに無い年度も一覧から落ちない。

- 案件ページは保存版へ案内し、元のURLと保存日（archive）を残す
- 資料は保存版があればそこへ案内する。無ければ url を null にして元のURLだけ残す
- 案件ページの保存版が無い案件（平成26・27年度の12件）は、一覧の件名だけを missing に残す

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
import urllib.error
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

# 旧サイトの年度一覧。区のサイトでは 404。保存版はどれも一覧の更新日（令和6年4月1日、
# 令和2・3年度は令和7年6月11日）より後のもの。平成28年度の一覧は「対象事案がありません」なので含めない
OLD = "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-zyouhoukoukai/"
SOURCES = [
    {"label": "令和3年度", "url": OLD + "kuseizyoho-zyouhoukoukai-pabukome/20250508145507.html", "snapshot": "20260811205844"},
    {"label": "令和2年度", "url": OLD + "kuseizyoho-zyouhoukoukai-pabukome/20250508145110.html", "snapshot": "20260311123645"},
    {"label": "令和元年度", "url": OLD + "kuseizyoho-zyouhoukoukai-kouhyoukanri/20230221161120.html", "snapshot": "20250612223938"},
    {"label": "平成30年度", "url": OLD + "kuseizyoho-zyouhoukoukai-kouhyoukanri/20230221160757.html", "snapshot": "20260311035046"},
    {"label": "平成29年度", "url": OLD + "kuseizyoho-zyouhoukoukai-kouhyoukanri/20230221160031.html", "snapshot": "20260311135856"},
    {"label": "平成27年度", "url": OLD + "kuseizyoho-zyouhoukoukai-kouhyoukanri/hpg000030874.html", "snapshot": "20260313143007"},
    {"label": "平成26年度", "url": OLD + "kuseizyoho-zyouhoukoukai-kouhyoukanri/hpg000024235.html", "snapshot": "20260313140909"},
    {"label": "平成25年度", "url": OLD + "kuseizyoho-zyouhoukoukai-kouhyoukanri/hpg000021626.html", "snapshot": "20260313140345"},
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
    last_error: Exception | None = None
    # Web Archive は混んでいると接続を切ることがあるので、間を空けて数回試す
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=120) as response:
                return response.read().decode("utf-8")
        except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
            last_error = error
            time.sleep(10 * (attempt + 1))
        finally:
            _last_request_at = time.monotonic()
    raise RuntimeError(f"取得できませんでした: {url} ({last_error})")


def raw(timestamp: str, url: str) -> str:
    """保存版の元のHTML（Web Archive の書き換えを外したもの）を取る。"""
    return fetch(f"https://web.archive.org/web/{timestamp}id_/{url}")


def latest_ok(cdx_rows: str) -> str | None:
    """CDX の「日時 状態」の行から、正常（200）に保存された最新の日時を返す。"""
    stamps = [row.split()[0] for row in cdx_rows.splitlines() if len(row.split()) == 2 and row.split()[1] == "200"]
    return max(stamps) if stamps else None


def latest_snapshot(url: str) -> str | None:
    """正常（200）に保存された最新の日時を返す。保存が無ければ None。

    available API は保存があっても空を返すことがある（2018-003 で確認）ため、CDX を引く。
    """
    query = ("https://web.archive.org/cdx/search/cdx?output=txt&fl=timestamp,statuscode&url="
             + urllib.parse.quote(url.split("://", 1)[1], safe="/"))
    return latest_ok(fetch(query))


def collect() -> tuple[list[dict], list[dict]]:
    """保存版の案件と、案件ページの保存版が無い案件（一覧の件名だけ）を返す。"""
    items, missing = [], []
    for source in SOURCES:
        targets = public_comments.parse_index(raw(source["snapshot"], source["url"]), source["url"])
        if not targets:
            raise RuntimeError(f"保存版の一覧から案件が見つかりません: {source['url']}")
        # 取り込みは数分かかるので、どこまで進んだかを1件ごとに出す
        print(f"{source['label']}: {len(targets)}件", file=sys.stderr, flush=True)
        for number, target in enumerate(targets, 1):
            print(f"  {number}/{len(targets)} {target['id']}", file=sys.stderr, flush=True)
            timestamp = latest_snapshot(target["url"])
            if timestamp is None:
                title = public_comments.split_title(target["label"])[1]
                missing.append({"id": target["id"], "title": title, "original": target["url"],
                                "listedIn": wayback_url(source["snapshot"], source["url"])})
                continue
            detail = public_comments.parse_detail(raw(timestamp, target["url"]), target["url"])
            if detail["id"] != target["id"]:
                raise RuntimeError(f"一覧と案件ページの番号が合いません: {target['id']} / {detail['id']}")
            snapshots = {doc["url"]: stamp for doc in detail["documents"] if (stamp := latest_snapshot(doc["url"]))}
            items.append(archived_item(detail, timestamp, snapshots))
    by_id = lambda item: item["id"]  # noqa: E731
    return sorted(items, key=by_id, reverse=True), sorted(missing, key=by_id, reverse=True)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--write", action="store_true", help="data/public-comments-archive.json を書き出す")
    args = parser.parse_args()
    items, missing = collect()
    for item in items:
        saved = sum(doc["url"] is not None for doc in item["documents"])
        print(item["id"], item["archive"]["capturedAt"], item["start"], item["end"], item["applicants"], item["opinions"],
              f"資料{saved}/{len(item['documents'])}件保存版あり", item["title"], file=sys.stderr)
    for item in missing:
        print(item["id"], "案件ページの保存版なし", item["title"], file=sys.stderr)
    if args.write:
        payload = {
            "note": "scripts/public_comments_archive.py が Web Archive の保存版から生成。手で編集しない。",
            "sources": [{"label": source["label"] + "パブリックコメント実施状況（旧品川区公式サイト）", "url": wayback_url(source["snapshot"], source["url"]),
                         "original": source["url"], "capturedAt": captured_on(source["snapshot"])} for source in SOURCES],
            "items": items,
            "missing": missing,
        }
        public_comments.ARCHIVE_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"{len(items)}件を {public_comments.ARCHIVE_PATH.relative_to(public_comments.ROOT)} に書き出しました", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
