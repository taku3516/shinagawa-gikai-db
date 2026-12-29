// 品川区議会DB データファイル（「品川の歴史」の共通設定）
//
// 歴史コンテンツ全体で使う語彙と出典台帳をここに1回だけ書く。
// 出来事・地点・人物・地名の各データは、この語彙のIDと出典IDを参照するだけにする。
// 同じ資料名やURLを各レコードに書き写すと、資料のURLが変わったときに
// 直し漏れが出るため。
//
// 出典は sources に1件ずつ書き、各レコードは { ref: "<出典ID>", locator: "該当箇所" }
// で参照する。URLを持たない出典（紙の資料など）は url を省く。画面では
// 押せないことが分かるように破線の囲みで示す。
window.SHINAGAWA_DB = window.SHINAGAWA_DB || { site: null, years: {} };
window.SHINAGAWA_DB.rekishi = {
  "schemaVersion": 1,
  "updatedAt": "2026-12-29",
  "note": "品川区の地域史を、出来事・場所・人物・地名から横断してたどれるようにしたものです。出典を確認できた情報だけを掲載しています。",
  "disclaimer": "これは品川区が運営しているものではありません。正確な内容は各項目の出典をご確認ください。",

  // 時代区分。年表の見出しと絞り込みに使う。
  // fromYear / toYear は並べ替えと絞り込みのための目安で、厳密な境界ではない。
  // 年が確定できない項目は year を null にし、era だけで位置づける。
  "eras": [
    { "id": "genshi", "label": "原始", "note": "旧石器・縄文・弥生", "fromYear": -30000, "toYear": 299, "order": 1 },
    { "id": "kodai", "label": "古代", "note": "古墳・飛鳥・奈良・平安", "fromYear": 300, "toYear": 1184, "order": 2 },
    { "id": "chusei", "label": "中世", "note": "鎌倉・室町・戦国", "fromYear": 1185, "toYear": 1602, "order": 3 },
    { "id": "kinsei", "label": "近世", "note": "江戸時代", "fromYear": 1603, "toYear": 1867, "order": 4 },
    { "id": "meiji", "label": "明治", "note": "", "fromYear": 1868, "toYear": 1912, "order": 5 },
    { "id": "taisho", "label": "大正", "note": "", "fromYear": 1912, "toYear": 1926, "order": 6 },
    { "id": "showa-pre", "label": "昭和戦前・戦中", "note": "", "fromYear": 1926, "toYear": 1945, "order": 7 },
    { "id": "showa-post", "label": "昭和戦後", "note": "", "fromYear": 1945, "toYear": 1989, "order": 8 },
    { "id": "heisei-reiwa", "label": "平成・令和", "note": "", "fromYear": 1989, "toYear": 2100, "order": 9 }
  ],

  // 地区。品川区公式「区の紹介」が示す5地区に合わせる。
  // 区域外の出来事や、地区を特定できないものは "unknown" にする。
  "areas": [
    { "id": "shinagawa", "label": "品川地区", "order": 1 },
    { "id": "osaki", "label": "大崎地区", "order": 2 },
    { "id": "oi", "label": "大井地区", "order": 3 },
    { "id": "ebara", "label": "荏原地区", "order": 4 },
    { "id": "yashio", "label": "八潮地区", "order": 5 },
    { "id": "ward", "label": "区全域", "order": 6 },
    { "id": "unknown", "label": "地区不明", "order": 7 }
  ],

  // カテゴリー。出来事と地点の両方で使う。
  // group は画面上のまとまりで、絞り込みの並び順にも使う。
  "categories": [
    { "id": "site", "label": "史跡・遺跡", "group": "場所", "order": 1 },
    { "id": "temple", "label": "神社・寺院", "group": "場所", "order": 2 },
    { "id": "road", "label": "旧街道・古道", "group": "場所", "order": 3 },
    { "id": "water", "label": "坂・川・橋", "group": "場所", "order": 4 },
    { "id": "building", "label": "歴史的建造物", "group": "場所", "order": 5 },
    { "id": "industry", "label": "産業遺産", "group": "場所", "order": 6 },
    { "id": "nature", "label": "天然記念物", "group": "場所", "order": 7 },
    { "id": "lost", "label": "現存しない施設", "group": "場所", "order": 8 },
    { "id": "admin", "label": "行政・区政", "group": "できごと", "order": 9 },
    { "id": "transport", "label": "交通", "group": "できごと", "order": 10 },
    { "id": "war", "label": "戦争・災害", "group": "できごと", "order": 11 },
    { "id": "culture", "label": "文化・教育", "group": "できごと", "order": 12 },
    { "id": "life", "label": "くらし・産業", "group": "できごと", "order": 13 },
    { "id": "placename", "label": "地名・町名", "group": "ことば", "order": 14 }
  ],

  // 情報の確実性。画面では色ではなく語で示す。
  // 色だけで区別すると、色の見分けがつきにくい人に伝わらないため。
  "certainty": [
    { "id": "fact", "label": "確認済み", "description": "出典で確認できた事実です。" },
    { "id": "tradition", "label": "伝承", "description": "古くから語り継がれてきた話で、史料による裏付けはありません。" },
    { "id": "popular", "label": "俗説", "description": "広く知られていますが、史料による裏付けがないか、否定されています。" },
    { "id": "estimate", "label": "推定", "description": "資料から推定されたもので、確定していません。" }
  ],

  // 地名の種類。現在の町名と、もう無い村や宿の名前を取り違えないために分ける。
  "nameKinds": [
    { "id": "current-town", "label": "現町名", "order": 1 },
    { "id": "old-town", "label": "旧町名", "order": 2 },
    { "id": "old-village", "label": "旧村名", "order": 3 },
    { "id": "old-post", "label": "旧宿名", "order": 4 },
    { "id": "road", "label": "古道・旧街道", "order": 5 },
    { "id": "slope", "label": "坂", "order": 6 },
    { "id": "water", "label": "川・橋・池", "order": 7 },
    { "id": "other", "label": "その他", "order": 8 }
  ],

  // 地点の位置の種類。過去に存在した施設の位置を、現在地と混同させないために分ける。
  "locationKinds": [
    { "id": "current", "label": "現在地", "description": "いまもこの場所にあります。" },
    { "id": "former", "label": "かつての所在地", "description": "現在は存在しません。位置は当時のものです。" },
    { "id": "approximate", "label": "おおよその位置", "description": "正確な位置が特定できていません。" }
  ],

  // 出典台帳。各レコードは ref でここを参照する。
  // 歴史トップに出す、根幹となる出典。全件は rekishi-shutten.html に載せる
  "coreSources": [
    {
      "label": "品川区史",
      "publisher": "品川区",
      "url": "https://adeac.jp/shinagawa-city/top/",
      "note": "通史編と資料編。年表や地名の多くは、ここを根拠にしている。しながわデジタルアーカイブで読める。"
    },
    {
      "label": "品川区「指定文化財」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/bunka/bunkazaikanko/1003758/index.html",
      "note": "区内の指定文化財の一覧と、項目ごとの解説。"
    },
    {
      "label": "品川区立品川歴史館",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/historyhp/index.html",
      "note": "品川の歴史を扱う区の施設。解説シートや展示資料リストを使っている。"
    },
    {
      "label": "しながわデジタルアーカイブ",
      "publisher": "品川区立図書館",
      "url": "https://adeac.jp/shinagawa-city/top/",
      "note": "区史、古文書、古地図などを公開している。"
    },
    {
      "label": "国立国会図書館「Web NDL Authorities」",
      "publisher": "国立国会図書館",
      "url": "https://id.ndl.go.jp/auth/ndla",
      "note": "人物の生没年を確かめるために使う。"
    }
  ],
  "sources": [
    {
      "id": "sgw-bunkazai",
      "label": "品川区「指定文化財」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/bunka/bunkazaikanko/1003758/index.html",
      "note": "品川・大崎・大井・荏原・その他の5地区別と、区内にある都・国の指定文化財。項目ごとに詳細ページがある。"
    },
    {
      "id": "sgw-chokai-area",
      "label": "品川区「町会・自治会の区域（品川第一地域センター）」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kurashi/community/1004639/1004641.html",
      "note": "町会ごとの住所区域。指定文化財ページに住所が無い荏原神社の番地を、町会の区域（北品川2丁目30番28号）で確かめるのに使った。"
    },
    {
      "id": "sgw-kugaiyo",
      "label": "品川区「区の紹介」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kusei/kugaiyo/1004820/index.html",
      "note": "区を品川・大崎・大井・荏原・八潮の5地区に分ける区分の根拠。"
    },
    {
      "id": "shinagawa-hyakka",
      "label": "しながわ百科（はぐれぐも）「橋の項目」",
      "publisher": "はぐれぐも",
      "url": "https://hagure.jp/skanko/",
      "note": "品川区教育委員会『品川区の橋と坂』などを引いて、橋ごとに場所と名称の由来を載せる。目黒川の橋の由来を、資源番号ごとの項目で確かめるのに使った。"
    },
    {
      "id": "tokyo-shijo-rekishi",
      "label": "東京都中央卸売市場「市場の歴史」",
      "publisher": "東京都中央卸売市場",
      "url": "https://www.shijou.metro.tokyo.lg.jp/about/history",
      "note": "東京の中央卸売市場の年表。荏原分場の開業（昭和11年）と、大田市場の開場に伴う荏原市場の廃止（平成元年）の年を確かめるのに使った。"
    },
    {
      "id": "tokyo-ebara-seika-enkaku",
      "label": "東京荏原青果株式会社「沿革」",
      "publisher": "東京荏原青果株式会社",
      "url": "https://www.ebara-seika.co.jp/company/history",
      "note": "荏原市場の青果卸売会社の沿革。昭和10年の荏原分場の開始と、平成元年（1989年）の大田市場への入場を確かめるのに使った。"
    },
    {
      "id": "keikyu-kakueki",
      "label": "京浜急行電鉄「路線図・各駅情報」",
      "publisher": "京浜急行電鉄",
      "url": "https://www.keikyu.co.jp/ride/kakueki/",
      "note": "京急本線の各駅の紹介ページ。北品川・新馬場・青物横丁・鮫洲・立会川の開業年月日と、駅名の由来・改称・移設の経緯を確かめるのに使った。駅名の由来は「らしい」「伝えられている」と書かれたものがある。"
    },
    {
      "id": "shinagawa-kanko-parks",
      "label": "しながわ観光協会「自然たっぷり！品川区の公園を散策しよう」（2023年5月20日掲載）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/featured/parks/",
      "note": "区内の公園の紹介記事。「文庫の森」の名が三井文庫にちなむことを確かめるのに使った。"
    },
    {
      "id": "shinagawa-kanko-togoshi-park",
      "label": "しながわ観光協会「戸越公園」（2025年6月10日更新）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/togoshipark/",
      "note": "戸越公園の紹介ページ。細川家下屋敷の庭園跡であること、昭和10年の開園と昭和25年の区への移管を確かめるのに使った。公園の名の由来は書かれていない。"
    },
    {
      "id": "shinagawa-kanko-shotengai",
      "label": "しながわ観光協会「品川区内の個性豊かな商店街」（2025年8月21日公開、2026年3月27日更新）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/featured/shotengai/",
      "note": "区内の商店街の紹介記事。戸越銀座の名の由来と、北品川商店街の発足のきっかけ（街灯会）を確かめるのに使った。本文は2025年9月時点の内容とされている。"
    },
    {
      "id": "shinagawa-kanko-togoshiginza",
      "label": "しながわ観光協会「戸越銀座商店街」（2018年3月9日公開、2024年5月27日更新）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/togoshiginza/",
      "note": "戸越銀座商店街の紹介ページ。関東大震災後に銀座のレンガを譲り受けて敷いたことが名の由来とされる。商店街の成立年は書かれていない。"
    },
    {
      "id": "shinagawa-kanko-hatsumoude",
      "label": "しながわ観光協会「品川区の神社に、初詣に行こう！」（2018年12月12日公開、2024年12月30日更新）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/featured/hatsumoude/",
      "note": "区内の神社の紹介記事。誕生八幡神社の名の起こりと、重箱稲荷の名の由来、蛇窪神社の創建の地を確かめるのに使った。"
    },
    {
      "id": "shinagawa-kanko-gosyuin2",
      "label": "しながわ観光協会「品川区内の御朱印・お守り特集～大崎・荏原エリア～」（2020年2月1日公開）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/featured/gosyuin2/",
      "note": "大崎・荏原エリアの神社の御朱印の紹介記事。妙見八幡の通称、桐ケ谷氷川神社の呼び名、蛇窪神社の通称の変更を確かめるのに使った。掲載情報は2020年2月1日公開時のもの。"
    },
    {
      "id": "shinagawa-kanko-hourenji",
      "label": "しながわ観光協会「法蓮寺」（2018年3月12日公開）",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/hourenji/",
      "note": "法蓮寺の紹介ページ。山号「八幡山」の由来を確かめるのに使った。"
    },
    {
      "id": "shinagawa-hanakaido",
      "label": "NPO法人しながわ花海道「名のある橋と坂（27～28）」",
      "publisher": "NPO法人しながわ花海道",
      "url": "https://www.hanakaido.org/%E5%90%8D%E3%81%AE%E3%81%82%E3%82%8B%E6%A9%8B%E3%81%A8%E5%9D%82-27-28",
      "note": "『新編武蔵風土記稿』などを引いて、立会川に架かる橋の位置と名の由来を書く。浜川橋・弁天橋・桜橋・月見橋の由来を確かめるのに使った。名の由来の一部は書き手の推測として書かれている。"
    },
    {
      "id": "sgw-kanko-yatsuyama-bashi",
      "label": "しながわ観光協会「八ツ山橋」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/yatsuyamabashi/",
      "note": "八ッ山橋の架橋の年と架け替えの年、八ッ山の地名の由来（岬が八つあったこと）を使う。"
    },
    {
      "id": "shinagawa-shukuhyakka",
      "label": "品川宿百科（はぐれぐも）「八ッ山橋」",
      "publisher": "はぐれぐも",
      "url": "https://hagure.jp/sina/",
      "note": "八ッ山橋の項（資源No.137、しながわ百景No.017）。架橋の事情、歴代の橋の形と年、八ッ山の地名の由来（洲が八つあったこと）を使う。"
    },
    {
      "id": "aktio-kotogoegawa",
      "label": "アクティオ「Aktio Note」連載『ドボたんが行く！』古戸越川と戸越の川跡（2020年12月1日）",
      "publisher": "アクティオ株式会社",
      "url": "https://note.aktio.co.jp/play/20201201-1550.html",
      "note": "古戸越川の流れと、古戸越橋の銘板（昭和8年2月成）・移設の事情を使う。古戸越川の流路の説明は、案内役の暗渠研究家の話として書かれている。"
    },
    {
      "id": "sgw-hikari-mizube",
      "label": "品川区「ヒカリの水辺プロジェクト」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kankyo/mizubegesuido/1009592/1004075.html",
      "note": "目黒川・京浜運河・天王洲南運河のライトアップ橋13橋について、橋の名・河川・住所を使う。"
    },
    {
      "id": "sgw-kanko-lightup-bridges",
      "label": "しながわ観光協会「しながわの水辺を彩るライトアップ」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/featured/lightupbridges2021/",
      "note": "ライトアップされている橋ごとの短い紹介。橋の位置と形、鈴懸歩道橋の名の付け方、森永橋が架けられた事情を使う。"
    },
    {
      "id": "sgw-saka",
      "label": "品川区「品川の坂」（平成31年2月28日更新、保存版）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20250717002452/https://www.city.shinagawa.tokyo.jp/PC/kankyo/kankyo-doro/shinagawasaka.html",
      "note": "区内の主な坂26か所の一覧と、坂ごとのページ（場所・名称の由来・管理者）。区の公式サイトの改修でページが無くなったため、保存版を指す。"
    },
    {
      "id": "sgikai-tayori-259",
      "label": "品川区議会「区議会だより」No.259（平成29年1月1日）",
      "publisher": "品川区議会",
      "url": "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/259/259-01.pdf",
      "note": "議長の新年のあいさつ。区制70年と、第1回・第2回の区議会議員選挙の投票率を確かめるのに使った。"
    },
    {
      "id": "sgw-ku-no-enkaku",
      "label": "品川区「区の沿革」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/517/12-01ennkaku.pdf",
      "note": "区の成り立ちをまとめた文書（昭和48年ごろの記述）。区議会の定数の変化を確かめるのに使った。"
    },
    {
      "id": "sgw-80th",
      "label": "品川区「品川区制80周年記念」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kusei/kugaiyo/1004820/1004749.html",
      "note": "現在の品川区の成立日。"
    },
    {
      "id": "adeac-shinagawa",
      "label": "しながわデジタルアーカイブ",
      "publisher": "品川区立図書館",
      "url": "https://adeac.jp/shinagawa-city/top/",
      "note": "品川区史（通史編上巻・下巻）、品川の歴史、旧町村史、古文書・古地図、住居表示新旧対照表。本文は転載せず、事実の確認にのみ利用している。"
    },
    {
      "id": "sgw-kushi-tsushi-jo",
      "label": "品川区史 通史編 上巻",
      "publisher": "品川区",
      "url": "https://adeac.jp/shinagawa-city/table-of-contents/mp000010/d000010",
      "note": "1973年（昭和48）3月刊。原始時代から近世末期までの品川区の歴史。自然編・原始古代編・中世編・近世編からなる。しながわデジタルアーカイブで全文が公開されている。本文は転載せず、事実の確認にのみ利用している。出典の locator には節の見出しと底本のページを書く。"
    },
    {
      "id": "sgw-kushi-tsushi-ge",
      "label": "品川区史 通史編 下巻",
      "publisher": "品川区",
      "url": "https://adeac.jp/shinagawa-city/table-of-contents/mp000020/d000020",
      "note": "1974年（昭和49）8月刊。近代から現代までの品川区の歴史。しながわデジタルアーカイブで全文が公開されている。本文は転載せず、事実の確認にのみ利用している。出典の locator には節の見出しと底本のページを書く。"
    },
    {
      "id": "sgw-shinagawa-no-rekishi",
      "label": "品川の歴史",
      "publisher": "品川区教育委員会",
      "url": "https://adeac.jp/shinagawa-city/table-of-contents/mp000070/d000030",
      "note": "1979年（昭和54）3月刊。区史を手軽にまとめた普及版で、原始から現代までの概要。しながわデジタルアーカイブで全文が公開されている（利用条件はCC BY-ND）。本文は転載せず、事実の確認にのみ利用している。出典の locator には節の見出しと底本のページを書く。"
    },
    {
      "id": "sgw-kushi-shiryo",
      "label": "品川区史 資料編",
      "publisher": "品川区",
      "url": "https://adeac.jp/shinagawa-city/table-of-contents/mp000030/d000040",
      "note": "1973年（昭和48）刊。品川の歴史的資料（古文書など）を中世・近世・近代・現代に分けてまとめたもの。しながわデジタルアーカイブで全文が公開されている（利用条件はCC BY-ND）。史料の本文は転載せず、年月日と事実の確認にのみ利用している。出典の locator には資料の見出しと底本のページを書く。"
    },
    {
      "id": "sgw-kushi-zokushiryo-1",
      "label": "品川区史 続資料編（一）",
      "publisher": "品川区",
      "url": "https://adeac.jp/shinagawa-city/table-of-contents/mp000040/d000050",
      "note": "1976年（昭和51）2月刊。「品川区史 資料編」などに収められなかった資料をまとめたもの。しながわデジタルアーカイブで全文が公開されている（利用条件はCC BY-ND）。史料の本文は転載せず、年月日と事実の確認にのみ利用している。出典の locator には資料の見出しと底本のページを書く。"
    },
    {
      "id": "sgw-rekishikan",
      "label": "品川歴史館",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/historyhp/1009711.html",
      "note": "常設展示・企画展・調査報告。"
    },
    {
      "id": "sgw-koho",
      "label": "広報しながわ（区報）",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kusei/kohokocho/1005753/index.html",
      "note": "品川区の広報紙。公式サイトのバックナンバーは令和5年版〜8年版（月3回→月2回発行、PDF）。しながわデジタルアーカイブの区広報紙は画像と書誌のみで本文が無い。記事は転載せず、日付・数・場所といった事実だけを使い、その時点の記述は発行日を添えて書く。locator には号と記事の見出し、掲載頁を書く。"
    },
    {
      "id": "sgw-kusei-youran",
      "label": "品川区勢要覧（2026年版）",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kusei/kugaiyo/1004820/1004821.html",
      "note": "区の概要を毎年まとめた冊子。公式サイトに、読み上げ用のテキスト版（Word）が3分冊で載る。その第1分冊「歴史と区のあゆみ」に縄文から令和までの年表がある。年と一行の事実だけで、月日・場所の細目は書かれていない。要覧は毎年改められ、locator には版（2026年版）と年表の区分を書く。「現在の〜」は版の発行時点の呼び名として書く。"
    },
    {
      "id": "tokyo-megurogawa-seibi-2024",
      "label": "東京都「目黒川流域河川整備計画」（令和6年3月）",
      "publisher": "東京都建設局",
      "url": "https://www.kensetsu.metro.tokyo.lg.jp/documents/d/kensetsu/000038913",
      "note": "河川法に基づく都の計画。流域の歴史、主な水害の表、改修工事の経緯の表がある。水害の棟数は流域全体の数で、大半を占める世田谷区・目黒区の被害を含むため、品川区の数としては使わない。令和8年5月に変更原案が出ているが、ここでは策定済みの令和6年3月版を使う。locator は資料に印刷されたページ番号（PDFのページ数より2小さい）。"
    },
    {
      "id": "tokyo-tachiaigawa-seibi-2015",
      "label": "東京都「立会川河川整備計画」（平成27年11月）",
      "publisher": "東京都建設局",
      "url": "https://www.kensetsu.metro.tokyo.lg.jp/content/000020618.pdf",
      "note": "河川法に基づく都の計画。改修と暗渠化の経緯、主要な浸水実績の表がある。棟数は流域全体の数で、流域の62.5%が品川区、残りは目黒区・大田区・世田谷区。locator は資料に印刷されたページ番号（PDFのページ数より2小さい）。"
    },
    {
      "id": "tokyo-ebara-chosetsuchi",
      "label": "東京都建設局「荏原調節池（目黒川）」",
      "publisher": "東京都建設局",
      "url": "https://www.kensetsu.metro.tokyo.lg.jp/content/000046135.pdf",
      "note": "荏原調節池の施設案内（全2ページ）。所在地・完成年度・容量・地上の利用が載る。"
    },
    {
      "id": "sgw-sogo-chisui-2013",
      "label": "品川区「品川区総合治水対策推進計画（改訂版）」（平成25年3月）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20240831113542/https://www.city.shinagawa.tokyo.jp/ct/pdf/hpg000022396_16.pdf",
      "note": "区の治水計画。平成元年から平成22年までの区内の水害の表があり、床上・床下の浸水棟数を品川区内だけの数で確かめられる。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。locator は資料に印刷されたページ番号（PDFのページ数より2小さい）。"
    },
    {
      "id": "tokyo-kowan-enkaku",
      "label": "東京都港湾局 港湾統計資料「沿革」「東京港沿革抜粋年表」",
      "publisher": "東京都港湾局",
      "url": "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/35064_3kousei_1",
      "note": "東京港の沿革と、長禄元年からの抜粋年表（月まで載る）。東京港全体の資料なので、品川ふ頭と大井コンテナふ頭の行だけを使う。locator は資料に印刷されたページ番号。"
    },
    {
      "id": "tokyo-kowan-rekishi",
      "label": "東京都港湾局「東京港の歴史」",
      "publisher": "東京都港湾局",
      "url": "https://www.kouwan.metro.tokyo.lg.jp/yakuwari/rekishi",
      "note": "東京港の歴史の概説と年表のページ。"
    },
    {
      "id": "tokyo-oi-shunsetsu-2017",
      "label": "東京都港湾局「平成29年度大井航路泊地維持しゅんせつ工事」",
      "publisher": "東京都港湾局",
      "url": "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/21458_hp_ooishunsetu-30-4",
      "note": "大井コンテナふ頭の前の水域が「品川区八潮二丁目前面水域」と書かれており、ふ頭が品川区側にあることの確認に使う。"
    },
    {
      "id": "tptc-shinagawa-futo",
      "label": "東京港埠頭株式会社「品川コンテナ埠頭概要」",
      "publisher": "東京港埠頭株式会社",
      "url": "https://www.tptc.co.jp/guide/shinagawa/about",
      "note": "品川コンテナ埠頭の来歴と施設の一覧。"
    },
    {
      "id": "tptc-oi-futo",
      "label": "東京港埠頭株式会社「大井コンテナ埠頭概要」",
      "publisher": "東京港埠頭株式会社",
      "url": "https://www.tptc.co.jp/guide/oi/about",
      "note": "大井コンテナ埠頭の再整備と、7つのバースそれぞれの供用開始の年月。"
    },
    {
      "id": "mlit-tokyo-kowan",
      "label": "国土交通省 関東地方整備局「東京港湾事務所」（港湾空港部の歴史）",
      "publisher": "国土交通省関東地方整備局",
      "url": "https://www.pa.ktr.mlit.go.jp/kyoku/history/pdf/2-3.tokyo.pdf",
      "note": "東京港の主なふ頭の整備の概要。大井ふ頭の再整備の期間と耐震強化岸壁が載る。locator は資料に印刷されたページ番号。"
    },
    {
      "id": "tfd-shinagawa-enkaku",
      "label": "東京消防庁 品川消防署「品川消防署の沿革」",
      "publisher": "東京消防庁",
      "url": "https://www.tfd.metro.tokyo.lg.jp/fs/sinagawa/enkaku.html",
      "note": "昭和7年の開署から令和4年までの年表。出張所の開設・廃止・改称が日付で載る。"
    },
    {
      "id": "tfd-oi-saigai",
      "label": "東京消防庁 大井消防署「過去の大きな災害」",
      "publisher": "東京消防庁",
      "url": "https://www.tfd.metro.tokyo.lg.jp/fs/ooi/past-disaster.html",
      "note": "昭和39年7月14日の勝島倉庫爆発火災の概要と、被害・出場規模の数。"
    },
    {
      "id": "tfd-oi-chiiki",
      "label": "東京消防庁 大井消防署「地域の活動」",
      "publisher": "東京消防庁",
      "url": "https://www.tfd.metro.tokyo.lg.jp/fs/ooi/community-activities.html",
      "note": "大井消防団と大井消防少年団の紹介。発足の年が載る。"
    },
    {
      "id": "mpd-osaki-gaiyo",
      "label": "警視庁 大崎警察署「大崎警察署の概要」",
      "publisher": "警視庁",
      "url": "https://www.keishicho.metro.tokyo.lg.jp/about_mpd/shokai/ichiran/kankatsu/osaki/about_ps/gaiyo.html",
      "note": "分署からの昇格と庁舎の移転の沿革。"
    },
    {
      "id": "mpd-ebara-gaiyo",
      "label": "警視庁 荏原警察署「署の概要」",
      "publisher": "警視庁",
      "url": "https://www.keishicho.metro.tokyo.lg.jp/about_mpd/shokai/ichiran/kankatsu/ebara/about_ps/gaiyo.html",
      "note": "大崎署からの独立と庁舎の来歴。"
    },
    {
      "id": "tokyo-kankyo-karyoku",
      "label": "東京都環境局「老朽火力発電を最新の天然ガスコンバインド発電へ」",
      "publisher": "東京都環境局",
      "url": "https://www.kankyo.metro.tokyo.lg.jp/documents/d/kankyo/tochi_energy_suishin-index-files-siryou3_roukyu_combined",
      "note": "大井火力発電所の3基の運転開始の年と出力の表（全1ページ）。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20170227",
      "label": "品川区議会 建設委員会会議録（平成29年2月27日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3468#one",
      "note": "区内の特定工場についての答弁。大井火力発電所が区内にあることの確認に使う。本文は収録済みの data/h29-committees-part-01.js で読んだ。"
    },
    {
      "id": "toritsu-osaki-enkaku",
      "label": "東京都立大崎高等学校「沿革」",
      "publisher": "東京都立大崎高等学校",
      "url": "https://www.metro.ed.jp/osaki-h/our_school/history.html",
      "note": "明治44年の大崎町立の女子実業補習学校から始まる年表。校舎の焼失・移転・改称が月まで載る。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "toritsu-yashio-enkaku",
      "label": "東京都立八潮高等学校「沿革」（PDF）",
      "publisher": "東京都立八潮高等学校",
      "url": "https://yashio-h.metro.ed.jp/site/zen/content/200001316.pdf",
      "note": "大正7年の荏原郡立実科女学校から始まる年表。日付まで載る。locator はPDFのページ。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "toritsu-koyamadai-enkaku",
      "label": "東京都立小山台高等学校「沿革」",
      "publisher": "東京都立小山台高等学校",
      "url": "https://www.metro.ed.jp/koyamadai-h/our_school/history.html",
      "note": "大正12年の府立第八中学校から始まる全日制の年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "toritsu-koyamadai-teiji",
      "label": "東京都立小山台高等学校 定時制課程「沿革」",
      "publisher": "東京都立小山台高等学校",
      "url": "https://koyamadai-h.metro.ed.jp/site/tei/page_0000000_00035.html",
      "note": "昭和10年の府立第八夜間中学校から始まる定時制の年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "metrocit-enkaku",
      "label": "東京都立産業技術高等専門学校「沿革」",
      "publisher": "東京都立産業技術高等専門学校",
      "url": "https://www.metro-cit.ac.jp/information/history.html",
      "note": "前身の2校（品川・荒川）の沿革を左右に並べた表と、統合後の年表。品川の項目には左の列だけを使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "metrocit-access",
      "label": "東京都立産業技術高等専門学校「アクセス」",
      "publisher": "東京都立産業技術高等専門学校",
      "url": "https://www.metro-cit.ac.jp/information/access.html",
      "note": "品川キャンパスが東大井1丁目にあることの確認に使う。"
    },
    {
      "id": "rissho-kosho-6",
      "label": "『立正大学古書資料館通信』Vol.6（2018年3月）",
      "publisher": "立正大学図書館",
      "url": "https://rissho.repo.nii.ac.jp/record/9415/files/kosho06c.pdf",
      "note": "日蓮宗の教育機関の移り変わりを、当時の新聞や宗規にもとづいてまとめた解説。locator は冊子に印刷されたページ番号。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "rissho-episode",
      "label": "立正大学「立正大学のエピソード」",
      "publisher": "立正大学",
      "url": "https://www.ris.ac.jp/introduction/episode/index.html",
      "note": "大学の成り立ちと、戦後の学部の広がり。空襲で校舎が焼けたことは載るが、日付は書かれていない。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "rissho-gakucho",
      "label": "立正大学「歴代学長紹介」",
      "publisher": "立正大学",
      "url": "https://www.ris.ac.jp/introduction/presidents/index.html",
      "note": "歴代の学長と在任期間の表。"
    },
    {
      "id": "rissho-chuko-enkaku",
      "label": "立正大学付属立正中学校・高等学校「行学二道・沿革」",
      "publisher": "立正大学付属立正中学校・高等学校",
      "url": "https://www.rissho-hs.ac.jp/guide/target/",
      "note": "明治37年に大崎で開かれた中等科から続く年表。学校は平成25年に大田区西馬込へ移っている。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "hoshi-enkaku",
      "label": "星薬科大学「沿革」",
      "publisher": "星薬科大学",
      "url": "https://www.hoshi.ac.jp/gaiyou/enkaku/",
      "note": "明治44年からの年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "showa-enkaku",
      "label": "昭和医科大学「昭和医科大学の歴史」",
      "publisher": "昭和医科大学",
      "url": "https://www.showa-u.ac.jp/about_us/history/index.html",
      "note": "昭和3年の昭和医学専門学校の開校前後から令和7年までの年譜。「草創期」「成長・発展期」「充実期」に分かれる。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "seisen-enkaku",
      "label": "清泉女子大学「学校の沿革・設立母体」",
      "publisher": "清泉女子大学",
      "url": "https://www.seisen-u.ac.jp/overview/history.html",
      "note": "昭和10年の清泉寮からの沿革。横須賀から品川へ移った経緯が載る。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "seisen-shimadzu",
      "label": "清泉女子大学「旧島津家本邸と清泉女子大学のあゆみ」",
      "publisher": "清泉女子大学",
      "url": "https://www.seisen-u.ac.jp/shimadzu/history.html",
      "note": "建物の所有者である大学がまとめた、寛保3年からの土地と建物の年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "bunkyo-fuzoku-enkaku",
      "label": "文教大学付属中学校・付属高等学校「沿革」",
      "publisher": "文教大学付属中学校・高等学校",
      "url": "https://www.bunkyo.ac.jp/jsh/school-profile/history.html",
      "note": "昭和2年の立正幼稚園・立正裁縫女学校からの年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "hoyu-enkaku",
      "label": "朋優学院高等学校「教育理念/メッセージ/沿革」",
      "publisher": "朋優学院高等学校",
      "url": "https://www.ho-yu.ed.jp/education/message/",
      "note": "昭和21年の中延学園高等女学校からの年表。ページの下に所在地（西大井6丁目）が載る。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "sugino-ayumi",
      "label": "杉野服飾大学「大学の歩み」",
      "publisher": "杉野服飾大学",
      "url": "https://www.sugino-fc.ac.jp/about/ayumi/index.html",
      "note": "大正15年のドレスメーカースクールからの年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "sugino-museum",
      "label": "杉野学園衣裳博物館 公式サイト",
      "publisher": "杉野学園",
      "url": "https://www.costumemuseum.jp/access/index.html",
      "note": "博物館の所在地（上大崎4丁目）と収蔵の分野の確認に使う。"
    },
    {
      "id": "sgw-daigaku-renkei-2019",
      "label": "品川区「品川区と大学との連携推進2019」",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20191210134144/https://www.city.shinagawa.tokyo.jp/contentshozon/daigakurenkei2019.pdf",
      "note": "しながわ大学連携推進協議会の成り立ち・会員・活動を紹介する区の冊子。公式サイトのPDFは令和8年（2026年）10月のリニューアルで動いたため、リンクはインターネットアーカイブの保存版。"
    },
    {
      "id": "tokyo-kaijo-koen-shokai",
      "label": "東京都港湾局「海上公園の紹介」（平成29年12月）",
      "publisher": "東京都港湾局",
      "url": "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/24738_171225kaijoukouennosyoukai",
      "note": "公園ごとに、開園の日・広さ・所在地を1頁にまとめた資料。広さや設備は平成29年の時点のもの。"
    },
    {
      "id": "tokyo-kaijo-koen-gaiyo-r7",
      "label": "東京都港湾局「事業概要 令和7年版」第8章 新たな海上公園への取組",
      "publisher": "東京都港湾局",
      "url": "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/08kaijyoukouenr7",
      "note": "海上公園構想の経緯と、年度ごとに開園・拡張・移管した公園の表。都全体の資料なので、区内の公園だけを使う。locator は冊子に印刷されたページ番号。"
    },
    {
      "id": "spf-tennozu-2016",
      "label": "小泉武衡「『水辺空間の開発』に想う」（Ocean Newsletter 第389号、2016年10月20日）",
      "publisher": "笹川平和財団海洋政策研究所",
      "url": "https://www.spf.org/opri/newsletter/389_3.html",
      "note": "寺田倉庫の元取締役で、天王洲総合開発協議会の事務局長を務めた筆者による、再開発と水辺利用の回想。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "tennozu-isle-history",
      "label": "天王洲アイル「天王洲の歴史」",
      "publisher": "一般社団法人エリアマネジメントTENNOZ",
      "url": "https://www.e-tennoz.com/whatstennoz/history.html",
      "note": "再開発の始まりと、街のつくりの紹介。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20190610",
      "label": "品川区議会 建設委員会資料「天王洲地区における景観形成基準（案）について」（令和元年6月10日）",
      "publisher": "品川区議会",
      "url": "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/31061125.pdf",
      "note": "地区の成り立ちと、まちづくりに関わる団体の紹介を使う。基準は案の段階の資料なので、重点地区に指定された日の根拠にはしない。"
    },
    {
      "id": "tokyo-unga-tennozu-r6",
      "label": "東京都港湾局「運河ルネサンスによる取組（品川浦・天王洲地区）」令和6年度",
      "publisher": "東京都港湾局",
      "url": "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/250903_tennouzu",
      "note": "協議会の設立・地区の指定と、桟橋や水上レストランの設置の年月が載る1枚の資料。"
    },
    {
      "id": "tokyo-tokeiba-enkaku",
      "label": "東京都競馬株式会社「沿革」",
      "publisher": "東京都競馬株式会社",
      "url": "https://tokyotokeiba.co.jp/company/history/",
      "note": "大井競馬場の施設を持つ会社の年表。区外の施設の項目は使わない。"
    },
    {
      "id": "tokyo-shinagawa-byoin-enkaku",
      "label": "東京品川病院「病院沿革」",
      "publisher": "東京品川病院",
      "url": "https://tokyo-shinagawa.jp/about/history",
      "note": "昭和20年の東芝大井病院からの年表。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "ntt-kanto-byoin-enkaku",
      "label": "NTT東日本関東病院「病院概要」",
      "publisher": "NTT東日本関東病院",
      "url": "https://www.nmct.ntt-east.co.jp/aboutus/data/",
      "note": "所在地と、昭和26年からの沿革。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "nms-kanto-byoin-2015",
      "label": "亀山周二「『つなぐ』を使命としたNTT東日本関東病院」（日医大医会誌 11巻4号、2015年）",
      "publisher": "日本医科大学医学会",
      "url": "https://www.nms.ac.jp/sh/jmanms/pdf/011040205.pdf",
      "note": "当時の院長による病院の紹介。開設の経緯と、一般への開放の事情が載る。locator は雑誌のページ番号。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "jihs-enkaku",
      "label": "国立健康危機管理研究機構「沿革」",
      "publisher": "国立健康危機管理研究機構",
      "url": "https://www.jihs.go.jp/aboutus/history.html",
      "note": "国立感染症研究所の前身である国立予防衛生研究所の沿革を使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "nijl-shiryokan-40",
      "label": "『史料館の歩み四十年』（平成3年11月）",
      "publisher": "国文学研究資料館",
      "url": "https://kokubunken.repo.nii.ac.jp/record/3290/files/SH40H.pdf",
      "note": "史料館の建物（旧三井文庫）と開館式の写真の説明を使う。"
    },
    {
      "id": "nijl-10nen-2002",
      "label": "国文学研究資料館の「この10年」の概要（国文学研究資料館学術情報リポジトリ）",
      "publisher": "国文学研究資料館",
      "url": "https://kokubunken.repo.nii.ac.jp/record/1555/files/SJ302.pdf",
      "note": "平成4年度から平成14年度までの歩み。史料館の発足から後の経緯も載る。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "nijl-gaiyo-2016",
      "label": "『国文学研究資料館 概要』2016年度",
      "publisher": "国文学研究資料館",
      "url": "https://kokubunken.repo.nii.ac.jp/record/1941/files/SG2016J.pdf",
      "note": "戸越での創設と、立川への移転の経緯が載る。"
    },
    {
      "id": "archives-jad-nijl",
      "label": "国立公文書館「ジャパン・アーカイブズ・ディスカバリー」国文学研究資料館",
      "publisher": "国立公文書館",
      "url": "https://www.archives.go.jp/jad/repository/JP-1004914.html",
      "note": "史料館の設置から立川への移転までの年月と、移転前の所在地（品川区豊町）の確認に使う。"
    },
    {
      "id": "toc-enkaku",
      "label": "株式会社テーオーシー「会社案内」",
      "publisher": "株式会社テーオーシー",
      "url": "https://www.toc.co.jp/toc/ir-new/company/",
      "note": "星製薬としての創業からの沿革。区外の施設の項目は使わない。"
    },
    {
      "id": "meidensha-enkaku",
      "label": "株式会社明電舎「沿革」",
      "publisher": "株式会社明電舎",
      "url": "https://www.meidensha.co.jp/corporate/corp_05/",
      "note": "明治30年の創業からの年表。区内の工場と本社の項目だけを使う。"
    },
    {
      "id": "nikon-rekishi",
      "label": "株式会社ニコン「歴史」",
      "publisher": "株式会社ニコン",
      "url": "https://www.jp.nikon.com/company/corporate/history/",
      "note": "大正6年の創立からの年表。区内の工場と本社の項目だけを使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "togoshi-ginza-about",
      "label": "戸越銀座商店街「戸越銀座商店街について」",
      "publisher": "戸越銀座商店街連合会",
      "url": "https://www.togoshiginza.jp/about",
      "note": "商店街の成り立ちと地名の由来。言い伝えとして書かれた部分は、確からしさを「伝承」にする。"
    },
    {
      "id": "tokyo-mekama-rittai-2010",
      "label": "東京都建設局「東急目蒲線（目黒〜洗足駅付近間）連続立体交差事業」（平成22年2月）",
      "publisher": "東京都建設局",
      "url": "https://www.gaisokkyo.jp/doromanage/wp-content/uploads/2017/10/pro-22-7.pdf",
      "note": "事業の範囲・期間・費用と、地下鉄との直通運転の時期を使う。範囲は目黒区にもまたがる。"
    },
    {
      "id": "sgw-meguro-sen-rittai",
      "label": "品川区「目黒線連続立体交差事業」（平成19年3月20日更新、保存版）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20251105165040/http://www.city.shinagawa.tokyo.jp/PC/kankyo/kankyo-toshiseibi/kankyo-toshiseibi-shigaichi/hpg000001098.html",
      "note": "都市計画の決定から地下化の完了までの日付が載る。区の公式サイトの改修でページが無くなったため、保存版を指す。"
    },
    {
      "id": "meguro-tayori-18",
      "label": "目黒区教育委員会『めぐろ歴史資料館・文化財だより』第18号（令和5年3月）",
      "publisher": "目黒区教育委員会",
      "url": "https://www.city.meguro.tokyo.jp/documents/6303/tayori18.pdf",
      "note": "平成12年8月に目蒲線が目黒線と東急多摩川線に分かれたことを確かめるのに使う。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20201130",
      "label": "品川区議会 建設委員会資料「連続立体交差事業と駅周辺のまちづくりについて」（令和2年11月30日）",
      "publisher": "品川区議会",
      "url": "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2020.11.30.ken03.pdf",
      "note": "目黒線の立体化のあとの、線路跡の緑道と武蔵小山駅の駅前広場の説明を使う。"
    },
    {
      "id": "keikyu-rekishikan",
      "label": "京浜急行電鉄「京急歴史館」年代記",
      "publisher": "京浜急行電鉄",
      "url": "https://www.keikyu.co.jp/history/chronology05.html",
      "note": "会社の公式の年表。1990年の項は「飛躍期」のページ（chronology06.html）にある。区外の路線の項目は使わない。"
    },
    {
      "id": "norimono-togo-eki",
      "label": "乗りものニュース「『実は別々の駅でした』東京『統合駅』5選」",
      "publisher": "メディア・ヴァーグ",
      "url": "https://trafficnews.jp/post/113422/2",
      "note": "新馬場駅と旗の台駅の成り立ちの解説。区史と会社の年表に無い経緯を補うために使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "gatecity-osaki-gaiyo",
      "label": "ゲートシティ大崎「開発概要」",
      "publisher": "ゲートシティ大崎",
      "url": "https://www.gatecity.jp/about/outline.html",
      "note": "再開発の経緯と建物の概要。規模を比べる評価の言葉は使わない。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "sgw-osaki-higashi4-guideline",
      "label": "大崎駅東口第4地区まちづくり連絡会「大崎駅東口第4地区まちづくりガイドライン」（令和元年11月、保存版）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20241213082314/https://www.city.shinagawa.tokyo.jp/contentshozon2023/osaki_east4_gl_old.pdf",
      "note": "東口の再開発の完成の年を、ほかの資料と比べるために使う。"
    },
    {
      "id": "naikakufu-osaki-profile",
      "label": "内閣府「大崎駅周辺地域のプロフィール」（令和6年4月1日現在）",
      "publisher": "内閣府地方創生推進事務局",
      "url": "https://www.chisou.go.jp/tiiki/toshisaisei/kinkyuseibi_list/pdf/profile/13_oosakieki.pdf",
      "note": "都市再生緊急整備地域の中の再開発ごとに、面積・用途・着工と竣工の年月が載る。まだ完成していない事業は項目にしない。"
    },
    {
      "id": "tokyo-nishishinagawa-1",
      "label": "東京都都市整備局「西品川一丁目地区（組合施行）」",
      "publisher": "東京都都市整備局",
      "url": "https://www.toshiseibi.metro.tokyo.lg.jp/documents/d/toshiseibi/pdf_bosai_pdf_kushi_data_9_16",
      "note": "再開発の計画と経緯。竣工の日ではなく、工事完了の公告の日が載る。"
    },
    {
      "id": "tokyo-meguro-ekimae-saikaihatsu",
      "label": "東京都都市整備局「目黒駅前地区第一種市街地再開発事業」（平成30年3月31日現在、保存版）",
      "publisher": "東京都都市整備局",
      "url": "https://web.archive.org/web/20221207085936/https://www.toshiseibi.metro.tokyo.lg.jp/cpproject/field/meguro/saikaihatsu1.html",
      "note": "再開発の計画と、認可から完成までの年月。"
    },
    {
      "id": "tokyo-musashikoyama-palm",
      "label": "東京都都市整備局「武蔵小山パルム駅前地区第一種市街地再開発事業」",
      "publisher": "東京都都市整備局",
      "url": "https://www.toshiseibi.metro.tokyo.lg.jp/machizukuri/shigaichi_seibi/sai-kai/saikaihatsu/musasikoyama_9_18",
      "note": "再開発の計画と、認可から完成までの年月。"
    },
    {
      "id": "meguro-ringyo-shikenjo",
      "label": "目黒区「歴史を訪ねて 林業試験場」",
      "publisher": "目黒区",
      "url": "https://www.city.meguro.tokyo.jp/shougaigakushuu/bunkasports/rekishibunkazai/ringyo.html",
      "note": "試験場は目黒区と品川区にまたがっていた。昭和54年から昭和60年の区の月刊誌の記事をもとにした読み物。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "tokyo-rinshinomori-seibi-2020",
      "label": "東京都「都立林試の森公園の整備計画」答申（令和2年3月4日）",
      "publisher": "東京都公園審議会",
      "url": "https://www.kensetsu.metro.tokyo.lg.jp/documents/d/kensetsu/000047555",
      "note": "開園の日と、林業試験場の移転の決定から開園までの経緯を使う。locator は資料に印刷されたページ番号。"
    },
    {
      "id": "hara-museum-about",
      "label": "原美術館「美術館について」",
      "publisher": "アルカンシエール美術財団",
      "url": "https://www.haramuseum.or.jp/jp/hara/about/",
      "note": "美術館の開館から活動の終了までと、建物の紹介。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "bijutsutecho-hara-2020",
      "label": "美術手帖「いま、原美術館を見つめ直す。」",
      "publisher": "美術手帖",
      "url": "https://bijutsutecho.com/magazine/insight/19057",
      "note": "戦後の接収から美術館の開館までの経緯を補う。閉館の前に書かれたため、閉館の時期は美術館の公式サイトによる。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "bijutsutecho-hara-2021",
      "label": "美術手帖「品川の旧原美術館、解体工事へ」",
      "publisher": "美術手帖",
      "url": "https://bijutsutecho.com/magazine/news/headline/24067",
      "note": "解体工事の予定の期間を使う。工事が終わったことの根拠にはしない。"
    },
    {
      "id": "kume-museum-yurai",
      "label": "久米美術館「当館概要・由来」",
      "publisher": "久米美術館",
      "url": "https://kume-museum.com/museum/",
      "note": "目黒駅前の土地と久米家の関わり。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "okayama-ikedayama",
      "label": "岡山県東京事務所「池田山公園（品川区東五反田）岡山藩下屋敷」",
      "publisher": "岡山県",
      "url": "https://www.pref.okayama.jp/page/detail-29236.html",
      "note": "岡山藩の下屋敷の跡が公園になるまでの紹介。屋敷の広さは資料によって違うため、使わない。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "sgw-kanko-ikedayama",
      "label": "しながわ観光協会「池田山公園」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/tokyo-park-ikedayama/",
      "note": "開園の年を、ほかの資料と比べるために使う。"
    },
    {
      "id": "impress-gotanda-jp-2024",
      "label": "Impress Watch「ゆうぽうと跡地『五反田JPビル』開業」",
      "publisher": "インプレス",
      "url": "https://www.watch.impress.co.jp/docs/news/1587530.html",
      "note": "ゆうぽうとの正式の名と開業の日、跡地の建物の概要を使う。"
    },
    {
      "id": "imagica-rekishi",
      "label": "IMAGICA GROUP「IMAGICA GROUPの歴史」",
      "publisher": "株式会社IMAGICA GROUP",
      "url": "https://www.imagicagroup.co.jp/about/history.html",
      "note": "昭和10年の創業からの年表。区内の拠点の項目を使う。"
    },
    {
      "id": "rockonpro-imagica-2022",
      "label": "ROCK ON PRO「IMAGICAエンタテインメントメディアサービス 竹芝メディアスタジオ」（2022年8月25日）",
      "publisher": "ROCK ON PRO",
      "url": "https://pro.miroc.co.jp/works/imagicatakeeshiba-proceed2022/",
      "note": "五反田の拠点が閉じられたことを使う。移転の日は載っていない。"
    },
    {
      "id": "isuzu-enkaku",
      "label": "いすゞ自動車「歴史・沿革」",
      "publisher": "いすゞ自動車株式会社",
      "url": "https://www.isuzu-global.com/ja/company/history.html",
      "note": "昭和4年からの年表。区内の本社の項目を使う。"
    },
    {
      "id": "sgw-hyakunenryoku",
      "label": "品川区『しながわ百年力 品川区永年継続事業所顕彰事業』（平成30年1月17日、保存版）",
      "publisher": "品川区地域振興部商業・ものづくり課",
      "url": "https://web.archive.org/web/20240705092041/https://www.city.shinagawa.tokyo.jp/ct/other000092800/shinagawa100_v2.pdf",
      "note": "創業100年以上の区内の59の事業所を取材した冊子。創業の年や来歴は各事業所の話による。区の公式サイトの改修でファイルが無くなったため、保存版を指す。locator は冊子に印刷されたページ番号。無断での二次使用を禁じているので、沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "takigen-gaiyo",
      "label": "タキゲン製造「会社概要」",
      "publisher": "タキゲン製造株式会社",
      "url": "https://www.takigen.co.jp/corporate/profile",
      "note": "明治43年の創立からの沿革が載る。区内の店と工場の項目だけを使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "osaki-denki-enkaku",
      "label": "大崎電気工業「沿革」",
      "publisher": "大崎電気工業株式会社",
      "url": "https://www.osaki.co.jp/ja/profile/history.html",
      "note": "大正5年の創業からの年表。創業の場所は「東京都品川区」とだけある。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "tskg-enkaku",
      "label": "東洋製罐グループホールディングス「沿革」",
      "publisher": "東洋製罐グループホールディングス株式会社",
      "url": "https://www.tskg-hd.com/company/history/",
      "note": "大正6年の創立からの年表。区内の工場と本社の項目だけを使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "mitsumura-enkaku",
      "label": "光村印刷「沿革」",
      "publisher": "光村印刷株式会社",
      "url": "https://www.mitsumura.co.jp/about/history/",
      "note": "明治34年の創業からの年表。大崎への移転と、その前後の項目を使う。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "miura-gakuen-ayumi",
      "label": "学校法人三浦学園「学園のあゆみ」",
      "publisher": "学校法人三浦学園",
      "url": "http://www.miuragakuen.ac.jp/history.html",
      "note": "明治36年の音楽遊戯協会からの年表。豊町への移転の年は載っていないため、『しながわ百年力』による。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "shinagawa-gakugei-annai",
      "label": "品川学藝高等学校「学校案内」",
      "publisher": "品川学藝高等学校",
      "url": "https://shinagawa.ed.jp/guidance/",
      "note": "学校の沿革と、旧池田菊苗邸である1号館の歴史が載る。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "seiso-shinagawa-kankyo-2025",
      "label": "東京二十三区清掃一部事務組合「品川清掃工場環境報告書2025」",
      "publisher": "東京二十三区清掃一部事務組合",
      "url": "https://www.union.tokyo23-seisou.lg.jp/kojo/shinagawa/documents/er2025.pdf",
      "note": "初代の工場が開設した年月を使う。"
    },
    {
      "id": "seiso-shinagawa-gaiyo",
      "label": "東京二十三区清掃一部事務組合「品川清掃工場 概要」",
      "publisher": "東京二十三区清掃一部事務組合",
      "url": "https://www.union.tokyo23-seisou.lg.jp/shinagawa/kanri/kojo/shinagawa/gaiyo.html",
      "note": "いまの工場の着工としゅん工の年月、規模、建設費を使う。"
    },
    {
      "id": "seiso-ichikumi-jigyogaiyo-r8",
      "label": "東京二十三区清掃一部事務組合「事業概要（令和8年版）」",
      "publisher": "東京二十三区清掃一部事務組合",
      "url": "https://www.union.tokyo23-seisou.lg.jp/kikaku/kikaku/kumiai/shiryo/documents/jigyougaiyou8.pdf",
      "note": "平成12年からの事業史の年表と、熱の供給の説明を使う。locator のページ番号は資料に印刷されたもの。"
    },
    {
      "id": "tokyo-assess-shinagawa-seiso",
      "label": "東京都環境局「手続きの進捗状況 品川清掃工場更新事業（旧大井清掃工場更新事業）」",
      "publisher": "東京都環境局",
      "url": "https://www.kankyo1.metro.tokyo.lg.jp/archive/assessment/information/projects_list/208dtl.html",
      "note": "環境影響評価の手続きの記録。工事の完了の日と、名前が変わったことの裏付けに使う。"
    },
    {
      "id": "sgw-koen-daicho-r06",
      "label": "品川区『しながわの公園』（令和6年度、保存版）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20250314191637/https://www.city.shinagawa.tokyo.jp/contentshozon2024/shinagawanokouen_r06.pdf",
      "note": "令和6年4月1日現在の、区立公園・児童遊園・広場と、区内の都立公園の一覧。開設年月日、広さ、来歴が載る。廃止されたものも番号を残している。広さは令和6年のもので、開設したときの広さではない。locator は資料に印刷されたページ番号。沿革の文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "mlit-shutoko-koshin-2014",
      "label": "首都高速道路「首都高速道路の更新計画」（平成26年6月25日、資料2）",
      "publisher": "国土交通省",
      "url": "https://www.mlit.go.jp/common/001044539.pdf",
      "note": "首都高速道路株式会社が作り、国土交通省の国土幹線道路部会に出された資料。1号羽田線の東品川桟橋と鮫洲埋立部の、供用の年と構造を使う。"
    },
    {
      "id": "tokyo-toshizukuri-ayumi",
      "label": "東京都都市整備局『東京の都市づくりのあゆみ』第3章04「車社会の到来と地下鉄への移行」",
      "publisher": "東京都都市整備局",
      "url": "https://www.toshiseibi.metro.tokyo.lg.jp/keikaku_chousa_singikai/pdf/tokyotoshizukuri/3_04.pdf",
      "note": "昭和37年の京橋〜芝浦間の開通と、東京オリンピックに向けた整備の説明を使う。"
    },
    {
      "id": "mlit-shinagawa-sen-hyoka-r1",
      "label": "国土交通省「事後評価結果（令和元年度）首都高速中央環状品川線」",
      "publisher": "国土交通省",
      "url": "https://www.mlit.go.jp/road/ir/ir-hyouka/r1jigo/3_r1_025.pdf",
      "note": "区間、長さ、都市計画の決定・工事着手・供用の年度と、開通が遅れた理由が載る。"
    },
    {
      "id": "mlit-chuokanjo-koka",
      "label": "国土交通省「首都高都心部の渋滞が緩和」（中央環状線全線開通の効果）",
      "publisher": "国土交通省",
      "url": "https://www.mlit.go.jp/common/001101296.pdf",
      "note": "中央環状品川線の開通の年月と、全線開通の裏付けに使う。"
    },
    {
      "id": "ktr-tokyoko-tunnel",
      "label": "関東地方整備局 川崎国道事務所「東京港トンネル」",
      "publisher": "国土交通省 関東地方整備局",
      "url": "https://www.ktr.mlit.go.jp/kawakoku/kawakoku_index018.html",
      "note": "国道357号の東京港トンネルの、区間と開通の日が載る。並行する高速湾岸線のトンネルの開通の年は載っていない。"
    },
    {
      "id": "sgw-tokei-hamakawa-2022",
      "label": "第173回品川区都市計画審議会資料「東京都市計画下水道（浜川ポンプ場）の変更（廃止）」（令和4年3月24日、保存版）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20260419215823/https://www.city.shinagawa.tokyo.jp/ct/pdf/20181023175752_87.pdf",
      "note": "浜川ポンプ場と勝島ポンプ場の、稼働の年度と役割が載る。令和4年度から後は、資料の時点での予定。"
    },
    {
      "id": "tokyo-gesui-rekishi-h26",
      "label": "東京都下水道局 事業概要 第8章「東京下水道の歴史」",
      "publisher": "東京都下水道局",
      "url": "https://www.opendata.metro.tokyo.lg.jp/gesui/jg26_chapter08.pdf",
      "note": "平成26年6月までの、都の下水道の年表。区内のポンプ所と再生水の項目だけを使う。2段組みなので、年は段の流れに沿って読んだ。locator は資料に印刷されたページ番号。"
    },
    {
      "id": "shibusawa-shashi",
      "label": "渋沢社史データベース",
      "publisher": "公益財団法人 渋沢栄一記念財団",
      "url": "https://shashi.shibusawa.or.jp/",
      "note": "会社が出した歴史の本（社史）の年表・目次・索引・資料編を、言葉で引けるようにしたデータベース。locator には、もとの社史の書名と、年表の日付を書いた。社史の現物は見ておらず、データベースに載る年表の記載による。社史は会社の側の記録なので、「初めて」「最大」は社史の主張として書いた。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "meigaku-jonan-shinkin",
      "label": "森田正隆「城南信用金庫の経営研究⑵」（明治学院大学『経済研究』159号）",
      "publisher": "明治学院大学",
      "url": "https://meigaku.repo.nii.ac.jp/record/3158/files/keizai_159_1-40.pdf",
      "note": "『城南信用金庫史』や小原鐵五郎の著書をもとにした論文。前身の15組合の、設立の日・事務所・組合長の表が載る。locator は論文に印刷されたページ番号。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "smtrc-shinagawa-4",
      "label": "このまちアーカイブス「品川・荏原」4章「工業地となった大井町」",
      "publisher": "三井住友トラスト不動産株式会社",
      "url": "https://smtrc.jp/town-archives/city/shinagawa/p04.html",
      "note": "三井住友トラスト不動産が街ごとにまとめた歴史の紹介。locator は節の見出し。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "smtrc-shinagawa-5",
      "label": "このまちアーカイブス「品川・荏原」5章「交通の要衝としての歴史」",
      "publisher": "三井住友トラスト不動産株式会社",
      "url": "https://smtrc.jp/town-archives/city/shinagawa/p05.html",
      "note": "三井住友トラスト不動産が街ごとにまとめた歴史の紹介。locator は節の見出し。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "smtrc-shinagawa-6",
      "label": "このまちアーカイブス「品川・荏原」6章「住宅地と商業地」",
      "publisher": "三井住友トラスト不動産株式会社",
      "url": "https://smtrc.jp/town-archives/city/shinagawa/p06.html",
      "note": "三井住友トラスト不動産が街ごとにまとめた歴史の紹介。locator は節の見出し。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "smtrc-shinagawa-7",
      "label": "このまちアーカイブス「品川・荏原」7章「大正期・昭和初期の品川区域」",
      "publisher": "三井住友トラスト不動産株式会社",
      "url": "https://smtrc.jp/town-archives/city/shinagawa/p07.html",
      "note": "三井住友トラスト不動産が街ごとにまとめた歴史の紹介。locator は節の見出し。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "rengo-enkaku",
      "label": "レンゴー「沿革」",
      "publisher": "レンゴー株式会社",
      "url": "https://www.rengo.co.jp/company/milestones.html",
      "note": "三盛舎の創業の年月と、のちの名前を使う。"
    },
    {
      "id": "wakayama-yamada-isaburo",
      "label": "和歌山県文化情報アーカイブ「山田猪三郎」",
      "publisher": "和歌山県",
      "url": "https://wave.pref.wakayama.lg.jp/bunka-archive/senjin/yamada.html",
      "note": "大崎の飛行船の工場と、1号・3号飛行船の飛行を使う。"
    },
    {
      "id": "crd-yamada-hikosen",
      "label": "レファレンス協同データベース「明治43年9月に山田式1号飛行船が飛んだ区間を知りたい」",
      "publisher": "国立国会図書館",
      "url": "https://crd.ndl.go.jp/reference/entry/index.php?id=1000304172&page=ref_view",
      "note": "図書館が調べて答えた記録。飛行の日と区間、日付の食い違う本が示されている。"
    },
    {
      "id": "genron-ebarago-kaitakudan",
      "label": "星野博美「世界は五反田から始まった（20）武蔵小山の悲哀（2）」（『ゲンロンβ52』）",
      "publisher": "ゲンロン",
      "url": "https://webgenron.com/articles/gb052_05",
      "note": "朗惺寺の慰霊碑と、武蔵小山商店街が開拓団を送ったことの裏付けに使う。途中から会員向けの記事で、公開されている部分だけを読んだ。"
    },
    {
      "id": "h2o-enkaku",
      "label": "エイチ・ツー・オー リテイリング「沿革」",
      "publisher": "エイチ・ツー・オー リテイリング株式会社",
      "url": "https://www.h2o-retailing.co.jp/ja/company/history.html",
      "note": "大井の阪急百貨店の食品館の、閉店と開業の日を使う。"
    },
    {
      "id": "tepco-shinagawa-2003",
      "label": "東京電力「品川火力発電所の完成について」（平成15年8月20日）",
      "publisher": "東京電力株式会社",
      "url": "https://www.tepco.co.jp/cc/press/03082003-j.html",
      "note": "古い設備が止まった時期と、新しい設備の出力、運転を始めた日を使う。"
    },
    {
      "id": "suido-125nenshi",
      "label": "『東京近代水道125年史』",
      "publisher": "東京都水道局",
      "url": "https://www.waterworks.metro.tokyo.lg.jp/documents/d/waterworks/125nenshi",
      "note": "玉川水道の創設工事と買収の年月、荏原に置かれた市の水道の営業所の移り変わりを使う。locator は本に印刷されたページ番号。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "smtrc-jiyugaoka-3",
      "label": "このまちアーカイブス「自由が丘・田園調布」3章「都市郊外としての発展」",
      "publisher": "三井住友トラスト不動産株式会社",
      "url": "https://smtrc.jp/town-archives/city/jiyugaoka/p03.html",
      "note": "三井住友トラスト不動産が街ごとにまとめた歴史の紹介。locator は節の見出し。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。品川町などに水を送った玉川水道の節だけを使う。"
    },
    {
      "id": "smtrc-omori-6",
      "label": "このまちアーカイブス「大森・蒲田」6章「『京浜運河』開削計画と『平和島』の変遷」",
      "publisher": "三井住友トラスト不動産株式会社",
      "url": "https://smtrc.jp/town-archives/city/omori/p06.html",
      "note": "三井住友トラスト不動産が街ごとにまとめた歴史の紹介。locator は節の見出し。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。東品川から移った俘虜収容所の節だけを使う。"
    },
    {
      "id": "tokyo-shijo-nenpyo",
      "label": "「中央卸売市場の年表」",
      "publisher": "東京都中央卸売市場",
      "url": "https://www.shijou.metro.tokyo.lg.jp/documents/d/shijou/shijouchronology",
      "note": "荏原分場（のちの荏原市場）の計画・完成・業務開始と廃止の年月を使う。locator は年表の年月。"
    },
    {
      "id": "pow-research-camps",
      "label": "POW研究会「日本国内の捕虜収容所」",
      "publisher": "POW研究会",
      "url": "http://www.powresearch.jp/jp/archive/camplist/index.html",
      "note": "戦争中の捕虜について調べている市民の研究会の一覧。品川に置かれた収容所と病院の、日付と場所を使う。個人の名前は書かない。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "shinagawa-shouei-enkaku",
      "label": "品川翔英中学校・高等学校「学校概要・沿革」",
      "publisher": "学校法人小野学園",
      "url": "https://www.shinagawa-shouei.ac.jp/jhhs/about/history/",
      "note": "学校の創立と改称、移転の年月を使う。創立した人の名前は書かない。"
    },
    {
      "id": "tokyo-kansa-shutoko-2003",
      "label": "首都高速道路公団に対する監査の報告（平成15年財政援助団体等監査）",
      "publisher": "東京都監査事務局",
      "url": "https://www.kansa.metro.tokyo.lg.jp/documents/d/kansa/15zaien362",
      "note": "首都高速道路の路線ごとの区間・長さ・使われ始めた年度の表と、2号線の高架下の建物の説明を使う。"
    },
    {
      "id": "jrf-railgate-2019",
      "label": "JR貨物「『東京レールゲートWEST』建物賃貸借予約契約の締結について」（2019年8月8日）",
      "publisher": "日本貨物鉄道株式会社",
      "url": "https://www.jrfreight.co.jp/info/2019/files/20190808_02.pdf",
      "note": "東京貨物ターミナル駅の所在地の裏付けに使う。"
    },
    {
      "id": "sgw-machizukuri-iinkai-20040701",
      "label": "品川区議会 街づくり特別委員会会議録（平成16年7月1日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6280#one",
      "note": "特定街区の制度を使った区内の地区の説明。御殿山ヒルズの場所の確認に使う。本文は収録済みの data/minutes/h16/h16-20040701-16.js で読んだ。"
    },
    {
      "id": "sgw-rekishikan-showa100-list",
      "label": "品川歴史館リニューアル1周年記念企画展「昭和100年 しながわめぐり」展示資料リスト",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20260422072752/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/moyoshi/syouwa100list.pdf",
      "note": "展覧会の資料目録（4頁）。資料名・年代・所蔵が並ぶだけで、解説は無い。写真の題名と年を、出来事の裏付けの一つとして使う。locator は目録の頁と資料名。文章は写さず、年・数・場所の事実だけを自分の言葉で書いている。"
    },
    {
      "id": "tokokai-shinagawa-todai",
      "label": "燈光会「ペーパークラフト NO.182 品川燈台（初代）」",
      "publisher": "公益社団法人燈光会",
      "url": "https://www.tokokai.org/tkkwp/wp-content/uploads/2018/01/P182_Shinagawa.pdf",
      "note": "灯台の紙の模型の型紙（2頁）。1頁に、灯台の大きさ・光り方・設置年月が、明治44年3月の航路標識便覧表の数字として載る。社史の日付との食い違いを残すために使う。文章は写さず、年月日だけを書いた。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-13",
      "label": "品川歴史館解説シートNo.13「東海道品川宿」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20211215112234/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs13l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-14",
      "label": "品川歴史館解説シートNo.14「江戸野菜の名産地・品川の農業」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161721/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs14l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-15",
      "label": "品川歴史館解説シートNo.15「品川用水 −品川の村に水が来るまで−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161455/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs15l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-17",
      "label": "品川歴史館解説シートNo.17「品川の漁業 −品川浦と大井御林浦−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161514/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs17l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-18",
      "label": "品川歴史館解説シートNo.18「江戸の大名屋敷 −熊本藩戸越屋敷−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20211018200525/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs18l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-21",
      "label": "品川歴史館解説シートNo.21「古代の村のくらし −大井鹿島遺跡−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161440/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs21l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-27",
      "label": "品川歴史館解説シートNo.27「東海寺と沢庵」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20211215050425/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs27l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-28",
      "label": "品川歴史館解説シートNo.28「中世品川のにぎわい」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161514/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs28l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-29",
      "label": "品川歴史館解説シートNo.29「品川御殿」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211183403/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs29l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-01",
      "label": "品川歴史館解説シートNo.1「品川宿の宿並模型 −江戸・品川へのプロローグ−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161431/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs01l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。PDFの文字の層は読み取りの誤りが多いので、年・数は前後の文脈と照らして読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-04",
      "label": "品川歴史館解説シートNo.4「江戸名所 品川 −品川宿の四季−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220212013810/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs04l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。PDFの文字の層は読み取りの誤りが多いので、年・数は前後の文脈と照らして読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-05",
      "label": "品川歴史館解説シートNo.5「品川の富士講」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161511/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs05l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-11",
      "label": "品川歴史館解説シートNo.11「中世の石塔 −板碑・宝篋印塔・五輪塔−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161431/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs11l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。画像のPDFで文字の層が無く、目で読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-16",
      "label": "品川歴史館解説シートNo.16「誕生！日本初の洋式ガラス工場 −近代ガラス工業の発祥と品川−」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20210909043948/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs16l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。PDFの文字の層は読み取りの誤りが多いので、年・数は前後の文脈と照らして読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。（2頁目は画像でも確かめた）"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-23",
      "label": "品川歴史館解説シートNo.23「御殿山外国公使館の建設と焼き討ち事件」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20210117054859/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs23l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。PDFの文字の層は読み取りの誤りが多いので、年・数は前後の文脈と照らして読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-24",
      "label": "品川歴史館解説シートNo.24「常滑の大甕」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161508/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs24l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。PDFの文字の層は読み取りの誤りが多いので、年・数は前後の文脈と照らして読んだ。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-gyozaisei-iinkai-20170613",
      "label": "品川区議会 行財政改革特別委員会会議録（平成29年6月13日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6030#one",
      "note": "経理課長の答弁（説明）。総合庁舎の構成と竣工の年の確認に使う。本文は収録済みの data/minutes/h29/h29-20170613-14.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-machizukuri-iinkai-20020611",
      "label": "品川区議会 街づくり特別委員会会議録（平成14年6月11日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6234#one",
      "note": "都市開発課長の答弁（説明）。旧国鉄大井工場地区整備構想（大井プレイス）をまとめた年の確認に使う。本文は収録済みの data/minutes/h14/h14-20020611-16.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20030609",
      "label": "品川区議会 建設委員会会議録（平成15年6月9日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3752#one",
      "note": "都市開発課長の答弁（説明）。旧国鉄大井工場地区の整備構想をまとめた年の確認に使う。本文は収録済みの data/minutes/h15/h15-20030609-8.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-machizukuri-iinkai-20011129",
      "label": "品川区議会 街づくり特別委員会会議録（平成13年11月29日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6220#one",
      "note": "建築課長の答弁（説明）。細街路拡幅整備事業を始めた年の確認に使う。本文は収録済みの data/minutes/h13/h13-20011129-16.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20130121",
      "label": "品川区議会 建設委員会会議録（平成25年1月21日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4062#one",
      "note": "建築課長の答弁（説明）。細街路拡幅整備の実績の確認に使う。本文は収録済みの data/minutes/h25/h25-20130121-8.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-somu-iinkai-20060605",
      "label": "品川区議会 総務委員会会議録（平成18年6月5日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=1720#one",
      "note": "広報広聴課長の答弁（説明）。区のホームページを開設した年の確認に使う。本文は収録済みの data/minutes/h18/h18-20060605-5.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-somu-iinkai-20140609",
      "label": "品川区議会 総務委員会会議録（平成26年6月9日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=1984#one",
      "note": "広報広聴課長の答弁（説明）。区のホームページの開設の年（年度）の確認に使う。本文は収録済みの data/minutes/h26/h26-20140609-5.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kumin-iinkai-20040604",
      "label": "品川区議会 区民委員会会議録（平成16年6月4日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2394#one",
      "note": "区民課長の答弁（説明）。品川文化振興事業団を開いた年と運営する施設の確認に使う。本文は収録済みの data/minutes/h16/h16-20040604-6.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kumin-iinkai-20130610",
      "label": "品川区議会 区民委員会会議録（平成25年6月10日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2666#one",
      "note": "文化スポーツ振興課長の答弁（説明）。品川文化振興事業団を設けた年と運営する施設の確認に使う。本文は収録済みの data/minutes/h25/h25-20130610-6.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kosei-iinkai-20010605",
      "label": "品川区議会 厚生委員会会議録（平成13年6月5日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2988#one",
      "note": "障害者福祉課長の答弁（説明）。心身障害者福祉会館の開設の年の確認に使う。本文は収録済みの data/minutes/h13/h13-20010605-7.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kosei-iinkai-20140609",
      "label": "品川区議会 厚生委員会会議録（平成26年6月9日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3386#one",
      "note": "障害者福祉課長の答弁（説明）。心身障害者福祉会館の開設の年と事業の確認に使う。本文は収録済みの data/minutes/h26/h26-20140609-7.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kessan-iinkai-20011009",
      "label": "品川区議会 決算特別委員会会議録（平成13年10月9日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=1188#one",
      "note": "道路公園課長の答弁（説明）。みどりの条例を制定した年と緑化の指導の確認に使う。本文は収録済みの data/minutes/h13/h13-20011009-4.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20090120",
      "label": "品川区議会 建設委員会会議録（平成21年1月20日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3934#one",
      "note": "道路公園課長の答弁（説明）。緑の基本構想・みどりの条例・緑化推進計画の年の確認に使う。本文は収録済みの data/minutes/h21/h21-20090120-8.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kosei-iinkai-20050606",
      "label": "品川区議会 厚生委員会会議録（平成17年6月6日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3112#one",
      "note": "福祉高齢事業部の副参事の答弁（説明）。品川介護福祉専門学校の開校の年と卒業生の数の確認に使う。本文は収録済みの data/minutes/h17/h17-20050606-7.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kumin-iinkai-20060605",
      "label": "品川区議会 区民委員会会議録（平成18年6月5日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2458#one",
      "note": "産業振興課長の答弁（説明）。中小企業センターを開設した年と入っている学校の確認に使う。本文は収録済みの data/minutes/h18/h18-20060605-6.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kumin-iinkai-20090601",
      "label": "品川区議会 区民委員会会議録（平成21年6月1日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2550#one",
      "note": "地域活動課長の答弁（説明）。山北町・早川町と協定を結んだ年の確認に使う。本文は収録済みの data/minutes/h21/h21-20090601-6.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kumin-iinkai-20160222",
      "label": "品川区議会 区民委員会会議録（平成28年2月22日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2744#one",
      "note": "商業・ものづくり課長の答弁（説明）。消費者センターの設置条例をつくった年の確認に使う。本文は収録済みの data/minutes/h28/h28-20160222-6.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-kensetsu-iinkai-20010702",
      "label": "品川区議会 建設委員会会議録（平成13年7月2日）",
      "publisher": "品川区議会",
      "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3692#one",
      "note": "下水道河川課長の答弁（説明）。鮫洲入江埋立工事に着手した年の確認に使う。本文は収録済みの data/minutes/h13/h13-20010702-8.js で読んだ。会議録検索の個別ページは機械取得が禁止されているため、リンク先の確認はしていない。"
    },
    {
      "id": "sgw-machizukuri-ayumi",
      "label": "品川区「第2章 品川区の概況と課題」2.1 市街地形成のあゆみ（まちづくりの検討資料）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20240608062807/https://www.city.shinagawa.tokyo.jp/ct/other000036600/02dai2syou1-ayumi.pdf",
      "note": "大名下屋敷から鉄道・道路・区画整理・工業・近年の市街地整備までを、年代順にまとめた区の資料（PDFの作成は平成24年）。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。まちづくりマスタープランの検討資料と見られるが、資料自体には計画名が書かれていない。記事は転載せず、年・数・場所の事実だけを自分の言葉で書いている。locator のページ数は資料に印刷されたページ番号（PDFのページ数より1大きい）。"
    },
    {
      "id": "sgw-koho-20140801",
      "label": "広報しながわ（2014年8月1日号・品川区史特集号）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20250420193802/https://www.city.shinagawa.tokyo.jp/ct/other000053100/kouhou20140801kushi.pdf",
      "note": "『品川区史 2014』の刊行を知らせる特集号（全4ページ）。2ページ目に、同書の戸越公園の歴史（350〜351頁）と中世の大井・大井氏（322〜323頁）の見開きが誌面見本として載る。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。記事は転載せず、年・数・場所の事実だけを自分の言葉で書いている。locator は広報のページ数と、見本に載る『品川区史 2014』のページ。"
    },
    {
      "id": "sgw-koho-20160901",
      "label": "広報しながわ（2016年9月1日号・区制70周年特集号）",
      "publisher": "品川区",
      "url": "https://web.archive.org/web/20160910081409/https://www.city.shinagawa.tokyo.jp/ct/other000074400/kouhou20160901kusei70.pdf",
      "note": "区制70周年（平成29年）を前にした特集号（全12ページ）。昭和20年代から平成までの区の歩みを年代別にまとめている。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。記事は転載せず、年・数・場所の事実だけを自分の言葉で書いている。locator のページ数は特集号のページ（PDFのページ番号と同じ）。"
    },
    {
      "id": "sgw-library-nenpo",
      "label": "品川区立図書館事業年報（令和7年度）",
      "publisher": "品川区立図書館",
      "url": "https://library.city.shinagawa.tokyo.jp/Portals/0/images/shinagawa/PDF/R7%E5%B9%B4%E5%BA%A6%20%E5%93%81%E5%B7%9D%E5%8C%BA%E7%AB%8B%E5%9B%B3%E6%9B%B8%E9%A4%A8%E4%BA%8B%E6%A5%AD%E5%B9%B4%E5%A0%B1.pdf",
      "note": "区立図書館が毎年まとめる事業の報告書（PDF）。巻末の「七 品川区立図書館の沿革」に、大正12年（1923年）の荏川町文庫から令和8年（2026年）までの年月つきの表がある。事項は図書館の運営の記録で、貸出規則の改正や講演会の開催なども並ぶため、区の出来事として足せるもの（開館・改称・移転・改築・制度の導入）だけを拾った。年報は毎年改められ、locator には年度版（令和7年度）と、印刷されたページ番号を書く。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-02",
      "label": "品川歴史館解説シート「大森貝塚」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161506/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs02l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-06",
      "label": "品川歴史館解説シートNo.6「品川の学童疎開」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161633/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs06l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-08",
      "label": "品川歴史館解説シート「品川の鉄道」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161524/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs08l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-09",
      "label": "品川歴史館解説シートNo.9「品川の学校」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20160222055542/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs09l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-12",
      "label": "品川歴史館解説シート「品川の海苔」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161444/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs12l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-19",
      "label": "品川歴史館解説シートNo.19「品川の電球工業」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20210204231918/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs19l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-22",
      "label": "品川歴史館解説シートNo.22「伊豆長八の漆喰鏝絵」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161426/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs22l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-25",
      "label": "品川歴史館解説シートNo.25「品川ゆかりの文人たち（1）」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220211161437/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs25l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-26",
      "label": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20220126060649/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs26l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "sgw-rekishikan-kaisetsu-30",
      "label": "品川歴史館解説シートNo.30「品川の横穴墓」",
      "publisher": "品川区立品川歴史館",
      "url": "https://web.archive.org/web/20210715165313/https://www.city.shinagawa.tokyo.jp/jigyo/06/historyhp/pdf/pub/kaisetsu/cs30l.pdf",
      "note": "品川歴史館の2ページの解説シート。公式サイトのPDFは令和8年（2026年）10月のリニューアルで404になったため、リンクはインターネットアーカイブの保存版。著作権は品川歴史館にあり、本文は転載せず、年月日・場所・数の事実だけを自分の言葉で書いている。locator のページ数はシートの1頁目・2頁目。"
    },
    {
      "id": "bunka-online",
      "label": "文化遺産オンライン",
      "publisher": "文化庁",
      "url": "https://online.bunka.go.jp/",
      "note": "国が指定・登録した文化財の個別ページ。品川区は21件（prefecture_cd=13&city_code=13109）。利用条件で本文の転用が禁じられているため、解説は転載せず、指定年月日・所在地・時代・法量などの事実だけを使っている。robots.txt の Crawl-Delay は10秒。"
    },
    {
      "id": "nabunken-sitereports",
      "label": "全国文化財総覧（遺跡抄録）",
      "publisher": "奈良文化財研究所・島根大学附属図書館",
      "url": "https://sitereports.nabunken.go.jp/ja/list/13/13109",
      "note": "発掘調査報告書の書誌と遺跡抄録。品川区は発行機関一覧（東京都 → 品川区）から開く報告書の個別ページだけを使う（robots.txt が禁じる /ja/search* には触れない）。著作権は発行元の自治体等にあるため、報告書の本文は転載せず、遺跡名・調査期間・調査原因・時代・主な遺構と遺物・緯度経度という事実だけを使っている。取得は11秒間隔。"
    },
    {
      "id": "kunishitei",
      "label": "国指定文化財等データベース",
      "publisher": "文化庁",
      "url": "https://kunishitei.bunka.go.jp/bsys/index",
      "note": "国が指定・登録・選定した文化財の一元検索。区公式の「区内にある都および国の指定文化財」には指定年月日の欄が無いため、国指定分の日付をここで確かめた。都指定は載っていない。同名の別物があるので、所在地か所有者まで照合している。"
    },
    {
      "id": "sgw-library",
      "label": "品川区立図書館「品川ゆかりの人物」",
      "publisher": "品川区立図書館",
      "url": "https://library.city.shinagawa.tokyo.jp/tabid/337/Default.aspx",
      "note": "品川区にゆかりのある38人を紹介する地域資料のページ（2024年10月11日更新）。没年の記載が無く存命とみられる2人は人物事典に載せていない。サイトの文書の権利は品川区に帰属すると明記されているため、評伝の本文は転載せず、生没年・住んだ場所・墓の場所・作品の所在といった事実だけを使っている。"
    },
    {
      "id": "sgw-library-reference",
      "label": "品川区立図書館「レファレンス事例集」",
      "publisher": "品川区立図書館",
      "url": "https://library.city.shinagawa.tokyo.jp/tabid/176/Default.aspx",
      "note": "図書館に寄せられた質問と、司書が調べた回答の事例集。島津山・池田山・花房山の名の由来を、『品川区史料（十三）品川の地名』などを根拠に答えている。各回答に「何年何月何日時点」と書かれている。サイトの文書の権利は品川区に帰属し無断転載は禁止されているため、本文は転載せず、由来の事実だけを自分の言葉で使っている。"
    },
    {
      "id": "capa-sasamoto",
      "label": "CAPA CAMERA WEB「日本初の女性報道写真家・笹本恒子さんが107歳で逝去」",
      "publisher": "CAPA CAMERA WEB",
      "url": "https://getnavi.jp/capa/news/416519/",
      "note": "写真雑誌の訃報記事。区立図書館のページには笹本恒子の没年が無いため、没年月日をここで確かめた。事実だけを使っている。"
    },
    {
      "id": "sgw-kanko-ryoma-zo",
      "label": "しながわ観光協会「坂本龍馬像」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/sakamotoryoumazou/",
      "note": "立会川の龍馬像と浜川砲台の由来を使う。"
    },
    {
      "id": "sgw-kanko-oyama-bochi",
      "label": "しながわ観光協会「東海寺大山墓地」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/toukaiji-ooyamabochi/",
      "note": "墓地に眠る人物を確かめる。"
    },
    {
      "id": "sgw-kanko-tenmyokokuji",
      "label": "しながわ観光協会「天妙国寺」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/tenmyoukokuji/",
      "note": "境内に墓がある人物を確かめる。"
    },
    {
      "id": "sgw-kanko-raifukuji",
      "label": "しながわ観光協会「来福寺」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/raifukuji/",
      "note": "境内の碑の由来を使う。"
    },
    {
      "id": "sgw-kanko-ryusuin",
      "label": "しながわ観光協会「隆崇院」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/ryusuin/",
      "note": "境内に墓がある人物を確かめる。"
    },
    {
      "id": "sgw-kanko-seikoin",
      "label": "しながわ観光協会「清光院・奥平家墓域」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/seikouin/",
      "note": "庭園の塔の由来を使う。"
    },
    {
      "id": "sgw-kanko-kume-museum",
      "label": "しながわ観光協会「久米美術館」",
      "publisher": "しながわ観光協会",
      "url": "https://shinagawa-kanko.or.jp/spot/kumemuseum/",
      "note": "美術館の由来となった人物を確かめる。"
    },
    {
      "id": "ndl-authorities",
      "label": "国立国会図書館「Web NDL Authorities」",
      "publisher": "国立国会図書館",
      "url": "https://id.ndl.go.jp/auth/ndla",
      "note": "人物の生没年を確かめるために使う。品川との関わりは、各人物に併記した別の出典による。"
    },
    {
      "id": "sgw-meiyo-kumin",
      "label": "品川区「品川区名誉区民」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kusei/kuseishiryo/1009630/1005449.html",
      "note": "名誉区民の贈呈年月日・功績・略歴の一覧（2026年10月1日更新）。住んだ場所は書かれていないため、人物事典では地区を区全域にしている。"
    },
    {
      "id": "sgw-senkyo-kako",
      "label": "品川区「過去の選挙結果」",
      "publisher": "品川区",
      "url": "https://www.city.shinagawa.tokyo.jp/kusei/senkyo/1010843/1010763.html",
      "note": "選挙管理委員会事務局が開票結果のPDFを並べた一覧（2026年12月9日更新）。区長選は平成30年以降の結果を読める。PDFは文字情報が無いものがあり、画像で読んだ。本文は転載せず、得票などの事実だけを使う。"
    },
    {
      "id": "tendai-gansan-daishi",
      "label": "天台宗 法話集 No.13「元三大師さま」",
      "publisher": "天台宗宗務庁",
      "url": "https://www.tendai.or.jp/houwashuu/kiji.php?nid=14",
      "note": "元三大師の呼び名を、正月三日の命日にちなむと説く法話。宗派の法話であり、学術的な伝記ではない。本文は転載せず事実だけを使う。"
    },
    {
      "id": "ehime-art-oki-kangaku",
      "label": "愛媛県美術館 企画展「生誕200年 沖冠岳と江戸絵画展」（2018年）",
      "publisher": "愛媛県美術館",
      "url": "https://www.ehime-art.jp/exhibition/detail/ba1e70a8-512e-4522-9a56-f115f2d160a3",
      "note": "沖冠岳の生誕200年を記念した展覧会の案内ページ。沖冠岳（1817〜1876）を今治に生まれ、京で修行し江戸で活躍した画家と紹介する。展覧会の案内文であり、論文ではない。本文は転載せず事実だけを使う。"
    },
    {
      "id": "liu-erin-2019",
      "label": "劉家幸「日本黃檗三祖慧林性機生平著作考述」（『佛光學報』）",
      "publisher": "國立臺灣大學圖書館 佛學數位圖書館（書誌・抄録）",
      "url": "https://buddhism.lib.ntu.edu.tw/jp/search/search_detail.jsp?seq=592449",
      "note": "慧林性機の生涯と著作を調べた研究論文。書誌ページの抄録だけを読み、本文は未精読。抄録は慧林性機を黄檗宗の第三祖とし、1609〜1681年と記す。区の解説の「元禄16年に開山」との食い違いを確かめるために使った。"
    },
    {
      "id": "shinchosha",
      "label": "新潮社 著者紹介",
      "publisher": "新潮社",
      "url": "https://www.shinchosha.co.jp/book/115621/",
      "note": "作品の刊行元による著者の略歴。区立図書館の記述と受賞年が食い違ったときの裏付けに使っている。"
    },
    {
      "id": "gsi-tile",
      "label": "地理院タイル",
      "publisher": "国土地理院",
      "url": "https://maps.gsi.go.jp/development/ichiran.html",
      "note": "淡色地図と年代別の空中写真。古地図・今昔比較の背景に使用。"
    },
    {
      "id": "gsi-address",
      "label": "国土地理院 住所検索API",
      "publisher": "国土地理院",
      "url": "https://msearch.gsi.go.jp/address-search/AddressSearch",
      "note": "住所から緯度経度を求めるのに使用。"
    }
  ],

  // データファイルの一覧。各ページはここを見て、必要なものだけを読み込む。
  // 件数が増えて1本が重くなったときは、ここを時代別の分割ファイルに
  // 差し替えればページ側を直さずに済む（data/site.js の years と同じ考え方）。
  "files": {
    "events": "data/rekishi-events.js",
    "places": "data/rekishi-places.js",
    "people": "data/rekishi-people.js",
    "names": "data/rekishi-names.js",
    "areas": "data/rekishi-areas.js"
  }
};
