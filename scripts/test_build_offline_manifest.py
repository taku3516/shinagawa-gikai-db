#!/usr/bin/env python3
"""build_offline_manifest.py の検査。

オフライン用に端末へ保存するファイルの一覧（sw-manifest.json）と、
Service Worker（sw.js）への版の差し込みを確かめる。
"""

import json
import sys
import tempfile
import unittest
from pathlib import Path

# scripts/ を import 先に加える。これが無いと単独では実行できない。
sys.path.insert(0, str(Path(__file__).resolve().parent))

from build_offline_manifest import (  # noqa: E402
    PLACEHOLDER,
    build_manifest,
    run,
    stamp_service_worker,
)

SW_TEMPLATE = f'const BUILD_VERSION = "{PLACEHOLDER}";\n'


def make_site(root: Path, files: dict[str, str]) -> None:
    """一時ディレクトリに公開ファイルの代わりを作る。"""
    for name, text in files.items():
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")


BASE_FILES = {
    "index.html": "<html>top</html>",
    "offline.html": "<html>offline</html>",
    "site-base.css": "body{}",
    "site-nav.js": "// nav",
    "icon-192.png": "png",
    "manifest.webmanifest": "{}",
    "data/site.js": "window.SITE = 1;",
    "data/elections.js": "window.E = 1;",
    "data/minutes/r06/r06-20240220-honkaigi.js": "window.M = 1;",
    "exports/shinagawa-gikai.ics": "BEGIN:VCALENDAR",
    "README.md": "# readme",
    "LICENSE": "license",
    ".nojekyll": "",
    "sw.js": SW_TEMPLATE,
}


class BuildManifestTest(unittest.TestCase):
    def build(self, files: dict[str, str]) -> dict:
        with tempfile.TemporaryDirectory() as directory:
            site = Path(directory)
            make_site(site, files)
            return build_manifest(site)

    def test_画面とデータは保存対象に入る(self) -> None:
        manifest = self.build(BASE_FILES)
        saved = set(manifest["shell"]) | set(manifest["data"])
        for name in ("index.html", "offline.html", "site-base.css", "site-nav.js",
                     "icon-192.png", "manifest.webmanifest",
                     "data/site.js", "data/elections.js"):
            self.assertIn(name, saved, f"{name} が保存対象に入っていません")

    def test_会議録全文は保存対象に入れない(self) -> None:
        # 約500MBある。開いた会期だけを実行時に保存する（sw.js）。
        manifest = self.build(BASE_FILES)
        saved = set(manifest["shell"]) | set(manifest["data"])
        self.assertFalse([name for name in saved if name.startswith("data/minutes/")])

    def test_保存に向かないものは入れない(self) -> None:
        manifest = self.build(BASE_FILES)
        saved = set(manifest["shell"]) | set(manifest["data"])
        for name in ("sw.js", "sw-manifest.json", ".nojekyll", "README.md", "LICENSE",
                     "exports/shinagawa-gikai.ics"):
            self.assertNotIn(name, saved, f"{name} は保存対象にしません")

    def test_dataの下は画面と分けて持つ(self) -> None:
        # 画面（shell）はインストール時に、データは後から少しずつ保存する。
        manifest = self.build(BASE_FILES)
        self.assertIn("index.html", manifest["shell"])
        self.assertNotIn("data/site.js", manifest["shell"])
        self.assertIn("data/site.js", manifest["data"])

    def test_パスは区切りがスラッシュの相対パス(self) -> None:
        manifest = self.build(BASE_FILES)
        for name in list(manifest["shell"]) + list(manifest["data"]):
            self.assertFalse(name.startswith("/"))
            self.assertNotIn("\\", name)

    def test_同じ内容なら同じ版になる(self) -> None:
        self.assertEqual(self.build(BASE_FILES)["version"], self.build(BASE_FILES)["version"])

    def test_ファイルが変わると版も変わる(self) -> None:
        before = self.build(BASE_FILES)
        changed = dict(BASE_FILES, **{"data/elections.js": "window.E = 2;"})
        after = self.build(changed)
        self.assertNotEqual(before["version"], after["version"])
        # 変わったファイルだけ指紋が変わる（端末は差分だけ取り直す）
        self.assertNotEqual(before["data"]["data/elections.js"], after["data"]["data/elections.js"])
        self.assertEqual(before["data"]["data/site.js"], after["data"]["data/site.js"])

    def test_保存対象外のファイルが変わっても版は変わらない(self) -> None:
        # 会議録全文の更新のたびに全端末が取り直すのを避ける。
        before = self.build(BASE_FILES)
        changed = dict(BASE_FILES, **{"data/minutes/r06/r06-20240220-honkaigi.js": "window.M = 2;"})
        self.assertEqual(before["version"], self.build(changed)["version"])


class StampServiceWorkerTest(unittest.TestCase):
    def test_版を差し込む(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            site = Path(directory)
            make_site(site, {"sw.js": SW_TEMPLATE})
            stamp_service_worker(site, "abc123")
            stamped = (site / "sw.js").read_text(encoding="utf-8")
        self.assertIn('"abc123"', stamped)
        self.assertNotIn(PLACEHOLDER, stamped)

    def test_差し込み先が無ければ失敗する(self) -> None:
        # 黙って素通りすると、版が変わらず端末が更新されなくなる。
        with tempfile.TemporaryDirectory() as directory:
            site = Path(directory)
            make_site(site, {"sw.js": "const BUILD_VERSION = 'x';"})
            with self.assertRaisesRegex(ValueError, "差し込み"):
                stamp_service_worker(site, "abc123")

    def test_sw_jsが無ければ失敗する(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(FileNotFoundError, "sw.js"):
                stamp_service_worker(Path(directory), "abc123")


class RunTest(unittest.TestCase):
    def test_一覧を書き出し_swに同じ版を入れる(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            site = Path(directory)
            make_site(site, BASE_FILES)
            manifest = run(site)
            written = json.loads((site / "sw-manifest.json").read_text(encoding="utf-8"))
            stamped = (site / "sw.js").read_text(encoding="utf-8")
        self.assertEqual(written, manifest)
        self.assertIn(f'"{manifest["version"]}"', stamped)

    def test_実際のリポジトリの公開ファイルで動く(self) -> None:
        # 本物の公開ファイルの組み立て結果に対して、一覧が作れることを確かめる。
        from build_pages import build

        with tempfile.TemporaryDirectory() as directory:
            site = Path(directory) / "site"
            build(site, "AIza" + "A" * 35)
            manifest = run(site)
        self.assertIn("index.html", manifest["shell"])
        self.assertIn("offline.html", manifest["shell"])
        self.assertIn("offline.js", manifest["shell"])
        self.assertTrue(manifest["data"], "data が空です")
        self.assertFalse([n for n in manifest["data"] if n.startswith("data/minutes/")])


if __name__ == "__main__":
    unittest.main()
