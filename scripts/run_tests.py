#!/usr/bin/env python3
"""scripts/test_*.py を全部実行する。

ファイル名はここに列挙しない。置いたテストはそのまま対象になる。

テストの書き方は2種類あり、起動方法を取り違えると何も実行せずに成功してしまう。
  - unittest.TestCase を持つもの  … python -m unittest で起動する
  - 自前の main() を持つもの      … ファイルを直接実行する
どちらでもないファイルと、実行件数が0件のものは失敗にする。

使い方: python3 scripts/run_tests.py
"""

from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path
from typing import NamedTuple

ROOT = Path(__file__).resolve().parents[1]
TIMEOUT_SECONDS = 600


class Result(NamedTuple):
    name: str
    ok: bool
    summary: str
    output: str


def run_one(root: Path, path: Path) -> Result:
    """テストファイルを1本実行する。"""
    source = path.read_text(encoding="utf-8")
    uses_unittest = re.search(r"\bTestCase\b\s*\)", source) is not None
    if uses_unittest:
        command = [sys.executable, "-m", "unittest", f"scripts.{path.stem}"]
    elif "__main__" in source:
        command = [sys.executable, str(path)]
    else:
        return Result(path.name, False, "起動方法が分かりません（TestCase も __main__ も無い）", "")

    # テストによって「from scripts import x」と「import x」の両方がある
    environment = dict(os.environ)
    environment["PYTHONPATH"] = os.pathsep.join([str(root), str(root / "scripts")])
    try:
        completed = subprocess.run(
            command,
            cwd=root,
            env=environment,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            encoding="utf-8",
            errors="replace",
            timeout=TIMEOUT_SECONDS,
        )
    except subprocess.TimeoutExpired:
        return Result(path.name, False, f"{TIMEOUT_SECONDS}秒で終わりません", "")

    output = completed.stdout
    ok = completed.returncode == 0
    if not uses_unittest:
        return Result(path.name, ok, "直接実行", output)

    counts = re.findall(r"^Ran (\d+) tests? in", output, re.MULTILINE)
    ran = int(counts[-1]) if counts else 0
    skipped = re.findall(r"skipped=(\d+)", output)
    summary = f"{ran}件" + (f"（うち飛ばし{skipped[-1]}件）" if skipped else "")
    return Result(path.name, ok and ran > 0, summary, output)


def main(root: Path = ROOT) -> int:
    paths = sorted((root / "scripts").glob("test_*.py"))
    if not paths:
        print("テストが1本も見つかりません")
        return 1

    failures: list[Result] = []
    for path in paths:
        result = run_one(root, path)
        print(f"{'OK ' if result.ok else 'NG '} {result.name}  {result.summary}", flush=True)
        if not result.ok:
            failures.append(result)

    for result in failures:
        print(f"\n===== {result.name} の出力 =====\n{result.output.rstrip()}")
    print(f"\n{len(paths)}本中 {len(paths) - len(failures)}本が成功、{len(failures)}本が失敗")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
