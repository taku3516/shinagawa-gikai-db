"""全ページで共通部品（戻りリンク・フッター・注意書き・見出し・読み込み表示）がそろっているかを検査する。

ページごとに少しずつ違う書き方が増えると、ページを渡り歩いたときに「作りが雑」に
見える。見た目の定義は site-base.css などの共通CSSにだけ置き、各ページは
同じ部品を同じ書き方で使う、という約束をここで固定する。
"""
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

BACK_TO_TOP = '<a href="index.html">← 品川区議会DB トップへ</a>'
FOOTER = '<footer><div class="container" data-site-footer>'
# 会議録は委員会→議題→発言の本当の入れ子なので、H4・H5を残す
NESTED_HEADING_PAGES = {'kaigiroku.html'}


def site_pages() -> list[Path]:
    """共通ナビを持つページ（転送専用ページを除く）を返す。"""
    return [page for page in sorted(ROOT.glob('*.html'))
            if 'data-site-nav' in page.read_text(encoding='utf-8')]


def page_styles(html: str) -> str:
    """ページ内の <style> の中身だけを返す。"""
    return '\n'.join(re.findall(r'<style[^>]*>(.*?)</style>', html, flags=re.S))


class SharedPartsTests(unittest.TestCase):
    def test_child_pages_link_back_to_top_with_one_wording(self) -> None:
        for page in site_pages():
            if page.name == 'index.html':
                continue
            html = page.read_text(encoding='utf-8')
            with self.subTest(page=page.name):
                self.assertIn(f'<p class="breadcrumb">{BACK_TO_TOP}', html)
                self.assertNotIn('class="back"', html)

    def test_every_page_has_the_same_footer(self) -> None:
        for page in site_pages():
            html = page.read_text(encoding='utf-8')
            with self.subTest(page=page.name):
                self.assertEqual(html.count('<footer'), 1)
                self.assertIn(FOOTER, html)
                self.assertNotIn('footer-root', html)

    def test_notice_box_is_defined_only_in_shared_css(self) -> None:
        self.assertIn('.notice', (ROOT / 'site-base.css').read_text(encoding='utf-8'))
        for page in site_pages():
            with self.subTest(page=page.name):
                styles = page_styles(page.read_text(encoding='utf-8'))
                self.assertNotRegex(styles, r'(^|[\s,}])\.notice\s*\{')

    def test_page_styles_do_not_recolor_headings(self) -> None:
        for page in site_pages():
            with self.subTest(page=page.name):
                styles = page_styles(page.read_text(encoding='utf-8'))
                for rule in re.findall(r'[^{}]*\bh2\b[^{}]*\{[^}]*\}', styles):
                    self.assertNotIn('color', rule.split('{', 1)[1], rule.strip())

    def test_classed_headings_keep_the_shared_look(self) -> None:
        # 見出しの大きさ・色を h2 ではなくクラス（例: .sync-title）に書くと、上の検査をすり抜ける
        for page in site_pages():
            html = page.read_text(encoding='utf-8')
            styles = page_styles(html)
            classes = {name for attr in re.findall(r'<h2\b[^>]*\bclass="([^"$]+)"', html) for name in attr.split()}
            for name in classes:
                for body in re.findall(rf'(?:^|[\s,}}])\.{re.escape(name)}\s*\{{([^}}]*)\}}', styles):
                    with self.subTest(page=page.name, heading=name):
                        self.assertNotRegex(body, r'(^|[;\s])(color|font-size)\s*:')

    def test_selection_toggles_are_pills(self) -> None:
        # ニュースの「すべて／保存済み／非表示」、イベントの「カレンダー／一覧」も、
        # ほかのページと同じ .chips のピルにする
        for name in ('news.html', 'events.html'):
            html = (ROOT / name).read_text(encoding='utf-8')
            with self.subTest(page=name):
                self.assertIn('<div class="view-switch chips"', html)
                self.assertNotRegex(page_styles(html), r'\.view-button\s*\{')

    def test_long_names_wrap_instead_of_being_cut(self) -> None:
        # スマートフォンでは title の全文を見る手段が無いので、省略記号で切らずに折り返す
        styles = page_styles((ROOT / 'events.html').read_text(encoding='utf-8'))
        # 月の表の .chip（1行で省略）より後に書かれても負けないよう、.chip.long-chip で指定する
        rule = re.search(r'\.chip\.long-chip\s*\{([^}]*)\}', styles).group(1)
        self.assertIn('white-space: normal', rule)
        news = page_styles((ROOT / 'news.html').read_text(encoding='utf-8'))
        self.assertIn('grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)', news)

    def test_repeated_row_titles_are_h3_under_one_list_heading(self) -> None:
        # 一覧の各行（議案・議員・人物・検索結果・報告書・データ台帳）の名前は H3。
        # H2 のままだと何十個も並んで重く見え、見出しの階層も「行＝節」になってしまう。
        # 一覧の上には読み上げ用の H2 を1つ置き、H1→H2→H3 の順を保つ
        rows = {
            'civic-legislation.js': '<h3>${link(item.title, detailsUrl)}</h3>',
            'civic-services.js': '<h3>${link(label, url)}</h3>',
            'giin.html': '<h3>${esc(m.name)}</h3>',
            'rekishi-jinbutsu.html': '<h3>${esc(person.name)}</h3>',
            'kensaku.html': '<h3>${highlight(item.title, terms)}</h3>',
            'senkyo-shushi.html': '<h3>${esc(report.candidateName)}</h3>',
        }
        for name, row in rows.items():
            text = (ROOT / name).read_text(encoding='utf-8')
            with self.subTest(source=name):
                self.assertIn(row, text)
                self.assertIn('<h2 class="visually-hidden"', text)
        self.assertIn('.visually-hidden', (ROOT / 'site-base.css').read_text(encoding='utf-8'))
        # 人物の項目の中の「出典」などは、人物名（H3）の下のラベルにする
        self.assertNotRegex((ROOT / 'rekishi-jinbutsu.html').read_text(encoding='utf-8'), r'class="block"><h3>')

    def test_rekishi_top_has_no_recent_section(self) -> None:
        # 並びの基準が追加日ではなく確認日で、見出しと中身が合わないため置かない
        html = (ROOT / 'rekishi.html').read_text(encoding='utf-8')
        self.assertNotIn('最近追加した項目', html)
        self.assertNotIn('renderRecent', html)

    def test_rekishi_lists_are_flat_rows_not_cards(self) -> None:
        # 年表・人物・地名・地域は、1件ずつ「枠＋左の青線＋背景＋角丸」で囲むと
        # 何百件も並んで重く、AIが作った画面に見える。上に細い罫線だけの行にそろえる。
        # 見た目の定義は4ページで重複させず、rekishi.css にだけ置く
        pages = ['rekishi-nenpyo.html', 'rekishi-jinbutsu.html', 'rekishi-chimei.html', 'rekishi-chiiki.html',
                 'rekishi-shutten.html']
        css = (ROOT / 'rekishi.css').read_text(encoding='utf-8')
        accent_bar = r'border-(left|top|inline-start|block-start):\s*[3-9]px'
        self.assertNotRegex(css, accent_bar)
        self.assertIn('border-radius: 0', css)
        for name in pages:
            html = (ROOT / name).read_text(encoding='utf-8')
            with self.subTest(page=name):
                # 共通CSSの後・ページ内の <style> の前に読み込む（ページ側の指定が勝つ順）
                self.assertLess(html.index('href="site-a11y.css"'), html.index('href="rekishi.css"'))
                self.assertLess(html.index('href="rekishi.css"'), html.index('<style>'))
                self.assertNotRegex(page_styles(html), accent_bar)
                # 絞り込み欄・開閉の枠も、ページごとに持たない
                self.assertNotRegex(page_styles(html), r'\.filters\s*\{')
                self.assertNotRegex(page_styles(html), r'details\.(era|kind)\s*\{')

    def test_number_tiles_are_one_shared_ruled_row(self) -> None:
        # 数字タイル（上に青い太線の付いた箱）は、ページごとに作ると色も大きさも
        # ばらばらになり、大きな数字が並ぶだけで重く見える。上下の罫線で挟んだ
        # 1つの帯にして、見た目の定義は site-base.css にだけ置く
        base = (ROOT / 'site-base.css').read_text(encoding='utf-8')
        self.assertRegex(base, r'\.stats, \.stat-row, \.overview-grid \{[^}]*border-block: 1px solid var\(--c-border\)')
        self.assertRegex(base, r'\.stat, \.overview-card \{[^}]*border: 0; border-radius: 0; background: transparent')
        self.assertNotRegex(base, r'\.(stat|overview-card)[^{]*\{[^}]*border-top: *[3-9]px')
        pages = ['chokai-map', 'ikensho', 'kaigiroku', 'seigan', 'senkyo', 'rekishi',
                 'shitsumon-sonogo', 'seimu', 'seijishikin']
        for name in pages:
            styles = page_styles((ROOT / f'{name}.html').read_text(encoding='utf-8'))
            with self.subTest(page=name):
                # ページ側に、枠・背景・色の定義を持たない（余白や段数の上書きだけは可）
                self.assertNotRegex(styles, r'(^|\n)\s*\.(stat|overview-card)( [a-z]+)?\s*\{')
                self.assertNotRegex(styles, r'\.(stats|stat-row|overview-grid)\s*\{[^}]*(border|background)')

    def test_list_items_are_flat_ruled_rows_not_framed_panels(self) -> None:
        # ニュース・交際費の期間・政治資金収支報告・行政の年度は、1件ずつ枠・背景・
        # 角丸（左や上に青い太線）で囲むと、並ぶほど重くなる。上に細い罫線を引いた
        # 行にして、見た目の定義は site-base.css の1か所に置く。
        # 注意書き（.notice）は、サイト共通の「薄い青地に青の左線」を1種類だけ残す
        base = (ROOT / 'site-base.css').read_text(encoding='utf-8')
        rule = re.search(r'\.news-card, \.period, [^{]*\{([^}]*)\}', base)
        self.assertIsNotNone(rule)
        self.assertIn('border-top: 1px solid var(--c-rule)', rule.group(1))
        self.assertIn('border-radius: 0', rule.group(1))
        self.assertIn('background: transparent', rule.group(1))
        items = {'kosaihi.css': ['period'], 'news.html': ['news-card'],
                 'senkyo-shushi.html': ['report-card', 'difference-card'],
                 'gyosei.html': ['fy-card', 'about', 'amount', 'col-box']}
        for name, classes in items.items():
            text = (ROOT / name).read_text(encoding='utf-8')
            styles = text if name.endswith('.css') else page_styles(text)
            for cls in classes:
                with self.subTest(source=name, item=cls):
                    for found in re.finditer(r'(^|\n)\s*\.' + cls + r'\s*\{([^}]*)\}', styles):
                        body = found.group(2)
                        self.assertNotRegex(body, r'border(-left|-top)?:\s*[1-9]\w*\s+solid')
                        self.assertNotRegex(body, r'background:\s*var\(--c-(card|surface-sub)\)|background:\s*#fff')
                        self.assertNotIn('border-radius', body)
        # 行政の年度の小見出しは、左の青線で飾らない
        self.assertNotRegex(page_styles((ROOT / 'gyosei.html').read_text(encoding='utf-8')), r'\.fy-card h3 \{[^}]*border-left')

    def test_kaigiroku_is_flat_ruled_rows_not_nested_frames(self) -> None:
        # 会議録は「会議 → 資料種別 → 質疑・会議 → 全文」と開閉が入れ子になっていて、
        # それぞれが枠・背景・角丸で囲まれていた。入れ子の深さだけ枠が重なり、
        # 狭い画面では幅の4割が枠と余白で消えていた。上に細い罫線を引いた行にして、
        # 階層は罫線と字下げで示す。発言(.committee-voice)の左の細い罫線は、
        # 引用の約束として残す
        styles = page_styles((ROOT / 'kaigiroku.html').read_text(encoding='utf-8'))
        classes = ['year-summary', 'meeting-card', 'meeting-accordion', 'timeline-item', 'card',
                   'qa-summary', 'committee-session', 'committee-topic', 'committee-fulltext',
                   'committee-exchange', 'member-panel', 'member-item', 'record-section',
                   'committee-fulltext__source']
        for cls in classes:
            with self.subTest(item=cls):
                bodies = re.findall(r'(?:^|\n)\s*\.' + cls + r'\s*\{([^}]*)\}', styles)
                self.assertTrue(bodies, cls)
                for body in bodies:
                    self.assertNotRegex(body, r'border(-left)?:\s*\S+\s+solid')
                    self.assertNotRegex(body, r'border-top:\s*([2-9]|\d\d)\d*px')
                    self.assertNotRegex(body, r'background:\s*(var\(--c-(card|surface-sub)\)|#fff)')
                    self.assertNotRegex(body, r'border-radius:\s*[1-9]')
                    self.assertNotRegex(body, r'background:\s*var')
        self.assertNotRegex(styles, r'\.meeting-accordion\[open\]\s*\{[^}]*box-shadow')
        # 開閉の印は、青い四角の＋/−ではなく ▸/▾
        self.assertRegex(styles, r'\.meeting-accordion__icon::before \{ content: "▸"')
        self.assertRegex(styles, r'\.meeting-accordion\[open\] \.meeting-accordion__icon::before \{ content: "▾"')

    def test_ikensho_seijishikin_seigan_senkyo_are_flat_ruled_rows(self) -> None:
        # 意見書・政治資金・請願・選挙は、一覧の1件ごとに枠と青い左線（または上線）、
        # 開閉は青い四角の＋/−だった。ほかのページと同じ、上に細い罫線を引いた行にする
        pages = {
            'ikensho.html': ['year', 'item'],
            'seijishikin.html': ['source-guide', 'category-section', 'organization-card'],
            'seigan.html': ['about', 'about-box', 'petition', 'detail', 'committee-item'],
            'senkyo.html': ['reference-panel', 'election-card', 'table-wrap'],
        }
        for page, classes in pages.items():
            styles = page_styles((ROOT / page).read_text(encoding='utf-8'))
            for cls in classes:
                with self.subTest(page=page, item=cls):
                    bodies = re.findall(r'(?:^|\n)\s*(?:details|article|aside)?\.' + cls + r'\s*\{([^}]*)\}', styles)
                    self.assertTrue(bodies, cls)
                    for body in bodies:
                        self.assertNotRegex(body, r'border(-left)?:\s*\S+\s+solid')
                        self.assertNotRegex(body, r'border-top:\s*([2-9]|\d\d)\d*px')
                        self.assertNotRegex(body, r'border-radius:\s*[1-9]')
                        self.assertNotRegex(body, r'background:\s*(var\(--c-(card|surface-sub|fund-pale)\)|#fff)')
        ik = page_styles((ROOT / 'ikensho.html').read_text(encoding='utf-8'))
        self.assertRegex(ik, r'\.toggle::before \{ content:"▸"')
        sg = page_styles((ROOT / 'seijishikin.html').read_text(encoding='utf-8'))
        self.assertNotIn('content: "＋"', sg)
        sei = page_styles((ROOT / 'seigan.html').read_text(encoding='utf-8'))
        self.assertNotRegex(sei, r'\.detail h3 \{[^}]*border-left')

    def test_remaining_pages_are_flat_ruled_rows(self) -> None:
        # 質問・その後、会議、歴史トップ、行政と、共通の .card/.civic-card（データ状況・
        # 私の地域）に残っていた枠・青い左線・背景を、罫線の行にそろえる。
        # 答弁の引用(.quote)の左の細い罫線は、引用の約束として残す
        pages = {
            'shitsumon-sonogo.html': ['promise', 'method'],
            'kaigi.html': ['session-progress', 'meeting-head', 'block', 'timeline-item',
                           'card', 'questioner', 'qa'],
            'rekishi.html': ['card'],
            'gyosei.html': ['criterion'],
        }
        def check(text, cls, page):
            bodies = re.findall(r'(?:^|\n)\s*(?:details|article|aside)?\.' + cls + r'\s*(?:,[^{]*)?\{([^}]*)\}', text)
            self.assertTrue(bodies, (page, cls))
            for body in bodies:
                self.assertNotRegex(body, r'border(-left)?:\s*\S+\s+solid', (page, cls))
                self.assertNotRegex(body, r'border-top:\s*([2-9]|\d\d)\d*px', (page, cls))
                self.assertNotRegex(body, r'border-radius:\s*[1-9]', (page, cls))
                self.assertNotRegex(body, r'background:\s*(var\(--c-(card|surface-sub)\)|#fff)', (page, cls))
        for page, classes in pages.items():
            styles = page_styles((ROOT / page).read_text(encoding='utf-8'))
            for cls in classes:
                with self.subTest(page=page, item=cls):
                    check(styles, cls, page)
        base = (ROOT / 'site-base.css').read_text(encoding='utf-8')
        m = re.search(r'\n\.card,\s*\n\.civic-card \{([^}]*)\}', base)
        self.assertTrue(m)
        self.assertNotRegex(m.group(1), r'border:\s*\S+\s+solid')
        self.assertNotRegex(m.group(1), r'border-radius:\s*[1-9a-z]')
        self.assertNotRegex(m.group(1), r'background:\s*var\(--c-card\)')
        kg = page_styles((ROOT / 'kaigi.html').read_text(encoding='utf-8'))
        self.assertRegex(kg, r'\.toggle::before \{ content:"▸"')

    def test_search_results_fit_the_screen(self) -> None:
        # 列幅を指定しない grid は、結果の中の長い語1つで全行が画面より広がる（375pxで横スクロールが出ていた）
        styles = page_styles((ROOT / 'kensaku.html').read_text(encoding='utf-8'))
        self.assertRegex(styles, r'\.rows\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)')

    def test_headings_stop_at_h3(self) -> None:
        sources = [p for p in site_pages() if p.name not in NESTED_HEADING_PAGES]
        sources += sorted(ROOT.glob('civic-*.js')) + [ROOT / 'events-page.js', ROOT / 'kosaihi-page.js']
        for source in sources:
            with self.subTest(source=source.name):
                self.assertNotRegex(source.read_text(encoding='utf-8'), r'<h[45][\s>]')

    def test_loading_message_uses_shared_skeleton(self) -> None:
        for page in site_pages():
            html = page.read_text(encoding='utf-8')
            with self.subTest(page=page.name):
                self.assertNotIn('<p role="status">読み込み中です。</p>', html)
                if 'data-civic-page=' in html:
                    self.assertRegex(html, r'class="site-loading[" ]')

    def test_shared_behaviour(self) -> None:
        result = subprocess.run(['node', '--test', 'scripts/site-ui.test.mjs'], cwd=ROOT,
                                capture_output=True, text=True, check=False)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == '__main__':
    unittest.main()
