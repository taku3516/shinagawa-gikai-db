"""議案と委員会議題・請願の関連づけの検査。

関連は、画面に出せる確実な根拠があるものだけを結ぶ。
- 委員会の議題名に、その議案の番号が書かれている（議題名＝公式会議録の見出し）
- 同じ議題（同じ会議・同じ議題ID）で請願・陳情も審査された
同じ委員会・同じ日に審査されただけの組み合わせは、結ばない。
"""

from __future__ import annotations

import json
import re
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from scripts import prepare_bill_relations as relations


class BillNumbersInTopicTest(unittest.TestCase):
    def test_単独の議案番号を読む(self) -> None:
        self.assertEqual(relations.bill_numbers("第８０号議案 児童相談所を設置する特別区における措置費共同経理課の共同設置"),
                         {("区長提出", 80)})

    def test_複数の議案番号を読む(self) -> None:
        title = "第１００号議案、⑸第１０２号議案および⑹第１０３号議案、指定管理者の指定について の３議案"
        self.assertEqual(relations.bill_numbers(title),
                         {("区長提出", 100), ("区長提出", 102), ("区長提出", 103)})

    def test_併記された議案番号をすべて読む(self) -> None:
        # 「第１９号・第２１号議案」のように、末尾にだけ「議案」が付く併記形式がある
        self.assertEqual(relations.bill_numbers("第１９号・第２１号議案、指定管理者の指定について"),
                         {("区長提出", 19), ("区長提出", 21)})
        self.assertEqual(relations.bill_numbers("第２２号、第２３号議案"),
                         {("区長提出", 22), ("区長提出", 23)})
        self.assertEqual(relations.bill_numbers("議員提出第１号・第２号議案"),
                         {("議員提出", 1), ("議員提出", 2)})

    def test_請願の併記は議案にしない(self) -> None:
        self.assertEqual(relations.bill_numbers("令和８年請願第１号・第２号"), set())

    def test_審査順の説明で言及されただけの番号は拾わない(self) -> None:
        # 委員長の「審査順を変更します」という発言が、そのまま議題名になっている会議がある
        self.assertEqual(relations.bill_numbers("第１０号議案からの審査でありますが、会議の運営上、順番を入れかえ、第２２号議案"),
                         {("区長提出", 22)})
        self.assertEqual(relations.bill_numbers(
            "では、(1)の第５４号議案からの審査ではありますが、会議の運営上、順番を入れ替え、審査を行います。 まず、(6)第６６号議案 しながわ区民公園管理棟・売店改築工事請負契約"),
            {("区長提出", 66)})
        # 順番を入れ替えるとだけ言い、どの議案を審査したかが議題名に無ければ、結ばない
        self.assertEqual(relations.bill_numbers("予定表では、(1)の第４２号議案からの審査でありますが、運営上、順番を入れ替えさせていただきます"), set())
        self.assertEqual(relations.bill_numbers("議案審査の(7)の第７２号議案なのですが、先に(10)、第７５号議案を先にいたしますので、よろしくお願いいたします。"),
                         {("区長提出", 75)})

    def test_でありますがと断った議案は拾わない(self) -> None:
        self.assertEqual(relations.bill_numbers(
            "の順番では、(1)第３６号議案 職員の配偶者同行休業に関する条例でありますが、本日は、先に(3)第５０号議案 土地の取得"),
            {("区長提出", 50)})

    def test_順番を入れ替えて先に行う複数の議案を拾う(self) -> None:
        self.assertEqual(relations.bill_numbers(
            "６号議案からの審査ではありますが、会議の運営上、審査の順番を入れ替えまして、(3)第６５号議案および(4)第６６号議案を先に行います。 まず"),
            {("区長提出", 65), ("区長提出", 66)})

    def test_採決済みの議案への振り返りは拾わない(self) -> None:
        self.assertEqual(relations.bill_numbers(
            "ただいま、第９０号議案 品川区立保育所条例の一部を改正する条例が可決されましたので、次に、(4)第９１号議案 保育料の減免"),
            {("区長提出", 91)})

    def test_最後の接続語より後ろに番号があればそこだけを審査対象とする(self) -> None:
        self.assertEqual(relations.bill_numbers("第３号議案は先ほど終わりました。続きまして、第４号議案、条例の一部改正"),
                         {("区長提出", 4)})

    def test_接続語の後ろに番号が無ければ前の番号を捨てない(self) -> None:
        # 「それでは、第６１号議案…」のように接続語が番号より前にあるのが普通の形
        self.assertEqual(relations.bill_numbers("それでは、第６１号議案、品川区特別区税条例の一部を改正する条例"),
                         {("区長提出", 61)})
        self.assertEqual(relations.bill_numbers("第６２号議案、条例の一部改正。それでは、審査に入ります"),
                         {("区長提出", 62)})

    def test_議員提出は区長提出と区別する(self) -> None:
        self.assertEqual(relations.bill_numbers("議員提出第４号議案 意見書の提出について"), {("議員提出", 4)})
        self.assertEqual(relations.bill_numbers("第４号議案 条例の一部改正"), {("区長提出", 4)})

    def test_号が抜けた議題名も読む(self) -> None:
        # 令和8年9月の総務委員会の議題名「第９２議案、荏原文化センター外壁改修その他工事請負契約」
        self.assertEqual(relations.bill_numbers("第９２議案、荏原文化センター外壁改修その他工事請負契約"), {("区長提出", 92)})
        self.assertEqual(relations.bill_numbers("第９２号議案、荏原文化センター外壁改修その他工事請負契約"), {("区長提出", 92)})
        self.assertEqual(relations.bill_numbers("第３回定例会の日程"), set())

    def test_議案番号の無い議題は空(self) -> None:
        self.assertEqual(relations.bill_numbers("議員提出議案"), set())
        self.assertEqual(relations.bill_numbers("しながわシティランの開催に向けた進捗"), set())
        # 請願・陳情の番号を議案と取り違えない
        self.assertEqual(relations.bill_numbers("令和８年請願第１号、子どもが大切にされる品川区を求める請願"), set())

    def test_議案の番号を持つ議案だけを数える(self) -> None:
        self.assertEqual(relations.bill_key({"number": "第108号 議案"}), ("区長提出", 108))
        self.assertEqual(relations.bill_key({"number": "議員提出第4号議案"}), ("議員提出", 4))
        self.assertIsNone(relations.bill_key({"number": ""}))
        # 令和8年第1回臨時会の議案は、番号が「第56号」とだけ書かれている
        self.assertEqual(relations.bill_key({"number": "第56号", "proposer": "区長提出"}), ("区長提出", 56))
        self.assertIsNone(relations.bill_key({"number": "第3回"}))

    def test_提出者が議員提出なら番号に接頭辞が無くても議員提出とする(self) -> None:
        # 令和元年第1回臨時会の議員提出第3号議案は、番号が「第3号 議案」とだけ書かれている
        self.assertEqual(relations.bill_key({"number": "第3号 議案", "proposer": "議員提出"}), ("議員提出", 3))
        self.assertEqual(relations.bill_key({"number": "議員提出第3号議案", "proposer": "議員提出"}), ("議員提出", 3))
        self.assertEqual(relations.bill_key({"number": "第3号 議案", "proposer": "区長提出"}), ("区長提出", 3))
        # 提出者の欄が無ければ、番号の書き方だけで決める（従来どおり）
        self.assertEqual(relations.bill_key({"number": "第3号 議案"}), ("区長提出", 3))

    def test_同じ年の区長提出と議員提出の同番号は別の議案として結ぶ(self) -> None:
        bills = [
            {"meetingId": "r01-1t", "number": "第3号 議案", "title": "補正予算", "proposer": "区長提出"},
            {"meetingId": "r01-1r", "number": "第3号 議案", "title": "候補者の推薦について", "proposer": "議員提出"},
        ]
        sessions = [{"id": "r01-20190225-5", "committee": "総務委員会", "date": "2019年2月25日", "dateIso": "2019-02-25",
                     "topics": [{"id": "topic-01", "title": "第３号議案 補正予算"}]}]
        result = relations.build_relations("r01", bills, sessions, {})
        self.assertEqual(list(result), ["r01-1t:第3号議案"])


class BuildRelationsTest(unittest.TestCase):
    BILLS = [
        {"meetingId": "r08-1t", "number": "第10号 議案", "title": "公告式条例の一部改正"},
        {"meetingId": "r08-1t", "number": "第11号 議案", "title": "別の条例"},
        {"meetingId": "r08-1t", "number": "", "title": "番号の無い議案"},
    ]
    SESSIONS = [{
        "id": "r08-20260224-5", "meetingId": "r08-m02", "committee": "総務委員会",
        "date": "2026年2月24日", "dateIso": "2026-02-24",
        "topics": [
            {"id": "topic-01", "title": "第１０号議案 品川区公告式条例の一部を改正する条例"},
            {"id": "topic-02", "title": "令和８年請願第２号、インボイス制度見直しの意見書提出を要望する請願"},
        ],
    }]

    def test_議題名に番号のある議案だけが結ばれる(self) -> None:
        result = relations.build_relations("r08", self.BILLS, self.SESSIONS, {})
        self.assertEqual(list(result), ["r08-1t:第10号議案"])
        row = result["r08-1t:第10号議案"]["committees"][0]
        self.assertEqual((row["sessionId"], row["topicId"]), ("r08-20260224-5", "topic-01"))
        self.assertEqual(row["committee"], "総務委員会")
        self.assertEqual(row["basis"], relations.BASIS_TOPIC_NUMBER)

    def test_recordKeyのある議案は画面と同じIDで結ぶ(self) -> None:
        # 画面の billId() は既存URLを保つため recordKey を番号より優先する
        bills = [{"meetingId": "r08-1t", "number": "第10号 議案", "recordKey": "record-abc", "title": "例"}]
        self.assertEqual(list(relations.build_relations("r08", bills, self.SESSIONS, {})), ["r08-1t:record-abc"])

    def test_全文のある会議では最初の質疑の発言番号を持つ(self) -> None:
        # 全文掲載済みの会議は議題の見出しが画面に出ない。最初の質疑の発言へ飛べるようにする
        sessions = [{**self.SESSIONS[0], "hasFullText": True, "topics": [
            {"id": "topic-01", "title": "第１０号議案 条例", "exchanges": [{"voiceIndex": 141}, {"voiceIndex": 139}]},
        ]}]
        row = relations.build_relations("r08", self.BILLS, sessions, {})["r08-1t:第10号議案"]["committees"][0]
        self.assertEqual(row["voiceIndex"], 139)

    def test_全文の無い会議には発言番号を付けない(self) -> None:
        sessions = [{**self.SESSIONS[0], "hasFullText": False, "topics": [
            {"id": "topic-01", "title": "第１０号議案 条例", "exchanges": [{"voiceIndex": 5}]},
        ]}]
        row = relations.build_relations("r08", self.BILLS, sessions, {})["r08-1t:第10号議案"]["committees"][0]
        self.assertNotIn("voiceIndex", row)

    def test_同じ年に同じ番号の議案が2つあれば結ばない(self) -> None:
        # 臨時会と定例会で番号が重なる年がある。どちらの議案か決められないので、推測で結ばない
        bills = [
            {"meetingId": "r08-1r", "number": "第10号 議案", "title": "臨時会の議案"},
            {"meetingId": "r08-1t", "number": "第10号 議案", "title": "定例会の議案"},
        ]
        self.assertEqual(relations.build_relations("r08", bills, self.SESSIONS, {}), {})

    def test_同じ議案が重複して載っていても結ぶ(self) -> None:
        bills = [self.BILLS[0], dict(self.BILLS[0])]
        self.assertEqual(list(relations.build_relations("r08", bills, self.SESSIONS, {})), ["r08-1t:第10号議案"])

    def test_同じ日に審査された請願は結ばない(self) -> None:
        # topic-02 は別の議題。同じ会議にあるだけでは関連請願にしない
        result = relations.build_relations("r08", self.BILLS, self.SESSIONS, {
            ("r08-20260224-5", "topic-02"): [{"id": "p-r08-s2", "numberLabel": "令和8年請願第2号", "title": "インボイス"}],
        })
        self.assertEqual(result["r08-1t:第10号議案"].get("petitions", []), [])

    def test_同じ議題で審査された請願は結ぶ(self) -> None:
        result = relations.build_relations("r08", self.BILLS, self.SESSIONS, {
            ("r08-20260224-5", "topic-01"): [{"id": "p-r08-s9", "numberLabel": "令和8年請願第9号", "title": "例"}],
        })
        petition = result["r08-1t:第10号議案"]["petitions"][0]
        self.assertEqual(petition["id"], "p-r08-s9")
        self.assertEqual(petition["basis"], relations.BASIS_SAME_TOPIC)


class YearBoundaryTest(unittest.TestCase):
    """1月の委員会は、前年の第4回定例会などで付託された議案を審査する。議案番号は暦年ごとの連番なので、
    会議の開催年の議案に結ぶと、同じ番号の別の議案に結んでしまう。"""

    def test_1月の会議は前年の議案を探す(self) -> None:
        january = {"id": "r05-20230111-10", "dateIso": "2023-01-11", "topics": []}
        february = {"id": "r05-20230224-5", "dateIso": "2023-02-24", "topics": []}
        self.assertTrue(relations.is_year_end_review(january))
        self.assertFalse(relations.is_year_end_review(february))
        self.assertFalse(relations.is_year_end_review({"id": "x", "dateIso": ""}))

    def test_年またぎの審査は前年の同番号議案に結ぶ(self) -> None:
        previous = [{"meetingId": "r04-4t", "number": "議員提出第5号議案", "title": "個人情報の保護に関する条例"}]
        current = [{"meetingId": "r05-4t", "number": "議員提出第5号議案", "title": "ガザ地区の即時停戦を求める決議"}]
        sessions = [{"id": "r05-20230111-10", "dateIso": "2023-01-11", "committee": "総務委員会", "date": "2023年1月11日",
                     "topics": [{"id": "topic-02", "title": "議員提出第５号議案、品川区議会個人情報の保護に関する条例"}]}]
        result = relations.build_year_relations(current, previous, sessions, {})
        self.assertEqual(list(result), ["r04-4t:議員提出第5号議案"])

    def test_1月以外の会議は当年の議案に結ぶ(self) -> None:
        previous = [{"meetingId": "r04-4t", "number": "第5号 議案", "title": "前年"}]
        current = [{"meetingId": "r05-1t", "number": "第5号 議案", "title": "当年"}]
        sessions = [{"id": "r05-20230224-5", "dateIso": "2023-02-24", "committee": "総務委員会", "date": "2023年2月24日",
                     "topics": [{"id": "topic-01", "title": "第５号議案、条例の一部改正"}]}]
        self.assertEqual(list(relations.build_year_relations(current, previous, sessions, {})), ["r05-1t:第5号議案"])

    def test_前年が無ければ1月の議題は結ばない(self) -> None:
        current = [{"meetingId": "h13-1t", "number": "第5号 議案", "title": "当年"}]
        sessions = [{"id": "h13-20010111-1", "dateIso": "2001-01-11", "committee": "総務委員会", "date": "2001年1月11日",
                     "topics": [{"id": "topic-01", "title": "第５号議案、条例の一部改正"}]}]
        self.assertEqual(relations.build_year_relations(current, [], sessions, {}), {})

    def test_1月の臨時会の期間の委員会は当年の議案に結ぶ(self) -> None:
        """2009年1月19日の臨時会は当年の第1号議案を審査した。前年の第1号議案に結ぶと取り違える。"""
        previous = [{"meetingId": "h20-1t", "number": "第1号議案", "title": "前年"}]
        current = [{"meetingId": "h21-1r", "number": "第1号議案", "title": "当年",
                    "introducedOn": "2009-01-19", "voteDate": "2009-01-19"}]
        topics = [{"id": "topic-01", "title": "第１号議案、一般会計補正予算"}]
        extraordinary = {"id": "h21-20090119-7", "dateIso": "2009-01-19", "committee": "厚生委員会",
                         "date": "2009年1月19日", "topics": topics}
        other_day = {"id": "h21-20090114-1", "dateIso": "2009-01-14", "committee": "厚生委員会",
                     "date": "2009年1月14日", "topics": topics}
        result = relations.build_year_relations(current, previous, [extraordinary, other_day], {})
        self.assertEqual({key: [row["sessionId"] for row in entry["committees"]] for key, entry in result.items()},
                         {"h21-1r:第1号議案": ["h21-20090119-7"], "h20-1t:第1号議案": ["h21-20090114-1"]})


class GeneratedDataTest(unittest.TestCase):
    """生成済みの data/bill-relations.js が、元データと食い違っていない。"""

    @classmethod
    def setUpClass(cls) -> None:
        cls.data = relations.read_generated()

    def test_令和8年の公告式条例議案は総務委員会の議題につながる(self) -> None:
        rows = self.data["bills"]["r08-1t:第10号議案"]["committees"]
        self.assertTrue(any(row["sessionId"] == "r08-20260224-5" for row in rows))

    def test_年またぎの審査は会議の開催年の同番号議案に結ばれない(self) -> None:
        # 令和5年1月11日の議題2は、令和4年第4回定例会の議員提出第5号議案（個人情報保護条例）の審査
        rows = self.data["bills"]["r04-4t:議員提出第5号議案"]["committees"]
        self.assertIn(("r05-20230111-10", "topic-02"), [(row["sessionId"], row["topicId"]) for row in rows])
        gaza = self.data["bills"].get("r05-4t:議員提出第5号議案", {"committees": []})["committees"]
        self.assertNotIn("r05-20230111-10", [row["sessionId"] for row in gaza])

    def test_審査順の説明に出てきただけの議案は結ばれない(self) -> None:
        # 令和2年2月25日の議題1は「第10号議案からの審査でありますが…第22号議案」。実際の第10号の審査は議題2
        rows = self.data["bills"]["r02-1t:第10号議案"]["committees"]
        self.assertNotIn(("r02-20200225-5", "topic-01"), [(row["sessionId"], row["topicId"]) for row in rows])
        self.assertIn(("r02-20200225-5", "topic-02"), [(row["sessionId"], row["topicId"]) for row in rows])

    def test_すべての関連の議題が実在し議題名に議案番号がある(self) -> None:
        sessions = {}
        bills = {}
        recovered = {}
        for year_id in {key.split("-")[0] for key in self.data["bills"]}:
            for session in relations.load_committee_sessions(year_id):
                sessions[session["id"]] = session
            meta = next(item for item in relations.pp.load_site()["years"] if item["id"] == year_id)
            year_bills = relations.load_bills(meta)
            recovered.update(relations.recover_bill_keys(year_bills, relations.load_plenary_bill_titles(year_id)))
            for bill in year_bills:
                bills[relations.bill_id(bill)] = bill
        for bill_id, entry in self.data["bills"].items():
            for row in entry["committees"]:
                if row["basis"] == relations.BASIS_SETTLEMENT:
                    # 決算は議題ではなく、決算特別委員会の会議ごとつなぐ。会議が実在し、決算特別委員会であること
                    self.assertEqual(sessions[row["sessionId"]]["committee"], "決算特別委員会", bill_id)
                    continue
                session = sessions[row["sessionId"]]
                if row["basis"] == relations.BASIS_DRAFT_INTRO:
                    # 議題名には番号が載らない。対応表（DRAFT_INTRO_BILLS）のとおりの会議・議題であること
                    key = relations.bill_key(bills[bill_id]) or recovered.get(bill_id)
                    self.assertIn(key, relations.DRAFT_INTRO_BILLS[(row["sessionId"], row["topicId"])], bill_id)
                    continue
                basis = row["basis"].removesuffix(relations.TABLE_BASIS_SUFFIX)
                # 対応表で番号を決めた議案だけに、根拠の書き添えが付く
                self.assertEqual(basis != row["basis"], bill_id in relations.MINUTES_NUMBER_BILLS, bill_id)
                if basis in (relations.BASIS_MINUTES_INTRO, relations.BASIS_MINUTES_HEADING, relations.BASIS_MINUTES_UNEI,
                                      relations.BASIS_MINUTES_REFERRAL):
                    continue  # 議題名ではなく発言で結んだ行。test_導入や採決の発言で結んだ関連は発言が実在する などで確かめる
                topic = next(item for item in session["topics"] if item["id"] == row["topicId"])
                key = relations.bill_key(bills[bill_id]) or recovered.get(bill_id)
                self.assertIn(key, relations.bill_numbers(topic["title"]), bill_id)
                # 番号が収録されている議案は従来の根拠、復元した議案は復元の根拠
                by_number = relations.bill_key(bills[bill_id]) or bill_id in relations.MINUTES_NUMBER_BILLS
                expected = relations.BASIS_TOPIC_NUMBER if by_number else relations.BASIS_RECOVERED_NUMBER
                self.assertEqual(basis, expected, bill_id)
                self.assertEqual(row["topicTitle"], topic["title"])
                if "voiceIndex" in row:
                    self.assertTrue(session.get("hasFullText"), bill_id)
                    self.assertIn(row["voiceIndex"], [item.get("voiceIndex") for item in topic["exchanges"]], bill_id)

    def test_導入や採決の発言で結んだ関連は発言が実在する(self) -> None:
        """発言番号の発言が、委員長の発言で、議案番号と件名を含み、議会運営委員会・決算特別委員会でないこと。"""
        years = {item["id"]: item for item in relations.pp.load_site()["years"]}
        bills: dict[str, dict] = {}
        recovered: dict[str, tuple] = {}
        sessions: dict[str, dict] = {}
        for year_id in {key.split("-")[0] for key in self.data["bills"]}:
            year_bills = relations.load_bills(years[year_id])
            recovered.update(relations.recover_bill_keys(year_bills, relations.load_plenary_bill_titles(year_id)))
            bills.update({relations.bill_id(bill): bill for bill in year_bills})
            sessions.update({session["id"]: session for session in relations.load_committee_sessions(year_id)})
        checked = headings = 0
        for bill_id, entry in self.data["bills"].items():
            for row in entry["committees"]:
                if row["basis"] not in (relations.BASIS_MINUTES_INTRO, relations.BASIS_MINUTES_HEADING):
                    continue
                session = sessions[row["sessionId"]]
                self.assertTrue(session.get("hasFullText"), bill_id)
                self.assertNotIn(session["committee"], relations.INTRO_EXCLUDED_COMMITTEES, bill_id)
                self.assertEqual(row["topicId"], "")
                bill = bills[bill_id]
                key = relations.bill_key(bill) or recovered[bill_id]
                voices = [voice for voice in relations.load_chair_voices(session) if voice[0] == row["voiceIndex"]]
                self.assertEqual(len(voices), 1, bill_id)
                if row["basis"] == relations.BASIS_MINUTES_INTRO:
                    self.assertIn(row["voiceIndex"], [index for index, _ in relations.intro_mentions(voices).get(key, [])], bill_id)
                    self.assertIn(relations.intro_title_head(bill.get("title")), relations.js_normalize(voices[0][2]), bill_id)
                else:
                    # 見出しの行は、委員長の導入の発言には拾われなかった議案に限る。見出しの直後に件名がある
                    self.assertEqual(relations.heading_voice_index(voices, key, bill.get("title")), row["voiceIndex"], bill_id)
                    self.assertIsNone(relations.intro_voice_index(voices, key, bill.get("title")), bill_id)
                    headings += 1
                checked += 1
        self.assertGreater(checked, 1000)
        self.assertGreater(headings, 10)

    def test_議会運営委員会の協議で結んだ関連は議員提出議案で発言が実在する(self) -> None:
        years = {item["id"]: item for item in relations.pp.load_site()["years"]}
        sessions: dict[str, dict] = {}
        bills: dict[str, dict] = {}
        recovered: dict[str, tuple] = {}
        for year_id in years:
            year_bills = relations.load_bills(years[year_id])
            recovered.update(relations.recover_bill_keys(year_bills, relations.load_plenary_bill_titles(year_id)))
            bills.update({relations.bill_id(bill): bill for bill in year_bills})
            sessions.update({session["id"]: session for session in relations.load_committee_sessions(year_id)})
        checked = 0
        for bill_id, entry in self.data["bills"].items():
            for row in entry["committees"]:
                if row["basis"] != relations.BASIS_MINUTES_UNEI:
                    continue
                session = sessions[row["sessionId"]]
                self.assertEqual(session["committee"], relations.UNEI_COMMITTEE, bill_id)
                bill = bills[bill_id]
                self.assertEqual((relations.bill_key(bill) or recovered[bill_id])[0], "議員提出", bill_id)
                voices = [voice for voice in relations.load_chair_voices(session) if voice[0] == row["voiceIndex"]]
                self.assertEqual(len(voices), 1, bill_id)
                number = (relations.bill_key(bill) or recovered[bill_id])[1]
                # 件名か番号のどちらかで、その発言が確かめられる
                self.assertEqual(relations.unei_voice_index(voices, bill.get("title"), number), row["voiceIndex"], bill_id)
                checked += 1
        self.assertGreater(checked, 30)

    def test_議題名で結べていた関連は発言からの追加で消えも変わりもしない(self) -> None:
        before, _ = relations.build_all(use_minutes=False)
        for bill_id, entry in before.items():
            rows = self.data["bills"][bill_id]["committees"]
            for row in entry["committees"]:
                self.assertIn(row, rows, bill_id)
            self.assertEqual(entry.get("petitions"), self.data["bills"][bill_id].get("petitions"), bill_id)

    def test_番号のある年と番号を復元した年の両方で発言から結べている(self) -> None:
        by_year = {}
        for bill_id, entry in self.data["bills"].items():
            if any(row["basis"] == relations.BASIS_MINUTES_INTRO for row in entry["committees"]):
                by_year[bill_id.split("-")[0]] = by_year.get(bill_id.split("-")[0], 0) + 1
        for year_id in ("h19", "h25", "r04", "r08"):
            self.assertGreater(by_year.get(year_id, 0), 10, year_id)

    def test_令和8年の公告式条例議案は総務委員会に議題名と発言の両方で結ばれても会議が重ならない(self) -> None:
        rows = self.data["bills"]["r08-1t:第10号議案"]["committees"]
        ids = [row["sessionId"] for row in rows]
        self.assertEqual(len(ids), len(set(ids)))

    def test_復元した番号の関連は根拠が区別され対象は番号の無い年だけ(self) -> None:
        recovered_ids = [bill_id for bill_id, entry in self.data["bills"].items()
                         if any(row["basis"] == relations.BASIS_RECOVERED_NUMBER for row in entry["committees"])]
        self.assertGreater(len(recovered_ids), 250)
        # 復元の対象は番号の無い年（平成15〜25年）だけ
        for bill_id in recovered_ids:
            self.assertRegex(bill_id, r"^h(1[5-9]|2[0-5])-")

    def test_平成20年の議案が委員会の審査につながる(self) -> None:
        years = {item["id"]: item for item in relations.pp.load_site()["years"]}
        linked = [bill for bill in relations.load_bills(years["h20"]) if relations.bill_id(bill) in self.data["bills"]]
        self.assertGreater(len(linked), 10)

    def test_平成13年と14年の決算は決算特別委員会の全日程につながる(self) -> None:
        years = {item["id"]: item for item in relations.pp.load_site()["years"]}
        for year_id in ("h13", "h14"):
            settlements = [bill for bill in relations.load_bills(years[year_id]) if relations.bill_key(bill) is None
                           and relations.js_normalize(bill["title"]).endswith("歳入歳出決算")]
            self.assertEqual(len(settlements), 5, year_id)
            for bill in settlements:
                rows = self.data["bills"][relations.bill_id(bill)]["committees"]
                self.assertEqual(len(rows), 8, year_id)
                self.assertTrue(all(row["basis"] == relations.BASIS_SETTLEMENT for row in rows))
                self.assertTrue(all(row["committee"] == "決算特別委員会" for row in rows))

    def test_決算特別委員会につなぐのは番号の無い決算だけ(self) -> None:
        # 決算の認定は、番号の有無にかかわらず年を通して議案番号が付かない（平成13〜29年に各4〜5件）
        years = {item["id"]: item for item in relations.pp.load_site()["years"]}
        by_id = {relations.bill_id(bill): bill for meta in years.values() for bill in relations.load_bills(meta)}
        settlement_ids = [bill_id for bill_id, entry in self.data["bills"].items()
                          if any(row["basis"] == relations.BASIS_SETTLEMENT for row in entry["committees"])]
        self.assertGreater(len(settlement_ids), 10)
        for bill_id in settlement_ids:
            bill = by_id[bill_id]
            self.assertIsNone(relations.bill_key(bill), bill_id)
            self.assertTrue(relations.js_normalize(bill["title"]).endswith("歳入歳出決算"), bill_id)


class BillRecordShapeTest(unittest.TestCase):
    def test_every_record_on_screen_is_a_bill(self) -> None:
        """議案の配列は一覧・件数・検索が共通で使う。案内文などを混ぜると議案として数えられる。

        番号が分からない議案は空欄で持つので、値ではなく number の項目があるかを見る。
        """
        not_bills = [
            f"{year_id} {bill.get('meetingId')} {bill.get('title')}"
            for year_id, bills in relations.screen_bills().items()
            for bill in bills
            if "number" not in bill
        ]
        self.assertEqual(not_bills, [])


class JsBillIdTest(unittest.TestCase):
    """番号の無い議案のIDは、画面（civic-data.js の billId）と同じ record-<ハッシュ> にする。"""

    def test_番号の無い議案は件名などのハッシュでIDを作る(self) -> None:
        bill = {"meetingId": "h20-1t", "number": "", "title": "品川区職員定数条例の一部を改正する条例",
                "summary": None,
                "links": [{"url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/h20_01/h20_01t"}]}
        self.assertRegex(relations.bill_id(bill), r"^h20-1t:record-[0-9a-z]+$")

    def test_件名の違う議案は別のIDになる(self) -> None:
        one = {"meetingId": "h20-1t", "number": "", "title": "条例その1"}
        two = {"meetingId": "h20-1t", "number": "", "title": "条例その2"}
        self.assertNotEqual(relations.bill_id(one), relations.bill_id(two))

    def test_番号があれば番号をIDにする(self) -> None:
        self.assertEqual(relations.bill_id({"meetingId": "r08-1t", "number": "第10号 議案"}), "r08-1t:第10号議案")

    def test_全議案のIDが画面のbillIdと一致する(self) -> None:
        """Node で civic-data.js の billId を動かし、Python 側と全件突き合わせる。"""
        import json
        import shutil
        import subprocess
        if shutil.which("node") is None:
            self.skipTest("node が無い")
        years = relations.pp.load_site()["years"]
        bills = [bill for meta in years for bill in relations.load_bills(meta)]
        script = (
            "const fs=require('fs'),vm=require('vm');const c=vm.createContext({window:{},URLSearchParams,TextEncoder});"
            "vm.runInContext(fs.readFileSync('civic-data.js','utf8'),c);"
            "const bills=JSON.parse(fs.readFileSync(0,'utf8'));"
            "process.stdout.write(JSON.stringify(bills.map(b=>c.window.SHINAGAWA_CIVIC.billId(b))));")
        run = subprocess.run(["node", "-e", script], input=json.dumps(bills, ensure_ascii=False),
                             capture_output=True, text=True, cwd=relations.ROOT, check=True)
        expected = json.loads(run.stdout)
        self.assertEqual(len(expected), len(bills))
        mismatched = [(a, b) for a, b in zip(expected, (relations.bill_id(bill) for bill in bills)) if a != b]
        self.assertEqual(mismatched[:3], [])


class LoadBillsTest(unittest.TestCase):
    """生成スクリプトが読む議案は、画面（補助JSの適用後）が出す議案と同じにする。"""

    @staticmethod
    def _screen_bill_counts() -> dict:
        """Node で年データと補助JSを画面と同じ順に適用し、年ごとの議案数を数える。"""
        import json
        import shutil
        import subprocess
        if shutil.which("node") is None:
            raise unittest.SkipTest("node が無い")
        script = (
            "const fs=require('fs'),vm=require('vm');"
            "const c=vm.createContext({console,URLSearchParams,TextEncoder});c.window=c;"
            "vm.runInContext(fs.readFileSync('data/site.js','utf8'),c);"
            "const out={};for(const m of c.window.SHINAGAWA_DB.site.years){"
            "vm.runInContext(fs.readFileSync('data/'+m.file.split('/').pop(),'utf8'),c);"
            "if(m.supplement)vm.runInContext(fs.readFileSync('data/'+m.supplement.split('/').pop(),'utf8'),c);"
            "out[m.id]=c.window.SHINAGAWA_DB.years[m.id].bills.length;}"
            "process.stdout.write(JSON.stringify(out));")
        run = subprocess.run(["node", "-e", script], capture_output=True, text=True,
                             cwd=relations.ROOT, check=True)
        return json.loads(run.stdout)

    def test_年ごとの議案数が画面と一致する(self) -> None:
        screen = self._screen_bill_counts()
        mine = {meta["id"]: len(relations.load_bills(meta)) for meta in relations.pp.load_site()["years"]}
        self.assertEqual({k: (mine[k], v) for k, v in screen.items() if mine.get(k) != v}, {})

    def test_補助JSでpushやconcatされた議案も読む(self) -> None:
        """令和7年は決算を push、令和8年は第3回定例会を concat で足している。"""
        years = {meta["id"]: meta for meta in relations.pp.load_site()["years"]}
        r07 = relations.load_bills(years["r07"])
        r08 = relations.load_bills(years["r08"])
        self.assertTrue(any(b["meetingId"].startswith("r07") and "決算" in b["title"] for b in r07))
        self.assertTrue(any(b["meetingId"] == "r08-3t" for b in r08))


class IntroVoiceTest(unittest.TestCase):
    """委員長の導入・採決の発言から、審査された議案を読む。議題名に番号が残らない会議を拾う。"""

    def voice(self, text: str, speaker: str = "西本委員長", index: int = 10) -> tuple:
        return (index, speaker, text)

    def test_議題に供しますの発言で議案を見つける(self) -> None:
        voices = [self.voice("次に、(2)の第１６号議案、品川区立総合区民会館条例の一部を改正する条例を議題とします。")]
        self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 16), "品川区立総合区民会館条例の一部を改正する条例"), 10)

    def test_件名が全角かっこで始まっても見つける(self) -> None:
        voices = [self.voice("次に、(8)第９１号議案、（仮称）勝島人道橋上部工整備工事請負契約および(9)第９２号議案、（仮称）勝島人道橋下部工整備工事請負契約を一括して議題に供します。")]
        self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 91), "第91号 議案 （仮称）勝島人道橋上部工整備工事請負契約"), 10)

    def test_議題に供す以外の言い回しの導入も読む(self) -> None:
        title = "品川区立総合区民会館条例の一部を改正する条例"
        for sentence in ("議題といたします", "議題と致します", "理事者の説明をお願いいたします", "ご説明願います", "可決決定いたしました"):
            voices = [self.voice(f"第１６号議案、{title}について、{sentence}。")]
            self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 16), title), 10, sentence)

    def test_動詞が無ければ番号と件名が並んでいても導入とみなさない(self) -> None:
        voices = [self.voice("第１６号議案、品川区立総合区民会館条例の一部を改正する条例は、先ほど出された資料のとおりです。")]
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 16), "品川区立総合区民会館条例の一部を改正する条例"))

    def test_採決の発言だけでも見つける(self) -> None:
        voices = [self.voice("これより第２６号議案、品川区道路占用料等徴収条例の一部を改正する条例について採決いたします。", index=61)]
        self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 26), "品川区道路占用料等徴収条例の一部を改正する条例"), 61)

    def test_議案第N号の書き方も読む(self) -> None:
        voices = [self.voice("議案第１８号 品川区手数料条例の一部を改正する条例を議題に供します。")]
        self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 18), "品川区手数料条例の一部を改正する条例"), 10)

    def test_委員長以外の発言は根拠にしない(self) -> None:
        voices = [self.voice("第１６号議案、品川区立総合区民会館条例の一部を改正する条例を採決します。", speaker="安藤課長")]
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 16), "品川区立総合区民会館条例の一部を改正する条例"))

    def test_副委員長の発言も委員長として読む(self) -> None:
        voices = [self.voice("第１６号議案、品川区立総合区民会館条例の一部を改正する条例を議題に供します。", speaker="井上副委員長")]
        self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 16), "品川区立総合区民会館条例の一部を改正する条例"), 10)

    def test_件名が違えば結ばない(self) -> None:
        voices = [self.voice("第１６号議案、品川区立集会所条例の一部を改正する条例を議題に供します。")]
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 16), "品川区立総合区民会館条例の一部を改正する条例"))

    def test_番号が違えば結ばない(self) -> None:
        voices = [self.voice("第１１号議案、品川区職員定数条例の一部を改正する条例を議題に供します。")]
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 1), "品川区職員定数条例の一部を改正する条例"))

    def test_議員提出と区長提出を取り違えない(self) -> None:
        voices = [self.voice("議員提出第３号議案、品川区保育の実施等に関する条例の一部を改正する条例を議題に供します。")]
        title = "品川区保育の実施等に関する条例の一部を改正する条例"
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 3), title))
        self.assertEqual(relations.intro_voice_index(voices, ("議員提出", 3), title), 10)

    def test_句点をまたいだ動詞は根拠にしない(self) -> None:
        voices = [self.voice("第９号議案、品川区公告式条例の一部を改正する条例について説明します。次に、日程を議題に供します。")]
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 9), "品川区公告式条例の一部を改正する条例"))

    def test_件名が短すぎれば照合しない(self) -> None:
        voices = [self.voice("第９号議案、条例を議題に供します。")]
        self.assertIsNone(relations.intro_voice_index(voices, ("区長提出", 9), "条例"))

    def test_最初に見つかった発言を返す(self) -> None:
        text = "第１６号議案、品川区立総合区民会館条例の一部を改正する条例を{}。"
        voices = [self.voice(text.format("議題に供します"), index=5), self.voice(text.format("採決いたします"), index=40)]
        self.assertEqual(relations.intro_voice_index(voices, ("区長提出", 16), "品川区立総合区民会館条例の一部を改正する条例"), 5)


class HeadingMentionTest(unittest.TestCase):
    """会議録の議事の見出し（「(8) 第91号議案 件名」の罫線で区切られた行）から、審査された議案を読む。"""

    HEADING = "────────────\n(8) 第９１号議案 （仮称）勝島人道橋上部工整備工事請負契約\n(9) 第９２号議案 （仮称）勝島人道橋下部工整備工事請負契約の変更"

    def test_見出しの番号と件名から議案を見つける(self) -> None:
        voices = [(191, "石田（秀）委員長", self.HEADING)]
        self.assertEqual(relations.heading_voice_index(voices, ("区長提出", 91), "第91号 議案 （仮称）勝島人道橋上部工整備工事請負契約"), 191)
        self.assertEqual(relations.heading_voice_index(voices, ("区長提出", 92), "第92号 議案 （仮称）勝島人道橋下部工整備工事請負契約の変更"), 191)

    def test_話者が委員長でなくても見出しは読む(self) -> None:
        voices = [(5, "", self.HEADING)]
        self.assertEqual(relations.heading_voice_index(voices, ("区長提出", 91), "（仮称）勝島人道橋上部工整備工事請負契約"), 5)

    def test_見出しの件名が違えば結ばない(self) -> None:
        voices = [(191, "石田委員長", self.HEADING)]
        self.assertIsNone(relations.heading_voice_index(voices, ("区長提出", 91), "品川区立総合区民会館条例の一部を改正する条例"))

    def test_番号が違えば結ばない(self) -> None:
        voices = [(191, "石田委員長", self.HEADING)]
        self.assertIsNone(relations.heading_voice_index(voices, ("区長提出", 93), "（仮称）勝島人道橋上部工整備工事請負契約"))

    def test_議員提出と区長提出を取り違えない(self) -> None:
        voices = [(7, "", "(3)議員提出第２号議案 品川区議会の議員の報酬に関する条例の一部を改正する条例")]
        title = "品川区議会の議員の報酬に関する条例の一部を改正する条例"
        self.assertEqual(relations.heading_voice_index(voices, ("議員提出", 2), title), 7)
        self.assertIsNone(relations.heading_voice_index(voices, ("区長提出", 2), title))

    def test_見出しの括弧番号が無い本文中の言及は見出しとみなさない(self) -> None:
        voices = [(9, "委員", "第９１号議案（仮称）勝島人道橋上部工整備工事請負契約について伺います。")]
        self.assertIsNone(relations.heading_voice_index(voices, ("区長提出", 91), "（仮称）勝島人道橋上部工整備工事請負契約"))


class UneiRelationsTest(unittest.TestCase):
    """議員提出議案（決議・意見書・議会の条例）は、議会運営委員会が案文や扱いを協議する。委員長の発言に件名があり、決定の動詞が続く会議に結ぶ。"""

    TITLE = "ガザ地区の即時停戦を求める決議"
    BILL = {"meetingId": "r05-4t", "number": "議員提出 第5号 議案", "title": "ガザ地区の即時停戦を求める決議", "proposer": "議員提出"}
    TEXT = "次に、(1)決議（案）についてを議題に供します。ガザ地区の即時停戦を求める決議について、正副議長にもご調整いただきました。"

    def session(self, session_id: str = "r05-20231205-10", committee: str = "議会運営委員会", date_iso: str = "2023-12-05") -> dict:
        return {"id": session_id, "meetingId": "r05-m04", "committee": committee, "date": date_iso.replace("-", "/"),
                "dateIso": date_iso, "hasFullText": True, "topics": [{"id": "topic-01", "title": "その他"}]}

    def voices_of(self, text: str = TEXT, speaker: str = "高橋（伸）委員長"):
        return lambda session: [(42, speaker, text)]

    def run_for(self, bills=None, sessions=None, voices_of=None, known=None) -> dict:
        return relations.unei_relations(bills or [self.BILL], sessions or [self.session()], voices_of or self.voices_of(), known=known)

    def test_委員長の発言に件名と決定の動詞があれば結ぶ(self) -> None:
        row = self.run_for()[relations.bill_id(self.BILL)]["committees"][0]
        self.assertEqual((row["basis"], row["sessionId"], row["topicId"], row["voiceIndex"]),
                         (relations.BASIS_MINUTES_UNEI, "r05-20231205-10", "", 42))
        self.assertEqual(row["committee"], "議会運営委員会")

    def test_区長提出の議案は結ばない(self) -> None:
        bill = {**self.BILL, "number": "第5号 議案", "proposer": "区長提出"}
        self.assertEqual(self.run_for(bills=[bill]), {})

    def test_議会運営委員会以外は対象にしない(self) -> None:
        self.assertEqual(self.run_for(sessions=[self.session("r05-20231205-6", "総務委員会")]), {})

    def test_委員長の発言でなければ結ばない(self) -> None:
        self.assertEqual(self.run_for(voices_of=self.voices_of(speaker="事務局長")), {})

    def test_決定の動詞が無ければ結ばない(self) -> None:
        self.assertEqual(self.run_for(voices_of=self.voices_of("ガザ地区の即時停戦を求める決議について、先日ご意見をいただきました。")), {})

    NUMBER_TEXT = ("こちらの決議案につきましては、議員提出第5号議案として、明日の本会議の中で取り上げ、議決することとなりますが、"
                   "本件の提出者または賛成者になられる会派はございますでしょうか。")

    def test_件名が無くても議員提出の番号と取り上げ議決の言葉があれば結ぶ(self) -> None:
        row = self.run_for(voices_of=self.voices_of(self.NUMBER_TEXT))[relations.bill_id(self.BILL)]["committees"][0]
        self.assertEqual((row["basis"], row["voiceIndex"]), (relations.BASIS_MINUTES_UNEI, 42))

    def test_番号だけの発言でも別の番号や区長提出の番号には結ばない(self) -> None:
        self.assertEqual(self.run_for(voices_of=self.voices_of(self.NUMBER_TEXT.replace("第5号", "第6号"))), {})
        self.assertEqual(self.run_for(voices_of=self.voices_of(self.NUMBER_TEXT.replace("議員提出第5号議案", "第5号議案"))), {})

    def test_番号だけの発言でも取り上げや議決の言葉が無ければ結ばない(self) -> None:
        self.assertEqual(self.run_for(voices_of=self.voices_of("議員提出第5号議案について、資料が配られました。")), {})

    def test_同じ年に同じ番号の議員提出議案が複数あれば番号では結ばない(self) -> None:
        other = {**self.BILL, "meetingId": "r05-3t", "title": "別の決議に関する件の議員提出議案"}
        self.assertEqual(self.run_for(bills=[self.BILL, other], voices_of=self.voices_of(self.NUMBER_TEXT)), {})

    def test_同じ年に同じ件名の議員提出議案が別にあれば結ばない(self) -> None:
        other = {**self.BILL, "meetingId": "r05-3t", "number": "議員提出 第3号 議案"}
        self.assertEqual(self.run_for(bills=[self.BILL, other]), {})

    def test_似た件名の別の議題の発言には結ばない(self) -> None:
        bill = {**self.BILL, "title": "東京都後期高齢者医療広域連合議会議員の選挙における候補者の推薦について"}
        text = "次に、(2)東京都後期高齢者医療広域連合議会の報告についてを議題に供します。"
        self.assertEqual(self.run_for(bills=[bill], voices_of=self.voices_of(text)), {})

    def test_すでに結んだ会議は足さない(self) -> None:
        known = {relations.bill_id(self.BILL): {"r05-20231205-10"}}
        self.assertEqual(self.run_for(known=known), {})

    def test_全文の無い会議は結ばない(self) -> None:
        session = {**self.session(), "hasFullText": False}
        self.assertEqual(self.run_for(sessions=[session], voices_of=lambda _: []), {})


class IntroRelationsTest(unittest.TestCase):
    """導入・採決の発言で結んだ関連は、根拠を区別し、議題名で結べた会議とは重ねない。"""

    TITLE = "品川区立総合区民会館条例の一部を改正する条例"
    BILLS = [{"meetingId": "h25-1t", "number": "第16号 議案", "title": "品川区立総合区民会館条例の一部を改正する条例", "proposer": "区長提出"}]
    TEXT = "次に、(2)の第１６号議案、品川区立総合区民会館条例の一部を改正する条例を議題とします。"

    def session(self, session_id: str = "h25-20130225-6", committee: str = "区民委員会", date_iso: str = "2013-02-25") -> dict:
        return {"id": session_id, "meetingId": "h25-m01", "committee": committee, "date": date_iso.replace("-", "/"),
                "dateIso": date_iso, "hasFullText": True, "topics": [{"id": "topic-01", "title": "の第１５号議案、品川区立区民集会所条例"}]}

    def voices_of(self, text: str = TEXT, speaker: str = "西本委員長"):
        return lambda session: [(46, speaker, text)]

    def test_導入の発言で結び根拠と発言番号を持つ(self) -> None:
        result = relations.intro_relations(self.BILLS, [self.session()], self.voices_of())
        row = result[relations.bill_id(self.BILLS[0])]["committees"][0]
        self.assertEqual(row["basis"], relations.BASIS_MINUTES_INTRO)
        self.assertEqual((row["sessionId"], row["topicId"], row["voiceIndex"]), ("h25-20130225-6", "", 46))
        self.assertEqual(row["committee"], "区民委員会")

    def test_見出しだけに番号と件名がある会議は見出しの根拠で結ぶ(self) -> None:
        text = "────────\n(2) 第１６号議案 品川区立総合区民会館条例の一部を改正する条例"
        result = relations.intro_relations(self.BILLS, [self.session()], self.voices_of(text, speaker=""))
        row = result[relations.bill_id(self.BILLS[0])]["committees"][0]
        self.assertEqual((row["basis"], row["voiceIndex"]), (relations.BASIS_MINUTES_HEADING, 46))

    def test_導入の発言と見出しの両方があれば導入の根拠にする(self) -> None:
        text = "────\n(2) 第１６号議案 品川区立総合区民会館条例の一部を改正する条例\n次に、第１６号議案、品川区立総合区民会館条例の一部を改正する条例を議題とします。"
        result = relations.intro_relations(self.BILLS, [self.session()], self.voices_of(text))
        self.assertEqual(result[relations.bill_id(self.BILLS[0])]["committees"][0]["basis"], relations.BASIS_MINUTES_INTRO)

    def test_見出しでも議会運営委員会は対象にしない(self) -> None:
        text = "(2) 第１６号議案 品川区立総合区民会館条例の一部を改正する条例"
        self.assertEqual(relations.intro_relations(self.BILLS, [self.session("h25-20130225-10", "議会運営委員会")], self.voices_of(text, speaker="")), {})

    def test_議会運営委員会と決算特別委員会は対象にしない(self) -> None:
        sessions = [self.session("h25-20130225-10", "議会運営委員会"), self.session("h25-20131002-4", "決算特別委員会", "2013-10-02")]
        self.assertEqual(relations.intro_relations(self.BILLS, sessions, self.voices_of()), {})

    def test_予算特別委員会は対象にする(self) -> None:
        result = relations.intro_relations(self.BILLS, [self.session("h25-20130304-3", "予算特別委員会", "2013-03-04")], self.voices_of())
        self.assertEqual(len(result[relations.bill_id(self.BILLS[0])]["committees"]), 1)

    def test_すでに結んだ会議は足さない(self) -> None:
        known = {relations.bill_id(self.BILLS[0]): {"h25-20130225-6"}}
        self.assertEqual(relations.intro_relations(self.BILLS, [self.session()], self.voices_of(), known=known), {})

    def test_発言が委員長でなければ結ばない(self) -> None:
        self.assertEqual(relations.intro_relations(self.BILLS, [self.session()], self.voices_of(speaker="課長")), {})

    def test_番号が年内で重なれば結ばない(self) -> None:
        other = {"meetingId": "h25-2t", "number": "第16号 議案", "title": "別の条例の一部を改正する条例", "proposer": "区長提出"}
        self.assertEqual(relations.intro_relations([*self.BILLS, other], [self.session()], self.voices_of()), {})

    def test_復元した番号の議案も結ぶ(self) -> None:
        bill = {"meetingId": "h20-1t", "number": "", "title": self.TITLE, "proposer": "区長提出"}
        recovered = {relations.bill_id(bill): ("区長提出", 16)}
        result = relations.intro_relations([bill], [self.session()], self.voices_of(), recovered)
        self.assertEqual(len(result[relations.bill_id(bill)]["committees"]), 1)

    def test_番号が無く復元もされない議案は結ばない(self) -> None:
        bill = {"meetingId": "h20-1t", "number": "", "title": self.TITLE, "proposer": "区長提出"}
        self.assertEqual(relations.intro_relations([bill], [self.session()], self.voices_of()), {})

    def test_年の関連に議題名の結びつきと導入発言の結びつきが両方入る(self) -> None:
        sessions = [self.session("h25-20130225-6"), self.session("h25-20130226-6", "区民委員会", "2013-02-26")]
        sessions[0]["topics"] = [{"id": "topic-01", "title": "第１６号議案 品川区立総合区民会館条例の一部を改正する条例"}]
        result = relations.build_year_relations(self.BILLS, [], sessions, {}, voices_of=self.voices_of())
        rows = result[relations.bill_id(self.BILLS[0])]["committees"]
        self.assertEqual([(row["sessionId"], row["basis"]) for row in rows],
                         [("h25-20130225-6", relations.BASIS_TOPIC_NUMBER), ("h25-20130226-6", relations.BASIS_MINUTES_INTRO)])

    def test_1月の会議は前年の議案にだけ導入発言で結ぶ(self) -> None:
        january = self.session("h26-20140121-6", "区民委員会", "2014-01-21")
        result = relations.build_year_relations([], self.BILLS, [january], {}, voices_of=self.voices_of())
        self.assertEqual(len(result[relations.bill_id(self.BILLS[0])]["committees"]), 1)
        # 当年の議案には1月の会議を結ばない
        self.assertEqual(relations.build_year_relations(self.BILLS, [], [january], {}, voices_of=self.voices_of()), {})

    def test_発言の読み込みを渡さなければ従来どおり(self) -> None:
        self.assertEqual(relations.build_year_relations(self.BILLS, [], [self.session()], {}), {})


class RemainingBillRulesTest(unittest.TestCase):
    """審査されているのに結べなかった区長提出議案の、3つの書き方。議題名の「第」が欠けたもの・「議題にいたします」・件名の無い付託の発言。"""

    def test_第が欠けた議題名の議案番号を読む(self) -> None:
        self.assertEqual(relations.bill_numbers("の８４号議案、品川区立学校施設設置条例の一部を改正する条例"), {("区長提出", 84)})

    def test_第が欠けた読み方は議題名の頭だけ(self) -> None:
        self.assertEqual(relations.bill_numbers("本日の８４号議案について"), set())

    def test_議題にいたしますも導入の動詞(self) -> None:
        voices = [(101, "塚本委員長", "次に移ります。第56号議案、品川区立就学前乳幼児教育施設条例を議題にいたします。")]
        self.assertIn(("区長提出", 56), relations.intro_mentions(voices))

    REFERRAL = "して、本委員会に付託をされております品川駅東口のb-4地区の再開発計画についての第75号議案、これを審査を行いたいと。その後、4件の報告を受け。"

    def test_付託された議案の番号を挙げて審査を始める発言(self) -> None:
        self.assertEqual(relations.referral_mentions([(1, "沢田委員長", self.REFERRAL)]), {("区長提出", 75): [1]})

    def test_委員長以外や付託の言葉が無い発言は読まない(self) -> None:
        self.assertEqual(relations.referral_mentions([(1, "田平建築課長", self.REFERRAL)]), {})
        self.assertEqual(relations.referral_mentions([(1, "沢田委員長", "第75号議案の審査を行います。")]), {})

    def test_件名が無くても付託の発言で結ぶ(self) -> None:
        bill = {"meetingId": "h13-3t", "number": "第75号 議案", "title": "品川区再開発地区計画の区域内における建築物の制限に関する条例の一部を改正する条例", "proposer": "区長提出"}
        session = {"id": "h13-20010927-16", "meetingId": "h13-m03", "committee": "街づくり特別委員会", "date": "2001年9月27日",
                   "dateIso": "2001-09-27", "hasFullText": True, "topics": []}
        found = relations.intro_relations([bill], [session], lambda _session: [(1, "沢田委員長", self.REFERRAL)])
        row = found[relations.bill_id(bill)]["committees"][0]
        self.assertEqual((row["basis"], row["voiceIndex"]), (relations.BASIS_MINUTES_REFERRAL, 1))

    def test_生成した関連の付託の発言が実在する(self) -> None:
        data = relations.read_generated()
        years = {item["id"]: item for item in relations.pp.load_site()["years"]}
        checked = 0
        for bill_id, entry in data["bills"].items():
            for row in entry["committees"]:
                if row["basis"] != relations.BASIS_MINUTES_REFERRAL:
                    continue
                session = next(item for item in relations.load_committee_sessions(row["sessionId"].split("-")[0]) if item["id"] == row["sessionId"])
                voices = [voice for voice in relations.load_chair_voices(session) if voice[0] == row["voiceIndex"]]
                self.assertEqual(len(voices), 1, bill_id)
                number = int(bill_id.split("第")[-1].split("号")[0])
                self.assertIn(("区長提出", number), relations.referral_mentions(voices), bill_id)
                checked += 1
        self.assertGreaterEqual(checked, 1)


class DraftIntroRelationsTest(unittest.TestCase):
    """校正原稿の委員会は、一括議題の番号が議題名に載らない。公式の導入発言を読んで作った対応表で、議題に結ぶ。"""

    SESSION = {"id": "r08-20260924-5", "committee": "総務委員会", "date": "2026年9月24日", "dateIso": "2026-09-24",
               "topics": [{"id": "topic-01", "title": "第９２議案、荏原文化センター外壁改修その他工事請負契約"}]}

    def bill(self, number: int, meeting: str = "r08-3t") -> dict:
        return {"meetingId": meeting, "number": f"第{number}号 議案", "title": "工事請負契約", "proposer": "区長提出"}

    def test_表にある議案をその議題に結ぶ(self) -> None:
        found = relations.draft_intro_relations([self.bill(93), self.bill(94)], [self.SESSION])
        row = found[relations.bill_id(self.bill(93))]["committees"][0]
        self.assertEqual((row["basis"], row["sessionId"], row["topicId"], row["committee"]),
                         (relations.BASIS_DRAFT_INTRO, "r08-20260924-5", "topic-01", "総務委員会"))
        self.assertNotIn("voiceIndex", row)
        self.assertEqual(len(found), 2)

    def test_表に無い議案は結ばない(self) -> None:
        self.assertEqual(relations.draft_intro_relations([self.bill(95)], [self.SESSION]), {})

    def test_同じ番号の別の議案があれば結ばない(self) -> None:
        self.assertEqual(relations.draft_intro_relations([self.bill(93), self.bill(93, "r08-1r")], [self.SESSION]), {})

    def test_議題名の番号で結んだ会議には足さない(self) -> None:
        bid = relations.bill_id(self.bill(93))
        self.assertEqual(relations.draft_intro_relations([self.bill(93)], [self.SESSION], known={bid: {"r08-20260924-5"}}), {})

    def test_表の会議と議題と議案が今のデータに在る(self) -> None:
        sessions = {session["id"]: session for session in relations.load_committee_sessions("r08")}
        bills = {key for bill in relations.screen_bills()["r08"] if (key := relations.bill_key(bill))}
        for (session_id, topic_id), keys in relations.DRAFT_INTRO_BILLS.items():
            self.assertIn(session_id, sessions)
            self.assertIn(topic_id, {topic["id"] for topic in sessions[session_id]["topics"]})
            for key in keys:
                self.assertIn(key, bills)


class PlenaryBillTitlesTest(unittest.TestCase):
    """本会議の会議録から「第○号議案 件名」の対応を取り出す。"""

    def test_番号と件名の対応を読む(self) -> None:
        text = "それでは、第６１号議案、品川区特別区税条例の一部を改正する条例について、提案理由を説明します。"
        self.assertEqual(relations.plenary_bill_titles(text),
                         [(("区長提出", 61), "品川区特別区税条例の一部を改正する条例")])

    def test_議員提出は区長提出と区別する(self) -> None:
        text = "議員提出第３号議案、東京都後期高齢者医療広域連合議会議員の選挙における候補者の推薦について"
        self.assertEqual([key for key, _ in relations.plenary_bill_titles(text)], [("議員提出", 3)])

    def test_補正予算の号数かっこまで件名に含める(self) -> None:
        text = "第１１９号議案、令和４年度品川区一般会計補正予算（第５号）、"
        titles = relations.plenary_bill_titles(text)
        self.assertEqual(titles[0][0], ("区長提出", 119))
        self.assertTrue(titles[0][1].endswith("補正予算(第5号)"), titles)

    def test_議案番号の無い文は空(self) -> None:
        self.assertEqual(relations.plenary_bill_titles("これより一般質問を行います。"), [])

    def test_議事日程の羅列は件名に取り違えない(self) -> None:
        # 令和4年第4回: 区切りの無い「日程第16 第113号議案…」が、第112号の件名に入ってしまう形
        text = "日程第15第112号議案大井保育園改築工事請負契約日程第16第113号議案第二戸越幹線整備工事請負契約日程第17第114号議案"
        self.assertEqual([key for key, _ in relations.plenary_bill_titles(text)], [])

    def test_番号が続く併記は次の番号を件名にしない(self) -> None:
        text = "第１００号議案、第１０２号議案および第１０３号議案、指定管理者の指定について"
        self.assertNotIn(("区長提出", 100), [key for key, title in relations.plenary_bill_titles(text) if title.startswith("第")])


class RecoverBillNumbersTest(unittest.TestCase):
    """番号の無い議案の番号を、同じ会議の本会議の会議録から復元する。確実な一対一のときだけ。"""

    def bill(self, title: str, proposer: str = "区長提出", meeting: str = "h20-1t") -> dict:
        return {"meetingId": meeting, "number": "", "title": title, "proposer": proposer}

    def recover(self, bills: list[dict], titles: dict) -> dict[str, tuple[str, int]]:
        return relations.recover_bill_keys(bills, titles)

    def test_同じ会議の件名が一致すれば番号を復元する(self) -> None:
        bill = self.bill("品川区職員定数条例の一部を改正する条例")
        titles = {"h20-1t": {"品川区職員定数条例の一部を改正する条例": {("区長提出", 12)}}}
        self.assertEqual(self.recover([bill], titles), {relations.bill_id(bill): ("区長提出", 12)})

    def test_別の会議の件名は使わない(self) -> None:
        bill = self.bill("品川区職員定数条例の一部を改正する条例")
        titles = {"h20-2t": {"品川区職員定数条例の一部を改正する条例": {("区長提出", 12)}}}
        self.assertEqual(self.recover([bill], titles), {})

    def test_提出者が違う番号は使わない(self) -> None:
        bill = self.bill("候補者の推薦について", proposer="区長提出")
        titles = {"h20-1t": {"候補者の推薦について": {("議員提出", 3)}}}
        self.assertEqual(self.recover([bill], titles), {})

    def test_候補の番号が複数あれば復元しない(self) -> None:
        bill = self.bill("品川区一般会計補正予算")
        titles = {"h20-1t": {"品川区一般会計補正予算": {("区長提出", 1), ("区長提出", 9)}}}
        self.assertEqual(self.recover([bill], titles), {})

    def test_同じ会議に件名の重なる議案が複数あれば復元しない(self) -> None:
        first = self.bill("品川区一般会計補正予算")
        second = self.bill("品川区一般会計補正予算(第2号)")
        titles = {"h20-1t": {"品川区一般会計補正予算": {("区長提出", 1)}}}
        self.assertEqual(self.recover([first, second], titles), {})

    def test_件名が同じ議案が並ぶ会議では復元しない(self) -> None:
        # 令和4年第4回の一般会計補正予算は、同じ件名の議案が2本ある。要旨まで同じ行でも、取り違えない
        first = self.bill("令和4年度品川区一般会計補正予算")
        second = self.bill("令和4年度品川区一般会計補正予算")
        titles = {"h20-1t": {"令和4年度品川区一般会計補正予算": {("区長提出", 101)}}}
        self.assertEqual(self.recover([first, second], titles), {})

    def test_すでに番号のある議案は対象にしない(self) -> None:
        bill = {**self.bill("例の条例"), "number": "第5号 議案"}
        titles = {"h20-1t": {"例の条例": {("区長提出", 99)}}}
        self.assertEqual(self.recover([bill], titles), {})

    def test_短すぎる件名では照合しない(self) -> None:
        bill = self.bill("条例")
        titles = {"h20-1t": {"品川区の条例": {("区長提出", 4)}}}
        self.assertEqual(self.recover([bill], titles), {})


class ExactTitleRecoveryTest(unittest.TestCase):
    """件名の一部が重なる議案が並ぶ会議でも、件名が会議録の件名と完全に一致して一対一なら番号を復元する。"""

    def bill(self, title: str) -> dict:
        return {"meetingId": "h25-4t", "number": "", "title": title, "proposer": "区長提出"}

    A = "職員の給与に関する条例の一部を改正する条例"
    B = "幼稚園教育職員の給与に関する条例の一部を改正する条例"
    C = "学校教育職員の給与に関する条例の一部を改正する条例"

    def titles(self) -> dict:
        return {"h25-4t": {self.A: {("区長提出", 80)}, self.B: {("区長提出", 81)}, self.C: {("区長提出", 82)}}}

    def test_件名が部分的に重なる議案も完全一致の番号で復元する(self) -> None:
        bills = [self.bill(self.A), self.bill(self.B), self.bill(self.C)]
        got = relations.recover_bill_keys(bills, self.titles())
        self.assertEqual([got[relations.bill_id(b)][1] for b in bills], [80, 81, 82])

    def test_重なる議案の1つでも完全一致が無ければ復元しない(self) -> None:
        bills = [self.bill(self.A), self.bill(self.B), self.bill(self.C + "（第2号）")]
        self.assertEqual(relations.recover_bill_keys(bills, self.titles()).get(relations.bill_id(bills[0])), None)

    def test_同じ件名が並べば復元しない(self) -> None:
        bills = [self.bill(self.A), self.bill(self.A), self.bill(self.B)]
        self.assertEqual(relations.recover_bill_keys(bills, self.titles()), {})

    def test_会議録の件名が読点の手前で切れていても復元する(self) -> None:
        a, b = "職員の勤務時間、休日、休暇等に関する条例の一部を改正する条例", "幼稚園教育職員の勤務時間、休日、休暇等に関する条例の一部を改正する条例"
        titles = {"h25-4t": {"職員の勤務時間": {("区長提出", 30)}, "幼稚園教育職員の勤務時間": {("区長提出", 34)}}}
        got = relations.recover_bill_keys([self.bill(a), self.bill(b)], titles)
        self.assertEqual([got[relations.bill_id(self.bill(t))][1] for t in (a, b)], [30, 34])

    def test_会議録の件名に罫線やにつきましてが付いていても復元する(self) -> None:
        titles = {"h25-4t": {self.A: {("区長提出", 80)}, self.B + "─" * 20: {("区長提出", 81)}, self.B + "につきまして": {("区長提出", 81)}}}
        got = relations.recover_bill_keys([self.bill(self.A), self.bill(self.B)], titles)
        self.assertEqual([got[relations.bill_id(self.bill(t))][1] for t in (self.A, self.B)], [80, 81])

    def test_会議録の件名がおよびの手前で切れていても復元する(self) -> None:
        bill = self.bill("品川区長および副区長の給与および旅費条例の一部を改正する条例")
        titles = {"h25-4t": {"品川区長": {("区長提出", 93)}}}
        self.assertEqual(relations.recover_bill_keys([bill], titles)[relations.bill_id(bill)], ("区長提出", 93))

    def test_重なる議案の番号が同じなら復元しない(self) -> None:
        titles = {"h25-4t": {self.A: {("区長提出", 80)}, self.B: {("区長提出", 80)}}}
        self.assertEqual(relations.recover_bill_keys([self.bill(self.A), self.bill(self.B)], titles), {})


class DesignationRecoveryTest(unittest.TestCase):
    """同じ件名「指定管理者の指定について」が並ぶ議案の番号を、本会議の説明の施設・期間から復元する。"""

    def setUp(self) -> None:
        relations._DESIGNATIONS["x99"] = {"x99-1t": {
            71: ("総合区民会館", "平成26年4月1日から平成31年3月31日"),
            72: ("ぷりすくーる西五反田", "平成26年4月1日から平成31年3月31日"),
            73: ("東大井ホーム", "平成26年4月1日から平成31年3月31日"),
        }}

    def tearDown(self) -> None:
        relations._DESIGNATIONS.pop("x99", None)

    @staticmethod
    def bill(name: str, summary: str) -> dict:
        return {"meetingId": "x99-1t", "title": "指定管理者の指定について", "proposer": "区長", "summary": summary,
                "recordKey": f"record-{name}", "number": None}

    def summary(self, facility: str, period: str = "平成２６年４月１日～平成３１年３月３１日") -> str:
        return f"公の施設の管理を行わせるため、指定管理者を指定する。 施設の名称 {facility} 指定管理者 団体 指定期間 {period}"

    def test_施設と期間が合う番号を復元する(self) -> None:
        bills = [self.bill("a", self.summary("品川区立総合区民会館")), self.bill("b", self.summary("品川区立ぷりすくーる西五反田"))]
        keys = relations.designation_keys(bills)
        self.assertEqual(sorted(keys.values()), [("区長提出", 71), ("区長提出", 72)])

    def test_中黒で区切る書き方も読む(self) -> None:
        bills = [self.bill("a", "施設の名称 品川区立総合区民会館 ・指定管理者 団体 ・指定期間 平成２６年４月１日～平成３１年３月３１日")]
        self.assertEqual(list(relations.designation_keys(bills).values()), [("区長提出", 71)])

    def test_続く施設名の頭が省かれた説明も読む(self) -> None:
        relations._DESIGNATIONS["x99"]["x99-1t"][74] = ("高齢者住宅八潮わかくさ荘および大井倉田わかくさ荘", "平成26年4月1日から平成31年3月31日")
        bills = [self.bill("a", self.summary("品川区立高齢者住宅八潮わかくさ荘 品川区立高齢者住宅大井倉田わかくさ荘"))]
        self.assertEqual(list(relations.designation_keys(bills).values()), [("区長提出", 74)])

    def test_ほか何施設と数で述べる説明は先頭の施設と施設数が合えば結ぶ(self) -> None:
        relations._DESIGNATIONS["x99"]["x99-1t"][76] = ("区営自転車等駐車場のうち、東口駐車場ほか2施設", "平成26年4月1日から平成31年3月31日")
        bills = [self.bill("a", self.summary("東口駐車場 西口駐車場 南口駐車場")), self.bill("b", self.summary("東口駐車場 西口駐車場"))]
        self.assertEqual(list(relations.designation_keys(bills).values()), [("区長提出", 76)])

    def test_説明の施設の文は別の議案の番号をまたがない(self) -> None:
        text = "第68号議案、条例について。本案は、利用者数が増えたため。次に、第73号議案、指定管理者の指定について、ご報告申し上げます。本案は、東大井ホームの管理を行わせるため、指定管理者を指定する。指定期間は、平成26年4月1日から平成31年3月31日までの5年間であります"
        found = {int(m.group(1)): m.group(2) for m in relations.DESIGNATION_RE.finditer(relations.js_normalize(text))}
        self.assertEqual(found, {73: "東大井ホーム"})

    def test_期間が違えば復元しない(self) -> None:
        bills = [self.bill("a", self.summary("品川区立総合区民会館", "平成２６年４月１日～平成２９年３月３１日"))]
        self.assertEqual(relations.designation_keys(bills), {})

    def test_同じ番号に合う議案が2つあれば復元しない(self) -> None:
        bills = [self.bill("a", self.summary("品川区立総合区民会館")), self.bill("b", self.summary("品川区立総合区民会館") + " 備考")]
        self.assertEqual(relations.designation_keys(bills), {})

    def test_説明に無い施設は復元しない(self) -> None:
        self.assertEqual(relations.designation_keys([self.bill("a", self.summary("品川区立どこか"))]), {})


class ImmediateDecisionTest(unittest.TestCase):
    """委員会に付託せず直ちに採決した議案を本会議の会議録から読む。"""

    ASK = "お諮りいたします。本件につきましては直ちに採決いたしますが、ご異議ありませんか。"
    DONE = "ご異議なしと認めます。よって、直ちに採決することに決定いたしました。"

    def voices(self, *texts: str) -> list[dict]:
        return [{"i": index, "text": text} for index, text in enumerate(texts, 1)]

    def agenda(self, *numbers: int) -> str:
        items = "".join(f"日程第{n}\n第{n + 60}号議案\n人権擁護委員の推薦につき意見を求めることについて\n" for n in numbers)
        return f"次に、一括議題に供します。\n────\n{items}────\n本件について説明願います。"

    def test_reads_every_bill_in_the_agenda_with_the_deciding_voice(self) -> None:
        voices = self.voices(self.agenda(3, 4), "説明を終わります。", self.ASK, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 63): 3, ("区長提出", 64): 3})

    def test_reads_the_form_with_the_rule_and_omitted_referral(self) -> None:
        ask = "本件につきましては、品川区議会会議規則第37条第3項の規定により、委員会付託を省略し、直ちに採決いたしますが、ご異議ありませんか。"
        voices = self.voices(self.agenda(3), ask, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 63): 2})

    def test_reads_only_the_agenda_items_named_in_the_decision(self) -> None:
        ask = "日程第3および日程第4の2件につきましては、委員会付託を省略し、直ちに採決することに賛成の方はご起立願います。"
        voices = self.voices(self.agenda(3, 4, 5), ask, "日程第5につきましては総務委員会に付託いたします。", self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 63): 2, ("区長提出", 64): 2})

    def test_ignores_bill_numbers_mentioned_only_in_the_explanation(self) -> None:
        explanation = "ただいま議題に供されました本決議は、第77号議案の請負契約に対するものです。"
        voices = self.voices(self.agenda(3), explanation, self.ASK, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 63): 3})

    def test_ignores_an_agenda_that_was_referred_to_a_committee(self) -> None:
        voices = self.voices(self.agenda(3), "本件は総務委員会に付託いたします。",
                             self.agenda(4), self.ASK, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 64): 4})

    def test_requires_the_decision_to_be_confirmed(self) -> None:
        voices = self.voices(self.agenda(3), self.ASK, "異議がありますので起立により採決いたします。")
        self.assertEqual(relations.immediate_decisions(voices), {})

    def test_ignores_items_explained_one_by_one(self) -> None:
        voices = self.voices(self.agenda(3, 4), "初めに、日程第3について説明願います。", self.ASK, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {})

    def test_reads_a_range_of_agenda_items(self) -> None:
        ask = "追加日程第3から追加日程第5までの3件につきましては、直ちに採決いたしますが、ご異議ありませんか。"
        voices = self.voices(self.agenda(3, 4, 5), ask, self.DONE)
        self.assertEqual(sorted(relations.immediate_decisions(voices)),
                         [("区長提出", 63), ("区長提出", 64), ("区長提出", 65)])

    def test_reads_kanji_numbers(self) -> None:
        agenda = "追加日程第五を議題に供します。追加日程第五第五十九号議案監査委員の選任同意について本件について説明願います。"
        voices = self.voices(agenda, self.ASK, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 59): 2})

    def test_reads_omitted_explanation_and_the_other_way_of_deciding(self) -> None:
        for ask in ("本件につきましては、いずれも議案説明を省略し、直ちに採決いたしますが、ご異議ございませんか。",
                    "本件につきましては議案説明を省略して、直ちに採決いたしますが、ご異議ありませんか。",
                    "本件につきましては直ちに採決をいたしますが、ご異議ありませんか。"):
            voices = self.voices(self.agenda(3), ask, "ご異議なしと認め、さよう決定いたします。")
            self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 63): 2}, ask)

    def test_reads_omitted_referral_written_with_te(self) -> None:
        ask = "本件につきましては、会議規則第37条第2項の規定により、委員会付託を省略して直ちに採決いたしますが、ご異議ありませんか。"
        voices = self.voices(self.agenda(3), ask, self.DONE)
        self.assertEqual(relations.immediate_decisions(voices), {("区長提出", 63): 2})

    def relate(self, bills: list[dict], *voices: str) -> dict:
        days = [{"id": "d", "meetingId": "h19-1t", "date": "2007年3月27日", "voices": self.voices(*voices)}]
        return relations.immediate_relations(bills, days, {})

    def unnumbered(self, name: str, title: str, proposer: str = "区長提出") -> dict:
        return {"meetingId": "h19-1t", "number": "", "recordKey": f"record-{name}", "proposer": proposer, "title": title}

    def test_matches_unnumbered_bills_by_title(self) -> None:
        bill = self.unnumbered("a", "人権擁護委員の推薦")
        found = self.relate([bill], self.agenda(3, 4), self.ASK, self.DONE)
        self.assertEqual(found[relations.bill_id(bill)]["voiceIndex"], 2)

    def test_matches_an_agenda_item_without_a_bill_number(self) -> None:
        bill = self.unnumbered("a", "議員派遣の件（オークランド市公式訪問団派遣）", "議員提出")
        after = "次に、日程第18議員派遣の件を議題に供します。"
        before = "次に、一括議題に供します。日程第24議員派遣の件本件につきましては、お手元に配付の文書のとおりであります。"
        for agenda in (after + "本件につきましては、お手元に配付の文書のとおりであります。", before):
            found = self.relate([bill], agenda, self.ASK, self.DONE)
            self.assertIn(relations.bill_id(bill), found, agenda)

    def test_does_not_match_by_title_when_a_same_titled_item_was_referred(self) -> None:
        bill = self.unnumbered("a", "人権擁護委員の推薦につき意見を求めることについて")
        found = self.relate([bill], self.agenda(3), self.ASK, self.DONE,
                            self.agenda(4), "本件は総務委員会に付託いたします。")
        self.assertEqual(found, {})

    def test_does_not_match_a_shorter_title_that_is_only_a_prefix(self) -> None:
        bill = self.unnumbered("a", "人権擁護委員")
        self.assertEqual(self.relate([bill], self.agenda(3), self.ASK, self.DONE), {})

    def test_skips_bills_that_already_have_a_committee_review(self) -> None:
        bill = {"meetingId": "r07-1t", "number": "第63号議案", "proposer": "区長提出", "title": "甲"}
        other = {"meetingId": "r07-1t", "number": "第64号議案", "proposer": "区長提出", "title": "乙"}
        days = [{"id": "r07-day", "meetingId": "r07-1t", "dateIso": "2025-03-26", "date": "2025年3月26日",
                 "voices": self.voices(self.agenda(3, 4), self.ASK, self.DONE)}]
        committees = {relations.bill_id(bill): {"committees": [{"committee": "総務委員会"}]},
                      relations.bill_id(other): {"committees": [{"committee": "議会運営委員会"}]}}
        found = relations.immediate_relations([bill, other], days, committees)
        self.assertEqual(found, {relations.bill_id(other): {
            "dayId": "r07-day", "date": "2025年3月26日", "voiceIndex": 2}})


class RecoveredRelationsTest(unittest.TestCase):
    BILLS = [{"meetingId": "h20-1t", "number": "", "title": "品川区公告式条例の一部を改正する条例", "proposer": "区長提出"}]
    SESSIONS = [{
        "id": "h20-20080221-5", "meetingId": "h20-m02", "committee": "総務委員会",
        "date": "2008年2月21日", "dateIso": "2008-02-21",
        "topics": [{"id": "topic-01", "title": "第１０号議案 品川区公告式条例の一部を改正する条例"}],
    }]

    def test_復元した番号で委員会の議題と結び根拠を区別する(self) -> None:
        recovered = {relations.bill_id(self.BILLS[0]): ("区長提出", 10)}
        result = relations.build_relations("h20", self.BILLS, self.SESSIONS, {}, recovered)
        rows = result[relations.bill_id(self.BILLS[0])]["committees"]
        self.assertEqual(rows[0]["basis"], relations.BASIS_RECOVERED_NUMBER)
        self.assertEqual(rows[0]["topicId"], "topic-01")

    def test_復元が無ければ従来どおり結ばない(self) -> None:
        self.assertEqual(relations.build_relations("h20", self.BILLS, self.SESSIONS, {}), {})

    def test_復元した番号が年内で重なれば結ばない(self) -> None:
        other = {"meetingId": "h20-2t", "number": "", "title": "別の条例", "proposer": "区長提出"}
        recovered = {relations.bill_id(self.BILLS[0]): ("区長提出", 10), relations.bill_id(other): ("区長提出", 10)}
        result = relations.build_relations("h20", [*self.BILLS, other], self.SESSIONS, {}, recovered)
        self.assertEqual(result, {})


class SettlementRelationsTest(unittest.TestCase):
    """番号の無い決算（平成13・14年）は、同じ年の決算特別委員会の全日程につなぐ。決算をまとめて審査した会議なので、根拠を区別する。"""

    BILLS = [
        {"meetingId": "h13-3t", "number": "", "title": "平成12年度品川区一般会計歳入歳出決算", "proposer": "区長提出"},
        {"meetingId": "h13-3t", "number": "", "title": "平成12年度品川区国民健康保険事業会計歳入歳出決算", "proposer": "区長提出"},
        {"meetingId": "h13-3t", "number": "", "title": "品川区職員定数条例の一部を改正する条例", "proposer": "区長提出"},
    ]

    def session(self, session_id: str, committee: str, date_iso: str) -> dict:
        return {"id": session_id, "meetingId": "h13-m01", "committee": committee,
                "date": date_iso.replace("-", "/"), "dateIso": date_iso,
                "topics": [{"id": "topic-01", "title": "委員会での質疑"}]}

    def test_決算だけが決算特別委員会の全日程につながる(self) -> None:
        sessions = [self.session("h13-20011002-4", "決算特別委員会", "2001-10-02"),
                    self.session("h13-20011003-4", "決算特別委員会", "2001-10-03"),
                    self.session("h13-20011004-5", "総務委員会", "2001-10-04")]
        result = relations.settlement_relations(self.BILLS, sessions, {})
        self.assertEqual(sorted(result), sorted(relations.bill_id(bill) for bill in self.BILLS[:2]))
        rows = result[relations.bill_id(self.BILLS[0])]["committees"]
        self.assertEqual([row["sessionId"] for row in rows], ["h13-20011002-4", "h13-20011003-4"])
        self.assertTrue(all(row["basis"] == relations.BASIS_SETTLEMENT for row in rows))
        self.assertNotIn("voiceIndex", rows[0])

    def test_番号のある議案と復元した議案は対象にしない(self) -> None:
        numbered = {"meetingId": "h13-3t", "number": "第5号 議案", "title": "平成12年度品川区一般会計歳入歳出決算"}
        recovered_bill = self.BILLS[1]
        sessions = [self.session("h13-20011002-4", "決算特別委員会", "2001-10-02")]
        result = relations.settlement_relations([numbered, recovered_bill], sessions,
                                                {relations.bill_id(recovered_bill): ("区長提出", 7)})
        self.assertEqual(result, {})

    def test_決算特別委員会が無い年は結ばない(self) -> None:
        sessions = [self.session("h13-20011004-5", "総務委員会", "2001-10-04")]
        self.assertEqual(relations.settlement_relations(self.BILLS, sessions, {}), {})

    def test_決算特別委員会の会議は議題が無くても会議ごと結ぶ(self) -> None:
        session = {**self.session("h13-20011002-4", "決算特別委員会", "2001-10-02"), "topics": []}
        result = relations.settlement_relations(self.BILLS[:1], [session], {})
        row = result[relations.bill_id(self.BILLS[0])]["committees"][0]
        self.assertEqual(row["topicId"], "")

class PetitionIndexTest(unittest.TestCase):
    def test_議題を持たない請願の行は議案側の議題の索引に入れない(self) -> None:
        index = relations.load_petitions_by_topic()
        self.assertTrue(all(topic_id for _, topic_id in index), "議題IDが空の索引がある")



def write_straddling_year(root: Path) -> None:
    """令和4年の目次に、令和5年に置いた全文（年をまたいだ日）が載っている状態を作る。"""
    day = {"id": "r05-20230112-honkaigi", "meetingId": "r04-4t", "date": "2023年1月12日"}
    (root / "r04-plenary-minutes.js").write_text(
        "year.plenaryMinutes = " + json.dumps([day], ensure_ascii=False) + ";\n", encoding="utf-8")
    (root / "minutes" / "r05").mkdir(parents=True)
    voices = [{"i": 1, "speaker": "区長", "text": "第121号議案、副区長の選任同意について"}]
    (root / "minutes" / "r05" / "r05-20230112-honkaigi.js").write_text(
        "registerMinutes(" + json.dumps({"voices": voices}, ensure_ascii=False) + ");\n", encoding="utf-8")


class StraddlingDayTest(unittest.TestCase):
    def test_年をまたいだ日の全文は日のIDの年から読む(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            write_straddling_year(root)
            with mock.patch.object(relations, "DATA", root), mock.patch.object(relations, "ROOT", root):
                days = relations.load_plenary_days("r04")
                titles = relations.load_plenary_bill_titles("r04")
        self.assertEqual([day["id"] for day in days], ["r05-20230112-honkaigi"])
        self.assertIn("r04-4t", titles)


class MinutesNumberTableTest(unittest.TestCase):
    """規則では番号を決められない議案の対応表（MINUTES_NUMBER_BILLS）。会議録の本文と突き合わせる。"""

    @classmethod
    def setUpClass(cls) -> None:
        cls.bills = {relations.bill_id(bill): (year, bill)
                     for year, rows in relations.screen_bills().items() for bill in rows}

    def test_表の議案が今のデータに在り番号の収録が無い(self) -> None:
        self.assertEqual(len(relations.MINUTES_NUMBER_BILLS), 24)
        for bill_id, row in relations.MINUTES_NUMBER_BILLS.items():
            self.assertIn(bill_id, self.bills)
            bill = self.bills[bill_id][1]
            self.assertIsNone(relations.bill_key(bill), bill_id)
            self.assertEqual(row.key[0], relations.proposer_kind(bill), bill_id)

    def test_番号の直後の本会議の発言に根拠の語がある(self) -> None:
        days: dict[str, list[str]] = {}
        for year in {year for year, _ in self.bills.values()}:
            for day in relations.load_plenary_days(year):
                text = "".join(relations.js_normalize(voice.get("text") or "") for voice in day["voices"])
                days.setdefault(day["meetingId"], []).append(text)
        for bill_id, row in relations.MINUTES_NUMBER_BILLS.items():
            prefix = "議員提出" if row.key[0] == "議員提出" else "(?<!提出)"
            pattern = re.compile(f"{prefix}第{row.key[1]}号議案")
            found = any(row.evidence in text[match.end():match.end() + 200]
                        for text in days[self.bills[bill_id][1]["meetingId"]]
                        for match in pattern.finditer(text))
            self.assertTrue(found, f"{bill_id}: 第{row.key[1]}号の近くに「{row.evidence}」が無い")

    def test_同じ年に同じ番号の別の議案が無い(self) -> None:
        recovered: dict[str, tuple[str, int]] = {}
        for rows in relations.screen_bills().values():
            year = rows[0]["meetingId"].split("-")[0] if rows else ""
            recovered.update(relations.recover_bill_keys(rows, relations.load_plenary_bill_titles(year)))
        for bill_id, row in relations.MINUTES_NUMBER_BILLS.items():
            year = self.bills[bill_id][0]
            same = [other for other, (other_year, bill) in self.bills.items()
                    if other_year == year and (relations.bill_key(bill) or recovered.get(other)) == row.key]
            self.assertEqual(same, [bill_id])

    def test_表の議案がすべて委員会審査に結ばれる(self) -> None:
        built, _ = relations.build_all()
        for bill_id in relations.MINUTES_NUMBER_BILLS:
            self.assertIn(bill_id, built)
            for row in built[bill_id]["committees"]:
                self.assertIn(relations.TABLE_BASIS_SUFFIX, row["basis"], bill_id)


if __name__ == "__main__":
    unittest.main()


class SearchIndexTest(unittest.TestCase):
    """横断検索で、議案を審査した委員会と日付から引くための小さい索引（data/bill-search.js）。"""

    def test_議案ごとに審査した委員会と日付を重複なく日付順で持つ(self) -> None:
        rels = {"r08-1t:第10号議案": {"committees": [
            {"committee": "総務委員会", "dateIso": "2026-02-24", "topicId": "topic-01", "sessionId": "a"},
            {"committee": "総務委員会", "dateIso": "2026-02-24", "topicId": "topic-02", "sessionId": "a"},
            {"committee": "区民委員会", "dateIso": "2026-02-20", "topicId": "topic-01", "sessionId": "b"}]}}
        index = relations.build_search_index(rels, {})
        names = index["committees"]
        rows = [[names[i], d] for i, d in index["bills"]["r08-1t:第10号議案"]]
        self.assertEqual(rows, [["区民委員会", "2026-02-20"], ["総務委員会", "2026-02-24"]])

    def test_直ちに採決した議案は議案IDだけを並べる(self) -> None:
        index = relations.build_search_index({}, {"h13-1r:第60号議案": {"date": "2001年5月25日"}, "h13-1r:第59号議案": {}})
        self.assertEqual(index["immediate"], ["h13-1r:第59号議案", "h13-1r:第60号議案"])
        self.assertEqual(index["bills"], {})

    def test_委員会名は表にまとめて番号で参照する(self) -> None:
        rels = {f"k{i}": {"committees": [{"committee": "厚生委員会", "dateIso": "2020-01-01"}]} for i in range(3)}
        index = relations.build_search_index(rels, {})
        self.assertEqual(index["committees"], ["厚生委員会"])

    def test_日付の無い審査は索引に入れない(self) -> None:
        rels = {"k": {"committees": [{"committee": "厚生委員会", "dateIso": ""}]}}
        self.assertEqual(relations.build_search_index(rels, {})["bills"], {})


class GeneratedSearchIndexTest(unittest.TestCase):
    """生成済みの data/bill-search.js が、data/bill-relations.js と食い違っていない。"""

    def test_関連データから作り直した索引と一致する(self) -> None:
        data = relations.read_generated()
        expected = relations.build_search_index(data["bills"], data["immediate"])
        actual = relations.read_generated_search()
        self.assertEqual({k: actual[k] for k in expected}, expected)

    def test_索引は元の関連データより十分小さい(self) -> None:
        self.assertLess(relations.SEARCH_PATH.stat().st_size, relations.OUT_PATH.stat().st_size // 5)
