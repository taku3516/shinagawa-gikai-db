#!/usr/bin/env python3
"""サイト内に書かれた出典リンク（外部URL）が、いま開けるかを全件確かめる。

data/ のデータファイルとトップ階層のHTML・JSから http(s) のURLを集め、発信元ごとに順番に確かめる。
外部ライブラリは使わない。

守ること（相手のサーバーに負担をかけず、禁止された取得もしない）:
- 同じ発信元には、間隔（既定2秒）を空けて1件ずつ。発信元どうしは並行して進める。
- robots.txt が禁じているパスは取りに行かない（「確認しなかった」として別に数える）。
- 機械取得を禁じている発信元（会議録検索・国立国会図書館WARP）と、ログイン壁で正しく判定できない発信元
  （SNS・Googleニュースの経由URL）は、最初から対象にしない。
- 1回の失敗では消えたと判断しない。サーバーの一時的な不調かもしれないので、間を置いて1回やり直す。

結果は1件1行のJSONで書き足す（途中で止めても、続きから再開できる）。
状態: ok（開ける）／moved（別のURLへ転送されて開ける）／gone（404・410、または転送先がトップだけ）／
error（一時的な不調や拒否の可能性があり、消えたとは言えない）／robots（robots.txtが禁じるので確認しない）。

使い方:
    python3 scripts/check_source_links.py --out /tmp/links.jsonl              # 全件（数時間かかる）
    python3 scripts/check_source_links.py --out /tmp/links.jsonl --limit 20   # 各発信元の先頭20件だけ
    python3 scripts/check_source_links.py --summary /tmp/links.jsonl          # 集計だけ見る
"""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Callable, Iterable, Iterator, Optional

ROOT = Path(__file__).resolve().parents[1]
USER_AGENT = "link-check/1.0"
URL_RE = re.compile(r"https?://[A-Za-z0-9\-._~:/?#\[\]@!$&*+,;=%]+")
TRAILING = ".,;:!"
IGNORED_HOSTS = {"www.w3.org", "localhost", "127.0.0.1", "example.com", "www.example.com"}

# 機械取得を禁じている、または正しく判定できない発信元
EXCLUDED_HOSTS = {
    "kaigiroku.city.shinagawa.tokyo.jp": "会議録検索は個別ページの機械取得を禁止（robots.txt）",
    "warp.ndl.go.jp": "国立国会図書館WARPは機械取得を禁止（robots.txt）",
    "news.google.com": "Googleニュースの経由URLは移り変わりが速く、確認の意味が薄い",
    "twitter.com": "ログイン壁があり、正しく判定できない",
    "x.com": "ログイン壁があり、正しく判定できない",
    "www.facebook.com": "ログイン壁があり、正しく判定できない",
    "www.instagram.com": "ログイン壁があり、正しく判定できない",
    "www.google.com": "検索・地図の入口で、出典ではない",
    "claude.ai": "出典ではなく、ログインが要る",
    "cyberjapandata.gsi.go.jp": "地図タイルの配信元で、ページではない",
}

ORIGINAL_KEY_RE = re.compile(r"""["']?original["']?\s*:\s*["']$""")

WAYBACK_RE = re.compile(r"/web/\d+[a-z_]*/")
ARTICLE_RE = re.compile(r"^/(?:info|news)/\d+\.html$")

Fetcher = Callable[[str], tuple[Optional[int], Optional[str]]]


def extract_urls(text: str) -> set[str]:
    """文字列に書かれた外部URLを集める。名前空間・テンプレート・手元のURLは含めない。"""
    found = set()
    text = html.unescape(text)
    for match in URL_RE.finditer(text):
        url = match.group().rstrip(TRAILING)
        # 「https://a.example/${id}」のようなテンプレートは、URLの途中で切れる
        if text[match.end():match.end() + 1] == "{" or url.endswith("$"):
            continue
        if urllib.parse.urlparse(url).hostname in IGNORED_HOSTS:
            continue
        # 「original」欄は「元はここにあった」という記録で、画面ではリンクにしない
        if ORIGINAL_KEY_RE.search(text[max(0, match.start() - 20):match.start()]):
            continue
        found.add(url)
    return found


def collect_urls(root: Path = ROOT) -> dict[str, list[str]]:
    """URL → それが書かれているファイル（リポジトリ相対）。"""
    sources: dict[str, set[str]] = defaultdict(set)
    paths = [*sorted((root / "data").glob("*.js")), *sorted((root / "data").glob("*.json")),
             *sorted(root.glob("*.html")), *sorted(root.glob("*.js"))]
    for path in paths:
        try:
            text = path.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError):
            continue
        for url in extract_urls(text):
            sources[url].add(path.relative_to(root).as_posix())
    return {url: sorted(files) for url, files in sources.items()}


def exclusion_reason(url: str) -> Optional[str]:
    """最初から確認しない理由。確認する対象なら None。"""
    return EXCLUDED_HOSTS.get((urllib.parse.urlparse(url).hostname or "").lower())


def _normalize(url: str) -> str:
    parts = urllib.parse.urlparse(url)
    return f"https://{(parts.hostname or '').lower()}{parts.path.rstrip('/')}?{parts.query}"


def classify(requested: str, status: Optional[int], final: Optional[str]) -> str:
    """取得の結果を ok / moved / gone / error に分ける。"""
    if status is None or final is None:
        return "error"
    if status in (404, 410):
        return "gone"
    if not 200 <= status < 300:
        return "error"
    if _normalize(requested) == _normalize(final):
        return "ok"
    if WAYBACK_RE.sub("/web/", requested) == WAYBACK_RE.sub("/web/", final) and "web.archive.org" in requested:
        return "ok"  # 保存日の指定が、いちばん近い保存日に置き換わっただけ
    req = urllib.parse.urlparse(requested)
    if req.hostname == "gikai.city.shinagawa.tokyo.jp" and ARTICLE_RE.search(req.path):
        return "gone"  # 区議会サイトの個別記事が一覧や別の記事へ転送された。その記事は消えている
    final_path = urllib.parse.urlparse(final).path.strip("/")
    if not final_path and urllib.parse.urlparse(requested).path.strip("/"):
        return "gone"  # 深いページがトップに飛ばされた。移ったのではなく消えている
    return "moved"


def fetch_real(url: str) -> tuple[Optional[int], Optional[str]]:
    """GETして、状態コードと転送後のURLを返す。本文は読まない。"""
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(request, timeout=25) as response:
            return response.status, response.geturl()
    except urllib.error.HTTPError as error:
        return error.code, error.url or url


def check_one(url: str, fetch: Fetcher, sleep: Callable[[float], None], retry_wait: float = 30.0) -> dict:
    """1件を確かめる。ok/moved/gone以外（error）は、間を置いて1回だけやり直す。"""
    row: dict = {"url": url, "status": "error", "httpStatus": None, "finalUrl": None, "attempts": 0, "detail": ""}
    for attempt in (1, 2):
        row["attempts"] = attempt
        try:
            status, final = fetch(url)
            row.update(httpStatus=status, finalUrl=final, detail="", status=classify(url, status, final))
        except Exception as error:  # 通信の失敗は誤りとして記録し、全体は止めない
            row.update(httpStatus=None, finalUrl=None, status="error", detail=f"{type(error).__name__}: {error}")
        if row["status"] != "error" or attempt == 2:
            break
        sleep(retry_wait)
    return row


def run_host(urls: Iterable[str], fetch: Fetcher, sleep: Callable[[float], None], delay: float,
             done: set[str]) -> Iterator[dict]:
    """同じ発信元のURLを、間隔を空けて1件ずつ確かめる。済みのものは飛ばす。"""
    for url in urls:
        if url in done:
            continue
        yield check_one(url, fetch, sleep)
        sleep(delay)


def parse_robots(text: str) -> urllib.robotparser.RobotFileParser:
    parser = urllib.robotparser.RobotFileParser()
    parser.parse(text.splitlines())
    return parser


def robots_allows(rules: Optional[urllib.robotparser.RobotFileParser], url: str) -> bool:
    """robots.txt が読めなかった（無い）ときは、制限なしとみなす。"""
    return True if rules is None else rules.can_fetch(USER_AGENT, url)


def load_robots(host: str, scheme: str = "https") -> tuple[Optional[urllib.robotparser.RobotFileParser], bool]:
    """robots.txt を読む。戻り値は（規則, 読めたか）。

    404・410 は「robots.txt が無い＝制限なし」なので（None, True）。
    タイムアウトや403・503など、有無が確かめられないときは1回やり直し、それでも駄目なら（None, False）を返す。
    """
    for attempt in range(2):
        try:
            request = urllib.request.Request(f"{scheme}://{host}/robots.txt", headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=25) as response:
                return parse_robots(response.read().decode("utf-8", "replace")), True
        except urllib.error.HTTPError as error:
            if error.code in (404, 410):
                return None, True
        except Exception:
            pass
        if attempt == 0:
            time.sleep(5)
    return None, False


def effective_delay(rules: Optional[urllib.robotparser.RobotFileParser], base: float) -> float:
    """発信元が Crawl-Delay を指定していれば、それに1秒足した間隔まで引き上げる。"""
    crawl = rules.crawl_delay(USER_AGENT) if rules is not None else None
    return max(base, float(crawl) + 1) if crawl else base


def read_results(path: Path) -> dict[str, dict]:
    """結果ファイルを読む。中断で欠けた行は取り除き、残りの結果から再開できるようにする。"""
    rows: dict[str, dict] = {}
    if not path.exists():
        return rows
    good: list[str] = []
    broken = 0
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            row = json.loads(line)
            rows[row["url"]] = row
            good.append(line)
        except (json.JSONDecodeError, KeyError):
            broken += 1
    if broken:
        print(f"結果ファイルの壊れた行 {broken}件を取り除きました（その分は再度確認します）", file=sys.stderr, flush=True)
        path.write_text("".join(line + "\n" for line in good), encoding="utf-8")
    return rows


def summarize(rows: Iterable[dict], sources: dict[str, list[str]]) -> str:
    rows = list(rows)
    total = Counter(row["status"] for row in rows)
    lines = [f"確認した {len(rows)} 件: " + " / ".join(f"{k} {total[k]}" for k in ("ok", "moved", "gone", "error", "robots"))]
    by_host: dict[str, Counter] = defaultdict(Counter)
    for row in rows:
        by_host[urllib.parse.urlparse(row["url"]).hostname or ""][row["status"]] += 1
    for host, counter in sorted(by_host.items(), key=lambda item: -sum(item[1].values()))[:15]:
        lines.append(f"  {host}: " + " ".join(f"{k}={v}" for k, v in sorted(counter.items())))
    for state, title in (("gone", "消えている"), ("moved", "転送されている"), ("error", "確認できなかった")):
        picked = [row for row in rows if row["status"] == state]
        if picked:
            lines.append(f"\n## {title}: {len(picked)}件")
            for row in picked[:5000]:
                lines.append(f"- {row['url']} ({row.get('httpStatus') or row.get('detail', '')}) ← {', '.join(sources.get(row['url'], [])[:3])}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--out", type=Path, help="結果を書き足すJSON Linesファイル")
    parser.add_argument("--summary", type=Path, help="確認はせず、このファイルの結果を集計する")
    parser.add_argument("--delay", type=float, default=2.0, help="同じ発信元への間隔（秒）")
    parser.add_argument("--limit", type=int, default=0, help="各発信元の先頭N件だけ（0＝すべて）")
    parser.add_argument("--workers", type=int, default=12, help="並行して進める発信元の数")
    args = parser.parse_args()

    sources = collect_urls()
    if args.summary:
        print(summarize(read_results(args.summary).values(), sources))
        return 0
    if not args.out:
        parser.error("--out か --summary を指定してください")

    targets = sorted(url for url in sources if not exclusion_reason(url))
    skipped = len(sources) - len(targets)
    by_host: dict[str, list[str]] = defaultdict(list)
    for url in targets:
        by_host[urllib.parse.urlparse(url).hostname or ""].append(url)
    done = set(read_results(args.out))
    print(f"URL {len(sources)}件 / 確認する {len(targets)}件 / 対象外 {skipped}件 / 済み {len(done)}件 / 発信元 {len(by_host)}", flush=True)

    lock = threading.Lock()

    def write(row: dict) -> None:
        with lock, args.out.open("a", encoding="utf-8") as handle:
            handle.write(json.dumps(row, ensure_ascii=False) + "\n")

    def work(host: str) -> None:
        urls = by_host[host][: args.limit or None]
        rules, readable = load_robots(host)
        if not readable:
            # robots.txt の有無を確かめられない発信元は、禁止の規則があるかもしれないので取りに行かない
            for url in urls:
                if url not in done:
                    write({"url": url, "status": "error", "httpStatus": None, "finalUrl": None, "attempts": 0,
                           "detail": "robots.txtを読めなかったので確認しなかった"})
            return
        delay = effective_delay(rules, args.delay)
        time.sleep(delay)  # robots.txt の取得直後にも間隔をあける
        allowed = []
        for url in urls:
            if robots_allows(rules, url):
                allowed.append(url)
            elif url not in done:
                write({"url": url, "status": "robots", "httpStatus": None, "finalUrl": None, "attempts": 0,
                       "detail": "robots.txtが禁じているので確認しない"})
        for row in run_host(allowed, fetch_real, time.sleep, delay, done):
            write(row)

    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        list(pool.map(work, sorted(by_host, key=lambda h: -len(by_host[h]))))
    print(summarize(read_results(args.out).values(), sources))
    return 0


if __name__ == "__main__":
    sys.exit(main())
