// 品川区議会DB データファイル（「品川の歴史」の地名の由来）
//
// 語彙（地名の種類・地区・確実性・出典）は data/rekishi.js が正。
//
// 掲載の約束:
//  - 由来は、出典で確認できたものだけ origin に書く。
//    確認できていないものは origin を null のままにする。
//    よく知られている説でも、出典で確かめていなければ書かない。
//  - 説が分かれるものは variants に説ごとの出典を付けて並べる。
//  - 由来が分からない旧地名も、公式資料のどこに現れるかが分かれば載せる。
//    「どこで確かめられるか」が分かること自体が、調べるときの手がかりになる。
//
// 出典は品川区公式「指定文化財」、しながわデジタルアーカイブの
// 「住居表示新旧対照表」（旧町名の現在地）、品川区史 通史編 上巻（村名などの由来）。
// 収録は区内の地名の一部にとどまる。広報しながわの地名連載は現在たどり着けない
// （docs/rekishi-plan.md 参照）。
window.SHINAGAWA_DB = window.SHINAGAWA_DB || { site: null, years: {} };
window.SHINAGAWA_DB.rekishiNames = {
  "schemaVersion": 1,
  "updatedAt": "2026-12-18",
  "note": "品川区の地名について、出典で確認できた由来と、公式資料に現れる旧地名を集めています。由来が確認できていないものは、その旨を明示しています。",
  "scopeNote": "出典は品川区公式「指定文化財」の解説、住居表示新旧対照表、品川区史です。収録しているのは区内の地名の一部にとどまります。",
  "items": [
    {
      "id": "nm-oi",
      "name": "大井",
      "kana": "おおい",
      "nameKind": "current-town",
      "summary": "光福寺に湧いた泉に由来すると伝えられる地名です。現在も大井・西大井・東大井・南大井として残ります。",
      "origin": "光福寺の墓地にある横穴式の井戸のかたわらに、「開基了海上人産湯井 当地名はこの井泉より起る」と記した石碑が立っています。寺伝では、松の木の下から忽然と湧き出した泉の水を産湯として子を沐浴させ、松丸と名づけ、この井戸を「大井」と命名したとされ、大井の地名はこの泉に由来すると伝えられています。",
      "description": "寺伝によれば、元久の乱によって東国に流された頭中将光福は、当時の荏原郡を支配していた紀実経のもとに身を寄せ、実経の娘を妻としました。子が無かったため蔵王権現に子授けを祈願したところ、妻は白布を呑む夢を見て懐妊し、建保元年（1213年）に男児を産みます。この男児がのちの了海で、天台宗であった神宮寺を真宗に改め、父の名をとって光福寺と改称したと伝えられています。",
      "areas": ["oi"],
      "categories": ["placename"],
      "certainty": "tradition",
      "variants": [
        {
          "claim": "頭中将の名は「光福」とされるが、「光政」とする説もあると出典に併記されている。",
          "ref": "sgw-bunkazai",
          "locator": "大井地区の指定文化財 史跡第12号「大井の井」"
        },
        {
          "claim": "区史は、村内の光福寺境内の古井戸を建仁元年（1201年）に掘ったものとし、土地の人がこれを「大井」と呼んだことから周辺を大井と呼ぶようになったとする説を紹介している。掘った年は、寺伝が語る了海の誕生（建保元年・1213年）より前になっている。このほか、井田の広大な郷説・大井氏の居住説・大藺説が並ぶ（大井村の項に記載）。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「大井村」437〜443頁"
        }
      ],
      "relatedPlaces": ["pl-3963af8d45"],
      "relatedEvents": ["ev-1213-ryokai-birth"],
      "relatedNames": ["nm-9022811a", "nm-8fdf19ba", "nm-db024c16", "nm-f2ceb41c", "nm-22d5f5ec", "nm-513b2b1d", "nm-1c9f5015", "nm-dbc67c5e"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大井地区の指定文化財 史跡第12号「大井の井」" }],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kijinomiya",
      "name": "雉子ノ宮",
      "kana": "きじのみや",
      "nameKind": "other",
      "summary": "三代将軍徳川家光の鷹狩りに由来すると伝えられる社名です。江戸時代の初めまでは「大鳥大明神」と呼ばれていました。",
      "origin": "家光がこの付近で鷹狩りをした折、一羽の白いキジが神社の森に逃げ込んで見えなくなったことから、家光が神社の名を「雉子ノ宮」と呼ぶよう命じ、以来そう称したと伝えられています。",
      "description": "雉子神社は文明年間（1469〜1487年）の創建と伝えられる古い神社で、いまも「雉子ノ宮」の名で親しまれています。",
      "areas": ["osaki"],
      "categories": ["placename", "temple"],
      "certainty": "tradition",
      "relatedPlaces": ["pl-9aaa87e538"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大崎地区の指定文化財 古文書「雉子神社文書」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-kuzuhara",
      "name": "葛原",
      "kana": "くずはら",
      "nameKind": "other",
      "summary": "旧中延村にある葛原神社の名で、平氏の始祖とされる葛原親王の名に由来します。",
      "origin": "葛原の名は、この地域を開拓した中延村の旧家・鏑木家の祖とされる、平氏の始祖・葛原親王（桓武天皇の第三皇子）の名に由来します。",
      "description": "葛原神社（妙見社）は旧中延村の持ちで、鏑木家の氏神でした。日蓮宗で妙見菩薩を本尊として信仰されていたことから、仏教にゆかりのあるボダイジュが植えられたと考えられています。",
      "areas": ["ebara"],
      "categories": ["placename", "temple"],
      "certainty": "fact",
      "relatedPlaces": ["pl-3fd22a61e8"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 天然記念物「葛原神社のボダイジュ」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-kachishinshuku",
      "name": "歩行新宿",
      "kana": "かちしんしゅく",
      "nameKind": "old-post",
      "summary": "品川宿に新しく加わった宿で、加宿が認められた際にこの名が定められました。品川三宿のひとつです。",
      "origin": "品川宿の発展とともに北品川宿の北側、高輪寄りに新しい町並が形成され、伝馬の人足を負担するようになりました。これを担っていた北品川の法禅寺・善福寺の両門前町屋と新町が、宿内と変わらないとして宿場に加えてほしいと道中奉行に訴え出ます。江戸に近い地の利のある新町らに客を取られるとして南北両品川宿は反対しましたが、結局は加宿が許され、その名称を「歩行新宿」と定めました。宿場が本来負担する伝馬と歩行人足のうち、歩行人足だけを負担する新しい宿場、という意味の名です。",
      "description": "この経過は、享保7年（1722年）12月に下付された「品川歩行新宿加宿裁許状」に書かれています。裁許状は歩行新宿の名主・飯田家に所蔵されていたものが品川区に寄贈され、品川歴史館に保管されています。",
      "areas": ["shinagawa"],
      "categories": ["placename", "road"],
      "certainty": "fact",
      "relatedPlaces": ["pl-6b12d55eea", "pl-550cbf7e0e"],
      "relatedNames": ["nm-shinagawa-shuku", "nm-kita-shinagawa-shuku", "nm-minami-shinagawa-shuku"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 古文書第6号「品川歩行新宿加宿裁許状」" }, {"ref": "sgw-kushi-zokushiryo-1", "locator": "品川の地名「品川地区の地名」「品川歩行新宿」18頁"}],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-shinagawa-shuku",
      "name": "品川宿",
      "kana": "しながわしゅく",
      "nameKind": "old-post",
      "summary": "東海道五十三次の第一の宿場。慶長6年に伝馬宿となり、のちに歩行新宿・北品川宿・南品川宿の品川三宿で構成されました。",
      "origin": null,
      "description": "慶長6年（1601年）正月、徳川家康が東海道に伝馬の制度を定め、品川宿は伝馬宿となりました。このころは北品川宿と南品川宿の二宿で構成され、伝馬の提供を両宿で負担していました。のちに歩行新宿が加宿として加わり、三宿になります。宿駅制度は明治5年（1872年）に廃止されました。",
      "areas": ["shinagawa"],
      "categories": ["placename", "road"],
      "certainty": "fact",
      "relatedPlaces": ["pl-550cbf7e0e"],
      "relatedNames": ["nm-kachishinshuku", "nm-kita-shinagawa-shuku", "nm-minami-shinagawa-shuku"],
      "relatedEvents": ["ev-1635-honjin", "ev-1872-shukueki-abolished"],
      "sources": [
        { "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 古文書第6号「品川歩行新宿加宿裁許状」" },
        { "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第7号「東海道品川宿本陣跡」" }
      ],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-kita-shinagawa-shuku",
      "name": "北品川宿",
      "kana": "きたしながわしゅく",
      "nameKind": "old-post",
      "summary": "品川宿を構成した宿のひとつ。南品川宿とともに伝馬を負担していました。目黒川の北側の宿で、南品川宿に対して北と呼ばれました。",
      "origin": "品川は、江戸時代の初め（正保年中の改定図）には一つの「品川町」でしたが、元禄年中の改定図では「南品川町」「北品川町」に分かれています。室町時代の妙国寺文書に「南品川」の名が見えるため、それ以前から南北に分かれていたと推定されますが、正式に分かれた時期は明らかではありません。北品川宿は、目黒川に架かる境橋（現在の品川橋）から北、歩行新宿までの東海道沿いの町並みです。",
      "description": "江戸時代中期には、品川宿の本陣は北品川宿のものだけになりました。明治2年（1869年）には、北品川宿の北浜の人々を中心に品川丸嘉講社が結成され、品川神社に富士塚が築かれています。",
      "areas": ["shinagawa"],
      "categories": ["placename", "road"],
      "certainty": "fact",
      "relatedNames": ["nm-shinagawa-shuku"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 古文書第6号「品川歩行新宿加宿裁許状」、有形民俗「品川神社富士塚（品川富士）」" }, {"ref": "sgw-kushi-zokushiryo-1", "locator": "品川の地名「品川地区の地名」「北品川宿」21頁"}],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-minami-shinagawa-shuku",
      "name": "南品川宿",
      "kana": "みなみしながわしゅく",
      "nameKind": "old-post",
      "summary": "品川宿を構成した宿のひとつ。北品川宿とともに伝馬を負担していました。由来は確認できていません。",
      "origin": null,
      "description": "本陣は当初、北品川宿と南品川宿に一軒ずつありましたが、南品川宿のものは早くに無くなりました。旧南品川宿の庚申信仰を伝えるものとして、本覚寺の石造庚申供養塔が区の指定文化財になっています。",
      "areas": ["shinagawa"],
      "categories": ["placename", "road"],
      "certainty": "fact",
      "relatedNames": ["nm-shinagawa-shuku"],
      "relatedEvents": ["ev-1635-honjin"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 有形民俗「本覚寺石造庚申供養塔」、古文書第6号「品川歩行新宿加宿裁許状」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-oi-mura",
      "name": "大井村",
      "kana": "おおいむら",
      "nameKind": "old-village",
      "summary": "江戸時代から明治にかけての村。地名「大井」と同じ由来とされ、区史は村内の古井戸にちなむ説を中心に、ほかの説も並べています。",
      "origin": "区史は、村内の光福寺境内にある古井戸（建仁元年〈1201年〉に掘ったとされる）を土地の人が「大井」と呼び、その周辺を大井と呼ぶようになったという説をあげています。『新編武蔵風土記稿』と「南浦地名考」がこの説をのせています。",
      "description": "上大崎村名主・竹内家の文書には、大井村の石積護岸の修復へ人足を動員した記録が残ります。明治30年代には如来寺が大井村の現在地に移り、大正15年（1926年）に養玉院と合併しました。",
      "areas": ["oi"],
      "categories": ["placename"],
      "certainty": "fact",
      "variants": [
        {
          "claim": "「南浦地名考」には、井田（水田）が広く大きな郷であることから大井の名が起こったとする説もあると、区史は記している。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「大井村」437〜443頁"
        },
        {
          "claim": "昔この土地に大井という人が住み、守護職に任じられた家柄だったので、地名も大井と呼ぶようになったとする説があると、区史は記している。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「大井村」437〜443頁"
        },
        {
          "claim": "もとは「大井」ではなく「大藺」で、荏草や藺草が一面に茂っていたため大藺と呼び、それが訛って大井になったとする説があると、区史は記している。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「大井村」437〜443頁"
        }
      ],
      "relatedNames": ["nm-oi"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大崎地区の指定文化財 古文書「上大崎村名主竹内家文書」、大井地区の指定文化財 彫刻「木造五智如来坐像」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "四 近世編（一）品川区地域の町と村「大井村」437〜443頁" }],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kamiosaki-mura",
      "name": "上大崎村",
      "kana": "かみおおさきむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。名主は竹内家で、その文書が区の指定文化財になっています。地名は台地の尾の端にあたるからとする説があります。",
      "origin": "「南浦地名考」は、秩父山から続く尾崎にあたるので名がつき、のちに大崎と書き改めたと説明しています。区史は、北から続く台地が目黒川に落ちるところで終わるのは事実で、それを尾の端と見立てた説だろうと述べています。",
      "description": "竹内家文書には、宗門改帳や五人組帳のほか、東海道品川宿の助郷役の負担、大井村石積護岸修復への人足動員、三田用水由来書、鷹場関係文書などが含まれ、品川領や上大崎村のようすを知る史料になっています。徳蔵寺の日本諸国社号等標石群には「武 品川領上大崎村 福本氏」と刻まれた石もあります。",
      "areas": ["osaki"],
      "categories": ["placename"],
      "certainty": "fact",
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大崎地区の指定文化財 古文書「上大崎村名主竹内家文書」、有形民俗「日本諸国社号等標石群」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "四 近世編（一）品川区地域の町と村「上大崎村」421〜422頁" }],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-shimoosaki-mura",
      "name": "下大崎村",
      "kana": "しもおおさきむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。名主は島田家で、その文書が区の指定文化財になっています。由来は確認できていません。",
      "origin": null,
      "description": "島田家文書は江戸時代から近代にかけての8点で、享和3年（1803年）の「御用留」帳には江戸城へのさまざまな上納品が記録され、当時の支配関係が分かります。",
      "areas": ["osaki"],
      "categories": ["placename"],
      "certainty": "fact",
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大崎地区の指定文化財 古文書「下大崎村島田家文書附写真及びガラス乾板」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-irugibashi-mura",
      "name": "居木橋村",
      "kana": "いるぎばしむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。名主は松原家で、その屋敷神と文書が区の指定文化財になっています。由来は確認できていません。",
      "origin": null,
      "description": "居木神社の末社である厳島神社は、もとは旧居木橋村の名主・松原家の屋敷神でした。松原家文書は、幕末から昭和42年（1967年）にかけての文書で、近世の名主の役割や明治期の農林業の記録などを含みます。文政11年（1828年）には松原氏が道標を造立しており、品川宿から居木橋村に入ってすぐの分かれ道にあったと推定されています。",
      "areas": ["osaki"],
      "categories": ["placename"],
      "certainty": "fact",
      "relatedPlaces": ["pl-8862991aef"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大崎地区の指定文化財 建造物第3号「居木神社末社厳島神社」、古文書第12号「松原家文書」、史跡「文政十一年銘道標（2）」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-togoshi-mura",
      "name": "戸越村",
      "kana": "とごしむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。戸越八幡神社への奉納品が村民の名で残っています。村名は「江戸を越えた里」とする説があります。",
      "origin": "「南浦地名考」には、江戸を越えて行く先の里だから戸越と呼ぶ、という説がのっています。",
      "description": "延享3年（1746年）には戸越村の村民が戸越八幡神社へ一対の石造狛犬を奉納しており、社殿手前の参道敷石の両側に建てられています。同社の奉納絵馬も、奉納者の多くは戸越村の村民です。",
      "areas": ["ebara"],
      "categories": ["placename"],
      "certainty": "fact",
      "variants": [
        {
          "claim": "江戸の千戸万戸を越える里だから戸越という、とする説も「南浦地名考」にのっていると、区史は記している。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「戸越村」429〜432頁"
        },
        {
          "claim": "読みは「とごし」ではなく「とごえ」が本来だとされると、区史は記している。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「戸越村」429〜432頁"
        }
      ],
      "relatedPlaces": ["pl-9f3cab87af"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 有形民俗第5号「戸越八幡神社石造狛犬」、有形民俗「戸越八幡神社奉納絵馬」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "四 近世編（一）品川区地域の町と村「戸越村」429〜432頁" }],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-nakanobu-mura",
      "name": "中延村",
      "kana": "なかのぶむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。旧家の鏑木家が一帯を開拓したと伝えられます。由来は確認できていません。",
      "origin": null,
      "description": "葛原神社のある一帯は、中延村の旧家・鏑木家が開拓した地域で、同社は鏑木家の氏神でした。寛文5年（1665年）には旧中延村の庚申講中が庚申供養塔を造立しており、区内に残る50基あまりの庚申塔のなかで3番目に古いものです。元治元年（1864年）には中延村の竹屋吉治郎が旗岡八幡神社へ大絵馬を奉納しています。",
      "areas": ["ebara"],
      "categories": ["placename"],
      "certainty": "fact",
      "relatedNames": ["nm-kuzuhara"],
      "relatedPlaces": ["pl-3fd22a61e8"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 天然記念物「葛原神社のボダイジュ」、有形民俗「旗岡八幡神社大絵馬」、史跡「旗の台一丁目石造庚申供養塔」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-kamihebikubo-mura",
      "name": "上蛇窪村",
      "kana": "かみへびくぼむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。村の中心を中通りが通り、池上・洗足・品川の各方面へ向かう道の分岐点がありました。蛇が多い低湿地だったからとする説があります。",
      "origin": "このあたりが低湿地で蛇が多く住んでいたことから蛇窪と呼ぶようになった、という説を、『新編武蔵風土記稿』と「南浦地名考」がともにのせています。",
      "description": "大原不動堂のある場所は、旧上蛇窪村の中心を通る中通りに沿った地点で、上蛇窪村から池上・洗足・品川の各方面に至る道の分岐点にあたりました。享保17年（1732年）には、この分岐点に六十六部廻国供養塔を兼ねた道標が建てられています。昭和38年（1963年）に、もとの位置からわずかに動いて現在の位置になりました。",
      "areas": ["ebara"],
      "categories": ["placename", "road"],
      "certainty": "fact",
      "relatedPlaces": ["pl-48292015f6"],
      "relatedNames": ["nm-shinagawa-michi", "nm-senzoku-michi", "nm-ikegami-michi"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 有形民俗「大原不動堂内石造供養塔群」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "四 近世編（一）品川区地域の町と村「上蛇窪村」432頁" }],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-yatsuyama-mura",
      "name": "谷山村",
      "kana": "やつやまむら",
      "nameKind": "old-village",
      "summary": "江戸時代の村。徳蔵寺の檀徒にこの村の住民名が見られます。由来は確認できていません。",
      "origin": null,
      "description": "徳蔵寺の日本諸国社号等標石群には、上大崎村・居木橋村・大崎村・谷山村の住民名のほか、京橋や木挽町など江戸府内の住民の名も刻まれています。現在のどの範囲にあたるかは、この出典からは分かりません。",
      "areas": ["unknown"],
      "categories": ["placename"],
      "certainty": "fact",
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大崎地区の指定文化財 有形民俗「日本諸国社号等標石群」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-shinagawa-michi",
      "name": "品川道",
      "kana": "しながわみち",
      "nameKind": "road",
      "summary": "上蛇窪村から品川方面へ向かった道。享保17年の道標がその分岐点に建てられました。",
      "origin": null,
      "description": "旧上蛇窪村の中心を通る中通り沿いの分岐点から、品川方面へ向かう道です。分岐点には、六十六部廻国供養塔を兼ねた道標が享保17年（1732年）に建てられました。",
      "areas": ["ebara"],
      "categories": ["road", "placename"],
      "certainty": "fact",
      "relatedPlaces": ["pl-48292015f6"],
      "relatedNames": ["nm-kamihebikubo-mura"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 有形民俗「大原不動堂内石造供養塔群」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-senzoku-michi",
      "name": "洗足道",
      "kana": "せんぞくみち",
      "nameKind": "road",
      "summary": "上蛇窪村から洗足方面へ向かった道。享保17年の道標がその分岐点に建てられました。",
      "origin": null,
      "description": "旧上蛇窪村の分岐点から洗足方面へ向かう道です。品川道・池上道とともに、この分岐点から分かれていました。",
      "areas": ["ebara"],
      "categories": ["road", "placename"],
      "certainty": "fact",
      "relatedPlaces": ["pl-48292015f6"],
      "relatedNames": ["nm-kamihebikubo-mura"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 有形民俗「大原不動堂内石造供養塔群」" }],
      "verifiedAt": "2026-11-20"
    },
    {
      "id": "nm-ikegami-michi",
      "name": "池上道",
      "kana": "いけがみみち",
      "nameKind": "road",
      "summary": "上蛇窪村から池上方面へ向かった道。享保17年の道標がその分岐点に建てられました。",
      "origin": null,
      "description": "旧上蛇窪村の分岐点から池上方面へ向かう道です。品川道・洗足道とともに、この分岐点から分かれていました。",
      "areas": ["ebara"],
      "categories": ["road", "placename"],
      "certainty": "fact",
      "relatedPlaces": ["pl-48292015f6"],
      "relatedNames": ["nm-kamihebikubo-mura"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "荏原地区の指定文化財 有形民俗「大原不動堂内石造供養塔群」" }],
      "verifiedAt": "2026-11-20"
    },
      {
        "id": "nm-1e47dee7",
        "name": "五反田",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東五反田1丁目・東五反田5丁目・西五反田1丁目ほかにあたります。",
        "origin": "区史 自然編は、水田が広がる広い沖積低地を示す地名の例として、五反田を百反・辻田（現在の大崎1丁目）とともにあげています。地形をあらわした名だという説明です。",
        "description": "住居表示の新旧対照表では、旧「五反田」の住所が現在の東五反田1丁目・東五反田5丁目・西五反田1丁目・東五反田3丁目・西五反田2丁目・東五反田2丁目・西五反田3丁目に対応しています（1,389件の住所）。対照表には由来が載っていませんが、品川区史は、水田が広がる低地を示す地名の例にあげています。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-c0cd8573fe"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「五反田」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "一 自然編（一）品川区の土地のなりたち「台地と低地」4〜5頁" }],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "nm-0419ce22",
        "name": "二葉町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の二葉1丁目・二葉3丁目・二葉4丁目ほかにあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「二葉町」の住所が現在の二葉1丁目・二葉3丁目・二葉4丁目・二葉2丁目・西大井6丁目・大井2丁目に対応しています（1,379件の住所）。由来はこの資料からは分かりません。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-7c675da673"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「二葉町」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-4e6502a1",
        "name": "西大崎",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西五反田4丁目・西五反田5丁目・西五反田6丁目ほかにあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「西大崎」の住所が現在の西五反田4丁目・西五反田5丁目・西五反田6丁目・西五反田7丁目・西五反田8丁目・荏原1丁目・小山台1丁目・大崎4丁目・小山1丁目・平塚2丁目に対応しています（1,376件の住所）。由来はこの資料からは分かりません。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-21bb239d04"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「西大崎」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-a14bed04",
        "name": "東戸越",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の戸越1丁目・戸越6丁目・戸越5丁目ほかにあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「東戸越」の住所が現在の戸越1丁目・戸越6丁目・戸越5丁目・戸越4丁目・戸越2丁目に対応しています（1,234件の住所）。由来はこの資料からは分かりません。",
        "areas": ["ebara"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-31f34154e9"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「東戸越」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-8faf2e0e",
        "name": "東大崎",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大崎3丁目・大崎4丁目・大崎2丁目ほかにあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「東大崎」の住所が現在の大崎3丁目・大崎4丁目・大崎2丁目・大崎1丁目・大崎5丁目・西五反田8丁目に対応しています（972件の住所）。由来はこの資料からは分かりません。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-9ef7570882"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「東大崎」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-109e6075",
        "name": "西戸越",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の平塚1丁目・戸越3丁目・戸越1丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「西戸越」の住所が現在の平塚1丁目・戸越3丁目・戸越1丁目に対応しています（680件の住所）。由来はこの資料からは分かりません。",
        "areas": ["ebara"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-2425eebdab"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「西戸越」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-40a0306d",
        "name": "大井伊藤町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西大井5丁目・西大井6丁目・二葉4丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「大井伊藤町」の住所が現在の西大井5丁目・西大井6丁目・二葉4丁目に対応しています（675件の住所）。由来はこの資料からは分かりません。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-cdc88a79cb"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井伊藤町」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-ec9c7b31",
        "name": "大井南浜川町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の南大井4丁目・南大井1丁目にあたります。",
        "origin": "浜川町の名は、立会川の河口付近を浜川（浜辺に注ぐ川）と呼んだことによると、『新編武蔵風土記稿』に記されています。東海道の橋も浜川橋と呼ばれました。",
        "description": "住居表示の新旧対照表では、旧「大井南浜川町」の住所が現在の南大井4丁目・南大井1丁目に対応しています（489件の住所）。浜川町は、明治9年（1876年）に北浜川と南浜川に分けられ、南浜川は現在の南大井1丁目と4丁目になっています。町名が付いたのは寛文8年（1668年）と、江戸時代の書上控は伝えています。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-691bc7bcb4"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井南浜川町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔浜川町〕79〜80頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-9022811a",
        "name": "大井倉田町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井4丁目にあたります。",
        "origin": "区史は、倉田を「郷蔵のある田地」と解しています。郷蔵は年貢米などを納めた村の倉です。倉田に代々住んだ桜井家が、室町末期から江戸初期にかけて大井村の名主を勤めたので、江戸時代の初めには倉田に郷蔵があったと考えるのです。",
        "description": "住居表示の新旧対照表では、旧「大井倉田町」の住所が現在の大井4丁目に対応しています（466件の住所）。明治9年（1876年）の地租改正で大字倉田となり、昭和7年（1932年）に大井倉田町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "variants": [
          { "claim": "『大井地名考』は、百姓家のある所をクラタと呼ぶと説明しています。区史は、この説明だけでは地名の由来は分からないとしています。", "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔倉田耕地〕93〜94頁" },
          { "claim": "かつて郷蔵があったから倉田というのだという一説もありました。しかし区史は、江戸時代後期から末にかけての記録から、そのころ倉田耕地に郷蔵は無かったことがはっきりしているとしています。", "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔倉田耕地〕93〜94頁" }
        ],
        "relatedPlaces": ["pl-50a8e7d350"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井倉田町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔倉田耕地〕93〜94頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-8fdf19ba",
        "name": "大井滝王子町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井5丁目にあたります。",
        "origin": "滝王子稲荷があるために付いた字名で、古くから呼び習わされてきました。地元ではこの稲荷を「滝氏の稲荷」と呼んでいたので、滝氏耕地という名にもなりました。",
        "description": "住居表示の新旧対照表では、旧「大井滝王子町」の住所が現在の大井5丁目に対応しています（459件の住所）。「滝氏」の由来は、『新編武蔵風土記稿』にも詳しく書かれておらず、不明です。明治9年（1876年）の地租改正で大字滝王子となり、昭和7年（1932年）に大井滝王子町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-860d5b1917"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井滝王子町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔滝氏耕地〕96〜97頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-3e20cb0c",
        "name": "大崎本町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西五反田3丁目・西五反田5丁目・西五反田2丁目ほかにあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「大崎本町」の住所が現在の西五反田3丁目・西五反田5丁目・西五反田2丁目・西五反田4丁目・西五反田7丁目・西五反田6丁目に対応しています（455件の住所）。由来はこの資料からは分かりません。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-d572e4a27e"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大崎本町」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-db024c16",
        "name": "大井山中町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井3丁目にあたります。",
        "origin": "もとは山中、のちに山中耕地と呼ばれた畑地の名です。隣の森耕地があり、滝王子稲荷の所在地も江戸時代の書上控で「字森」とされていることから、このあたりは森林で、「森林の中にある耕作地」の意味で付いたものと区史は推定しています。ただし確証はないとされます。",
        "description": "住居表示の新旧対照表では、旧「大井山中町」の住所が現在の大井3丁目に対応しています（435件の住所）。明治9年（1876年）の地租改正で大字山中となり、昭和7年（1932年）に大井山中町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "relatedPlaces": ["pl-22fe38fbc4"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井山中町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔山中耕地〕96頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-f2ceb41c",
        "name": "大井森下町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井2丁目・二葉1丁目・西大井1丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「大井森下町」の住所が現在の大井2丁目・二葉1丁目・西大井1丁目に対応しています（411件の住所）。この一帯は森耕地にあたり、稲荷森と荒神森があったので、古くから「森」と呼ばれてきたといいます。区史は、森という呼び名の由来は不明としています。江戸時代の終わりには森下と森前の呼び名があり、明治9年（1876年）の地租改正で森前と森下に分けられました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-830e4803ce"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井森下町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔森耕地〕97頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-b7d90ffb",
        "name": "大井鮫洲町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東大井1丁目・東大井2丁目にあたります。",
        "origin": "区史 自然編は、鮫洲の地名は海岸に沿う砂洲に由来することが明らかだとしています。",
        "description": "住居表示の新旧対照表では、旧「大井鮫洲町」の住所が現在の東大井1丁目・東大井2丁目に対応しています（401件の住所）。対照表には由来が載っていません。町名のもとになった「鮫洲」については、品川区史が地形に由来する説と地名伝説を記しています。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "建長3年（1251年）に品川沖へ漂う大きな鮫を漁師が引き上げて腹を裂くと木像の観音が出てきた。人々がこれを祀った土地を鮫洲と呼んだ、という地名伝説がある。北条時頼がこの観音を安置する寺として海晏寺を建てたという話が『新編武蔵風土記稿』にのる。区史は真偽は分からないとし、大井村側の書上は鮫洲を鮫に結びつけていないと記している。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「鮫洲」443〜445頁"
          }
        ],
        "relatedPlaces": ["pl-ff22a693bf"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井鮫洲町」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "一 自然編（一）品川区の土地のなりたち「台地と低地」4〜5頁" }],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "nm-9996f40b",
        "name": "大井北浜川町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東大井2丁目・東大井3丁目にあたります。",
        "origin": "浜川町の名は、立会川の河口付近を浜川（浜辺に注ぐ川）と呼んだことによると、『新編武蔵風土記稿』に記されています。東海道の橋も浜川橋と呼ばれました。",
        "description": "住居表示の新旧対照表では、旧「大井北浜川町」の住所が現在の東大井2丁目・東大井3丁目に対応しています（394件の住所）。浜川町は、明治9年（1876年）に北浜川と南浜川に分けられ、北浜川は現在の東大井2丁目と3丁目になっています。町名が付いたのは寛文8年（1668年）と、江戸時代の書上控は伝えています。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-6b9fb672fd"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井北浜川町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔浜川町〕79〜80頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-22d5f5ec",
        "name": "大井鎧町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井1丁目にあたります。",
        "origin": "区史によると、大井村と下蛇窪村の境の立会川に架かる一本橋の下に深い淵があり、上杉・北条の戦いで多くの鎧武者が討ち死にしたという伝承があります。その淵のまわりの畑を「鎧ヵ淵」と呼んだのが地名のもとです。",
        "description": "住居表示の新旧対照表では、旧「大井鎧町」の住所が現在の大井1丁目に対応しています（384件の住所）。明治9年（1876年）の地租改正で字鎧ヵ淵となり、昭和7年（1932年）に大井鎧町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "tradition",
        "relatedPlaces": ["pl-5d844b28a0"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井鎧町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔鎧ヵ淵〕91頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-cefcb28a",
        "name": "大井原町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西大井2丁目にあたります。",
        "origin": "古くから「原」と呼ばれ、畑を原耕地と呼んでいました。この一帯が台地状になっている地形から付けられた名と、区史は考えています。",
        "description": "住居表示の新旧対照表では、旧「大井原町」の住所が現在の西大井2丁目に対応しています（368件の住所）。明治9年（1876年）の地租改正で大字原となり、昭和7年（1932年）に大井原町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "relatedPlaces": ["pl-02f2c74daf"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井原町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔原耕地〕97〜98頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-fcab1c33",
        "name": "大井金子町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西大井4丁目・西大井2丁目にあたります。",
        "origin": "昔、金子某という長者が住んでいたので名付けたと伝えられます。金子原（金子山）は、狐窪と馬込村の境のあいだの松山だったといいます。",
        "description": "住居表示の新旧対照表では、旧「大井金子町」の住所が現在の西大井4丁目・西大井2丁目に対応しています（367件の住所）。金子某について詳しいことは分かっていません。明治9年（1876年）の地租改正で大字金子となり、昭和7年（1932年）に大井金子町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "tradition",
        "relatedPlaces": ["pl-715b452981"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井金子町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔金子原〕98頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-dadd43ae",
        "name": "大井立会町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東大井5丁目・東大井6丁目にあたります。",
        "origin": "品川原のうち鉄道より東側が、明治9年（1876年）の地租改正で「字立会原」と呼ばれるようになったのが始まりです。立会原の名は、品川原と立会川から採られたものと考えられています。",
        "description": "住居表示の新旧対照表では、旧「大井立会町」の住所が現在の東大井5丁目・東大井6丁目に対応しています（363件の住所）。昭和7年（1932年）に大井立会町になりました。「立会」の名の起こりには諸説あり、立会川の項で紹介しています。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "relatedPlaces": ["pl-55a1f682dc"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井立会町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔立会原〕85頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-513b2b1d",
        "name": "大井庚塚町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井7丁目にあたります。",
        "origin": "稲荷の祠がある小高い塚があり、その稲荷を庚塚稲荷と呼んでいたことから起こった地名といわれます。この稲荷は、現在の大井7丁目27番の池上通り沿いにあります。",
        "description": "住居表示の新旧対照表では、旧「大井庚塚町」の住所が現在の大井7丁目に対応しています（334件の住所）。区史は、庚塚のあたりを江戸時代後期より前から大井村の中心地だったと記しています。明治9年（1876年）の地租改正でこの付近の大字名となり、昭和7年（1932年）に大井庚塚町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "tradition",
        "relatedPlaces": ["pl-d3eab4fe30"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井庚塚町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔庚塚〕93頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-52b3fb08",
        "name": "大井水神町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の南大井6丁目・南大井5丁目にあたります。",
        "origin": "明治9年（1876年）の地租改正のときに付けられた字名「水神下」にさかのぼります。水神社（九頭竜権現社）があることによる名です。",
        "description": "住居表示の新旧対照表では、旧「大井水神町」の住所が現在の南大井6丁目・南大井5丁目に対応しています（311件の住所）。のち昭和7年（1932年）に大井水神町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-b827da4ece"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井水神町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔水神下〕89頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-fc7b40c1",
        "name": "大井元芝町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東大井3丁目・東大井2丁目にあたります。",
        "origin": "明治9年（1876年）の地租改正から使われた地名です。このあたりがかつて大井郷柴村と呼ばれていたことから、「旧い柴（芝）村」の意味で元芝と付けられたものと、区史は考えています。",
        "description": "住居表示の新旧対照表では、旧「大井元芝町」の住所が現在の東大井3丁目・東大井2丁目に対応しています（275件の住所）。昭和7年（1932年）に大井元芝町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "relatedPlaces": ["pl-7226f0e9b1"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井元芝町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔元芝〕84頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-1c9f5015",
        "name": "大井鹿島町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井6丁目・大井7丁目・大井4丁目にあたります。",
        "origin": "大井村の鎮守である鹿島社があることから付いた地名です。鹿島社の西側にある谷戸（湿地帯）の田地を鹿島谷耕地と呼びました。",
        "description": "住居表示の新旧対照表では、旧「大井鹿島町」の住所が現在の大井6丁目・大井7丁目・大井4丁目に対応しています（269件の住所）。明治9年（1876年）の地租改正で、現在の大井6丁目の大部分が「字鹿島谷」と呼ばれるようになり、昭和7年（1932年）に大井鹿島町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-2f35a03b4f"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井鹿島町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔鹿島（嶋）谷耕地〕94頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-957fb5f7",
        "name": "大井出石町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西大井3丁目・大井7丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「大井出石町」の住所が現在の西大井3丁目・大井7丁目に対応しています（265件の住所）。出石は、江戸時代の検地帳にすでに現れる古い字名です。ただ区史は、その由来は江戸時代後期にはすでに失われていたようだと記しています。谷戸地を出石谷、畑地を出石と呼びました。昭和7年（1932年）に大井出石町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-fdb77e854a"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井出石町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔出石〕95頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-c5706f2b",
        "name": "大井関ヶ原町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東大井6丁目・南大井5丁目・東大井3丁目ほかにあたります。",
        "origin": "昔、この川筋に水車の堰があったので、一帯を堰が原と呼び、それが関ヶ原になったと『大井町誌』にあります。江戸時代の書上控にも、立会川の川筋には流れを締め切る堰と水車小屋があり、地元では「せきの川」と呼んだと記されていて、区史は、堰が関に変わったと理解するのが自然だとしています。",
        "description": "住居表示の新旧対照表では、旧「大井関ヶ原町」の住所が現在の東大井6丁目・南大井5丁目・東大井3丁目・東大井5丁目に対応しています（239件の住所）。昭和7年（1932年）に大井関ヶ原町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "relatedPlaces": ["pl-fb23570d36"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井関ヶ原町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔関河原〕86頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-20630d2c",
        "name": "大井森前町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の西大井1丁目・二葉2丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「大井森前町」の住所が現在の西大井1丁目・二葉2丁目に対応しています（233件の住所）。この一帯は森耕地にあたり、稲荷森と荒神森があったので、古くから「森」と呼ばれてきたといいます。区史は、森という呼び名の由来は不明としています。江戸時代の終わりには森下と森前の呼び名があり、明治9年（1876年）の地租改正で森前と森下に分けられました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-52b42794fd"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井森前町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔森耕地〕97頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-02cd0a44",
        "name": "下大崎",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東五反田4丁目・上大崎1丁目・東五反田1丁目ほかにあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「下大崎」の住所が現在の東五反田4丁目・上大崎1丁目・東五反田1丁目・東五反田3丁目に対応しています（228件の住所）。由来はこの資料からは分かりません。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-6ad5865d17"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「下大崎」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-dbc67c5e",
        "name": "大井権現町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の大井1丁目・広町2丁目にあたります。",
        "origin": "品川原と呼ばれた台地は「権現台」とも呼ばれました。目黒川と立会川にはさまれた台地に蔵王権現社が祀られていたので、権現台と呼ばれたものです。",
        "description": "住居表示の新旧対照表では、旧「大井権現町」の住所が現在の大井1丁目・広町2丁目に対応しています（220件の住所）。蔵王権現社は、明治の末に鉄道院の大井工場建設のため移され、現在は大井1丁目14番に再建されています。昭和7年（1932年）に、権現台の名は大井権現町に引き継がれました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-edc8ef41e5"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井権現町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔権現台〕86頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-e6243bbc",
        "name": "大井鈴ヶ森町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の南大井3丁目・南大井2丁目にあたります。",
        "origin": "区史は、弘化2年（1845年）の書上にある説を紹介しています。本来は一本松と呼ぶべき土地だが、地続きの不入斗村の鎮守に鈴ケ森八幡があったことから、品川の仕置場（刑場）を鈴ケ森と呼ぶようになったというものです。",
        "description": "住居表示の新旧対照表では、旧「大井鈴ヶ森町」の住所が現在の南大井3丁目・南大井2丁目に対応しています（207件の住所）。対照表には由来が載っていません。町名のもとになった「鈴ヶ森」については、品川区史が二つの説を紹介しています。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "『落穂集』には、江戸開府のころこの地にあった遊女町に関わって生まれた地名だとする説がある。慶長の初めに駿河国吉原宿から江戸へ下った者たちが新井宿の海辺で遊女屋を開き、店先ののれんの端につけた鈴を客が来る合図にしたので鈴ケ森と呼ぶようになった、という。区史は真実味を判定しがたいとしつつ、のちにこの地に三十軒屋と呼ぶ遊女町ができたのは確かだと記している。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「地名の由来」450〜451頁"
          }
        ],
        "relatedPlaces": ["pl-395e5e06c0"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井鈴ヶ森町」" }, { "ref": "sgw-kushi-tsushi-jo", "locator": "四 近世編（一）品川区地域の町と村「地名の由来」450〜451頁" }],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "nm-651681f8",
        "name": "大井海岸町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の南大井3丁目・南大井2丁目にあたります。",
        "origin": "東海道（大通）に沿った、刑場と不入斗村のあいだの海辺に近い場所を、「大通海辺」と呼んだのが始まりです。",
        "description": "住居表示の新旧対照表では、旧「大井海岸町」の住所が現在の南大井3丁目・南大井2丁目に対応しています（206件の住所）。明治期には単に「海辺」と呼ばれ、昭和7年（1932年）に大井海岸町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-408a7dc439"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井海岸町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔大通海辺〕89〜90頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-d2454e41",
        "name": "大井林町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東大井4丁目・東大井1丁目にあたります。",
        "origin": "山之内町と呼ばれていた一帯が、明治9年（1876年）から「林附」と呼ばれ、のちに大井林町になりました。「附」は「あるもののそば」の意味で、御林町に続いているところから付けられた名です。御林町の裏手にあたるので、裏町とも呼ばれたといいます。",
        "description": "住居表示の新旧対照表では、旧「大井林町」の住所が現在の東大井4丁目・東大井1丁目に対応しています（163件の住所）。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-c5c2ba9cf9"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井林町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔林附〕79頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-898acd95",
        "name": "上大崎長者丸",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の上大崎2丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「上大崎長者丸」の住所が現在の上大崎2丁目に対応しています（152件の住所）。由来はこの資料からは分かりません。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-e995707036"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「上大崎長者丸」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-667e9dc3",
        "name": "大井寺下町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の南大井5丁目・南大井4丁目にあたります。",
        "origin": "「寺ノ下耕地」の名にさかのぼります。ここでいう「寺」は、馬込村の万福寺がかつて大井村の丸山という地にあったことに関連するといわれます。",
        "description": "住居表示の新旧対照表では、旧「大井寺下町」の住所が現在の南大井5丁目・南大井4丁目に対応しています（150件の住所）。寺ノ下耕地は、天明5年（1785年）12月の新田検地帳にすでに名が見える古い字名です。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "tradition",
        "variants": [
          { "claim": "『大井地名考』は、寺ノ下耕地を九頭竜権現の南、丸山の下の田場と記しています。しかし区史は、明治9年（1876年）の地租改正で生まれた字寺ノ下の区域は立会川と水神下のあいだ（現在の南大井5丁目付近）で、この記述とは異なると注記しています。", "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔寺ノ下耕地〕90頁" }
        ],
        "relatedPlaces": ["pl-ebebb99521"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井寺下町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔寺ノ下耕地〕90頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-43f2c04c",
        "name": "上大崎中丸",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の上大崎3丁目・上大崎1丁目・東五反田5丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「上大崎中丸」の住所が現在の上大崎3丁目・上大崎1丁目・東五反田5丁目に対応しています（140件の住所）。由来はこの資料からは分かりません。",
        "areas": ["osaki"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-a4973d63d4"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「上大崎中丸」" }],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "nm-d5d7d37b",
        "name": "大井坂下町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の南大井6丁目にあたります。",
        "origin": "明治に入ってから、高田耕地のあたりが八景坂の下にあたるので、「坂下」と呼ばれるようになったものと区史は考えています。",
        "description": "住居表示の新旧対照表では、旧「大井坂下町」の住所が現在の南大井6丁目に対応しています（122件の住所）。昭和7年（1932年）に大井坂下町になりました。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "estimate",
        "relatedPlaces": ["pl-2f9fa3048a"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「大井坂下町」" }, { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名〔坂下〕91頁" }],
        "verifiedAt": "2026-12-18"
      },
      {
        "id": "nm-41ac8d6b",
        "name": "勝島町",
        "nameKind": "old-town",
        "summary": "昭和18年に生まれた地名で、昭和39年から42年の住居表示の実施まで使われていた町名。現在の勝島1丁目・勝島2丁目にあたります。太平洋戦争のさなか、戦争に勝つという意味でつけられました。",
        "origin": "続資料編（一）によれば、昭和18年（1943年）に海軍省が浜川の海辺を埋め立てた土地で、太平洋戦争の最中だったため、戦争に勝つという意味をこめて「勝島」と名づけられ、町名も「勝島町」となりました。",
        "description": "住居表示の新旧対照表では、旧「勝島町」の住所が現在の勝島1丁目・勝島2丁目に対応しています（99件の住所）。続資料編（一）は、現在は勝島1丁目と2丁目に分かれ、運河の埋立て部分が3丁目になっていると記しています。",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedEvents": ["ev-1943-katsushima-meimei"],
        "relatedPlaces": ["pl-3d627de238"],
        "sources": [
          { "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「勝島町」" },
          { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名「勝島・八潮地区」〔勝島〕100頁" }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "nm-3f3c8946",
        "name": "天王洲町",
        "nameKind": "old-town",
        "summary": "昭和39年から42年の住居表示の実施まで使われていた町名。現在の東品川2丁目にあたります。",
        "origin": null,
        "description": "住居表示の新旧対照表では、旧「天王洲町」の住所が現在の東品川2丁目に対応しています（32件の住所）。由来はこの資料からは分かりません。",
        "areas": ["shinagawa"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedPlaces": ["pl-efa473bf6e"],
        "sources": [{ "ref": "adeac-shinagawa", "locator": "住居表示新旧対照表（平成23年11月時点）旧町名「天王洲町」" }],
        "verifiedAt": "2026-11-22"
      },
    {
      "id": "nm-yatsuyama",
      "name": "八ッ山",
      "kana": "やつやま",
      "nameKind": "other",
      "summary": "品川宿の最北端にある丘陵の名です。大日山ともいいました。『江戸砂子』は、昔そこに出洲が八つあったからだと説明します。",
      "origin": "区史は、なぜ八ッ山という地名が生まれたかはわからないとしたうえで、『江戸砂子』が、昔この場所に出洲が八つあったところからの名だと説明していることを紹介しています。",
      "description": "品川宿の最北端、江戸に接するところにある丘陵で、昔は高さ二丈あまりのがけがありました。がけが次第に崩れ、普請用の土に使われて、一部が平地になったといわれます。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「八ッ山」408頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-samezu",
      "name": "鮫洲",
      "kana": "さめず",
      "nameKind": "other",
      "summary": "京急の駅名にも残る地名です。区史は、海岸に沿う砂洲に由来すると説明し、鮫から観音像が出たという地名伝説も記しています。",
      "origin": "区史 自然編は、鮫洲の地名は海岸に沿う砂洲に由来することが明らかだとしています。",
      "description": "区史は、このあたり一帯を漠然と鮫洲と呼ぶと述べ、駅名として一番目立つ地名なので取り上げたとしています。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "variants": [
        {
          "claim": "建長3年（1251年）に品川沖へ漂う大きな鮫を漁師が引き上げて腹を裂くと木像の観音が出てきた。人々がこれを祀った土地を鮫洲と呼んだ、という地名伝説がある。北条時頼がこの観音を安置する寺として海晏寺を建てたという話が『新編武蔵風土記稿』にのる。区史は真偽は分からないとし、大井村側の書上は鮫洲を鮫に結びつけていないと記している。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「鮫洲」443〜445頁"
        }
      ],
      "relatedNames": [
        "nm-b7d90ffb"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "一 自然編（一）品川区の土地のなりたち「台地と低地」4〜5頁"
        },
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「鮫洲」443〜445頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-suzugamori",
      "name": "鈴ケ森",
      "kana": "すずがもり",
      "nameKind": "other",
      "summary": "かつての品川の仕置場（刑場）の呼び名です。区史は、隣の村の鎮守の鈴ケ森八幡に由来する説と、遊女町の鈴に由来する説を紹介しています。",
      "origin": "弘化2年（1845年）の書上にある説として、区史は、本来は一本松と呼ぶべき土地だが、地続きの不入斗村の鎮守に鈴ケ森八幡があったことから、品川の仕置場を鈴ケ森と呼ぶようになったと紹介しています。",
      "description": "区史は、のちにこの地に三十軒屋と呼ぶ遊女町ができたのは確かで、明暦元年（1655年）に創立され、延宝8年（1680年）には321軒に栄えたが、同年閏8月6日の夜の大暴風雨で104軒が丸潰れ、27軒が大破したと記しています。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "variants": [
        {
          "claim": "『落穂集』には、江戸開府のころこの地にあった遊女町に関わって生まれた地名だとする説がある。慶長の初めに駿河国吉原宿から江戸へ下った者たちが新井宿の海辺で遊女屋を開き、店先ののれんの端につけた鈴を客が来る合図にしたので鈴ケ森と呼ぶようになった、という。区史は真実味を判定しがたいとしている。",
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「地名の由来」450〜451頁"
        }
      ],
      "relatedNames": [
        "nm-e6243bbc"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「地名の由来」450〜451頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kujirazuka",
      "name": "鯨塚",
      "kana": "くじらづか",
      "nameKind": "other",
      "summary": "御林町（大井）の八幡神社の境内にあった、漂着した鯨の頭骨を供養した塚です。区史が刊行されたときには、すでにありませんでした。",
      "origin": "嘉永4年（1851年）4月11日の朝、御林町の海岸に一頭の鯨が漂ってきて、漁師たちが全員で引きあげた。代官所の見分のうえ入札で売られ、深川の商人から浅草で見せ物にされたが、腐り始めたので油を絞った。残った頭骨を、鯨があがった土地の八幡神社に埋めて供養したのが鯨塚だと、区史は記しています。",
      "description": "区史は、この鯨塚は現在はなく、鯨ではなく鮫だったとの説もあって、真偽は判然としないと述べています。利田新地にももう一つの鯨塚があり、こちらは寛政年間（1789〜1801年）にとれた鯨のものです。江戸時代には、鯨を突いて捕る「突鯨」、沖を漂う鯨を引く「流鯨」、傷ついて流れ着いた「寄鯨」の別があり、税の割合が違いました。御林町の鯨は傷があり死んでいたので寄鯨、利田新地は突鯨にあたるようだと区史は書いています。",
      "areas": [
        "oi",
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（一）品川区地域の町と村「鯨塚」445〜447頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-suzaki",
      "name": "洲崎",
      "kana": "すさき",
      "nameKind": "other",
      "summary": "目黒川の河口付近の古い地名です。区史は、川が運んだ土砂がたまって三角洲が突き出したことを示す名だと説明しています。",
      "origin": "区史 自然編は、洲崎というこの付近の古い地名は、目黒川から運び出された土砂の堆積で、突き出した三角洲ができたことを示していると説明しています。",
      "description": "目黒川は河口部で南北の品川宿を分け、大きく北に迂回して歩行新宿で海に注いでいました。この大迂回は、南からの沿岸の漂砂で河口がしばしばふさがったためだと区史は述べています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "一 自然編（一）品川区の土地のなりたち「谷の地形」15〜17頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-ebara",
      "name": "荏原",
      "kana": "えばら",
      "nameKind": "current-town",
      "summary": "郡名・地区名にもなった地名です。区史は、小山・平塚と並べて、平らな台地の面にもとづく地名と説明しています。",
      "origin": "区史 自然編は、区内の古い地名には地形をよく表すものが多いとして、小山・平塚、それに荏原そのものも、平坦な台地面にもとづいた地名だと説明しています。",
      "description": "区史は同じ箇所で、五反田・百反・辻田（のちの大崎1丁目）を水田が広がる沖積低地を示す地名、桐ヶ谷・幡ヶ谷・池ヶ谷を目黒川右岸の谷の地名、蛇窪を立会川に合流する支谷の地名の例に挙げています。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": ["nm-4e6502a1"],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "一 自然編（一）品川区の土地のなりたち「台地と低地」4〜5頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-hiratsuka-mura",
      "name": "平塚村",
      "kana": "ひらつかむら",
      "nameKind": "old-village",
      "summary": "明治22年の町村合併で、戸越・上下蛇窪・中延・小山の5か村を合わせてできた村です。村名は、戸越側と中延側で意見が分かれて紛糾しました。",
      "origin": "中延側は、小山・中延・戸越の境界近くに平塚と呼ばれる約20坪の塚があり、大きな松が2本植えられて頂上に稲荷が祀られていて、5か村のほぼ中央にあたるので、これを村名にしたいと主張しました。",
      "description": "戸越側は、この地の名産となった孟宗竹を移植した人の功績を村名にとどめるため、「竹旭村」にしたいと主張しました。各村の一字をとって「戸小中蛇村」にしてはという意見も出るなど長い間折り合わず、結局、平塚村に落ち着きました。区史は、このことが昭和2年に平塚町が荏原町に改められるまで尾を引いたようだと述べています。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "variants": [
        {
          "claim": "戸越側の村名案は「竹旭村」とした（明治21年の町村制実施録に収める戸越外2か村戸長の答申書による）。",
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「品川区域の町村合併」183〜187頁"
        },
        {
          "claim": "『荏原区史』（昭和18年刊）は、古老の話として戸越側の村名案を「竹生村」としている。区史は一次史料の答申書に従って「竹旭村」とした。",
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「品川区域の町村合併」183〜187頁の注"
        }
      ],
      "relatedNames": [
        "nm-togoshi-mura",
        "nm-ebara-machi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「品川区域の町村合併」183〜187頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-ebara-machi",
      "name": "荏原町",
      "kana": "えばらまち",
      "nameKind": "old-village",
      "summary": "昭和2年7月から昭和7年の区制施行まで、現在の荏原地区の中心にあった町です。同名の地が各地にあった平塚町が、郡名の荏原を採って改称しました。",
      "origin": "平塚の名は東京府の北豊島のほか神奈川・千葉・群馬の各県にもあり、郵便物が各県を一巡する恐れさえありました。そこで平塚町会は昭和2年3月20日に改称を決議し、古くからゆかりがあり郡名にもなっていた「荏原」を採って荏原町としました。",
      "description": "東京府の許可は昭和2年5月に出され、7月1日から実施されました。荏原町は昭和7年10月の市郡併合で荏原区になりました。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedEvents": [
        "ev-1927-ebara-machi-kaisho"
      ],
      "relatedNames": [
        "nm-hiratsuka-mura",
        "nm-ebara"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "七 昭和編「平塚村の町制施行」450〜452頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kuromon-yokocho",
      "name": "黒門横町",
      "kana": "くろもんよこちょう",
      "nameKind": "road",
      "summary": "北品川一丁目と二丁目の境で、東海道から西へ入って東海寺へ向かった横町です。東海寺の大門が黒く塗られていたことから、この名で呼ばれました。",
      "origin": "寛政12年（1800年）の「東海寺絵図」では、東海道から東海寺へ入る通りを「東海寺大門通り」と呼んでいました。この大門が黒塗りだったため、横町は黒門横町、大門前の付近は黒門前と呼ばれるようになりました。",
      "description": "法禅寺の北側にあたる横町です。『新編武蔵風土記稿』にも、歩行新宿の一町目の内で東海寺の大門前を黒門前と呼ぶと記されています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename",
        "road"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kachishinshuku",
        "nm-kachishinshuku-chome"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「黒門横町」19頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-oyokocho",
      "name": "大横町",
      "kana": "おおよこちょう",
      "nameKind": "road",
      "summary": "北品川の東海道から御殿山へ登る横町で、歩行新宿の一町目と二町目の境でした。現在の御殿山通りにあたります。",
      "origin": "他の横町より道幅が広かったことから付けられた名か、と区史は推測しています。確かな由来の記録は挙げられていません。",
      "description": "現在の北品川一丁目24・25番と28番の間の道が、これにあたります。『新編武蔵風土記稿』は、ここから西へ行くと御殿山の麓に着くと記しています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename",
        "road"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-kachishinshuku-chome",
        "nm-mondo-gashi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「大横町」20頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-toriya-yokocho",
      "name": "鳥屋横町",
      "kana": "とりやよこちょう",
      "nameKind": "road",
      "summary": "北品川の東海道から二本榎へ向かう「二本榎道」に付けられた名です。後には、清水が湧く井戸があったことから清水横丁とも呼ばれました。",
      "origin": "『新編武蔵風土記稿』によると、享保年間（1716〜1736年）のころまで鳥屋文七という者が住んでいたため、この名が付いたといいます。",
      "description": "歩行新宿の二町目と三町目の境にあたり、現在の北品川一丁目2番と24番の間の横町です。御殿山の麓の井戸は「磯の清水」として『江戸名所図会』にも出てきます。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename",
        "road"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kachishinshuku-chome"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「鳥屋横町」「清水横町」20頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-jinya-yokocho",
      "name": "陣屋横町",
      "kana": "じんやよこちょう",
      "nameKind": "road",
      "summary": "北品川宿の一町目と二町目の境から、東の海岸へ出る横町です。かつて北側に宿場の役所にあたる建物があったことから、この名が付いたと伝わります。",
      "origin": "区史は、宝永から正徳のころ（1704〜1715年）にこの横町の北に本陣などがあったことによる名と説明します。『新編武蔵風土記稿』は同じ時期に駅の官署（宿場の役所）が建っていたからだと記し、書き方が少し違います。",
      "description": "天保14年（1843年）の宿方明細書上帳には、横町の北側にあった陣屋敷が、寛文11年（1671年）の検地で除地とされ、延宝3年（1675年）から年貢地となり、元禄8年（1695年）の検地では宿並の伝馬屋敷になったとあります。横町は陣屋敷横町と呼ばれてきたと記されています。現在の北品川二丁目25番と26番の間にあたります。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename",
        "road"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kita-shinagawa-chome",
        "nm-kita-shinagawa-shuku"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「陣屋横町」22頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-mondo-gashi",
      "name": "問答河岸",
      "kana": "もんどうがし",
      "nameKind": "water",
      "summary": "歩行新宿の一町目と二町目の境にあった河岸（物揚場）の呼び名です。徳川家光が沢庵和尚と問答を交わした場所だという伝えに由来します。",
      "origin": "三代将軍徳川家光が鷹狩りの際に船をこの河岸に付け、出迎えた沢庵和尚とここで問答を交わしたことから、この名で呼ばれるといいます。",
      "description": "『新編武蔵風土記稿』は、長さ二十五間・幅二間五尺の物揚場で、昔は御放鷹の際の上り場だったと記します。文政11年（1828年）の「品川図」には、大横町の向かい側にあたる現在の北品川一丁目23番と29番の間の通路付近に「問答河岸」と書かれています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-oyokocho",
        "nm-kachishinshuku-chome"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「問答河岸」19頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-dainichiyama",
      "name": "大日山",
      "kana": "だいにちざん",
      "nameKind": "other",
      "summary": "八ッ山の別名です。昔ここに大日如来が祀られていたことによる名といわれます。",
      "origin": "かつてこの地に石像の大日如来が祀られていたためだといいます。『江戸名所図会』によれば、のちに堂が壊れた際に像は谷山稲荷の地へ移され、さらに品川北馬場の光厳寺へ収められたと言われますが、今はその石像の所在が分からないとされています。",
      "description": "幕末の宇田川家所蔵の「品川・大崎図」などに「字大日山」の記載があります。八ッ山そのものの由来は別項（八ッ山）にまとめています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-yatsuyama"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「大日山」20頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kita-shinagawa-honshuku",
      "name": "本宿（北品川宿）",
      "kana": "ほんしゅく",
      "nameKind": "other",
      "summary": "目黒川の北側、東海道の両側に広がっていた北品川宿の中心部の呼び名です。歩行新宿が加わったとき、新しい宿に対して本宿と呼ばれるようになりました。",
      "origin": "享保7年（1722年）に歩行新宿が品川宿に加わることが認められたため、それ以前からあった北品川宿を、新しい宿（新宿）に対して「本宿」と呼ぶようになりました。",
      "description": "江戸時代には目黒川を起点に一丁目から三丁目までに分かれていました。明治8年（1875年）の番地設定のあとは、東側が北品川宿9番地から54番地まで、西側が55番地から79番地までの地域で、53・54番地は目黒川の改修で川敷になりました。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kita-shinagawa-shuku",
        "nm-kachishinshuku",
        "nm-kita-shinagawa-chome"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「本宿」21頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kachishinshuku-uramachi",
      "name": "裏町（歩行新宿）",
      "kana": "うらまち",
      "nameKind": "other",
      "summary": "歩行新宿のうち、善福寺の門前と境内だった一帯につけられた町名です。東海道の裏側にあたるので、この名が付きました。",
      "origin": "明治8年（1875年）の地租改正で付けられた名で、東海道（表）の裏側にある町という意味です。",
      "description": "もとは善福寺の門前と境内でした。明治3年（1870年）に門前地の称号が廃止されたとき、いったん元一丁目に合併されましたが、明治8年1月に一丁目から分離して裏町と呼ばれました。歩行新宿65番地から71番地までと79番地にあたり、現在の善福寺付近です。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kachishinshuku",
        "nm-kita-shinagawa-uramachi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「裏町」20頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kita-shinagawa-uramachi",
      "name": "裏町（北品川宿）",
      "kana": "うらまち",
      "nameKind": "other",
      "summary": "北品川宿のうち、東海道に面した本宿の裏側にあたる一帯につけられた町名です。現在の品川神社の周辺などがあたります。",
      "origin": "東海道に面した本宿の裏側という意味で、明治8年（1875年）の地租改正のときから用いられた名です。",
      "description": "歩行新宿の法禅寺、北品川の養願寺・正徳寺とそれぞれの門前の一部、品川神社の境内を囲む一帯で、北品川宿の80番地から99番地までと156番地から171番地までの地域です。現在は北品川二丁目の法禅寺・正徳寺の一角と、北品川三丁目の品川神社の周辺にあたります。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kita-shinagawa-honshuku",
        "nm-kachishinshuku-uramachi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「裏町」22頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kita-baba-machi",
      "name": "北馬場町",
      "kana": "きたばんばまち",
      "nameKind": "other",
      "summary": "北品川宿の一丁目と二丁目の境から、鎮守の品川神社へ向かう道を挟んだ一帯の地名です。宿場の馬を飼う馬小屋があったことによる名といわれます。",
      "origin": "品川宿は、幕府の公用旅行者のために一日百匹の馬と百人の人足を出す役を負っていました。この宿役の馬を飼う馬小屋があったための名で、南品川宿にも馬場町があるため、北品川宿の側を北馬場町と呼んだと考えられる、と区史は述べます。",
      "description": "『新編武蔵風土記稿』も、昔、駅馬の厩があったと言い、あるいは南品川の馬場町に対する名だとも言うと記しています。明治3年（1870年）12月に元北馬場と正徳寺門前などが合併して北品川馬場町一〜三丁目となり、現在は北品川宿100番地から155番地までにあたります。京浜急行の北馬場駅があったころの商店街の通り周辺が、かつての北馬場町でした。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kita-shinagawa-shuku",
        "nm-kita-shinagawa-uramachi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「北馬場町」22〜23頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-takeya-yokocho",
      "name": "竹屋横町",
      "kana": "たけやよこちょう",
      "nameKind": "road",
      "summary": "北品川宿の二町目と三町目の境から、東の海岸へ出る路地の名です。由来は不明とされています。",
      "origin": null,
      "description": "現在の北品川二丁目6番と7番の間の道にあたります。『新編武蔵風土記稿』は、二町目と三町目の界から東の海浜に至る所と記すのみで、名の由来は示していません。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename",
        "road"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kita-shinagawa-chome",
        "nm-jinya-yokocho"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「竹屋横町」23頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kachishinshuku-chome",
      "name": "歩行新宿の町目（一〜三丁目）",
      "kana": "かちしんしゅくのちょうめ",
      "nameKind": "other",
      "summary": "歩行新宿は、江戸時代には北品川宿に続けて北から一町目・二町目・三町目と数えました。明治8年（1875年）からは、江戸に近い側を一丁目とする数え方に変わりました。",
      "origin": "江戸時代の町目の呼び方は北品川宿にならって付けられ、一町目が北品川宿に近い側でした。明治になって皇居（宮城）に近い側を一丁目と呼ぶようになり、明治8年からは江戸時代の一町目が三丁目、三町目が一丁目となりました。",
      "description": "江戸時代の範囲は、一町目が溜屋横町から大横町まで（現在の北品川一丁目28〜30番と二丁目2番の一部）、二町目が大横町から鳥屋横町まで（同23・24番と22番の一部）、三町目が鳥屋横町から八ッ山まで（同2番と22番の一部）です。『新編武蔵風土記稿』は長さをそれぞれ九十間余、八十七間余、百十二間余と記します。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kachishinshuku",
        "nm-kuromon-yokocho",
        "nm-oyokocho",
        "nm-toriya-yokocho",
        "nm-mondo-gashi",
        "nm-kachishinshuku-uramachi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「一町目」「二町目」「三町目」18〜19頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-kita-shinagawa-chome",
      "name": "北品川宿の町目（一〜三丁目）",
      "kana": "きたしながわしゅくのちょうめ",
      "nameKind": "other",
      "summary": "北品川宿の本宿は、江戸時代には目黒川から北へ向かって一町目・二町目・三町目と数えました。明治8年（1875年）1月から数え方が逆になりました。",
      "origin": "江戸時代は現在の品川橋あたりの境を起点に、北へ一丁目、二丁目と数えました。『品川町史』によると、明治8年1月からは北を起点に、北から南へ数えるようになりました。丁目の境は横町で区切られていました。",
      "description": "江戸時代の呼び方では、一町目が目黒川から陣屋横町まで（現在の北品川二丁目26〜28番ほか）、二町目が陣屋横町から竹屋横町まで（同7・8番ほか）、三町目が竹屋横町から溜屋横町まで（同3・9番ほか）です。『新編武蔵風土記稿』は長さをそれぞれ六十二間余、五十八間余、六十一間余と記します。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kita-shinagawa-honshuku",
        "nm-jinya-yokocho",
        "nm-takeya-yokocho"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「本宿」「一町目」「二町目」「三町目」21〜22頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-shinagawa",
      "name": "品川",
      "kana": "しながわ",
      "nameKind": "other",
      "summary": "地名の由来には五つの説があります。『新編武蔵風土記稿』が最も穏当とする、目黒川の古名が品川だったという説が、区史では中心に紹介されています。",
      "origin": "目黒川の古名を品川といったことから地名になったという説です。『新編武蔵風土記稿』は、文明8年（1476年）に僧の得幺が詠んだ詩に「南顧則品川之流」とあることから、この品川は目黒川を指すのだろうとして、地名起源の説として一番妥当だと紹介しています。『江戸名所図会』にも、東海寺の南に沿い貴船の社の側を流れる川が、品川と称する水流だという説が出ています。",
      "description": "区史は、品川の地名の起源を五説に整理しています。目黒川は、『南浦地名考』が昔は荏原川と称したと推測し、明治11年の「東京府村誌」にも大崎地区の村々で荏原川の呼び名が使われているといいます。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-shinagawa-shuku",
        "nm-ebara"
      ],
      "variants": [
        {
          "claim": "隣の村の高輪に対して、地形が良い（品よき）ことから「品ヶ輪」と書き、のちに今の字に改めたという説。『新編武蔵風土記稿』は、高輪が高縄手の転化で、高縄は海岸沿いの高台を通る街道の意だとして、この説には否定的である。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        },
        {
          "claim": "鎧の威に用いる品革を染め出した所だったため地名になったという説。『新編武蔵風土記稿』はこじつけにすぎないとする。『南浦地名考』は、品革を染めていたのは大井の「立会」という所だとして、検討の余地ありとしている。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        },
        {
          "claim": "この地を支配した品川氏の姓を採って地名にしたという説。『続日本紀』養老元年（717年）の条に、居住地にもとづいて氏の名をつけるのは従来の恒例とあるように、奈良時代には地名を氏にするのが一般的だった。『新編武蔵風土記稿』は、品川氏はこの土地の名を氏としたものだろうとして、この説を明確に否定している。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        },
        {
          "claim": "目黒川は、神奈川の上無川に対する下無川で、それが品川に転じたという説。『新編武蔵風土記稿』は、品革説と同じくこじつけにすぎないとしている。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-osaki",
      "name": "大崎",
      "kana": "おおさき",
      "nameKind": "current-town",
      "summary": "地名の由来には三つの説がありますが、区史はどれにも問題があるとし、確証はないとしています。",
      "origin": "由来は三説に分かれ、区史はいずれも決め手を欠くとしています。大崎の地形を見ると、台地に多くの谷が入り込んでおり、崎の多い地形から「多い崎」が「大崎」に転じたと考えることもできるが、確証はない、と区史は述べます。",
      "description": "『江戸名所図会』は、昔は海浜だったこの地から東の品川までの間が袖の形に似ているため、袖が崎とも呼んだと記しています。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": ["nm-kamiosaki-mura", "nm-shimoosaki-mura", "nm-8faf2e0e", "nm-4e6502a1"],
      "variants": [
        {
          "claim": "秩父山地から続く台地の外れにあたるので尾崎といい、のちに大崎と書き改めたという説（『南浦地名考』）。区史は、台地の外れ（尾）はむしろ海岸に面した高輪の台地や北品川地区で、大崎地区はその内側にあたるため、そのまま受け入れるのは難しいとする。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 大崎の地名の由来」8頁"
        },
        {
          "claim": "目黒川は東京湾の入海になっていて、そこに張り出した大きな岬の意で大崎と称したという説。区史は、目黒川の流域まで海が入り込んでいたのは縄文時代までさかのぼるため、名付けのときにそれが認識されていたかは疑問だとする。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 大崎の地名の由来」8頁"
        },
        {
          "claim": "東京湾の入海に七つの岬があり、その一番大きな岬を大崎と称したという説。区史は、大崎地区の地形に際立った岬を見いだすのは難しいとする。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 大崎の地名の由来」8頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 大崎の地名の由来」8頁"
        }
      ],
      "verifiedAt": "2026-11-24"
    },
    {
      "id": "nm-yashio",
      "name": "八潮",
      "kana": "やしお",
      "nameKind": "current-town",
      "summary": "大井埠頭の埋立地につけられた町名です。公募で511件の応募のなかから選ばれ、昭和55年2月1日に住居表示が実施されました。",
      "origin": "続資料編（一）によれば、地名は公募され、511件の応募のなかから「八潮」が採用されました。古語で「多くの潮路」を意味する「八潮路」「八重潮路」といった、典雅な響きと壮大さを秘めた言葉に由来し、大井埠頭が多くの潮路の出発点として品川区の発展に役立つようにとの願いがこめられています。",
      "description": "昭和14年（1939年）に東京市が埋立てに着手し、昭和54年（1979年）3月に品川区と大田区の境界が決まりました。昭和55年（1980年）2月1日に住居表示が実施されました。",
      "areas": ["yashio"],
      "categories": ["placename"],
      "certainty": "fact",
      "relatedEvents": ["ev-1939-yashio-umetate-chakushu", "ev-1979-yashio-kyokai-kettei", "ev-1980-yashio-jukyo-hyoji"],
      "sources": [
        { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名「勝島・八潮地区」〔八潮〕100頁" }
      ],
      "verifiedAt": "2026-12-14"
    },
    {
      "id": "nm-higashi-yashio",
      "name": "東八潮",
      "kana": "ひがしやしお",
      "nameKind": "current-town",
      "summary": "品川埠頭の沖合の埋立地（13号埋立地）の町名です。八潮地区の東側にあることからつけられました。",
      "origin": "続資料編（一）によれば、八潮地区の東側にあるところから「東八潮」と名づけられました。",
      "description": "13号埋立地の一部が昭和57年（1982年）10月15日に品川区へ帰属し、翌昭和58年（1983年）1月1日から「東八潮」の町名がつきました。住居表示の実施は2月1日からです。",
      "areas": ["yashio"],
      "categories": ["placename"],
      "certainty": "fact",
      "relatedEvents": ["ev-1982-higashi-yashio-kizoku"],
      "sources": [
        { "ref": "sgw-kushi-zokushiryo-1", "locator": "大井地区の地名「勝島・八潮地区」〔東八潮〕100頁" }
      ],
      "verifiedAt": "2026-12-14"
    },
    {
      "id": "nm-town-kita-shinagawa",
      "name": "北品川",
      "kana": "きたしながわ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「北品川」「南品川」の住所が含まれます。",
      "origin": "品川は、室町時代の「妙国寺文書」に「南品川」の名が見えることから、早くに南北に分かれていたと推定されています。正式に分かれた時期は分かっていません。北品川は、目黒川より北側の地区の名を受けついでいます。",
      "description": "住居表示の新旧対照表では、現在の北品川の住所に、旧「北品川」「南品川」の住所が対応しています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「北品川」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「北品川宿」21頁"
        }
      ],
      "verifiedAt": "2026-12-17",
      "relatedNames": [
        "nm-shinagawa"
      ]
    },
    {
      "id": "nm-town-higashi-shinagawa",
      "name": "東品川",
      "kana": "ひがししながわ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「東品川」「天王洲町」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の東品川の住所に、旧「東品川」「天王洲町」の住所が対応しています。「品川」の名の由来は「品川」の項にあります。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-3f3c8946",
        "nm-shinagawa"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「東品川」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-minami-shinagawa",
      "name": "南品川",
      "kana": "みなみしながわ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「南品川」「北品川」「東品川」の住所が含まれます。",
      "origin": "品川は、室町時代の「妙国寺文書」に「南品川」の名が見えることから、早くに南北に分かれていたと推定されています。正式に分かれた時期は分かっていません。南品川は、目黒川より南側の地区の名を受けついでいます。",
      "description": "住居表示の新旧対照表では、現在の南品川の住所に、旧「南品川」「北品川」「東品川」の住所が対応しています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「南品川」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「北品川宿」21頁"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「南品川宿」30頁"
        }
      ],
      "verifiedAt": "2026-12-17",
      "relatedNames": [
        "nm-shinagawa"
      ]
    },
    {
      "id": "nm-town-nishi-shinagawa",
      "name": "西品川",
      "kana": "にししながわ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「西品川」「豊町」「南品川」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の西品川の住所に、旧「西品川」「豊町」「南品川」の住所が対応しています。「品川」の名の由来は「品川」の項にあります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「西品川」"
        }
      ],
      "verifiedAt": "2026-12-17",
      "relatedNames": [
        "nm-shinagawa"
      ]
    },
    {
      "id": "nm-town-hiromachi",
      "name": "広町",
      "kana": "ひろまち",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「西品川」の住所が含まれます。",
      "origin": "平らに開けた耕地だったという地形から付いた字名「広町耕地」がもとです。元禄10年（1697年）の検地帳に名があります。",
      "description": "住居表示の新旧対照表では、現在の広町の住所に、旧「西品川」の住所が対応しています。このほか、ごく一部に別の旧町名の住所もあります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「広町」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「広町耕地」33頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-kami-osaki",
      "name": "上大崎",
      "kana": "かみおおさき",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「上大崎」「上大崎長者丸」「上大崎中丸」「下大崎」の住所が含まれます。",
      "origin": "もとは一つだった大崎村が、元禄の検地のころに上大崎村と下大崎村に分かれたといわれています。上大崎はその村の名を受けついでいます。",
      "description": "住居表示の新旧対照表では、現在の上大崎の住所に、旧「上大崎」「上大崎長者丸」「上大崎中丸」「下大崎」の住所が対応しています。村の名前としての由来は「上大崎村」の項にあります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-898acd95",
        "nm-43f2c04c",
        "nm-02cd0a44",
        "nm-kamiosaki-mura",
        "nm-osaki"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「上大崎」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「上大崎村」54頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-higashi-gotanda",
      "name": "東五反田",
      "kana": "ひがしごたんだ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「五反田」「下大崎」「北品川」「上大崎中丸」の住所が含まれます。",
      "origin": "「五反田」は、五反（約1500坪）を一区画とする田があったことによる字名と考えられています。江戸時代の検地帳にも「五反田」の名があります。",
      "description": "住居表示の新旧対照表では、現在の東五反田の住所に、旧「五反田」「下大崎」「北品川」「上大崎中丸」の住所が対応しています。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-1e47dee7",
        "nm-02cd0a44",
        "nm-43f2c04c"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「東五反田」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「五反田」66頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-nishi-gotanda",
      "name": "西五反田",
      "kana": "にしごたんだ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「西大崎」「五反田」「大崎本町」「上大崎」の住所が含まれます。",
      "origin": "「五反田」は、五反（約1500坪）を一区画とする田があったことによる字名と考えられています。江戸時代の検地帳にも「五反田」の名があります。",
      "description": "住居表示の新旧対照表では、現在の西五反田の住所に、旧「西大崎」「五反田」「大崎本町」「上大崎」の住所が対応しています。このほか、ごく一部に別の旧町名の住所もあります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-4e6502a1",
        "nm-1e47dee7",
        "nm-3e20cb0c"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「西五反田」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「五反田」66頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-higashi-oi",
      "name": "東大井",
      "kana": "ひがしおおい",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「大井鮫洲町」「大井北浜川町」「大井立会町」「大井元芝町」「大井関ヶ原町」「大井林町」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の東大井の住所に、旧「大井鮫洲町」「大井北浜川町」「大井立会町」「大井元芝町」「大井関ヶ原町」「大井林町」の住所が対応しています。「大井」の名の由来は「大井」の項にあります。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-b7d90ffb",
        "nm-9996f40b",
        "nm-dadd43ae",
        "nm-fc7b40c1",
        "nm-c5706f2b",
        "nm-d2454e41",
        "nm-oi"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「東大井」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-minami-oi",
      "name": "南大井",
      "kana": "みなみおおい",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「大井南浜川町」「大井水神町」「大井鈴ヶ森町」「大井海岸町」「大井寺下町」「大井坂下町」「大井関ヶ原町」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の南大井の住所に、旧「大井南浜川町」「大井水神町」「大井鈴ヶ森町」「大井海岸町」「大井寺下町」「大井坂下町」「大井関ヶ原町」の住所が対応しています。「大井」の名の由来は「大井」の項にあります。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-ec9c7b31",
        "nm-52b3fb08",
        "nm-e6243bbc",
        "nm-651681f8",
        "nm-667e9dc3",
        "nm-d5d7d37b",
        "nm-c5706f2b",
        "nm-oi"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「南大井」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-nishi-oi",
      "name": "西大井",
      "kana": "にしおおい",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「大井伊藤町」「大井原町」「大井金子町」「大井出石町」「大井森前町」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の西大井の住所に、旧「大井伊藤町」「大井原町」「大井金子町」「大井出石町」「大井森前町」の住所が対応しています。このほか、ごく一部に別の旧町名の住所もあります。「大井」の名の由来は「大井」の項にあります。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-40a0306d",
        "nm-cefcb28a",
        "nm-fcab1c33",
        "nm-957fb5f7",
        "nm-20630d2c",
        "nm-oi"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「西大井」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-katsushima",
      "name": "勝島",
      "kana": "かつしま",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「勝島町」の住所が含まれます。",
      "origin": "昭和18年（1943年）に海軍省が浜川の海辺を埋め立てた土地で、太平洋戦争の最中だったため、戦争に勝つという意味をこめて「勝島」と名づけられました。",
      "description": "住居表示の新旧対照表では、現在の勝島の住所に、旧「勝島町」の住所が対応しています。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-41ac8d6b"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「勝島」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「勝島・八潮地区」〔勝島〕100頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-koyama",
      "name": "小山",
      "kana": "こやま",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「小山」「西大崎」の住所が含まれます。",
      "origin": "小山八幡神社のある台地（小さな丘）から名づけられた、ともいわれています。",
      "description": "住居表示の新旧対照表では、現在の小山の住所に、旧「小山」「西大崎」の住所が対応しています。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-4e6502a1"
      ],
      "variants": [
        {
          "claim": "「おやま」とも呼ばれ、台地の外れにあることから「尾山」だった可能性も否定できないと、区史は述べています。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「小山村」111頁"
        }
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「小山」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「小山村」111頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-koyamadai",
      "name": "小山台",
      "kana": "こやまだい",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「小山台」「西大崎」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の小山台の住所に、旧「小山台」「西大崎」の住所が対応しています。町名は昭和16年（1941年）の町の区域と町名の変更で生まれました。「小山」の名の由来は「小山」の項にあります。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-4e6502a1",
        "nm-town-koyama"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「小山台」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "荏原地区の地名「一 荏原地区の沿革」14〜15頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-hiratsuka",
      "name": "平塚",
      "kana": "ひらつか",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「平塚」「西戸越」の住所が含まれます。",
      "origin": "中原街道沿いにあった「平塚」という塚に由来する字名で、周りの村々で使われていました。",
      "description": "住居表示の新旧対照表では、現在の平塚の住所に、旧「平塚」「西戸越」の住所が対応しています。このほか、ごく一部に別の旧町名の住所もあります。村の名前としての由来は「平塚村」の項にあります。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-109e6075",
        "nm-hiratsuka-mura"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「平塚」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「平塚」111〜112頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-hatanodai",
      "name": "旗の台",
      "kana": "はたのだい",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「平塚」「西中延」「小山」の住所が含まれます。",
      "origin": "源頼信が平忠常の乱をしずめに向かうとき、この丘に陣を張って源氏の旗を立て、戦勝を祈ったという伝えから「旗が岡」と呼ばれ、「岡」が「台」になったとされています。",
      "description": "住居表示の新旧対照表では、現在の旗の台の住所に、旧「平塚」「西中延」「小山」の住所が対応しています。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「旗の台」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「旗之台」119〜120頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-nakanobu",
      "name": "中延",
      "kana": "なかのぶ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「中延」「東中延」の住所が含まれます。",
      "origin": "「中央にある平らな台地」という意味で名づけられたと考えられていますが、確証はありません。戦国時代の文書にも「中延」の名があります。",
      "description": "住居表示の新旧対照表では、現在の中延の住所に、旧「中延」「東中延」の住所が対応しています。このほか、ごく一部に別の旧町名の住所もあります。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-nakanobu-mura"
      ],
      "variants": [
        {
          "claim": "読みを「なかのめ」と考えると、間にはさまれたあたり、という意味などになるという見方もあります。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「中延村」114〜115頁"
        }
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「中延」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「中延村」114〜115頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-nishi-nakanobu",
      "name": "西中延",
      "kana": "にしなかのぶ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「西中延」「平塚」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の西中延の住所に、旧「西中延」「平塚」の住所が対応しています。町名は昭和16年（1941年）の町の区域と町名の変更で生まれました。「中延」の名の由来は「中延」の項にあります。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-nakanobu-mura",
        "nm-town-nakanobu"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「西中延」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "荏原地区の地名「一 荏原地区の沿革」14〜15頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-higashi-nakanobu",
      "name": "東中延",
      "kana": "ひがしなかのぶ",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前も「東中延」という町名でした。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の東中延の住所に、旧「東中延」の住所が対応しています。町名は昭和16年（1941年）の町の区域と町名の変更で生まれました。「中延」の名の由来は「中延」の項にあります。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-nakanobu-mura",
        "nm-town-nakanobu"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「東中延」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "荏原地区の地名「一 荏原地区の沿革」14〜15頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-togoshi",
      "name": "戸越",
      "kana": "とごし",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「東戸越」「西戸越」「東中延」「西品川」の住所が含まれます。",
      "origin": "谷戸（谷）を越えた先に村の鎮守があるという地形から、「谷戸越（やとごえ）」が語源ではないかといわれています。",
      "description": "住居表示の新旧対照表では、現在の戸越の住所に、旧「東戸越」「西戸越」「東中延」「西品川」の住所が対応しています。村の名前としての由来は「戸越村」の項にあります。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-a14bed04",
        "nm-109e6075",
        "nm-togoshi-mura"
      ],
      "variants": [
        {
          "claim": "「江戸越えて」で始まる古い歌の「江戸越（えどごえ）」から出た名だという説もあります。区史は、これも「谷戸越」がなまったものだろうといわれる、としています。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「戸越村」107頁"
        }
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「戸越」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「荏原地区の地名」「戸越村」107頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-yutakacho",
      "name": "豊町",
      "kana": "ゆたかちょう",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「豊町」「東中延」「西品川」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の豊町の住所に、旧「豊町」「東中延」「西品川」の住所が対応しています。町名は昭和16年（1941年）の町の区域と町名の変更で生まれました。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「豊町」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "荏原地区の地名「一 荏原地区の沿革」14〜15頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-town-futaba",
      "name": "二葉",
      "kana": "ふたば",
      "nameKind": "current-town",
      "summary": "現在の町名です。住居表示の実施前の「二葉町」「東中延」の住所が含まれます。",
      "origin": null,
      "description": "住居表示の新旧対照表では、現在の二葉の住所に、旧「二葉町」「東中延」の住所が対応しています。このほか、ごく一部に別の旧町名の住所もあります。もとの「二葉町」は昭和16年（1941年）の町の区域と町名の変更で生まれました。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-0419ce22"
      ],
      "sources": [
        {
          "ref": "adeac-shinagawa",
          "locator": "住居表示新旧対照表（平成23年11月時点）現町名「二葉」"
        },
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "荏原地区の地名「一 荏原地区の沿革」14〜15頁"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "nm-gotenyama",
      "name": "御殿山",
      "kana": "ごてんやま",
      "nameKind": "other",
      "summary": "品川宿の北の台地の名です。江戸時代の初めにあった将軍家の「品川御殿」にちなむといわれます。",
      "origin": "江戸時代の初めから元禄7年（1694年）にかけて、将軍家の「品川御殿」がこの地に設けられていました。その御殿にちなんで御殿山と呼ばれたといわれています。",
      "description": "御殿のあと、御殿山には桜が植えられ、桜の名所として知られました。狭い意味では「御林」のあった現在の北品川三丁目3〜6番付近とJRの線路部分をいい、広い意味では明治8年の地租改正で設けられた「字御殿山」、つまり現在の北品川三・四丁目の大部分などをさします。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "variants": [
        {
          "claim": "太田道灌が長禄元年（1457年）に江戸城へ入る前、この付近に館を構えていたので名付けたという説もあります。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「御殿山」24頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「御殿山」24頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-ippongi",
      "name": "一本木",
      "kana": "いっぽんぎ",
      "nameKind": "other",
      "summary": "現在の北品川六丁目にあたる字の名です。目立つ老木が一本あったことによるといいます。",
      "origin": "江戸時代の高輪には幕府の御用林があり、このあたり一帯は林でした。その中に、遠くからでも目立つ一株の老木があったので、「一本木」という地名が生まれたといいます。",
      "description": "明治の記録では、芝区・大崎町との境に近い畑地で、北品川宿の338番地から419番地の区域でした。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「一本木」26〜27頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-egawa-cho",
      "name": "荏川町",
      "kana": "えがわまち",
      "nameKind": "other",
      "summary": "文久元年（1861年）にできた町の名です。目黒川に架かっていた橋の名からとったといわれます。",
      "origin": "町名は、目黒川に架けられていた橋の名からとったといわれています。",
      "description": "もとは薩摩藩の島津筑後守の抱屋敷があった場所で、「薩摩長屋」とも呼ばれていました。安政2年（1855年）に百姓戻地となり、文久元年に後地町の一部を開発して町になりました。明治3年に後地町と合併して名は消えましたが、現在の北品川二丁目32番・33番付近一帯の名でした。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「荏川町」32〜33頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-futsuka-itsukaichi-mura",
      "name": "二日五日市村",
      "kana": "ふつかいつかいちむら",
      "nameKind": "old-village",
      "summary": "南品川宿のそばにあった小さな村の名です。毎月2と5のつく日に市が立ったことによります。",
      "origin": "毎月2と5のつく日に市が開かれていたことによる名です。同じような地名は全国にあります。",
      "description": "文献に「二日市」「五日市」の名が最初に見えるのは、天正20年（1592年）の妙国寺の寺領打渡状で、室町時代の末にはすでに定期市（六斎市）が成立していたと考えられています。独立した村として現れるのは「元禄年中改定図」からで、江戸時代後期の絵図では、村落の範囲は常行寺と願行寺に隣り合う狭い土地に限られていました。明治22年に品川町の大字二日五日市村となり、昭和3年に大字二日市になりました。おおむね現在の南品川二〜五丁目と広町二丁目の一部にあたります。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-minami-shinagawa-shuku"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「二日五日市村」40〜42頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-minami-shinagawa-ryoshi-machi",
      "name": "南品川猟師町",
      "kana": "みなみしながわりょうしまち",
      "nameKind": "other",
      "summary": "明暦元年（1655年）にできた、漁師の町の名です。目黒川の河口にできた洲の上にありました。",
      "origin": "南品川三丁目に住んでいた漁師が、伝馬の役を辞退したため、人家のない目黒川河口の洲（当時は兜島といいました）へ移住させられてできた町です。地元では「洲崎」とも呼ばれ、目黒川が運んだ土砂がたまってできた地形から付いた名とされています。",
      "description": "享保20年（1735年）に成立した御菜肴八ヶ浦の一つで、昭和7年から東品川二丁目になりました。兜島の名は、源義家が奥州へ向かう際に寄木神社へ兜を納めたという伝えによるといいますが、寄木神社は明暦元年の漁師の移住とともに南品川三丁目からこの地へ移ったので、兜島の名はその後に付いたものと思われる、と地名辞典は述べています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-suzaki",
        "nm-minami-shinagawa-shinkaiba"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「南品川猟師町」38頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-minami-shinagawa-shinkaiba",
      "name": "南品川新開場",
      "kana": "みなみしながわしんかいば",
      "nameKind": "other",
      "summary": "猟師町の先の海を埋め立ててできた土地の名です。「利田新地」とも呼ばれました。",
      "origin": "新しく開かれた土地ということで「新開場」と名付けられたものと思われます。別名の「利田新地」は、開墾に着手した南品川宿の名主・利田吉左衛門の姓からとったものです。",
      "description": "安永3年（1774年）から埋立ての許可を得て工事を始め、天保5年（1834年）の検地で土地になりました。「利田新地」の名は昭和7年まで使われ、現在の東品川一丁目の一部にあたります。利田神社にその名が残っています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-minami-shinagawa-ryoshi-machi",
        "nm-asahi-cho"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「南品川新開場」39頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-asahi-cho",
      "name": "朝日町",
      "kana": "あさひまち",
      "nameKind": "other",
      "summary": "天保5年（1834年）につくられた町の名です。品川で一番早く朝日が拝めるところだからと推定されています。",
      "origin": "品川で一番早く朝日を拝めるところから「朝日町」と名付けられたのではないかと推定されています。",
      "description": "鳥海橋（いまの品海橋）から洲崎弁天堂（いまの利田神社）までの間にできた町で、利田新地の字名でした。現在の東品川一丁目8番と29番の一部付近です。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-minami-shinagawa-shinkaiba"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「朝日町」39頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-tennozu",
      "name": "天王洲",
      "kana": "てんのうず",
      "nameKind": "other",
      "summary": "もとは南品川地先の洲の名です。貴布祢神社の祭礼にまつわる神面が現れた場所だといいます。",
      "origin": "南品川の鎮守・貴布祢神社の祭礼は「天王祭」ともいい、海の中を神輿が渡ります。その神輿の屋根に付ける神面が、このあたりから現れたことから、天王洲の地名が生まれたといいます。",
      "description": "江戸時代は南品川猟師町の地先の洲をさす言葉でした。昭和16年7月1日にこの付近の海面が埋め立てられて「天王洲町」が生まれ、昭和42年2月1日に東品川二丁目となりました。いまは天王洲公園や天王洲アイルに名が残っています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-3f3c8946"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「天王洲」39〜40頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-maura",
      "name": "真浦",
      "kana": "まうら",
      "nameKind": "other",
      "summary": "南品川の沖にあたる海の名で、昭和に埋め立てられました。呼び名の由来は不明です。",
      "origin": null,
      "description": "江戸時代後期には南品川宿（いまの南品川一〜三丁目）の沖一帯をさす呼び名で、「東海道分間延絵図」にも記されています。のちに南品川一丁目の地先の海を「真浦」と呼びました。昭和6年に埋立てが完成して字名が付き、昭和7年に品川区が生まれたとき東品川四丁目の区域に含まれました。呼び名の由来について、地名辞典は不明としています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「真浦」40頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-nagamine-cho",
      "name": "永峰町",
      "kana": "ながみねまち",
      "nameKind": "other",
      "summary": "目黒通り沿いにあった町の名です。上目黒村から見て山（峰）続きに見えたことによるといわれます。",
      "origin": "上目黒村の方から見ると、山（峰）続きに見えることから「永峰」の名が生じたといわれています。",
      "description": "寛文11年（1671年）の上大崎村の検地帳に字名があり、少なくともそのころには名が付いていたと考えられます。正徳3年（1713年）から御府内の町並みとなり、明治4年に上大崎村へ合併されました。現在の上大崎二・三丁目の誕生八幡神社や高福院付近から行人坂にかけての目黒通り沿いが範囲です。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-rokken-jaya-cho",
        "nm-kamiosaki-mura"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「永峰町」54〜55頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-rokken-jaya-cho",
      "name": "六軒茶屋町",
      "kana": "ろっけんちゃやまち",
      "nameKind": "other",
      "summary": "目黒不動へ向かう道沿いの町の名です。茶屋が六軒あったことによるといいます。",
      "origin": "高輪から白金台町を通って目黒不動へ向かう道沿いに、茶屋が六軒あったので町の名になったと記されています。「三軒茶屋」などと同じつけ方です。",
      "description": "寛文11年（1671年）の上大崎村の検地帳に字名があります。永峰町と同じく正徳3年（1713年）に御府内の町並みとなり、明治4年に上大崎村へ合併されました。永峰町と白金台町の間、現在の上大崎二・三丁目の目黒通り沿いにありました。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-nagamine-cho",
        "nm-kamiosaki-mura"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「六軒茶屋町」55頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-chiyogasaki",
      "name": "千代ヶ崎",
      "kana": "ちよがさき",
      "nameKind": "other",
      "summary": "上大崎二丁目あたりの台地の名です。池に身を投げた侍女「千代」にちなむといいます。",
      "origin": "備前岡山藩池田家の抱屋敷の池に、新田義興の侍女の千代が身を投げたことから、「千代」の名をとって地名にしたといいます。「崎」は台地の外れ、あるいは先端の意であろうと地名辞典は述べています。",
      "description": "江戸時代の三田村の小名として記録があります。上大崎村での名は「東京府村誌」にはじめて記されるので、明治9年の地租改正のときに付いたものと推測されます。現在の上大崎二丁目18番と21〜27番にかけての一帯でした。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kamiosaki-mura"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「千代ヶ崎」59頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-choja-maru",
      "name": "長者丸",
      "kana": "ちょうじゃまる",
      "nameKind": "other",
      "summary": "上大崎二丁目あたりの字の名です。「白金長者」の旧居住地にちなむと考えられます。",
      "origin": "応永年間に白金へ移り住んで「白金長者」と呼ばれた柳下上総之助の子孫が、元和年間に村の名主になって白金台町へ移り、もとの居住地を字「長者ヶ丸」と呼ぶようになった、と江戸時代の書上にあります。地名辞典は、「長者」に、中世・近世の城郭（館）を意味する「丸」を合わせた名であろうと述べています。",
      "description": "江戸時代には今里村に属し、明治2年に白金村へ合併、明治22年に上大崎村へ合併されて品川区の一部になりました。現在の上大崎二丁目1〜10番にかけての一帯です。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-898acd95"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「長者丸」59頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-shirogane-saru-machi",
      "name": "白金猿町",
      "kana": "しろがねさるまち",
      "nameKind": "other",
      "summary": "中原街道沿いの町の名です。白金台町から分かれた「去る町」が「猿」の字になったといいます。",
      "origin": "白金台町から分かれて作られた町だったので「去る町」といわれていたものが、動物の「猿」の字になったといいます。",
      "description": "慶安4年（1651年）に町並みが作られ、正徳3年（1713年）から御府内の町になりました。明治12年4月までは「品川台町」として北品川宿の一部に属し、明治22年の市制・町村制の施行で大崎村に併合されました。現在の東五反田三丁目と四丁目の中原街道を挟んだ町並みで、港区境から雉子神社にかけての一帯です。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-shinagawa-dai-machi"
      ],
      "variants": [
        {
          "claim": "下大崎村の了真寺にある庚申様から「申町」となり、のちに改められて猿町になったという説もあります。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「白金猿町」63頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「白金猿町」63頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-shinagawa-dai-machi",
      "name": "品川台町",
      "kana": "しながわだいまち",
      "nameKind": "other",
      "summary": "中原街道沿いの町の名です。北品川宿の一部で、高台にあることから付いたとされます。",
      "origin": "北品川宿の一部であることと、高台にあることから「品川台」と呼ばれたものとされています。",
      "description": "「元禄年中改定図」には「北品川宿枝郷品川台町」と記されています。明治12年4月に隣の芝区の白金猿町に編入され、明治22年の市制・町村制の施行で大崎村に編入されました。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-shirogane-saru-machi"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「品川地区の地名」「品川台町」29〜30頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-hiraoka",
      "name": "平岡",
      "kana": "ひらおか",
      "nameKind": "other",
      "summary": "通称「池田山」と呼ばれる台地の字の名です。平らな岡という地形から付いた可能性があります。",
      "origin": "上が平らな台地なので、平坦な岡という意味で、地形から名付けられた可能性もあると地名辞典は述べています。江戸時代の字名にはなく、明治になってからの呼び名と考えられます。",
      "description": "この地は寛文10年（1670年）に岡山藩池田家が拝領した土地に、ほかの大名・旗本の屋敷地や百姓地を加えたもので、幕末には台地一帯が岡山藩の大崎屋敷でした。通称の「池田山」は、そこに池田家の屋敷があったことによります。現在の東五反田五丁目の高台の大部分にあたります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "variants": [
        {
          "claim": "旗本の平岡信濃守の抱屋敷があったことによるという説もあります。ただ、平岡家の抱屋敷は貞享2年（1685年）に岡山藩の所有になっていて、場所も台地の一部にすぎないので、台地の大半を占める池田家を差し置いて「平岡」と名付けたことには疑問が残る、と地名辞典は述べています。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「平岡」63〜64頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「平岡」63〜64頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-sodegasaki",
      "name": "袖ヶ崎",
      "kana": "そでがさき",
      "nameKind": "other",
      "summary": "現在の東五反田三丁目にあたる台地の名です。着物の袖に似た地形から付いたと考えるのが自然とされます。",
      "origin": "品川浦が「袖ヶ浦」と呼ばれたのと同じように、着物の袖に似た地形から「袖ヶ崎」と呼ばれるようになったと考えるのが自然だろうと、地名辞典は述べています。『江戸名所図会』にも、昔は海辺だった大崎から東の品川までの間が袖の形に似ているので袖が崎とも呼んだ、とあります。",
      "description": "仙台藩伊達家の下屋敷（のちの島津侯爵邸）の庭は、昔からツツジの名所で、「映山」の雅名がありました。通称「島津山」は、島津侯爵邸があったことによります。袖ヶ崎の地名は元禄10年（1697年）の検地帳に見え、現在の東五反田三丁目の清泉女子大学から本立寺付近にかけての一帯でした。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-osaki",
        "nm-shimoosaki-mura"
      ],
      "variants": [
        {
          "claim": "『南浦地名考』は、寛保3年（1743年）に大崎と大井の屋敷地の交換があったとき、「大崎」の名は奥州では不吉なので「袖ヶ崎」に改めたとします。しかし、元禄10年にはすでに袖ヶ崎の地名があったので、そのままは受け入れにくいと地名辞典は述べています。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「袖ヶ崎」65頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「袖ヶ崎」65頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-nomori",
      "name": "野守",
      "kana": "のもり",
      "nameKind": "other",
      "summary": "目黒川の北岸にあった水田地帯の字の名です。命名の経緯は分かっていません。",
      "origin": "命名の経緯は不明です。「禁野（皇室の猟場）を守る者」に関係する地名か、「の」と「もり」を合わせた名とも考えられます。近くに御成橋があり、目黒川沿いでは雁の飼付けも行われていたので、鷹場に関わる、「将軍が鷹狩りをする雁の飼付場を守る」という意味の名かもしれない、と地名辞典は推測しています。",
      "description": "江戸時代の検地帳にはなく、明治9年の地租改正のときに、目黒川北岸の水田地帯に付けられた地名です。現在の東五反田一丁目22〜24番、東五反田二丁目4・6・10・14番付近にあたります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「野守」66頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-kirigaya-mura",
      "name": "桐ヶ谷村",
      "kana": "きりがやむら",
      "nameKind": "old-village",
      "summary": "大崎地区にあった江戸時代の村の名です。霧の多い谷筋だったことによるとされます。",
      "origin": "『南浦地名考』は、「霧がやつ（谷戸）」で、霧が多い谷筋だったために付けられた名だとしています。",
      "description": "江戸時代には品川領に属しました。馬込領（いまの大田区内）にも同名の桐ヶ谷村があったため、区別して「小桐ヶ谷村」とも称したといわれます。貞応2年（1223年）の「関東安堵下知状」にある「南品川郷桐井村」がこの村をさすのではないかといわれますが、文書の真偽とともに推測の域を出ません。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「桐ヶ谷村」67頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-kamuro-yama",
      "name": "禿山",
      "kana": "かむろやま",
      "nameKind": "other",
      "summary": "桐ヶ谷村の小高い丘の字の名です。遊女に仕えた「かむろ」の物語にちなむといいます。",
      "origin": "上の池の上にある小高い丘を、地元では「禿山」と呼んでいたといいます。その由来は、平井権八と遊女小紫の物語にかかわります。権八が鈴ヶ森で処刑されたと知った小紫は、墓前で自害しました。迎えに出された「かむろ」（遊女に仕える少女）が、その知らせを聞いた帰り道に暴漢に襲われ、近くの池に身を投げ、村人が遺骸を丘に葬ったと伝えられています。",
      "description": "『新編武蔵風土記稿』に載る字名です。いまも坂に「かむろ坂」の名を残しています。近くの瀧泉寺門前に「比翼塚」、安楽寺に「連理塚」があります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kirigaya-mura"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「大崎地区の地名」「禿山」69頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-ohayashi-ryoshi-machi",
      "name": "御林猟師町",
      "kana": "おはやしりょうしまち",
      "nameKind": "other",
      "summary": "御林町の海側にあった、漁師の町の名です。御菜肴八ヶ浦の一つ「御林浦」に面していました。",
      "origin": "御林町の海側に、御菜肴八ヶ浦の一つ「御林浦」があり、御林町三丁目から六丁目の東海道と海岸の間に漁に従事する猟師が住んでいたため、「御林猟師町」とも呼ばれたといいます。",
      "description": "御林町三丁目に間部若狭守の下屋敷の表門があったことから、鮫洲八幡神社の前から浜川町までの海岸側が猟師町でした。現在の東大井一丁目と二丁目にまたがる地域です。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-samezu"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「御林猟師町」78〜79頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-hamakawa-cho",
      "name": "浜川町",
      "kana": "はまかわちょう",
      "nameKind": "other",
      "summary": "東海道沿いの細長い町の名です。立会川の河口付近を「浜川」と呼んだことによります。",
      "origin": "『新編武蔵風土記稿』は、立会川の河口付近を浜川（浜辺に注ぐ川）と呼んだことによると記しています。東海道の橋も浜川橋と呼ばれていました。",
      "description": "東海道に沿って、御林町の南の嶺雲寺から立会川を渡り、刑場の手前までの細長い町でした。町名が付いたのは寛文8年（1668年）とされます。寛政年間にはすでに北浜川・南浜川の呼び名があり、明治9年に二つに分かれ、のちの大井北浜川町・大井南浜川町を経て、北浜川は東大井二・三丁目、南浜川は南大井一丁目と四丁目になりました。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-9996f40b",
        "nm-ec9c7b31",
        "nm-tachiai-gawa"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「浜川町」79〜80頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-sanjukken-ya-cho",
      "name": "三十軒家町",
      "kana": "さんじゅっけんやちょう",
      "nameKind": "other",
      "summary": "浜川町の南のはずれにあった町の名です。町屋が三十軒だったことによります。",
      "origin": "元和2年（1616年）に浜川町の南のはずれに土塁が築かれ、ここからが品川宿の内とされました。その手前に明暦元年（1655年）に町屋がつくられ、家が三十軒だったので「三十軒家」と呼ばれました。",
      "description": "土塁がくいちがいに築かれたため、この場所にあった茶屋は「喰違茶屋」と呼ばれました。街道が折れ曲がっているところには、別に「喰違立場」もありました。現在の南大井一丁目19番付近です。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-hamakawa-cho"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「三十軒家町」80〜81頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-suisha-zu",
      "name": "水車洲",
      "kana": "すいしゃず",
      "nameKind": "other",
      "summary": "立会川の河口にできた洲の名です。昔、川筋に水車があったことによります。",
      "origin": "地元の猟師が、立会川の河口部分の洲になったところを「水車洲」と称していました。昔、立会川の川筋に水車があったことによる地名で、地元の町では「纏」に水車の紋を付けていたといわれます。",
      "description": "江戸時代後期には、下立会橋のそばに、運上を納める水車があったことが、『嘉陵紀行』の「南郊看花記」にも記されています。場所は現在の東大井二丁目27番と南大井一丁目5・6番付近です。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-tachiai-gawa"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「水車洲」82〜83頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-ipponmatsu",
      "name": "一本松",
      "kana": "いっぽんまつ",
      "nameKind": "other",
      "summary": "鈴ヶ森の刑場の近くの地名です。海岸にあった一本の老松によります。",
      "origin": "品川御仕置場の前の海岸に老松が一本あったので、御仕置場を俗に「一本松獄門場」と称していたことから付いた地名です。御仕置場から鈴ヶ森八幡（いまの磐井神社）にかけて、街道の西側は松並木でした。",
      "description": "一本松の名は明治以降も残りましたが、昭和7年に「大井鈴ヶ森町」となり、住居表示の実施で第一京浜国道を境に、海側が南大井二丁目、陸側が南大井三丁目になりました。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-suzugamori"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「一本松」83頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-tachiai-gawa",
      "name": "立会川",
      "kana": "たちあいがわ",
      "nameKind": "water",
      "summary": "大井地区を流れる川の名です。名の起こりには四つの説があります。",
      "origin": "名の起こりには四つの説があります。『大井地名考』は、北条と上杉の合戦の地だから「太刀合」とする説と、ここで野菜の市が立ったから「立会」とする説の二つを採っています。",
      "description": "立会川という名は大井村だけの呼び名で、上流の上・下蛇窪村では「悪水川」、小山村では「用水堀」と呼ばれ、水源の碑文谷村では特に名はなかったようです。池上道に架かる橋は、上流から上立会橋・中立会橋・下立会橋と呼ばれました。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-dadd43ae"
      ],
      "variants": [
        {
          "claim": "北条と上杉の合戦の地であることから「太刀合」だという説。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「立会」84〜85頁"
        },
        {
          "claim": "この場に野菜の市が立っていたので「立会」だという説。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「立会」84〜85頁"
        },
        {
          "claim": "ここに朝比奈の剣術の稽古場があったので「太刀合」だという説。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「立会」84〜85頁"
        },
        {
          "claim": "上流の小山村で「滝間川」と呼んでいたのが、誤って「たちあい川」になったという説。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「立会」84〜85頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「立会」84〜85頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-gongendai",
      "name": "権現台",
      "kana": "ごんげんだい",
      "nameKind": "other",
      "summary": "目黒川と立会川に挟まれた台地の名です。蔵王権現社が祀られていたことによります。",
      "origin": "目黒川と立会川に挟まれた台地で、蔵王権現社が祀られていたので、権現台と呼ばれました。",
      "description": "品川原とも呼ばれた土地で、隣の南品川宿にも同じ名の字がありました。蔵王権現社は、明治の末に鉄道院の大井工場を建てるために移され、いまは大井一丁目14番に再建されています。もとの場所は現在の広町二丁目のJR社宅付近です。名は昭和7年に「大井権現町」に引き継がれ、住居表示で広町二丁目と大井一丁目になりました。",
      "areas": [
        "osaki",
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-dbc67c5e"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「権現台」86頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-sekigahara",
      "name": "関ヶ原",
      "kana": "せきがはら",
      "nameKind": "other",
      "summary": "立会川沿いの地名です。川に水車の堰があったので、「堰が原」が「関ヶ原」になったとされます。",
      "origin": "昔、この川筋に水車の堰があったので、このあたり一帯を「堰が原」といい、それが「関ヶ原」になったと『大井町誌』に記されています。地名辞典は、水車の「堰」が「関」に変わったと理解するのが自然だろうとしています。",
      "description": "立会川は、この堰があったために別名「関之川」とも呼ばれ、下立会橋も俗に「関（堰）ノ橋」といわれました。昭和7年に「大井関ヶ原町」となり、住居表示の実施で東大井六丁目になりました。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-c5706f2b",
        "nm-tachiai-gawa"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「関河原」86頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-yatsuyama",
      "name": "八ツ山の坂",
      "kana": "やつやまのさか",
      "nameKind": "slope",
      "summary": "品川宿のはずれにあった丘「八ツ山」の名をとった坂です。丘の名の由来は三つの説があり、定説はありません。",
      "origin": "品川宿の外れ、芝高輪との境にあった丘の呼び名「八ツ山」が、そのまま坂の名になった。丘の名の起こりは諸説あり、確かなことは分かっていない。",
      "description": "北品川の坂で、管理は東京都。丘そのものは江戸時代に、道の整備や目黒川の洪水後の復旧、護岸工事のための土として削られ、平地になった。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-yatsuyama",
        "nm-dainichiyama"
      ],
      "variants": [
        {
          "claim": "丘に岬が八つあったことによる、とする説。",
          "ref": "sgw-saka",
          "locator": "「八ツ山の坂」"
        },
        {
          "claim": "八家の大名・諸侯の屋敷が並んだことによる、とする説。",
          "ref": "sgw-saka",
          "locator": "「八ツ山の坂」"
        },
        {
          "claim": "一帯が谷山（やつやま）村に属していたため、谷山が八ツ山に変わったとする説。",
          "ref": "sgw-saka",
          "locator": "「八ツ山の坂」"
        },
        {
          "claim": "区の一覧は場所を北品川六丁目付近（八ツ山通り）とするが、個別ページは北品川4-7付近とする。",
          "ref": "sgw-saka",
          "locator": "「八ツ山の坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「八ツ山の坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-gotenyama",
      "name": "御殿山の坂",
      "kana": "ごてんやまのさか",
      "nameKind": "slope",
      "summary": "ミャンマー大使館の前から小関へ下る坂です。当時このあたりが御殿山と呼ばれていたので、この名になりました。",
      "origin": "一帯がかつて御殿山と呼ばれており、その地名を取って坂に付けた。",
      "description": "ミャンマー大使館の前から小関へ下る。昔はいまより急で、戦前から戦後にかけて道を直して傾きをなだらかにした。北品川4-10付近、品川区が管理する。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-gotenyama"
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「御殿山の坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-james",
      "name": "ゼームス坂",
      "kana": "ぜーむすざか",
      "nameKind": "slope",
      "summary": "もとは浅間坂（せんげんざか）と呼ばれた急な坂でした。明治に英国人のゼームスが私財で改修し、その名で呼ばれます。",
      "origin": "急だった旧「浅間坂」を、明治期に近くへ住んだ英国人J．M．ゼームスが自費で緩やかに造り直した。これを機に、坂は彼の名で呼ばれるようになった。",
      "description": "大井町駅方面から第一京浜（国道15号）へ出る道筋にある。管理は品川区。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "variants": [
        {
          "claim": "区の一覧は南品川五丁目付近（ゼームス坂通り）、個別ページは南品川6-19付近とし、場所の記載が一致しない。",
          "ref": "sgw-saka",
          "locator": "「ゼームス坂（旧浅間坂）」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「ゼームス坂（旧浅間坂）」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-yurei",
      "name": "ゆうれい坂",
      "kana": "ゆうれいざか",
      "nameKind": "slope",
      "summary": "道幅が狭く、昼も人通りが少なかったことから付いた名といわれます。",
      "origin": "細い道が途中で曲がり、昔は大木が両側を覆って昼も人影が少なく、夜はとりわけ寂しかったことから付いた名と伝わる。",
      "description": "南品川5-10付近。管理は品川区。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「ゆうれい坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-sendai",
      "name": "仙台坂",
      "kana": "せんだいざか",
      "nameKind": "slope",
      "summary": "仙台藩伊達家の下屋敷などにちなむ坂名です。もとは別の坂の名で、のちにこの坂へ移りました。",
      "origin": "坂の中ほどから上に仙台藩伊達家の下屋敷があったこと、また坂上に仙台味噌の工場があったことが名の由来と伝わる。",
      "description": "青物横丁で第一京浜から分かれ、大井町駅へ向かう道にあり、南品川5-11付近。管理は東京都。仙台坂の名は元来、南の海晏寺と泊船寺の間の坂のものだった。こちらの道が広く交通量も増えたため、名が移った。元の坂は「旧仙台坂」「くらやみ坂」と呼ばれる。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「仙台坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-konome",
      "name": "木の芽坂",
      "kana": "このめざか",
      "nameKind": "slope",
      "summary": "若葉のころが美しかったので付いた名と思われる坂です。",
      "origin": "新緑の季節の景色が美しかったことから付いたものと思われる。",
      "description": "東大井3-1付近で立会小学校の南にあたり、管理は品川区。昔は間部下総守の下屋敷に沿う通りで、片側の崖の奥に泉があった。近くの大井公園一帯は仙台藩の下屋敷の跡で、小学校の敷地には山内容堂の墓所がある。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「木の芽坂（このめさか）」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-inu",
      "name": "犬坂",
      "kana": "いぬざか",
      "nameKind": "slope",
      "summary": "公式は、犬坂の名の由来は不明としています。俗称は「へびだんだん」です。",
      "origin": null,
      "description": "東大井3-8付近。上のほうは勾配がきつく、階段とスロープが付く。下は曲がりくねった道で、俗称「へびだんだん」はその形による。管理は品川区。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「犬坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-hermann",
      "name": "ヘルマン坂",
      "kana": "へるまんざか",
      "nameKind": "slope",
      "summary": "ドイツ人のヘルマンさんが住んでいたことから、いつの間にか呼ばれるようになった坂です。",
      "origin": "戦前、ドイツ人のヘルマン・スプリット・ゲルベルトが坂の途中（東大井六丁目側）に暮らしていたため、自然とその名で呼ばれるようになった。",
      "description": "立会川の月見橋近く、東大井の住宅地を南北に通る見晴らし通りにある。東大井6-13付近、管理は品川区。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「ヘルマン坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-gonnosuke",
      "name": "権之助坂",
      "kana": "ごんのすけざか",
      "nameKind": "slope",
      "summary": "村のために訴え出て死罪になった名主・菅沼権之助をしのぶ名といわれます。",
      "origin": "江戸中期、中目黒・田道の名主だった菅沼権之助が、村人の年貢の軽減を願い出て罪に問われ、死罪になった。当時「新坂」と呼ばれたこの坂の上で家を振り返りながら刑場へ向かったとされ、村に尽くしたことをしのんで権之助坂の名が付いたと云われる。",
      "description": "目黒通りにあり、上大崎2-13付近。管理は東京都。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "variants": [
        {
          "claim": "別の説では、行人坂が険しく往来が難儀だったため、権之助が私財で新しい坂を切り開いた。ところが江戸城防備の観点から無断の道普請は禁じられており、許可を得なかった咎で死罪になったという。",
          "ref": "sgw-saka",
          "locator": "「権之助坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「権之助坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-gyonin",
      "name": "行人坂",
      "kana": "ぎょうにんざか",
      "nameKind": "slope",
      "summary": "寛永のころ、湯殿山の行人・大海法印がこの坂を切り開き、大円寺を建てたことによります。",
      "origin": "寛永年間（1624年ごろ）、出羽の黒湯殿山の行人・大海法印がこの坂を開き、途中に大円寺を建立した。大円寺が修験行人派の本山になったことが、坂の名の元である。",
      "description": "上大崎4-4付近。管理は品川区と目黒区。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「行人坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-ishiko",
      "name": "石古坂",
      "kana": "いしこざか",
      "nameKind": "slope",
      "summary": "石ころの多い坂だったので「石ころ」が転じたという説が有力ですが、ほかにも説があります。",
      "origin": "石ころの多い坂だったため「石ころ」が縮まって石古になった、という説が最も有力とされる。",
      "description": "西五反田4-19付近。管理は品川区と目黒区。名の由来は一つに定まっていない。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "variants": [
        {
          "claim": "付近に「石河（いしこ）」という家の屋敷があったことによる、とする説。",
          "ref": "sgw-saka",
          "locator": "「石古坂」"
        },
        {
          "claim": "飲み水に向く清流を「石川（河）」と呼び、近くを流れた羅漢寺川がそれにあたったことによる、とする説。",
          "ref": "sgw-saka",
          "locator": "「石古坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「石古坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-kamuro",
      "name": "かむろ坂",
      "kana": "かむろざか",
      "nameKind": "slope",
      "summary": "白井権八と小紫の伝説にからむ名です。小紫に仕えた禿が近くの池に身を投げたことによるといいます。",
      "origin": "白井権八と小紫の伝説に結びつく名で、遊女小紫に仕えた禿（かむろ）が近くの池に身を投げたという話に由来する。やがて土地の人々が通りの呼び名として使うようになった。",
      "description": "管理は品川区。字「禿山」の由来にも同じ伝説が出てくる。",
      "areas": [
        "osaki",
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kamuro-yama"
      ],
      "variants": [
        {
          "claim": "区の一覧は西五反田四丁目付近、個別ページは小山台1-30付近とし、場所の記載が一致しない。",
          "ref": "sgw-saka",
          "locator": "「かむろ坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「かむろ坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-aioi",
      "name": "相生坂",
      "kana": "あいおいざか",
      "nameKind": "slope",
      "summary": "二つの道が雉子神社の手前で合流していたことから付いた名と言われます。",
      "origin": "江戸時代から相生坂と呼ばれ、御殿山のほうから寶塔寺の前を通る道が、この坂のあった中原街道と雉子神社の手前で一つになっていたことによる、と言われる。",
      "description": "東五反田4-10付近の桜田通りにあり、管理は国。当時の中原街道は江戸城の虎之門と中原（平塚市）を結ぶ東海道の脇道で、品川付近の道幅は三間（約5.4m）。白金台から雉子神社付近まで両側に町屋が続き、寶塔寺の前には門前町ができていた。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-kijinomiya"
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「相生坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-kirigaya",
      "name": "桐ヶ谷坂",
      "kana": "きりがやざか",
      "nameKind": "slope",
      "summary": "昔このあたりを「桐ヶ谷村」といったことからきています。",
      "origin": "このあたりがかつて「桐ヶ谷村」と呼ばれた、その村名を取った。",
      "description": "旧中原街道の坂で、西五反田6・7丁目付近から平塚方面へ南西に上った。区画整理で新しい中原街道が造られ、坂の名もそちらへ移った。坂下で第二京浜国道と分かれる。荏原1-16付近、管理は東京都。",
      "areas": [
        "osaki",
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-kirigaya-mura"
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「桐ヶ谷坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-minehara",
      "name": "峰原坂",
      "kana": "みねはらざか",
      "nameKind": "slope",
      "summary": "江戸時代以前からこの一帯の地名だった「峰原」をとった坂名です。",
      "origin": "江戸時代以前の谷山村のころから、この一帯（いまの大崎三・四丁目あたり）を「峰原」と呼んでおり、その地名が坂の名になった。",
      "description": "大崎三丁目と四丁目の境の道で、立正大学の東側に沿う。大崎4-2付近、管理は品川区。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "variants": [
        {
          "claim": "区の一覧は大崎三丁目付近、個別ページは大崎4-2付近とし、場所の記載が一致しない。",
          "ref": "sgw-saka",
          "locator": "「峰原坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「峰原坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-hyakutan",
      "name": "百反坂",
      "kana": "ひゃくたんざか",
      "nameKind": "slope",
      "summary": "昔は階段で「百段」と呼ばれたのが、路面が平らになって「百反」だけが残ったといわれます。",
      "origin": "もとは石段の坂で「百段」と呼ばれたが、のちに路面がならされ、名前だけが「百反」と変わって残ったといわれる。",
      "description": "「ひゃくたん」と読むのが一般的だが、古くからの住民は「ひゃくだん」と言う。大崎2-7付近、管理は品川区。坂下にはJR線を渡る踏切があり、昭和43年ごろ百反隧道と百反歩道橋ができて閉じられた。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「百反坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-edomi",
      "name": "江戸見坂",
      "kana": "えどみざか",
      "nameKind": "slope",
      "summary": "かつて坂の上から江戸市中が見渡せたことから付いた名と言われます。",
      "origin": "昔は坂の上から江戸の市街地が見渡せたことが名の元と言われる。大井・大森の海や富士山も望めたという。",
      "description": "小山6-24付近。管理は品川区。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「江戸見坂・八幡坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-hachiman-koyama",
      "name": "八幡坂（小山）",
      "kana": "はちまんざか",
      "nameKind": "slope",
      "summary": "名の由来は定かではありませんが、小山八幡神社の近くにあるからではないかと言われています。",
      "origin": "由来ははっきりしない。小山八幡神社が近いので、その名を取ったのではないかと言われる。",
      "description": "小山7-1付近。管理は品川区。戸越にも同名の八幡坂がある。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-saka-hachiman-togoshi"
      ],
      "variants": [
        {
          "claim": "区の一覧は小山六丁目付近、個別ページは小山7-1付近とし、場所の記載が一致しない。",
          "ref": "sgw-saka",
          "locator": "「江戸見坂・八幡坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「江戸見坂・八幡坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-kaburagi",
      "name": "鏑木坂",
      "kana": "かぶらぎざか",
      "nameKind": "slope",
      "summary": "旧天領の名主・鏑木家の屋敷があったことから付いた名です。",
      "origin": "立会川のほとりから坂の上にかけて、幕府直轄地（天領）の名主だった鏑木家の屋敷があったことによる。",
      "description": "昭和大学と附属病院にはさまれた坂で、旗の台6-7付近。管理は品川区。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「鏑木坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-saikachi",
      "name": "さいかち坂",
      "kana": "さいかちざか",
      "nameKind": "slope",
      "summary": "坂の右手に「さいかち原」があったという説と、両側にさいかちの木があったという説が伝わります。",
      "origin": "坂の右手に「さいかち原」があったためとも、坂の両側にさいかちの木が生えていたためとも伝わる。",
      "description": "荏原新橋付近で立会川と交わる中原街道を、大井町線のガードまで上る坂。大正時代までは、清水山と亀の子島（山）の崖にはさまれ、木や草が茂って昼も暗かったという。近年まで登り口にさいかちの木が残っていた。旗の台6-22付近、管理は東京都。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "variants": [
        {
          "claim": "両側にさいかちの木が並んでいたことによる、とする説。",
          "ref": "sgw-saka",
          "locator": "「さいかち坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「さいかち坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-kanariya",
      "name": "カナリヤ坂",
      "kana": "かなりやざか",
      "nameKind": "slope",
      "summary": "昭和30年ごろ、中学校の校長先生と坂の途中の鳥獣店の主人が相談して付けた名です。",
      "origin": "昭和30年ごろ、荏原第五中学校の校長と、坂の途中にあった鳥獣店の主人が話し合い、人気があって響きのよい「カナリヤ」を坂の名にした。",
      "description": "旗の台5-8付近。管理は品川区。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「カナリヤ坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-heiwa",
      "name": "平和坂",
      "kana": "へいわざか",
      "nameKind": "slope",
      "summary": "昭和23年に「平和坂通り商店会」ができたとき、この名が付きました。",
      "origin": "昭和23年に「平和坂通り商店会」ができ、そのとき坂にも平和坂の名が付いた。",
      "description": "大正期には、一帯は荏原郡品川町大字北品川の三ツ木耕地にあたり、坂から上の道は有隣社通りとも呼ばれた。西品川2-9付近、管理は品川区。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「平和坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-mitsui",
      "name": "三井坂",
      "kana": "みついざか",
      "nameKind": "slope",
      "summary": "この一帯にかつて三井農園・三井文庫があったことによる名です。",
      "origin": "戸越公園、戸越小学校、文庫の森（国文学研究資料館の跡地）のあたりは、かつて三井農園と三井文庫が置かれた土地で、坂の名はそれにちなむ。",
      "description": "戸越銀座通りから戸越小学校へ向かう坂。途中の民家の塀に、昭和2年11月建立の「三井坂」の小さな石標が残る。戸越2-7付近、管理は品川区。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "variants": [
        {
          "claim": "区の一覧は豊町一丁目付近、個別ページは戸越2-7付近とし、場所の記載が一致しない。",
          "ref": "sgw-saka",
          "locator": "「三井坂」"
        }
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「三井坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-hachiman-togoshi",
      "name": "八幡坂（戸越）",
      "kana": "はちまんざか",
      "nameKind": "slope",
      "summary": "戸越八幡神社の脇を抜ける坂です。公式ページに由来は明記されていません。",
      "origin": null,
      "description": "戸越銀座通りから戸越八幡神社の脇を抜ける坂。戸越二丁目内、管理は品川区。小山にも同名の八幡坂がある。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-saka-hachiman-koyama"
      ],
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「八幡坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-miyamae",
      "name": "宮前坂",
      "kana": "みやまえざか",
      "nameKind": "slope",
      "summary": "近くに行慶寺と戸越八幡神社があるため、「宮前通り」と呼ばれ、その名が坂に付きました。",
      "origin": "戸越銀座通りと戸越公園駅を結ぶこの通りは、行慶寺と戸越八幡神社が近いため「宮前通り」と呼ばれ、坂の名もこれによる。",
      "description": "戸越2-5付近。管理は品川区。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「宮前坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-saka-shimizu",
      "name": "清水坂",
      "kana": "しみずざか",
      "nameKind": "slope",
      "summary": "公式は、清水坂の名の由来は不明としています。",
      "origin": null,
      "description": "戸越3-2付近。管理は品川区。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-saka",
          "locator": "「清水坂」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-meguro-gawa",
      "name": "目黒川",
      "kana": "めぐろがわ",
      "nameKind": "water",
      "summary": "区の北部を流れて東京湾に注ぐ川の名です。名の由来は資料に書かれていませんが、古くは河口付近の流れが「品川」と呼ばれたとされ、古名の説が三つあります。",
      "origin": null,
      "description": "縄文時代前期には、東京湾の海が目黒川の谷まで入りこんでいました。大正15年には河口から大橋（目黒区）までの7,036メートルで護岸の改修と河床の掘削が始まり、昭和14年まで続きました。昭和41年からは、二つの流れに分かれていた河口部で北側の流路が埋め立てられました。昭和47年に新聞で報じられた「目黒川再開発プラン」は、上流に桜並木の歩行者専用道、下流に釣りや潮干狩りの場を設ける構想でした。平成14年には、西五反田三丁目の荏原市場の跡地に、増水時に水をためる荏原調節池（容量20万立方メートル）ができています。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-shinagawa",
        "nm-ebara-gawa"
      ],
      "variants": [
        {
          "claim": "古くは目黒川の流れを「品川」と呼び、それが地名「品川」の起こりになったという説。『新編武蔵風土記稿』は、地名の起こりとして最も穏当な説としています。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        },
        {
          "claim": "昔は「荏原川」と呼ばれたと、『南浦地名考』が推測する説。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        },
        {
          "claim": "神奈川の上無川に対する下無川で、それが品川に変わったという説。『新編武蔵風土記稿』は、こじつけにすぎないとしています。",
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        },
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "二 原始・古代編（一）原始時代の品川「上大崎と御殿山の貝塚」135〜136頁"
        },
        {
          "ref": "tokyo-megurogawa-seibi-2024",
          "locator": "第2章第1節 表2-2「目黒川の改修工事の経緯」13頁"
        },
        {
          "ref": "tokyo-megurogawa-seibi-2024",
          "locator": "第1章「歴史・文化」9頁"
        },
        {
          "ref": "tokyo-megurogawa-seibi-2024",
          "locator": "第2章第1節「調節池の整備状況」12頁"
        },
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "八 現代編「進行する再開発」1063〜1066頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-ebara-gawa",
      "name": "荏原川",
      "kana": "えばらがわ",
      "nameKind": "water",
      "summary": "目黒川の古い呼び名ではないかと推測された名です。名の由来は資料に書かれていません。",
      "origin": null,
      "description": "『南浦地名考』は、目黒川の項で、『新編武蔵風土記稿』に出てくる荏原川はこの川筋だろうと述べ、昔は荏原川と呼んだと推測しています。この呼び名は、明治11年の「東京府村誌」でも、大崎地区の村々で使われています。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "品川の地名「三 品川の地名の由来」5〜6頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-shinagawa-yosui",
      "name": "品川用水",
      "kana": "しながわようすい",
      "nameKind": "water",
      "summary": "品川領の村々の田をうるおした用水の名です。村々が使う用水だったことによるものと考えられます。",
      "origin": "品川領の九か村などが専用に使った用水だったことによる名と考えられます。",
      "description": "寛文7年（1667年）、旱害に苦しむ品川領の村々の要望で、細川家の屋敷の泉池用だった水路が灌漑用水に転用されました。寛文9年には幕府の費用で拡張されています。玉川上水の水を引いていたため、上水が足りなくなると取入口を絞られ、村々は水が届かないと訴え続けました。明治13年には品川小学校で「品川養（用）水組合町村聯合会議」が開かれ、費用の分担や管理の決まりが整いました。昭和7年には、大井の鹿嶋神社の境内に用水の歴史を刻んだ碑が建ち、昭和29年に暗渠化の工事が行われました。",
      "areas": [
        "shinagawa",
        "oi",
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-mita-yosui"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（五）産業「品川用水の開設」811〜815頁"
        },
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（五）産業「用水量の制限」822〜823頁"
        },
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（一）明治前期の品川 4 明治前期の農業「品川用水」88〜89頁"
        },
        {
          "ref": "sgw-rekishikan-kaisetsu-15",
          "locator": "1頁図版「品川用水「惠澤潤洽」の碑」"
        },
        {
          "ref": "sgw-rekishikan-kaisetsu-15",
          "locator": "2頁「品川用水の影響」、図版の図注"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-mita-yosui",
      "name": "三田用水",
      "kana": "みたようすい",
      "nameKind": "water",
      "summary": "もとは三田上水という水道だったものが、灌漑用水に生まれ変わった用水の名です。",
      "origin": "廃止された三田上水の水路を引き継いだ用水であることによる名と考えられます。",
      "description": "享保7年（1722年）10月、芝・金杉のあたりの水道だった三田上水が廃止されました。その残り水で田を作っていた14か村の願いにより、旧上水は灌漑用水になりました。目黒川の南岸にあった下大崎村は、この三田用水の恩恵を受けられなかったと区史は記しています。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-shinagawa-yosui"
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-jo",
          "locator": "四 近世編（五）産業「三田用水」826〜828頁"
        },
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（一）明治前期の品川 4 明治前期の農業「品川用水」88〜89頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-keihin-unga",
      "name": "京浜運河",
      "kana": "けいひんうんが",
      "nameKind": "water",
      "summary": "東京と横浜の間の海岸に計画された運河の名です。名の由来は資料に書かれていません。",
      "origin": null,
      "description": "昭和3年6月22日、大森の海苔漁業者が開さくを止めようと天皇に直訴しました。背後には、品川・大井・大森・羽田・大師などの漁業者と海苔業者あわせて約2万世帯・10万人の反対運動がありました。昭和13年4月28日には、品川猟師町・大井町・南品川の3漁業組合が埋立ての同意書を東京府に出し、工事区域の漁業権は消えました。工事は昭和14年4月1日に始まりましたが、戦争で労働力や資材が足りなくなり、昭和18年3月末に打ち切られました。進み具合は、第一期工事の半分にも届きませんでした。昭和50年12月1日には、いまの八潮1丁目・5丁目に京浜運河緑道公園が開園しています。",
      "areas": [
        "shinagawa",
        "oi",
        "yashio"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "八 現代編「京浜運河その他の補償問題」982〜985頁"
        },
        {
          "ref": "tokyo-kaijo-koen-shokai",
          "locator": "「京浜運河緑道公園」の頁"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-shinagawa-bashi",
      "name": "品川橋",
      "kana": "しながわばし",
      "nameKind": "water",
      "summary": "品川宿の真ん中にある橋で、そのことから品川橋と呼ばれるようになりました。南北品川の境にあたり、境橋・行合橋・中の橋とも呼ばれました。",
      "origin": "品川宿の中央にある橋だったことから、品川橋と呼ばれるようになった。",
      "description": "旧東海道が、北品川宿と南品川宿の境で目黒川を渡る橋です。江戸時代は木橋で、明治15年（1882年）に東京府が石橋に架け替え、同35年には長さ約20メートル・幅約10メートルの橋になりました。目黒川の改修で川筋が南へ移ると、橋も移っています。いまの橋は平成3年（1991年）の竣工で、橋の上に庭園や東屋がある、全国でも珍しい橋です。明治6年2月の末、品川橋の北西のたもとにあった品川宿の高札場から、キリスト教を禁じる高札が取り除かれました。昭和4年には南品川一丁目に木造平屋の「品川橋交通待機所」が建てられ、令和5年に国の登録有形文化財になりました。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-shinagawa",
        "nm-shin-shinagawa-bashi",
        "nm-meguro-gawa"
      ],
      "variants": [
        {
          "claim": "南北品川の境にあることから、境橋とも呼ばれた。",
          "ref": "shinagawa-hyakka",
          "locator": "「品川橋」（資源No.777）"
        },
        {
          "claim": "北の天王祭（品川神社）と南の天王祭（荏原神社）の祭礼が同じ日に行われ、両社の神輿が境の橋で行き合ったことから、行合橋とも言われた。",
          "ref": "shinagawa-hyakka",
          "locator": "「品川橋」（資源No.777）"
        },
        {
          "claim": "中の橋とも呼ばれた。",
          "ref": "shinagawa-hyakka",
          "locator": "「品川橋」（資源No.777）"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「教会形成への胎動」144〜145頁"
        },
        {
          "ref": "bunka-online",
          "locator": "「旧品川警察署品川橋交通待機所」（560735）"
        },
        {
          "ref": "shinagawa-hyakka",
          "locator": "「品川橋」（資源No.777）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-yatsuyama-bashi",
      "name": "八ッ山橋",
      "kana": "やつやまばし",
      "nameKind": "water",
      "summary": "品川の北の入口にあたる、日本で最初の跨線橋です。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "北品川の北端、八ッ山のふもとに架かる橋です。八ッ山は、このあたりの海岸に突き出た洲（岬とも）が八つあったことによる地名と伝わります。明治5年（1872年）に、東海道と鉄道を立体交差させるために架けられた橋で、日本で最初の跨線橋です。当時の蒸気機関車は力が弱く、鉄道は八ッ山から御殿山を切り通して平地を走らせるしかありませんでした。そのため旧東海道が分断され、線路をまたぐ橋が要りました。初代は木橋で、明治4年5月に着工して明治5年1月14日に完成し、明治14年に鉄製に架け替えられました。昭和5年に拡幅され、いまの橋は昭和60年3月の竣工で、もえぎ色をした4代目です。大正2年の旧橋の親柱と高欄は保管されています。映画『ゴジラ』で、ゴジラが最初に上陸する場所としても知られます。電車は、明治37年5月8日に京浜電気鉄道の目黒川・八ッ山橋間が開通し、品川駅前まで延びたのは大正14年3月11日です。昭和8年には京浜電鉄が国鉄の品川駅へ乗り入れるため、専用の八ッ山橋もできました。昭和38年5月には、区内で指折りの渋滞地点だった八ッ山橋陸橋の約100メートル南に、幅20メートルの新八ッ山橋ができました。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-yatsuyama",
        "nm-saka-yatsuyama"
      ],
      "variants": [
        {
          "claim": "八ッ山の名のもとを、しながわ観光協会は海岸に突き出た岬が八つあったこととし、品川宿百科は海岸に突き出た洲が八つあったこととしている。",
          "ref": "sgw-kanko-yatsuyama-bashi",
          "locator": "「八ツ山橋」"
        },
        {
          "claim": "大正の架け替えを、しながわ観光協会は大正2年と記す。品川宿百科は大正2年とあわせて、大正3年3月に幅10間・長さ23間のアーチ形の鉄橋になったと記す。",
          "ref": "shinagawa-shukuhyakka",
          "locator": "「八ッ山橋（やつやまばし）」（資源No.137）"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "五 近代編（二）明治後期の品川 4 交通機関の発達「市街電車の開通といわゆる「省線電車」の運転開始」231〜236頁"
        },
        {
          "ref": "sgw-kushi-tsushi-ge",
          "locator": "八 現代編「一般道路の拡充とモータリゼーション」967〜969頁"
        },
        {
          "ref": "sgw-kanko-yatsuyama-bashi",
          "locator": "「八ツ山橋」"
        },
        {
          "ref": "shinagawa-shukuhyakka",
          "locator": "「八ッ山橋（やつやまばし）」（資源No.137）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-tsukimi-bashi",
      "name": "月見橋",
      "kana": "つきみばし",
      "nameKind": "water",
      "summary": "立会川の橋で、もとは下立会橋と呼ばれたと考えられます。月見の名は一帯の呼び名だった月見台にちなむようです。",
      "origin": "もとは下立会橋と呼ばれた橋で、改名のとき、一帯の呼び名だったらしい「月見台」の名を使ったものと考えられる。",
      "description": "江戸時代の古地図には、大井町駅の付近から河口にかけて、上立会橋・中立会橋・下立会橋・浜川橋の4橋が描かれています。中世からの街道に架かっていた下立会橋が、いまの月見橋にあたるといいます。昭和9年の品川区の交通機関一覧図には、乗合自動車の停留所に「月見台」の名があり、このあたりがそう呼ばれていたとみられます。昭和44年から昭和47年にかけて、立会川は月見橋より上流が暗渠になり、下水道の幹線（立会川幹線）として整備されました。いまは橋から上流が暗渠、下流が開渠で、総武線のトンネルの湧水を流す最後の地点にもなっています。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-tachiai-gawa"
      ],
      "sources": [
        {
          "ref": "tokyo-tachiaigawa-seibi-2015",
          "locator": "第2章第1節「洪水対策」11頁"
        },
        {
          "ref": "tokyo-tachiaigawa-seibi-2015",
          "locator": "第1章「流域及び河川の概要」1頁"
        },
        {
          "ref": "shinagawa-hanakaido",
          "locator": "「27.立会川と立会川にかかる橋群」月見橋"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-kodogoe-bashi",
      "name": "古戸越橋",
      "kana": "ことごえばし",
      "nameKind": "water",
      "summary": "古戸越川（品川用水の遺構ともいう）の水路に架かっていた小さな橋で、いまはしながわ中央公園にあります。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "戸越公園の池から流れ出て、目黒川へ注いだ古戸越川に架かっていた小さな橋です。親柱の銘板に「昭和八年二月成」とあり、昭和8年2月（1933年）に架けられたことが分かります。川が暗渠になったあとも、親柱と高欄は元の場所に残っていました。水路の跡を避難路に整えるとき、平成28年（2016年）に、旧所在地の西品川1丁目28番から、しながわ中央公園の中に移されています。橋の柱には「古戸越橋」「ことごえばし」の文字が読めます。しながわ中央公園のある一帯は、むかし東を「権現台」、西を「古戸越」と呼んだといいます。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-shinagawa-yosui"
      ],
      "variants": [
        {
          "claim": "橋の下を流れていた水路を、しながわ百科は品川用水の遺構と書き、アクティオノートは戸越公園の池から目黒川へ注いだ古戸越川と書いている。",
          "ref": "shinagawa-hyakka",
          "locator": "「古戸越橋（ことごえばし）」（資源No.764）"
        }
      ],
      "sources": [
        {
          "ref": "sgw-rekishikan-kaisetsu-15",
          "locator": "2頁、図版「古戸越橋」の図注"
        },
        {
          "ref": "shinagawa-hyakka",
          "locator": "「古戸越橋（ことごえばし）」（資源No.764）"
        },
        {
          "ref": "shinagawa-hyakka",
          "locator": "「しながわ中央公園」（資源No.267）"
        },
        {
          "ref": "aktio-kotogoegawa",
          "locator": "「古戸越川と戸越の川跡」古戸越橋の段"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-showa-bashi",
      "name": "昭和橋",
      "kana": "しょうわばし",
      "nameKind": "water",
      "summary": "昭和5年にできたことから付いた橋の名です。",
      "origin": "昭和5年に竣工したことから、昭和橋と名付けられた。",
      "description": "天王洲（東品川1丁目）と真浦（東品川3丁目）を結ぶ橋です。新しい目黒川を掘ったとき、その河口だった場所に架けられました。その後は埋立てが進み、河口はさらに東へ移っています。いまの橋は昭和38年8月の架け替えです。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「昭和橋」（資源No.1011）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-shin-shinagawa-bashi",
      "name": "新品川橋",
      "kana": "しんしながわばし",
      "nameKind": "water",
      "summary": "品川橋のすぐ下流に架けられたので付いた名と思われます。",
      "origin": "旧東海道の品川橋に続いて、その下流側に架けられたため、この名が付いたものと思われる。",
      "description": "目黒川の旧川筋が埋め立てられて道路になったとき、南品川一丁目側の道へ入るために架けられた橋で、昭和47年3月に品川区が架橋しました。南岸付近には、江戸時代に品川浦の浦高札場が置かれていました。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-shinagawa-bashi"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「新品川橋」（資源No.1012）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-suzaki-bashi",
      "name": "洲崎橋",
      "kana": "すさきばし",
      "nameKind": "water",
      "summary": "洲崎の地名を取った橋の名です。",
      "origin": "洲崎の地名を取った。洲崎は、目黒川が運んだ砂でできた砂地に開けた漁師町の呼び名である。",
      "description": "川筋の変更で新しい目黒川を掘ったとき、洲崎の漁師町と南品川1丁目が分断されました。両地区を結ぶ橋として、昭和3年に着工し、同年12月に完成しています。北岸には旧漁師町の家並みが残ります。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-suzaki",
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「洲崎橋」（資源No.1013）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-tokai-bashi",
      "name": "東海橋",
      "kana": "とうかいばし",
      "nameKind": "water",
      "summary": "近くの東海寺か東海道の名を取ったものと言われる橋の名です。",
      "origin": "近くにある東海寺の名を取ったか、東海道の名を取ったか、どちらかによるものと言われる。",
      "description": "第一京浜国道が目黒川を渡る橋です。大正14年9月に着工して翌15年9月に完成し、平成9年3月に架け替えられました。鉄筋コンクリート造で、長さ25メートル・幅22メートルと、区内では大きな橋のひとつです。橋際に防災桟橋があります。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「東海橋」（資源No.1014）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-egawa-bashi",
      "name": "荏川橋",
      "kana": "えがわばし",
      "nameKind": "water",
      "summary": "一帯がかつて元荏川町と呼ばれたことによる橋の名です。",
      "origin": "このあたり一帯を元荏川町と呼んだことによる。荏川は、荏原郡を流れる川を指す荏原川の別名にあたる。",
      "description": "北品川2丁目（品川図書館の裏）から南品川1丁目へ、目黒川の新しい川筋に架かる橋です。旧川筋にも荏川橋がありましたが、川筋の変更で旧川が埋め立てられ、昭和3年に取り壊されました。いまの橋は昭和2年8月に着工し、同年12月に完成しています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-egawa-cho",
        "nm-ebara-gawa",
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「荏川橋」（資源No.1015）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-yojin-bashi",
      "name": "要津橋",
      "kana": "ようじんばし",
      "nameKind": "water",
      "summary": "東海寺の境内を流れていた目黒川の橋です。名の由来は資料に書かれていません。",
      "origin": null,
      "description": "はじめは長さ18メートル・幅約3.6メートルの木橋でした。江戸時代は幕府の費用で架け替えられましたが、明治6年（1873年）の道路等級の改正で、住民の負担に変わっています。明治10年に橋が壊れたときは、住民だけでは無理だと東京府に願い出て、7割の補助を受けて修繕しました。大正5年に架け替えられ、昭和4年の目黒川の改修で川幅が広がると、長さ25メートル・幅約4.5メートルの鉄筋コンクリート橋になりました。いまの橋は昭和41年9月に品川区が架け替えたものです。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「要津橋（ようじんはし）」（資源No.1016）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-mitake-bashi",
      "name": "三岳橋",
      "kana": "みたけばし",
      "nameKind": "water",
      "summary": "かつての三岳という地名を取った橋の名です。",
      "origin": "昔このあたりに御嶽権現を祀った社があり、一帯を「三岳」「三竹」と呼んだ。その地名を橋の名にした。",
      "description": "北品川4丁目と広町1丁目の間、三共製薬の正門前に架かる橋です。架け替え前の橋のたもとには、竹取物語の竹を割った飾りがあり、いまもその一部が脇に残っています。「三嶽橋」とも書きます。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「三岳橋（三嶽橋）」（資源No.1017）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-morinaga-bashi",
      "name": "森永橋",
      "kana": "もりながばし",
      "nameKind": "water",
      "summary": "大正期に近くにあった森永製菓の工場にちなむ橋の名です。",
      "origin": "大正期に近くに森永製菓の工場があったことによる。名がいつ付いたかは分かっていない。",
      "description": "大崎1丁目と北品川5丁目を結ぶ橋です。大正時代に近くに森永製菓の工場が建てられたとき、従業員が通勤するために架けられました。工場が移った今も、名前だけが残っています。森永製菓の第二工場は大正時代に最盛期を迎え、のちに閉鎖して移りました。『品川区史』下巻に、この工場の様子が詳しく載っています。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa",
        "nm-irugi-bashi"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「森永橋」（資源No.1018）"
        },
        {
          "ref": "sgw-kanko-lightup-bridges",
          "locator": "「森永橋」"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-yamamoto-bashi",
      "name": "山本橋",
      "kana": "やまもとばし",
      "nameKind": "water",
      "summary": "昭和初期の山本鉄工所にちなむ橋の名です。",
      "origin": "昭和初期、大崎5丁目の山手線沿いに山本鉄工所があったことによる。",
      "description": "大崎5丁目と東五反田1丁目を結ぶ橋です。はじめは山本鉄工所専用の橋だったといわれます。大崎駅東口の再開発で周辺は高層ビル群になり、橋際に光と滝公園があります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「山本橋」（資源No.1019）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-osaki-bashi",
      "name": "大崎橋",
      "kana": "おおさきばし",
      "nameKind": "water",
      "summary": "旧中原街道の橋です。橋名が付いた時期も由来も、資料ははっきり書いていません。",
      "origin": null,
      "description": "西五反田1丁目の旧中原街道にあります。江戸時代は幕府の費用（御入用・御普請）で、明治以降は地方税の補助で維持されました。『新編武蔵風土記稿』は、長さ六間・幅二間と記します。目黒川の改修や、区画整理による道路の拡幅で何度も改築され、大きく丈夫な橋になりました。橋際に大崎橋公園があり、毎年12月に周辺の商店街が「肉まつり」を開いています。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「大崎橋」（資源No.1021）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-fureai-k-bashi",
      "name": "ふれあいK字橋",
      "kana": "ふれあいケーじばし",
      "nameKind": "water",
      "summary": "上から見るとK字形をしている歩行者用の橋です。名の由来は資料に書かれていません。",
      "origin": null,
      "description": "大崎5丁目と東五反田2丁目を結ぶ人道橋で、上から見るとKの字の形をしています。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「ふれあいＫ字橋」（資源No.1022）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-gotanda-ohashi",
      "name": "五反田大橋",
      "kana": "ごたんだおおはし",
      "nameKind": "water",
      "summary": "西五反田に架かる橋です。橋の名の由来は資料に書かれていません。",
      "origin": null,
      "description": "西五反田1・2丁目に架かる橋で、中原街道を通じて日本橋や桜田門につながります。昭和33年3月に、道路の拡幅に伴って新設されました。この一帯の地名「五反田」は、寛文11年（1671年）の上大崎の検地水帳に「五たんだ」、元禄10年（1697年）の下大崎の水帳に「五反田耕地」と記されていますが、地名の由来ははっきりしていません。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-town-nishi-gotanda",
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「五反田大橋」（資源No.1023）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-motomura-bashi",
      "name": "本村橋",
      "kana": "もとむらばし",
      "nameKind": "water",
      "summary": "このあたりの昔の地名にちなむ橋の名です。",
      "origin": "このあたり一帯が、昔「本村」などと呼ばれていたことによる。",
      "description": "五反田大橋と谷山橋の間にある橋です。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa",
        "nm-yayama-bashi"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「本村橋（もとむらはし）」（資源No.1024）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-yayama-bashi",
      "name": "谷山橋",
      "kana": "ややまばし",
      "nameKind": "water",
      "summary": "谷山村にちなむ橋の名で、もとは庚申橋と呼ばれました。",
      "origin": "地租改正のとき、橋が谷山村に属することになったため、谷山橋と改称したという説がある。",
      "description": "上大崎から戸越・桐ヶ谷方面へ通じる古い道の橋です。『新編武蔵風土記稿』は、近くに庚申塔があることから「谷山村庚申橋」と呼び、長さ六間・幅二間の御普請所と記します。上大崎村と谷山村の境の橋でもありました。橋の南にあった庚申塔5基は、戦後に徳蔵寺の境内へ移され、品川区の認定文化財になっています。上を首都高速2号目黒線が通っています。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-yatsuyama-mura",
        "nm-meguro-gawa"
      ],
      "variants": [
        {
          "claim": "『新編武蔵風土記稿』は「谷山村庚申橋」と記しており、もとは庚申橋と呼ばれていた。",
          "ref": "shinagawa-hyakka",
          "locator": "「谷山橋（ややまはし）」（資源No.1025）"
        }
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「谷山橋（ややまはし）」（資源No.1025）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-ichiba-bashi",
      "name": "市場橋",
      "kana": "いちばばし",
      "nameKind": "water",
      "summary": "中央卸売市場荏原分場の入口に架けられたことによる橋の名です。",
      "origin": "中央卸売市場荏原分場の入口に架けられたことによる。",
      "description": "荏原分場（青果）は昭和11年に業務を開始し、東京市の中央卸売市場の第二次四分場計画（荏原・淀橋・豊島・足立）のうち、最初にできました。平成元年（1989年）に大田市場が開場すると、荏原市場は廃止されました。跡地には、在宅介護センターや区民住宅、地域センターなどができています。欄干に荷車の意匠があり、左岸には増水に備える荏原調節池があります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "variants": [
        {
          "claim": "しながわ百科は、荏原分場が大田市場へ移ったのを平成16年と記す。東京都中央卸売市場の年表と東京荏原青果の沿革は、平成元年（1989年）の大田市場の開場とともに荏原市場が廃止された、としている。",
          "ref": "shinagawa-hyakka",
          "locator": "「市場橋」（資源No.1026）"
        }
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「市場橋」（資源No.1026）"
        },
        {
          "ref": "tokyo-shijo-rekishi",
          "locator": "「市場の歴史」年表 昭和11年・平成元年"
        },
        {
          "ref": "tokyo-ebara-seika-enkaku",
          "locator": "「沿革」昭和10年・平成元年（1989年）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-kamenoko-bashi",
      "name": "亀の甲橋",
      "kana": "かめのこうばし",
      "nameKind": "water",
      "summary": "かつてあった亀の甲島にちなむ橋の名です。",
      "origin": "『大崎町総覧』によると、鎌倉山の南西の目黒川に面して、亀の甲の形をした出洲があり「亀の甲島」と呼ばれた。一帯の田が埋め立てられて消えたため、その名を付近の橋に付けた。",
      "description": "西五反田3丁目の目黒川に架かる橋で、亀の甲島があったことを今に伝えます。欄干には亀の意匠があります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「亀の甲橋」（資源No.1027）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-irugi-bashi",
      "name": "居木橋",
      "kana": "いるぎばし",
      "nameKind": "water",
      "summary": "風に揺れる松「ゆるぎの松」が名のもとと言われる橋です。",
      "origin": "目黒川の川辺に、風が吹くと揺れる一本の松があり、人々が「ゆるぎの松」と呼んだ。これが「いるぎ（居木）の松」に変わり、橋の名になったと言われる。",
      "description": "いまの環状6号線にあたる、品川から多摩方面へ抜ける古い主要街道が目黒川を渡る所に架かり、品川宿から約1キロです。松は安政年間の暴風雨で倒れ、場所は分かりませんが、いまの森永橋の付近にあったと伝わります。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-irugibashi-mura",
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「居木橋」（資源No.890）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-onari-bashi",
      "name": "御成橋",
      "kana": "おなりばし",
      "nameKind": "water",
      "summary": "将軍が鷹狩りに御成りになったことにちなむと言われる橋で、もとは御鷹野橋と呼ばれました。",
      "origin": "江戸時代、将軍（主に徳川家光）が鷹狩りに御成りになったとき、居木橋村の名主がここまで出迎えに来たことによると言われる。はじめは御鷹野橋と名付けられた。",
      "description": "東五反田2丁目と大崎1丁目の間にある橋です。『大崎町郷土資料』によると、居木橋松の木と下大崎字袖ヶ崎下の間に架かり、享保6年の地図に載っています。のちに御成橋と改称されましたが、時期ははっきりしません。維新後に朽ちて、大正7年に新しく架け直されました。2004年11月には、橋の下から目黒川へ再生水を放水する仕掛けに改装されています。",
      "areas": [
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "tradition",
      "relatedNames": [
        "nm-irugibashi-mura",
        "nm-meguro-gawa"
      ],
      "variants": [
        {
          "claim": "将軍が鷹狩りに御成りになるたびに橋を架けたことが、橋の名になったともいわれる。",
          "ref": "shinagawa-hyakka",
          "locator": "「御成橋（おなりばし）」（資源No.914）"
        }
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「御成橋（おなりばし）」（資源No.914）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-hamakawa-bashi",
      "name": "浜川橋",
      "kana": "はまかわばし",
      "nameKind": "water",
      "summary": "立会川の一番下流に架かる橋で、河口付近の浜川という呼び名にちなみます。通称は涙橋です。",
      "origin": "立会川の河口付近を、海の浜辺に注ぐ川として「浜川」と呼んだことによる。橋の名もこの呼び名から付いた。",
      "description": "旧東海道が、鈴ヶ森刑場へ向かう道との間で立会川を渡る橋で、川に架かる橋のなかでは最も下流にあります。最初に架けられたのは、徳川家康が江戸に入った後の1600年ごろといわれ、いまのコンクリート橋は昭和9年12月の築造です。村松友視の小説『泪橋』の舞台になり、昭和58年（1983年）に映画化されました。平成19年3月末には、かつて橋にあった街灯が復元されています。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-hamakawa-cho",
        "nm-tachiai-gawa",
        "nm-tsukimi-bashi"
      ],
      "variants": [
        {
          "claim": "通称の「涙橋」（泪橋とも書く）には、鈴ヶ森刑場へ送られる罪人を見送った親族が、この橋の上で最後の別れを涙で交わしたことによる、という言い伝えがある。",
          "ref": "shinagawa-hyakka",
          "locator": "「涙橋（浜川橋）」（資源No.816）"
        }
      ],
      "sources": [
        {
          "ref": "sgw-kushi-zokushiryo-1",
          "locator": "大井地区の地名「浜川町」79〜80頁"
        },
        {
          "ref": "shinagawa-hanakaido",
          "locator": "「27.立会川と立会川にかかる橋群」浜川橋（泪橋）"
        },
        {
          "ref": "shinagawa-hyakka",
          "locator": "「涙橋（浜川橋）」（資源No.816）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-benten-bashi",
      "name": "弁天橋",
      "kana": "べんてんばし",
      "nameKind": "water",
      "summary": "旧天祖神社の池の丘にあった弁財天にちなむ、と思われる橋の名です。",
      "origin": "旧天祖神社には小さな池があり、その丘に弁財天を祀る厳島社があった。旧諏訪神社と旧天祖神社の裏手を行き来する橋だったので、この名で呼ばれたものと思われる。",
      "description": "立会川に架かり、東大井の2丁目と1丁目の間にあたる橋です。いまの天祖諏訪神社は、立会川をはさんで北にあった諏訪神社と南にあった天祖神社を合祀して、昭和40年（1965年）に天祖神社の境内に建て直されました。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-tachiai-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hanakaido",
          "locator": "「27.立会川と立会川にかかる橋群」弁天橋"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-sakura-bashi",
      "name": "桜橋",
      "kana": "さくらばし",
      "nameKind": "water",
      "summary": "桜新道にちなむと考えられる橋の名です。",
      "origin": "大正期に、東大井側の見晴通りと南大井側の桜新道が整備されたとき架けられた橋で、桜新道にちなむ名と考えられる。",
      "description": "立会川に架かり、東大井3丁目・6丁目と南大井4丁目・5丁目を結ぶ橋です。",
      "areas": [
        "oi"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "estimate",
      "relatedNames": [
        "nm-tachiai-gawa"
      ],
      "sources": [
        {
          "ref": "shinagawa-hanakaido",
          "locator": "「27.立会川と立会川にかかる橋群」桜橋"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-suzukake-hodokyo",
      "name": "鈴懸歩道橋",
      "kana": "すずかけほどうきょう",
      "nameKind": "water",
      "summary": "近くに植えられているプラタナスの和名にちなむ、橋の名です。",
      "origin": "橋の近くに植えられているプラタナスの和名が「鈴懸の木」であることから、鈴懸の名が付いた。",
      "description": "目黒川に架かる、歩行者専用の青いアーチの橋です。区の一覧では、北品川5丁目と大崎1丁目のあいだに置かれています。",
      "areas": [
        "shinagawa",
        "osaki"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-meguro-gawa"
      ],
      "sources": [
        {
          "ref": "sgw-kanko-lightup-bridges",
          "locator": "「鈴懸歩道橋」"
        },
        {
          "ref": "sgw-hikari-mizube",
          "locator": "ライトアップ実施箇所一覧（13橋の橋梁名・河川・住所）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-kamome-bashi",
      "name": "かもめ橋",
      "kana": "かもめばし",
      "nameKind": "water",
      "summary": "京浜運河に架かる、人が渡る橋です。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "京浜運河に架かり、勝島1丁目と八潮5丁目を結ぶ橋です。八潮団地へつながる3本の橋のうち、人道専用なのはこの橋だけといいます。長さ168.5メートル、幅4.2メートルで、ドラマなどの撮影にもたびたび使われています。",
      "areas": [
        "oi",
        "yashio"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-keihin-unga",
        "nm-yashio",
        "nm-town-katsushima"
      ],
      "variants": [
        {
          "claim": "橋の形式を、しながわ百科は斜張橋と書き、しながわ観光協会は吊り橋と書いている。",
          "ref": "sgw-kanko-lightup-bridges",
          "locator": "「かもめ橋」"
        }
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「かもめ橋と京浜運河」（資源No.739）"
        },
        {
          "ref": "sgw-kanko-lightup-bridges",
          "locator": "「かもめ橋」"
        },
        {
          "ref": "sgw-hikari-mizube",
          "locator": "ライトアップ実施箇所一覧（13橋の橋梁名・河川・住所）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-katsushima-bashi",
      "name": "勝島橋",
      "kana": "かつしまばし",
      "nameKind": "water",
      "summary": "京浜運河に架かる橋です。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "京浜運河に架かり、勝島1丁目と八潮4丁目を結ぶ橋です。しながわ観光協会は、勝島と大井ふ頭を結ぶ100メートルほどの橋で、上を東京モノレールが通ると紹介しています。",
      "areas": [
        "oi",
        "yashio"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-keihin-unga",
        "nm-town-katsushima",
        "nm-yashio"
      ],
      "sources": [
        {
          "ref": "sgw-kanko-lightup-bridges",
          "locator": "「勝島橋」"
        },
        {
          "ref": "sgw-hikari-mizube",
          "locator": "ライトアップ実施箇所一覧（13橋の橋梁名・河川・住所）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-aile-bashi",
      "name": "アイル橋",
      "kana": "あいるばし",
      "nameKind": "water",
      "summary": "天王洲アイルの近くにある、歩行者専用の橋です。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "天王洲南運河に架かり、東品川2丁目と東品川3丁目を結ぶ、歩行者専用のアーチの橋です。しながわ観光協会は、天王洲公園と東品川海上公園をつなぐ橋と紹介しています。",
      "areas": [
        "shinagawa"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-tennozu"
      ],
      "sources": [
        {
          "ref": "sgw-kanko-lightup-bridges",
          "locator": "「アイル橋」"
        },
        {
          "ref": "sgw-hikari-mizube",
          "locator": "ライトアップ実施箇所一覧（13橋の橋梁名・河川・住所）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-yashio-bashi",
      "name": "八潮橋",
      "kana": "やしおばし",
      "nameKind": "water",
      "summary": "八潮団地と東品川を結ぶ、運河の橋です。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "八潮団地と東品川を結ぶ、パープルブルーの橋です。しながわ百景（No.091）のひとつで、全長は414メートル。逆S字のなめらかな曲線が、運河の上に描かれます。しながわ百科は、場所を八潮5丁目と勝島1丁目のあいだとしています。",
      "areas": [
        "oi",
        "yashio"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-yashio",
        "nm-keihin-unga"
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「八潮橋」（資源No.741）"
        }
      ],
      "verifiedAt": "2026-12-18"
    },
    {
      "id": "nm-hiratsuka-bashi",
      "name": "平塚橋",
      "kana": "ひらつかばし",
      "nameKind": "water",
      "summary": "品川用水に架かっていた橋で、いまは解説板だけが残ります。橋名の由来は資料に書かれていません。",
      "origin": null,
      "description": "品川用水の水路と旧中原街道が交わるあたりに架かっていた橋です。平成13年（2001年）10月に、品川郷土の会や地域の方々の手で、この遺構の解説板が建てられました。場所は平塚3丁目です。",
      "areas": [
        "ebara"
      ],
      "categories": [
        "placename"
      ],
      "certainty": "fact",
      "relatedNames": [
        "nm-shinagawa-yosui",
        "nm-town-hiratsuka"
      ],
      "variants": [
        {
          "claim": "しながわ百科は、品川用水の完成を「寛政九年（1669年）」と書いている。1669年は寛文9年にあたるので、年号か西暦のどちらかが誤りとみられる。この項では完成年を採らない。",
          "ref": "shinagawa-hyakka",
          "locator": "「品川用水 平塚橋の碑」（資源No.782）"
        }
      ],
      "sources": [
        {
          "ref": "shinagawa-hyakka",
          "locator": "「品川用水 平塚橋の碑」（資源No.782）"
        }
      ],
      "verifiedAt": "2026-12-18"
    }
  ]
};
