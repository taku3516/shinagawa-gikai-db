#!/usr/bin/env python3

import json
import sys
from pathlib import Path

# scripts/ を import 先に加える。これが無いと単独では実行できず、
# 他の検査と同時に走ったときだけ通るという紛らわしい状態になる。
sys.path.insert(0, str(Path(__file__).resolve().parent))

import tempfile
import unittest

from build_pages import GOOGLE_API_KEY, PRIVATE_DIRECTORIES, PRIVATE_FILES, ROOT, build


class BuildPagesTest(unittest.TestCase):
    def test_workers_preview_keeps_the_static_publication_scope(self) -> None:
        config_path = ROOT / "wrangler.json"
        config = json.loads(config_path.read_text(encoding="utf-8"))
        self.assertEqual(config["assets"]["directory"], ".")
        self.assertEqual(config["previews"], {})
        ignored = set((ROOT / ".assetsignore").read_text(encoding="utf-8").splitlines())
        self.assertTrue({f"/{name}/" for name in PRIVATE_DIRECTORIES} <= ignored)
        self.assertTrue({f"/{name}" for name in PRIVATE_FILES} <= ignored)
        self.assertIn("/.*", ignored)
        self.assertNotIn("/exports/", ignored)
        self.assertIn(config_path.name, PRIVATE_FILES)

    def test_excludes_private_directories_but_keeps_exports(self) -> None:
        api_key = "AIza" + "A" * 35
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "site"
            build(output, api_key)

            for name in PRIVATE_DIRECTORIES:
                self.assertFalse((output / name).exists(), f"{name} を公開しています")
            # chokai-map.html がKMLをダウンロードさせているので、
            # exports は公開し続けなければならない
            self.assertTrue(
                (output / "exports" / "shinagawa-chokai-map.kml").exists(),
                "chokai-map.html のKMLが公開されていません",
            )
            self.assertTrue((output / "kaigiroku.html").exists())
            self.assertTrue((output / "data" / "site.js").exists())

    def test_excludes_private_files(self) -> None:
        # AGENTS.md はエージェント向けの作業規約で、画面からは参照していない。
        # リポジトリ直下に置くとそのまま公開されてしまうので除く。
        api_key = "AIza" + "A" * 35
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "site"
            build(output, api_key)
            for name in PRIVATE_FILES:
                self.assertFalse((output / name).exists(), f"{name} を公開しています")
            # README.md は従来どおり公開する。
            self.assertTrue((output / "README.md").exists())

    def test_rejects_invalid_key(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "Google APIキー"):
                build(Path(directory) / "site", "not-an-api-key")

    def test_generated_config_uses_runtime_key_without_changing_source(self) -> None:
        api_key = "AIza" + "A" * 35
        source = Path(__file__).resolve().parents[1] / "data" / "firebase-config.js"
        before = source.read_text(encoding="utf-8")

        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "site"
            build(output, api_key)
            generated = (output / "data" / "firebase-config.js").read_text(
                encoding="utf-8"
            )

        self.assertRegex(api_key, GOOGLE_API_KEY)
        self.assertIn("enabled: true", generated)
        self.assertIn(api_key, generated)
        self.assertEqual(before, source.read_text(encoding="utf-8"))
        self.assertIn("enabled: false", before)
        self.assertNotRegex(before, GOOGLE_API_KEY)


if __name__ == "__main__":
    unittest.main()
