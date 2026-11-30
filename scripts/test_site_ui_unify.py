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
