# 議会・区政の統合データ

| 対象 | ID・結合元 | 更新方法 |
| --- | --- | --- |
| 議案 | `meetingId:正規化した番号`。旧年の番号欠落分は件名・要約・資料URL列から作った識別子 | `data/site.js` の年別本体・追補を参照。同一IDは資料URLをまとめる。旧年の内容修正で識別子が変わる場合は旧リンクを確認する |
| 会議・会期 | 年別データの `meetingId`。公表済み会期で会議台帳が未作成の場合は会期の予定を先行掲載 | 年別データ、`data/civic-sources.js` の `sessions` |
| 請願・陳情 | `data/petitions.js` の `id` | `petitionFollowup[id]` に議会・行政の動きと出典、公式資料の対応を追加。議会の意見書以外の記録には、区の対応の進み具合 `progress`（検討中／実施中／実施済み）を文面が述べる内容に合わせて必ず付ける。採択・趣旨採択の請願の「その後」の区分は、この記録から `civic.petitionProgress` が決め、根拠が無ければ「未確認」にする |
| 議員 | 既存人物台帳・名簿の `id`。既存IDがない質問は、同名の区別がつく場合に限り人物台帳の別表記を参照 | `people.js`、議員名簿、年別質問、`speaker-members.js` |
| 会派・表決 | 当時の会派と議員IDを表決資料の列順で、会期ごとに記録。表決1件は議案IDと同じで、`session` に会議IDを持つ | `data/votes.js`（`scripts/prepare_votes.py` で公式PDF「議決議案と各議員の賛否の状況」から生成。手で編集しない）が `addVoteSession` で `voteSessions[会議ID]`（`roster`・`chairColumn`・`groupNames`・出典）と `votes` に登録する。会派の略称は年で意味が変わるため、正式名は会期ごとに凡例から持つ。列数・並び順は会期で変わるため、議員の記号は `civic.memberVote` で引く。議長の不参加、欠席、退席、除斥、棄権、賛否は別値。修正案と原案のように2回以上採決した議案は、表決を最後の採決とし、段階ごとの表決を `stages`（`stage`＝「修正案」など）に持つ。どれかの段階で割れていれば `type` は `split`。読み込むのは議案・賛否・議員の活動ページだけ |
| 事業 | 事業に付与した `id` | `projects`。出典で確認した経過・議案ID・関係資料を登録。名称・所管等の履歴を追加できる |
| 予算・決算 | `fy-r07` 等の既存年度ID | `data/fiscal.js` と `budgets` を参照。金額は円、人口は人、基準日はISO日付 |
| 政務活動費 | 正規化済みの年度・期間・報告主体ID | `data/seimu.js` と `data/seimu-summary.js` の交付先IDを結合し、政務活動費ページに会派・無所属議員ごとの費目集計を表示。政治資金は団体IDと対象年で別管理 |
| 交際費 | 年度ID `r08`、期間ID `r08-q1`（議長・3か月ごと）や `r08-04`（区長・月ごと） | `data/gicho-kosaihi.js`（`scripts/prepare_gicho_kosaihi.py` で公式ページから生成）と `data/kucho-kosaihi.js`（`scripts/prepare_kucho_kosaihi.py` で年度ページと月別の明細PDFから生成）。どちらも手で編集しない。年度 → `periods`（件数・円額）→ `breakdown`（区分・件数・円額・備考 `notes`）の順に持ち、区分名は公式の表記のまま `categories` に列挙する。区長交際費は区分の欄が無いため `categories` は空で、期間ごとに1件ずつの明細 `items`（日・件名・円額）と明細PDF `document` を持つ。区分の和・明細の和は期間の合計行と一致させる。公式の表そのものが合わない期間は `discrepancy` に記録する（裏付けが無いときは合計行のまま持ち区分の和を `breakdownAmount` に、裏付けを取って直したときは元の表の値を `tableAmount` に、どちらも理由を `note` に書く）。区議会サイト・区サイトから消えた年度は保存版へ案内し、年度に `archive`（元のURL `original`・保存日 `capturedAt`）を持つ。保存先が国立国会図書館の WARP の年度は `archive.service` が `warp`、閲覧URLに使う14桁の保存日時を `archive.snapshot` に持つ（`sourceUrl` は `https://warp.ndl.go.jp/web/{snapshot}/{original}`、区長交際費の明細PDFは再生用の `https://warp.ndl.go.jp/{日付}/{世界時14桁}/{PDFのURL}`）。WARP は機械取得を禁じているので、保存済みのHTMLだけから読む。`complete` は年度末の期間まで公開済みなら `true` |
| 地域 | `rekishiAreas` の既存地区ID、町会データの地域センター・町丁目表示名 | 地区別の歴史・町会を参照。記事の収録地名と催しの本文・場所の文字列照合は、関連候補として表示 |
| ニュース | `data/news-items.js` の `id` | 既存収集をそのまま使用。記事の公開日と取得日を区別 |
| 一般質問のその後 | `data/promises.js` の `items[].id`（`<会議録ID>-v<答弁の発言番号>`） | 答弁の原文 `quote`（会議録全文の一字一句）、答弁者 `speaker`、質問の開始位置 `askedAt`、答弁で述べた時期 `due`（`basis` は `stated`＝答弁が時期を述べた／`relative`＝「来年度」など。`end` は期限の日）、政策分野に使う予算の款 `kan`。実施の根拠は `followup`（`stage`・`progress`・`text`・`source`）に入れ、区分は `civic.promiseStatus` が決める。根拠が無ければ「未確認」で、`due.end` を過ぎていれば期限超過の注記だけを付ける |
| 確認記録 | 対象ID | `reviews` でAI利用、人の確認日、訂正履歴を管理。機械による出典照合日と人の確認日を区別 |

CSVとJSONの出力項目は `civic-catalog.js` を共通に使う。連絡先・住所・原文・画像は含めない。金額・票数の表示文字列に含まれる単位と、数値型の円額を区別する。欠損はJSONの `null`、CSVの空欄とする。

`scripts/build_civic_feeds.mjs` は公開成果物に収録件数とRSSを書き出す。年別データと請願台帳から生成し、サイト更新作業で別途件数を手入力する必要はない。
