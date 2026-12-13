"""出典リンクの全件確認（scripts/check_source_links.py）の検査。通信はせず、取得処理は差し替えて確かめる。"""

from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from scripts import check_source_links as links


class ExtractUrlsTest(unittest.TestCase):
    def test_文字列の中のURLを取り出し末尾の句読点を落とす(self) -> None:
        text = 'url: "https://a.example/x.html", u2: \'https://b.example/y?a=1&amp;b=2\'. https://c.example/z.'
        self.assertEqual(links.extract_urls(text),
                         {"https://a.example/x.html", "https://b.example/y?a=1&b=2", "https://c.example/z"})

    def test_日本語が続く所でURLを切る(self) -> None:
        self.assertEqual(links.extract_urls("http://osaki-hon3.chokai.gr.jpです。https://a.example/p）"),
                         {"http://osaki-hon3.chokai.gr.jp", "https://a.example/p"})

    def test_名前空間やテンプレートのURLは対象にしない(self) -> None:
        text = 'xmlns="http://www.w3.org/2000/svg" `https://a.example/${id}` http://localhost:8793/x'
        self.assertEqual(links.extract_urls(text), set())

    def test_original欄の元URLは押せるリンクではないので対象にしない(self) -> None:
        text = '{"original": "https://a.example/old.pdf", "url": "https://web.archive.org/web/2022/https://a.example/old.pdf", "x": "https://a.example/live"}'
        self.assertEqual(
            links.extract_urls(text),
            {"https://web.archive.org/web/2022/https://a.example/old.pdf", "https://a.example/live"},
        )
        self.assertEqual(links.extract_urls("original: 'https://a.example/old2.pdf'"), set())

    def test_ファイルごとに出どころを持つ(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "data").mkdir()
            (root / "data" / "a.js").write_text('x="https://a.example/1"', encoding="utf-8")
            (root / "page.html").write_text('<a href="https://a.example/1">', encoding="utf-8")
            found = links.collect_urls(root)
            self.assertEqual(found, {"https://a.example/1": ["data/a.js", "page.html"]})


class ExcludeTest(unittest.TestCase):
    def test_機械取得を禁じる発信元とログイン壁のある発信元は除く(self) -> None:
        for url in ["https://kaigiroku.city.shinagawa.tokyo.jp/Sinagawa/x", "https://warp.ndl.go.jp/web/2026/https://x",
                    "https://news.google.com/rss/articles/abc", "https://twitter.com/a", "https://www.facebook.com/a",
                    "https://www.instagram.com/a", "https://x.com/a", "https://claude.ai/new",
                    "https://cyberjapandata.gsi.go.jp/xyz"]:
            self.assertIsNotNone(links.exclusion_reason(url), url)

    def test_公式サイトは除かない(self) -> None:
        for url in ["https://www.city.shinagawa.tokyo.jp/a.html", "https://gikai.city.shinagawa.tokyo.jp/b.html",
                    "https://web.archive.org/web/2024/https://x.example/"]:
            self.assertIsNone(links.exclusion_reason(url), url)


class ClassifyTest(unittest.TestCase):
    def test_状態の分け方(self) -> None:
        c = links.classify
        self.assertEqual(c("https://a.example/x", 200, "https://a.example/x"), "ok")
        self.assertEqual(c("https://a.example/x", 200, "https://a.example/x/"), "ok")  # 末尾スラッシュだけの転送
        self.assertEqual(c("http://a.example/x", 200, "https://a.example/x"), "ok")  # httpからhttpsへだけの転送
        self.assertEqual(c("https://a.example/old", 200, "https://a.example/new"), "moved")
        self.assertEqual(c("https://a.example/x", 404, "https://a.example/x"), "gone")
        self.assertEqual(c("https://a.example/x", 410, "https://a.example/x"), "gone")
        self.assertEqual(c("https://a.example/x", 503, "https://a.example/x"), "error")
        self.assertEqual(c("https://a.example/x", 403, "https://a.example/x"), "error")
        self.assertEqual(c("https://a.example/x", None, None), "error")

    def test_転送先がトップページや検索ページだけなら移ったのではなく消えたとみなす(self) -> None:
        self.assertEqual(links.classify("https://a.example/deep/page.html", 200, "https://a.example/"), "gone")


    def test_Waybackの保存日の違いだけの転送は生きているとみなす(self) -> None:
        c = links.classify
        self.assertEqual(
            c("https://web.archive.org/web/20260123/https://a.example/x", 200,
              "https://web.archive.org/web/20260123041556/https://a.example/x"), "ok")
        self.assertEqual(
            c("https://web.archive.org/web/20260123/https://a.example/x", 200,
              "https://web.archive.org/web/20260123041556/https://a.example/y"), "moved")

    def test_個別記事が一覧や別記事へ転送されるのは消えたとみなす(self) -> None:
        c = links.classify
        self.assertEqual(c("https://gikai.city.shinagawa.tokyo.jp/info/20516.html", 200,
                           "https://gikai.city.shinagawa.tokyo.jp/katsudou/inkai-schedule"), "gone")
        self.assertEqual(c("https://gikai.city.shinagawa.tokyo.jp/news/20723.html", 200,
                           "https://gikai.city.shinagawa.tokyo.jp/news/20375.html"), "gone")


class CheckOneTest(unittest.TestCase):
    def test_一時的な失敗は間を置いて1回だけやり直す(self) -> None:
        calls = []
        sleeps = []

        def fetch(url):
            calls.append(url)
            return (503, url) if len(calls) == 1 else (200, url)

        row = links.check_one("https://a.example/x", fetch, sleeps.append, retry_wait=7)
        self.assertEqual((row["status"], row["attempts"]), ("ok", 2))
        self.assertEqual(sleeps, [7])

    def test_消えたものはやり直さない(self) -> None:
        calls = []
        row = links.check_one("https://a.example/x", lambda u: (calls.append(u) or (404, u)), lambda s: None)
        self.assertEqual((row["status"], row["attempts"], len(calls)), ("gone", 1, 1))

    def test_取得中の例外は誤りとして記録し止まらない(self) -> None:
        def fetch(url):
            raise OSError("timed out")

        row = links.check_one("https://a.example/x", fetch, lambda s: None)
        self.assertEqual(row["status"], "error")
        self.assertIn("timed out", row["detail"])


class RunHostTest(unittest.TestCase):
    def test_同じ発信元には間隔を空け_済みのURLは飛ばす(self) -> None:
        sleeps = []
        done = {"https://a.example/1"}
        rows = list(links.run_host(["https://a.example/1", "https://a.example/2", "https://a.example/3"],
                                   lambda u: (200, u), sleeps.append, delay=2.0, done=done))
        self.assertEqual([r["url"] for r in rows], ["https://a.example/2", "https://a.example/3"])
        self.assertEqual([s for s in sleeps if s == 2.0], [2.0, 2.0])


class RobotsTest(unittest.TestCase):
    def test_Crawl_Delayがあれば間隔を引き上げる(self) -> None:
        rules = links.parse_robots("User-agent: *\nCrawl-delay: 10\n")
        self.assertEqual(links.effective_delay(rules, 2.0), 11.0)
        self.assertEqual(links.effective_delay(None, 2.0), 2.0)
        self.assertEqual(links.effective_delay(links.parse_robots("User-agent: *\n"), 2.0), 2.0)

    def test_中断で欠けた行を取り除いて再開できる(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "r.jsonl"
            path.write_text('{"url": "https://a.example/1", "status": "ok"}\n{"url": "https://a.exa', encoding="utf-8")
            rows = links.read_results(path)
            self.assertEqual(list(rows), ["https://a.example/1"])
            self.assertEqual(path.read_text(encoding="utf-8").count("\n"), 1)
            self.assertTrue(path.read_text(encoding="utf-8").endswith("\n"))

    def test_robotsで禁止されたパスは確認しない(self) -> None:
        rules = links.parse_robots("User-agent: *\nDisallow: /private/\n")
        self.assertFalse(links.robots_allows(rules, "https://a.example/private/x"))
        self.assertTrue(links.robots_allows(rules, "https://a.example/public/x"))
        self.assertTrue(links.robots_allows(None, "https://a.example/private/x"))  # robots.txt が無ければ制限なし


if __name__ == "__main__":
    unittest.main()
