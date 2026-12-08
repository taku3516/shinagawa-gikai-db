"""平成の会期資料から請願・陳情の審査経過を復元する検査。"""

from __future__ import annotations

import json
import unittest

from scripts import prepare_petitions as petitions


class HistoricalPetitionsTest(unittest.TestCase):
    def test_heisei_14_fourth_session_preserves_accepted_year_and_branches(self) -> None:
        meta = next(year for year in petitions.load_site()["years"] if year["id"] == "h14")
        records, dropped = petitions.normalize_records(meta, petitions.load_year(meta))
        self.assertEqual(dropped, [])
        records = [record for record in records if record["meetingId"] == "h14-4t"]
        self.assertEqual(len(records), 18)

        references = petitions.collect_committee_references("h14")
        items = {item["id"]: item for item in petitions.build_items(records, references, [])}
        self.assertEqual(items["p-h13-s12"]["history"], [
            {"meetingId": "h14-4t", "result": "不採択"},
        ])
        self.assertEqual(items["p-h14-s30"]["latestResult"], "継続審査")
        self.assertEqual(items["p-h14-s30-2"]["latestResult"], "趣旨採択")
        branch = items["p-h14-s30-2"]
        self.assertIn("h14-20021127-16", [row["sessionId"] for row in branch["committees"]])
        self.assertGreaterEqual(branch["exchangeCount"], 52)

    def test_spaced_decision_is_searchable_as_adopted(self) -> None:
        records, dropped = petitions.normalize_records(
            {"id": "h24", "label": "平成24年"},
            {"petitions": [{"meetingId": "h24-1t", "number": "２４年 請願第１号", "result": "採 択"}]},
        )
        self.assertEqual(dropped, [])
        item, = petitions.build_items(records, [], [])
        self.assertEqual(item["latestResult"], "採択")
        self.assertEqual(item["status"], "審議終了")

    def test_fullwidth_dashes_and_cross_year_hearings(self) -> None:
        rows = [
            ("h16", "１６年 請願第２８－２号", "継続審査"),
            ("h17", "16年 請願第28-2号", "採択"),
        ]
        records = []
        for year, number, result in rows:
            parsed, dropped = petitions.normalize_records(
                {"id": year, "label": f"平成{year[1:]}年"},
                {"petitions": [{"meetingId": f"{year}-1t", "number": number, "result": result}]},
            )
            self.assertEqual(dropped, [])
            records.extend(parsed)

        item, = petitions.build_items(records, [], [])
        self.assertEqual(item["id"], "p-h16-s28-2")
        self.assertEqual(item["history"], [
            {"meetingId": "h16-1t", "result": "継続審査"},
            {"meetingId": "h17-1t", "result": "採択"},
        ])

    def test_incomplete_or_impossible_number_remains_unresolved(self) -> None:
        for year, number in [
            ("h15", "15年第1号"), ("h15", "16年 請願第1号"), ("r02", "2年 陳情第1号"),
        ]:
            with self.subTest(year=year, number=number):
                records, dropped = petitions.normalize_records(
                    {"id": year, "label": year},
                    {"petitions": [{"meetingId": f"{year}-1t", "number": number}]},
                )
                self.assertEqual(records, [])
                self.assertEqual(len(dropped), 1)

    def test_numbers_verified_in_committee_minutes_stay_separate(self) -> None:
        metas = {year["id"]: year for year in petitions.load_site()["years"]}
        records = []
        for year_id in ("h15", "h16"):
            meta = metas[year_id]
            parsed, dropped = petitions.normalize_records(meta, petitions.load_year(meta))
            self.assertEqual(dropped, [])
            records.extend(parsed)
        items = {item["id"]: item for item in petitions.build_items(records, [], [])}
        self.assertIn("イラク問題の平和的解決", items["p-h15-s1"]["title"])
        self.assertEqual(items["p-h16-c3"]["title"], "宮下公園に関する陳情")
        self.assertEqual(items["p-h16-c3"]["latestResult"], "不採択")
        self.assertEqual(
            [row for row in items["p-h16-s3"]["history"] if row["meetingId"] == "h16-2t"],
            [{"meetingId": "h16-2t", "result": "継続審査"}],
        )


class ShiftedColumnsTest(unittest.TestCase):
    """公式ページから取り込んだ際に列がずれた請願・陳情の行は、公式の表のとおりに直してある。"""

    def test_列がずれた行が年データに残っていない(self) -> None:
        shifted = []
        for meta in petitions.load_site()["years"]:
            for raw in petitions.load_year(meta).get("petitions") or []:
                if petitions.parse_number(raw.get("number") or "", meta["id"]) is None \
                        and petitions.BARE_NUMBER_RE.match(petitions.compact(raw.get("result") or "")):
                    shifted.append((meta["id"], raw.get("meetingId"), raw.get("title", "")[:20]))
        self.assertEqual(shifted, [])

    def _items(self) -> dict:
        metas = {year["id"]: year for year in petitions.load_site()["years"]}
        records = []
        for year_id in ("h30", "r01"):
            parsed, _ = petitions.normalize_records(metas[year_id], petitions.load_year(metas[year_id]))
            records.extend(parsed)
        return {item["id"]: item for item in petitions.build_items(records, [], [])}

    def test_令和元年第2回定例会の結果が公式の表と一致する(self) -> None:
        items = self._items()

        def first(item_id: str) -> str:
            return next(row for row in items[item_id]["history"] if row["meetingId"] == "r01-2t")["result"]

        self.assertEqual(first("p-r01-c17"), "継続審査")  # 羽田増便の説明会（建設委員会）
        self.assertEqual(first("p-r01-c22"), "継続審査")
        self.assertEqual(first("p-r01-s12"), "不採択")    # 沖縄県民投票の意見書（総務委員会）

    def test_平成30年の結果が公式の表と一致する(self) -> None:
        items = self._items()
        row = next(row for row in items["p-h30-s6"]["history"] if row["meetingId"] == "h30-1t")
        self.assertEqual(row["result"], "不採択")  # 核兵器禁止条約の請願（総務委員会）

    def test_台帳に議決結果が未収録の注記が残っていない(self) -> None:
        text = (petitions.DATA / "petitions.js").read_text(encoding="utf-8")
        self.assertNotIn("議決結果は未収録", text)


class MinutesIntroTest(unittest.TestCase):
    """議題名に番号が残らない委員会は、委員長が番号と件名を告げて採決・議題に供した発言から請願・陳情に結ぶ。"""

    TITLE = "区民投票条例案が否決されたため、意見を言う場を作ってほしいということに関する陳情"
    ITEM = {"kind": "陳情", "number": 10, "branch": None, "acceptedYear": "令和3年", "title": TITLE,
            "yearIds": ["r03"], "status": "審議終了"}
    TEXT = "それでは、令和3年陳情第10号、区民投票条例案が否決されたため、意見を言う場を作ってほしいということに関する陳情を採決いたします。"

    def session(self, session_id: str = "r03-20210615-6", committee: str = "建設委員会", date_iso: str = "2021-06-15") -> dict:
        return {"id": session_id, "committee": committee, "date": date_iso.replace("-", "/"), "dateIso": date_iso,
                "status": "", "hasFullText": True}

    def run_for(self, item=None, text: str = TEXT, speaker: str = "石田委員長", sessions=None) -> list[dict]:
        item = item or self.ITEM
        sessions = sessions or [self.session()]
        return petitions.minutes_references(item, lambda year_id: sessions, lambda session: [(31, speaker, text)])

    def test_採決の発言で結び根拠と発言番号を持つ(self) -> None:
        rows = self.run_for()
        self.assertEqual(len(rows), 1)
        row = rows[0]
        self.assertEqual((row["sessionId"], row["committee"], row["topicId"], row["voiceIndex"], row["exchanges"]),
                         ("r03-20210615-6", "建設委員会", "", 31, 0))
        self.assertEqual(row["basis"], petitions.BASIS_MINUTES_INTRO)
        self.assertEqual(row["yearId"], "r03")

    def test_年の書き方が無い発言も結ぶ(self) -> None:
        self.assertEqual(len(self.run_for(text=self.TEXT.replace("令和3年", ""))), 1)

    def test_全角数字と枝番を読む(self) -> None:
        item = {**self.ITEM, "number": 12, "branch": "2", "title": "認証保育所に通う児童が安心して転園できるように認可保育園の増設を求める陳情"}
        text = "次に、令和３年陳情第１２－２号、認証保育所に通う児童が安心して転園できるように認可保育園の増設を求める陳情を議題に供します。"
        self.assertEqual(len(self.run_for(item, text)), 1)

    def test_受理年が違えば結ばない(self) -> None:
        self.assertEqual(self.run_for(text=self.TEXT.replace("令和3年", "令和2年")), [])

    def test_件名の読み上げが違っても受理年つきの番号が一致すれば番号の根拠で結ぶ(self) -> None:
        # 件名の表記ゆれ（「スマイル」と「すまいる」など）。受理年・種別・番号は案件ごとに一意
        rows = self.run_for(text="令和3年陳情第10号、別の言い回しの件名に関する陳情を採決いたします。")
        self.assertEqual([row["basis"] for row in rows], [petitions.BASIS_MINUTES_NUMBER])

    def test_件名が違い年の無い番号なら結ばない(self) -> None:
        self.assertEqual(self.run_for(text="陳情第10号、別の件に関する陳情を採決いたします。"), [])

    def test_番号が違えば結ばない(self) -> None:
        self.assertEqual(self.run_for(text=self.TEXT.replace("第10号", "第11号")), [])

    def test_委員長以外の発言は根拠にしない(self) -> None:
        self.assertEqual(self.run_for(speaker="課長"), [])

    def test_導入や採決の言葉が無ければ結ばない(self) -> None:
        self.assertEqual(self.run_for(text="令和3年陳情第10号、区民投票条例案が否決されたため、意見を言う場を作ってほしいということに関する陳情は、先ほど資料が配られました。"), [])

    def test_請願と陳情を取り違えない(self) -> None:
        self.assertEqual(self.run_for(text=self.TEXT.replace("陳情第10号", "請願第10号")), [])

    def test_決算特別委員会は対象にしない(self) -> None:
        self.assertEqual(self.run_for(sessions=[self.session("r03-20211005-4", "決算特別委員会", "2021-10-05")]), [])

    def test_参考送付は結ばない(self) -> None:
        self.assertEqual(self.run_for({**self.ITEM, "status": "参考送付"}), [])

    def test_全文の無い会議は結ばない(self) -> None:
        self.assertEqual(self.run_for(sessions=[{**self.session(), "hasFullText": False}]), [])

    def test_複数の会議にまたがれば日付順に全部結ぶ(self) -> None:
        sessions = [self.session("r03-20210915-6", "建設委員会", "2021-09-15"), self.session()]
        self.assertEqual([row["sessionId"] for row in self.run_for(sessions=sessions)], ["r03-20210615-6", "r03-20210915-6"])

    def test_発言の末尾に付く次の議事の見出しは根拠にしない(self) -> None:
        item = {**self.ITEM, "number": 14, "title": "荏原第一地域センターと再開発事業の関連および今後の計画の説明を求める陳情"}
        text = ("賛成者少数でございます。よって、本件は不採択と決定いたしました。以上で、本件を終了いたします。\n"
                "────────────────────\n(10)令和６年陳情第１３号 別の陳情\n"
                "(11)令和６年陳情第１４号 荏原第一地域センターと再開発事業の関連および今後の計画の説明を求める\n陳情")
        self.assertEqual(self.run_for(item, text), [])

    def test_件名の中の言葉を導入や採決とみなさない(self) -> None:
        item = {**self.ITEM, "number": 14, "title": "荏原第一地域センターと再開発事業の関連および今後の計画の説明を求める陳情"}
        text = "それでは、令和６年陳情第１４号、荏原第一地域センターと再開発事業の関連および今後の計画の説明を求める陳情について、お聞きします。"
        self.assertEqual(self.run_for({**item, "acceptedYear": "令和6年", "yearIds": ["r06"]}, text), [])

    def test_件名の後ろに導入の言葉があれば結ぶ(self) -> None:
        item = {**self.ITEM, "number": 14, "title": "荏原第一地域センターと再開発事業の関連および今後の計画の説明を求める陳情"}
        text = "次に、令和３年陳情第１４号、荏原第一地域センターと再開発事業の関連および今後の計画の説明を求める陳情を議題に供します。"
        self.assertEqual(len(self.run_for(item, text)), 1)

    def test_見出しより前の導入の発言は見出しが続いていても結ぶ(self) -> None:
        text = self.TEXT + "\n────────────────\n(2) 令和３年陳情第11号 別の陳情"
        self.assertEqual(len(self.run_for(text=text)), 1)

    def test_朗読や諮る言葉の導入も読む(self) -> None:
        for sentence in ("の審査は初めてですので書記に朗読させます", "についてお諮りいたします", "についてご異議ありませんか",
                         "の取扱いについてご意見を伺います", "を議題にいたします"):
            text = f"令和3年陳情第10号、{self.TITLE}{sentence}。"
            self.assertEqual(len(self.run_for(text=text)), 1, sentence)

    def test_年つきの番号だけの発言は件名が無くても別の根拠で結ぶ(self) -> None:
        rows = self.run_for(text="それでは、令和3年陳情第10号を採決いたします。本件を採択することにご異議ありませんか。")
        self.assertEqual(len(rows), 1)
        self.assertEqual((rows[0]["basis"], rows[0]["voiceIndex"], rows[0]["topicId"]), (petitions.BASIS_MINUTES_NUMBER, 31, ""))

    def test_件名もあれば件名の根拠を優先する(self) -> None:
        self.assertEqual(self.run_for()[0]["basis"], petitions.BASIS_MINUTES_INTRO)

    def test_年の無い番号だけでは結ばない(self) -> None:
        self.assertEqual(self.run_for(text="それでは、陳情第10号を採決いたします。"), [])

    def test_年が違う番号だけでは結ばない(self) -> None:
        self.assertEqual(self.run_for(text="それでは、令和2年陳情第10号を採決いたします。"), [])

    def test_番号だけでも委員長以外の発言は根拠にしない(self) -> None:
        self.assertEqual(self.run_for(text="令和3年陳情第10号を採決いたします。", speaker="課長"), [])

    def test_番号だけで導入の言葉が無ければ結ばない(self) -> None:
        self.assertEqual(self.run_for(text="令和3年陳情第10号は、先ほど資料が配られました。"), [])

    def test_番号だけのとき件名の中の言葉を導入とみなさない(self) -> None:
        item = {**self.ITEM, "title": "区民への説明を求める陳情"}
        self.assertEqual(self.run_for(item, "令和3年陳情第10号、区民への説明を求める陳情について、お聞きします。".replace("区民への説明を求める陳情について、", "区民への説明を求める陳情を")), [])

    def test_番号だけで次の議事の見出しは根拠にしない(self) -> None:
        text = "以上で本件を終了いたします。\n────────────\n(2)令和３年陳情第１０号 別の件の陳情"
        self.assertEqual(self.run_for(text=text), [])

    def test_台帳に組み込まれ議題名で結べなかった案件だけに足される(self) -> None:
        record = {"era": "令和", "eraYear": 3, "kind": "陳情", "number": 10, "branch": None, "yearId": "r03",
                  "meetingId": "r03-2t", "meetingName": "令和3年第2回定例会", "meetingOrder": 2, "title": self.TITLE,
                  "result": "不採択", "note": ""}
        rows = petitions.minutes_references({**self.ITEM}, lambda year_id: [self.session()], lambda session: [(31, "石田委員長", self.TEXT)])
        items = petitions.build_items([record], [], [], minutes_lookup=lambda item: rows)
        item = items[0]
        self.assertEqual([c["basis"] for c in item["committees"]], [petitions.BASIS_MINUTES_INTRO])
        self.assertEqual(item["committeeNames"], ["建設委員会"])
        self.assertEqual(item["exchangeCount"], 0)
        # 議題名で結べた案件には足さない
        reference = {"key": "令和3-陳情-10", "yearId": "r03", "sessionId": "r03-20210615-6", "committee": "建設委員会",
                     "date": "2021/06/15", "dateIso": "2021-06-15", "status": "", "topicId": "t1", "topicTitle": "令和3年陳情第10号", "exchanges": 4}
        reference["key"] = petitions.petition_key("令和", 3, "陳情", 10, None)
        items = petitions.build_items([record], [reference], [], minutes_lookup=lambda item: rows)
        self.assertEqual([c["topicId"] for c in items[0]["committees"]], ["t1"])


class MinutesRestRulesTest(unittest.TestCase):
    """次の文の導入・言い回しの揺れ・同一内容の一括議題・公式ページだけの案件の年の候補。"""

    TITLE = "原小学校跡地にリハビリ設備もある特別養護老人ホーム建設に関する請願"
    ITEM = {"kind": "請願", "number": 3, "branch": None, "acceptedYear": "平成19年", "title": TITLE,
            "yearIds": ["h19"], "status": "審議終了"}

    def run_for(self, texts, item=None, speaker="委員長") -> list[dict]:
        session = {"id": "h19-20070227-7", "committee": "厚生委員会", "date": "2007/02/27", "dateIso": "2007-02-27",
                   "status": "", "hasFullText": True}
        voices = [(index + 1, speaker, text) for index, text in enumerate(texts)]
        return petitions.minutes_references(item or self.ITEM, lambda year_id: [session], lambda s: voices)

    def test_件名で文が終わり次の文の本件の導入を読む(self) -> None:
        text = f"最初に(1)平成19年請願第3号{self.TITLE}でございます。本件は初めて取り上げますので、書記に朗読をさせます。"
        rows = self.run_for([text])
        self.assertEqual([r["basis"] for r in rows], [petitions.BASIS_MINUTES_INTRO])

    def test_次の文が本件で始まらなければ導入とみなさない(self) -> None:
        text = f"最初に(1)平成19年請願第3号{self.TITLE}でございます。次の案件は初めて取り上げますので、書記に朗読をさせます。"
        self.assertEqual(self.run_for([text]), [])

    def test_番号だけのときは次の文の導入を読まない(self) -> None:
        # 複数の案件を並べた発言（「…でございます。これらの請願は…」）を取り違えないため、件名のある発言だけで読む
        text = "続いて平成19年請願第3号でございます。本件は初めて取り上げますので、書記に朗読をさせます。"
        self.assertEqual(self.run_for([text]), [])

    def test_言い間違いの議題と供しますを導入とみなす(self) -> None:
        for sentence in ("を議題と供します", "を議案に供します"):
            rows = self.run_for([f"平成19年請願第3号、{self.TITLE}{sentence}。"])
            self.assertEqual(len(rows), 1, sentence)

    def test_意見書の経過説明にある決定は導入とみなさない(self) -> None:
        text = f"本案は、総務委員会において、平成19年請願第3号、{self.TITLE}を全会一致で採択すべきものと決定し、提出するものです。"
        self.assertEqual(self.run_for([text]), [])

    def test_年度の書き方と請請願の書き間違いを読む(self) -> None:
        self.assertEqual(len(self.run_for(["平成19年度請願第3号を採決いたします。"])), 1)
        self.assertEqual(len(self.run_for(["平成19年請請願第3号を採決いたします。"])), 1)

    GROUP_HEAD = "────────\n2請願・陳情審査(1)平成19年請願第3号{t}(2)平成19年請願第4号{t}"
    GROUP_BODY = "(1)から(2)までの請願につきましては、いずれも{t}で、内容も同一でありますので、一括して議題に供し、説明を受けます。"

    def test_同一内容を一括で議題に供す発言は直前の見出しの一覧から結ぶ(self) -> None:
        texts = ["議案審査を終了します。" + self.GROUP_HEAD.format(t=self.TITLE), self.GROUP_BODY.format(t=self.TITLE)]
        rows = self.run_for(texts)
        self.assertEqual([(r["basis"], r["voiceIndex"]) for r in rows], [(petitions.BASIS_MINUTES_GROUP, 2)])

    def test_一括でも同一の内容と言わなければ一括の規則では結ばない(self) -> None:
        head_voice = "議案審査を終了します。" + self.GROUP_HEAD.format(t=self.TITLE)
        texts = [head_voice, "(1)、(3)を関連するものとして一括して議題に供します。"]
        voices = [(index + 1, "委員長", text) for index, text in enumerate(texts)]
        head = petitions.title_key(self.TITLE)[:petitions.MINUTES_TITLE_HEAD]
        self.assertIsNone(petitions.minutes_group_voice_index(self.ITEM, head, None, voices))
        # 見出しの項番(1)が名指しされていれば、見出しの規則で結ぶ。項番に含まれなければ結ばない
        self.assertEqual([r["basis"] for r in self.run_for(texts)], [petitions.BASIS_MINUTES_HEADING])
        self.assertEqual(self.run_for([head_voice, "(2)、(3)を関連するものとして一括して議題に供します。"]), [])

    def test_一覧に無い番号や別の年の番号は結ばない(self) -> None:
        head = self.GROUP_HEAD.format(t=self.TITLE).replace("平成19年請願第3号", "平成18年請願第3号")
        texts = ["議案審査を終了します。" + head, self.GROUP_BODY.format(t=self.TITLE)]
        self.assertEqual(self.run_for(texts), [])

    def test_公式ページだけの案件は付託日からの年の候補で会議録に結ぶ(self) -> None:
        item = {**self.ITEM, "yearIds": []}
        session = {"id": "h19-20070227-7", "committee": "厚生委員会", "date": "2007/02/27", "dateIso": "2007-02-27",
                   "status": "", "hasFullText": True}
        voices = [(1, "委員長", f"平成19年請願第3号、{self.TITLE}を議題に供します。")]
        args = (item, lambda year_id: [session], lambda s: voices)
        self.assertEqual(petitions.minutes_references(*args), [])
        rows = petitions.minutes_references(*args, years_of=lambda it: ["h19"])
        self.assertEqual([(r["yearId"], r["voiceIndex"]) for r in rows], [("h19", 1)])


class GeneratedMinutesIntroTest(unittest.TestCase):
    """台帳に書き出した、発言から結んだ行が、会議録の実際の発言と合っている。"""

    @classmethod
    def setUpClass(cls) -> None:
        text = (petitions.DATA / "petitions.js").read_text(encoding="utf-8")
        cls.items = [json.loads(line.strip().rstrip(",")) for line in text.splitlines() if line.startswith('    {"id":"p-')]

    def rows(self):
        """発言から結んだ行（根拠は導入・採決の発言）。公式の採決日で結んだ行は別に調べる。"""
        return [(item, row) for item in self.items for row in item["committees"]
                if row.get("basis") == petitions.BASIS_MINUTES_INTRO]

    def test_年つきの番号で結んだ行は発言に受理年と番号がある(self) -> None:
        sessions: dict[str, dict] = {}
        checked = 0
        for item in self.items:
            for row in item["committees"]:
                if row.get("basis") != petitions.BASIS_MINUTES_NUMBER:
                    continue
                if row["yearId"] not in {key.split("-")[0] for key in sessions}:
                    sessions.update({s["id"]: s for s in petitions.load_committee_sessions(row["yearId"])})
                session = sessions[row["sessionId"]]
                self.assertNotIn(session["committee"], petitions.MINUTES_EXCLUDED_COMMITTEES, item["id"])
                self.assertNotEqual(item["status"], "参考送付", item["id"])
                voices = [voice for voice in petitions.load_chair_voices(session) if voice[0] == row["voiceIndex"]]
                self.assertEqual(len(voices), 1, item["id"])
                self.assertEqual(petitions.minutes_number_voice_index(item, item.get("branch"), voices), row["voiceIndex"], item["id"])
                checked += 1
        self.assertGreater(checked, 25)

    def test_発言から結んだ行が十分にあり必要な項目を持つ(self) -> None:
        rows = self.rows()
        self.assertGreater(len(rows), 400)
        for item, row in rows:
            self.assertEqual(row["basis"], petitions.BASIS_MINUTES_INTRO, item["id"])
            self.assertEqual((row["topicId"], row["exchanges"]), ("", 0), item["id"])
            self.assertTrue(row["voiceIndex"], item["id"])
            self.assertNotIn(item["status"], ("参考送付",), item["id"])

    def test_発言から結んだ行は実在する会議の委員長の発言で番号と件名が確かめられる(self) -> None:
        sessions: dict[str, dict] = {}
        for item, row in self.rows():
            if row["yearId"] not in {key.split("-")[0] for key in sessions}:
                sessions.update({s["id"]: s for s in petitions.load_committee_sessions(row["yearId"])})
            session = sessions[row["sessionId"]]
            self.assertNotIn(session["committee"], petitions.MINUTES_EXCLUDED_COMMITTEES, item["id"])
            self.assertEqual(session["committee"], row["committee"], item["id"])
            voices = [voice for voice in petitions.load_chair_voices(session) if voice[0] == row["voiceIndex"]]
            self.assertEqual(len(voices), 1, item["id"])
            head = petitions.title_key(petitions.nfkc(item["title"]))[:petitions.MINUTES_TITLE_HEAD]
            self.assertEqual(petitions.minutes_voice_index(item, head, item["branch"], voices), row["voiceIndex"], item["id"])

    def test_公式の採決日で結んだ行は同日同名の会議で案件は公式ページのみ(self) -> None:
        sessions: dict[str, dict] = {}
        known = {}
        for item in self.items:
            for row in item["committees"]:
                if row.get("basis") != petitions.BASIS_OFFICIAL_DATE:
                    continue
                if row["yearId"] not in known:
                    known[row["yearId"]] = {s["id"]: s for s in petitions.load_committee_sessions(row["yearId"])}
                session = known[row["yearId"]][row["sessionId"]]
                self.assertEqual(item["history"], [], item["id"])
                self.assertNotIn("voiceIndex", row, item["id"])
                self.assertEqual(session["committee"], row["committee"], item["id"])
                self.assertEqual(session["dateIso"], petitions.official_date_iso(item["official"]["committeeVoteDate"]), item["id"])
                self.assertIn(row["committee"], item["committeeNames"], item["id"])
                sessions[item["id"]] = session
        self.assertGreater(len(sessions), 8)

    def test_議題名で結べていた案件の行は変わらない(self) -> None:
        for item in self.items:
            topic_rows = [row for row in item["committees"] if not row.get("basis")]
            if topic_rows:
                self.assertEqual(len(topic_rows), len(item["committees"]), item["id"])  # 議題名の行と発言・日付の行が混ざらない

    def test_委員会名の一覧に発言から結んだ委員会も入る(self) -> None:
        for item, row in self.rows():
            self.assertIn(row["committee"], item["committeeNames"], item["id"])


class CommitteeNameFallbackTest(unittest.TestCase):
    """公式ページの略称が議題名の番号から作る表で決まらないときは、収録した全委員会の名前から探す。"""

    KNOWN = {"行財政改革特別委員会": "行財政改革特別委員会"}
    ALL = {name: name for name in ("行財政改革特別委員会", "ＳＤＧｓ推進・行財政改革特別委員会",
                                   "まちづくり・公共交通推進特別委員会", "建設委員会")}

    def official(self, committee: str) -> list[dict]:
        return [{"era": "令和", "eraYear": 8, "kind": "請願", "number": 9, "branch": None, "title": "路線バスに関する請願",
                 "committee": committee, "committeeVoteDate": "令和8年11月6日", "committeeResult": "不採択"}]

    def test_表に無い略称は全委員会の名前から1つに決める(self) -> None:
        self.assertEqual(petitions.committee_name("まちづくり・公共交通", self.KNOWN, self.ALL),
                         "まちづくり・公共交通推進特別委員会")

    def test_表で決まる略称は全委員会の名前で曖昧にしない(self) -> None:
        self.assertEqual(petitions.committee_name("行革", self.KNOWN, self.ALL), "行財政改革特別委員会")

    def test_全委員会でも決まらなければ略称のまま(self) -> None:
        self.assertEqual(petitions.committee_name("行革", {}, self.ALL), "行革委員会")

    def test_台帳の付託先と画面用の名前が正式名になる(self) -> None:
        seen: list[str] = []

        def lookup(item: dict, referred: str) -> list[dict]:
            seen.append(referred)
            return []

        item, = petitions.build_items([], [], self.official("まちづくり・公共交通"), official_lookup=lookup,
                                      all_committees=self.ALL)
        self.assertEqual(seen, ["まちづくり・公共交通推進特別委員会"])
        self.assertEqual(item["committeeNames"], ["まちづくり・公共交通推進特別委員会"])
        self.assertEqual(item["official"]["committeeName"], "まちづくり・公共交通推進特別委員会")

    def test_略称に委員会を付ければ正しい名前には画面用の名前を足さない(self) -> None:
        item, = petitions.build_items([], [], self.official("建設"), all_committees=self.ALL)
        self.assertNotIn("committeeName", item["official"])


class MinutesHeadingTest(unittest.TestCase):
    """議事の見出しに番号と件名があり、直後の委員長の発言がその案件を名指しして審査に入る会議。"""

    LINE = "────────────────────"
    ITEM = {"kind": "陳情", "number": 24, "branch": None, "acceptedYear": "平成13年", "title": "2002年度教育予算編成に関する陳情",
            "yearIds": ["h13"], "history": [{"meetingId": "h13-4t"}], "status": "審議終了"}
    HEADING = "報告事項を終了します。" + LINE + "３．請願・陳情審査 (1) 平成１３年度陳情第２４号 二〇〇二年度教育予算編成に関する陳情"
    INTRO = "請願・陳情審査に移ります。(1)の二〇〇二年度教育予算編成に関する陳情を議題に供します。"

    def run_for(self, heading: str = None, intro: str = None, item: dict = None, committee: str = "文教委員会") -> list[dict]:
        voices = [(55, "藤田委員長", heading or self.HEADING), (56, "藤田委員長", intro or self.INTRO)]
        session = {"id": "h13-20011106-9", "committee": committee, "date": "2001年11月6日", "dateIso": "2001-11-06",
                   "status": "正式会議録", "hasFullText": True}
        return petitions.minutes_references(item or self.ITEM, lambda year_id: [session], lambda s: voices)

    def test_直後の発言が件名を告げて議題に供せば結ぶ(self) -> None:
        self.assertEqual([(r["basis"], r["voiceIndex"]) for r in self.run_for()], [(petitions.BASIS_MINUTES_HEADING, 56)])

    def test_見出しの項番で一括議題にした案件も結ぶ(self) -> None:
        item = {**self.ITEM, "kind": "請願", "number": 1, "acceptedYear": "平成31年", "title": "羽田空港の増便とルート変更計画に関する請願"}
        heading = (self.LINE + "２ 請願・陳情審査 (1) 平成３０年請願第１７号 区が低空飛行ルート撤回を要請する請願 "
                   "(5) 平成３１年請願第 １号 羽田空港の増便とル ート変更計画に関する請願")
        intro = "(1)、(2)、(5)及び(14)の４件を一括議題に供します。"
        self.assertEqual([r["voiceIndex"] for r in self.run_for(heading, intro, item)], [56])
        self.assertEqual(self.run_for(heading, "(1)、(2)の２件を一括議題に供します。", item), [])

    def test_枝番をのと読み上げる発言も件名で結ぶ(self) -> None:
        item = {**self.ITEM, "kind": "請願", "number": 14, "branch": "2", "acceptedYear": "平成17年",
                "title": "一人一人の子どもたちが大切にされる品川区を求める請願"}
        heading = self.LINE + "２ 請願・陳情審査 平成１７年請願第１４－２号 一人一人の子どもたちが大切にされる品川区を求める請願"
        intro = "平成１７年請願第１４の２号、一人一人の子どもたちが大切にされる品川区を求める請願を議題に供します。"
        self.assertEqual([r["voiceIndex"] for r in self.run_for(heading, intro, item)], [56])

    def test_項番だけの名指しは一括議題でなければ結ばない(self) -> None:
        self.assertEqual(self.run_for(intro="(1)の説明を求めます。"), [])

    def test_直後の発言が別の案件なら結ばない(self) -> None:
        self.assertEqual(self.run_for(intro="(2)の学校給食の充実に関する陳情を議題に供します。"), [])

    def test_直後の発言に審査の言葉が無ければ結ばない(self) -> None:
        self.assertEqual(self.run_for(intro="二〇〇二年度教育予算編成に関する陳情は次回にします。"), [])

    def test_受理年が違う見出しは結ばない(self) -> None:
        self.assertEqual(self.run_for(heading=self.HEADING.replace("１３年度", "１２年度")), [])

    def test_見出しの番号に別の件名が付いていれば結ばない(self) -> None:
        self.assertEqual(self.run_for(heading=self.HEADING.replace("二〇〇二年度教育予算編成", "学校給食の充実")), [])

    def test_決算特別委員会は結ばない(self) -> None:
        self.assertEqual(self.run_for(committee="決算特別委員会"), [])

    def test_他の規則で結べる案件には使わない(self) -> None:
        sessions = [{"id": f"h13-{day}-9", "committee": "文教委員会", "date": day, "dateIso": day, "status": "正式会議録",
                     "hasFullText": True} for day in ("2001-11-06", "2001-12-04")]
        voices = {sessions[0]["id"]: [(55, "藤田委員長", self.HEADING), (56, "藤田委員長", self.INTRO)],
                  sessions[1]["id"]: [(3, "藤田委員長", "平成１３年陳情第２４号、2002年度教育予算編成に関する陳情を議題に供します。")]}
        rows = petitions.minutes_references(self.ITEM, lambda year_id: sessions, lambda s: voices[s["id"]])
        self.assertEqual([r["basis"] for r in rows], [petitions.BASIS_MINUTES_INTRO])


class GeneratedMinutesHeadingTest(unittest.TestCase):
    """台帳に書き出した、見出しから結んだ行が、会議録の実際の発言と合っている。"""

    def test_見出しから結んだ行は会議録で確かめられる(self) -> None:
        text = (petitions.DATA / "petitions.js").read_text(encoding="utf-8")
        items = [json.loads(line.strip().rstrip(",")) for line in text.splitlines() if line.startswith('    {"id":"p-')]
        linked = []
        for item in items:
            for row in item["committees"]:
                if row.get("basis") != petitions.BASIS_MINUTES_HEADING:
                    continue
                session = {s["id"]: s for s in petitions.load_committee_sessions(row["yearId"])}[row["sessionId"]]
                self.assertEqual(petitions.minutes_heading_voice_index(item, item.get("branch"), petitions.load_chair_voices(session)),
                                 row["voiceIndex"], item["id"])
                linked.append(item["id"])
        self.assertEqual(sorted(linked), ["p-h13-c24", "p-h14-s2", "p-h16-s13", "p-h17-s14-2", "p-h31-c4", "p-h31-s1", "p-h31-s4"])


class ReferenceNoteTest(unittest.TestCase):
    """参考送付は審査自体が無いので、注記で「審査経過は未収録」と言わない。"""

    def notes(self, **extra: object) -> list[str]:
        official = [{"era": "令和", "eraYear": 8, "kind": "陳情", "number": 5, "branch": None, "title": "米の価格に関する陳情", **extra}]
        item, = petitions.build_items([], [], official)
        return item["notes"]

    def test_参考送付の注記は収録元だけを述べる(self) -> None:
        self.assertEqual(self.notes(reference=True, note="総務委員会へ参考送付"), ["この案件は公式ページの一覧から収録しています。"])

    def test_付託された案件の注記は審査経過が未収録と述べる(self) -> None:
        self.assertEqual(self.notes(committee="総務"),
                         ["この案件は公式ページの一覧から収録しています。定例会ごとの審査経過は未収録です。"])


class OfficialDateTest(unittest.TestCase):
    """公式ページだけで審査経過のない案件は、公式の委員会採決日と同じ日の同名の委員会に結ぶ。"""

    ITEM = {"kind": "陳情", "number": 34, "branch": None, "acceptedYear": "令和8年", "title": "認可保育園の増設を求める陳情",
            "history": [], "status": "審議終了",
            "official": {"committee": "厚生", "committeeVoteDate": "令和8年9月24日", "plenaryVoteDate": "令和8年10月23日"}}

    def session(self, session_id: str = "r08-20260924-6", committee: str = "厚生委員会", full: bool = True) -> dict:
        return {"id": session_id, "committee": committee, "date": "2026年9月24日", "dateIso": "2026-09-24",
                "status": "正式会議録", "hasFullText": full}

    def run_for(self, item=None, referred: str = "厚生委員会", sessions=None, voices=()) -> list[dict]:
        sessions = [self.session()] if sessions is None else sessions
        return petitions.official_date_references(
            item or self.ITEM, referred, lambda iso, year_id=None: [s for s in sessions if s["dateIso"] == iso],
            lambda session: list(voices), lambda session: "r08")

    def test_採決日の和暦を日付にする(self) -> None:
        self.assertEqual(petitions.official_date_iso("令和8年9月24日"), "2026-09-24")
        self.assertEqual(petitions.official_date_iso("令和元年10月1日"), "2019-10-01")
        self.assertEqual(petitions.official_date_iso("平成30年8月24日"), "2018-08-24")
        self.assertIsNone(petitions.official_date_iso(""))
        self.assertIsNone(petitions.official_date_iso(None))

    def test_同日同名の委員会に結び根拠は日付(self) -> None:
        rows = self.run_for()
        self.assertEqual(len(rows), 1)
        row = rows[0]
        self.assertEqual((row["sessionId"], row["committee"], row["topicId"], row["exchanges"], row["yearId"]),
                         ("r08-20260924-6", "厚生委員会", "", 0, "r08"))
        self.assertEqual(row["basis"], petitions.BASIS_OFFICIAL_DATE)
        self.assertNotIn("voiceIndex", row)

    def test_会議録の発言で番号と件名が確かめられれば発言の根拠にする(self) -> None:
        voices = [(12, "石田委員長", "それでは、令和8年陳情第34号、認可保育園の増設を求める陳情を採決いたします。")]
        row = self.run_for(voices=voices)[0]
        self.assertEqual((row["basis"], row["voiceIndex"]), (petitions.BASIS_MINUTES_INTRO, 12))

    def test_委員会名が違えば結ばない(self) -> None:
        self.assertEqual(self.run_for(referred="建設委員会"), [])

    def test_同じ日に同名の会議が複数あれば結ばない(self) -> None:
        self.assertEqual(self.run_for(sessions=[self.session(), self.session("r08-20260924-7")]), [])

    def test_採決日が無ければ結ばない(self) -> None:
        item = {**self.ITEM, "official": {"committee": "厚生", "committeeVoteDate": ""}}
        self.assertEqual(self.run_for(item), [])

    def test_参考送付は結ばない(self) -> None:
        self.assertEqual(self.run_for({**self.ITEM, "status": "参考送付"}), [])

    def test_定例会ごとの審査経過がある案件には使わない(self) -> None:
        self.assertEqual(self.run_for({**self.ITEM, "history": [{"meetingId": "r08-3t"}]}), [])

    def test_台帳に組み込まれる(self) -> None:
        official = [{"era": "令和", "eraYear": 8, "kind": "陳情", "number": 34, "branch": None, "title": self.ITEM["title"],
                     "committee": "厚生", "committeeVoteDate": "令和8年9月24日", "plenaryVoteDate": "令和8年10月23日",
                     "plenaryResult": "不採択", "committeeResult": "不採択"}]
        rows = petitions.official_date_references(self.ITEM, "厚生委員会", lambda iso, year_id=None: [self.session()],
                                                  lambda session: [], lambda session: "r08")
        items = petitions.build_items([], [], official, official_lookup=lambda item, referred: rows)
        self.assertEqual([c["basis"] for c in items[0]["committees"]], [petitions.BASIS_OFFICIAL_DATE])
        self.assertEqual((items[0]["exchangeCount"], items[0]["committeeNames"]), (0, ["厚生委員会"]))


class OwnMinutesLinksTest(unittest.TestCase):
    """会議録のリンクは案件ごと、定例会で共通なのは公式資料だけ。"""

    def test_minutes_links_stay_with_their_own_petition(self) -> None:
        meta = next(year for year in petitions.load_site()["years"] if year["id"] == "h13")
        records, _ = petitions.normalize_records(meta, petitions.load_year(meta))
        records = [record for record in records if record["meetingId"] == "h13-4t"]

        meetings = petitions.build_meetings(records)
        self.assertEqual([link for link in meetings["h13-4t"]["links"] if link["type"] == "minutes"], [])

        items = {item["id"]: item for item in petitions.build_items(records, [], [])}
        links = items["p-h13-c24"]["history"][0]["links"]
        self.assertEqual([link["label"] for link in links], ["2001年11月6日の文教委員会の会議録"])

    def test_common_official_link_remains_on_the_meeting(self) -> None:
        official = {"type": "official", "label": "公式資料を見る", "url": "https://example.test/a"}
        minutes = {"type": "minutes", "label": "会議録", "url": "https://example.test/m"}
        record = {"yearId": "r08", "yearLabel": "令和8年", "meetingId": "r08-1t", "meetingName": "第1回",
                  "meetingOrder": 0, "links": [official, minutes]}
        self.assertEqual(petitions.build_meetings([record])["r08-1t"]["links"], [official])

    def test_generated_data_keeps_minutes_links_per_petition(self) -> None:
        text = petitions.OUT_PATH.read_text(encoding="utf-8")
        meetings = json.loads(text.split("  meetings: ", 1)[1].split(",\n  items: [", 1)[0])
        self.assertFalse([link for m in meetings.values() for link in m["links"] if link["type"] == "minutes"])
        item = next(line for line in text.splitlines() if '"id":"p-h13-c24"' in line)
        history = json.loads(item.strip().rstrip(","))["history"]
        self.assertEqual([link["label"] for link in history[0]["links"]], ["2001年11月6日の文教委員会の会議録"])
