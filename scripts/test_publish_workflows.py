#!/usr/bin/env python3
"""自動収集のあとに公開まで進むかを、ワークフローの定義から確かめる。

自動収集は GITHUB_TOKEN で main に push する。GitHubの仕様で、この push は
ほかのワークフローを起動しない。そのため公開側（pages.yml・firebase-hosting.yml）は
workflow_run で収集の完了を受け取る。

workflow_run は相手をワークフローの「名前」で指す。収集を足したり名前を変えたりすると、
エラーも出ずに公開から外れるので、定義どうしを突き合わせる。
（2026-12-19から27日まで、収集は成功しているのに公開版だけが古いままだった）

追加のライブラリを入れずに動かすため、YAMLは必要な範囲だけを文字列として読む。
"""

import re
import unittest
from pathlib import Path


WORKFLOWS = Path(__file__).resolve().parents[1] / ".github" / "workflows"
PAGES = WORKFLOWS / "pages.yml"
FIREBASE = WORKFLOWS / "firebase-hosting.yml"


def read(path: Path) -> str:
    """コメントだけの行を除いて読む。説明文の中の語に反応しないようにするため。"""
    lines = path.read_text(encoding="utf-8").splitlines()
    return "\n".join(line for line in lines if not line.lstrip().startswith("#"))


def block(text: str, key: str) -> str:
    """key: の下に字下げされた部分を返す。見つからなければ空文字。"""
    lines = text.splitlines()
    for index, line in enumerate(lines):
        matched = re.match(rf"^(\s*){re.escape(key)}:\s*$", line)
        if not matched:
            continue
        indent = len(matched.group(1))
        body: list[str] = []
        for following in lines[index + 1:]:
            if following.strip() and len(following) - len(following.lstrip()) <= indent:
                break
            body.append(following)
        return "\n".join(body)
    return ""


def items(text: str, key: str) -> set[str]:
    """key: の一覧を返す。「- 値」の並びと [値, 値] の両方を読む。"""
    inline = re.search(rf"^\s*{re.escape(key)}:\s*\[(.*)\]\s*$", text, re.MULTILINE)
    if inline:
        values = inline.group(1).split(",")
    else:
        values = re.findall(r"^\s*-\s+(.+)$", block(text, key), re.MULTILINE)
    return {value.strip().strip("\"'") for value in values}


def workflow_name(path: Path) -> str:
    matched = re.search(r"^name:\s*(.+?)\s*$", read(path), re.MULTILINE)
    if not matched:
        raise ValueError(f"{path.name} に name がありません")
    return matched.group(1)


def saving_workflows() -> dict[str, str]:
    """main へ書き込むワークフローの {名前: 本文}。書き込み権限の有無で見分ける。"""
    return {
        workflow_name(path): read(path)
        for path in sorted(WORKFLOWS.glob("*.yml"))
        if re.search(r"^\s*contents:\s*write\s*$", read(path), re.MULTILINE)
    }


def triggers(path: Path) -> str:
    """workflow_run の指定部分。"""
    return block(block(read(path), "on"), "workflow_run")


class PublishAfterCollectTest(unittest.TestCase):
    def test_finds_saving_workflows(self) -> None:
        # 見分け方が効かなくなると、下の検査が0件のまま通ってしまう
        names = saving_workflows()
        self.assertIn("品川区ニュースを収集", names)
        self.assertIn("請願・陳情を収集", names)
        self.assertNotIn(workflow_name(PAGES), names)

    def test_pages_follows_every_saving_workflow(self) -> None:
        missing = set(saving_workflows()) - items(triggers(PAGES), "workflows")
        self.assertEqual(missing, set(), "保存しても GitHub Pages に公開されない収集があります")

    def test_firebase_follows_workflows_that_save_its_files(self) -> None:
        served = items(block(block(read(FIREBASE), "on"), "push"), "paths")
        saving = {
            name for name, text in saving_workflows().items()
            if served & set(re.findall(r"\bdata/[\w-]+\.js\b", text))
        }
        self.assertIn("品川区ニュースを収集", saving)
        self.assertIn("品川区のイベントを収集", saving)
        missing = saving - items(triggers(FIREBASE), "workflows")
        self.assertEqual(missing, set(), "保存しても Firebase に公開されない収集があります")

    def test_followed_names_exist(self) -> None:
        names = set(saving_workflows())
        for path in (PAGES, FIREBASE):
            with self.subTest(path.name):
                followed = items(triggers(path), "workflows")
                self.assertTrue(followed, "workflow_run の指定がありません")
                self.assertEqual(followed - names, set(), "存在しない名前を指しています")

    def test_publishes_only_after_success_on_main(self) -> None:
        # 作業ブランチでの試し実行や、途中で失敗した収集では公開しない
        for path in (PAGES, FIREBASE):
            with self.subTest(path.name):
                self.assertEqual(items(triggers(path), "types"), {"completed"})
                self.assertEqual(items(triggers(path), "branches"), {"main"})
                first_job = block(read(path), "jobs").split("steps:")[0]
                self.assertRegex(
                    first_job,
                    r"if: github\.event_name != 'workflow_run' \|\| "
                    r"github\.event\.workflow_run\.conclusion == 'success'",
                )


if __name__ == "__main__":
    unittest.main()
