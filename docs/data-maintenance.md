# データの更新方法

品川区議会DBのデータを取得・再生成するための保守手順です。自動実行される処理とGitHub Actionsでの手動実行は[自動更新とGitHub Actions](automation.md)を参照してください。

## 必要な環境

基本的な生成処理にはPython 3を使います。会議録PDFの取得・解析にはpopplerの`pdfinfo`と`pdftotext`が必要です。

```bash
# Ubuntu / Debian
sudo apt-get install poppler-utils

# macOS
brew install poppler
```

## 質問・答弁要約

本会議の代表・一般質問と委員会質疑の要約は、「何について質問したか」「何について答弁したか」が読み取れることを条件にしています。判定と整形は`scripts/qa_summary.py`に集約し、生成、修復、検査で同じ定義を使います。

```bash
python3 scripts/check_qa_summaries.py           # 検査。要修正が1件でもあれば終了コード1
python3 scripts/check_qa_summaries.py --details # 問題のある要約も表示
python3 scripts/repair_qa_summaries.py --write  # 機械的に直せるものを修復
```

書き方、品質基準、公開前の検査は[質問・答弁要約の作成ルール](qa-summary-rules.md)を参照してください。

## 委員会質疑

過去年の委員会データは、西暦年を指定して再生成します。

```bash
python3 scripts/prepare_committees.py --year 2025
```

これで抜粋（`data/<年>-committees-part-NN.js`）と会議録全文（`data/minutes/<年>/`）の両方を作り直します。全文を作るのは**正式会議録だけ**です。校正原稿PDFの会議は抜粋と公式PDFへのリンクのみになり、正式会議録が公開されてから作り直すと全文が付きます。

抜き出し方だけを直していて、全文に触れたくないときは`--skip-fulltext`を付けます。

```bash
python3 scripts/prepare_committees.py --year 2025 --skip-fulltext
```

全文ファイルは中身が変わらない限り書き換えません。抜き出し方を直して26年分を作り直しても、全文には差分が出ない設計です（[会議録全文の掲載設計](fulltext-minutes-plan.md)）。逆に「全文だけ作り直す」指定は用意していません。全文を足すときは抜粋側にも`hasFullText`と`voiceIndex`が要るためです。

### 本会議の会議録全文

本会議の全文は、委員会とは別のスクリプトで作ります。

```bash
python3 scripts/prepare_plenary_fulltext.py --year r06
```

これで全文（`data/minutes/<年>/<年>-YYYYMMDD-honkaigi.js`）と、質問者から原文への入口（`data/<年>-plenary-minutes.js`）を作り、`data/site.js`の`plenaryMinutes`を立てます。

**本会議の質問・答弁要約は作り直しません。** 要約は`scripts/out/history/qa_queue.json`から作っており、そこはリポジトリに入っていないため、ここで作り直すと人手で確かめた要約まで壊れます。全文への入口だけを重ねる形にしているのはこのためです（[会議録全文の掲載設計](fulltext-minutes-plan.md)）。

生成したら、抜粋・要約と全文が噛み合っているかを検査します。委員会と本会議の両方を見ます。

```bash
python3 scripts/check_minutes_fulltext.py --year 2025 --details
```

開発環境から会議録へ到達できない場合は、GitHub Actionsの「委員会質疑を会議録から作り直す」を実行してください。popplerと依存ライブラリの準備から、要約の検査、更新の保存までを行います。

## 発言者と議員の名寄せ

会議録を足したり抜粋を作り直したりしたあとは、発言者名と議員IDの対応表を作り直します。

```bash
python3 scripts/build_speaker_members.py
```

`data/speaker-members.js`（32 KB）を書き出します。索引層には触れません。判定に使うのは次の4つです。

1. **任期は`data/elections.js`の区議選当選記録から作る**（当選した選挙の日〜次の一般選挙の日）。人物台帳の`seenIn`は「発言を確認できた年」で在職年ではないので使いません。
2. **会議の日付で判定する。** 区議選は4月下旬で年度IDは暦年（令和7年＝2025年、1月の委員会が`r07`に入る）なので、年単位だと選挙のあった年に前後で入れ替わった議員を取り違えます。
3. **括弧の中身は名の先頭1文字**（石田（ち）→ちひろ、原（雅）→雅美）。漢字・かなのどちらでも書かれます。
4. **別名の姓でも引く**（阿久津委員＝あくつ広王、小芝＝こしば）。議員本人の届出表記が任期の途中で変わることがあります。

これで161,816件のうち99.56%が自動で解けます。残りは同姓が同時に在職していて括弧が付いていないもので、`scripts/speaker-overrides.tsv`に手で書きます（現在149行）。

```
2007-11-07	石田委員	hideo_ishida
```

判定は品川区議会の会議録検索システム「発言者でさがす」で行いました。同姓の候補それぞれで発言者検索をして、その会議（日付＋会議名）が一覧に出るかを見ます。

**発言者検索には実在しない人物項目が混じることがあります。** 「鈴木雄二」は4文書を返しますが、区議選の当選・落選記録のどこにもおらず、その項目が指す2005年の発言は本文で「共産党の鈴木ひろ子です」と本人が名乗っています。候補の誰にも当たらないときは、索引そのものを疑って本文と委員会構成を確かめてください。

状況の確認は次のコマンドです。

```bash
python3 scripts/check_speaker_resolution.py           # 解決率と未解決の一覧
python3 scripts/check_speaker_resolution.py --strict  # 未解決があれば失敗（CIはこちら）
```

上書き表は議員IDの打ち間違いと、その日に在職していない人を指す行で失敗します。**この検査に例外を作らないでください。** 一度「区議選の当選記録が無い議員は在職を確かめられないので通す」という緩和を入れたところ、上記の誤りがそのまま通りました。

## 本会議の質問・答弁

平成年の本会議要約は、平成の年数を指定して再生成します。

```bash
python3 scripts/build_heisei_year.py 20
```

GitHub Actionsの「本会議の質問・答弁を会議録から作り直す」でも実行できます。**委員会のローカル生成は西暦、本会議は平成年**を指定する点に注意してください。

平成30年〜令和7年の全件化・会議録要約と、平成13〜29年へ議案・請願陳情を追加する方法は[実装準備・監査手順](history-expansion.md)を参照してください。

## 意見書・決議等

品川区議会公式「意見書・決議等」ページの追加・更新を`data/resolutions.js`へ反映します。

```bash
python3 scripts/prepare_resolutions.py
```

## 品川区ニュース

### 関連ファイル

- `news.html` — ニュース一覧、タグ検索、保存済みニュースの表示
- `data/news-sources.json` — 地域語、タグ規則、RSS、RSSのない公式サイトの設定
- `data/news-items.js` — 収集済みニュース
- `scripts/collect_news.py` — 収集、重複排除、関連度判定、タグ付け
- `news-sync.js` / `data/firebase-config.js` — 希望者向けのGoogleログインと端末間同期。Git上では無効で、公開時に専用設定を注入
- `firebase/firestore.rules` — 利用者本人の同期領域だけを許可するルール

追加ライブラリなしで収集を試せます。

```bash
python3 scripts/collect_news.py
```

記事本文の転載を避けるため、保存する概要は最大240文字です。東京都公式RSSは再配信を伴う利用に事前申請が必要なため、設定には登録していますが無効にしています。

任意ログイン・同期を有効にする場合は[Firebase同期の設定手順](firebase-sync-setup.md)に沿って所有者設定を行います。未設定でもニュースページは動作します。

## イベントカレンダー

### 関連ファイル

- `events.html` / `events-page.js` — 月カレンダーと一覧、絞り込み、Googleカレンダーへの受け渡し
- `events-ics.js` — 絞り込んだ分をブラウザで `.ics` に組み立てる
- `data/events.js` — 収集済みイベント（`window.SHINAGAWA_EVENTS`）
- `scripts/collect_events.py` — 4つの収集元からの収集・重複統合
- `scripts/events_core.py` — 日付と時刻の読み取り、同一判定
- `scripts/events_ics.py` / `scripts/build_events_ics.py` — 購読用 `.ics` の書き出し
- `exports/shinagawa-events*.ics` — Googleカレンダーの「URLで追加」に貼る購読用ファイル。区議会の日程（本会議・委員会）の `exports/shinagawa-gikai.ics` は、会期の日程 `data/council-sessions.js`（本会議・予算決算特別委員会）と `data/events.js`（そのほかの委員会）から公開時に `scripts/build_civic_feeds.mjs` が作る。
- `scripts/council_times.py` — 委員会の開会時刻を会期の日程から付ける（下の「気をつけること」）

```bash
python3 scripts/collect_events.py       # 収集して data/events.js を更新
python3 scripts/build_events_ics.py     # exports/*.ics を書き出す
python3 scripts/collect_events.py --session-times-only  # 通信せず、委員会の開会時刻だけを付け直す
```

### 収集元と開催日の確度

同じ配列に入れていますが、開催日の確かさが3段階に分かれます。`confidence` で区別し、
画面では破線とただし書きで示します。

| confidence | 収集元 | 開催日の出どころ |
| --- | --- | --- |
| `official` | 品川区 イベントカレンダー（`https://www.city.shinagawa.tokyo.jp/event.js`） | 区が構造化して公開している開催日 |
| `published` | 区議会の各委員会、しながわ観光協会 | ページに明記された年月日 |
| `estimated` | 区のニュース（`data/news-items.js`） | 記事本文の「M月D日」から推定 |

区の `event.js` は `event_calendar.html` が読んでいる実データです。HTMLを解析せずに
開催日・会場・申込・締切まで取れます。形が変わったら `parse_city_calendar()` が例外で止まります。

### 気をつけること

- **期間ものを1日ずつ出さない。** 区のデータの `opendays` は期間も定期開催も1日ずつ展開済みで、
  259日続く催しもあります。`kikandays` のある催しは `periods` として持ち、`.ics` でもカレンダー表示でも
  1件にまとめます。1日ずつ出すと、1つの催しで予定表が埋まります。
- **ニュースから推定した日は「午後」の省略に弱い。** 「午後2時～4時」の4時は午後4時です
  （`events_core.parse_time_range`）。引き継がないと終了が開始より前になります。
- **`.ics` は2か所で作っています。** 購読用は `scripts/events_ics.py`、画面の保存は `events-ics.js`。
  出力が食い違うと同じ催しが二重に入るので、`scripts/events-ics.test.mjs` が
  Python側の出力と1バイト単位で突き合わせています。片方だけ直さないこと。
- **購読は止まったことが利用者から見えません。** Googleは数時間から1日おきに取りに来るだけなので、
  収集が止まってもカレンダーは古いまま残ります。`collect-events.yml` の失敗に気づける状態を保つこと。
- **委員会の開会時刻は会期の日程から付けています。** 委員会ページには時刻が載っていません。収集のときに
  `data/council-sessions.js` を読み、同じ日・同じ種類の委員会の行があるときだけ付けます（無い日は終日のまま）。
  会期の途中で日程が追加・変更されることがあるので、公式の日程の「※」の注記を見て `data/council-sessions.js` を直し、
  `--session-times-only` と `build_events_ics.py` を続けて実行します。実行しなくても、次の自動収集で付け直されます。
- **要約にURLを入れない。** 収集元が本文に古いURLを書いていることがあります
  （観光協会のページに区公式の旧URLが残っていました）。`events_core.summary_text()` が落とします。

### 配信先

ページとデータは Firebase Hosting から配信します（`scripts/build_news_app.py` の `FILES` と `PAGES`）。
ニュースの★と同じ仕組みに将来乗せられるようにするためです。
購読用の `.ics` は GitHub Pages 側の `exports/` に置きます。Googleが定期的に取りに来るため、
転送量に上限のある Firebase からは配りません。

## 請願・陳情

`sanpi.html`の「分析」タブは、`data/votes.js`から`civic.voteAnalysis`（`civic-data.js`）で毎回集計し、`civic-vote-analysis.js`が表示します。集計値は保存していないので、会期を追加すれば自動で反映されます。集計の定義（表決参加率・会派方針・全会一致率、除斥・議長・表決不参加・無所属の扱い）はページ上の「集計方法」と`scripts/vote-analysis.test.mjs`が正本です。定義を変えるときは、注記とテストを同時に直します。

`shitsumon-sonogo.html`は`data/promises.js`を読みます。答弁（予定・時期を述べた1文）は`node scripts/promise-candidates.mjs r05 r06 r07`で本会議の会議録全文から候補を拾い（`scripts/out/`に出力）、人が読んで選びます。引用は原文と一字一句同じにし、`followup`には区の公式資料で確かめた根拠だけを入れます（無ければ空＝「未確認」）。追加・更新したら`scripts/promises.test.mjs`が引用の一致・出典・質問位置を確かめます。

`seigan.html`は、年データに入っている定例会ごとの請願・陳情を受理番号で名寄せした`data/petitions.js`を読みます。年データや委員会データを更新したら、外部サイトへ接続せずに台帳を作り直せます。

```bash
python3 scripts/prepare_petitions.py
```

- 継続審査で複数の定例会にまたがる案件は1件にまとめ、定例会ごとの議決結果を審査経過として並べます。
- 委員会会議録の議題名に受理番号があるものを委員会審査として紐付けます。
- 平成30年・令和元年の一部にある列ずれは、番号として読み直し、議決結果を「未収録」として扱います。
- 受理年は、委員会会議録の議題名と件名が一致する場合だけ補います。確定できない内容は推測で補完しません。
- 件数、未確定案件、取り込めなかった行は[請願・陳情データの収録状況](petition-inventory.md)に記録します。

### 公式ページからの取得

付託委員会、受理年月日、議決結果は、公式の[請願・陳情の審議状況](https://gikai.city.shinagawa.tokyo.jp/katsudou/petition)から取得し、`data/petitions-official.js`へ保存します。

```bash
python3 scripts/fetch_petitions.py --write     # 取得結果を書き込む
python3 scripts/fetch_petitions.py --inspect   # ページ構造だけを確認する
python3 scripts/prepare_petitions.py           # 年データと突き合わせて台帳を再生成する
```

- 対象は平成27年〜令和8年です。
- 公式ページの表は、令和元年以降の「委員会審査」「本会議結果」の2列と、平成31年以前の「結果」1列の両方に対応します。
- 備考が「〇〇委員会へ参考送付」の案件は、付託も議決もされていないため結果を空欄にします。

## 政務活動費

品川区議会公式サイトで公開されている令和7〜3年度の収支一覧と会派・議員別資料から`data/seimu.js`を再生成します。

```bash
python3 scripts/prepare_seimu.py
```

## 議長交際費

品川区議会の「議長交際費の支出状況」から `data/gicho-kosaihi.js` を作り直す。最新年度のページと、そこから張られた過去年度のページ（`/about/role/spending/r7` など）を読む。

```bash
python3 scripts/prepare_gicho_kosaihi.py
```

- 区分別の行の和が合計行と合わない表があると止まる。公式の表の誤りなら黙って直さず、食い違いを記録してから扱いを決める
- 備考欄の `<br>` は項目の区切りにも折り返しにも使われる。「・」で始まる行がある欄では「・」の無い行を前の項目の続きとみなす
- 平成30年度〜令和2年度と平成22年度は区議会サイトから消えていて、国立国会図書館インターネット資料収集保存事業（WARP）の保存版にだけある。**WARP は robots.txt で `/web/`・`/search`・`/20…` の機械取得を禁じている**ので、スクリプトは WARP に通信しない。ブラウザで閲覧URL（`https://warp.ndl.go.jp/web/{日時}/{元のURL}`。一覧は `WARP_PAGES`）を開いて保存した HTML（`r2.html`・`r1.html`・`h30.html`・`h22.html`）を次で読み、結果を `data/gicho-kosaihi-archive.json` に持つ。ふだんの更新はこのファイルを合流させるだけで、WARP には触れない

```bash
python3 scripts/prepare_gicho_kosaihi.py --import-warp 保存したHTMLのフォルダ
```

- 平成22年度の表は書き方が古い（備考が1行ずつ別の行）。`parse_old_rows` が読み、区分名は現行と同じ「儀礼(お祝い)」「儀礼(香典等)」にそろえる。平成21年度以前は WARP にも見つかっていない

## 区長交際費

品川区の「区長交際費の支出状況」から `data/kucho-kosaihi.js` を作り直す。一覧ページから年度ページをたどり、月ごとの件数・金額の表と、月ごとの明細PDF（日・件名・金額）を読む。PDFごとに2秒あけるので、数分かかる。

```bash
python3 scripts/prepare_kucho_kosaihi.py
```

- 明細の和が、PDFの合計行と年度ページの月別表の両方と合わなければ止まる
- 明細PDFの列は文字の位置で分ける（件名が数字で始まっても日と混ざらない）
- 文字を取り出せないPDFは、スクリプト内の `TRANSCRIBED` に画像から書き写したものを使う（令和5年4月分・令和8年9月分）。新しく読めないPDFが出たら、画像を見て書き写し、同じ表に足す
- 平成29年度〜令和3年度は、旧区サイトの年度ページ・明細PDF（保存版が無い月は月ごとのページ）の Web Archive 保存版から読み、結果を `data/kucho-kosaihi-archive.json` に持つ。ふだんの更新はこのファイルを合流させるだけで、Web Archive は取りに行かない。保存版から読み直すときだけ次を使う（80回ほど取得するので10分近くかかる）

```bash
python3 scripts/prepare_kucho_kosaihi.py --refresh-archive
```

- 旧URLと保存日時は `scripts/kucho_kosaihi_archive.py`、年度ページの月別表の既知の誤り（平成31年1月）はスクリプト内の `YEAR_TABLE_ERRORS` にある
- 令和4年度は Web Archive の保存が年度の途中（令和4年7月）だけなので、年度終了後（令和5年4月の更新後）に保存された WARP の年度ページと明細PDF4本から読む（`WARP_YEARS`）。WARP は機械取得を禁じているので通信せず、ブラウザで保存した `reiwa4.html` と `pdf/reiwa4_1.pdf`〜を次で読んで、同じ `data/kucho-kosaihi-archive.json` に加える。`--refresh-archive` で Web Archive から読み直しても、WARP の年度は残る

```bash
python3 scripts/prepare_kucho_kosaihi.py --import-warp 保存したファイルのフォルダ
```

## 町会・自治会

東京都・品川区の町会一覧と住所区域、公式Shape境界、品川区町会自治会連合会としながわすまいるネットの公開プロフィールを取得します。

区域はほとんど変わらないため、定期実行はしていません。区の資料が改定されたときに、手元で下のコマンドを実行するか、Actionsの「町会・自治会区域データを更新」を手動で実行します。

```bash
python3 scripts/prepare_chokai.py
python3 scripts/prepare_chokai_boundaries.py
python3 scripts/prepare_chokai_profiles.py
python3 scripts/export_chokai_kml.py
```

プロフィール取得は各サイトの公開条件に従い、ためまっぷの詳細ページを60秒間隔で取得します。公開されていない項目は推測せず、掲載しません。

生成された`exports/shinagawa-chokai-map.kml`は、Googleマイマップの「レイヤを追加」→「インポート」から読み込めます。町会・自治会区域を淡い4色で表示し、町会名、地域区分、住所区域、公開プロフィール、出典を各区域の属性として取り込めます。

## 公式サイトのURLが変わったとき

品川区公式サイトは2026年10月20日のリニューアルで全ページのアドレスが変わりました
（旧形式 `/PC/...` と `/ct/...`）。区は後日301リダイレクトを用意したので、
旧URLを叩けば新URLを機械的に引けます。転送が無いページは新サイトから消えています。

```bash
# 収集済みニュースの出典URLを張り替える（転送が無い記事は落とす）
python3 scripts/repair_news_urls.py --dry-run
python3 scripts/repair_news_urls.py

# 書き出し済みKMLは作り直す
python3 scripts/export_chokai_kml.py

# 旧URLの残存を検査する
node --test scripts/source-link.test.mjs
```

ニュースの記事IDは正規化したURLのsha256から作りますが、張り替えのときIDは据え置きます。
★（お気に入り）が端末内とFirestoreにID単位で保存されているためです。
そのため `id ≠ sha256(url)` の記事が生まれます。`scripts/collect_news.py` は
IDだけでなくURLでも既存記事と突き合わせるので、同じ記事が別IDで二重に入ることはありません。

新サイトに該当ページが無い出典は、URLを落として資料名だけを残します。
各ページはURLの無い出典を破線のpill（リンクなし）で描きます。

## 過去年・未来年の追加

1. `data/r09.js`など、新しい年のファイルを既存年と同じ形式で作成します。登録先は`window.SHINAGAWA_DB.years["r09"]`のようにします。
2. `data/site.js`の`years`配列へ追加し、`available`を`true`にします。

```json
{
  "id": "r09",
  "label": "令和9年",
  "file": "data/r09.js",
  "available": true
}
```

`years`は会議録ページと横断検索の共通一覧なので、ここへ追加すると両方が新しい年を扱います。
