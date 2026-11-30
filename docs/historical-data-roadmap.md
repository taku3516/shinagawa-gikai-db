# 過年度データの収録状況と実装計画

2026年11月30日調査。作業ツリーの `84322c5` を基準に、`data/site.js` の読み込み順で年別データと追補を読み、実際に議案画面が使う `SHINAGAWA_CIVIC.bills()` と各画面の台帳を集計した。公開トップページと主要データ9ファイルは取得した内容が手元と一致した。ブラウザでの描画確認はタイムアウトした。調査時の GitHub の `main`（`5b022ae`）との差分はニュース・イベントの表示とそのテストだった。会期・受理年は暦年、予算・交際費・行政評価は年度で数えた。

## 収録状況

| 機能 | 収録済み | 残っている作業 |
| --- | --- | --- |
| 会議録・議案一覧 | 平成13〜令和8年の26年分。議案は重複除去後2,426件 | 収録年を一律に追加する優先度は低い。定例会中心の年は臨時会の議案と採決結果を会議録の会議一覧と突き合わせる。公式の会議録検索は平成13年5月から。[公式会議録案内](https://gikai.city.shinagawa.tokyo.jp/search) |
| 議案の審議経過 | 時系列の登録は令和7年第3回定例会21件と令和5年1件。平成13・14年の127件に上程日がある | 既存2,426件のうち、上程日の項目も時系列も持たない2,277件が調査対象。日付のある149件も段階ごとの充足を確認する。提出、上程、付託、審査、採決を別々に記録し、会議録に日付や経路の根拠がある段階から追加する。[令和7年第3回提出議案](https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r07_03t/r07_03t1) |
| 会派別・議員別の賛否 | 令和元〜8年の45会期・881議案。平成分は未登録 | 平成データにある定例会71件が探索対象。臨時会は別途照合する。平成30年第2回定例会の公式索引と同年第2回臨時会のPDFを確認。平成29年第1回定例会は区議会だよりに一部の会派別賛否がある。他の会期の公式PDFの有無は未確認。[平成30年第2回定例会](https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/h30_02)・[同年第2回臨時会PDF](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/h30_02rt.pdf)・[区議会だより第261号](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/261/261.pdf) |
| 請願・陳情 | 1,179案件。平成27年以降は公式審議状況の750件と照合。採択後の対応などの追跡は25案件 | 平成13・14年の抜けは冊子の別紙審査結果報告書から補う。平成15〜26年は会期資料と案件番号を照合。採択後の実施状況は区議会だより・区の事業資料から確認する。[公式審議状況](https://gikai.city.shinagawa.tokyo.jp/katsudou/petition)・[冊子会議録の所蔵目録149頁](https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/632/20251221112934_1.pdf#page=149) |
| 意見書・決議等 | 平成15〜令和8年の公式索引から114件 | 会議録にある平成13・14年の議員提出議案から、成立・文書の種類・採決日が確認できたものを追加。公式索引と会議録の表記・日付差を点検する。[公式索引](https://gikai.city.shinagawa.tokyo.jp/katsudou/pass) |
| 予算・決算 | 平成13〜令和8年度の26年度。一般会計決算の歳入・歳出・実質収支は平成13〜令和7年度。款別当初予算と4月1日人口は平成29〜令和8年度 | 款別と人口は平成13〜28年度の最大16年度を調査。予算書の当初額と決算の予算現額を区別し、人口の基準日と集計範囲をそろえる。平成15年度の予算現額は資料間の不一致が解けるまで保留。年度画面の補正予算配列は全年度空で、議案側の同年度・同会計の補正予算を出典付きで取り込めるか確認する。[当初予算](https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/index.html)・[品川区の統計](https://www.city.shinagawa.tokyo.jp/kusei/kuseishiryo/1009630/1005450/1011127/1005563.html) |
| 事務事業評価・事業ごとの記録 | 令和5〜7年度の評価シートから延べ1,986事業。実施年度は令和4〜6年度。行政評価の案内には平成16〜18・23・24年度も掲載 | 全小事業を対象とする現在の制度は令和5年度評価から。旧評価は対象・指標を確認して案内や個別資料を追加する。令和8年度評価（令和7年度実施分）は令和9年3月公表予定。事業ごとの具体的な議案との結び付きは確認済みの例から広げる。[令和7年度結果](https://www.city.shinagawa.tokyo.jp/kusei/shisakukeikaku/1005171/1005172/1005173.html)・[令和8年度の実施案内](https://www.city.shinagawa.tokyo.jp/kusei/shisakukeikaku/1005171/1008977/index.html) |
| 区長・議長交際費 | 区長は令和5〜8年度320件。議長は令和4〜8年度209件。令和8年度は公表分 | 区長の令和4年度は出典消滅のため保留（下の「実装の順序」の追記を参照）。数字の出所が再現できないため、年度全体の件数・金額はここに書かない。議長の令和3年度以前と区長のさらに古い明細は原資料を探索。決算書の年額を使う場合は月別明細と別表示にする。[区長・旧令和4年度ページ](https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa4.html)・[議長・令和4年度ページ](https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r4) |
| 政務活動費 | 平成29年度、令和3〜7年度。改選年の令和5年度は2期間で、計7期間・92交付先行に費目別集計あり。平成29年度は区議会サイトから消えた年度ページを Web Archive の保存版（2019年8月22日）から読み、資料PDFは区議会サイトに残るURLへ案内する。収支一覧に収入だけ載る西本貴子議員（支出未確定）は集計の unlisted に持つ | 区議会の旧年度ページは平成26〜令和2年度（h26・h27_4・h27_5・h28・h30・h31_4・r01_5・r02）も保存版が残り、同じ方法で取り込める。平成26年度は区議会だよりにも公表の記録がある。[平成29年度の年度ページ（保存版）](https://web.archive.org/web/20190822113005/https://gikai.city.shinagawa.tokyo.jp/state-affairs/h29)・[平成29年度収支一覧](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/state-affairs_29.pdf)・[区議会だより第250号](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/250/250.pdf) |
| 政治資金・選挙運動費用 | 政治資金は105団体、令和4〜7年分の報告書・掲載元への案内。選挙結果は44選挙。選挙運動費用は都議補選2人・都議選6人の集計 | 政治資金は訂正・解散・所管替えを含めて原本と照合し、古い年分は所管機関の保存資料を探す。選挙運動費用は既掲載8人の原資料照合、令和5年区議選・令和8年区長選の要旨と閲覧先の確認が先。古い選挙結果の一次資料は当時の選挙記録や公報で確認する。[区選管の窓口](https://www.city.shinagawa.tokyo.jp/contacts/1004817.html)・[都選管の窓口](https://www.senkyo.metro.tokyo.lg.jp/inquiry) |
| 区の意見募集・結果 | 73件。平成25年度2件、平成29年度8件、平成30年度3件、令和元年度11件、令和2年度5件、令和3年度5件、令和4年度7件、令和5年度12件、令和6年度12件、令和7年度3件、令和8年度5件。定期取得あり。平成25〜令和3年度は区のサイトから消えた旧サイトの年度一覧・案件ページを Web Archive の保存版から `scripts/public_comments_archive.py` で取り込み（`data/public-comments-archive.json`）、毎週の取得で合流させる（令和元年度の2019-007だけは現行サイトにも残る） | 平成26・27年度の12件（2014-001〜007、2015-001〜005）は年度一覧の件名だけが保存され、案件ページの保存版が無いため未収録（`data/public-comments-archive.json` の `missing` に件名と元URLを記録）。平成28年度は対象なし。保存版の資料は92件中51件、残りは名前だけ表示。旧サイトの年度一覧は平成25年度からで、それより前の案件は確認していない。しなトーク4件は別制度。[旧サイトの意見募集一覧の保存版](https://web.archive.org/web/20260211000000/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-zyouhoukoukai/kuseizyoho-zyouhoukoukai-pabukome/index.html) |

ニュース・イベントは定期更新する情報。町会区域は現行の区域を扱う。「品川の歴史」の出典追加は専用の調査計画で扱う。[郷土史の計画](rekishi-plan.md)

## 実装の順序

追記（2026年11月30日）。区長交際費の令和4年度は、旧公式ページと確認できたPDFの直接取得が404となった。公開元か保存版で原本を確保するまで保留し、先に平成30年第2回定例会の30議案に賛否と審議経過を追加した。[同会期の表決PDF](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/h30_02t.pdf#page=1)・[7月11日の本会議会議録](https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=516#one)

追記（2026年11月30日、再調査）。区長交際費の令和4年度は**出典消滅のため保留**とする。旧 `sisyutuzyoukyou/reiwa4.html` と同じ階層の索引は404で、301転送はない。現行の索引は令和5〜8年度だけで、前後のページ番号（1005165・1005169・1005170）と、現行のPDFの置き場所から推測したURLも404だった。Wayback の旧ページの保存は2022年7月7日の1回だけで、令和4年4〜6月がすべて0件・0円、PDFへのリンクはない。年度の途中で上書きされていたページなので、この部分的な表は取り込まない。旧サイトの交際費ページの保存は2022年1〜8月分までで、新サイトの交際費ページの保存は無い。WARP（閲覧が500）と archive.today（タイムアウト）は一時障害で未確認。以前この表に書いた「12か月、23件・200,000円、明細PDF4本」は出所を再現できないため削除した。再開する条件は、WARP の収集版、区への照会、情報公開請求のいずれかで年度全体の表と明細を確保できること。[保存版（2022年7月7日）](https://web.archive.org/web/20220707121725/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa4.html)

作業量は資料が取得できる状態からの目安。レビュー待ちと資料取り寄せの時間は含まない。

平成30年は第1・3・4回定例会の68議案を追加し、定例会4会期の議員別賛否は計98件となった。第3回定例会では無記名投票の議案に集計のみを記録した。続きは臨時会の議案・会期台帳の照合と、平成29年以前の定例会の資料確認。[第3回定例会の表決PDF](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/h30_03t.pdf#page=1)

平成29年は第1回定例会の37議案、第2回の18議案、第4回の14議案を追加した。第3回も公式PDFを取得済みで、PDFのテキスト抽出で落ちる33列目の位置を原本と照合する作業が残っている。[第1回定例会の表決PDF](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/h29_01t.pdf#page=1)・[第2回定例会の表決PDF](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/h29_02t.pdf#page=1)・[第4回定例会の表決PDF](https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/h29_04t.pdf#page=1)

1. **区長交際費の令和4年度は保留（出典消滅）。** 上の再調査の追記のとおり、年度全体の表と明細PDFを確保できていない。確保できたら、旧形式HTMLのテストを先に追加し、`scripts/prepare_kucho_kosaihi.py` に出典が確認できた年度を渡せるようにする。月別・年度合計を原資料と照合し、年度ページ、横断検索、収録状況、CSV・JSONで同じ内容が出ることを確かめる。
2. **平成30年の賛否を1定例会で試す（1〜2日）。** 第2回定例会の公式PDFを使う。現行 `scripts/prepare_votes.py` は令和形式の会期URLを組み立てるため、平成の会期ページを解決するテストから着手する。紙面の列順、当時の会派、議員ID、議案番号と件名、修正案・原案の区別、欠席・退席・議長の不参加を突き合わせる。臨時会は会期と議案の台帳を先に補い、無記名投票は公表された集計だけを扱う。平成29年以前は出典を確保できた会期ごとに追加し、会派だけ判明した資料から議員個人の賛否は埋めない。
3. **議案トラッカーを1会期ずつ補う（抽出器と最初の会期で2〜4日）。** 令和7年第3回の照合済み21件を正解例にする。令和8年の正式会議録がそろった1定例会と、照合済みの平成13・14年から例外のある会議を使って、議事日程と採決発言から候補を出す。会期・提出区分・番号と件名を確認して既存IDへ紐付ける。追加日程、即決、休憩中審査、会期をまたぐ案件、番号なし決算を回帰テストに含める。各段階の会議録URLと日程番号を確認してから年単位に広げる。
4. **意見募集の旧索引を先に取り込み、財政は数年度ずつ追加する（意見募集は1〜2日、財政は最初の資料群で2〜4日）。** 意見募集は `scripts/public_comments.py` で案件番号を照合し、現行・旧索引が重複しても詳細と結果公表の初回確認日を保つ。再生成を2回行い過年度案件が落ちないことを確認する。財政は平成28年度から遡り、款別の合計と一般会計の総額、円・千円、当初額・予算現額、人口の基準日を検査する。補正予算は議案との照合を独立したPRで扱う。
5. **原資料を確保してから範囲を広げる。** 請願・陳情の冊子別紙、選挙収支の要旨、過年度の政務活動費・政治資金は、保管先・閲覧条件・掲載可能な項目を確認する。行政評価の令和8年度分は公表後に評価シートの形式を確かめ、既存 `scripts/prepare_jimujigyo.py` で件数・合計・年度表示を検査する。

実装PRでは、対象範囲を実データから表示し、収録済みの数と原資料を確認できていない範囲が分かるようにする。既存の詳細URL、年度フィルター、フォローを維持する。関連する回帰テストに加え、`python3 scripts/check_rekishi_data.py` と `python3 -m unittest discover -s scripts -p 'test_*.py'` を通す。コミット前に差分の要約を確認し、承認済みの作業ブランチからPRを作成する。CI成功、Codexレビュー完了、レビュー対象SHAと最新headの一致、未解決スレッド0を確認してsquashマージする。修正でheadが変わったときは再レビューを依頼する。公開後は対象年度の実際の描画数と出典リンクを確認する。
