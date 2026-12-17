"""出典の見せ方を確かめる。

トップには大元の出典だけを置き、全件は専用ページ（rekishi-shutten.html）に載せる。
"""

from __future__ import annotations

import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE = "rekishi-shutten.html"
DATA_FILES = ("rekishi-events", "rekishi-people", "rekishi-places", "rekishi-names", "rekishi-areas")


def meta() -> dict:
    """data/rekishi.js はコメントを含むので node で読む。"""
    code = "global.window={};require('./data/rekishi.js');process.stdout.write(JSON.stringify(window.SHINAGAWA_DB.rekishi))"
    done = subprocess.run(["node", "-e", code], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


def read(name: str) -> str:
    return (ROOT / name).read_text(encoding="utf-8")


class SourcesPageTests(unittest.TestCase):
    def test_core_sources_are_few_and_linked(self) -> None:
        core = meta()["coreSources"]
        self.assertEqual(
            [s["label"] for s in core],
            ["品川区史", "品川区「指定文化財」", "品川区立品川歴史館",
             "しながわデジタルアーカイブ", "国立国会図書館「Web NDL Authorities」"],
        )
        for source in core:
            with self.subTest(source=source["label"]):
                self.assertTrue(source["url"].startswith("https://"))
                self.assertTrue(source["publisher"])

    def test_top_page_shows_core_sources_and_links_to_all(self) -> None:
        html = read("rekishi.html")
        self.assertIn("META.coreSources", html)
        self.assertNotIn("(META.sources || []).map", html)
        self.assertIn(f'href="{PAGE}"', html)

    def test_sources_page_counts_every_data_file(self) -> None:
        # 読み込み漏れがあると「使っている項目」の件数が少なく出る
        html = read(PAGE)
        self.assertIn('src="data/rekishi.js"', html)
        for name in DATA_FILES:
            with self.subTest(data=name):
                self.assertIn(f'src="data/{name}.js"', html)

    def test_small_publishers_are_grouped_as_others(self) -> None:
        # 出典が少なく、あまり使われていない発行元だけを「その他」にまとめる
        match = re.search(r"\n    function smallPublishers\(.*?\n    }\n", read(PAGE), re.S)
        self.assertTrue(match)
        code = match.group(0) + """
        const sources = [
          {id:'a1',publisher:'多い'},{id:'a2',publisher:'多い'},{id:'a3',publisher:'多い'},
          {id:'b1',publisher:'よく使う'},
          {id:'c1',publisher:'少ない'},{id:'c2',publisher:'少ない'}];
        const uses = new Map([['b1',20],['c1',10],['c2',9]]);
        process.stdout.write(JSON.stringify([...smallPublishers(sources, uses)]));
        """
        done = subprocess.run(["node", "-e", code], capture_output=True, text=True, check=True)
        self.assertEqual(json.loads(done.stdout), ["少ない"])

    def test_sources_page_is_in_both_navigations(self) -> None:
        for name in ("site-nav.js", "data/site.js"):
            with self.subTest(file=name):
                self.assertIn(PAGE, read(name))


if __name__ == "__main__":
    unittest.main()
