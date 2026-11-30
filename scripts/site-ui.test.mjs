import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// 本番と同じデータ（ナビの分類・免責文）で確かめる
const siteContext = { window: {} };
runInNewContext(readFileSync(new URL('../data/site.js', import.meta.url), 'utf8'), siteContext);
const { site } = siteContext.window.SHINAGAWA_DB;

/** @param {string} file @returns {{nav: string, footer: {textContent: string}}} site-nav.js を指定ページとして動かした結果 */
function renderNav(file) {
  const nav = { html: '', set innerHTML(value) { this.html = value; }, querySelector: () => null };
  const footer = { textContent: '' };
  const document = {
    querySelectorAll(selector) {
      if (selector === '[data-site-nav]') return [nav];
      if (selector === '[data-site-footer]') return [footer];
      return [];
    },
    getElementById: () => null,
    addEventListener() {}
  };
  runInNewContext(readFileSync(new URL('../site-nav.js', import.meta.url), 'utf8'), {
    window: { SHINAGAWA_DB: { site }, location: { pathname: `/db/${file}`, hash: '' }, addEventListener() {} },
    document, decodeURIComponent, console
  });
  return { nav: nav.html, footer };
}

test('バーに無いページでも、ナビに現在地が出る', () => {
  for (const [file, label] of [['data-status.html', 'データ収録状況'], ['open-data.html', 'CSV・JSONダウンロード']]) {
    const { nav } = renderNav(file);
    const utility = nav.split('site-nav__utility')[1].split('</ul>')[0];
    assert.match(utility, new RegExp(`aria-current="page">${label}<`), file);
  }
});

test('バーにある分類のページは、分類に現在地の印が付く', () => {
  const { nav } = renderNav('gian.html');
  assert.equal((nav.match(/data-current-group/g) || []).length, 1);
  assert.doesNotMatch(nav.split('site-nav__utility')[1].split('</ul>')[0], /aria-current/);
});

test('フッターはトップと同じ免責文になる', () => {
  for (const file of ['index.html', 'gian.html', 'rekishi.html']) {
    assert.equal(renderNav(file).footer.textContent, `${site.siteName} — ${site.disclaimer}`);
  }
});

/** @returns {object} civic-ui.js の公開関数 */
function loadCivicUi() {
  const window = {
    SHINAGAWA_CIVIC_CONTENT: { readings: [['議案', 'ぎあん']] },
    SHINAGAWA_CIVIC: { normalize: value => String(value) }
  };
  runInNewContext(readFileSync(new URL('../civic-ui.js', import.meta.url), 'utf8'), { window, console });
  return window.SHINAGAWA_CIVIC_UI;
}

test('20件を超える一覧は、残りを「もっと見る」に畳む', () => {
  const ui = loadCivicUi();
  const short = ui.list(Array.from({ length: 20 }, (_, i) => `項目${i}`));
  assert.doesNotMatch(short, /<details/);
  const long = ui.list(Array.from({ length: 23 }, (_, i) => `項目${i}`));
  const [head, rest] = long.split('<details');
  assert.equal((head.match(/<li>/g) || []).length, 20);
  assert.match(rest, /<summary>もっと見る（残り3件）<\/summary>/);
  assert.equal((rest.match(/<li>/g) || []).length, 3);
});

test('絞り込みの要約は、選んだ条件だけを並べる', () => {
  const ui = loadCivicUi();
  const field = (label, value, text) => ({ label, value, text });
  assert.equal(ui.filterSummary([field('暦年', '2026', '令和8年'), field('会議', '', 'すべての会議'), field('件名', '予算', '予算')]),
    '暦年: 令和8年／件名: 予算');
  assert.equal(ui.filterSummary([field('会議', '', 'すべての会議')]), '条件なし');
});

test('全ページのインラインスクリプトが構文として正しい', async () => {
  // 一括の書き換えで引用符が入れ子になると、そのページの描画がまるごと止まる（年表で実際に起きた）
  const { readdirSync } = await import('node:fs');
  const root = new URL('../', import.meta.url);
  for (const name of readdirSync(root).filter(file => file.endsWith('.html'))) {
    const html = readFileSync(new URL(name, root), 'utf8');
    for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => new Function(code), name);
    }
  }
});
