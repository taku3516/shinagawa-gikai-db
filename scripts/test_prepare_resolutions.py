"""意見書・決議の更新時に既存の参照を保持する検査。"""

from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts import prepare_resolutions as resolutions


class ResolutionUpdateTest(unittest.TestCase):
    def test_newer_row_preserves_existing_id(self) -> None:
        prefix = "window.SHINAGAWA_RESOLUTIONS = "
        old_url = "https://gikai.city.shinagawa.tokyo.jp/pass/20200.html"
        old_id = "resolution-2026-item-001"
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "source.html"
            output = Path(directory) / "resolutions.js"
            source.write_text(
                "<h3>令和８年第３回定例会</h3><h4>【意見書】</h4>"
                '<table><tr><td>令和8年10月23日</td><td><a href="/pass/20941.html">追加の意見書</a></td></tr></table>'
                "<h3>令和８年第１回定例会</h3><h4>【意見書】</h4>"
                '<table><tr><td>令和8年3月27日</td><td><a href="/pass/20200.html">既存の意見書</a></td></tr></table>',
                encoding="utf-8",
            )
            output.write_text(prefix + json.dumps({"items": [{"url": old_url, "id": old_id}]}) + ";\n", encoding="utf-8")
            with patch("sys.argv", ["prepare_resolutions", "--source", source.as_uri(), "--output", str(output)]):
                resolutions.main()
                first = json.loads(output.read_text(encoding="utf-8").split(prefix, 1)[1].strip().removesuffix(";"))
                resolutions.main()
                second = json.loads(output.read_text(encoding="utf-8").split(prefix, 1)[1].strip().removesuffix(";"))
            self.assertEqual(first, second)
            self.assertEqual(first["count"], 2)
            self.assertEqual(first["items"][1]["id"], old_id)
            self.assertNotEqual(first["items"][0]["id"], old_id)
