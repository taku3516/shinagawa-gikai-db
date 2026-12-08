"""run_tests.py（テストの一括実行）の検査。

見張るのは「何も実行していないのに成功になる」ことが起きないかどうか。
"""

from __future__ import annotations

import contextlib
import io
import sys
import tempfile
import textwrap
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import run_tests  # noqa: E402

PASSING_CASE = """
    import unittest

    class SampleTest(unittest.TestCase):
        def test_ok(self) -> None:
            self.assertTrue(True)
"""


class RunTestsTest(unittest.TestCase):
    def run_in(self, files: dict[str, str]) -> tuple[int, str]:
        """仮のリポジトリにファイルを置いて実行し、終了コードと表示を返す。"""
        with tempfile.TemporaryDirectory() as temporary:
            scripts = Path(temporary) / "scripts"
            scripts.mkdir()
            for name, body in files.items():
                (scripts / name).write_text(textwrap.dedent(body), encoding="utf-8")
            output = io.StringIO()
            with contextlib.redirect_stdout(output):
                code = run_tests.main(Path(temporary))
        return code, output.getvalue()

    def test_unittest_file_without_main_is_actually_run(self) -> None:
        code, output = self.run_in({"test_a.py": PASSING_CASE})
        self.assertEqual(code, 0, output)
        self.assertIn("1件", output)

    def test_failing_case_fails(self) -> None:
        body = PASSING_CASE.replace("self.assertTrue(True)", "self.fail('壊れた')")
        code, output = self.run_in({"test_a.py": body, "test_b.py": PASSING_CASE})
        self.assertEqual(code, 1)
        self.assertIn("壊れた", output)

    def test_zero_tests_is_a_failure(self) -> None:
        body = """
            import unittest

            class EmptyTest(unittest.TestCase):
                pass
        """
        code, output = self.run_in({"test_a.py": body})
        self.assertEqual(code, 1, output)

    def test_script_style_file_is_run_directly(self) -> None:
        body = """
            import sys

            if __name__ == "__main__":
                sys.exit({code})
        """
        self.assertEqual(self.run_in({"test_a.py": body.format(code=0)})[0], 0)
        self.assertEqual(self.run_in({"test_a.py": body.format(code=1)})[0], 1)

    def test_file_that_cannot_be_started_is_a_failure(self) -> None:
        code, output = self.run_in({"test_a.py": "def test_x() -> None:\n    pass\n"})
        self.assertEqual(code, 1, output)

    def test_imports_work_from_root_and_from_scripts(self) -> None:
        body = "from scripts import helper\nimport helper as direct\n" + textwrap.dedent(PASSING_CASE)
        code, output = self.run_in({"test_a.py": body, "helper.py": "VALUE = 1\n"})
        self.assertEqual(code, 0, output)

    def test_no_test_files_is_a_failure(self) -> None:
        self.assertEqual(self.run_in({})[0], 1)


if __name__ == "__main__":
    unittest.main()
