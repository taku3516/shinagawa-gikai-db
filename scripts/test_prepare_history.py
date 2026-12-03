"""prepare_history.py の議案一覧の読み取りの検査。

公式の議案一覧のHTMLは、行の開きタグ <tr> が抜けていることがある（令和元年第2回・
令和4年第1回・第3回など）。ブラウザは行を補って表示するが、Python の html.parser は
補わないため、その行の議案が台帳から落ちていた。
"""

from __future__ import annotations

import importlib.util
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))

HAS_BS4 = importlib.util.find_spec("bs4") is not None
if HAS_BS4:
    import build_history_supplements  # noqa: E402
    import prepare_history  # noqa: E402

TABLE = """
<div class="entry-content">
<h4>（1）条例</h4>
<table>
<thead><tr><th>番号</th><th>議案名</th><th>内容等</th><th>結果</th></tr></thead>
<tbody>
<tr>
<td class="gnum">第71号<br />議案</td>
<td class="gianmei">職員の勤務時間、休日、休暇等に関する条例の一部を改正する条例（<a href="https://example.invalid/r04_03t_71.pdf">.pdf.23KB</a>）</td>
<td class="naiyo">地方公務員法の改正に伴い、規定を整備する。</td>
<td class="kekka">原案可決</td>
</tr>
<td class="gnum">第72号<br />議案</td>
<td class="gianmei">職員の育児休業等に関する条例の一部を改正する条例（<a href="https://example.invalid/r04_03t_72.pdf">.pdf.25KB</a>）</td>
<td class="naiyo">職員の定年引上げ等に伴い、規定を整備する。</td>
<td class="kekka">原案可決</td>
</tr>
<tr>
<td class="gnum">第73号<br />議案</td>
<td class="gianmei">職員の給与に関する条例の一部を改正する条例</td>
<td class="naiyo">給与を改める。</td>
<td class="kekka">原案可決</td>
</tr>
</tbody>
</table>
</div>
"""


@unittest.skipUnless(HAS_BS4, "beautifulsoup4 が無い環境では議案一覧の読み取りを試さない")
class TitleCellTest(unittest.TestCase):
    def title(self, cell: str) -> str:
        soup = prepare_history.clean_soup(f"<table><tr><td>{cell}</td></tr></table>")
        return prepare_history.text_without_document_suffix(soup.select_one("td"))

    def test_資料が2つ並ぶ件名欄は最初の資料の題名だけを取る(self) -> None:
        # 令和2年第3回臨時会の第99号議案。議案本体と「区長の意見」が並ぶ
        cell = ('<a href="R203_99_2.doc">羽田新飛行経路の運用の賛否を問う品川区民投票条例(.doc.41KB)</a></p>'
                '<p style="padding-top:20px;"><a href="R203_99_02_2.doc">区長の意見(.doc.37KB)</a></p>')
        self.assertEqual(self.title(cell), "羽田新飛行経路の運用の賛否を問う品川区民投票条例")

    def test_題名がリンクの外と中の両方の形を読む(self) -> None:
        # 令和5年以降は題名がリンクの外、平成29年〜令和元年は題名ごとリンクの中
        self.assertEqual(self.title('職員の給与に関する条例（<a href="a.pdf">.pdf.23KB</a>/<a href="a.docx">.docx.27KB</a>）'),
                         "職員の給与に関する条例")
        self.assertEqual(self.title('<a href="a.pdf">品川区手数料条例の一部を改正する条例(.pdf.19KB)</a>'),
                         "品川区手数料条例の一部を改正する条例")
        self.assertEqual(self.title("資料の無い議案"), "資料の無い議案")


@unittest.skipUnless(HAS_BS4, "beautifulsoup4 が無い環境では議案一覧の読み取りを試さない")
class MissingRowTagTest(unittest.TestCase):
    def test_開きタグの抜けた行も議案として読む(self) -> None:
        bills, _ = prepare_history.parse_proposals_and_petitions(TABLE, "https://example.invalid/r04_03t1", "r04-3t")
        self.assertEqual([bill["number"] for bill in bills], ["第71号 議案", "第72号 議案", "第73号 議案"])
        seventy_two = bills[1]
        self.assertEqual(seventy_two["title"], "第72号 議案 職員の育児休業等に関する条例の一部を改正する条例")
        self.assertEqual(seventy_two["result"], "原案可決")
        self.assertEqual(seventy_two["links"][1]["url"], "https://example.invalid/r04_03t_72.pdf")

    def test_番号欄の議と案の間の空白は詰める(self) -> None:
        # 令和3年第1回臨時会の議員提出第2号議案は「議　　案」と全角空白が入っていて落ちていた
        table = """<h3>議員提案</h3><table><thead><tr><th>番号</th><th>議案名</th><th>内容等</th><th>結果</th></tr></thead>
        <tr><td class="gnum">議員提出<br />第2号<br />議　　案</td>
        <td class="gianmei"><a href="https://example.invalid/R301_02.pdf">候補者の推薦について(.pdf.20KB)</a></td>
        <td class="naiyou">候補者に推薦することに決定した。</td><td>原案可決</td></tr></table>"""
        bills, _ = prepare_history.parse_proposals_and_petitions(table, "u", "r03-1r")
        self.assertEqual([(bill["number"], bill["proposer"]) for bill in bills], [("議員提出 第2号 議案", "議員提出")])

    def test_予算欄の余分な閉じタグで結果欄を失わない(self) -> None:
        html = """<div class="entry-content"><h4>予算議案</h4><table><thead>
        <tr><th>番号</th><th>議案名</th><th>内容等</th><th>結果</th></tr></thead>
        <tr><td>第87号 議案</td><td>一般会計補正予算</td>
        <td class="naiyo"><ol><li><span>55,707千円追加</span></div></ol></td>
        <td class="kekka">原案可決</td></tr></table></div>"""
        bills, _ = prepare_history.parse_proposals_and_petitions(html, "u", "r06-4t")
        self.assertEqual([(bill["summary"], bill["result"]) for bill in bills],
                         [("55,707千円追加", "原案可決")])

    def test_開きタグのある表は変わらない(self) -> None:
        intact = TABLE.replace("</tr>\n<td class=\"gnum\">第72号", "</tr>\n<tr>\n<td class=\"gnum\">第72号")
        self.assertEqual(prepare_history.parse_proposals_and_petitions(intact, "u", "r04-3t")[0],
                         prepare_history.parse_proposals_and_petitions(TABLE, "u", "r04-3t")[0])


@unittest.skipUnless(HAS_BS4, "beautifulsoup4 が無い環境では公式一覧の収集を試さない")
class EraTransitionTest(unittest.TestCase):
    def test_平成31年第1回定例会の議案と請願を2019年の台帳に取り込む(self) -> None:
        official_url = prepare_history.COUNCIL_BASE + "h31_01/h31_01t"
        page = TABLE.replace("</div>", """
        <table>
        <thead><tr><th>付託委員会</th><th>請願・陳情件名</th><th>受理番号</th><th>結果</th></tr></thead>
        <tbody><tr><td>厚生委員会</td><td>審査対象の請願</td><td>平成31年 請願第1号</td><td>採択</td></tr></tbody>
        </table></div>""")
        self.assertEqual(len(prepare_history.parse_proposals_and_petitions(page, official_url, "r01-1t")[1]), 1)

        def fetch_only_first_session(urls: list[str], refresh: bool) -> tuple[str, str]:
            if official_url in urls:
                return page, official_url
            raise OSError("検査対象外のページ")

        with patch.object(prepare_history, "fetch_first", side_effect=fetch_only_first_session) as fetch, \
             patch.object(prepare_history, "minutes_index", return_value={}):
            payload, queue = prepare_history.prepare_year("r01")
        self.assertIn([official_url + "2"], [call.args[0] for call in fetch.call_args_list])

        self.assertEqual(len(payload["bills"]), 3)
        self.assertEqual({bill["meetingId"] for bill in payload["bills"]}, {"r01-1t"})
        self.assertEqual(payload["meetings"]["r01-1t"]["officialBillsUrl"], official_url)
        self.assertEqual(len(payload["petitions"]), 1)
        petition = payload["petitions"][0]
        self.assertEqual((petition["meetingId"], petition["number"], petition["result"]),
                         ("r01-1t", "平成31年 請願第1号", "採択"))
        self.assertEqual(petition["title"], "審査対象の請願")
        self.assertEqual(petition["links"][0]["url"], official_url)
        self.assertEqual(queue, [])

    def test_正式会議録の発言位置を持つ質問は原文への案内で追補できる(self) -> None:
        meeting = {"id": "r01-1t"}
        question = {"meetingId": "r01-1t", "memberId": "x-watabe-shigeru", "topics": ["区政について"],
                    "fullText": {"sessionId": "r01-20190220-honkaigi", "voiceIndex": 8}}
        item = dict(question, yearId="r01", summaryStatus="transcript", qaSummaries=[],
                    minutesUrl=f"{prepare_history.MINUTES_BASE}?Template=document&Id=530#one")
        official = {"meetings": {"r01-1t": {"bills": [], "petitions": [], "questions": [item]}}}
        current = {"meetings": [meeting], "questions": [question]}
        validate = build_history_supplements.validate_year
        self.assertEqual(validate("r01", official, [item], current), [])
        self.assertTrue(validate("r01", official, [dict(item, summaryStatus="pending")], current))
        self.assertTrue(validate("r01", official, [dict(item, minutesUrl="")], current))
        self.assertTrue(validate("r01", official, [item], dict(current, questions=[dict(question, fullText={})])))


if __name__ == "__main__":
    unittest.main()
