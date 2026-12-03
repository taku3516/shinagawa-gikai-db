#!/usr/bin/env python3
"""全件データと質問の確認資料が揃った年度だけ <年ID>-complete.js を生成する。

prepare_history.py が生成した qa_queue.json の各項目に、topics と同じ順で
qaSummaries（title / question / answer）を入力してから実行する。未入力、件数違い、
公式データとの不一致、会議メタデータ不足が1件でもあれば出力しない。
基礎データに正式会議録の発言位置がある質問は、原文への案内で掲載できる。

実行例:
  python3 scripts/build_history_supplements.py --years r07
  python3 scripts/build_history_supplements.py --years h20 --write

年は h13〜h30 / r01〜r08 で指定する（数値だけの旧指定も可。0＝平成30年）。
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HISTORY_DIR = ROOT / "scripts/out/history"


def year_token(value: str | int) -> str:
    """年の指定を h13〜h30 / r01〜r08 の年IDに正規化する（数値だけの旧指定も可）。"""
    text = str(value).strip().lower()
    match = re.fullmatch(r"([hr])(\d{1,2})", text)
    if match:
        return f"{match.group(1)}{int(match.group(2)):02d}"
    if re.fullmatch(r"\d{1,2}", text):
        number = int(text)
        return "h30" if number == 0 else f"r{number:02d}"
    raise argparse.ArgumentTypeError(f"年の指定が不正です: {value}（例: h20, r05, 7）")


def year_label(identifier: str) -> str:
    number = int(identifier[1:])
    if identifier.startswith("h"):
        return f"平成{number}年"
    return "令和元年" if number == 1 else f"令和{number}年"


def normalized(value: str) -> str:
    return re.sub(r"[\s　◯○・]", "", value or "").lower()


def load_current(identifier: str) -> dict:
    path = ROOT / f"data/{identifier}.js"
    source = path.read_text(encoding="utf-8")
    marker = f'years["{identifier}"] = '
    start = source.index(marker) + len(marker)
    return json.loads(source[start:source.rfind("};") + 1])


def js_json(value) -> str:
    return json.dumps(value, ensure_ascii=False, indent=2)


def validate_year(identifier: str, official: dict, queue: list[dict], current: dict) -> list[str]:
    errors: list[str] = []
    current_meeting_ids = {item.get("id") for item in current.get("meetings", [])}
    official_meeting_ids = {
        meeting_id for meeting_id, item in official["meetings"].items()
        if item["bills"] or item["petitions"] or item["questions"]
    }
    for meeting_id in sorted(official_meeting_ids - current_meeting_ids):
        errors.append(f"{meeting_id}: 現行データに会議メタデータがありません")

    current_questions = current.get("questions", [])
    if len(queue) != len(current_questions):
        errors.append(f"質問者数が不一致: queue={len(queue)} current={len(current_questions)}")

    for index, (item, current_question) in enumerate(zip(queue, current_questions)):
        prefix = f"質問者{index + 1} {item.get('member', '')}"
        if item.get("yearId") != identifier:
            errors.append(f"{prefix}: yearId が不一致")
        if item.get("meetingId") != current_question.get("meetingId"):
            errors.append(f"{prefix}: meetingId が不一致")
        if item.get("memberId") != current_question.get("memberId"):
            errors.append(f"{prefix}: memberId が不一致")
        topics = item.get("topics", [])
        current_topics = current_question.get("topics", [])
        if [normalized(x) for x in topics] != [normalized(x) for x in current_topics]:
            errors.append(f"{prefix}: 質問項目が現行データと不一致")
        if not item.get("minutesUrl"):
            errors.append(f"{prefix}: 公式会議録URLがありません")
        summaries = item.get("qaSummaries", [])
        if not summaries and item.get("summaryStatus") == "transcript":
            start = current_question.get("fullText") or {}
            if not start.get("sessionId") or not start.get("voiceIndex"):
                errors.append(f"{prefix}: 正式会議録の発言位置がありません")
            continue
        if len(summaries) != len(topics):
            errors.append(f"{prefix}: 要約 {len(summaries)}/{len(topics)}件")
            continue
        for topic_index, (topic, summary) in enumerate(zip(topics, summaries), start=1):
            if normalized(summary.get("title", "")) != normalized(topic):
                errors.append(f"{prefix} 項目{topic_index}: title が質問項目と不一致")
            if not summary.get("question", "").strip():
                errors.append(f"{prefix} 項目{topic_index}: question が空です")
            if not summary.get("answer", "").strip():
                errors.append(f"{prefix} 項目{topic_index}: answer が空です")
    return errors


def build_js(identifier: str, official: dict, queue: list[dict]) -> str:
    label = year_label(identifier)
    question_patches = [{
        "meetingId": item["meetingId"],
        "memberId": item["memberId"],
        "topics": item["topics"],
        "qaSummaries": item["qaSummaries"],
        "officialQuestionUrl": item["officialQuestionUrl"],
        "minutesUrl": item["minutesUrl"],
    } for item in queue]

    return f'''/* {label}の全件表示用補足データ。prepare_history.py の監査を通過して生成。 */
(() => {{
  "use strict";
  const year = window.SHINAGAWA_DB && window.SHINAGAWA_DB.years && window.SHINAGAWA_DB.years.{identifier};
  if (!year) throw new Error("{label}データの読み込み後に {identifier}-complete.js を読み込んでください");

  year.bills = {js_json(official["bills"])};
  year.petitions = {js_json(official["petitions"])};

  // 公式一覧から取り込めない案件は、年データにある正式会議録からの記録を使う。
  year.bills.push(...(year.billsFromMinutes || []));

  const patches = {js_json(question_patches)};
  const patchMap = new Map(patches.map((item) => [`${{item.meetingId}}:${{item.memberId}}`, item]));
  year.questions = (year.questions || []).map((question) => {{
    const patch = patchMap.get(`${{question.meetingId}}:${{question.memberId}}`);
    if (!patch) return question;
    const links = (question.links || []).filter((link) => link.type !== "minutes");
    if (!links.some((link) => link.url === patch.officialQuestionUrl)) {{
      links.unshift({{ type: "official", label: "公式の発言事項を見る", url: patch.officialQuestionUrl }});
    }}
    links.push({{ type: "minutes", label: "公式会議録を読む", url: patch.minutesUrl }});
    return {{ ...question, topics: patch.topics, qaSummaries: patch.qaSummaries, links }};
  }});

  for (const meeting of year.meetings || []) {{
    const billCount = year.bills.filter((item) => item.meetingId === meeting.id).length;
    const petitionCount = year.petitions.filter((item) => item.meetingId === meeting.id).length;
    const meetingQuestions = year.questions.filter((item) => item.meetingId === meeting.id);
    const topicCount = meetingQuestions.reduce((sum, item) => sum + (item.topics || []).length, 0);
    if (billCount) meeting.billsSection = {{ title: "提出議案（全件）", lead: `公式資料で確認した${{billCount}}件を省略せず掲載しています。` }};
    if (petitionCount) meeting.petitionsSection = {{ title: "請願・陳情（全件）", lead: `公式ページ掲載の${{petitionCount}}件を省略せず掲載しています。` }};
    if (topicCount && meetingQuestions.every((item) => item.qaSummaries?.length === item.topics?.length)) meeting.questionsSection = {{
      ...(meeting.questionsSection || {{}}),
      title: "代表質問・一般質問（全項目・答弁要約）",
      lead: `公式掲載の${{meetingQuestions.length}}名・${{topicCount}}項目を省略せず掲載し、正式会議録から質問と答弁の要点をまとめています。`
    }};
  }}
  year.updatedAt = "{date.today().isoformat()}";
}})();
'''


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--years", nargs="+", type=year_token,
        default=[f"r{number:02d}" for number in range(7, 0, -1)],
        help="対象の年（例: h20 r05）。数値だけの旧指定も使える（0＝平成30年）",
    )
    parser.add_argument("--write", action="store_true", help="検証成功時に data/<年ID>-complete.js を出力")
    args = parser.parse_args()

    queue_path = HISTORY_DIR / "qa_queue.json"
    if not queue_path.exists():
        raise SystemExit("先に python3 scripts/prepare_history.py --with-contexts を実行してください")
    all_queue = json.loads(queue_path.read_text(encoding="utf-8"))
    failed = False
    prepared: list[tuple[str, dict, list[dict]]] = []

    for identifier in args.years:
        official_path = HISTORY_DIR / f"{identifier}_official.json"
        if not official_path.exists():
            print(f"{identifier}: 公式データがありません")
            failed = True
            continue
        official = json.loads(official_path.read_text(encoding="utf-8"))
        queue = [item for item in all_queue if item.get("yearId") == identifier]
        errors = validate_year(identifier, official, queue, load_current(identifier))
        if errors:
            failed = True
            print(f"{identifier}: 未完了（{len(errors)}件）")
            for error in errors[:12]:
                print(f"  - {error}")
            if len(errors) > 12:
                print(f"  - ほか {len(errors) - 12}件")
        else:
            print(f"{identifier}: 検証完了（質問者{len(queue)}名）")
            prepared.append((identifier, official, queue))

    if failed:
        print("未完了項目があるため、補足データは出力していません。")
        raise SystemExit(1)
    if args.write:
        for identifier, official, queue in prepared:
            path = ROOT / f"data/{identifier}-complete.js"
            path.write_text(build_js(identifier, official, queue), encoding="utf-8")
            print(f"出力: {path.relative_to(ROOT)}")
    else:
        print("検証のみ完了。出力する場合は --write を付けてください。")


if __name__ == "__main__":
    main()
