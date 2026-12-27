# 自動更新とGitHub Actions

品川区議会DBの定期収集、品質検査、データ再生成、GitHub Pages公開を担うワークフローをまとめます。ローカルでの生成コマンドは[データの更新方法](data-maintenance.md)を参照してください。

## ワークフロー一覧

| ワークフロー | ファイル | 実行条件 | 役割 |
|---|---|---|---|
| GitHub Pagesへ公開 | `.github/workflows/pages.yml` | `main`へのpush、自動収集・再生成の完了、手動 | 静的サイトをGitHub Pagesへ公開 |
| Firebase Hostingへ公開 | `.github/workflows/firebase-hosting.yml` | 関連ファイルの`main`へのpush、ニュース・イベント収集の完了、手動 | ニュースページとイベントカレンダーをFirebase Hostingへ公開 |
| 公開設定の秘密情報チェック | `.github/workflows/check-public-config.yml` | push、pull request | 公開ファイルへ秘密情報が混入していないか検査 |
| 質問・答弁要約を検査 | `.github/workflows/check-qa-summaries.yml` | 関連ファイルのpush、pull request、手動 | 要約の欠落や機械的な品質問題、会議録全文との整合、発言者と議員の名寄せを検査 |
| 本会議の会議録全文を作る | `.github/workflows/rebuild-plenary-fulltext.yml` | 手動 | 指定した年の本会議の全文と、質問者から原文への入口を作成 |
| 品川区ニュースを収集 | `.github/workflows/collect-news.yml` | 3時間ごと、手動 | ニュースを収集し、変更がある場合だけ保存 |
| 請願・陳情を収集 | `.github/workflows/collect-petitions.yml` | 毎週月曜、手動 | 公式ページから審議状況を取得して台帳を更新 |
| 町会・自治会区域データを更新 | `.github/workflows/update-chokai.yml` | 手動のみ | 町会一覧、境界、プロフィール、KMLを更新 |
| 委員会質疑を会議録から作り直す | `.github/workflows/rebuild-committees.yml` | 手動 | 指定年の委員会質疑・答弁要約を再生成 |
| 本会議の質問・答弁を会議録から作り直す | `.github/workflows/rebuild-plenary.yml` | 手動 | 指定した平成年の本会議要約を再生成 |

## 名寄せの検査

`check-qa-summaries.yml`には、発言者と議員の名寄せに関する検査が3つ入っています。

| 手順 | 内容 | 失敗する条件 |
|---|---|---|
| 発言者の名寄せを試す | `scripts/test_speaker_resolution.py` | 会議録なしで動く単体試験。日付での任期の切り分け、括弧＝名の先頭1文字、落選を挟む議員が空白期間で候補から外れることを見る |
| 発言者の名寄せを検査する | `scripts/check_speaker_resolution.py --strict` | **未解決が1件でもあれば失敗。** 上書き表の議員IDの打ち間違い、在職していない人を指す行でも失敗 |
| 発言者と議員の対応表が最新か見る | `scripts/build_speaker_members.py --check` | `data/speaker-members.js`が索引層・名簿と食い違っていれば失敗 |

現在は161,816件すべてが解決した状態です。新しい会議録で未解決が出たら（新人議員の当選、同姓の増加など）2番目で止まります。`scripts/speaker-overrides.tsv`に追記するか人物台帳を直したうえで、`python3 scripts/build_speaker_members.py`で対応表を作り直してください。

## 定期実行の時刻

時刻はすべて日本時間です。

- ニュース収集 — 0:25、3:25、6:25、9:25、12:25、15:25、18:25、21:25
- 請願・陳情 — 毎週月曜5:00
町会・自治会の区域はほとんど変わらないため、定期実行はしません。区の資料が改定されたときに、Actionsの画面から手動で実行します。

GitHub Actionsの混雑を避けるため、ニュースは毎時00分からずらしています。GitHub側の都合で開始が遅れる場合があります。

## 手動での再生成

開発環境から公式サイトや会議録へ到達できない場合は、GitHubのリポジトリで`Actions`を開き、対象ワークフローを選んで`Run workflow`から実行します。

「請願・陳情を収集」の手動実行では、`write`を選ぶと取得結果を保存し、`inspect`を選ぶと公式ページの構造だけを実行ログへ出力します。公式ページの構造が変わったときは、先に`inspect`で確認します。

### 委員会質疑

「委員会質疑を会議録から作り直す」では、対象年を`2025`、`r07`、`令和7`、`h30`、`平成30`などで指定します。数字だけの和暦は使用しません。

ワークフローはpopplerと依存ライブラリの準備、会議録の取得、要約生成、会議録全文の書き出し、品質検査、更新の保存までを行います。

`skip_fulltext`をonにすると会議録全文を作り直しません。抜き出し方だけを直していて、全文に差分を出したくないときに使います。

### 本会議

「本会議の質問・答弁を会議録から作り直す」では、平成の年数を指定します。例えば平成28年は`28`です。

### 本会議の会議録全文

「本会議の会議録全文を作る」では、対象年を`2024`、`r06`、`令和6`、`h30`、`平成30`などで指定します。1回の実行で1年分（本会議18日程度）です。

このワークフローは全文と入口だけを作り、**本会議の質問・答弁要約には触れません**。要約はリポジトリに入っていないキューから作っているため、ここで作り直すと人手で確かめた要約まで壊れます。

## 更新の保存

生成に時間がかかる間に`main`が進んでも成果を失わないよう、自動更新の保存は`scripts/commit_data_update.sh`へ集約しています。pushが拒否された場合は最新の`main`を取り直し、生成物を積み直してから再度保存します。

### 保存したあとの公開

自動収集は`GITHUB_TOKEN`でpushします。GitHubの仕様で、このpushはほかのワークフローを起動しません。そのため`pages.yml`と`firebase-hosting.yml`は、`workflow_run`で収集・再生成の完了を受け取って公開します。収集が失敗したときと、`main`以外のブランチで動かしたときは公開しません。

`workflow_run`は相手をワークフローの`name`で指します。`main`へ保存するワークフローを足したり名前を変えたりしたら、`pages.yml`の一覧も直してください。Firebaseから配るファイルを書き換えるものは`firebase-hosting.yml`にも足します。食い違いは`scripts/test_publish_workflows.py`がPRの段階で止めます。

### 保存したデータの検査

データや要約スクリプトを変更すると、`.github/workflows/check-qa-summaries.yml`が要約を検査します。文の途中で切れている、答弁が古い文言のまま、といった機械的に直せる問題がある場合は失敗します。会議録からの再取得が必要な項目は件数を表示し、再生成を進めながら減らします。

同じワークフローで`scripts/check_minutes_fulltext.py`が会議録全文も検査します。抜粋・要約と全文は別ファイルなので、片方だけ作り直したまま気づかない、という壊れ方をします。字数の食い違い、`voiceIndex`（本会議は質問者の入口）が指す発言の食い違い、全文の取りこぼしや余りがあると失敗します。

あわせて`scripts/test_minutes_fulltext.py`と`scripts/test_plenary_fulltext.py`が、会議録なしで生成経路を通します。

## ニュース同期の公開設定

任意ログインによる端末間同期は、Git上では無効です。GitHub Pagesへの公開時にリポジトリの設定から専用キーを注入します。設定方法と安全設計は[Firebase同期の設定手順](firebase-sync-setup.md)を参照してください。
