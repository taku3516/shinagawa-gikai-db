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

/** @returns {{ui: object, root: object, select: object}} 折りたたみを確かめる最小のDOM（暦年と会議の2つの選択欄＋入力2つ） */
function filterFixture(narrow = true) {
  const textNode = text => ({ nodeType: 3, textContent: text });
  const makeSelect = (value, options) => {
    const select = { tagName: 'SELECT', value, options };
    Object.defineProperty(select, 'selectedOptions', { get: () => options.filter(o => o.value === select.value) });
    return select;
  };
  const year = makeSelect('2026', [{ value: '2026', textContent: '令和8年' }]);
  const meeting = makeSelect('', [{ value: '', textContent: 'すべての会議' }]);
  const input = name => ({ tagName: 'INPUT', value: '', name });
  const label = (text, control) => ({ childNodes: [textNode(text), control], querySelector: () => control });
  const labels = [label('暦年 ', year), label('会議 ', meeting), label('種別 ', input('tag')), label('件名 ', input('q'))];
  let panel = null;
  const mediaListeners = [];
  const form = {
    querySelectorAll: selector => selector === 'label' ? labels : labels.map(l => l.querySelector()),
    closest: () => panel,
    before: node => { panel = node; },
    addEventListener() {}
  };
  const element = tag => ({ tag, children: [], textContent: '', append(...nodes) { this.children.push(...nodes); } });
  const window = {
    SHINAGAWA_CIVIC_CONTENT: { readings: [['議案', 'ぎあん']] },
    SHINAGAWA_CIVIC: { normalize: value => String(value) },
    matchMedia: () => ({ matches: narrow, addEventListener: (type, listener) => mediaListeners.push(listener) })
  };
  runInNewContext(readFileSync(new URL('../civic-ui.js', import.meta.url), 'utf8'),
    { window, console, document: { createElement: element } });
  const root = { querySelectorAll: () => [form] };
  return { ui: window.SHINAGAWA_CIVIC_UI, root, select: meeting, summary: () => panel.children[0].textContent, panel: () => panel, changeWidth: matches => mediaListeners.forEach(listener => listener({ matches })) };
}

test('選択肢があとから設定されても、次の描画で要約が追いつく', () => {
  const { ui, root, select, summary } = filterFixture();
  ui.collapseFilters(root);
  assert.equal(summary(), '絞り込み（暦年: 令和8年）');
  // 議案一覧は年データを読み込んでから会議の選択肢と初期値を入れる（change は起きない）
  select.options.push({ value: 'm1', textContent: '第1回定例会' });
  select.value = 'm1';
  ui.collapseFilters(root);
  assert.equal(summary(), '絞り込み（暦年: 令和8年／会議: 第1回定例会）');
  // 暦年を変えて会議の選択が外れたときも、古い条件を残さない
  select.value = '';
  ui.collapseFilters(root);
  assert.equal(summary(), '絞り込み（暦年: 令和8年）');
});

test('絞り込みは画面の広さにかかわらず、閉じた状態で始める（結果が最初の画面に入るように）', () => {
  // 年・会議・種別・政策分野が選択肢の形（ピル）で並ぶと、パソコン幅でも最初の画面が絞り込みで埋まる
  for (const narrow of [true, false]) {
    const { ui, root, panel } = filterFixture(narrow);
    ui.collapseFilters(root);
    assert.equal(panel().open, false, narrow ? 'スマートフォン幅' : 'パソコン幅');
  }
});

test('画面幅が変わっても、利用者が開いた・閉じた状態を勝手に変えない', () => {
  const { ui, root, panel, changeWidth } = filterFixture(true);
  ui.collapseFilters(root);
  // 端末の回転などでパソコン幅になっても、閉じたままにする（結果を押し下げない）
  changeWidth(false);
  assert.equal(panel().open, false);
  // 利用者が開いたものは、幅が変わっても閉じない
  panel().open = true;
  changeWidth(true);
  assert.equal(panel().open, true);
});

test('トップの検索欄は横断検索が読み取る q に検索語を渡す', () => {
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const form = home.match(/<form\b[^>]*action="kensaku\.html"[^>]*>[\s\S]*?<\/form>/)?.[0];
  assert.ok(form, 'トップに横断検索フォームが必要');
  assert.match(form, /method="get"/i);
  assert.match(form, /<input\b[^>]*type="search"[^>]*name="q"/);
  assert.match(form, /<button\b[^>]*type="submit"/);
});

test('ローカルで開いても記号や空白を含む検索語をそのまま渡す', () => {
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const query = '給食 & アレルギー+#';
  let submit;
  const form = {
    action: 'file:///資料/kensaku.html',
    elements: { q: { value: query } },
    addEventListener(type, handler) { if (type === 'submit') submit = handler; }
  };
  const location = { protocol: 'file:', assign(url) { this.href = url; } };
  const script = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .find(([, code]) => code.includes('.home-search'));
  assert.ok(script, 'ローカル検索の送信処理が必要');
  runInNewContext(script[1], { URL, location, document: { querySelector: () => form } });
  let prevented = false;
  submit({ preventDefault() { prevented = true; } });
  assert.ok(prevented);
  const target = new URL(location.href);
  assert.equal(decodeURI(target.pathname), '/資料/kensaku.html');
  assert.equal(target.searchParams.get('q'), query);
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
