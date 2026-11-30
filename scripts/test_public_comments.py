#!/usr/bin/env python3
"""品川区のパブリックコメント（意見募集・結果公表）ページから事実を取り出す処理を確かめる。

取り出すのは案件番号・件名・募集期間・応募者数・意見件数・資料のリンク・担当課。
「区の考え方」などの本文は転載しない（リンクで公式ページへ案内する）。
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import unittest

import public_comments

BASE = "https://www.city.shinagawa.tokyo.jp/kusei/kohokocho/1006648/1006650/1006661/1006676.html"

# 結果公表ページ（2024-012 品川区こども計画）の骨格
RESULT_PAGE = """<html><body>
<a href="#">お問い合わせ</a><p>チャット</p>
<div id="tmp_contents">
<h1>2024-012「品川区こども計画」に関する結果公表</h1>
<p>ページID：1006676</p><p>更新日：2026年10月1日</p>
<p>「品川区こども計画」の作成に当たり、計画案に対する意見募集を行ったところ、31人の方から95件のご意見をいただきました。</p>
<h2>募集期間</h2><p>令和7年2月1日(土曜日)から令和7年2月21日(金曜日)まで</p>
<h2>意見応募状況</h2><p>応募者数　31人</p><p>意見件数　95件</p>
<p><a href="../../../../../_res/projects/default_project/_page_/001/006/676/20250501160413_1.pdf">ご意見と区の考え方 （PDF 519.5 KB）</a></p>
<p><a href="../../../../../_res/projects/default_project/_page_/001/006/676/20250501160413_2.pdf">品川区こども計画 （PDF 18.3 MB）</a></p>
<p><a href="../../../../../_res/projects/default_project/_page_/001/006/676/20250501160413_1.docx">【読み上げ原稿】品川区こども計画 （Word 175.7 KB）</a></p>
<p><a href="../../../../../kusei/other.html">関連ページ</a></p>
</div>
<div id="tmp_inquiry"><h2>お問い合わせ</h2><p>子ども育成課 子ども育成係</p><p>〒140-8715 品川区広町2-1-36</p></div>
</body></html>"""

# 募集中ページ（開始日は掲載日、募集期間は終了日だけ）
OPEN_PAGE = """<html><body><div id="tmp_contents">
<h1>2026-005「品川区福祉オンブズマン制度(素案)」に対する意見募集</h1>
<p>更新日：2026年11月15日</p>
<p>令和8年11月15日掲載「品川区福祉オンブズマン制度（素案）」に関する意見募集を行います。</p>
<p>区民の皆さんから頂いたご意見を踏まえ、令和9年3月中旬頃に結果を公表する予定です。</p>
<p><a href="../../../../../../_res/projects/default_project/_page_/001/012/243/publiccommet-2026-005-1.pdf">品川区福祉オンブズマン制度（素案） （PDF 410.9 KB）</a></p>
<h2>募集期間</h2><p>令和8年12月15日(火曜日)まで</p>
<p><a href="https://www.city.shinagawa.tokyo.jp/cgi-bin/enquetes/7ec23d69">意見投稿フォーム</a></p>
</div>
<div><h2>お問い合わせ</h2><p>福祉計画課 施設担当</p></div>
</body></html>"""

# 一覧ページ（年度別）の骨格
INDEX_PAGE = """<ul>
<li><a href="../../../../kusei/kohokocho/1006648/1006650/1006661/1006676.html">2024-012「品川区こども計画」に関する結果公表</a></li>
<li><a href="../../../../kusei/kohokocho/1006648/1006650/1006661/index.html">令和6年度</a></li>
<li><a href="../../../../kusei/kohokocho/1006648/1006650/1006717/1006734.html">2019-007　第二期品川区子ども・子育て支援事業計画(素案)に関する結果公表</a></li>
</ul>"""


class WarekiTest(unittest.TestCase):
    def test_reiwa_and_gannen(self) -> None:
        self.assertEqual(public_comments.wareki_to_iso("令和7年2月1日"), "2025-02-01")
        self.assertEqual(public_comments.wareki_to_iso("令和元年11月21日"), "2019-11-21")
        self.assertEqual(public_comments.wareki_to_iso("平成31年4月1日"), "2019-04-01")
        self.assertIsNone(public_comments.wareki_to_iso("日付なし"))


class IndexTest(unittest.TestCase):
    def test_lists_only_item_pages(self) -> None:
        links = public_comments.parse_index(INDEX_PAGE, "https://www.city.shinagawa.tokyo.jp/kusei/kohokocho/1006648/1006650/1006661/index.html")
        self.assertEqual([item["id"] for item in links], ["2024-012", "2019-007"])
        self.assertTrue(links[0]["url"].endswith("/1006661/1006676.html"))


class DetailTest(unittest.TestCase):
    def test_result_page(self) -> None:
        item = public_comments.parse_detail(RESULT_PAGE, BASE)
        self.assertEqual(item["id"], "2024-012")
        self.assertEqual(item["fiscalYear"], 2024)
        self.assertEqual(item["title"], "品川区こども計画")
        self.assertEqual(item["status"], "result")
        self.assertEqual((item["start"], item["end"]), ("2025-02-01", "2025-02-21"))
        self.assertEqual((item["applicants"], item["opinions"]), (31, 95))
        self.assertEqual(item["department"], "子ども育成課 子ども育成係")
        self.assertEqual(item["updatedAt"], "2026-10-01")
        # 資料はPDF・Wordだけ。ラベルからファイルサイズの注記を外す
        self.assertEqual([doc["label"] for doc in item["documents"]],
                         ["ご意見と区の考え方", "品川区こども計画", "【読み上げ原稿】品川区こども計画"])
        self.assertEqual(item["documents"][0]["kind"], "PDF")
        self.assertTrue(item["documents"][0]["url"].startswith("https://www.city.shinagawa.tokyo.jp/_res/"))

    def test_open_page(self) -> None:
        item = public_comments.parse_detail(OPEN_PAGE, BASE)
        self.assertEqual(item["status"], "open")
        self.assertEqual(item["title"], "品川区福祉オンブズマン制度(素案)")
        self.assertEqual((item["start"], item["end"]), ("2026-11-15", "2026-12-15"))
        self.assertIsNone(item["applicants"])
        self.assertEqual(item["resultPlanned"], "令和9年3月中旬頃")
        self.assertEqual(item["department"], "福祉計画課 施設担当")

    def test_page_without_inquiry_block(self) -> None:
        # 2026-004 は末尾の「お問い合わせ」欄がなく、上部メニューにだけ同じ語がある
        page = """<title>2026-004「第12次品川区交通安全計画（素案）」に対する意見募集｜品川区公式ウェブサイト</title>
<ul><li><a href="#">お問い合わせ</a></li></ul>
<h1>2026-004「第12次品川区交通安全計画（素案）」に対する意見募集</h1>
<p>ページID：1009856</p>
<p>令和8年8月1日掲載「第12次品川区交通安全計画（素案）」に関する意見募集を行いました。</p>
<p>区民の皆さんから頂いたご意見を踏まえ、令和8年12月頃結果を公表する予定です。</p>
<h2>募集期間</h2><p>令和8年8月31日(月曜日)まで</p>"""
        item = public_comments.parse_detail(page, BASE)
        self.assertEqual(item["id"], "2026-004")
        self.assertEqual(item["title"], "第12次品川区交通安全計画（素案）")
        self.assertEqual((item["start"], item["end"]), ("2026-08-01", "2026-08-31"))
        self.assertEqual(item["resultPlanned"], "令和8年12月頃")
        self.assertIsNone(item["department"])

    def test_tilde_period_and_zero_counts(self) -> None:
        page = RESULT_PAGE.replace("令和7年2月1日(土曜日)から令和7年2月21日(金曜日)まで", "令和6年12月1日（日曜日）～令和6年12月27日（金曜日)")
        page = page.replace("応募者数　31人", "応募者数　0人").replace("意見件数　95件", "意見件数　0件")
        item = public_comments.parse_detail(page, BASE)
        self.assertEqual((item["start"], item["end"]), ("2024-12-01", "2024-12-27"))
        self.assertEqual((item["applicants"], item["opinions"]), (0, 0))

    def test_old_style_title_without_brackets(self) -> None:
        page = RESULT_PAGE.replace("2024-012「品川区こども計画」に関する結果公表", "2019-007　第二期品川区子ども・子育て支援事業計画(素案)に関する結果公表")
        item = public_comments.parse_detail(page, BASE)
        self.assertEqual(item["id"], "2019-007")
        self.assertEqual(item["title"], "第二期品川区子ども・子育て支援事業計画(素案)")


OLD_BASE = "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-zyouhoukoukai/kuseizyoho-zyouhoukoukai-pabukome/20211125155803.html"

# 2022年度までの旧サイトの結果公表ページ（2021-001 第11次品川区交通安全計画）の骨格。
# 更新日は和暦で、資料名の注記は「(&nbsp;、155.8&nbsp;KB)」（PDFの文字は画像だった）
OLD_RESULT_PAGE = """<div id="breadCrumbTop"><p><a href="./index.html">パブリックコメント</a> &gt; 2021-001「第11次品川区交通安全計画」に関する結果公表</p></div>
<div class="shadowbox font_l" id="contents-detail">
<h2>2021-001「第11次品川区交通安全計画」に関する結果公表</h2>
<p class="update"> 更新日：令和3年12月11日 </p>
<div class="text1"><p>1 募集期間</p> <p> 令和3年8月2日（月）から令和3年8月31日（火）まで</p>
<p>4 意見応募状況</p> <p> 応募者数 12人</p> <p> 意見件数 23件</p></div>
<ul class="pdf"><li><a href="../../../../contentshozon2021/kunokanngaekata211211.pdf" target="_blank">ご意見と区の考え方(&nbsp;、155.8&nbsp;KB)</a><br/></li></ul>
<ul class="pdf"><li><a href="../../../../contentshozon2021/koutuannzennkeikaku.pdf" target="_blank">第11次品川区交通安全計画(&nbsp;、6,142.5&nbsp;KB)</a><br/></li></ul>
<div class="contact"><h5>お問い合わせ</h5><p><p>土木管理課交通安全係<br />〒140-8715 品川区広町2-1-36</p></p></div>
</div>"""


class OldSiteDetailTest(unittest.TestCase):
    """旧サイトの案件ページ（区のサイトからは消え、Web Archive の保存版だけが残る）も同じ形に読む。"""

    def setUp(self) -> None:
        self.item = public_comments.parse_detail(OLD_RESULT_PAGE, OLD_BASE)

    def test_reads_the_same_facts(self) -> None:
        self.assertEqual((self.item["id"], self.item["title"], self.item["status"]), ("2021-001", "第11次品川区交通安全計画", "result"))
        self.assertEqual((self.item["start"], self.item["end"]), ("2021-08-02", "2021-08-31"))
        self.assertEqual((self.item["applicants"], self.item["opinions"]), (12, 23))
        self.assertEqual(self.item["department"], "土木管理課交通安全係")

    def test_wareki_updated_date(self) -> None:
        self.assertEqual(self.item["updatedAt"], "2021-12-11")

    def test_old_size_note_is_removed_from_labels(self) -> None:
        self.assertEqual([doc["label"] for doc in self.item["documents"]], ["ご意見と区の考え方", "第11次品川区交通安全計画"])
        self.assertEqual(self.item["documents"][0]["url"], "https://www.city.shinagawa.tokyo.jp/contentshozon2021/kunokanngaekata211211.pdf")


class SplitTitleTest(unittest.TestCase):
    def test_title_containing_ni_kansuru_is_kept(self) -> None:
        # 件名そのものに「に関する」を含む案件は、末尾の「に関する結果公表」だけを外す
        self.assertEqual(public_comments.split_title("2015-001 地方税の賦課及び徴収に関する事務の特定個人情報保護評価書（案）に関する結果公表"),
                         ("2015-001", "地方税の賦課及び徴収に関する事務の特定個人情報保護評価書（案）"))
        self.assertEqual(public_comments.split_title("2019-007　第二期品川区子ども・子育て支援事業計画(素案)に関する結果公表"),
                         ("2019-007", "第二期品川区子ども・子育て支援事業計画(素案)"))
        self.assertEqual(public_comments.split_title("2018-002品川区空き家等対策計画"), ("2018-002", "品川区空き家等対策計画"))


class HeiseiPageTest(unittest.TestCase):
    """平成の旧ページは、見出しに「結果公表」が無いものや、問い合わせ欄に庁舎の階と住所が続くものがある。"""

    def test_result_page_without_result_in_heading(self) -> None:
        # 2018-002 は見出しが「2018-002品川区空き家等対策計画」だけだが、応募者数・意見件数を載せた結果公表
        page = OLD_RESULT_PAGE.replace("2021-001「第11次品川区交通安全計画」に関する結果公表", "2018-002品川区空き家等対策計画")
        item = public_comments.parse_detail(page, OLD_BASE)
        self.assertEqual((item["id"], item["title"], item["status"]), ("2018-002", "品川区空き家等対策計画", "result"))

    def test_department_without_floor_and_address(self) -> None:
        page = OLD_RESULT_PAGE.replace("土木管理課交通安全係<br />〒140-8715 品川区広町2-1-36",
                                       "環境課（本庁舎6階） 〒140-8715　品川区広町2-1-36　電話：03-5742-6749")
        self.assertEqual(public_comments.parse_detail(page, OLD_BASE)["department"], "環境課")
        page = OLD_RESULT_PAGE.replace("土木管理課交通安全係", "住宅課空き家対策担当（本庁舎6階）")
        self.assertEqual(public_comments.parse_detail(page, OLD_BASE)["department"], "住宅課空き家対策担当")
        page = OLD_RESULT_PAGE.replace("土木管理課交通安全係", "人権啓発課男女共同参画担当（きゅりあん3階　男女共同参画センター）")
        self.assertEqual(public_comments.parse_detail(page, OLD_BASE)["department"], "人権啓発課男女共同参画担当")


class ArchivedItemsTest(unittest.TestCase):
    """区のサイトから消えた年度の案件は保存版から作った別ファイルに持ち、毎週の取得で落とさない。"""

    def item(self, item_id: str, **extra: object) -> dict:
        return {"id": item_id, "status": "result", "title": item_id, **extra}

    def test_archived_items_are_kept_alongside_live_ones(self) -> None:
        merged = public_comments.merge_archived([self.item("2022-001"), self.item("2019-007")], [self.item("2021-001")])
        self.assertEqual([item["id"] for item in merged], ["2022-001", "2021-001", "2019-007"])

    def test_live_page_wins_when_the_same_id_is_still_published(self) -> None:
        # 区が過年度の案件を現行サイトへ載せ直したら、現行のページを優先する
        merged = public_comments.merge_archived([self.item("2021-001", title="現行")], [self.item("2021-001", title="保存版")])
        self.assertEqual([item["title"] for item in merged], ["現行"])

    def test_archived_file_is_loaded(self) -> None:
        archived = public_comments.load_archived()
        ids = [item["id"] for item in archived]
        # 旧サイトの年度一覧（平成25〜令和3年度。平成28年度は対象なし）から、案件ページの保存版がある34件
        self.assertEqual(len(ids), 34)
        self.assertEqual((ids[0], ids[-1]), ("2021-005", "2013-001"))
        self.assertEqual(sorted(ids, reverse=True), ids)
        self.assertEqual({item["fiscalYear"] for item in archived}, {2013, 2017, 2018, 2019, 2020, 2021})
        for item in archived:
            # 案件ページは保存版へ案内し、元のURLと保存日を残す
            self.assertTrue(item["url"].startswith("https://web.archive.org/web/"), item["url"])
            self.assertTrue(item["url"].endswith(item["archive"]["original"]))
            self.assertRegex(item["archive"]["capturedAt"], r"^\d{4}-\d{2}-\d{2}$")
            for doc in item["documents"]:
                # 保存版のない資料はリンクを付けず、元のURLだけを残す
                self.assertTrue(doc["url"] is None or doc["url"].startswith("https://web.archive.org/web/"))
                self.assertTrue(doc["original"].startswith("https://www.city.shinagawa.tokyo.jp/"))


class ArchiveBuildTest(unittest.TestCase):
    """保存版から案件データを作る処理（scripts/public_comments_archive.py）。"""

    def test_points_the_item_and_documents_to_snapshots(self) -> None:
        import public_comments_archive as archive
        detail = public_comments.parse_detail(OLD_RESULT_PAGE, OLD_BASE)
        pdf = "https://www.city.shinagawa.tokyo.jp/contentshozon2021/koutuannzennkeikaku.pdf"
        item = archive.archived_item(detail, "20240621022203", {pdf: "20220101000000"})
        self.assertEqual(item["url"], "https://web.archive.org/web/20240621022203/" + OLD_BASE)
        self.assertEqual(item["archive"], {"original": OLD_BASE, "capturedAt": "2024-06-21"})
        self.assertEqual(item["documents"][0]["url"], None)
        self.assertEqual(item["documents"][1]["url"], "https://web.archive.org/web/20220101000000/" + pdf)
        self.assertEqual(item["documents"][1]["original"], pdf)


    def test_latest_ok_snapshot_from_cdx(self) -> None:
        import public_comments_archive as archive
        rows = "20220925012112 200\n20230205164905 200\n20230529113946 301\n"
        self.assertEqual(archive.latest_ok(rows), "20230205164905")
        self.assertIsNone(archive.latest_ok(""))

    def test_items_without_snapshot_are_listed_not_dropped_silently(self) -> None:
        # 平成26・27年度の12件は一覧の件名だけが残り、案件ページの保存版が無い
        missing = public_comments.load_archive_file()["missing"]
        self.assertEqual([item["id"] for item in missing],
                         [f"2015-00{n}" for n in range(5, 0, -1)] + [f"2014-00{n}" for n in range(7, 0, -1)])
        for item in missing:
            self.assertTrue(item["title"])
            self.assertTrue(item["listedIn"].startswith("https://web.archive.org/web/"))


class ArchiveProgressTest(unittest.TestCase):
    """保存版の取り込みは数分かかるので、案件を1件読むごとに進み具合を1行出す。"""

    def test_prints_one_line_per_item_as_it_goes(self) -> None:
        import contextlib
        import io
        import public_comments_archive as archive
        index = '<a href="./20211125155803.html">2021-001「第11次品川区交通安全計画」に関する結果公表</a>'
        pages = {OLD_BASE: OLD_RESULT_PAGE}
        original = (archive.SOURCES, archive.raw, archive.latest_snapshot)
        archive.SOURCES = [{"label": "令和3年度", "url": OLD_BASE.replace("20211125155803", "index0"), "snapshot": "20260811205844"}]
        archive.raw = lambda timestamp, url: pages.get(url, index)
        archive.latest_snapshot = lambda url: "20240621022203" if url == OLD_BASE else None
        stderr = io.StringIO()
        try:
            with contextlib.redirect_stderr(stderr):
                items, missing = archive.collect()
        finally:
            archive.SOURCES, archive.raw, archive.latest_snapshot = original
        self.assertEqual([item["id"] for item in items], ["2021-001"])
        lines = stderr.getvalue().splitlines()
        self.assertTrue(any(line.startswith("令和3年度") for line in lines), lines)
        self.assertTrue(any("2021-001" in line and "1/1" in line for line in lines), lines)


class ResultSeenTest(unittest.TestCase):
    """区のページには結果を公表した日が無い（更新日はサイト改修でそろって書き換わる）。
    当サイトが募集中から結果公表に変わったのを見つけた日を resultSeenAt として持つ。"""

    def item(self, status: str, **extra: object) -> dict:
        return {"id": "2026-005", "status": status, **extra}

    def test_records_the_day_a_result_first_appears(self) -> None:
        items = public_comments.carry_result_seen([self.item("result")], [self.item("open")], "2026-12-20")
        self.assertEqual(items[0]["resultSeenAt"], "2026-12-20")

    def test_keeps_the_first_day_on_later_runs(self) -> None:
        items = public_comments.carry_result_seen([self.item("result")], [self.item("result", resultSeenAt="2026-12-20")], "2027-01-10")
        self.assertEqual(items[0]["resultSeenAt"], "2026-12-20")

    def test_unknown_when_already_published_at_first_sight(self) -> None:
        # 初めて取得した時点で結果公表済みだった案件は、公表日が分からないので null のまま
        self.assertIsNone(public_comments.carry_result_seen([self.item("result")], [], "2026-12-20")[0]["resultSeenAt"])
        self.assertIsNone(public_comments.carry_result_seen([self.item("result")], None, "2026-12-20")[0]["resultSeenAt"])

    def test_open_items_have_no_result_date(self) -> None:
        self.assertIsNone(public_comments.carry_result_seen([self.item("open")], [self.item("open")], "2026-12-20")[0]["resultSeenAt"])


if __name__ == "__main__":
    unittest.main()
