import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

/** @param {string|null} saved @param {boolean} blocked @param {string} readyState @returns {object} */
function load(saved = null, blocked = false, readyState = 'complete') {
  const handlers = {};
  const inputs = [];
  const note = {};
  const controls = {};
  const wrapper = {
    set innerHTML(html) {
      for (const match of html.matchAll(/value="([^"]+)" data-a11y-setting="([^"]+)"/g)) {
        inputs.push({ value: match[1], dataset: { a11ySetting: match[2] } });
      }
    },
    querySelector(selector) {
      if (selector === '.a11y-storage-note') return note;
      return controls[selector] ||= { addEventListener: (type, fn) => { handlers[selector + type] = fn; } };
    },
    addEventListener: (type, fn) => { handlers[type] = fn; }
  };
  const document = {
    documentElement: { dataset: {} }, readyState,
    querySelector: () => null, querySelectorAll: () => inputs,
    createElement: () => wrapper, body: { appendChild() {} },
    addEventListener: (type, fn) => { handlers[type] = fn; }
  };
  const warnings = [];
  runInNewContext(readFileSync(new URL('../site-a11y.js', import.meta.url), 'utf8'), {
    document, console: { warn: (...args) => warnings.push(args) },
    localStorage: {
      getItem() { if (blocked) throw new Error('保存禁止'); return saved; },
      setItem(key, value) { if (blocked) throw new Error('保存禁止'); saved = value; }
    }
  });
  return { document, inputs, handlers, note, warnings, saved: () => saved };
}

test('初期状態と旧設定では標準配色を維持する', () => {
  for (const saved of [null, '{"fontSize":"large","contrast":"high"}']) {
    const app = load(saved);
    assert.equal(app.document.documentElement.dataset.colorTheme, 'normal');
    assert.ok(app.inputs.find(i => i.dataset.a11ySetting === 'colorTheme' && i.value === 'normal').checked);
    if (saved) assert.equal(app.document.documentElement.dataset.contrast, 'high');
  }
});

test('配色の変更・再読込・リセットと他の設定の併用', () => {
  for (const value of ['warm', 'cool', 'teal', 'public-blue']) {
    const app = load('{"fontSize":"large","contrast":"high","motion":"reduced"}');
    const input = app.inputs.find(i => i.value === value && i.dataset.a11ySetting === 'colorTheme');
    assert.ok(input);
    app.handlers.change({ target: { closest: () => input } });
    assert.equal(app.document.documentElement.dataset.colorTheme, value);
    const restored = load(app.saved());
    assert.equal(restored.document.documentElement.dataset.colorTheme, value);
    assert.equal(restored.document.documentElement.dataset.fontSize, 'large');
    assert.equal(restored.document.documentElement.dataset.contrast, 'high');
    assert.equal(restored.document.documentElement.dataset.motion, 'reduced');
    const contrast = restored.inputs.find(i => i.dataset.a11ySetting === 'contrast' && i.value === 'normal');
    restored.handlers.change({ target: { closest: () => contrast } });
    assert.equal(restored.document.documentElement.dataset.colorTheme, value);
    restored.handlers['.a11y-resetclick']();
    assert.equal(restored.document.documentElement.dataset.colorTheme, 'normal');
    assert.equal(restored.document.documentElement.dataset.contrast, 'normal');
  }
});

test('本文の描画前に保存済み配色を反映し、配色の末尾に新しい選択肢を表示する', () => {
  const saved = '{"colorTheme":"public-blue","contrast":"high"}';
  const app = load(saved, false, 'loading');
  assert.equal(app.document.documentElement.dataset.colorTheme, 'public-blue');
  assert.equal(app.document.documentElement.dataset.contrast, 'high');
  assert.equal(app.saved(), saved);
  assert.equal(app.inputs.length, 0);
  app.handlers.DOMContentLoaded();
  const themes = app.inputs.filter(i => i.dataset.a11ySetting === 'colorTheme');
  assert.deepEqual(themes.map(i => i.value), ['normal', 'warm', 'cool', 'teal', 'public-blue']);
  assert.ok(themes.at(-1).checked);
});

test('不正な保存値でも標準で開ける', () => {
  for (const saved of ['null', '{', '{"colorTheme":"unknown"}']) {
    assert.equal(load(saved).document.documentElement.dataset.colorTheme, 'normal');
  }
});

test('保存禁止でも変更でき、保存できない旨を表示する', () => {
  const app = load(null, true);
  const input = app.inputs.find(i => i.value === 'warm');
  assert.ok(input);
  app.handlers.change({ target: { closest: () => input } });
  assert.equal(app.document.documentElement.dataset.colorTheme, 'warm');
  assert.match(app.note.textContent, /保存できません/);
  assert.ok(app.warnings.length > 0);
});

test('公共デザイン・ブルーと詳しさ・ふりがなを初回描画から併用できる', () => {
  const saved = '{"colorTheme":"public-blue","reading":"easy","furigana":"on"}';
  const app = load(saved, false, 'loading');
  const { dataset } = app.document.documentElement;
  assert.equal(dataset.colorTheme, 'public-blue');
  assert.equal(dataset.reading, 'easy');
  assert.equal(dataset.furigana, 'on');
  assert.equal(app.saved(), saved);
  app.handlers.DOMContentLoaded();
  const detail = app.inputs.find(i => i.dataset.a11ySetting === 'reading' && i.value === 'detail');
  app.handlers.change({ target: { closest: () => detail } });
  assert.equal(dataset.colorTheme, 'public-blue');
  assert.equal(dataset.reading, 'detail');
  assert.equal(dataset.furigana, 'on');
  const restored = load(app.saved());
  assert.equal(restored.document.documentElement.dataset.reading, 'detail');
  assert.equal(restored.document.documentElement.dataset.furigana, 'on');
  restored.handlers['.a11y-resetclick']();
  assert.equal(restored.document.documentElement.dataset.reading, 'standard');
  assert.equal(restored.document.documentElement.dataset.furigana, 'off');
});

/** リポジトリ直下のファイルを読む @param {string} name @returns {string} */
const readRoot = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

test('文字を大きくしても、イベントの月送りの列は画面からはみ出さず折り返す', () => {
  const rule = readRoot('events.html').match(/\.month-bar \{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /flex-wrap: wrap/);
});

test('文字を大きくした狭い画面では、交際費の表の区分名を折り返す', () => {
  const css = readRoot('kosaihi.css');
  const narrow = css.slice(css.indexOf('@media (max-width: 720px) {\n  .doc-link'));
  for (const size of ['large', 'xlarge']) {
    assert.ok(narrow.includes(`html[data-font-size="${size}"] .kosaihi-table tbody th`), size);
  }
  assert.match(narrow, /tbody th \{ min-width: 3\.5em; white-space: normal; \}/);
  // 標準の文字サイズでは、区分名を1行のまま保つ
  assert.match(css, /\.kosaihi-table tbody th \{ font-weight: 400; white-space: nowrap; \}/);
});

test('ふりがなの設定欄は、付くのが一部の画面と用語だけであることを説明する', () => {
  const group = readRoot('site-a11y.js').match(/<legend>ふりがな<\/legend>[\s\S]*?<\/fieldset>/)?.[0] ?? '';
  assert.match(group, /<p class="a11y-note">議案と請願・陳情の詳しい画面などで、一部の用語に付きます。<\/p>/);
});

test('リンクは太字にせず、周りの太さに従う。押せることは下線で伝える', () => {
  // 全リンクを太字にすると、表のセルや出典の一覧まで青・太字・下線の3重になり、
  // どれが主役か分からなくなる（議案ページは文字の約6割が太字だった）。
  // 見出しの中のリンクは見出しの太さ、ナビ・ピル・タブは部品側で太さを持つ。
  const base = readRoot('site-base.css');
  const rule = base.match(/\na \{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /font-weight: inherit;/);
  assert.doesNotMatch(rule, /text-decoration: none/, '下線を消さない（色だけに頼らない）');
  assert.match(rule, /text-underline-offset/);
  // 枠のある部品は、太字のまま保つ（選挙ページの a.pill など、部品側に太さの指定が無いもの）
  assert.match(base, /a\.pill \{ font-weight: 700; \}/);
});
