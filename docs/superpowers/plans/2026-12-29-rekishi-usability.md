# 歴史ページを使いやすくする 実装計画

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans。このセッションで順に実装する。

**Goal:** 年表の絞り込みをURLで共有でき、開いた時代だけを描き、地区別ページのリンクが絞り込みを引き継ぐ。
**Architecture:** 画面に依存しない判断を `rekishi-nenpyo-state.js` に置き Node で検査する。URLの読み書きは `rekishi-map-links.js` を使い回す。
**Tech Stack:** 素の HTML/JS、`node --test`
**Spec:** docs/superpowers/specs/2026-12-29-rekishi-usability-design.md

## Global Constraints
- 外部ライブラリは増やさない。`file://` で開いても動く
- コメントは日本語、関数には型注釈(JSDoc)
- コミットは内容を要約して確認を取ってから。push しない

## Review Focus
- `#ev-…` で来たあとに絞り込みを変える → 絞り込みが勝手に解除されない(URLのハッシュを外す)
- 閉じた時代にある出来事への関連リンク → その時代を描いて開き、移動する
- 絞り込みで隠れた出来事へのリンク → 条件を外して表示し、URLからも条件を消す
- URLの不正な値(`?era=xxx&cert=yyy`)→ 「すべて」
- 「条件をリセット」→ URLの条件も消える

## Task 1: 状態の判断とテスト
**Files:** Create `rekishi-nenpyo-state.js`, `scripts/rekishi-nenpyo-state.test.mjs`; Modify `.github/workflows/pages.yml`, `.github/workflows/check-rekishi.yml`(node --test に追加)
**Produces:** `RekishiNenpyo.readFilters(search, {areas,categories,eras,certainties}) -> {q,area,category,era,certainty}` / `filterSearch(filters) -> string` / `isFiltering(filters) -> boolean` / `openEraIds(shownEraIds, filtering) -> Set<string>` / `defaultOpenEras(eraIds) -> string[]`
- [ ] テストを書き、失敗を確認 → 実装 → 成功を確認

## Task 2: 年表ページ
**Files:** Modify `rekishi-nenpyo.html`
- [ ] URL⇔入力欄の同期(`history.replaceState`)
- [ ] 開いた時代だけ中身を描く(`toggle` と `#ev-…`)
- [ ] ブラウザで Review Focus の5点を確認

## Task 3: 地区別ページのリンク
**Files:** Modify `rekishi-chiiki.html`, `docs/rekishi-plan.md`(§4 年表)
- [ ] 静的テストを追加して失敗を確認 → `filterSearch({area})` を付ける → 成功を確認
