// 品川区議会DB データファイル（「品川の歴史」の年表）
//
// 時代区分・地区・カテゴリー・確実性・出典の語彙は data/rekishi.js が正。
// ここでは語彙のIDと出典IDを参照するだけにする。
//
// 掲載の約束:
//  - 出典を確認できた事実だけを載せる。確認できなかったものは公開しない。
//  - 本文は出典から書き写さず、事実を取り出して言い換える。
//  - 年が確定できないときは year を null にし、yearText に分かる範囲で書く。
//    無理に年を決めない。
//  - 事実・伝承・俗説・推定は certainty で区別する。
window.SHINAGAWA_DB = window.SHINAGAWA_DB || { site: null, years: {} };
window.SHINAGAWA_DB.rekishiEvents = {
  "schemaVersion": 1,
  "updatedAt": "2026-12-17",
  "note": "品川区域の出来事を年代順に並べています。出典を確認できたものだけを掲載しています。",
  "items": [
    {
      "id": "ev-1213-ryokai-birth",
      "name": "光福寺に「大井」の名の由来とされる井戸の伝承が伝わる",
      "summary": "光福寺の寺伝は、建保元年に生まれた了海の産湯にこの井戸を使ったとし、地名「大井」はこの井泉に由来すると記す。",
      "description": "光福寺の墓地にある横穴式の井戸のかたわらには、この井戸を了海上人の産湯とし、地名はこの井泉から起こったと記した石碑が立つ。寺伝では、東国に流された頭中将光福が荏原郡の支配者である紀実経の娘を妻とし、子授けを祈願したのち、建保元年に男児を授かったという。この男児が、のちに麻布善福寺を中興した了海であるとされる。寺に伝わる由来であり、史料による裏付けがあるものではない。",
      "year": 1213,
      "yearEnd": null,
      "yearText": "建保元年（1213年）",
      "era": "chusei",
      "areas": ["oi"],
      "categories": ["placename", "temple"],
      "certainty": "tradition",
      "relatedEvents": [],
      "relatedPeople": [],
      "relatedPlaces": ["pl-3963af8d45"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大井地区の指定文化財 史跡第12号「大井の井」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1635-honjin",
      "name": "参勤交代の制度が整い、品川宿の大名宿泊所が「本陣」と呼ばれるようになる",
      "summary": "寛永12年に参勤交代の制度が整えられたころから、宿場で大名が泊まる設備の整った家を本陣と呼ぶようになった。",
      "description": "大名の旅は、はじめ宿場のなかで設備の整った住居を宿としていたが、やがて定宿となり、参勤交代の制度が整えられたころから本陣と呼ばれるようになった。品川宿の本陣は、当初は北品川宿と南品川宿に一軒ずつあったが、南品川宿のものは早くに無くなり、江戸時代中期には北品川宿だけになった。",
      "year": 1635,
      "yearEnd": null,
      "yearText": "寛永12年（1635年）",
      "era": "kinsei",
      "areas": ["shinagawa"],
      "categories": ["road", "life"],
      "certainty": "fact",
      "relatedEvents": ["ev-1868-anzaisho", "ev-1872-shukueki-abolished"],
      "relatedPeople": [],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第7号「東海道品川宿本陣跡」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1648-shinagawa-jinja-torii",
      "name": "品川神社に石造鳥居と水盤が寄進される",
      "summary": "慶安元年、東海寺を建立した三代将軍徳川家光の側近・堀田正盛が、品川神社へ石造鳥居と水盤を寄進した。",
      "description": "同じ年には石造燈籠も造立されている。燈籠は現在、境内左手の浅間神社の参道に立っているが、もとは本社の参道にあったもので、後藤八郎兵衛光利と亀岡久兵衛政重の寄進による。鳥居と水盤は、昭和53年に品川区の指定文化財（建造物第1号）となった。",
      "year": 1648,
      "yearEnd": null,
      "yearText": "慶安元年（1648年）",
      "era": "kinsei",
      "areas": ["shinagawa"],
      "categories": ["temple", "building"],
      "certainty": "fact",
      "relatedEvents": ["ev-1978-first-designation"],
      "relatedPeople": [],
      "relatedPlaces": ["pl-4c9cb3c9e5", "pl-548dab732d"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 建造物第1号・第2号" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1684-jokyo-calendar",
      "name": "渋川春海の建議により改暦が決まる",
      "summary": "貞享元年、渋川春海がそれまでの宣明暦の改暦を幕府に建議し、新しい貞享暦が採用されて翌年から実施された。",
      "description": "渋川春海は幕府の初代天文方を務めた人物で、墓は北品川の東海寺大山墓地にある。幕府碁師・安井算哲の子として京都に生まれ、14歳で父の跡を継いで碁所を勤めた。国史学と神道を学ぶとともに天文学にも通じ、改暦を実現させた。",
      "year": 1684,
      "yearEnd": null,
      "yearText": "貞享元年（1684年）",
      "era": "kinsei",
      "areas": ["shinagawa"],
      "categories": ["culture"],
      "certainty": "fact",
      "relatedEvents": [],
      "relatedPeople": ["pe-shibukawa-shunkai"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第6号「渋川春海墓（追贈記念塔を含む）」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-19c-ishizumi-gogan",
      "name": "東海道品川宿に石積の護岸が築かれる",
      "summary": "東海道と品川宿の家並みを波から守るため、伊豆石などを積んだ護岸が築かれた。築造は19世紀前半までとみられる。",
      "description": "南品川に残る護岸は、法面が東を向いて南北に連なり、地上部分の全長は約15.3メートル、高さは約1.7〜1.9メートル。伊豆石・房州石・大谷石からなり、築造後も破損と修繕を重ねながら使われてきたと考えられている。同様の護岸は高輪から大森にかけての東海道海岸線上にあったが、その多くは埋め立てや宅地開発で失われた。正確な築造年は特定されていない。",
      "year": null,
      "yearEnd": null,
      "yearText": "19世紀前半までに築造か",
      "era": "kinsei",
      "areas": ["shinagawa"],
      "categories": ["road", "building"],
      "certainty": "estimate",
      "relatedEvents": ["ev-2023-gogan-designation"],
      "relatedPeople": [],
      "relatedPlaces": ["pl-69870da77d"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第25号「東海道品川宿石積護岸」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1858-yodo-confinement",
      "name": "山内豊信（容堂）が大井村の下屋敷に蟄居する",
      "summary": "安政の大獄に関連して隠居した土佐藩主・山内豊信は、品川鮫洲の別邸に移り、のちに大井村の下屋敷で謹慎の日々を送った。",
      "description": "山内豊信は公武合体を理念として行動したが、その姿勢は幕閣に忌避された。隠居して家督を子の豊範に譲ったのち、幕府から謹慎を命じられ、大井村の下屋敷で詩酒文墨を友として過ごした。文久2年に政治の場へ復帰している。蟄居の始まった正確な年は、出典に明記されていない。",
      "year": null,
      "yearEnd": 1862,
      "yearText": "安政の大獄のころ",
      "era": "kinsei",
      "areas": ["oi"],
      "categories": ["admin"],
      "certainty": "estimate",
      "relatedEvents": [],
      "relatedPeople": ["pe-yamauchi-toyoshige"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大井地区の指定文化財 史跡第11号「山内豊信（容堂）墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1868-anzaisho",
      "name": "明治天皇行幸の際、品川宿本陣が行在所となる",
      "summary": "明治元年、明治天皇の行幸にあたり、品川宿の本陣が宿舎（行在所）に充てられた。",
      "description": "この出来事にちなみ、のちに本陣跡に設けられた公園は聖蹟公園と名づけられた。本陣は品川三宿（歩行新宿・北品川宿・南品川宿）のほぼ中央に位置し、参勤交代の諸大名や公家・門跡などの宿泊・休息所となっていた。",
      "year": 1868,
      "yearEnd": null,
      "yearText": "明治元年（1868年）",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["admin", "road"],
      "certainty": "fact",
      "relatedEvents": ["ev-1635-honjin", "ev-1938-seiseki-park"],
      "relatedPeople": [],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第7号「東海道品川宿本陣跡」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1872-shukueki-abolished",
      "name": "宿駅制度が廃止され、品川宿本陣が役割を終える",
      "summary": "明治5年に宿駅制度が廃止され、品川宿の本陣はその後、警視庁病院などに使われた。",
      "description": "江戸時代を通じて東海道最初の宿場として機能してきた品川宿は、制度の廃止により宿場としての役割を終えた。本陣の建物には門・玄関・書院などがあり、大名行列の駕籠や長持を置く場所も設けられていた。",
      "year": 1872,
      "yearEnd": null,
      "yearText": "明治5年（1872年）",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["road", "admin"],
      "certainty": "fact",
      "relatedEvents": ["ev-1635-honjin", "ev-1938-seiseki-park"],
      "relatedPeople": [],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第7号「東海道品川宿本陣跡」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1873-kogyosha",
      "name": "東海寺境内に洋式ガラス工場「興業社」が創設される",
      "summary": "明治6年、太政大臣・三条実美が家臣の村井三四之助らの助言を受け、東海寺境内に洋式ガラス工場の興業社を設けた。",
      "description": "これが官営品川硝子製造所の前身にあたる。品川区における明治初期の工業発祥の地であり、京浜工業地帯成立の第一歩の地とされている。解説シートは、これを日本初の板ガラス製造の模範工場とし、建策したのは家令の丹羽正庸と村井三四之助、場所は東海寺境内の目黒川河畔（いまの北品川4丁目）で、イギリス人技師のトーマス・ウォルトンを雇って機械と技術を英国から入れたと書く。ただし、円筒を吹いて切り開く方法は容易でなく、失敗に終わった。",
      "year": 1873,
      "yearEnd": null,
      "yearText": "明治6年（1873年）",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["industry"],
      "certainty": "fact",
      "relatedEvents": [
        "ev-1876-glass-nationalized",
        "ev-1885-glass-sold",
        "ev-1892-glass-dissolved"
      ],
      "relatedPeople": ["pe-sanjo-sanetomi"],
      "relatedPlaces": ["pl-5f8482f680", "pl-f0dec3262a"],
      "sources": [
        {
          "ref": "sgw-bunkazai",
          "locator": "品川地区の指定文化財 史跡第8号「官営品川硝子製造所跡」"
        },
        {
          "ref": "sgw-rekishikan-kaisetsu-16",
          "locator": "1頁「誕生！日本初の洋式ガラス工場」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "ev-1876-glass-nationalized",
      "name": "興業社が工部省に買収され、官営品川硝子製造所となる",
      "summary": "明治9年、興業社は工部省に買収されて官営の硝子製造所となり、英国人技術者を迎えて幻燈用の紅色ガラスや食器を製造した。",
      "description": "政府の殖産興業政策に立脚した官営工場のひとつで、品川における近代工業の出発点にあたる。",
      "year": 1876,
      "yearEnd": null,
      "yearText": "明治9年（1876年）",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["industry"],
      "certainty": "fact",
      "relatedEvents": ["ev-1873-kogyosha", "ev-1885-glass-sold"],
      "relatedPeople": [],
      "relatedPlaces": ["pl-5f8482f680"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第8号「官営品川硝子製造所跡」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1885-glass-sold",
      "name": "官営品川硝子製造所が払い下げられ、民間工場となる",
      "summary": "明治18年、官営品川硝子製造所は西村勝三らに払い下げられ、民間工場として再出発した。",
      "description": "官営工場の払い下げは、この時期に各地で進められた政策の一環である。解説シートによれば、政府は大量の在庫と板ガラス製造の失敗で経営不振となり、前年の明治17年に工場を西村勝三に貸し下げ、翌年、西村が磯部栄一とともに工部省から払下げを受けて民営になった。",
      "year": 1885,
      "yearEnd": null,
      "yearText": "明治18年（1885年）",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["industry"],
      "certainty": "fact",
      "relatedEvents": [
        "ev-1876-glass-nationalized",
        "ev-1892-glass-dissolved",
        "ev-1888-shinagawa-glass-kaisha"
      ],
      "relatedPeople": ["pe-nishimura-katsuzo"],
      "relatedPlaces": ["pl-5f8482f680"],
      "sources": [
        {
          "ref": "sgw-bunkazai",
          "locator": "品川地区の指定文化財 史跡第8号「官営品川硝子製造所跡」"
        },
        {
          "ref": "sgw-rekishikan-kaisetsu-16",
          "locator": "2頁「西村勝三と品川ガラス」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "ev-1890-shungaku-death",
      "name": "松平慶永（春嶽）が没し、海晏寺の後丘に葬られる",
      "summary": "明治23年6月3日、福井藩15代藩主を務めた松平慶永が63歳で没した。墓は南品川の海晏寺後丘にある。",
      "description": "松平慶永は文政11年に田安斉匡の子として生まれ、天保9年に福井藩主となった。将軍継嗣問題では一橋慶喜を擁して大老井伊直弼と対立し、一時隠居に追い込まれたが、桜田門外の変の後に政治へ復帰して幕政改革に着手し、参勤交代の緩和などに尽力した。明治政府成立後は民部卿・大蔵卿などを歴任し、明治3年に公職を退いた。",
      "year": 1890,
      "yearEnd": null,
      "yearText": "明治23年（1890年）6月3日",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["admin"],
      "certainty": "fact",
      "relatedEvents": [],
      "relatedPeople": ["pe-matsudaira-yoshinaga"],
      "relatedPlaces": ["pl-16a69cbab7", "pl-0eb88578f1"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第9号「松平慶永（春嶽）墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1892-glass-dissolved",
      "name": "品川硝子製造所が解散する",
      "summary": "明治25年、経営不振により品川硝子製造所は解散した。",
      "description": "工場のレンガ造りの建物は長く残っていたが、昭和43年に一棟が愛知県犬山市の博物館明治村へ移築された。品川の現地には記念碑が建てられている。解説シートは、解散を明治25年11月とし、折からの経済恐慌と板ガラス製造の失敗がたたったとする。",
      "year": 1892,
      "yearEnd": null,
      "yearText": "明治25年（1892年）",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["industry"],
      "certainty": "fact",
      "relatedEvents": [
        "ev-1885-glass-sold",
        "ev-1968-meijimura",
        "ev-1888-shinagawa-glass-kaisha"
      ],
      "relatedPeople": [],
      "relatedPlaces": ["pl-5f8482f680"],
      "sources": [
        {
          "ref": "sgw-bunkazai",
          "locator": "品川地区の指定文化財 史跡第8号「官営品川硝子製造所跡」"
        },
        {
          "ref": "sgw-rekishikan-kaisetsu-16",
          "locator": "2頁「西村勝三と品川ガラス」"
        }
      ],
      "verifiedAt": "2026-12-17"
    },
    {
      "id": "ev-1909-ito-death",
      "name": "伊藤博文が没し、西大井に葬られる",
      "summary": "明治42年10月26日に伊藤博文が没した。墓は石だたみに囲まれた円墳で、西大井にある。",
      "description": "墓石の正面には「従一位大勲位公爵伊藤博文墓」、背面には没した日付が刻まれている。墓所は伊藤家が管理していたが、戦後は防長倶楽部の所有となった。右隣にはやや小型の梅子夫人の円墓がある。",
      "year": 1909,
      "yearEnd": null,
      "yearText": "明治42年（1909年）10月26日",
      "era": "meiji",
      "areas": ["oi"],
      "categories": ["admin"],
      "certainty": "fact",
      "relatedEvents": [
        "ev-1984-nishioi-ryokuchi-koen"
      ],
      "relatedPeople": ["pe-ito-hirobumi"],
      "relatedPlaces": ["pl-45b14d4676"],
      "sources": [
        {
          "ref": "sgw-bunkazai",
          "locator": "大井地区の指定文化財 史跡第19号「伊藤博文墓」"
        }
      ],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1919-itagaki-death",
      "name": "板垣退助が没し、品川神社裏の墓域に葬られる",
      "summary": "大正8年、自由民権運動を推進した板垣退助が83歳で没した。墓は品川神社に接する板垣家墓域にある。",
      "description": "この墓域は、もとは東海寺の塔頭である高源院の墓地の一部だった。高源院が世田谷区烏山へ移転したあとも板垣家の墓域はその場に残され、現在は退助の墓と同じ形式でやや小型の絹子夫人の墓が並んでいる。",
      "year": 1919,
      "yearEnd": null,
      "yearText": "大正8年（1919年）",
      "era": "taisho",
      "areas": ["shinagawa"],
      "categories": ["admin"],
      "certainty": "fact",
      "relatedEvents": [],
      "relatedPeople": ["pe-itagaki-taisuke"],
      "relatedPlaces": ["pl-8d095e31ad", "pl-548dab732d"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第4号「板垣退助墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1938-seiseki-park",
      "name": "品川宿本陣跡が公園となり、聖蹟公園と名づけられる",
      "summary": "昭和13年、本陣跡が公園となった。明治元年に明治天皇の行在所となったことにちなみ、聖蹟公園と命名された。",
      "description": "現在は区立聖蹟公園として、史跡とともに保存されている。区の公園の台帳は、開設の日を11月5日とする。",
      "year": 1938,
      "yearEnd": null,
      "yearText": "昭和13年（1938年）11月5日",
      "era": "showa-pre",
      "areas": ["shinagawa"],
      "categories": [
        "admin",
        "culture"
      ],
      "certainty": "fact",
      "relatedEvents": [
        "ev-1868-anzaisho",
        "ev-1872-shukueki-abolished"
      ],
      "relatedPeople": ["pe-ohashi-seitaro"],
      "sources": [
        {
          "ref": "sgw-bunkazai",
          "locator": "品川地区の指定文化財 史跡第7号「東海道品川宿本陣跡」"
        },
        {
          "ref": "sgw-koen-daicho-r06",
          "locator": "6頁 4番「聖蹟公園」"
        }
      ],
      "verifiedAt": "2026-12-16"
    },
    {
      "id": "ev-1947-ward-founded",
      "name": "旧品川区と旧荏原区が統合し、現在の品川区が誕生する",
      "summary": "昭和22年3月15日、旧品川区と旧荏原区の統合によって現在の品川区が誕生した。",
      "description": "区はこの日を区制の起点としており、令和9年3月15日に区制80周年を迎える。現在の品川区は、品川地区・大崎地区・大井地区・荏原地区・八潮地区の5地区に大きく分けられている。",
      "year": 1947,
      "yearEnd": null,
      "yearText": "昭和22年（1947年）3月15日",
      "era": "showa-post",
      "areas": ["ward"],
      "categories": ["admin"],
      "certainty": "fact",
      "relatedEvents": [],
      "relatedPeople": [],
      "sources": [
        { "ref": "sgw-80th", "locator": "品川区制80周年記念" },
        { "ref": "sgw-kugaiyo", "locator": "区の紹介（5地区の区分）" }
      ],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1963-shibukawa-grave-moved",
      "name": "東海寺大山墓地の渋川春海墓が整備される",
      "summary": "昭和38年の移動にあたり、当時の日本国有鉄道と寺が協力して墓域を整備した。",
      "description": "渋川春海の墓は規模が小さく、総高は約117.0センチメートル、後世に補われた三段の台座を除くと約56.0センチメートルである。整備により、現在は整然と配置されている。",
      "year": 1963,
      "yearEnd": null,
      "yearText": "昭和38年（1963年）",
      "era": "showa-post",
      "areas": ["shinagawa"],
      "categories": ["culture"],
      "certainty": "fact",
      "relatedEvents": ["ev-1684-jokyo-calendar"],
      "relatedPeople": ["pe-shibukawa-shunkai"],
      "relatedPlaces": ["pl-a4e970452b"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第6号「渋川春海墓（追贈記念塔を含む）」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1968-meijimura",
      "name": "品川硝子製造所の建物が博物館明治村へ移築される",
      "summary": "昭和43年、長く残っていたレンガ造り工場の一棟が、愛知県犬山市の博物館明治村へ移築され一般公開された。",
      "description": "品川の現地には記念碑が建てられ、区指定史跡「官営品川硝子製造所跡」として保存されている。",
      "year": 1968,
      "yearEnd": null,
      "yearText": "昭和43年（1968年）",
      "era": "showa-post",
      "areas": ["shinagawa"],
      "categories": ["industry", "culture"],
      "certainty": "fact",
      "relatedEvents": ["ev-1892-glass-dissolved"],
      "relatedPeople": [],
      "relatedPlaces": ["pl-5f8482f680"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第8号「官営品川硝子製造所跡」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1978-first-designation",
      "name": "品川区の文化財指定が始まる",
      "summary": "昭和53年2月14日に天然記念物16件が指定され、区の文化財指定が始まった。同じ年の11月22日には、建造物・史跡など23件が指定されている。",
      "description": "2月14日の16件はすべて天然記念物で、光福寺のイチョウ、品川寺のイチョウ、大龍寺のシイ、戸越八幡神社のケンポナシなど、区内の寺社に育つ木が中心である。11月22日の23件には、品川神社石造鳥居並水盤（建造物第1号）のほか、板垣退助墓、渋川春海墓、東海道品川宿本陣跡、官営品川硝子製造所跡、松平慶永（春嶽）墓、山内豊信（容堂）墓、大井の井といった史跡14件が含まれる。",
      "year": 1978,
      "yearEnd": null,
      "yearText": "昭和53年（1978年）2月14日・11月22日",
      "era": "showa-post",
      "areas": ["ward"],
      "categories": ["culture", "admin"],
      "certainty": "fact",
      "relatedEvents": ["ev-1648-shinagawa-jinja-torii"],
      "relatedPeople": [],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "各地区の指定文化財一覧（指定年月日 昭和53年2月14日・同年11月22日）" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-2023-gogan-designation",
      "name": "東海道品川宿石積護岸が区指定史跡となる",
      "summary": "令和5年3月29日、南品川に残る石積護岸が品川区の指定史跡（史跡第25号）に指定された。",
      "description": "現存する護岸のなかで最も保存状態がよく、近世に積まれた伊豆石が地上に露出して確認できる唯一の地点であることが評価された。伊豆石の裏込めに土丹岩が使われるなど当時の土木技術がうかがえ、後から積まれた房州石がフランス積の様相を見せるなど、近現代における石材利用の変遷も読み取れる。",
      "year": 2023,
      "yearEnd": null,
      "yearText": "令和5年（2023年）3月29日",
      "era": "heisei-reiwa",
      "areas": ["shinagawa"],
      "categories": ["culture", "building"],
      "certainty": "fact",
      "relatedEvents": ["ev-19c-ishizumi-gogan"],
      "relatedPeople": [],
      "relatedPlaces": ["pl-69870da77d"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第25号「東海道品川宿石積護岸」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1872-yodo-death",
      "name": "山内豊信（容堂）が没し、遺言により大井村下総山に葬られる",
      "summary": "明治5年6月21日に山内豊信が没した。遺言により、大井村下総山に葬られた。",
      "description": "葬られた場所は、現在の立会小学校の校庭のほぼ中央付近にあたる。墳墓は円型の土盛りで、前の左側に自然石の墓碑が立ち、銘文などが刻まれている。",
      "year": 1872,
      "yearEnd": null,
      "yearText": "明治5年（1872年）6月21日",
      "era": "meiji",
      "areas": ["oi"],
      "categories": ["admin"],
      "certainty": "fact",
      "relatedEvents": ["ev-1858-yodo-confinement", "ev-1954-yodo-grave-moved"],
      "relatedPeople": ["pe-yamauchi-toyoshige"],
      "relatedPlaces": ["pl-85ffa8153f"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大井地区の指定文化財 史跡第11号「山内豊信（容堂）墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1954-yodo-grave-moved",
      "name": "山内豊信（容堂）の墓が立会小学校脇へ移される",
      "summary": "昭和29年、小学校用地の買収にともない、墓は立会小学校の校庭中央付近から現在地へ移された。",
      "description": "もとの埋葬地と現在の墓所は別の場所にあたる。現在の墓は東大井の大井公園脇にあり、区の指定史跡となっている。",
      "year": 1954,
      "yearEnd": null,
      "yearText": "昭和29年（1954年）",
      "era": "showa-post",
      "areas": ["oi"],
      "categories": ["culture"],
      "certainty": "fact",
      "relatedEvents": ["ev-1872-yodo-death"],
      "relatedPeople": ["pe-yamauchi-toyoshige"],
      "relatedPlaces": ["pl-85ffa8153f"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "大井地区の指定文化財 史跡第11号「山内豊信（容堂）墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1854-daiba",
      "name": "品川台場の築造に由利公正が従事する",
      "summary": "安政元年、黒船来航により急務とされた品川台場の築造に、福井藩士の三岡八郎（のちの由利公正）が従事した。",
      "description": "三岡八郎は前年の嘉永6年に家督を継いでおり、藩内の兵制改革にも橋本佐内とともに取り組んだ。維新後に祖先の旧姓へ復し、由利公正と名乗った。",
      "year": 1854,
      "yearEnd": null,
      "yearText": "安政元年（1854年）",
      "era": "kinsei",
      "areas": ["shinagawa"],
      "categories": ["war", "admin"],
      "certainty": "fact",
      "relatedEvents": [],
      "relatedPeople": ["pe-yuri-kimimasa"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第10号「由利公正墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-1909-yuri-death",
      "name": "由利公正が没し、海晏寺の後丘に葬られる",
      "summary": "明治42年4月28日、81歳で由利公正が没した。墓は南品川の海晏寺後丘にあり、区の指定史跡となっている。",
      "description": "墓碑は石造の隅丸角型で、高さ約95.0センチメートル、幅約96.0センチメートル、奥行き約48.0センチメートル。台石は幅約213.0センチメートルと大きく、どっしりとした造りである。",
      "year": 1909,
      "yearEnd": null,
      "yearText": "明治42年（1909年）4月28日",
      "era": "meiji",
      "areas": ["shinagawa"],
      "categories": ["admin"],
      "certainty": "fact",
      "relatedEvents": ["ev-1854-daiba", "ev-1890-shungaku-death"],
      "relatedPeople": ["pe-yuri-kimimasa"],
      "variants": [
        {
          "claim": "墓碑銘の翻刻は「明治十二年四月廿八日没」と記しており、解説本文の明治42年と合わない。生年の翻刻も「文政十五年」とあるが、文政は13年までで15年は存在しない。",
          "ref": "sgw-bunkazai",
          "locator": "品川地区の指定文化財 史跡第10号「由利公正墓」の銘文"
        }
      ],
      "relatedPlaces": ["pl-729d15df9e", "pl-0eb88578f1"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第10号「由利公正墓」" }],
      "verifiedAt": "2026-11-19"
    },
    {
      "id": "ev-2007-momochuken-designation",
      "name": "桃中軒雲右衛門の墓が区指定史跡となる",
      "summary": "平成19年12月25日、天妙国寺にある浪曲師・桃中軒雲右衛門の墓が品川区の指定史跡（史跡第24号）となった。",
      "description": "墓は南品川の天妙国寺にあり、見学できる。",
      "year": 2007,
      "yearEnd": null,
      "yearText": "平成19年（2007年）12月25日",
      "era": "heisei-reiwa",
      "areas": ["shinagawa"],
      "categories": ["culture"],
      "certainty": "fact",
      "relatedEvents": [],
      "relatedPeople": ["pe-momochuken-kumoemon"],
      "relatedPlaces": ["pl-1e1564b7a2", "pl-11e5d5f153"],
      "sources": [{ "ref": "sgw-bunkazai", "locator": "品川地区の指定文化財 史跡第24号「桃中軒雲右衛門の墓」" }],
      "verifiedAt": "2026-11-19"
    },

      {
        "id": "ev-1308-itabi",
        "name": "御殿山の一帯で板碑が造立されはじめる",
        "summary": "法禅寺に納められた板碑のうち最も古いものは徳治3年銘で、14世紀初頭から15世紀後半にかけて造立が続いた。",
        "description": "板碑は仏像や仏の種子を刻んだ卒塔婆で、13世紀から15世紀にかけて関東地方を中心に作られました。法禅寺に伝わる板碑116点は紀年銘が確認できる範囲で14世紀初頭から15世紀後半のもので、主尊は1基を除きすべて阿弥陀です。あわせて宝篋印塔の部材52点（14世紀末〜15世紀前半）と五輪塔の部材104点（15世紀初頭〜16世紀初頭）が残り、中世の御殿山が霊場としての性格を持っていたことを示しています。",
        "year": 1308,
        "yearEnd": 1500,
        "yearText": "徳治3年（1308年）ごろ〜15世紀後半",
        "era": "chusei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1854-gotenyama"
        ],
        "relatedPlaces": [
          "pl-2de8c135d9"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 考古資料「法禅寺板碑・宝篋印塔・五輪塔 附 遺墳碑・萬霊塔・枯骨之墳」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1463-dairyuji",
        "name": "大龍寺が時宗東光寺として開創される",
        "summary": "寛正4年、のちの大龍寺にあたる時宗東光寺が南品川に開かれた。",
        "description": "元禄16年には隠元禅師の弟子である中国人僧の慧林性機を開山として黄檗宗に改宗し、大龍寺となりました。",
        "year": 1463,
        "yearEnd": null,
        "yearText": "寛正4年（1463年）",
        "era": "chusei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1703-dairyuji-obaku"
        ],
        "relatedPlaces": [
          "pl-9751f82c34"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 絵画第6号「紙本墨画淡彩蘆葉達磨図」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1469-kijijinja",
        "name": "雉子神社と誕生八幡神社が創建されたと伝えられる",
        "summary": "どちらも文明年間の創建と伝えられる。誕生八幡神社は太田道灌が勧請したという。",
        "description": "雉子神社は江戸時代の初めまで「大鳥大明神」と呼ばれていました。誕生八幡神社は江戸時代には誕生八幡と称しています。いずれも伝承で、史料による裏付けがあるものではありません。",
        "year": null,
        "yearEnd": 1487,
        "yearText": "文明年間（1469〜1487年）",
        "era": "chusei",
        "areas": [
          "osaki"
        ],
        "categories": [
          "temple"
        ],
        "certainty": "tradition",
        "relatedEvents": [],
        "relatedPlaces": [
          "pl-9aaa87e538",
          "pl-4e8fbde73a"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大崎地区の指定文化財 古文書「雉子神社文書」、天然記念物「誕生八幡神社のイチョウ(1)」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1601-tenma",
        "name": "徳川家康が東海道に伝馬の制度を定め、品川宿が伝馬宿となる",
        "summary": "慶長6年正月の制度化により、品川宿は東海道の伝馬宿となった。当時は北品川宿と南品川宿の二宿だった。",
        "description": "伝馬の提供は両宿で負担していました。のちに歩行新宿が加宿として加わり、品川三宿になります。",
        "year": 1601,
        "yearEnd": null,
        "yearText": "慶長6年（1601年）正月",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "road",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1635-honjin",
          "ev-1722-kachishinshuku"
        ],
        "relatedPlaces": [
          "pl-6b12d55eea"
        ],
        "relatedPeople": ["pe-tokugawa-ieyasu"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 古文書第6号「品川歩行新宿加宿裁許状」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1614-gojunoto-fall",
        "name": "天妙国寺の五重塔が大風で倒壊する",
        "summary": "室町時代中ごろに建てられた五重塔が、慶長19年の大風で倒壊した。",
        "description": "その後、江戸時代初期に再建されましたが、元禄15年に焼失しました。現在残るのは礎石だけで、「妙国寺絵図」などに塔の姿が描かれています。",
        "year": 1614,
        "yearEnd": null,
        "yearText": "慶長19年（1614年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "temple",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1702-gojunoto-fire",
          "ev-1634-myokokuji-garan-saiken"
        ],
        "relatedPlaces": [
          "pl-11e5d5f153"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財「天妙国寺五重塔礎石」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1635-koshinto",
        "name": "徳蔵寺に区内で最も古い庚申塔が造立される",
        "summary": "寛永12年の銘を持つ板碑型の庚申塔で、品川区に残る庚申塔のうち最古の紀年銘。",
        "description": "高さ160.0センチメートルで、12名の施主名が刻まれ、そのなかに大峯行者教善院の名が見えます。",
        "year": 1635,
        "yearEnd": null,
        "yearText": "寛永12年（1635年）",
        "era": "kinsei",
        "areas": [
          "osaki"
        ],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPlaces": ["pl-77e6b7ccf6"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大崎地区の指定文化財「徳蔵寺石造庚申供養塔群」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1638-tokaiji",
        "name": "三代将軍徳川家光が沢庵のために東海寺を建立する",
        "summary": "寛永15年、家光は帰依する沢庵宗彭のために東海寺を建てた。隣接する品川神社は境内の一部が東海寺の用地となった。",
        "description": "このとき幕府は替地を下付し、品川神社を東海寺の鬼門除けの鎮守として社殿から神主の居宅までを新築整備しました。",
        "year": 1638,
        "yearEnd": null,
        "yearText": "寛永15年（1638年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1648-shinagawa-jinja-torii",
          "ev-1660-tokaiji-ezu"
        ],
        "relatedPeople": ["pe-takuan-soho", "pe-tokugawa-iemitsu"],
        "relatedPlaces": [
          "pl-f0dec3262a",
          "pl-548dab732d"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 建造物第1号「品川神社石造鳥居並水盤」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1655-ryoshimachi",
        "name": "南品川猟師町が開かれる",
        "summary": "明暦元年、伝馬の役を辞退した漁師たちが、目黒川河口の寄州「兜島」へ移されて新しい町が開かれた。",
        "description": "区史は『新編武蔵風土記稿』によって、この年の朝鮮使節の参府で宿並みに伝馬役が漁民に課されたとき、漁民が浦役の上に伝馬役では過重だとして免除を願ったため、宿内の居住を許されず、目黒川河口の砂洲に移されたと説明します。移されたのは南品川三丁目（現在の南品川二丁目）に住んでいた漁師たちで、兜島と呼ばれていた人家のない寄州が町の始まりです。区史によると、元禄期には約40戸があり、漁師が共同で使う網干場もありました。品川浦は幕府へ魚介類を献上する御菜肴八ヶ浦のひとつでした。関連地点の品川歴史館は、この町を伝える大島家文書の所蔵先です。町は南品川宿一丁目から川に沿って突き出す細長い土地にあり、洲崎とも呼ばれました。",
        "year": 1655,
        "yearEnd": null,
        "yearText": "明暦元年（1655年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "life",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1695-ryoshimachi-kenchi",
          "ev-1722-osakana-resumed",
          "ev-1884-ryoshimachi-fire",
          "ev-1948-edo-gyogyo-konpon-hi"
        ],
        "relatedPlaces": [
          "pl-6b12d55eea"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大崎地区の指定文化財 古文書「大島家文書」"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川浦の成立」830〜831頁、「猟師町の構造」833〜835頁"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「南品川猟師町」398頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1685-suijin",
        "name": "大井村の村民が水神を祀る",
        "summary": "貞享2年、台地下から湧く地下水の恵みに感謝し、村民が九頭龍権現を祀った。",
        "description": "願主は大井村の桜井伊兵衛と大野忠左衛門と伝えられます。境内には熔岩を高さ約2メートルに積み上げた人工の石窟が造られ、木造の小祠に水葉乃女命が祀られました。文化5年の石祠には、この湧水が「柳の清水」と呼ばれ、日照りのときに村が雨乞いをしたと刻まれています。",
        "year": 1685,
        "yearEnd": null,
        "yearText": "貞享2年（1685年）",
        "era": "kinsei",
        "areas": [
          "oi"
        ],
        "categories": [
          "water",
          "temple",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPlaces": [
          "pl-7c41971c1d"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大井地区の指定文化財 史跡「大井の水神」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1691-tamerou",
        "name": "品川の溜牢で死亡した人々が海蔵寺に埋葬される",
        "summary": "元禄4年から明和2年までの間に、品川の溜牢で死亡した人の遺体が海蔵寺へ運ばれ、その数は700人を超えると伝えられる。",
        "description": "宝永5年には土地の有力者がこれを改葬し、遺骨を集めて墳墓を築いて観音像を安置しました。この塚は「頭痛塚」と呼ばれています。",
        "year": 1691,
        "yearEnd": 1765,
        "yearText": "元禄4年（1691年）〜明和2年（1765年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1865-tsunami-kuyoto"
        ],
        "relatedPlaces": ["pl-f1068fbcbb", "pl-d482d53825"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 史跡「海蔵寺無縁塔群」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1695-ishibashi",
        "name": "大井村の念仏講が品川用水路に石橋を架ける",
        "summary": "元禄8年、大井村の寂証を中心とする58人の念仏講中が石橋を架け、橋の安泰と通行者の安全を願って道標を建てた。",
        "description": "この道標は区内に十数基ある道標のうち最古のもので、元禄期に大井村へ念仏講があり、講が架橋を行っていたことを示します。",
        "year": 1695,
        "yearEnd": null,
        "yearText": "元禄8年（1695年）",
        "era": "kinsei",
        "areas": [
          "oi"
        ],
        "categories": [
          "water",
          "road",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPlaces": [
          "pl-27e6dd0bca"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大井地区の指定文化財 史跡「元禄八年銘道標」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1702-gojunoto-fire",
        "name": "天妙国寺の五重塔が焼失する",
        "summary": "倒壊後に再建された五重塔が、元禄15年に焼失した。",
        "description": "以後は再建されず、礎石だけが残りました。",
        "year": 1702,
        "yearEnd": null,
        "yearText": "元禄15年（1702年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "temple",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1614-gojunoto-fall",
          "ev-1634-myokokuji-garan-saiken"
        ],
        "relatedPlaces": [
          "pl-11e5d5f153"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財「天妙国寺五重塔礎石」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1703-dairyuji-obaku",
        "name": "大龍寺が黄檗宗に改宗する",
        "summary": "元禄16年、隠元禅師の弟子である中国人僧の慧林性機を開山として、時宗から黄檗宗に改められた。",
        "description": "このとき京都宇治万福寺の本尊の体内仏が施入されたと伝えられ、典型的な黄檗仏である木造釈迦如来及両脇侍像が伝わっています。",
        "year": 1703,
        "yearEnd": null,
        "yearText": "元禄16年（1703年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1463-dairyuji"
        ],
        "relatedPlaces": [
          "pl-9751f82c34"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 絵画第6号「紙本墨画淡彩蘆葉達磨図」、彫刻「木造釈迦如来及両脇侍像」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1708-zutsuka",
        "name": "海蔵寺で改葬が行われ、頭痛塚が築かれる",
        "summary": "宝永5年、土地の有力者が溜牢で亡くなった人々を改葬し、遺骨を集めた墳墓の上に観音像を安置した。",
        "description": "この塚は「頭痛塚」と呼ばれ、のちに天保の大飢饉の犠牲者215人を祀る「二一五人塚」も合葬されました。",
        "year": 1708,
        "yearEnd": null,
        "yearText": "宝永5年（1708年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "war",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1691-tamerou"
        ],
        "relatedPlaces": ["pl-f1068fbcbb", "pl-d482d53825"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 史跡「海蔵寺無縁塔群」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1711-urakousatsu",
        "name": "幕府が全国の浦々に「正徳の浦高札」を建てる",
        "summary": "正徳元年、海難事故が続出したため、幕府は対策として全国の浦々に触書の高札を建てた。",
        "description": "品川浦に高札場がいつ設けられたかは分かっていませんが、目黒川河口の新品川橋南岸付近と推定されています。寄木神社には正徳2年の銘を持つ添高札が伝わり、御城米船が破船した際の処置の心得を定めた二か条からなります。明治政府の発足とともに大方の浦高札が撤去されたため、現存するものは非常に少ないものです。",
        "year": 1711,
        "yearEnd": null,
        "yearText": "正徳元年（1711年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "admin",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPlaces": [
          "pl-bdeb7c9ebc"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 歴史資料第1号「添浦高札」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1722-kachishinshuku",
        "name": "歩行新宿の加宿が認められ、品川三宿となる",
        "summary": "享保7年12月に下付された裁許状により、北品川宿の北側に生まれた新しい町並が加宿として認められ、歩行新宿と名づけられた。",
        "description": "伝馬の人足を負担していた北品川の法禅寺・善福寺の両門前町屋と新町が、宿内と変わらないとして道中奉行に訴え出たものです。江戸に近い地の利のある新町らに客を取られるとして南北両品川宿は反対しましたが、加宿が認められました。裁許状は歩行新宿の名主・飯田家に伝わり、のちに品川区へ寄贈されています。解説シートは、この加宿の追加で品川宿の宿並が、道幅3〜4間（約5〜7m）、南北19町40間（約2,143m）になり、高輪の町境から大井村境まで続いたと書く。",
        "year": 1722,
        "yearEnd": null,
        "yearText": "享保7年（1722年）12月",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "road",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1601-tenma"
        ],
        "relatedPlaces": [
          "pl-6b12d55eea"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 古文書第6号「品川歩行新宿加宿裁許状」"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-01",
            "locator": "1頁「品川宿の宿並模型」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1746-togoshi-komainu",
        "name": "戸越村の村民が戸越八幡神社に狛犬を奉納する",
        "summary": "延享3年、戸越村の村民が一対の石造狛犬を奉納した。社殿の手前、参道敷石の両側に建てられている。",
        "description": "同社の奉納絵馬も、奉納者の多くは戸越村の村民です。",
        "year": 1746,
        "yearEnd": null,
        "yearText": "延享3年（1746年）",
        "era": "kinsei",
        "areas": [
          "ebara"
        ],
        "categories": [
          "temple",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPlaces": [
          "pl-9f3cab87af"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "荏原地区の指定文化財 有形民俗第5号「戸越八幡神社石造狛犬」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1789-mosochiku",
        "name": "山路治郎兵衛が戸越村に孟宗竹を植える",
        "summary": "寛政元年、廻船問屋の山路治郎兵衛が芝の薩摩屋敷から孟宗竹数株を入手し、戸越村の別邸付近に植えた。これが品川の筍栽培の始まりとされる。",
        "description": "治郎兵衛は名字帯刀を許された商人で、江戸鉄砲州で廻船問屋を営みながら戸越村の別邸に移っていました。改良を加えて数年後には庭一面に繁殖させ、この栽培を付近の農家に勧めたため、戸越村から目黒にかけての村々へ竹林が広がりました。竹と筍は関東大震災のころまで、この地域の特産品でした。元文元年に薩摩藩島津家が琉球から孟宗竹を入手したことが、竹に興味を持つきっかけだったとされます。",
        "year": 1789,
        "yearEnd": null,
        "yearText": "寛政元年（1789年）",
        "era": "kinsei",
        "areas": [
          "ebara"
        ],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史（産業）は、孟宗竹を手に入れた廻船問屋の栽培のはじまりを「寛政年間（1789〜1800年）」と記し、寛政元年とは特定していない。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川の農業」807〜811頁"
          }
        ],
        "relatedEvents": [
          "ev-1806-takenoko-hi",
          "ev-1990-ikegami-line-ue-koen"
        ],
        "relatedPeople": ["pe-yamaji-jirobe"],
        "relatedPlaces": [
          "pl-bf6495f367"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "荏原地区の指定文化財 史跡「孟宗筍栽培記念碑」"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川の農業」807〜811頁"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1798-kujira",
        "name": "品川沖で大鯨が捕らえられる",
        "summary": "寛政10年、品川沖で見つかった大鯨を品川猟師町の猟師たちが捕らえた。十一代将軍徳川家斉の上覧のあと、鯨を弔う碑が建てられた。",
        "description": "この碑が利田神社にある鯨碑で、できごとを後世に伝えるために建立されました。",
        "year": 1798,
        "yearEnd": null,
        "yearText": "寛政10年（1798年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "life",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1655-ryoshimachi"
        ],
        "relatedPlaces": [
          "pl-086da1e672"
        ],
        "relatedPeople": ["pe-tokugawa-ienari"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 史跡「鯨碑」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1806-takenoko-hi",
        "name": "孟宗筍栽培記念碑が建てられる",
        "summary": "文化3年、山路治郎兵衛の一周忌に、子の三郎兵衛が歯骨を埋めてその上に碑を建てた。",
        "description": "高さ125.0センチメートル、幅65.0センチメートルの自然石型の碑で、正面に治郎兵衛の辞世「櫓も揖も弥陀にまかせて雪見哉 釋竹翁」が刻まれています。筍の碑として知られ、殖産興業の記念碑であるとともに、筍栽培の発祥地と最初の栽培者の功績を伝えるものです。",
        "year": 1806,
        "yearEnd": null,
        "yearText": "文化3年（1806年）",
        "era": "kinsei",
        "areas": [
          "ebara"
        ],
        "categories": [
          "life",
          "industry",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1789-mosochiku"
        ],
        "relatedPeople": [
          "pe-yamaji-jirobe"
        ],
        "relatedPlaces": [
          "pl-bf6495f367"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "荏原地区の指定文化財 史跡「孟宗筍栽培記念碑」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1854-gotenyama",
        "name": "品川台場の築造で御殿山を掘り、中世の板碑などが出土する",
        "summary": "安政元年、品川台場を築くための土取り作業中に、御殿山の土取場から人骨・五輪塔・宝篋印塔とともに多数の板碑が出土した。",
        "description": "掛役人の大竹昌言は出土した石造物を法禅寺に納め、人骨は寺内に埋葬しました。のちに昌言の子の昌蔵が、一連の経緯を記した「法禅寺遺墳碑」を建てています。板碑116点、宝篋印塔の部材52点、五輪塔の部材104点が区の指定を受けており、中世の御殿山が霊場としての性格を持っていたことを示す資料群です。解説シートは、人骨とともに100基以上の板碑と、宝篋印塔・五輪塔の部材150点以上が出土した記録が『東海寺文書』にあるとし、出土した場所を御殿山東の中腹付近（いまの北品川3・4丁目付近）と推定する。板碑は14世紀初頭から15世紀末までに造られ、中心は14世紀中ごろから15世紀前半とする。",
        "year": 1854,
        "yearEnd": null,
        "yearText": "安政元年（1854年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "site",
          "war"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、法禅寺に収蔵されているのは板碑119点、宝篋印塔の部材51点、五輪塔の部材104点とする。この項目は、区の指定を受けた板碑116点、宝篋印塔の部材52点、五輪塔の部材104点としている。数の違いの理由は、どちらの資料にも書かれていない。",
            "ref": "sgw-rekishikan-kaisetsu-11",
            "locator": "1頁〜2頁「御殿山石塔群」"
          }
        ],
        "relatedEvents": [
          "ev-1308-itabi",
          "ev-1854-daiba",
          "ev-1661-gotenyama-sakura"
        ],
        "relatedPlaces": [
          "pl-2de8c135d9"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 考古資料「法禅寺板碑・宝篋印塔・五輪塔 附 遺墳碑・萬霊塔・枯骨之墳」"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-11",
            "locator": "1頁〜2頁「御殿山石塔群」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1865-tsunami-kuyoto",
        "name": "品川惣町が津波溺死者供養塔を建てる",
        "summary": "慶応元年、品川惣町によって海蔵寺に津波溺死者供養塔が建立された。同じ年には元禄以降の獄死者を葬った無縁塔も建てられている。",
        "description": "明治6年には無縁1,268人の霊を祀る無縁供養塔が建てられ、明治9年には品川宿の娼妓たち400人の無縁仏も埋葬されて、大井楼主から大位牌一基が奉納されました。",
        "year": 1865,
        "yearEnd": null,
        "yearText": "慶応元年（1865年）",
        "era": "kinsei",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1691-tamerou",
          "ev-1915-jiko-kuyoto"
        ],
        "relatedPlaces": ["pl-f1068fbcbb", "pl-d482d53825"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 史跡「海蔵寺無縁塔群」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1869-fujizuka",
        "name": "品川神社に富士塚が築かれる",
        "summary": "明治2年、北品川宿の北浜の人々を中心に結成された品川丸嘉講社の講中300余人の力で富士塚が築造された。",
        "description": "富士塚は、富士講の人々が富士山を遥拝する場として、また富士山に登れない人に山肌を触れさせる場として築いた人工の山です。神仏分離政策のなかで一度壊され、明治5年に再築されました。正徳寺所蔵の平松南園日記によれば、明治2年5月29日の築造完成の山開きには、赤坂や青山あたりの近郷各地の富士講の人々が幟旗を持って集まり、盛大な式典が行われたと記されています。大正から昭和初期の第一京浜国道の建設で東側が削られ、現在に至ります。解説シートによれば、築造は品川宿の丸嘉講の講員の手によるが、講の活動そのものは江戸時代から続いていたと考えられる。丸嘉講は山清講とともに、一つの講から分かれた枝講で、最盛期には講員が300人を超えた。品川にはかつて6つの講社があったが、2021年1月の発行時点で活動しているのは丸嘉講だけである。",
        "year": 1869,
        "yearEnd": null,
        "yearText": "明治2年（1869年）5月29日",
        "era": "meiji",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1470-dentosho-fuji-daisan"
        ],
        "relatedPlaces": [
          "pl-548dab732d"
        ],
        "relatedPeople": ["pe-hiramatsu-rijun"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 有形民俗「品川神社富士塚（品川富士）」"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-05",
            "locator": "1頁「江戸八百八講と富士塚」「品川富士の山開き」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1884-ryoshimachi-fire",
        "name": "南品川猟師町が大火に遭う",
        "summary": "明治17年の大火で、世襲名主だった大島家に伝わる古文書が焼失した。",
        "description": "現在残っているのは近世文書13点と近代文書134点の計147点で、昭和13年に大島家によってまとめられたものです。少ないながら海苔養殖など水産業に関わる文書を含み、猟師町の歴史を伝えています。",
        "year": 1884,
        "yearEnd": null,
        "yearText": "明治17年（1884年）",
        "era": "meiji",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1655-ryoshimachi"
        ],
        "relatedPlaces": [
          "pl-6b12d55eea"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大崎地区の指定文化財 古文書「大島家文書」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1915-jiko-kuyoto",
        "name": "鉄道轢死・海岸溺死者供養塔が建てられる",
        "summary": "明治から大正にかけて品川で鉄道事故や海岸での溺死が多発したため、大正4年に山添万吉のきもいりで供養塔が建てられた。",
        "description": "海蔵寺の無縁塔群のひとつです。",
        "year": 1915,
        "yearEnd": null,
        "yearText": "大正4年（1915年）",
        "era": "taisho",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "war",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1865-tsunami-kuyoto",
          "ev-1923-shinsai"
        ],
        "relatedPlaces": [
          "pl-f1068fbcbb"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 史跡「海蔵寺無縁塔群」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1923-shinsai",
        "name": "関東大震災で亡くなった人が品川海岸に漂着する",
        "summary": "大正12年の関東大震災で死亡し品川海岸に漂着した人々を祀るため、昭和7年に震災横死者供養塔が建てられた。",
        "description": "海蔵寺の無縁塔群のひとつで、区内における震災の記憶を伝えています。",
        "year": 1923,
        "yearEnd": 1932,
        "yearText": "大正12年（1923年）の震災、供養塔は昭和7年（1932年）",
        "era": "taisho",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1915-jiko-kuyoto",
          "ev-1923-teikoku-zoki-oi"
        ],
        "relatedPlaces": [
          "pl-f1068fbcbb"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "品川地区の指定文化財 史跡「海蔵寺無縁塔群」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-1926-yogyokuin",
        "name": "如来寺が養玉院と合併する",
        "summary": "大正15年、明治30年代に大井村へ移っていた如来寺が養玉院と合併した。",
        "description": "如来寺は寛永13年に江戸芝高輪に建てられ、木食但唱が弟子とともに信濃国で造立した五智如来を安置していました。養玉院は寛永年間に上野の寺の屏風坂門内に天海僧正を開山として創建され、元禄11年に下谷坂本へ、大正12年に現在地へ移っています。",
        "year": 1926,
        "yearEnd": null,
        "yearText": "大正15年（1926年）",
        "era": "taisho",
        "areas": [
          "oi"
        ],
        "categories": [
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [
          "pe-tenkai"
        ],
        "relatedPlaces": ["pl-84abe86d27"],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大井地区の指定文化財 彫刻「木造五智如来坐像」、彫刻「木造念海和尚像」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },

      {
        "id": "ev-1820-hakugyu",
        "name": "泊船寺に俳人が集い、白牛禅師の句碑が建てられる",
        "summary": "文政3年に白牛禅師が没し、その翌年、弟子の大野景山の発起で境内に句碑が建てられた。",
        "description": "文化年間、下総国出身の俳人・山奴が泊船寺の芭蕉堂に寓居して俳諧に没頭し、出家して白牛禅師となりました。大井村の名主・大野五蔵惟図（俳号は景山）がその弟子となり、山奴は二世杜格斎、景山は三世杜格斎として俳諧を指導し、一時は弟子が数百人もいたといいます。句碑は「漁火に鳥の飛行霜夜かな」。同寺には芭蕉・嵐雪・其角の肖像彫刻も伝わり、江戸時代後期にこの寺が俳人の集まる場となっていたことがうかがえます。",
        "year": 1821,
        "yearEnd": null,
        "yearText": "文政4年（1821年）",
        "era": "kinsei",
        "areas": [
          "oi"
        ],
        "categories": [
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [
          "pe-hakugyu-zenji",
          "pe-ono-keizan",
          "pe-matsuo-basho",
          "pe-hattori-ransetsu",
          "pe-takarai-kikaku"
        ],
        "relatedPlaces": [
          "pl-9250914617"
        ],
        "sources": [
          {
            "ref": "sgw-bunkazai",
            "locator": "大井地区の指定文化財 彫刻第10号「木造白牛禅師坐像」、彫刻「木造松尾芭蕉坐像」"
          }
        ],
        "verifiedAt": "2026-11-20"
      },
      {
        "id": "ev-jomon-gongendai",
        "name": "大井権現台貝塚に縄文時代の土器や土偶が残る",
        "summary": "広町の大井鉄道工場内にあった大井権現台貝塚を出土地として、深鉢形土器・みみずく土偶残片・土版残欠・貝器・弭形角器が伝わる。いずれも縄文時代後期から晩期のもの。",
        "description": "文化遺産オンラインには、大井権現台貝塚を出土地とする資料が7件登録されている。出土地は「東京都品川区広町2丁目大井鉄道工場内」と記され、時代は縄文時代の後期（前2000〜前1000年）または後期から晩期（前2000〜前400年）とされる。土版残欠は長さ8.2センチメートル、幅5.9センチメートル、厚さ2.3センチメートル。東大井を出土地とする鉢形土器も1件あり、いずれも東京国立博物館が所蔵している。ここに示した年代は出土品そのものの年代であって、発掘された時期ではありません。発掘については、品川に住んだ小説家の江見水蔭がこの貝塚の発掘を行ったことが品川区立図書館の資料に記されていますが、その時期は分かりません。年表の原始の項目は、この出土資料によるものです。",
        "year": null,
        "yearEnd": null,
        "yearText": "縄文時代後期〜晩期（前2000年〜前400年ごろ）",
        "era": "genshi",
        "areas": ["oi"],
        "categories": ["site", "life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-emi-suiin"],
        "sources": [{ "ref": "bunka-online", "locator": "「土版残欠」（448667）、「深鉢形土器」（493574）、「みみずく土偶残片」（490440・490868・459183）、「貝器」（518071）、「弭形角器」（522539）、「鉢形土器」（578890）" }, { "ref": "sgw-library", "locator": "品川ゆかりの人物「江見水蔭」" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1317-hokyointo",
        "name": "安養院に石造宝篋印塔が造られる",
        "summary": "西五反田の安養院に伝わる石造宝篋印塔2基。鎌倉時代後期、1317年のものとされる。",
        "description": "所在地は東京都品川区西五反田4丁目12番地1。2基とも昭和28年8月29日に国の重要文化財に指定されている。",
        "year": 1317,
        "yearEnd": null,
        "yearText": "鎌倉時代後期（1317年）",
        "era": "chusei",
        "areas": ["osaki"],
        "categories": ["temple", "site"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-ffc3a17a80", "pl-f11e74239c", "pl-c75991a87f"],
        "sources": [{ "ref": "bunka-online", "locator": "「宝篋印塔 （１）」（199549）、「宝篋印塔 （２）」（193280）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1917-shimazu-tei",
        "name": "東五反田に旧島津家本邸が建てられる",
        "summary": "大正6年、煉瓦造二階建の本館が建てられた。現在は清泉女子大学が使っている。",
        "description": "本館は煉瓦造、建築面積876.21平方メートル、二階建で一部に地下一階があり、スレート及び銅板葺。所在地は東京都品川区東五反田三丁目191番地39。所有は学校法人清泉女学院。",
        "year": 1917,
        "yearEnd": null,
        "yearText": "大正6年（1917年）",
        "era": "taisho",
        "areas": [
          "osaki"
        ],
        "categories": [
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "清泉女子大学の年表は、邸の竣工を大正4年（1915年）、落成を大正6年（1917年）とする。落成を披露した大正6年5月8日には大正天皇と皇后が訪れた。この項目は、文化財の資料に合わせて大正6年に置いている。",
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "relatedEvents": [
          "ev-2019-shimazu-juubun",
          "ev-1881-shimazu-gyoko",
          "ev-1929-shimazu-baikyaku"
        ],
        "relatedPeople": [
          "pe-josiah-conder"
        ],
        "relatedPlaces": [
          "pl-a6c7b29cf9"
        ],
        "sources": [
          {
            "ref": "bunka-online",
            "locator": "「旧島津家本邸 本館」（411775）、「旧島津家本邸 事務所」（441386）"
          },
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1921-nagahama",
        "name": "平塚に長濱家住宅が建てられる",
        "summary": "大正10年の木造2階建の主屋と門。令和2年に国の登録有形文化財になった。",
        "description": "主屋は木造2階建、瓦葺、建築面積77平方メートルで床下倉庫が付く。門も同じ大正10年のもの。所在地は東京都品川区平塚一丁目584。",
        "year": 1921,
        "yearEnd": null,
        "yearText": "大正10年（1921年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": ["building", "life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [{ "ref": "bunka-online", "locator": "「長濱家住宅主屋」（402501）、「長濱家住宅門」（430542）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1922-mitsui-bunko",
        "name": "豊町に三井文庫の第二書庫が建てられる",
        "summary": "大正11年の鉄筋コンクリート造3階建の書庫。令和2年に国の登録有形文化財になった。",
        "description": "鉄筋コンクリート造3階建、金属板葺、建築面積130平方メートル。所在地は東京都品川区豊町一丁目1131-1で、現在の所有は品川区。",
        "year": 1922,
        "yearEnd": null,
        "yearText": "大正11年（1922年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": ["building", "culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [{ "ref": "bunka-online", "locator": "「旧三井文庫第二書庫」（445143）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1926-takuan-mabuchi-shiseki",
        "name": "沢庵墓と賀茂真淵墓が国の史跡に指定される",
        "summary": "大正15年10月20日、北品川の東海寺大山墓地にある2つの墓が同じ日に国の史跡に指定された。",
        "description": "文化遺産オンラインは両方の所在地を「品川区北品川三丁目」と記す。区の指定文化財一覧では北品川4-11-8（東海寺大山墓地）としており、表記が分かれている。なお賀茂真淵の姓は、文化遺産オンラインでは「加茂真淵」と書かれている。",
        "year": 1926,
        "yearEnd": null,
        "yearText": "大正15年（1926年）10月20日",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["admin", "site"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-takuan-soho", "pe-kamo-mabuchi"],
        "relatedPlaces": ["pl-ef0990e965", "pl-1a93e184b8", "pl-f0dec3262a"],
        "sources": [{ "ref": "bunka-online", "locator": "「沢庵墓」（138014）、「加茂真淵墓」（171745）" }, { "ref": "sgw-bunkazai", "locator": "区内にある都および国の指定文化財" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1928-hataoka-emaden",
        "name": "旗岡八幡神社に絵馬殿が建てられる",
        "summary": "昭和3年ごろの木造平屋建の絵馬殿。のちに2度移築されている。平成25年に国の登録有形文化財になった。",
        "description": "木造平屋建、銅板葺、建築面積50平方メートル。文化遺産オンラインは年代を「昭和前/1928頃/1945頃・1962頃移築」と記し、建築も移築も「ごろ」としている。所在地は東京都品川区旗の台3-852-1。",
        "year": 1928,
        "yearEnd": null,
        "yearText": "昭和3年（1928年）ごろ",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": ["temple", "building"],
        "certainty": "estimate",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-85aaa422e3", "pl-aea9363b40"],
        "sources": [{ "ref": "bunka-online", "locator": "「旗岡八幡神社絵馬殿」（229368）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1929-shinagawabashi-taikijo",
        "name": "品川橋のたもとに警察の交通待機所が建てられる",
        "summary": "昭和4年、南品川一丁目に建築面積13平方メートルの木造平屋建が建てられた。令和5年に国の登録有形文化財になった。",
        "description": "旧品川警察署品川橋交通待機所。木造平屋建で建築面積は13平方メートル。所在地は東京都品川区南品川一丁目223-5。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["building", "transport"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-9c203a4728"],
        "sources": [{ "ref": "bunka-online", "locator": "「旧品川警察署品川橋交通待機所」（560735）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1938-koikeke",
        "name": "北品川に小池家住宅主屋が建てられる",
        "summary": "昭和13年の木造2階建。平成23年に国の登録有形文化財になった。",
        "description": "木造2階建、瓦葺、建築面積205平方メートル。所在地は東京都品川区北品川5-740-10。",
        "year": 1938,
        "yearEnd": null,
        "yearText": "昭和13年（1938年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["building", "life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-0c81c36a89"],
        "sources": [{ "ref": "bunka-online", "locator": "「小池家住宅主屋」（146704）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1973-kita-nogakudo",
        "name": "上大崎に十四世喜多六平太記念能楽堂が建てられる",
        "summary": "昭和48年、舞台と橋掛を備えた能楽堂が建てられた。令和8年に国の登録有形文化財になった。",
        "description": "鉄骨鉄筋コンクリート造で地上2階地下2階建、建築面積626平方メートル、舞台及び橋掛付。所在地は東京都品川区上大崎四丁目245-1ほか。",
        "year": 1973,
        "yearEnd": null,
        "yearText": "昭和48年（1973年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["building", "culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-2c7165409b"],
        "sources": [{ "ref": "bunka-online", "locator": "「十四世喜多六平太記念能楽堂」（664869）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-2019-shimazu-juubun",
        "name": "旧島津家本邸が国の重要文化財に指定される",
        "summary": "令和元年12月27日、本館と事務所が重要文化財に指定された。",
        "description": "大正6年に建てられた本館と、同じ敷地の事務所の2件が、それぞれ重要文化財として指定されている。",
        "year": 2019,
        "yearEnd": null,
        "yearText": "令和元年（2019年）12月27日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["admin", "building"],
        "certainty": "fact",
        "relatedEvents": ["ev-1917-shimazu-tei"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-a6c7b29cf9"],
        "sources": [{ "ref": "bunka-online", "locator": "「旧島津家本邸 本館」（411775）、「旧島津家本邸 事務所」（441386）" }],
        "verifiedAt": "2026-11-21"
      },
      {
        "id": "ev-1869-shinagawa-beer",
        "name": "品川県が大井村にビール製造所を設ける",
        "summary": "授産と窮民救助のため、品川県が大井村字浜川の松平土佐守下屋敷跡に建坪62坪半のビール製造所を設けた。",
        "description": "区史は、明治2年2月に品川県が自前の授産事業としてビール製造所を設けたと記す。場所は大井村字浜川地内の松平土佐守下屋敷跡で、建坪は62坪半。誰の計画によるものかは分かっておらず、大井村の名主で鹿児島藩や高知藩に出入りした商人でもあった平林九兵衛の建議によるという説が紹介されている。廃藩置県後の明治4年10月に民間へ払い下げることが決まり、建物と付属設備あわせて4,000円と評価された。区史は、日本のビール醸造の開祖は明治9年の元札幌麦酒会社といわれると書いたうえで、これより早い時期に品川で醸造が行われたことを挙げている。",
        "year": 1869,
        "yearEnd": null,
        "yearText": "明治2年（1869年）2月",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「幻のビール工場」90〜91頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1872-shinagawa-yokohama-rail",
        "name": "品川・横浜間で鉄道の仮営業が始まる",
        "summary": "明治5年5月7日、品川・横浜間23.8キロの単線で仮営業が始まり、1日2往復の旅客列車が走った。",
        "description": "区史によれば、明治5年5月2日に太政官が品川・横浜（いまの桜木町）間23.8キロの開業を公表し、5月7日から仮営業が始まった。当初は1日2往復。高輪から品川の区間は難工事とされ、八ッ山に陸軍、浜御殿に海軍の施設があって測量に入れなかったため、海の中に築堤を設けて線路を通した。築堤の土砂は八ッ山と御殿山の切取場所から馬車で運び、明治5年5月4日に完成している。用地の買収は北品川宿だけで23人に及んだ。同年7月25日には新橋・品川間の線路敷設も終わった。",
        "year": 1872,
        "yearEnd": null,
        "yearText": "明治5年（1872年）5月7日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「東京・横浜間の鉄道敷設」101〜103頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1872-station-to-takanawa",
        "name": "品川宿の反対で、鉄道の駅が高輪に置かれる",
        "summary": "宿場がさびれるという反対から、駅は品川の宿場ではなく高輪に設けられた。品川駅が品川区内にない理由にあたる。",
        "description": "区史は、芝金杉の人々が東海道への鉄道敷設に反対したのと同じように、品川宿の人々も宿場がさびれるとして強く反対したため、駅は品川の宿場には設けられず高輪に設けるほかなかった、と記す。そのため品川駅は港区内にある。開通直後は横浜通いに多少の影響が出た程度だったが、同年9月に新橋から横浜へ直通するようになると、関西や東海へ向かう人も汽車を使うようになり、交通の関門としての品川宿は大きな影響を受けた。",
        "year": 1872,
        "yearEnd": null,
        "yearText": "明治5年（1872年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1872-shinagawa-yokohama-rail",
          "ev-1872-shukueki-abolished"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「鉄道開通と品川宿の変化」110〜111頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1877-kosaku-bunkyoku",
        "name": "品川硝子製造所が品川工作分局と改称される",
        "summary": "明治10年1月の官制改正で製作寮が工作局となり、品川硝子製造所は品川工作分局と改められた。局長は大鳥圭介。",
        "description": "区史によれば、明治10年1月の官制改正で製作寮は工作局となり、大鳥圭介が局長に就いた。これにあわせて品川硝子製造所は品川工作分局と改称された。この時期、明治10年11月には舷燈用の紅色硝子を試作し、明治12年4月には硝子工ゼームス・スピードを雇って食器などの製造を始めている。紅色硝子の試作には、幕末に佐賀藩の硝子工場で経験を積み、明治6年のウィーン万国博覧会に随員として渡欧した藤山種広が日本人として加わった。",
        "year": 1877,
        "yearEnd": null,
        "yearText": "明治10年（1877年）1月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1876-glass-nationalized"],
        "relatedPeople": ["pe-otori-keisuke"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「品川硝子製造所から品川工作分局へ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1879-kagaku-jikkenjo",
        "name": "品川工作分局に化学実験所が設けられる",
        "summary": "明治12年12月25日、分局内に化学実験所が新設され、赤鉛や炭酸加里などの化学製品の製造も始まった。",
        "description": "区史によれば、明治12年12月25日に品川工作分局の中へ化学実験所が新設され、赤鉛・炭酸加里などの化学製品の製造が始まった。工部大学校（現在の東京大学工学部の前身）の化学教師ダイフルスが監督し、同校の化学専攻の学生も参加している。実験所は明治16年2月に廃止された。区史は、のちに同じ場所へ三共の品川工場が置かれたことを、因縁めいた巡り合わせとして書きとめている。",
        "year": 1879,
        "yearEnd": null,
        "yearText": "明治12年（1879年）12月25日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1877-kosaku-bunkyoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「品川硝子製造所から品川工作分局へ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1881-itagarasu",
        "name": "品川工作分局が板硝子の製造に着手する",
        "summary": "明治14年2月、宿願だった板硝子の製造に着手したが成功とはいえず、翌年いったん中止された。",
        "description": "区史によれば、明治14年2月に宿願であった板硝子の製造に着手したものの、完全に成功したとはいいがたく、翌明治15年にいったん中止された。明治16年に再び着手したが、まもなく廃止されている。同じ明治14年3月には第二回内国勧業博覧会に各種の硝子製品を出品し、二等賞を受けた。製品の販売のため、商人の杉田幸五郎に命じて京橋区出雲町に売捌所を開かせてもいる。",
        "year": 1881,
        "yearEnd": 1883,
        "yearText": "明治14年（1881年）2月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1877-kosaku-bunkyoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「品川硝子製造所から品川工作分局へ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1887-shinagawa-shirorenga",
        "name": "御殿山下に品川白煉瓦製造所が移ってくる",
        "summary": "明治20年10月、西村勝三が深川の白煉瓦工場を北品川御殿山下へ移し、品川白煉瓦製造所と改称した。",
        "description": "区史によれば、西村勝三は明治8年にフランス人ペレゲレンの指導で芝浦に耐火煉瓦の製造を始め、明治16年に深川の白煉瓦工場の払下げを受けて伊勢勝白煉瓦製造所を設立した。深川セメントの公害問題にともなう移転とも関わって、明治20年10月に旧深川工場を北品川御殿山下へ移し、品川白煉瓦製造所と改称した。品川硝子製造所に隣接して置かれたのは、硝子窯に耐火煉瓦が欠かせず、技術の行き来を図るためで、偶然ではないと区史は述べている。ここで焼かれた白煉瓦はほとんどがガス竈用で、ガスの灯りが東京市中から周辺の町村へ広がるのを支えた。明治36年6月に株式会社となり、品川白煉瓦株式会社と称した。",
        "year": 1887,
        "yearEnd": null,
        "yearText": "明治20年（1887年）10月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1885-glass-sold",
          "ev-1894-sakuragumi-kitashinagawa"
        ],
        "relatedPeople": ["pe-nishimura-katsuzo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「品川白煉瓦製造所」94〜95頁"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「ガス竃用白煉瓦の製造」118〜119頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1884-naiwan-gyogyo-kumiai",
        "name": "東京内湾漁業組合が結成される",
        "summary": "明治17年11月、湾内99か町村を含む東京内湾漁業組合が結成され、維新後に乱れた漁場の秩序が立て直された。",
        "description": "区史によれば、明治8年12月に従来の特権的な漁場確保が消滅し、誰でも勝手に漁をしてよいことになって、旧幕時代の統制が乱れた。これを元に戻す運動が重ねられ、明治14年3月にようやく実を結び、同年6月に内湾組合漁業契約が結ばれて、たびたび問題を起こしていた佃島も加わった。これが明治17年11月の東京内湾漁業組合の結成へと進み、湾内99か町村を含む大組合となった。品川浦と大井御林浦はいずれも御菜八ヶ浦に属する漁業専業の集落で、漁業は品川にとって重要な産業だった。",
        "year": 1884,
        "yearEnd": null,
        "yearText": "明治17年（1884年）11月",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「漁業」8頁"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「品川の漁業」210〜211頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1883-nori-ishoku",
        "name": "海苔の移殖法が成功し、湾内に養殖場が広がる",
        "summary": "明治16年に海苔の移殖法が成功し、明治18、19年ごろから湾内の各所で養殖場の新設・増設が進んだ。",
        "description": "区史によれば、品川の特産である海苔は、明治16年に移殖法が成功し、明治18、19年ごろから湾内の各所で養殖場の新設・増設が行われた。一方で品川では、薩摩藩に関わる人々が政府の権力を後ろ盾にしてヒビを立てる場所を相当な面積で獲得し、品川の海苔業者との間に争いが起きたという。海苔の採取は年を追って盛んになり、営業規則をつくって規制するようになるのは明治25年以降のことである。品川産の海苔は「浅草海苔」として知られた。",
        "year": 1883,
        "yearEnd": null,
        "yearText": "明治16年（1883年）",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1884-naiwan-gyogyo-kumiai",
          "ev-1895-akioka-senbei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「海苔」8頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1871-rikuun-gaisha",
        "name": "南品川宿の伝馬所跡に陸運会社が置かれる",
        "summary": "明治4年10月、品川駅の陸運会社が南品川宿の伝馬所跡に設けられ、宿駅に代わる輸送を担った。",
        "description": "区史によれば、明治3年5月に民部省と大蔵省の合議で「宿駅人馬相対継立会社取建之趣意説諭振」が決まり、街道の各駅に、公的な伝馬所とは別に民間の貨客輸送を担う継立機関を設ける方向が示された。明治4年5月には「陸運会社規則条」がつくられ、同年末から翌年初めにかけて東海道の各駅に陸運会社が相次いで設立される。品川駅の陸運会社の設立は明治4年10月で、南品川宿の伝馬所跡に置かれた。この結果、東京・大阪間の継立業務は各駅の陸運会社に委ねられ、明治5年7月20日の太政官布告で、全国の伝馬所と助郷は8月末をもって廃止された。",
        "year": 1871,
        "yearEnd": null,
        "yearText": "明治4年（1871年）10月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1872-shukueki-abolished"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「陸運会社の設立と宿駅制度の廃止」99〜100頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1895-basha-tetsudo",
        "name": "品川八ッ山と新橋を結ぶ馬車鉄道が開通する",
        "summary": "明治27年に着手された品川八ッ山・新橋間の馬車鉄道が翌年開通し、明治36年8月20日から電車に変わった。",
        "description": "区史によれば、品川八ッ山から新橋にいたる馬車鉄道は明治27年に着手され、軌道が敷かれて翌明治28年に開通した。明治36年8月20日からは電車に変わっている。当初の料金は旧市内の鉄道馬車と変わらなかったという。なお明治5年の鉄道開通後、東京・横浜間の乗合馬車は品川駅前から池上や六郷までといった近距離に転じていたが、明治31年に京浜電気鉄道が開通したことで消えていった。",
        "year": 1895,
        "yearEnd": null,
        "yearText": "明治28年（1895年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、品川・新橋間の乗合馬車が明治30年（1897年）にレールを走る馬車鉄道となり、のちの市内電車の源流になったと書く。区史の開通年（明治28年）と2年ずれている。",
            "ref": "sgw-rekishikan-kaisetsu-08",
            "locator": "品川歴史館解説シート「品川の鉄道」（2021年）1頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": ["pe-urushi-shogan"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「馬車」122頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1962-gyogyoken-hoki",
        "name": "内湾の漁業権放棄が決まり、品川から漁業が消える",
        "summary": "昭和37年12月の内湾漁業権放棄の決定により、品川区域から漁業が完全に姿を消した。",
        "description": "区史は、近世以来、品川浦と大井御林浦という二つの漁業専業の集落をもち、江戸前の鮮魚や貝類の供給地であった品川区域から、昭和37年12月の内湾における漁業権放棄の決定によって漁業が完全に姿を消すに至った、と記す。東京湾とくに内湾の変化や周囲の環境の変転とともに、まず漁猟が衰え、海苔養殖はしばらく繁栄が続いたものの、やがて衰退に向かっていた。",
        "year": 1962,
        "yearEnd": null,
        "yearText": "昭和37年（1962年）12月",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1884-naiwan-gyogyo-kumiai",
          "ev-1883-nori-ishoku",
          "ev-1895-akioka-senbei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「品川の漁業」210〜211頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1889-shinagawa-basha-kaisha",
        "name": "品川馬車会社が設立される",
        "summary": "明治22年10月、品川町の漆昌巌を委員長として資本金5万円の品川馬車会社が設立された。",
        "description": "区史によれば、東京馬車鉄道の成功を受けて、品川町の漆昌巌を委員長（現在の社長にあたる）とする資本金5万円の品川馬車会社が明治22年10月に設立された。翌明治23年2月には倍額増資と定款改正を行い、本社を品川町の品川歩行新宿31番地、支社を芝高輪南町30番地に置いた。品川・新橋・上野・浅草間と、品川・大森・川崎・大師河原間の2線を営業したが、無軌道式の乗合馬車だったため鉄道馬車より乗り心地が悪く、成績はよくなかったという。明治30年12月に軌道式へ変更して品川馬車鉄道株式会社と改称し、明治32年6月19日に解散して事業の全部を東京馬車鉄道に譲渡した。",
        "year": 1889,
        "yearEnd": 1899,
        "yearText": "明治22年（1889年）10月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1895-basha-tetsudo"],
        "relatedPeople": ["pe-urushi-shogan"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「品川馬車鉄道の成立」228〜229頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1900-shirorenga-goshi",
        "name": "品川白煉瓦が合資会社となり、渋沢栄一らが出資する",
        "summary": "明治33年7月、品川白煉瓦製造所は資本金8万円の合資会社に改組し、渋沢栄一・益田孝・団琢磨らが出資者に名を連ねた。",
        "description": "区史によれば、明治33年7月に品川白煉瓦製造所は合資会社組織に変わり、第一銀行の渋沢栄一、三井物産の益田孝と団琢磨、日本ビールの馬越恭平のほか、品川町から漆昌巌も加わって、出資者17名・資本金8万円の品川白煉瓦合資会社となった。明治24年には愛知県猿投山の硅石を原料として国内で最初の硅石煉瓦を製造し、明治27年に発明された「シリカ」耐火煉瓦は専売特許品として各種の製鉄炉・製鋼炉・ガス発生炉などに欠かせない材料となっていた。明治36年6月に再び株式会社へ組織を変え、資本金を25万円に増資している。創業者の西村勝三は明治40年1月、前年夏に発病した盲腸炎が原因で没した。享年72。",
        "year": 1900,
        "yearEnd": null,
        "yearText": "明治33年（1900年）7月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1887-shinagawa-shirorenga"],
        "relatedPeople": ["pe-shibusawa-eiichi", "pe-masuda-takashi", "pe-dan-takuma", "pe-magoshi-kyohei"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「品川白煉瓦の誕生」251〜255頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1902-meiji-gomu",
        "name": "北品川の東海寺畔に明治護謨製造所が移ってくる",
        "summary": "明治35年、米井源次郎商店が東京護謨製造合資会社を引き受け、北品川の東海寺畔へ移して明治護謨製造所と改めた。",
        "description": "区史によれば、エボナイトの部品や型物、大砲の弾器をつくって逓信・海軍・鉄道の各省に納めていた東京護謨製造合資会社は、明治25年に西大久保の掘立小屋の工場（職工は男1名・女2名の計3名）で始まった。一時休業したのち、明治35年に米井源次郎商店がこれを引き受け、北品川の東海寺畔へ移して明治護謨製造所と改称した。明治36年に試作した自転車用タイヤは、兵庫県下の陸軍特別大演習で試用され成績が良かったという。",
        "year": 1902,
        "yearEnd": null,
        "yearText": "明治35年（1902年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "同じ区史の別の節は、米井源次郎商店が引き継いで北品川東海寺畔へ移り明治護謨製造所となったのを明治33年2月、資本金5万円と記しており、こちらの明治35年と合わない。前身の東京護謨製造合資会社が工場を構えた時期も、一方は明治25年、他方は日清戦争前後としていて食い違う。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「藤倉工業の設立と明治護謨製造所」337〜341頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「藤倉合名会社防水布製造所と明治護謨製造所の創設」262〜264頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1910-fujikura-bosuifu",
        "name": "藤倉合名会社防水布製造所が上大崎に工場を移す",
        "summary": "明治43年、藤倉護謨合名会社からゴム引防水布の製造が分離され、工場が荏原郡大崎町上大崎251番地に移された。",
        "description": "区史によれば、日露戦争前後に電話・電信・電燈・電車と電気の利用が活発になったことを受け、明治43年に藤倉護謨合名会社は資本金50万円の藤倉電線株式会社に改組した。同時にゴム引防水布の製造を分離して資本金10万円の藤倉合名会社防水布製造所を設立し、工場を府下荏原郡大崎町大字上大崎251番地へ移している。明治41年には横須賀海軍鎮守府から潜水艇用防水服の製造工場に指定され、明治44年には飛行機用の翼布の製作も引き受けた。",
        "year": 1910,
        "yearEnd": null,
        "yearText": "明治43年（1910年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「藤倉合名会社防水布製造所と明治護謨製造所の創設」262〜264頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1912-tokyo-denki-oi",
        "name": "東京電気が大井町でタングステン電球の製造を始める",
        "summary": "明治44年12月に元後藤毛織工場を借り受け、翌年2月からタングステン電球の製造を開始した。のちのマツダ電球である。",
        "description": "区史によれば、東京電気株式会社は需要の急増に応じきれず、明治44年12月に大井町字関ケ原1302番地の元後藤毛織工場を借り受け、明治45年2月からタングステン電球の製造を始めた。敷地1,920坪、工場は煉瓦建409坪1棟で、当初の製造能力は1日平均3,000個。同年5月には炭素電球工場も設けられ、大井工場はタングステン電球・炭素電球・陶器（バルブ用）の3工場をもつ大工場となった。大正元年の暮れには付近の工場建物8,000坪を購入し、大正4年2月に小型電球工場が竣工、大正5年1月末には三田工場の設備一切が大井工場へ移された。同社はタングステン電球に「マツダ」の商標を付して炭素電球と区別した。区史は、区内でのクリスマス用電球の始まりが大正中期のこの大井工場と関わることを書きとめている。",
        "year": 1912,
        "yearEnd": null,
        "yearText": "明治45年（1912年）2月",
        "era": "meiji",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「マツダ電球と東京電気大井工場」300〜302頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1912-nippon-keori-oi",
        "name": "日本毛織が東京製絨大井工場を譲り受ける",
        "summary": "大正元年9月、日本毛織が東京製絨の大井工場を30万円で譲り受け、日本毛織東京工場と名づけた。",
        "description": "区史によれば、明治44年10月に辛亥革命が起こって軍絨の注文が増すなか、日本毛織株式会社は大正元年9月に東京製絨の大井工場を30万円で譲り受け、日本毛織東京工場と命名して絨地とフランネルの製造を始めた。大正6年6月には東京製絨・東京毛織物・後藤毛織の流れをくむ3社が合併して東京毛織会社が設立される。大正7年ごろの『東京府荏原郡勢一覧』によれば、区域内の工場で職工数が最大だったのは東京毛織大井工場の2,945名で、関東大震災のころも男工528名・女工1,243名の計1,771名を擁していた。",
        "year": 1912,
        "yearEnd": null,
        "yearText": "大正元年（1912年）9月",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1912-tokyo-denki-oi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「羊毛工業」296〜298頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1913-meidensha-osaki",
        "name": "明電舎が大崎駅の隣に工場を移す",
        "summary": "大正2年5月、明電舎が大崎駅に隣接する約6,000坪の敷地に工場を落成させ、6月1日から開業した。大崎の工場街の始まりにあたる。",
        "description": "区史によれば、日露戦争後の電力事業の進展で電動機や変圧器の需要が増え、京橋明石町の工場では敷地を広げる余地がなくなっていた。そこで、当時は人家のまばらな郊外で田畑に囲まれていた大崎駅の隣に約6,000坪を求め、2,200余坪の工場を建てることとした。目黒川に近く舟運の便にも恵まれており、旧平塚村桐ケ谷付近から土砂を運んで埋め立て、地ならしをしている。明治45年2月に起工、大正2年5月に落成して移転を終え、6月1日から開業した。移転当時は職員15、6名、職工200名ほど。大正6年6月1日には個人営業から資本金200万円の株式会社に改め、大正10年8月に500万円へ増資している。",
        "year": 1913,
        "yearEnd": null,
        "yearText": "大正2年（1913年）5月",
        "era": "taisho",
        "areas": [
          "osaki"
        ],
        "categories": [
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2007-thinkpark-tower",
          "ev-1938-meidensha-haidenban"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「機械工業の発展と電気機械の明電舎」298〜300頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1917-nsk-osaki",
        "name": "日本精工が大崎町に本社を移す",
        "summary": "大正6年7月17日、日本精工が大崎町へ本社を移し、工場と一体になった。大崎を選んだのは地価の安さと姉妹会社の存在による。",
        "description": "区史によれば、山武商会は大正3年2月20日に資本金5万円の日本精工合資会社を設立した。工場を大崎町に置いたのは、第一に大崎町付近の地価が安かったこと、第二に姉妹会社ともいうべき日本酸素の大崎工場が旧平塚村桐ケ谷付近にあったことによる。第一次大戦中の好況のなか、大正5年11月20日に資本金35万円で合資会社から株式会社に改組し、大正6年7月17日には大崎町へ本社を移して工場と一体化した。大正5年なかばには、まだ「ボールベアリング」という名も知られていなかった当時に、苦心して自動調心形軸受を横須賀海軍工廠へ納めている。大正9年1月8日から2月中旬までの34日間、解雇者への一時金支給をめぐる争議が起きた。",
        "year": 1917,
        "yearEnd": null,
        "yearText": "大正6年（1917年）7月17日",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1913-meidensha-osaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「山武商会と軸受工業の日本精工」303〜307頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1918-nikon-oi",
        "name": "日本光学工業が大井町に本店と第一工場を置く",
        "summary": "大正7年1月、大井町に新工場が完成し、本店も大井町へ移された。測距儀など大型の光学機械の製作が始まる。",
        "description": "区史によれば、大正6年7月25日に資本金200万円の日本光学工業株式会社が創立された。陸海軍からの注文に応えるため、同年8月23日には府下荏原郡大井町に新工場を建てることとし、同町の安田浅次郎・金木嘉助の両名から所有地4,695坪を1坪14円50銭で、9月25日には酒井峯から499坪を1坪16円で買収して、木造鋸形平屋の工場の建設に着手した。翌大正7年1月に新工場が完成し、本店を大井町に移すとともに、東京計器内にあった設備一切をこの大井第一工場へ移して、測距儀など大型光学機械の製作を始めた。大正7年5月1日には東京光学工業株式会社を合併し、資本金を300万円としている。大正15年2月18日から3月4日にかけて、大井工場では職工343名のうち160名ほどが、タイムキーパー設置反対と賃下げ復活反対を掲げてサボタージュに入った。",
        "year": 1918,
        "yearEnd": null,
        "yearText": "大正7年（1918年）1月",
        "era": "taisho",
        "areas": [
          "oi"
        ],
        "categories": [
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1912-tokyo-denki-oi",
          "ev-2024-nikon-honsha-nishioi",
          "ev-1933-nikon-oi-1gokan",
          "ev-1943-nikon-shinryojo",
          "ev-1924-nikon-honten-mita",
          "ev-1933-nikon-honten-oi",
          "ev-1938-nikon-oi-koin-yoseijo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「日本光学の創立」321〜327頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1920-ebara-osaki",
        "name": "荏原製作所が株式会社となり、大崎に新工場を構える",
        "summary": "大正9年5月、ゐのくち式機械事務所が資本金300万円の株式会社荏原製作所に改組し、大崎に新工場を設けた。",
        "description": "区史によれば、東京帝国大学教授で水力学の井口在屋を主幹、その弟子の畠山一清を所長として、大正元年11月4日に京橋区の工業雑誌社の2階に「ゐのくち式機械事務所」が設けられた。井口が明治37年に理論的に完成させた渦巻ポンプを事業化するためで、大正4年には台湾台中市の水道用に口径200ミリの縦軸ポンプを、翌年には小樽港築港用の600馬力ポンプなどを納めている。第一次大戦後の反動恐慌の直後にあたる大正9年5月、資本金300万円の株式会社荏原製作所に改組し、大崎に新工場を構えた。大正13年には第2工場の建設にも着手している。大正11年の大干魃を機に応急灌漑用の小型低揚程ポンプへ進出し、関東大震災後に大建築が増えると、ターボ式送風機の製造にも乗り出した。",
        "year": 1920,
        "yearEnd": null,
        "yearText": "大正9年（1920年）5月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1913-meidensha-osaki",
          "ev-1917-nsk-osaki"
        ],
        "relatedPeople": ["pe-hatakeyama-issei"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「ゐのくち式ポンプと荏原製作所」318〜321頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1924-shirorenga-to-sankyo",
        "name": "品川白煉瓦が本社工場の敷地を三共に売却する",
        "summary": "大正13年、産業合理化のなかで敷地6,270坪と建物35棟が時価56万円で三共株式会社に売られた。",
        "description": "区史によれば、大正末期の不況と産業合理化の進展のなかで、品川白煉瓦株式会社は生産費削減のため本社工場の一部を地方工場へ移すこととし、大正13年に敷地6,270坪・建物35棟などを時価56万円で三共株式会社に売却した。翌大正14年の前半期には御殿山の耕地400余坪も鉄道省用地として買収に応じ、大正15年前半期には本店を品川町北品川宿301番地から麹町区永楽町へ移している。工場整理に伴って品川工場では争議が相次ぎ、大正15年10月18日から11月13日までの27日間は57名中51名が待遇改善を求め、昭和2年10月には職工49名全員が転勤反対を理由に41日にわたる争議を続けた。",
        "year": 1924,
        "yearEnd": null,
        "yearText": "大正13年（1924年）",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1900-shirorenga-goshi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「大正期の品川白煉瓦と品川工場の移転」327〜330頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1929-shirorenga-leaves",
        "name": "品川白煉瓦の品川工場が川崎へ移される",
        "summary": "昭和4年前半期、残っていた品川工場が川崎市へ新設移転し、御殿山下の白煉瓦工場は品川から姿を消した。",
        "description": "区史は、大正末期以降の産業合理化の進展にともなう「転勤反対」を理由に品川工場で長期の争議が続いたのち、昭和4年前半期に「旧品川残工場ハ之ヲ川崎市ニ新設移転」という事態に立ち至ったと、同社の第53回報告を引いて記す。明治20年に御殿山下へ移ってきた白煉瓦工場は、42年ののちに品川を離れたことになる。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川白煉瓦の社史の年表は、昭和2年（1927年）9月12日に品川工場の閉鎖を決め、10月に終えたとする。争議が起きたのも同じ10月とする。区史は、会社の報告を引いて、残っていた工場の川崎への移転を昭和4年の前半とする。",
            "ref": "shibusawa-shashi",
            "locator": "『創業100年史』（品川白煉瓦）の年表 昭和2年9月12日・10月の項"
          }
        ],
        "relatedEvents": [
          "ev-1887-shinagawa-shirorenga",
          "ev-1924-shirorenga-to-sankyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「大正期の品川白煉瓦と品川工場の移転」327〜330頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1908-sankyo-shinagawa",
        "name": "三共が品川硝子会社の跡を買い、品川工場とする",
        "summary": "売工場となっていた品川硝子会社の跡を三共が買収し、品川工場とした。のちに結核薬やオリザニンを製造する主力工場となる。",
        "description": "区史によれば、塩原又策は明治32年に高峰譲吉が発見したタカヂアスターゼを輸入発売したのを発端として薬業に専念し、明治40年に資本金50万円の三共薬品合資会社へ改組、のちに三共合資会社とした。そして、売工場となっていた品川硝子会社の跡を買収して品川工場としている。区史は、品川硝子が官営だった時代の主管である工部省工作局長の大鳥圭介が塩原の妻千代の祖父にあたること、そしてこの品川工場の煉瓦造りの煙突を、大鳥が校長を兼ねていた工部大学校の在学生だった高峰譲吉らがアルバイトとして築いたという由来を書きとめている。品川工場では東京帝国大学薬学科の下山順一郎の援助もあって結核薬「ファゴール」や皮膚薬「チオール」の製造を始め、明治44年には鈴木梅太郎が発見した脚気の薬「オリザニン」の製造販売に進んで、次第に三共の主力工場となった。大正5年3月6日には東京製薬株式会社を合併し、局方製剤の部門を品川工場へ移している。",
        "year": 1908,
        "yearEnd": null,
        "yearText": "明治41年（1908年）1月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の同じ節は「明治四十二年八月には…三共合資会社とした。そして翌明治四十一年一月、前述した品川硝子会社の跡で売工場となっていたものを買収し、品川工場とした」と記すが、明治42年の翌年は明治43年であり、前後が合わない。ここでは買収の年を本文どおり明治41年として扱い、「翌」という続き方のほうを食い違いとして記録する。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「三共合資会社品川工場の創設」255〜257頁"
          }
        ],
        "relatedEvents": [
          "ev-1892-glass-dissolved",
          "ev-1879-kagaku-jikkenjo",
          "ev-1914-sankyo-bakelite",
          "ev-1937-takamine-kenkyujo",
          "ev-1921-sankyo-gosei-shu-jikkenjo",
          "ev-1921-sankyo-chloropicrin",
          "ev-1922-sankyo-vitamin-ad",
          "ev-1998-sankyo-shinagawa-gosei-end",
          "ev-1888-shinagawa-glass-kaisha"
        ],
        "relatedPeople": ["pe-takamine-jokichi", "pe-shiobara-matasaku", "pe-suzuki-umetaro"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「三共合資会社品川工場の創設」255〜257頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1915-morinaga-osaki",
        "name": "森永が御殿山下に大崎工場を設ける",
        "summary": "大正4年6月29日、北品川宿小関の旧東京醤油会社の土地2,226坪と建物908坪を買収し、大崎工場の建設に着手した。",
        "description": "区史によれば、森永は大正4年6月29日に品川町大字北品川宿小関の土地2,226坪と建物908坪、つまり御殿山下の閉鎖された東京醤油会社の工場とその用地を買収して、大崎工場の建設に着手した。大正8年7月23日にはさらに558坪を買い足している。翌大正5年2月に田町工場が全焼したため、この第二工場が主力工場となって増産にあたることとなり、ミルクキャラメルの生産に大きな役割を果たした。従業員数は大正5年で約200名、大正7年の『東京府荏原郡勢一覧』では438名、大正13年には約300名で、包装作業にあたる女性が8、9割を占め、全体の1割が男性だったという。大阪工場の設立とも関わって、大正15年5月20日に大崎工場は閉鎖された。",
        "year": 1915,
        "yearEnd": 1926,
        "yearText": "大正4年（1915年）6月29日",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「森永工場の進出」341〜344頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1915-oi-kojo",
        "name": "国鉄の大井工場が発足する",
        "summary": "大正4年7月、新橋工場が廃止され、大井派出所が大井工場と改称された。区内の労働運動にも大きな役割を果たす。",
        "description": "区史によれば、大井工場の先駆けは新橋作業場で、明治8年ごろからは車両の修繕のほかに新橋・横浜間の木橋を鉄橋に取り替える鈑桁の組立も行うようになっていた。大正4年7月、木挽職場を汐留派出所として残したうえで新橋工場は廃止され、大井派出所が大井工場と改称された。区史は、品川・大井の両町と密接な関係をもち、区域内の労働争議にも歴史的な役割を果たす工場として大井工場を位置づけている。関東大震災の復旧作業は、大正14年3月12日の東海道線根府川・真鶴間の開通をもって終わった。",
        "year": 1915,
        "yearEnd": null,
        "yearText": "大正4年（1915年）7月",
        "era": "taisho",
        "areas": ["oi"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1872-shinagawa-yokohama-rail",
          "ev-1914-oimachi-hendensho",
          "ev-1954-oi-kojo-keikinzoku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 3 鉄道の発展と陸上輸送の変化「大井工場の発足」353〜356頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1917-fujikura-taniyama",
        "name": "藤倉の防水布工場が大崎町谷山に新築移転する",
        "summary": "第一次大戦で軍需が急増し工場が手狭になったため、大正6年6月に大崎町大字谷山5番地の新工場へ移った。",
        "description": "区史によれば、第一次大戦の勃発にともなって軍需が急速に増え、上大崎の工場用地が手狭になったため、大正4年11月に同じ大崎町の大字谷山5番地に土地を求め、大正5年3月から新築に着手して、大正6年6月に竣工・移転した。",
        "year": 1917,
        "yearEnd": null,
        "yearText": "大正6年（1917年）6月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1910-fujikura-bosuifu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「藤倉工業の設立と明治護謨製造所」337〜341頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1925-keihin-takanawa",
        "name": "京浜電気鉄道が品川・高輪間を延長し、市電と乗り入れる",
        "summary": "大正14年3月に品川・高輪間の延長線が完成し、京浜電鉄の東京市内乗り入れが実現した。",
        "description": "区史によれば、京浜電気鉄道は大正6年末に品川で東京市電との連絡運輸協定を結び、社線の市電乗り入れが許可されていた。その後、院線品川駅付近で市電と連絡する形をとり、大正14年3月に品川・高輪間の延長線を完成させたことで、東京市内への乗り入れが実現した。",
        "year": 1925,
        "yearEnd": null,
        "yearText": "大正14年（1925年）3月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1895-basha-tetsudo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 3 鉄道の発展と陸上輸送の変化「京浜電気鉄道の展開」356〜358頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1912-kochi-seiri",
        "name": "品川町耕地整理組合が設けられ、水田が工場用地に変わっていく",
        "summary": "明治45年の品川町耕地整理組合を皮切りに区域の水田がほぼすべて整理され、大正7年ごろには短冊型の田園に生まれ変わった。やがて工場と住宅が覆う。",
        "description": "区史によれば、品川町耕地整理組合が明治45年に設立され、大正6年にかけて広町・二日五日市の水田地帯を中心に106.9町歩の工事が行われた。これを皮切りに、大井町では鈴ケ森組合が大正2年から4年にかけて57.5町歩を、品川・大崎町耕地整理組合が目黒川流域の水田を大正2年から7年にかけて46.5町歩を整理し、この地区のほとんどの水田が対象となった。大正7年ごろには水田地域の全域が短冊型に整地されている。1万分の1地形図の品川図幅では、明治44年が整理前、大正5年が整理直後または整理中の状態を示し、昭和4年の図幅になると、その地域が工場と住宅ですっかり占められていることが読み取れると区史は記す。",
        "year": 1912,
        "yearEnd": 1918,
        "yearText": "明治45年（1912年）",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1913-meidensha-osaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「水田の耕地整理と工業地域化」487〜488頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1928-ikegami-gotanda",
        "name": "池上線が五反田駅に通じ、駅前に繁華街が育つ",
        "summary": "昭和3年に池上線が五反田駅に通じると、駅を中心に繁華街と観楽街が急速に成長した。",
        "description": "区史によれば、大崎町では工場の増加にともなって勤労者向けの小住宅や小売商店が急ピッチで増え、昭和3年に池上線が五反田駅に通じると、駅を中心に繁華街・観楽街が急速に成長した。東京市へ編入される昭和7年の時点で、大崎町はすでに全町にわたって市街地化を終え、人口もほとんど飽和の状態に達していたと区史は述べている。大崎町の工場数は大正10年の121から昭和5年の172へ増えており、とくに桐ケ谷では22から45へ倍増した。",
        "year": 1928,
        "yearEnd": null,
        "yearText": "昭和3年（1928年）",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "transport",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1912-kochi-seiri",
          "ev-1928-shirokiya-gotanda",
          "ev-1933-shiden-gotanda",
          "ev-1936-gotanda-eki-biru",
          "ev-1938-gotanda-ginko-shiten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「大崎工場街の形成」500〜503頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1928-mitsubishi-oi",
        "name": "三菱航空機が大井町に東京製作所を置く",
        "summary": "昭和3年5月、三菱内燃機が三菱航空機と改称し、芝浦工場と大井町高森前5600番地の大井工場を合わせて東京製作所とした。",
        "description": "区史によれば、昭和3年5月に三菱内燃機は三菱航空機株式会社と改称し、芝浦工場と大井町高森前5600番地にできた大井工場を合わせて「東京製作所」とした。この大井工場で最初に製造された戦車は「イ号車」と呼ばれ、昭和5年11月に完成した民間第一号であった。",
        "year": 1928,
        "yearEnd": null,
        "yearText": "昭和3年（1928年）5月",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "industry",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-nikon-oi",
          "ev-1950-mitsubishi-bulldozer",
          "ev-1973-mitsubishi-oi-sagamihara"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「日本光学と三菱航空機株式会社東京製作所の設立」541〜544頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1930-nikon-oi-expand",
        "name": "日本光学が大井に工場を集約する",
        "summary": "昭和5年7月、大井第二工場の東側の土地1,800坪を買収し、芝と大井の機能を合わせた新しい工場を建てることとした。",
        "description": "区史によれば、日本光学は昭和5年7月に大井第二工場の東側にあった伊東胡蝶園所有地1,800坪を買収し、芝・大井両工場の機能を合わせた新しい工場を建てようとした。大井工場内の光学硝子研究所は長岡半太郎と柴田雄次を顧問として出発し、大正10年9月上旬には国勢院の軍需工業研究奨励金の交付を受けて規模を広げていた。なお昭和3年3月28日から4月7日にかけて、衆議院議員選挙をめぐる公休日の取り方と賃金支払いを発端として三田豊岡工場と大井工場で争議が起こり、出勤退場時間の短縮や退職手当の増額など10項目を掲げて、大井工場では165名が41日間にわたるストライキに加わった。",
        "year": 1930,
        "yearEnd": null,
        "yearText": "昭和5年（1930年）7月",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-nikon-oi",
          "ev-1933-nikon-oi-1gokan"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「日本光学と三菱航空機株式会社東京製作所の設立」541〜544頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1884-shinagawa-sen",
        "name": "品川・赤羽間の品川線が着工される",
        "summary": "明治17年1月、日本鉄道会社が品川と赤羽を結ぶ品川線の工事に着手した。のちの山手線にあたる。",
        "description": "区史によれば、明治15年12月に工部省鉄道局長の井上勝が、新橋・横浜間の官設鉄道と日本鉄道をつなぐ線として、品川を起点に東京市街の西端をまわり目黒・新宿・板橋などを経る路線を上申した。日本鉄道会社は明治16年2月に株式募集の都合から工事の延期を申し出たが、同年7月30日に品川線の建設着工を決定し、8月2日に出願、8月6日付で許可され、8月24日に太政官から布達された。工事は明治17年1月に着手されたが、武蔵野台地を各所で横断するため、切取りと築堤の工事量が大きかった。これに先立ち明治9年12月1日には新橋・品川間の複線化が完成し、明治13年11月14日には品川・大森間の複線化も終わっている。",
        "year": 1884,
        "yearEnd": null,
        "yearText": "明治17年（1884年）1月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1872-shinagawa-yokohama-rail",
          "ev-1894-shinagawa-seinan-sen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「日本鉄道会社と品川線の建設」103〜107頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1909-yamanote-denka",
        "name": "山手線が電化され、品川から電車が走り始める",
        "summary": "明治42年12月16日、山手線・豊島線が電化され、烏森・品川・渋谷・新宿・池袋・田端・上野の間で電車の運転が始まった。",
        "description": "区史によれば、明治39年10月の鉄道国有化に続いて、明治42年12月16日から山手線・豊島線が電化され、烏森（現在の新橋）・品川・渋谷・新宿・池袋・田端・上野の間で電車の運転が始まった。山手線は大正3年12月27日に旅客列車を廃止して電車と貨物列車用となり、翌大正4年2月には品川・大崎間に電車専用線が設けられた。大正7年12月20日には大崎・恵比寿間にも電車専用線が開通し、あわせて品川・大崎間が4線となった。",
        "year": 1909,
        "yearEnd": null,
        "yearText": "明治42年（1909年）12月16日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1884-shinagawa-sen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 3 鉄道の発展と陸上輸送の変化「東京周辺における院線電車の運転」347〜349頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1919-sonoike-sogi",
        "name": "大崎町の園池製作所で争議が起こる",
        "summary": "大正8年から10年にかけて、大崎町の株式会社園池製作所で世間の注目を集める争議が続いた。",
        "description": "区史によれば、大正8年から大正10年にかけて、大崎町の株式会社園池製作所で世間の注目を集める争議が起こった。当初60名前後だった労働組合の大崎支部会員は、要求の獲得を境に6月36名、7月69名と急増し、やがて園池製作所については全職工が加盟する状態になった。支部は渋谷・大崎・麻布・三田方面まで出かけて「労働問題早わかり」「工場法釈議」などのパンフレットを売り、資金集めと組織拡張の宣伝を行ったという。",
        "year": 1919,
        "yearEnd": 1921,
        "yearText": "大正8年（1919年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1913-meidensha-osaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編「大正期の園池製作所争議」404〜407頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1934-nippon-sanso-closed",
        "name": "日本酸素の大崎工場が廃止される",
        "summary": "昭和9年8月11日限りで大崎工場が廃止され、機械器具は亀戸・蒲田・広島の各工場へ移された。",
        "description": "区史によれば、大崎工場の設備が古くなって能率が落ちていたため、保土ケ谷曹達の製造する液体酸素を購入して蒸発器で気化充填する方式に切り替えることとし、昭和7年11月2日にその設備を完成させた。しかし見込みどおりの生産単価の低下を実現できず、経営合理化のために昭和9年8月11日限りで大崎工場を廃止し、機械器具類は東京市内の亀戸・蒲田、さらに広島の各工場へ移している。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）8月11日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1917-nsk-osaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「日本精工・園池製作所・荏原製作所の動向」540〜541頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1934-sankyo-rc",
        "name": "三共品川工場に鉄筋コンクリートの工場が建つ",
        "summary": "昭和4年から7年にかけて鉄筋コンクリート3階建の工場4棟が着工され、昭和9年に完成した。",
        "description": "区史によれば、三共の品川工場は関東大震災でほとんど火災をまぬがれ、翌大正13年9月には倍額増資を行った。高峰譲吉が没したのちも品川工場に細菌部門を新設し、昭和4年から7年にかけて鉄筋コンクリート3階建の工場4棟を新築して、昭和9年に完成させている。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1908-sankyo-shinagawa",
          "ev-1914-sankyo-bakelite",
          "ev-1937-takamine-kenkyujo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「昭和期における化学工業」544〜545頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1946-oi-kojo-postwar",
        "name": "戦後の大井工場が、車両の荒廃のなかで修理に追われる",
        "summary": "戦災で国電の多くが傷み、大井工場は昭和21年6月から24年4月まで修理作業の一部を府中刑務所の受刑者に委託した。",
        "description": "区史によれば、戦前に1,564両あった国電のうち311両が戦災で不良車となり、昭和21年4月の時点で稼働できるのは978両にとどまった。残る車両も進駐軍に徴発され、白いペンキの帯に ALLIED FORCE SECTION と書かれた専用車が、すし詰めの故障だらけの車両に連結されていたという。急場をしのぐため、大井工場では昭和21年6月から昭和24年4月までのあいだ、修理作業の一部を府中刑務所の受刑者に委託したこともあった。",
        "year": 1946,
        "yearEnd": 1949,
        "yearText": "昭和21年（1946年）6月",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "transport",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1915-oi-kojo",
          "ev-1954-oi-kojo-keikinzoku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「国鉄大井工場の苦闘」870〜872頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1971-xmas-bulb-decline",
        "name": "クリスマス電球の工場が激減する",
        "summary": "昭和43年ごろから採算が合わず倒産や転廃業が相次ぎ、昭和46年には組合加盟の工場が品川区で40工場まで減った。",
        "description": "区史によれば、大正中期に東京電気大井工場と関わって区内に始まったクリスマス用電球の製造は、昭和43年ごろから小工場で採算がとれなくなり、倒産や転廃業をする業者が相次いだ。組合に加盟する工場は昭和46年には全国で67工場、品川区では40工場にまで減っている。",
        "year": 1971,
        "yearEnd": null,
        "yearText": "昭和46年（1971年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1912-tokyo-denki-oi",
          "ev-1960-minamishinagawa-supermarket"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「苦況に立つクリスマス電球工業」931〜933頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1970-soon-higaisha-no-kai",
        "name": "旗の台で「騒音被害者の会」が結成される",
        "summary": "昭和45年6月、区内旗の台の住民が、中小の町工場の騒音に悩む人たちを集めて「騒音被害者の会」を結成した。",
        "description": "区史によれば、昭和45年6月、区内旗の台三丁目の住民が、中小の町工場の騒音に悩み苦しむ人たちが弱い個人の力を結集して市民運動を盛り上げ、行政機関に騒音規制の強化を働きかけることを目的として「騒音被害者の会」を結成した。向かいの工場から工場移転の約束を取りつけた経緯は、昭和45年8月28日の読売新聞でも報じられている。工場と住宅が混じり合って建つ荏原地区のありようが、公害として表面化した例にあたる。",
        "year": 1970,
        "yearEnd": null,
        "yearText": "昭和45年（1970年）6月",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「工場騒音」1018〜1021頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1963-hatanodai-koka",
        "name": "旗の台駅付近が高架になり、踏切が除かれる",
        "summary": "昭和38年から翌年にかけて旗の台駅付近800メートルが高架となり、踏切4か所が除却された。",
        "description": "区史によれば、昭和29年から32年にかけて東京急行電鉄の中延駅付近で第二京浜国道との立体交差工事が行われ、続いて昭和38年から翌39年にかけて旗の台駅付近の800メートルが高架となって踏切4か所が除却された。昭和49年2月の時点では、京浜急行電鉄本線の北品川・青物横丁間で高架工事が進められており、線路すれすれに人家が密集し、およそ100メートルに1か所の踏切がある危険な区間の解消が見込まれていた。",
        "year": 1963,
        "yearEnd": 1964,
        "yearText": "昭和38年（1963年）",
        "era": "showa-post",
        "areas": [
          "ebara"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1951-hatanodai-eki",
          "ev-1954-tetsudo-tairitsu-kosa",
          "ev-1989-ikegami-line-rittai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「進展する鉄道の高架工事」977〜978頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-jomon-irukibashi",
        "name": "居木橋に貝塚を伴う縄文前期の集落が営まれる",
        "summary": "大崎から西品川にかけて、4か所の小貝塚とそれに結びつく集落からなる遺跡が残る。縄文時代前期の後半にあたる。",
        "description": "区史によれば、居木橋貝塚は大崎2丁目6番地を中心に7番地へ及び、さらに3丁目14番地、西品川3丁目5〜6番地の範囲に存在していた。A・B・C・Dの4か所の小貝塚と、それに結びついていたとみられる集落から成る。貝塚を作る貝はハイガイ・サルボウ・シオフキが多く、ハマグリやアサリなど計19種が見られた。A貝塚からはシカ、B貝塚からはタイも出ている。土器は諸磯A式・B式を主とし、下層からは早期の田戸下層式などの破片も見つかっており、遺跡の時期はおおむね前期の後半に位置づけられる。食料は貝類を主体とし、狩猟と漁撈も行われていたが、規模は大きくなかったと区史は述べている。",
        "year": null,
        "yearEnd": null,
        "yearText": "縄文時代前期の後半",
        "era": "genshi",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「居木橋貝塚」128〜135頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1904-irukibashi-shokai",
        "name": "居木橋貝塚が学界に紹介される",
        "summary": "明治37年、江見忠功が『東京人類学会雑誌』の「石器時代遺物発見地名表」で居木橋貝塚を紹介した。",
        "description": "区史によれば、居木橋貝塚は明治37年に江見忠功によって「石器時代遺物発見地名表」（『東京人類学会雑誌』19-218）で紹介された。その後も部分的な発掘が試みられたことがあり、昭和13年12月刊の『貝塚』三にも記事がある。明治年間から学界に知られていたため多くの研究者が訪れ、表面採集による調査がかなり行われたが、その報告はほとんど発表されなかったと区史は記す。",
        "year": 1904,
        "yearEnd": null,
        "yearText": "明治37年（1904年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-jomon-irukibashi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「居木橋貝塚」128〜135頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1953-irukibashi-hakkutsu",
        "name": "居木橋貝塚が発掘され、竪穴住居跡が見つかる",
        "summary": "昭和28年、立正大学考古学研究室の指導で立正高校考古学研究会が発掘し、大崎2丁目6番地で竪穴住居跡1軒が見つかった。",
        "description": "区史によれば、昭和28年に立正大学考古学研究室の指導のもと立正高校考古学研究会が居木橋貝塚を発掘し、大崎2丁目6番地で竪穴住居跡が1軒見つかった。住居跡は半円半方形で東西5メートル、南北5.5メートル、ローム層を約30センチ掘りくぼめて床面とし、中央の北寄りに素掘りの炉があった。竪穴を覆う貝層からは前期後半の諸磯A式・B式土器が見られ、そこから竪穴の時期が前期の後半と判断されている。このときあわせて行われた分布調査によって、貝塚の分布状態がはじめて把握された。当時すでに付近は家屋が密集しており、調査できたのは民家の庭の一部にとどまったという。",
        "year": 1953,
        "yearEnd": null,
        "yearText": "昭和28年（1953年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-jomon-irukibashi",
          "ev-1904-irukibashi-shokai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「居木橋貝塚」128〜135頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-jomon-kaigansen",
        "name": "縄文前期、東京湾の海水が目黒川の谷に入りこんでいた",
        "summary": "上大崎から北品川にかけて点在する前期の貝塚の位置から、当時の海岸線が目黒川の谷まで達していたことが分かる。",
        "description": "区史によれば、居木橋貝塚と時を同じくして、目黒川の谷を隔てた対岸にも集落が営まれていた。上大崎から東五反田、北品川にかけてかなりの遺跡が点在し、貝塚を伴うものが上大崎3丁目と北品川5丁目にそれぞれ1か所あった。ほかに上大崎3丁目一帯、東五反田3丁目の宝塔寺付近、清泉女子大学の敷地内、北品川5丁目付近にも遺跡があり、その多くは前期に属する小規模なものだった。こうした前期の貝塚の存在から、当時は東京湾の海水が目黒川の谷に入りこんでいたことが明らかであり、後期になって海岸線が後退していったことが知られる、と区史は述べている。",
        "year": null,
        "yearEnd": null,
        "yearText": "縄文時代前期",
        "era": "genshi",
        "areas": [
          "osaki",
          "shinagawa"
        ],
        "categories": [
          "site",
          "nature"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-jomon-irukibashi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「上大崎と御殿山の貝塚」135〜136頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1877-omori-kaizuka",
        "name": "モースが大森貝塚を発掘する",
        "summary": "明治10年、エドワード・シルヴェスター・モースが大森貝塚を発掘した。日本考古学の発祥の地とされる。",
        "description": "区史は、大森貝塚が明治10年にエドワード・シルヴェスター・モースによって発掘され、日本考古学の発祥の地となったと記す。発掘の報告書は明治12年に東京大学理学部紀要第1巻として『SHELL MOUNDS OF OMORI』が刊行され、同じ年に矢田部良吉の訳で『大森介墟古物編』（理科会粋 第一帙上冊）として訳出された。",
        "year": 1877,
        "yearEnd": null,
        "yearText": "明治10年（1877年）",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-morse"],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「大森貝塚」138〜145頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1929-omori-hi",
        "name": "大森貝塚の記念碑が建てられる",
        "summary": "昭和4年11月4日と昭和5年4月13日に、それぞれ別の場所で記念碑の除幕式が行われた。",
        "description": "区史によれば、大森貝塚の記念碑は2基ある。1基は昭和4年11月4日に除幕式が行われたもので、殿村平右衛門氏の庭前にあたる。東京日日新聞（現在の毎日新聞）社長の本山彦一が発起人となり、岩川友太郎・石川千代松・大山柏・小金井良精・佐々木忠次郎・富岡恒次郎・杉山寿栄男らの学者が賛成人として碑面に名を連ねている。もう1基は昭和5年4月13日に除幕式が行われ、臼井米二郎氏邸の一隅にある。",
        "year": 1929,
        "yearEnd": 1930,
        "yearText": "昭和4年（1929年）11月4日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1877-omori-kaizuka"],
        "relatedPeople": ["pe-morse", "pe-motoyama-hikoichi"],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「大森貝塚」138〜145頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-jomon-tachiaigawa-kaizuka",
        "name": "立会川の谷の両岸に5つの貝塚が営まれる",
        "summary": "権現台・仙台坂・立会川・西光寺・大森の5つの貝塚が、標高10メートル以下の海に面した場所に並ぶ。縄文時代後期のもの。",
        "description": "区史によれば、権現台・仙台坂・立会川・西光寺・大森の5つの貝塚は、いずれも標高10メートル以下、おおむね8〜6メートルの地点にある。立会川の谷をはさんで北（左）岸に権現台・仙台坂・立会川の3貝塚が、南（右）岸に西光寺貝塚があり、それと少し離れて大森貝塚が位置する。いずれも塩水の貝を主とする貝塚で、東京湾に直面して作られたことが明らかであり、貝の生息条件からは、遠浅の砂浜にところどころ岩礁が散在する海辺が想定される。後期の前半から晩期の初めにかけてこうした自然条件だったと考えられ、晩期に入ると海岸線はさらに後退した。",
        "year": null,
        "yearEnd": null,
        "yearText": "縄文時代後期",
        "era": "genshi",
        "areas": ["oi"],
        "categories": [
          "site",
          "nature"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-jomon-kaigansen",
          "ev-jomon-gongendai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「立会川貝塚」147〜148頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-jomon-saikoji",
        "name": "西光寺の境内に、この地で最も早い時期の貝塚が残る",
        "summary": "大井4丁目22番地の西光寺境内にある小貝塚で、後期初頭の称名寺式土器を出す。大森貝塚に先行する。",
        "description": "区史によれば、西光寺貝塚は大森貝塚の北方およそ800メートル、大井4丁目22番地の西光寺境内にある小貝塚である。後期初頭の称名寺式と呼ばれる土器の小破片を出したことがあり、貝類にはハマグリ・シオフキ・アサリ・カキなどが見られた。大森貝塚に先行する時期のもので、この地における人々の生活のはじまりを示すものだと区史は述べている。",
        "year": null,
        "yearEnd": null,
        "yearText": "縄文時代後期の初頭",
        "era": "genshi",
        "areas": ["oi"],
        "categories": [
          "site",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-jomon-tachiaigawa-kaizuka"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-6840966074"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「西光寺貝塚」145頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1949-sendaizaka-hakkutsu",
        "name": "仙台坂貝塚が発掘される",
        "summary": "昭和24年、学習院史学部考古学班が東大井4丁目2番地の仙台坂貝塚を発掘した。",
        "description": "区史によれば、東大井4丁目2番地にある仙台坂貝塚は縄文時代後期に作られたもので、昭和24年に学習院史学部考古学班によって発掘された。貝塚は全面的に攪乱を受けていたが、部分的に手つかずの箇所が見つかっている。貝類はアサリ・サルボウ・アカガイ・シオフキ・ホタテガイなどが見られ、魚類にタイとスズキがあった。土器の量は多くなかったが後期中葉の加曽利B式が見出され、ほかに土錘と石棒が出土している。",
        "year": 1949,
        "yearEnd": null,
        "yearText": "昭和24年（1949年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-jomon-tachiaigawa-kaizuka"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「仙台坂貝塚」145〜147頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-gongendai-lost",
        "name": "権現台貝塚が切り崩され、国鉄大井工場となる",
        "summary": "広町2丁目にあった権現台貝塚は丘陵ごと切り崩され、跡地は国鉄大井工場になった。出土品も散逸している。",
        "description": "区史によれば、広町2丁目の権現台貝塚は西光寺貝塚が作られた前後から大森貝塚と同じ時期にかけて集落が発展した遺跡だが、早くに失われて状態は明らかでない。明治30年代の後半に江見水蔭らが発掘を行っている（『地中の秘密』）。貝類はサザエ・ツメタガイ・アカニシなど、獣類にイノシシ・シカ・イヌ・ネコが出土したとされ、土器は後期の加曽利B式・安行Ⅰ式・Ⅱ式が多く、土偶・土製獣・土版や石斧、骨製品も知られている。区史は、これらの資料が散逸して見ることができないのを遺憾としている。貝塚は、それをのせる洪積丘陵とともに切り崩され、国鉄大井工場となった地点にあった。",
        "year": null,
        "yearEnd": null,
        "yearText": "明治30年代の後半に発掘、のち消滅",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "site",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-jomon-gongendai",
          "ev-1915-oi-kojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「権現（ごんげん）台貝塚」145頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-yayoi-shinagawa",
        "name": "弥生時代の遺物は、品川区では2例しか見つかっていない",
        "summary": "居木橋貝塚の近くから土器片が1点、東五反田5丁目の旧池田侯爵邸内から土器が1点。区内の弥生の痕跡はこれだけである。",
        "description": "区史によれば、南関東に弥生文化が広がる時期になってようやく品川区にも弥生の遺跡が姿を見せるが、その数はきわめて少ない。大崎2丁目5番地の居木橋貝塚の近くからこの時代の土器片が1点出土したほかは、東五反田5丁目の旧池田侯爵邸内から出た土器1点が知られるのみである。区史は、遺跡が少ない理由として、立地条件が弥生の暮らしに適していなかったことに加えて、遺跡のある場所が後世に開墾され、さらに人家が密集してしまったことも考えなければならないと述べている。",
        "year": null,
        "yearEnd": null,
        "yearText": "弥生時代",
        "era": "genshi",
        "areas": [
          "osaki",
          "shinagawa"
        ],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": ["ev-jomon-irukibashi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（一）原始時代の品川「南関東の弥生文化」154〜157頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-kodai-ebara-gun",
        "name": "品川は武蔵国荏原郡に属し、荏原郷・駅家郷・御田郷にまたがる",
        "summary": "『延喜式』『和名類聚抄』によれば荏原郡は9郷から成り、現在の品川区は荏原郷を中心に駅家郷を含み、御田郷の一部に及んでいた。",
        "description": "区史によれば、武蔵国は『延喜式』で大国とされ21郡を管掌したが、高麗郡は霊亀2年、新羅（新座）郡は天平宝字2年に後から置かれたもので、設置の初めの段階では19郡だったと考えられている。品川はそのうち荏原郡にあり、武蔵国の東南を占めていた。荏原郡は『延喜式』と『和名類聚抄』から、蒲田・田本・満田・荏原・覚志・御田・木田・桜田・駅家の9郷から成っていたことが分かる。ただし9世紀前半のものとされる『和名類聚抄』の高山寺本には駅家郷の記載が見られない。区史は、現在の品川区は荏原郷を中心とし、駅家郷（大井駅）を含み、御田郷の一部に及んでいたと思われる、と述べている。",
        "year": null,
        "yearEnd": null,
        "yearText": "奈良時代〜平安時代",
        "era": "kodai",
        "areas": ["ward"],
        "categories": [
          "admin",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（三）律令制の成立と品川「武蔵国と品川」168〜169頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-kodai-oi-umaya",
        "name": "大井に駅家が置かれる",
        "summary": "『延喜式』兵部省の「諸国駅伝馬」に見える大井の駅家が、荏原郡の駅家郷にあたると考えられている。",
        "description": "区史によれば、荏原郡9郷のうちの駅家郷は、『延喜式』兵部省の「諸国駅伝馬」に見える大井の駅家の所在地と考えられている。駅家郷に比定しうる地で洪積丘陵の脚部付近に立地する遺跡は、大森貝塚から西光寺貝塚にかけての丘陵脚部、および立会川を隔てた仙台坂貝塚から南品川の横穴墓が存在する範囲にかけて見られ、沖積微高地に営まれた遺跡とは性格が異なり、安定した場所を選んだ集落とみてよいと区史は述べている。沖積微高地の一帯は昭和の初めごろまで出水のたびに冠水・浸水することがあり、そうした湿地に囲まれた地に駅が置かれたと考えるのは無理があるという。",
        "year": null,
        "yearEnd": null,
        "yearText": "奈良時代〜平安時代",
        "era": "kodai",
        "areas": ["oi"],
        "categories": [
          "admin",
          "road"
        ],
        "certainty": "estimate",
        "relatedEvents": [
          "ev-kodai-ebara-gun",
          "ev-1983-oikashima-hakken"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（三）律令制の成立と品川「荏原郡の郷と遺跡」170〜175頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-kodai-yokoana",
        "name": "南品川に横穴墓が営まれる",
        "summary": "南品川5丁目261番地の洪積層に作られた横穴墓。副葬品を欠くが、形状から奈良〜平安時代の築造と見られる。",
        "description": "区史によれば、洪積層に作られた南品川（5丁目261番地）の横穴墓は、副葬品など時代をはっきり示す資料を欠くものの、その形状から奈良時代から平安時代にかけての築造と考えられる。この一帯には土師器を伴う小規模な遺跡が散在しており、大森貝塚の隣接地、西光寺貝塚や仙台坂貝塚の付近などに認められ、いずれも洪積丘陵の脚部、沖積地との接点近くに立地している。区史は、こうした遺跡が一部の研究者を除いて調査されてこなかったため分布と性格が明らかでないとしたうえで、散在しているという事実そのものがきわめて重要だと述べている。",
        "year": null,
        "yearEnd": null,
        "yearText": "奈良時代〜平安時代",
        "era": "kodai",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "estimate",
        "relatedEvents": ["ev-kodai-oi-umaya"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（三）律令制の成立と品川「荏原郡の郷と遺跡」170〜175頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-kofun-shinagawa-unclear",
        "name": "古墳時代の品川は、確かな資料がほとんど無い",
        "summary": "区内に確実な古墳や集落跡の資料は認められていない。東大井の丘陵に古墳群があったとされるが明確ではない。",
        "description": "区史は、大化前代から改新のころにかけての品川区の状態は明らかではなく、古墳および集落跡に関する確実な資料は認められていない、と述べる。不確かな知見としては、東大井3丁目から4丁目にかけての洪積丘陵上に若干の古墳群が存在していたといわれるが明確ではなく、大井4丁目の西光寺墓地から須恵器が1片採集されたことがあるものの、その出土遺跡の性格は不明である。ただし当時の品川区が無人の荒野だったわけではなく、北の港区芝の丸山古墳群、西の大田区田園調布の荏原古墳群はいずれも前方後円墳を中心とする古墳群で、その付近にはかなり大規模な集落が営まれていたと察せられる。それらと関わる小規模な集落の存在は想定できるが、資料が見つかっていないため具体的な様相は示せない、と区史は記している。",
        "year": null,
        "yearEnd": null,
        "yearText": "古墳時代",
        "era": "kodai",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": ["ev-kodai-ebara-gun"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "二 原始・古代編（二）大化前代の品川「品川区の状態」164〜166頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1184-shinagawa-go",
        "name": "源頼朝が品川清実に品川郷の雑公事を免除する",
        "summary": "元暦元年8月の免除で、史料にあらわれる「品川郷」の最も古い例となる。品川が国衙領であったことを示す。",
        "description": "区史によれば、元暦元年8月に源頼朝が品川清実に品川郷の雑公事を免除した（田代文書）。これができたのは、同じ年の6月に頼朝が武蔵国の知行国主となり、平賀義信を武蔵守に任命して、武蔵国の国務を執り行い国衙領を支配する権限を朝廷から与えられていたことが前提にある。つまり品川郷は頼朝の指揮命令に服すべき国衙領だった。区史が示す品川付近の地名の表でも、これが最も古い記載にあたる。",
        "year": 1184,
        "yearEnd": null,
        "yearText": "元暦元年（1184年）8月",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-minamoto-yoritomo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "三 中世編（一）鎌倉時代の品川「十二世紀の品川」199〜203頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-chusei-kokugaryo",
        "name": "品川は荘園ではなく国衙領だった",
        "summary": "12世紀から15世紀の史料に荘園の名はまったく現れず、郷・村・保だけが見える。区域の歴史を方向づけた事実である。",
        "description": "区史によれば、12世紀の土地と農民は国衙領か荘園かのどちらかに属したが、品川・大田区域の地名を12世紀から15世紀にわたって並べると、荘園の名はまったく現れず、律令制の郷から生まれた郷や村、国衙領の一種である「保」を構成する郷ばかりである。『新編武蔵風土記稿』は荏原郡西部に萱苅荘という荘園があったと伝えるが、確証はない。むしろ「畠山系図」「秩父系図」が、武蔵国留守所総検校職である秩父重綱の弟で12世紀前半に実在が推定される基家を「河崎冠者」といい「荏原郡を知行」したと書いていることから、基家が荏原郡の郡司職かそれに類する権限をもっていたと考えられ、荏原郡は国衙領だったことになる。なお六郷保は、律令郷制の蒲田郷の内部に生まれた大森・永富・蒲田・六郷本郷・原・堤の各郷の総称だったらしい。",
        "year": null,
        "yearEnd": null,
        "yearText": "12世紀〜15世紀",
        "era": "chusei",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1184-shinagawa-go",
          "ev-kodai-ebara-gun"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "三 中世編（一）鎌倉時代の品川「十二世紀の品川」199〜203頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1223-kiriimura",
        "name": "史料に「南品川郷桐井村」があらわれる",
        "summary": "貞応2年の田代文書に見える。品川が南北に分かれていたことと、桐ケ谷にあたる村の名が確かめられる最も古い例。",
        "description": "区史が示す品川付近の地名の表によれば、貞応2年の田代文書に「南品川郷桐井村」が見える。元暦元年の「品川郷」、元久元年の「荏原郡大社永富両郷」に続く古い記載で、この時期にはすでに品川が南北に分かれて呼ばれていたことが分かる。表にはこのほか、永享8年と享徳2年の「荏原郡南品河郷」（妙国寺文書）、寛正4年の「荏原郡大井郷」（大井鹿島神社の鰐口銘文）、寛正6年の「南品川郷」（妙国寺文書）などが並ぶ。",
        "year": 1223,
        "yearEnd": null,
        "yearText": "貞応2年（1223年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": ["placename"],
        "certainty": "fact",
        "relatedEvents": ["ev-1184-shinagawa-go"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "三 中世編（一）鎌倉時代の品川「十二世紀の品川」199〜203頁（第10表 品川付近の地名呼称）"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-chusei-oishi-shutsuji",
        "name": "品川周辺を支配した大井氏は、紀姓を本姓とする",
        "summary": "大井という姓は、律令制下の駅家郷＝大井郷の後身である中世の大井郷に由来する。本姓は関東では珍しい紀氏。",
        "description": "区史によれば、12世紀になって品川とその周辺の国衙領を支配した領主が大井氏一族である。大井という姓は、律令制下の駅家郷＝大井郷の後身にあたる中世の大井郷に由来する。本姓は関東地方では珍しい紀姓で、紀氏は武内宿袮を祖と伝える古代の名族であり、平安時代には紀長谷雄、『土佐日記』の紀貫之、古今和歌集の撰者である紀友則などを出した。南北朝時代に編まれた『尊卑分脈』所収の「紀氏系図」によれば、大井氏は紀淑人の兄弟である淑信から出ている。",
        "year": null,
        "yearEnd": null,
        "yearText": "12世紀",
        "era": "chusei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "placename"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "鹿児島県姶良郡加治木町の大井実澄氏が所蔵する「大井系図」は、大井氏を国守〜親直の系とするが、『尊卑分脈』所収の「紀氏系図」は長谷雄〜守澄の系とし、12世紀なかばにほぼ実在が確実な大井実直の親について両者は決定的に異なる。区史は、「大井系図」が鎌倉時代末までで中断したうえ16世紀なかばから書き継がれている体裁から、薩摩大井氏の系譜が不確かになった時期に既存の紀氏系図へ付会して成立したものと見て、「紀氏系図」の方が信頼できるとしている。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "三 中世編（一）鎌倉時代の品川「大井氏の出自」203〜205頁"
          }
        ],
        "relatedEvents": [
          "ev-kodai-oi-umaya",
          "ev-chusei-kokugaryo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "三 中世編（一）鎌倉時代の品川「大井氏の出自」203〜205頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1694-kitashinagawa-fire",
        "name": "北品川から出火し、東海寺などが類焼する",
        "summary": "元禄7年4月29日、北品川から出た火が東海寺などに燃え移った。",
        "description": "区史の「近世品川周辺災害年表」によれば、元禄7年4月29日に北品川より出火し、東海寺などが類焼した。年表は『東京市史稿 災害篇』を底本とし、『武江年表』ほかの諸本で補ったものである。",
        "year": 1694,
        "yearEnd": null,
        "yearText": "元禄7年（1694年）4月29日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "temple"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の災害年表は、この項を「元禄7（一七九四）4・29」と記すが、元禄7年は1694年であり、1794年は寛政6年にあたる。前後の項が元禄8年（1695年）、元禄13年（1700年）と並んでいることからも、西暦の側の誤記と判断した。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "relatedEvents": ["ev-1638-tokaiji"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1702-goten-fire",
        "name": "品川御殿が焼け、以後再建されない",
        "summary": "元禄15年2月11日の大火で品川御殿が焼失し、天妙国寺の五重塔・仁王門とともに再建されなかった。",
        "description": "区史の災害年表によれば、元禄15年2月11日、四谷の新宿太宗寺の裏手の百姓家から出た火が強風にあおられ、青山から麻布御殿へ、さらに品川御殿へ燃え移って品川宿で鎮まった。『武江年表』はこのとき麻布御殿・品川御殿・妙国寺の五重塔と仁王門が焼亡し、妙国寺の塔と品川御殿はその後再建されなかったと記す。『当代記』は、品川新町口から鮫洲まで15町が焼け、囲と天王、東海寺の本堂と山門が残り、妙国寺・海晏寺ほかの寺々は残らず焼けたと伝える。",
        "year": 1702,
        "yearEnd": null,
        "yearText": "元禄15年（1702年）2月11日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1702-gojunoto-fire",
          "ev-1633-goten-umazoroe",
          "ev-1685-goten-shuzen",
          "ev-1845-goten-ato-meisaicho"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-11e5d5f153"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1703-genroku-jishin",
        "name": "元禄地震の津波が品川の海岸を襲う",
        "summary": "元禄16年11月22日の大地震で南関東一帯の死者は15,200人余。品川海岸の被害は甚大で、余震は12月まで続いた。",
        "description": "区史の災害年表によれば、元禄16年11月22日の大地震は府内外の被害が甚大で、南関東一帯の死者は15,200人余に及び、津波が各所を襲って品川海岸の被害も甚大だった。余震は12月まで続いている。『月堂見聞集』には「品川海手より南浦波打上げ、品川より川崎の間地破申候」とあり、海側から波が打ち上げ、品川から川崎の間で地割れが起きたことが伝えられる。なお年表には、その前年の元禄16年2月に、たび重なる類焼に対する救済として品川駅へ3,371両が貸し付けられたことも記されている。",
        "year": 1703,
        "yearEnd": null,
        "yearText": "元禄16年（1703年）11月22日",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1707-hoei-funka",
        "name": "富士山が噴火し、品川にも降灰が続く",
        "summary": "宝永4年11月20日の噴火で、府内外では27日まで降灰が続いた。このとき宝永山ができた。",
        "description": "区史の災害年表によれば、宝永4年11月20日に富士山が噴火し、府内外では27日まで降灰が続いた。このとき宝永山ができている。同じ年の8月19日には大風雨があり、高潮によって品川海岸が浸水した。年表には、寛永3年と元禄13年にも富士山の大爆発があって江戸府内に降灰があったと記されている。",
        "year": 1707,
        "yearEnd": null,
        "yearText": "宝永4年（1707年）11月20日",
        "era": "kinsei",
        "areas": ["ward"],
        "categories": [
          "war",
          "nature"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1728-kyoho-kozui",
        "name": "享保の洪水で、東海寺の本堂まで水が上がる",
        "summary": "享保13年9月2日の大洪水で、目黒から品川・鈴ヶ森・品川宿・高輪まで水の高さが五尺ほどに達した。",
        "description": "区史の災害年表によれば、享保13年9月2日の大洪水では、目黒から品川・鈴ヶ森・品川宿・高輪・芝増上寺門前まで水の高さが五尺ほどに達したと『月堂見聞集』が伝える。『江戸満水記』は「品川辺大水にて、東海寺内など入口角野寿軒住宅水、五尺程上れり、本堂へも方丈へも水上り候」と記し、東海寺では入口の住宅で五尺ほど水が上がり、本堂にも方丈にも水が入ったことが分かる。",
        "year": 1728,
        "yearEnd": null,
        "yearText": "享保13年（1728年）9月2日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1638-tokaiji"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1772-gyoninzaka-fire",
        "name": "目黒行人坂の大火が大崎を通って広がる",
        "summary": "安永元年2月29日、目黒行人坂から出た火が大崎永峯通りを経て府内の大火となり、焼死者が多数出た。",
        "description": "区史の災害年表によれば、安永元年2月29日、西南の大風のなか目黒の行人坂から出火し、大崎永峯通りを経て府内の大火となって焼死者が多数出た。江戸三大火の一つに数えられる火事が、区域を通って広がったことになる。",
        "year": 1772,
        "yearEnd": null,
        "yearText": "安永元年（1772年）2月29日",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1773-ekibyo",
        "name": "疾病が流行し、品川歩行新宿で800人が亡くなる",
        "summary": "安永2年3月からの流行で、5月までに府内の死者は19万人、品川歩行新宿のうちで800人が死亡した。",
        "description": "区史の災害年表によれば、安永2年3月に疾病が流行し、5月までに府内の死者は19万人に達した。そのうち品川歩行新宿で800人が亡くなっている。歩行新宿は享保7年に加宿として認められ、品川三宿の一つとなった町である。",
        "year": 1773,
        "yearEnd": null,
        "yearText": "安永2年（1773年）3月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1722-kachishinshuku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1783-asama-kouhai",
        "name": "浅間山の噴火で、昼も夜のように暗くなる",
        "summary": "天明3年7月6日からの噴火で、江戸では夕方から鳴動が始まり、翌日は天が暗く夜のようになり、降灰が竹木の枝に雪のように積もった。",
        "description": "区史の災害年表によれば、天明3年7月6日に信州の浅間山が噴火し、江戸では夕六ツ時半ごろから西北の方角が鳴動しはじめ、翌7日はいっそう激しくなった。天は暗くなって夜のようになり、6日の夜からは降灰がおびただしく、竹木の枝に積もった雪のようであったという。なお同じ年の3月23日には南品川宿字馬場町から出火し、海雲寺とその門前が類焼している。",
        "year": 1783,
        "yearEnd": null,
        "yearText": "天明3年（1783年）7月6日",
        "era": "kinsei",
        "areas": ["ward"],
        "categories": [
          "war",
          "nature"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1707-hoei-funka"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1787-uchikowashi",
        "name": "品川で打ちこわしが起こる",
        "summary": "天明7年5月、米穀の不足から各所で打ちこわしが起き、5月23日には品川でも起こって29日まで続いた。",
        "description": "区史の災害年表によれば、天明7年は5月の初めから府内の米穀が不足し、20日から各所で打ちこわしが起きた。5月23日には品川でも打ちこわしがあり、29日まで続いている。前年の天明6年7月には、12日の朝四ツ時ごろから大雨が降り出して16日の夜まで降り続き、目黒川が氾濫して品川は一面の水となり、府内外で橋が数知れず流された。",
        "year": 1787,
        "yearEnd": null,
        "yearText": "天明7年（1787年）5月23日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1791-tsunami",
        "name": "大津波で品川・大井の人家が多く壊れる",
        "summary": "寛政3年8月6日の大暴風雨にともなう大津波で、江戸・品川・大井・大森・高輪・芝浦・築地のあたりの人家が多く破損した。",
        "description": "区史の災害年表によれば、寛政3年8月6日の大暴風雨にともない、江戸・品川・大井・大森・高輪・芝浦・築地のあたりが大津波に襲われ、人家が多く破損したと『見聞雑録』が伝える。年表には、寛延2年8月13日の大風雨で南品川の貴船明神門前の建家8軒と土蔵5か所が流失したこと、享保20年の大風雨で南品川本宿・猟師町が大きく波欠けし品川・大井あたりの護岸石垣が崩れたことなども記されている。",
        "year": 1791,
        "yearEnd": null,
        "yearText": "寛政3年（1791年）8月6日",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1865-tsunami-kuyoto"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（七）災害「近世品川周辺災害年表」1116〜1124頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1853-daiba-start",
        "name": "品川台場の建設が始まる",
        "summary": "嘉永6年8月、ペリーの米艦が去って2か月後に、御台場の具体的な建設事業が始まった。",
        "description": "区史によれば、米艦が去って2か月後の嘉永6年8月に、御台場の具体的な建設事業が始まった。品川沖に砲台を築いて江戸湾の防備を固めようとするもので、区域の海岸の姿を大きく変えることになった。",
        "year": 1853,
        "yearEnd": null,
        "yearText": "嘉永6年（1853年）8月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1854-daiba",
          "ev-1854-gotenyama"
        ],
        "relatedPeople": ["pe-egawa-tarozaemon"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（八）幕末の品川「品川台場の建設開始」1133〜1135頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1860-ijinkan-opposition",
        "name": "御殿山の異人館計画に、品川三宿が反対する",
        "summary": "万延元年の外国人旅館の建築案に対し、南北両宿と新宿の三宿が寄り合って免除を願い出て、計画はいったん中止された。",
        "description": "区史によれば、御殿山には万延元年に異人館（外国旅館）を建てる案が出されていた。『外国貿易場所開港見聞記』には、品川御殿山から大日山にかけて1万5千坪が外国人旅館の用地として検分されたため、宿方が難儀するとして南北両宿と新宿の三宿が寄り合い、三宿それぞれ百姓代2人ずつを立てて代官から老中まで免除を願い出たところ、追って沙汰するとの仰せのままその後の沙汰がなかった、と記されている。地元の強い反対運動によって、いったんは中止された場所だった。",
        "year": 1860,
        "yearEnd": null,
        "yearText": "万延元年（1860年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（八）幕末の品川「御殿山の異人館」1163〜1164頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1861-gotenyama-kensetsu",
        "name": "御殿山で外国公使館の建設が始まる",
        "summary": "文久元年11月17日、地元の反対を押し切って、品川三宿請け負いの形で数千人の人足を動員した地ならしが始まった。",
        "description": "区史によれば、結局は地元の反対も押し切られ、文久元年11月17日から幕府の御普請奉行立ち会いのもと、品川三宿が請け負う形で畔鍬人足（土木方の人夫）数千人を動員して地ならしが行われ、ミニストル居館の建築作業が始まった。",
        "year": 1861,
        "yearEnd": null,
        "yearText": "文久元年（1861年）11月17日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1860-ijinkan-opposition",
          "ev-1861-gotenyama-koshikan-kettei",
          "ev-1661-gotenyama-sakura"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（八）幕末の品川「御殿山の異人館」1163〜1164頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1862-gotenyama-yakiuchi",
        "name": "高杉晋作らが御殿山の英国公使館を焼き打ちする",
        "summary": "文久2年12月、長州藩士ら13名が、ほぼ落成していた御殿山の英国公使館に焼弾を投じて火を放った。",
        "description": "区史によれば、建物の使用をめぐる交渉の最中、長州藩士の高杉晋作（谷梅助の変名）・久坂玄瑞・井上馨（志道聞多の変名）・伊藤博文（伊藤俊輔）ら同志13名によって英国公使館の焼打事件が起こった。発端は、薩摩藩が生麦で攘夷の実を挙げているのに長州藩は公武合体を説くばかりだという不満で、まず外国公使の襲撃を企てたものの世子の説諭で中止となり、その償いとして御殿山の公使館を焼くことが高杉の発議で決まった。一同は品川の妓楼「土蔵相模」に集まって焼弾を携え、乾濠を渡り柵を越えて本館に入り、火を放った。公使館はほぼ落成していたが外国人はまだ一人も移り住んでいなかった。なお区史の本文はこの事件を12月13日とし、引用する『井上伯伝』は12月12日を期して決行したと記している。解説シートは、実行した13名を吉田松陰の教えを受けた20代前半の長州の若い藩士とし、久坂玄瑞が文久2年8月に長州藩主父子へ呈した献策書『廻瀾条議』の中で、御殿山の外国公使館の取り除きを主張していたと書く。",
        "year": 1862,
        "yearEnd": null,
        "yearText": "文久2年（1862年）12月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、焼き討ちを文久2年12月12日の夜のこととし、高杉晋作・久坂玄瑞らが品川宿の食売旅籠屋の相模屋（土蔵相模）に集合して実行したと書く。この項目の本文は、区史が12月13日とすることを記している。",
            "ref": "sgw-rekishikan-kaisetsu-23",
            "locator": "2頁「長州藩士の英国公使館焼き討ち」"
          },
          {
            "claim": "品川歴史館の解説シートは、御殿山の公使館の焼き討ちを、久坂玄瑞が文久2年8月の『廻瀾条議』ですでに主張していたことと結びつけて書く。この項目の本文は、区史に従い、高杉晋作の発議で決まったとしている。",
            "ref": "sgw-rekishikan-kaisetsu-23",
            "locator": "2頁「長州藩士の英国公使館焼き討ち」"
          }
        ],
        "relatedEvents": ["ev-1861-gotenyama-kensetsu"],
        "relatedPeople": ["pe-ito-hirobumi", "pe-takasugi-shinsaku", "pe-kusaka-genzui", "pe-inoue-kaoru"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（八）幕末の品川「5 英国公使館焼打事件」1165〜1168頁"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-23",
            "locator": "2頁「長州藩士の英国公使館焼き討ち」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1866-shinagawa-fire",
        "name": "品川三宿で千軒近くが焼ける",
        "summary": "慶応2年12月27日、歩行新宿の湯屋から出た火で、歩行新宿・北品川宿・南品川宿あわせて千軒近くが焼失した。",
        "description": "区史によれば、品川宿は慶応2年12月27日、歩行新宿の湯屋からの出火で、歩行新宿・北品川宿・南品川宿あわせて千軒近くが焼失するという打撃を受けた。ようやく復興したところへ、翌慶応3年12月25日には脱走した浪士たちが品川宿を通る際に所々へ放火し、立ち騒ぐ者は斬り捨てると言って押し歩いたため、南品川の旅籠屋では恐れて家財道具なども残らず焼失してしまったと、慶応4年正月に差し出した書上げが伝えている。",
        "year": 1866,
        "yearEnd": 1867,
        "yearText": "慶応2年（1866年）12月27日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（八）幕末の品川「品川宿の焼失」1183〜1185頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1868-kanmon",
        "name": "品川宿に関門が設けられる",
        "summary": "慶応3年12月26日の布告を受け、慶応4年1月11日に品川の関門ができたといわれる。",
        "description": "区史によれば、慶応3年12月26日の布告は、市中と在方の取り締まりのため、当分のあいだ品川宿・内藤新宿・板橋宿・千住宿・岩淵宿へ関門を建てること、関門と見張所などはできるだけ手軽に早々に普請するよう命じていた。工事は翌年までかかり、実際に品川に関門ができたのは慶応4年1月11日といわれている。警備にかかる費用については、慶応4年正月のものが『品川区史 史料編 近世の部』に収められている。",
        "year": 1868,
        "yearEnd": null,
        "yearText": "慶応4年（1868年）1月11日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1866-shinagawa-fire"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（八）幕末の品川「関門の設置」1185〜1186頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1438-myokokuji-kishin",
        "name": "妙国寺への寺領寄進状から、中世の街道の位置が分かる",
        "summary": "永享10年の憲泰の寄進状は、寺地の西に大道が通り東は海であったと記す。近世の東海道より西を通っていたことになる。",
        "description": "区史によれば、永享10年の憲泰による妙国寺宛ての寺領寄進状には、寺地の西に大道が通り、東は海であったと記されている。したがって中世の街道は近世の東海道の道筋ではなく、現在の京浜急行電鉄が通っているあたりではなかったかと推測される。品川神社・荏原神社・海晏寺などの所在からもそう考えられる、と区史は述べている。江戸時代に書かれたものは、御殿山下から品川宿までの一帯はすべて海浜の洲で、古い街道は西から矢口村・新井宿を経て大井村のうちの権現台あたりを通り、居木橋の一町ほど下で目黒川を渡って下高輪へ通じていたとする。",
        "year": 1438,
        "yearEnd": null,
        "yearText": "永享10年（1438年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "road",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1184-shinagawa-go"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「品川宿の設置」593〜595頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1524-ujitsuna-seisatsu",
        "name": "北条氏綱が妙国寺に制札を建てる",
        "summary": "大永4年のこと。『新編武蔵風土記稿』はこれを根拠に近世の街道が大永以前から通っていたとするが、区史は制札だけでは道筋を判定できないとする。",
        "description": "区史によれば、大永4年に北条氏綱が妙国寺へ制札を建てた。『新編武蔵風土記稿』はこれをもって、大永以前から近世の街道を通行していたとするが、区史は妙国寺の制札だけで道筋を判定することはできないだろう、と慎重な見方を示している。妙国寺は早くから品川の中心にあった大寺で、小田原北条氏の時代にはすでに品川が宿場の形態を整えており、品川宿が南北に分かれていたことも戦国時代からのことである。",
        "year": 1524,
        "yearEnd": null,
        "yearText": "大永4年（1524年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1438-myokokuji-kishin"],
        "relatedPeople": ["pe-hojo-ujitsuna"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「品川宿の設置」593〜595頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1627-kawasaki-shuku",
        "name": "川崎宿が設けられ、品川宿の継立ての負担が軽くなる",
        "summary": "寛永4年の設置まで、品川宿は保土ヶ谷まで五里を受け持っていた。川崎宿ができて二里半になった。",
        "description": "区史によれば、品川宿ができた当初はまだ川崎宿がなく、品川宿は江戸日本橋の伝馬町と保土ヶ谷宿の中間にあって荷物の運搬の義務を負っていた。日本橋までは二里、保土ヶ谷までは五里の距離がある。旅行者にも不便で、品川・保土ヶ谷の両宿の継立てにも重い負担がかかったため、寛永4年に幕府の命で川崎宿が設けられ、品川からは二里半になった。宿の創置のときの任務は一日に三六疋の馬を提供することで、のちのような人足の負担はなかった。一疋が三〇貫ずつ運ぶとすれば一日の最大運搬量は一、〇八〇貫にあたる。",
        "year": 1627,
        "yearEnd": null,
        "yearText": "寛永4年（1627年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "road",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1601-tenma"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿場の設定」598〜601頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1712-kanmearatamejo",
        "name": "品川宿に貫目改所が置かれる",
        "summary": "正徳2年、過積みの荷物から宿と助郷を守るため、五街道の五宿に貫目改所が設けられた。品川は東海道の首駅として選ばれた。",
        "description": "区史によれば、幕府は宝永4年5月に東海道・中山道・日光道中の幕領の宿々へ宿手代を置いたが効果が上がらず、正徳2年に廃して道中奉行に与力・同心を預けた。新井白石の建議による改革で、この年に五街道の各宿へ街道別の条目を通達し、大名・旗本にも不法な使役をしないよう厳重に注意している。あわせて、過貫目の荷物を運ばせて宿・助郷の人馬を苦しめることが多かったことから、東海道の品川・駿府・草津、中山道の板橋・洗馬の五か宿に貫目改所を設けた。品川が選ばれたのは東海道の首駅でもっとも多くの荷物を送り出す場所だったためである。費用として東海道の三宿には年々金65両が下付されたが、貨幣の改鋳にともない享保4年から32両2分に半減し、文政5年に旧に復した。寛政元年には関東郡代伊奈忠尊の勤役中に、品川宿の貫目改所へ手付・手代のうち1人を出して荷物の貫目を改めさせている。",
        "year": 1712,
        "yearEnd": null,
        "yearText": "正徳2年（1712年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "road",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1601-tenma"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「貫目改所の設置」685〜687頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1694-sukego",
        "name": "品川宿の助郷が定められる",
        "summary": "元禄7年から道中奉行が助郷帳を宿に渡すようになった。品川宿は定助郷16か村・大助郷38か村の計54か村。",
        "description": "区史によれば、元禄7年以降、道中奉行が助郷を指定するときは助郷帳を宿に渡し、助郷の村はその写しを取っておくことが義務づけられた。品川宿の元禄7年のものは残っていないが、のちの記録では定助郷16か村・大助郷38か村の計54か村だったという。その後、享保10年に諸宿の助郷の改編が行われて定助郷と大助郷の別がなくなり、このときの品川宿の助郷は57か村・高1万7,667石となった。",
        "year": 1694,
        "yearEnd": null,
        "yearText": "元禄7年（1694年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "road",
          "admin"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "正徳年間の改定について、『品川町史』は正徳2年に証文高1万7,969石・58か村になったとするが、『新編武蔵風土記稿』は正徳6年（享保元年）の改定で荏原郡49か村・豊島郡12か村の計61か村とし、年も村数も食い違う。区史はこの食い違いをそのまま併記している。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「品川の定助郷」646〜649頁"
          }
        ],
        "relatedEvents": ["ev-1601-tenma"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「品川の定助郷」646〜649頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1771-honjin-fire",
        "name": "本陣が焼け、歩行新宿へ移って営まれる",
        "summary": "明和8年の火災で本陣が焼失。再建の金が足りず、安永2年から10年間、歩行新宿の別家で本陣を営むことになった。",
        "description": "区史によれば、明和8年の火災で品川宿の本陣が焼失し、家作金の拝借を関東郡代に願い出てようやく許可されたところへ、翌年春の目黒行人坂の火事で江戸が大半焼けて材木の値が高騰し、家作金が足りなくなった。そこで安永2年に、本陣の七之丞の親である受栄が歩行新宿に構えていた別家へ建て継ぎをして、10年間そこで本陣を営むことを七之丞と名主・問屋が願い出て、郡代の許可を得ている。",
        "year": 1771,
        "yearEnd": 1773,
        "yearText": "明和8年（1771年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1635-honjin",
          "ev-1772-gyoninzaka-fire",
          "ev-1722-kachishinshuku",
          "ev-1843-shukueki-chosa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「本陣の創設」732〜740頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1811-honjin-fire",
        "name": "本陣が再び類焼し、拝借金で建て直される",
        "summary": "文化8年9月の類焼で本陣は自力で再建できず、代官所から150両を借りて10か年賦で返すことになった。",
        "description": "区史によれば、文化8年9月に品川宿の本陣がまた類焼し、本陣の市郎右衛門は自力で再建することができなかった。しかし品川宿に本陣がなくては差し支えるため、代官所から拝借金150両が貸し付けられ、文化8年から3年据え置き、10か年賦で15両ずつ返済することになった。のちの天保の改革では一般の拝借金が半分に切り捨てられ、民間からの積立金は年賦で下げ渡されることとなり、品川宿では文化度の下げ金106両2分余と、宿方上納金を利殖した分573両3分余の計680両1分余について、下げ金は天保14年から5か年、宿方の差出金は同年から20か年賦で下げ渡すので、宿方で仕法を立てて永続するよう命じられた。",
        "year": 1811,
        "yearEnd": null,
        "yearText": "文化8年（1811年）9月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1771-honjin-fire"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「本陣の創設」732〜740頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1865-sukego-sodo",
        "name": "品川で助郷騒動が起こる",
        "summary": "慶応元年2月のこと。長州征伐で宿と助郷の人馬負担が過重になるなかで起きた。",
        "description": "区史によれば、幕末は宿と助郷にとって負担の重なる時期だった。文久元年5月には品川に近い芝高輪の東禅寺にあったイギリス公使館が襲撃され、書記官オリファントと長崎領事モリソンが傷つけられている。文久2年閏8月の参勤交代制の変更も宿・助郷に大きな影響を与えた。元治元年に長州征伐が始まり、翌慶応元年の第二回の長州征伐では将軍家茂も5月に江戸を発って大坂に赴き自ら軍を督したため、宿・助郷の人馬の負担はいっそう過重になった。品川では元治2年すなわち慶応元年の2月に騒動が生じている。",
        "year": 1865,
        "yearEnd": null,
        "yearText": "慶応元年（1865年）2月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1694-sukego"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「助郷騒動」670〜675頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1764-meshimori-500",
        "name": "品川三宿に食売女500人が認められる",
        "summary": "明和元年8月7日、道中奉行が旅籠屋ごとの人数制限を外し、三宿で500人までを許した。以後、品川宿では毎年この日に「弾正日待」が営まれた。",
        "description": "区史によれば、幕府は万治3年に街道の宿々へ遊女を置くことを禁じていたが、品川は東海道出口の要所で遊客が多く、享保5年に新吉原の者が訴え出たところでは品川三宿に千余人の食売女がいたという。寛保2年5月14日の夜には町奉行の組同心百余人が踏み込んで食売女200余人を捕らえ、7月に歩行新宿の松屋六右衛門を所払いにするなどの処罰を行い、遊女63人を新吉原へ預けた。以後も召し捕り事件はたびたび起き、明和元年7月に歩行新宿の旅籠屋足立屋藤四郎の召仕いが町奉行所へ駆け込み訴えをしたことから宿は騒動となり、三宿は困窮を訴える願書を代官を通じて道中奉行へ出した。8月7日、道中奉行の安藤弾正少弼惟要から、これまで南北品川宿は旅籠屋1軒に2人、歩行新宿は1人としていた定めを改め、本宿と新宿の別なく1軒あたりの人数を限らず三宿で500人までを許す、との申し渡しがあった。品川宿では以後、毎年8月7日に「弾正日待」と称して安藤惟要らの画像と姓名の軸を掛け、請証文に神酒を供え赤飯を炊いて祝うようになった。なお天明2年には、歩行新宿の惣旅籠屋が芸者を旅籠屋へ呼び入れる許可を代官所に願い出て認められている。",
        "year": 1764,
        "yearEnd": null,
        "yearText": "明和元年（1764年）8月7日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1722-kachishinshuku",
          "ev-1843-meshimori-hatago-92"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「食売女五百人」765〜771頁"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「遊女の禁止」761〜765頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1852-shinagawa-saiken",
        "name": "『品川細見』が刊行され、食売女499人が記される",
        "summary": "嘉永5年の版は値段ごとの人数まで載せる。多くは貧しさから身売りした女性で、年季を勤めて借金を返す立場にあった。",
        "description": "区史によれば、食売女が遊女と変わらないものになると、「吉原細見」にならって遊女の評判や値段を記した『品川細見』も刊行された。嘉永5年の版では銀10匁が53人、金2朱が41人（ここまでが大見世）、銀6匁38人、銀5匁302人、4匁65人の計499人が記されている。街道筋の食売女は一夜銭200文が標準相場だったから品川は遊女並みの値ということになるが、吉原に比べれば安く、それだけ遊びやすかったという。区史は同時に、食売女の多くが親兄弟の貧しさから身売りした者で、身代金を親が持ち帰ったあとは5年10年の年季を勤めて借金を返さねばならず、主人の気に入らなければほかへ住み替えさせられ、虐待されることもあったと記す。境遇に耐えかねて自殺や欠落をする者もあり、欠落をすれば身請人が借金を弁済しなければならず、死んでも葬式をしてもらえなかった。",
        "year": 1852,
        "yearEnd": null,
        "yearText": "嘉永5年（1852年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1764-meshimori-500"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「食売女の悲哀」771〜776頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1794-shuku-zaisei",
        "name": "品川宿の収支勘定が残る最も古い年",
        "summary": "寛政6年の勘定では、収入393両余の約8割が伝馬役屋敷の役金。支出の4分の1強が南北の問屋場の経費だった。",
        "description": "区史によれば、品川宿の財政を示す古い記録は残っておらず、寛政6年のものが最も古い例となる。収入は計393両余で、伝馬役屋敷役金が312両余（79.4パーセント）、歩行役屋敷役金が81両余（20.6パーセント）を占めた。伝馬役屋敷は南品川宿73軒・北品川宿67軒の計140軒半あり、このうち馬役70軒と、名主・問屋・年寄・往還払方の4人分の役引を除いた62軒半が、1軒あたり年5両を納めている。支出では南北の問屋場の諸入用が80両（26.5パーセント）で最も大きく、三宿の帳付給分42両、南北宿の馬指給分36両が続く。宿の財源は、第一に宿の構成員の負担金、第二に幕府の補助米（寛永10年からの継飛脚給米26石7斗、寛文5年からの問屋給米7石）、第三に人馬賃銭の一部を積み立てて貸し付けた利足（刎銭溜金）などであった。",
        "year": 1794,
        "yearEnd": null,
        "yearText": "寛政6年（1794年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1601-tenma",
          "ev-1722-kachishinshuku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「寛政六年の収支勘定」783〜785頁"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿の財源」781〜783頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1674-shuinjo-bunkatsu",
        "name": "南北品川の鎮守が、朱印状をめぐって争う",
        "summary": "延宝2年9月、北品川の稲荷社の神主が、南品川の貴布祢社の神主に貸した朱印状が返らないと寺社奉行へ訴え出た。",
        "description": "区史によれば、社寺が将軍から社領を拝領して朱印状を下付されることは格式であり、石高が軽くてもその領有に固執した。延宝2年9月、北品川宿の鎮守である稲荷社（現在の品川神社）の神主小泉出雲が寺社奉行へ訴状を出し、品川の南北の大明神には家康から当将軍まで代々高五石の朱印が与えられ、二石五斗ずつ所務してきたこと、寛文5年7月に父が交付を受けた朱印状を、南品川宿の鎮守である貴布祢社（現在の荏原神社）の神主鈴木兵衛が氏子に見せたいというので貸したまま返さないことを訴えた。これに対し鈴木兵衛は、朱印状の「品川大明神」は南の大明神を指すと反論した。その根拠として、北の氏神は土地の者が一般に稲荷と呼び南の氏神を大明神と呼んでいること、朱印状に「品川郷之内五石」とあるが北の氏神の所領は大崎郷のうちにあること、現将軍からの朱印状は自分が江戸城で頂戴したものであることなどを挙げている。北の小泉家と南の鈴木家は親戚同士で、朱印状の拝領にどちらかが代理として出頭することもあったという。",
        "year": 1674,
        "yearEnd": null,
        "yearText": "延宝2年（1674年）9月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1648-shinagawa-jinja-torii"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「南北品川鎮守の朱印状分割」961〜967頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1828-kitano-tenno-sai",
        "name": "北の天王祭の道筋が書き上げられる",
        "summary": "文政11年に幕府へ提出された「地誌御調書上」に、6月7日から19日までの神輿の渡御の道筋が記されている。",
        "description": "区史によれば、北品川宿の鎮守である稲荷社（現在の品川神社）の祭礼のうち最大のものは、相殿の祇園社の祭礼である天王祭で、南品川宿の貴布祢社（現在の荏原神社）の天王祭と区別して「北の天王祭」と呼ばれた。6月7日から19日までの13日間行われる。文政11年に幕府へ提出した「地誌御調書上」によれば、6月7日に神輿は本社を出て東海寺門前・清徳寺門前を通り、東海寺の山内に入って西門を出、御殿山下・稲荷門前を通って北馬場町から本宿へ出て、南品川宿との境の目黒川にかかる橋まで行って引き返し、本宿の東海道を練り歩いた。さらに歩行新宿に入って八ッ山まで行って引き返し、浜通りや陣屋横町など氏子の各町を渡って御旅所に入り、19日まで安置されて参拝を受けた。神幸には北品川宿と歩行新宿の宿役人・組頭・門前行事・家主らが供をしている。",
        "year": 1828,
        "yearEnd": null,
        "yearText": "文政11年（1828年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1674-shuinjo-bunkatsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「北の天王祭」970〜972頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1811-matsuri-torishimari",
        "name": "祭りの飾りが取り払わせられる",
        "summary": "文化8年の祭礼で、茶屋が店先に下げていた細工燈籠が代官所の出役の目にとまり、すべて取り外して処分させられた。",
        "description": "区史によれば、幕府は祭礼が派手になることを厳しく取り締まった。文化8年の祭礼にあたり、北品川宿と品川歩行新宿の茶屋が店先に細工燈籠を下げていたのが代官所の出役の目にとまり、全部取り外すよう命じられた。取り外して宿役人が保管していたところ、さらに取り捨てるよう指示があったため、そのとおり処分し、今後このようなことがないようにしたいと、品川歩行新宿の名主代理の年寄庄九郎が代官へ請書を提出している。祭りに若者が揃いの単物を着ることも、木綿で仕立てたものであっても華美に流れるとして禁じる触が出ていたらしく、文化4年には北品川宿の家主9名が品川神社の社役に宛てて、店子から心得違いの者を出さないよう取り計らう旨の一札を連印で提出している。",
        "year": 1811,
        "yearEnd": null,
        "yearText": "文化8年（1811年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1828-kitano-tenno-sai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「北の天王祭」970〜972頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1827-sairei-enki",
        "name": "将軍家の不幸が重なり、天王祭が二度組み替えられる",
        "summary": "文政10年、大名の宿泊と神輿の渡御が重なって渡御を中止し、さらに清水斉明の死去で祭礼そのものを一旦中止した。",
        "description": "区史によれば、北品川宿の天王祭は例年6月7日から19日まで行われたが、将軍やその子女、御三卿の不幸や前将軍の年忌がこの時期に重なると日限を延ばさざるを得なかった。品川神社文書には宝暦12年から文政10年まで9回の繰り下げの届出が残る。文政10年は、6月5日に宿の人々が祭りの準備をしているところへ、6日と7日に井伊直亮・松平定永の一行が品川宿に宿泊するとの知らせが入った。7日は神輿が宿内を渡って仮殿へ移る初日だったため、大名の従者と重なる混乱を避けて渡御を中止し、直接仮殿へ移すことにした。そこへ6月10日、御三卿の清水斉明が死去して、普請は3日、鳴物は7日停止との布令が出たため、宿役人は協議して祭礼を一旦中止し、同じ日の夜に神輿を本社へ還した。結局、残りの祭礼は6月17日から26日の間に行うこととなり、改めて17日に神輿の渡御が行われた。鳴物停止が、かえって中止された渡御を実施させることになったのである。",
        "year": 1827,
        "yearEnd": null,
        "yearText": "文政10年（1827年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1828-kitano-tenno-sai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「祭礼の延期」974〜976頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1770-sentai-kojin",
        "name": "千躰荒神が海雲寺に移される",
        "summary": "明和7年、芝二本榎の鍋島家下屋敷から南品川の海雲寺へ移された。台所の神として江戸市中からも信仰を集めた。",
        "description": "区史によれば、南品川の青物横町にある曹洞宗海雲寺には本堂に隣接して荒神堂があり、千躰三宝大荒神王すなわち千躰荒神が祀られている。もともと品川宿にあったものではなく、明和7年に肥前国蓮池の領主鍋島家の芝二本榎の下屋敷から移されたもので、このことは記録の上からも明らかだと区史は記す。江戸後期の『十方庵遊歴雑記』によれば、この荒神はもと肥後国天草郡の荒神の原に祀られて二荒神と呼ばれ、寛永14年の島原の乱のとき鍋島直澄が鎮圧に向かう途中で詣でて敵の降伏を祈願し、出撃にあたってどこからか神兵が現れて陣頭で敵を攻め直澄を守ったため、荒神の守護と感じて像を奉持して江戸へ帰り下屋敷に堂を建てて祀ったという。直澄が天草攻めをしたことは史実と合う。千躰荒神祭には鍋島家からも家来が警固に出て、境内に鍋島家の提灯が立てられたといわれる。",
        "year": 1770,
        "yearEnd": null,
        "yearText": "明和7年（1770年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-1b47f5332c"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「千躰荒神祭」1030〜1033頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-kinsei-sentai-kojin-sai",
        "name": "千躰荒神祭に、荒神の像を取り替える人々が集まる",
        "summary": "祭の日には前年に受けた像を持参して新しい像と取り替えた。新規は二百文、取り替えは百文と定められていた。",
        "description": "区史が引く『十方庵遊歴雑記』によれば、千躰荒神祭の日には江戸の市中や近郊の農村・漁村の人々が、前年に受けた荒神の像を持ってきて新しい像と取り替えるため、その下付を願って多数集まった。神楽を見る者なども加わって大勢の参詣人で賑わい、荒神を受けに来た人は海雲寺の座敷に案内されて斎非時をふるまわれた。新規に荒神を受ける代は二百文、前年のものと取り替える代は百文と定められていたという。参道や東海道筋には多数の露店が出て、炊飯用の釜の形をした「釜おこし」が売られていた。区史が刊行された昭和48年（1973年）の時点では、年2回、3月27日・28日と11月27日・28日に千躰荒神祭が行われていた。",
        "year": null,
        "yearEnd": null,
        "yearText": "江戸時代後期",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1770-sentai-kojin"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「千躰荒神祭」1030〜1033頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1820-matsuribayashi",
        "name": "村々に祭囃子の連中ができる",
        "summary": "大井・原が文政3年、蛇窪が文政7年、大井・浜川町が天保8年、大井・御林町が明治3年。区内に広まったのは文政以降とみられる。",
        "description": "区史によれば、鎮守の祭礼には大太鼓1名・小太鼓2名・笛1名・鉦1名の5名で演奏される祭囃子がつきもので、その連中は江戸時代には区内の各村にあり、若者たちの娯楽にもなっていた。明治28年に刊行された『祭礼囃子の由来』の巻末には、旧荏原郡を中心とした地域の祭礼囃子の創始年代と発起人・師匠の氏名が村別に記されている。区内では南品川・谷山・中延・戸越・小山・蛇窪、および大井の原・倉田・元芝・御林町（鮫洲）・浜川町に連中があり、始まった年代が分かるのは大井・原の文政3年、蛇窪の文政7年、大井・浜川町の天保8年、大井・御林町の明治3年の4か所である。うち3か所が江戸時代の後期以降にあたるため、区内に祭囃子が伝わったのは文政以降だろうと区史は述べている。江戸の祭囃子の源流は葛西囃子といわれ、享保年間に葛西の香取明神の神主能勢環が始めたものが神田明神の祭礼で演奏されて江戸の市中や近郊へ広まった。",
        "year": 1820,
        "yearEnd": 1870,
        "yearText": "文政3年（1820年）〜明治3年（1870年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「大井囃子」989〜995頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-bunsei-daidai-kagura",
        "name": "品川神社の太太神楽が「永代帳」に書き留められる",
        "summary": "文政年間の記載で20座の次第・品川拍子の曲目・装束が記されている。現在伝わるのは12座。",
        "description": "区史によれば、品川拍子太太神楽は品川神社の神職家に古くから伝わる神楽で、かつては毎年4月17日に拝殿のなかで行われ、区史の刊行時点では4月15日に行われていた。舞人には古くから当社の神職が奉仕するしきたりで、当社や近辺各社の神職が舞と奏楽を行っていたが、神職が演じていたのは大正初期までで、区史の刊行時点では専門の神楽師が務めていた。舞人は面をつけて金襴の装束を着け、楽人は烏帽子に直垂で笛・大太鼓・締太鼓を奏し、このとき演奏される奏楽が品川拍子である。品川神社に伝わる文政年間に記された「永代帳」には20座の内容、品川拍子の曲目、装束が記されているが、区史の刊行時点で伝えられていたのは12座のみである。拍子は使う楽器の組み合わせなどによって「らんじ」「品川拍子」「かまくら拍子」「三ッ拍子」「えんぶ」などに分けられる。",
        "year": null,
        "yearEnd": null,
        "yearText": "文政年間（1818年〜1830年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1828-kitano-tenno-sai"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-548dab732d"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「品川拍子太太神楽」986〜989頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1840-terakoya",
        "name": "区内に寺子屋が開かれる",
        "summary": "明治5年の時点で江戸期から続く家塾が7つあり、最も古い清香堂は天保11年の開業。最大の成隣堂は児童116名を預かっていた。",
        "description": "区史によれば、幕府は武士以外の教育に積極的な施策をとらなかったが、商人には読み・書き・そろばんが欠かせないため、子弟に幼少から手習いを受けさせる家庭が次第に増え、私設の教育機関である寺子屋が増えていった。区内の寺子屋の数や分布は明らかでないが、『品川町史』は幕末に南北品川だけで約8、9軒あったと記す。明治6年に東京府へ提出された家塾明細届書によれば、明治5年の時点で江戸期から開業していた者は7名で、うち5名が品川宿、1名が下大崎村、1名が桐ケ谷村で開いていた。最も古いのは北品川宿の清香堂で天保11年に高田義宣が開業し、明治5年には児童79名。南品川宿の成隣堂は弘化4年の開業で児童116名と最大、同じく南品川宿の泉行堂は安政5年で64名だった。下大崎村の太雅堂を開いた貫名氏は本立寺の住職で、寺子屋の師匠には浪人・神官・僧侶があたっていたという。 区史の第75表では、北品川宿の梅林堂と玉泉堂がそれぞれ49人と27人、桐ケ谷村の竜昇堂が35人を預かっていた。届書には、学習に使った本として、手紙や商いの文例を集めた往来物のほか、『実語教』などが挙がる。",
        "year": 1840,
        "yearEnd": 1872,
        "yearText": "天保11年（1840年）〜明治5年（1872年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庶民の教育」1067〜1070頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-kinsei-jisei-bohi",
        "name": "辞世を刻んだ墓碑が、庶民の文芸を伝える",
        "summary": "寺子屋が増えるにつれ町人や百姓にも狂歌・俳句・川柳を詠む者が増えた。区内の寺の墓地には辞世を刻んだ江戸期の墓碑が残る。",
        "description": "区史によれば、18世紀後半から富裕な町人が増えてその遊芸が盛んになり、和歌・俳諧・川柳などの文芸が庶民のなかに育った。寺子屋などの教育施設が増えるにつれ、町人や百姓にも狂歌を作り俳句や川柳を詠む者が次第に多くなっている。ただしその実情を示す史料は乏しいため、区史は区内の寺院の墓地から辞世を刻んだ江戸期の墓碑を拾い上げている。法禅寺墓地の孤雲（文政11年寂）、海徳寺墓地の渡辺伝右衛門（天明3年寂）、徳蔵寺墓地の伝吉（天保3年寂、大崎辺を縄張りとした侠客）、善福寺墓地の桃春（文化13年寂）、願行寺墓地の慧察禅長信士（安政5年寂）などで、辞世には地名を詠み込んだものもある。",
        "year": null,
        "yearEnd": null,
        "yearText": "江戸時代後期",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "culture",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1840-terakoya",
          "ev-1820-hakugyu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庶民の文芸」1070〜1073頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1808-keizan-nanushi",
        "name": "大野景山が大井村の名主職を継ぐ",
        "summary": "文化5年に名主職を継いだ大野五蔵（俳号は杜格斎景山）は、大井の泊船寺の芭蕉堂を拠点に江戸南郊俳壇の中心人物となった。",
        "description": "区史によれば、江戸後期に大井村を中心とした江戸南郊の文化活動で指導的な役割を果たしたのが杜格斎景山である。本名は大野五蔵、惟図と称し、杜格斎景山は俳号にあたる。大井村の名主役である大野貫蔵惟一の子として生まれ、文化5年に父の跡を継いで大井村の名主職に就いた。大野家は斯波氏の末流と称し、天文23年に祖の大野和泉守高秀が大井村に土着したと伝える。文化14年3月には一代かぎりの帯刀を許され、父の代に永代の苗字御免となっていたため、苗字を公称でき帯刀も許されるという、農民層ではもっとも格の高い家格にあった。景山は俳諧に傾倒し、杜格斎二世山奴とともに大井の泊船寺の芭蕉堂を根拠地として活動し、のちに杜格斎三世を継いだ。桜の名所を集めた「南浦桜案内」は、品川御殿山から来福寺・西光寺・光福寺を経て鈴ヶ森八幡宮に至る約10か所を絵図つきで示し、景山らの句を織り込んだもので、「杜格斎蔵板 不許売買」とあることから、自費で板を起こして泊船寺に集まる俳人へ配ったものと考えられる。著述に『花守随筆』『南浦助名考聞書』などがあるとされるが、実物の行方は分かっていない。",
        "year": 1808,
        "yearEnd": null,
        "yearText": "文化5年（1808年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1820-hakugyu",
          "ev-kinsei-jisei-bohi"
        ],
        "relatedPeople": ["pe-ono-keizan"],
        "relatedPlaces": ["pl-9250914617"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「杜格斎景山」1077〜1080頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1812-keiko",
        "name": "下蛇窪村の名主伊藤景湖が、邸内に寺子屋と道場を設ける",
        "summary": "文化9年生まれ。村政に尽くすかたわら邸内に寺子屋・矢場・道場を設け、俳人としても江戸南郊俳壇の一翼を担った。",
        "description": "区史によれば、大野景山と並んで江戸末期の区域で村役人層から出た文化人として活躍したのが杜松斎景湖である。本名は伊藤清一郎綏定、文化9年に下蛇窪村（現在の二葉あたり）の名主清兵衛顕徳の子として生まれた。父の顕徳も俳諧に親しんで杜陽斎湖月と号し、「荏原の細字書き」と呼ばれる細字の名人だったという。伊藤家の祖は伊藤遠江守為憲といい、その子孫の勘解由義顕が天文のころ下蛇窪村に土着してこの一帯を開発したと伝え、徳川の世になって下蛇窪村の名主となった。景湖はその8代目にあたる。父の跡を継いで名主職を命じられ、品川領16か村の寄場名主としても村政に尽くした。邸内に寺子屋を設けて村内の子弟を教え、矢場や道場も設けて村民の有志に弓術・柔術・剣術を習わせるなど、村民の福利厚生に力を入れている。大井村の名主で俳人の三世杜格斎景山やその後の五世杜格斎乙雨らと交わり、俳人としても江戸南郊俳壇の一翼を担った。",
        "year": null,
        "yearEnd": null,
        "yearText": "江戸時代後期",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1808-keizan-nanushi",
          "ev-1840-terakoya"
        ],
        "relatedPeople": ["pe-ito-keiko"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「杜松斎景湖」1080〜1083頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1841-nanen",
        "name": "北品川正徳寺の住職南園が、京都で勤王派と交わる",
        "summary": "詩僧として生きることを選んだ小自在庵南園は、天保12年に京都で勤王派と交わり、以後その立場をとった。",
        "description": "区史によれば、小自在庵南園は江戸末期の文人で、北品川宿北馬場町にある真宗大谷派の正徳寺25世の住職である。本名は平松理準、寛政9年3月3日に美濃国安八郡小野村の専勝寺に生まれた。京都に出て本山東本願寺の高倉学寮で真宗の宗学を学び、在学中は頼山陽・中島棕隠・篠崎小竹らについて漢詩を学んだ。文政6年に江戸へ出て宗学を修め、のちに上野寛永寺の慧澄について天台学を学び、東叡山山王御供所別当に抜擢されている。江戸では大窪詩仏・菊池五山らに宋詩を、佐藤一斎・亀田鵬斎に経書を学んだ。やがて江戸の詩壇の大家が権門や富豪に媚びて生活する実情を見て、自分は一詩僧として寺の住持となって一生を送ることに決め、北品川の正徳寺の住職平松理秀の要請を受けてその法嗣となった。天保12年には京都へ行って勤王派を唱える人たちと交わり、以後これを応援する立場をとって、自坊を謀議の場所として提供した。",
        "year": 1841,
        "yearEnd": null,
        "yearText": "天保12年（1841年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1808-keizan-nanushi"],
        "relatedPeople": ["pe-hiramatsu-rijun"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「小自在庵南園」1084〜1086頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1695-ryoshimachi-kenchi",
        "name": "南品川猟師町の屋敷地が検地帳に記される",
        "summary": "12月の検地帳には、南品川猟師町の屋敷地が76筆記されている。",
        "description": "区史は、屋敷地を名請人ごとに整理して41戸と数えている。屋敷地とは別に、漁師が共同で使う網干場があった。検地帳は大島家文書に含まれる。",
        "year": 1695,
        "yearEnd": null,
        "yearText": "元禄8年（1695年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1655-ryoshimachi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「猟師町の構造」833〜835頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1722-osakana-resumed",
        "name": "品川浦などで幕府への鮮魚献上が再開される",
        "summary": "3月に幕府が献上の停止を命じたが、品川浦を含む漁村側が願い出て8月に再開が認められた。",
        "description": "停止の対象には品川浦・大井御林浦が属した御菜肴八ヵ浦のほか、葛西領の浦方と深川猟師町も含まれた。漁村側は4月に代官所へ願書を提出した。",
        "year": 1722,
        "yearEnd": null,
        "yearText": "享保7年（1722年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1655-ryoshimachi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御菜肴献上」836〜839頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1732-tsukuri-mo-dispute",
        "name": "品川猟師町などのイカ漁をめぐり近隣の浦が訴える",
        "summary": "大井御林町などが、品川猟師町と大森村で行われていたイカ漁は網漁を妨げると訴えた。",
        "description": "問題となったのは、土をむしろなどで包み、箒と竹を組み合わせた仕掛けを海に入れる「作り藻」という漁法だった。大井御林町とともに金杉・本芝・羽田猟師町が訴えたと区史は記している。",
        "year": 1732,
        "yearEnd": null,
        "yearText": "享保17年（1732年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1655-ryoshimachi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「四十四ヵ浦の議定」850頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1734-osakana-extra-duty",
        "name": "品川浦などが臨時の鮮魚献上の負担を訴える",
        "summary": "11月、品川・金杉・本芝の三浦が、不漁のなか急な献上を求められる負担を訴えた。",
        "description": "翌年の願いには、夜中に翌朝の献上を求める知らせが届く例が記されている。急な漁は品川猟師町・御林町を含む四浦が引き受け、船賃などを残りの四浦が負担する案が示された。",
        "year": 1734,
        "yearEnd": null,
        "yearText": "享保19年（1734年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1722-osakana-resumed"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御菜肴献上」839〜840頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1845-ryoshimachi-kenchi",
        "name": "新田検地で南品川猟師町の屋敷地が増える",
        "summary": "新田検地の結果、帳簿上の屋敷地は4畝24歩増えて9反8畝14歩となった。",
        "description": "猟師町は南品川宿に属し、年貢の割り付けも宿の行政の中で扱われていた。区史によると、検地によって猟師町の石高も4斗8升増えた。",
        "year": 1845,
        "yearEnd": null,
        "yearText": "弘化2年（1845年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1695-ryoshimachi-kenchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「猟師町の構造」833頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1811-gozennori-dispute",
        "name": "品川・大井の村々が御膳海苔の産地をめぐって争う",
        "summary": "将軍家への献上海苔を大森産に限ろうとする申し立てに、品川・大井の村々が異議を唱えた。",
        "description": "献上用の海苔には天王洲・鮫洲・水車洲で採れたものが使われ、大井村浜川町で加工して浅草の店に送っていた。翌年、勘定奉行所が産地を調べ、従来どおりに納めるよう命じた。",
        "year": 1811,
        "yearEnd": null,
        "yearText": "文化8年（1811年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1813-nori-survey"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御膳海苔の献上」867〜868頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1813-nori-survey",
        "name": "幕府が品川・大井などの海苔養殖場を測る",
        "summary": "幕府は海苔養殖にかける税を増やすため、養殖場の区画を測った。",
        "description": "区史の第50表によると、南品川宿・海晏寺門前・大井村を含む九ヵ村の区画の合計は、宝暦7年（1757年）の約5.9倍に達した。",
        "year": 1813,
        "yearEnd": null,
        "yearText": "文化10年（1813年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1811-gozennori-dispute"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「海苔養殖業の発展」861〜862頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1838-gozennori-petition",
        "name": "南品川宿と猟師町が献上海苔の負担を訴える",
        "summary": "凶作が続き、南品川宿と猟師町は、一部の養殖場に割り当てられた献上分を他の村や町に回すよう願い出た。",
        "description": "願書には、不作による損失で新たに海苔の付着用の枝を立てることも難しいとある。その後に献上の負担が免除されたかどうかは区史でも明らかにされていない。",
        "year": 1838,
        "yearEnd": null,
        "yearText": "天保9年（1838年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1811-gozennori-dispute"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御膳海苔の献上」868〜869頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1862-kogeta-dispute",
        "name": "品川猟師町が漁具「小桁」を届け出ようとする",
        "summary": "12月、品川猟師町は小桁を従来の漁具として届け出ようとしたが、ほかの浦は新しい漁具だとして認めなかった。",
        "description": "区史は、品川台場の建設後に漁場の浅瀬化や潮流の変化があり、品川の漁師たちが漁具を改良して対応したと記す。小桁はその時期に使用をめぐって対立した漁具で、エビ桁もその一種だった。",
        "year": 1862,
        "yearEnd": null,
        "yearText": "文久2年（1862年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1732-tsukuri-mo-dispute"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「幕末の漁業」855〜856頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1792-osakana-cash",
        "name": "品川浦の定例の鮮魚献上が金納に切り替わる",
        "summary": "月に3回行われていた定例の鮮魚献上が中断され、代金を納めるようになった。",
        "description": "区史は南品川宿の年貢皆済目録にこの年の御菜肴代が記録されているとする。文化7年（1810年）には、代金の納付に加えて月1回、漁の初物を献上することが認められた。",
        "year": 1792,
        "yearEnd": null,
        "yearText": "寛政4年（1792年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1722-osakana-resumed"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御菜肴献上」839〜840頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1834-kagata-shinchi",
        "name": "利田新地が検地を受け、石高に組み入れられる",
        "summary": "目黒川河口近くの寄洲を利用して開発された利田新地は、天保5年4月に検地を受けて石高に組み入れられた。",
        "description": "区史によると、開発は天明年間に始まった。利田新地は猟師町の網干場の北にできた寄洲を利用したもので、新地の先端には弁天社と鯨塚があった。地図のピンは、弁天社と鯨塚のゆかりの場所である利田神社を示す。",
        "year": 1834,
        "yearEnd": null,
        "yearText": "天保5年（1834年）4月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1655-ryoshimachi",
          "ev-1798-kujira"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-086da1e672"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「南品川新開場（利田新地）」399〜400頁、「利田新地の開発」408〜409頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1742-takashio-kanpo",
        "name": "高潮の水害が品川宿を襲う（寛保2年）",
        "summary": "寛保2年、高潮による水害が品川宿で起きたと記録に残る。被害の詳しい中身は伝わっていない。",
        "description": "区史は、江戸時代の品川で高潮の水害が記録されている年として寛保2年を挙げる。市街地といえるのは品川宿の周辺だけだったため、被害が目立つのもこの一帯で、ほかの場所では農作物の被害が中心だったと説明する。記録は年が分かる程度で、詳細は不明としている。",
        "year": 1742,
        "yearEnd": null,
        "yearText": "寛保2年（1742年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「江戸時代の水害」81〜82頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1823-takashio-bunsei",
        "name": "高潮の水害が品川宿を襲う（文政6年）",
        "summary": "文政6年にも、高潮による水害が品川宿で起きたと記録されている。詳細は伝わっていない。",
        "description": "区史が品川宿の高潮として挙げる3つの年の2つめにあたる。ほかの2つ（寛保2年・安政3年）と同じく、年が記録に残るだけで被害の詳細は不明とされる。区史はさらに、江戸に大きな被害を出した延宝8年や寛政3年の高潮でも、品川に被害があったと考えてまちがいないだろうと、筆者の推定を述べている。",
        "year": 1823,
        "yearEnd": null,
        "yearText": "文政6年（1823年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「江戸時代の水害」81〜82頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1856-takashio-ansei",
        "name": "高潮の水害が品川宿を襲う（安政3年）",
        "summary": "安政3年、高潮による水害が品川宿で起きたと記録されている。詳細は伝わっていない。",
        "description": "区史が品川宿の高潮の記録として挙げる3つの年の最後。寛保2年・文政6年と同じく、被害の中身は分からないとされる。区史は、江戸時代の品川で水害が大きくなるのは市街地のある品川宿の周辺に限られ、目黒川と立会川の氾濫や内水氾濫はほとんど記録が無いものの、毎年のように起きていただろうと見ている。",
        "year": 1856,
        "yearEnd": null,
        "yearText": "安政3年（1856年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「江戸時代の水害」81〜82頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1885-meguro-flood",
        "name": "連日の雨と台風で目黒川が増水し、下目黒村まで冠水する",
        "summary": "明治18年7月1日、梅雨の長雨に台風の豪雨が重なって目黒川が増水し、河口の品川宿から下目黒村まで谷底の低地が水につかった。",
        "description": "区史が『品川町史』の記録から抄録した明治・大正期の水害の最初。目黒川河口の北品川宿・南品川宿から、谷底低地に沿って居木橋、上大崎・下大崎村、谷山村、桐ヶ谷村が冠水し、冠水は下目黒村にまで達した。目黒川の谷底低地が一続きの水害地になることが分かる事例である。",
        "year": 1885,
        "yearEnd": null,
        "yearText": "明治18年（1885年）7月1日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1898-meguro-flood",
        "name": "熱帯性低気圧の雨で目黒川が出水し、北品川で40戸が浸水する",
        "summary": "明治31年6月4日夜から5日にかけて、熱帯性低気圧の雨で目黒川が出水した。北品川では浸水家屋が40戸、浸水の深さは六尺と記録されている。",
        "description": "区史は『品川町史』をもとに、この出水を明治期の目黒川の水害の一つとして抄録する。六尺はおよそ1.8メートルにあたる。河口に近い北品川が最も被害を受けた地域として挙げられている。",
        "year": 1898,
        "yearEnd": null,
        "yearText": "明治31年（1898年）6月4〜5日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1908-meguro-flood",
        "name": "豪雨で目黒川が氾濫し、東海寺付近から荏原神社付近まで52戸が浸水する",
        "summary": "明治41年9月30日の豪雨で目黒川が氾濫した。北品川の東海寺付近から南品川の荏原神社付近にかけて52戸、大崎町の居木橋付近で37戸が浸水した。",
        "description": "区史が『品川町史』から抄録する明治の水害の一つ。被害が出た区間は目黒川の下流部で、現在の東海道本線から下流、荏原神社付近までの地域でしばしば氾濫が起きたという区史のまとめと重なる。区史は、被害が家屋の浸水で数えられているため、実際の氾濫はこれより広かった可能性があるとも注意している。",
        "year": 1908,
        "yearEnd": null,
        "yearText": "明治41年（1908年）9月30日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1910-meguro-flood",
        "name": "連続した雨で目黒川が氾濫し、448戸が被害を受ける",
        "summary": "明治43年8月、8日から降り続いた雨で目黒川が氾濫し、被害家屋は448戸に上った。南北の天王付近や東海寺付近などで床上2尺余の浸水となった。",
        "description": "区史によれば、明治43年8月10日にかけて雨が連続したため被害が大きくなった。目黒川の氾濫による出水は、南北天王付近、東海寺付近、長者町・南馬場・北馬場で床上2尺余に達した。河口近くの砂洲の上にあって普段は目黒川の氾濫の被害が少ない猟師町にも被害が出た。",
        "year": 1910,
        "yearEnd": null,
        "yearText": "明治43年（1910年）8月10日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1911-takashio-ryoshimachi",
        "name": "台風の高潮で、猟師町から南品川の沿岸の482戸が浸水する",
        "summary": "明治44年7月26日、台風による高潮が起き、猟師町から南品川の沿岸部にかけて浸水家屋は482戸に上った。",
        "description": "区史が『品川町史』から抄録する明治期の高潮の被害。高潮は目黒川河口の砂洲に位置する猟師町から南品川の海沿いを襲った。同じ年の8月10日にも台風の豪雨で目黒川が氾濫している。",
        "year": 1911,
        "yearEnd": null,
        "yearText": "明治44年（1911年）7月26日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1911-tennozan-cliff",
        "name": "豪雨で品川神社天王山の南斜面が崩れ、下の家2軒が半壊する",
        "summary": "明治44年8月10日の雨で、品川神社のある天王山の南側斜面が崩れ、斜面の下の家2軒が半壊した。",
        "description": "区史が品川区の崖崩れの例として最初に挙げる災害。区史は、区内の崖崩れが目黒川左岸や立会川右岸で荏原台と低地の境をなす谷壁や、海食崖の地域に多いとまとめる。明治27年と明治43年にも崖崩れの記録があるが、詳細は不明とされている。",
        "year": 1911,
        "yearEnd": null,
        "yearText": "明治44年（1911年）8月10日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-548dab732d"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「品川区の崖崩れ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1917-takashio-taisho6",
        "name": "大型台風の高潮が猟師町などを襲い、区内でも死者が出る",
        "summary": "大正6年9月30日、大型台風による高潮が品川から千葉にかけての沿岸を襲った。品川区では猟師町から真浦・大井浜川・鈴ヶ森の沿岸の被害が大きかった。",
        "description": "区史によれば、高潮は午前2時と3時の2回起き、3時の高潮では猟師町で十数戸が流され4人が溺死した。潮位は品川信号所で3.2メートルに達した。品川町役場の報告では、町内の被害は死者4人、負傷者39人、流失23戸、全壊51戸、半壊66戸、床上浸水722戸にのぼる。この水害の被害総数は沿岸全体で死者504人、行方不明58人などとされる。",
        "year": 1917,
        "yearEnd": null,
        "yearText": "大正6年（1917年）9月30日",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1925-tachiai-flood",
        "name": "立会川が3度氾濫し、大井町・平塚村が河川の編入を求める",
        "summary": "大正14年の8月5日、8月26日、10月1日に立会川が氾濫した。11月、大井町会議長と平塚村会議長は、立会川を東京府の費用で管理する河川に加えるよう府知事に意見書を出した。",
        "description": "区史は、この意見書の記述から立会川の氾濫が小規模なものも含め頻発していたと読み取る。目黒川で氾濫が起きたときは立会川も同様だったと考えるべきだとも述べる。区史が引く資料は『大井町史』。",
        "year": 1925,
        "yearEnd": null,
        "yearText": "大正14年（1925年）8月〜11月",
        "era": "taisho",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「明治・大正期の水害」82〜84頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1929-sewage-flood",
        "name": "台風の豪雨で下水用水があふれ、品川町で910戸が浸水する",
        "summary": "昭和4年5月23日、台風の豪雨で品川町では下水用水があふれ、床下浸水770戸、床上浸水140戸の被害が出た。浸水の深さは路上で2〜4尺だった。",
        "description": "大正期までの水害は東海道本線より下流側の目黒川沿岸で目黒川の氾濫によるものが多かったが、この水害は線より上流側の3か所に分かれて起き、原因も目黒川ではなく下水用水の氾濫だった。区史は、目黒川の改修と新しい放水路の完成で下流の氾濫が無くなる一方、下水道など排水の不備による内水氾濫が現れたことの表れと見る。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）5月23日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "『品川町史』は発生日を6月23日と記している。区史は、台風による豪雨が起きたのは5月23日だとして、こちらを採っている。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「昭和期前半の水害」84〜85頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「昭和期前半の水害」84〜85頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1931-tachiai-flood",
        "name": "立会川の氾濫で1,789戸が浸水し、改修工事の促進が請願される",
        "summary": "昭和6年5月16日の降雨で立会川が氾濫し、床上・床下合わせて1,789戸が浸水した。翌6月、大井町長は東京府知事に立会川の改修工事の促進を請願した。",
        "description": "区史が引く請願書は、被害が広がった理由の一つに、改修工事が区間ごとに分けて行われているため、未改修の区間での被害が増したことを挙げ、改修は下流から順に上流へ進めてほしいと求めている。区史は、河川の改修で一部の地域の水害は減ったが、被害の程度が大きくなった地域が現れたり、水害の起きる場所が移ったりしたと整理する。",
        "year": 1931,
        "yearEnd": null,
        "yearText": "昭和6年（1931年）5月16日",
        "era": "showa-pre",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「昭和期前半の水害」84〜85頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1947-kathleen-typhoon",
        "name": "カスリーン台風で立会川が氾濫し、荏原・小山などが浸水する",
        "summary": "昭和22年9月13〜15日のカスリーン台風で、区内では立会川が氾濫し、小山・荏原・旗の台の各丁が浸水した。目黒川の本流は氾濫しなかった。",
        "description": "東京全体では利根川が決壊して荒川放水路より東の下町に大きな被害が出た水害だが、区史は品川区について、小山5・6丁目、荏原5・6・7丁目、旗の台1・2丁目の浸水を挙げる。このほか、西品川1丁目から平塚方面へ延びる目黒川の支谷や西大井4・5丁目の小さな谷、南大井でも内水氾濫による浸水があった。町丁目の名は区史が現行のものとして書いている。",
        "year": 1947,
        "yearEnd": null,
        "yearText": "昭和22年（1947年）9月13〜15日",
        "era": "showa-post",
        "areas": [
          "ebara",
          "oi"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「戦後の水害」85〜89頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1958-kanogawa-flood",
        "name": "狩野川台風で、区内の2,235戸が浸水する",
        "summary": "昭和33年9月26日の狩野川台風で、目黒川・立会川の氾濫と内水氾濫により、区内の浸水面積は約30万平方メートル、床上浸水1,295戸、床下浸水940戸に及んだ。",
        "description": "区史は、この水害が大河川の氾濫ではなく小河川の氾濫と内水氾濫によるものだった点を特徴に挙げる。浸水は東京の下町や多摩川下流のほぼ全域から、山の手台地の谷底低地まで広がった。区内の表では、西五反田・上大崎・東大井・西大井・戸越・平塚・中延・荏原・小山など広い範囲が被害地区に並び、区史が刊行された昭和48年（1973年）の時点では、戦後の水害の中で飛び抜けて大きいとされた。",
        "year": 1958,
        "yearEnd": null,
        "yearText": "昭和33年（1958年）9月26日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki",
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "同じ区史の「品川区の崖崩れ」の節は、この台風の日付を昭和32年9月26日と書いている。狩野川台風は昭和33年の災害で、戦後の水害の節と一覧表は33年としているため、そちらを採った。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「品川区の崖崩れ」91〜93頁"
          },
          {
            "claim": "戦後の水害の節の本文は、家屋の被害を「床上浸水1,295戸、床上浸水940戸」と書く。一覧表は床上1,295戸・床下940戸なので、後者は床下の誤りとして表に合わせた。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「戦後の水害」85〜89頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「戦後の水害」85〜89頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1958-kanogawa-cliff",
        "name": "狩野川台風の豪雨で、区内24か所の崖や擁壁が被害を受ける",
        "summary": "昭和33年9月26日の狩野川台風の大雨で、区内では崖や擁壁など24か所に被害が出た。被害は目黒川の左岸に集中している。",
        "description": "区史によれば、この日は日雨量が392.5ミリと気象庁の観測史上の記録で、最大の時間雨量は17〜18時の76ミリだった。区内の被害は、切土の崖で擁壁の無いもの7か所、擁壁のあるもの7か所、一部を盛土した崖10か所の計24か所。区史は、崖崩れが荏原台などの古い台地面を刻む谷の壁に集中する都内の傾向と一致すると述べ、立会川の流域に被害が無かったのは谷壁の高さや傾き、人の手の加わり方の違いが原因として考えられるとする。",
        "year": 1958,
        "yearEnd": null,
        "yearText": "昭和33年（1958年）9月26日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "この節は日付を昭和32年9月26日と書いている。狩野川台風は昭和33年なので33年とした。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「品川区の崖崩れ」91〜93頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「品川区の崖崩れ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1966-typhoon4-cliff",
        "name": "台風4号で、区内7か所で崖崩れが起きる",
        "summary": "昭和41年6月28日の台風4号で、区内の7か所で崖崩れが起きた。被害が出たのは狩野川台風のときと同じような地域だった。",
        "description": "区史は、この台風による崖崩れを狩野川台風以降の例として挙げる。同じ日の浸水被害は、区の調査の一覧表では西大井・南大井・南品川・北品川・西五反田などで、床上4戸・床下105戸とされている。",
        "year": 1966,
        "yearEnd": null,
        "yearText": "昭和41年（1966年）6月28日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「品川区の崖崩れ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1969-cliff-survey",
        "name": "東京都が崖と擁壁を調べ、区内で60か所が危険度大とされる",
        "summary": "昭和44年度、東京都首都整備局が都区内の崖・擁壁を調べ、品川区では1,657か所のうち60か所の危険度が大きいと指摘した。",
        "description": "危険度の大きい崖は、目黒川左岸の北品川と東五反田、目黒川右岸の西品川、そして西大井に集まっている。区史は、この調査を区内の崖崩れの記述の締めくくりに載せている。",
        "year": 1969,
        "yearEnd": null,
        "yearText": "昭和44年度（1969年度）",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「品川区の崖崩れ」91〜93頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1970-thunderstorm-tachiai",
        "name": "雷雨で立会川があふれ、床下浸水が529戸に及ぶ",
        "summary": "昭和45年9月3日の雷雨で、立会川が東大井3丁目付近であふれ、東大井で270戸、西大井4・5丁目で237戸などの床下浸水が出た。",
        "description": "羽田航空気象台の観測では雨量は35.5ミリだったが、2時間足らずに集中して降ったため、流れ下るのが速い区内の川と下水があふれた。区史はこれを、弱い雨が長く降るなら水害は起きにくく、短時間に強く降ると浸水するという性質の典型例として挙げる。昭和33年以降の水害一覧では、立会川が溢れたのは狩野川台風を除くとこの回だけで、ほかはすべて内水氾濫だった。",
        "year": 1970,
        "yearEnd": null,
        "yearText": "昭和45年（1970年）9月3日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "本文は被害を「計259戸」と書くが、内訳（270戸＋237戸＋22戸）を足すと529戸で、一覧表の床下浸水529戸と合う。本文の合計は誤りとみて、529戸とした。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「戦後の水害」85〜89頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "一 自然編（三）人為による自然の変化と災害「戦後の水害」85〜89頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1620-myokokuji-onari",
        "name": "将軍が妙国寺に44度も御成りになる",
        "summary": "元和6年から寛永12年までの約16年に、将軍が南品川の妙国寺を44度訪れたと、同寺の記録に残る。",
        "description": "区史は妙国寺の記録から、将軍の御成りの日付を44回分挙げる。最後は寛永12年10月2日で、以後の御成りは無い。この年は武家諸法度で大名の参勤交代が制度になった年にあたり、それまで将軍が西国大名の参勤を品川のはずれまで送迎し、そのついでに寺へ立ち寄っていたが、制度化とともにやめたことを記録が示すのだろうと、区史は解釈している（これは区史の見方で、記録自体が理由を述べているわけではない）。",
        "year": 1620,
        "yearEnd": 1635,
        "yearText": "元和6年（1620年）3月13日〜寛永12年（1635年）10月2日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-11e5d5f153"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「御殿山」401〜407頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1640-gotenyama-chakai",
        "name": "将軍家光が御殿山で大茶会を開き、沢庵も招かれる",
        "summary": "寛永17年9月16日、三代将軍徳川家光が毛利秀元に命じて御殿山で大規模な茶会を開いた。東海寺の沢庵も召された。",
        "description": "区史は『徳川実紀』をもとに、この茶会に家光をはじめ御三家・老中らが連なり、茶室などを新築して、金銀をあしらった膳具だけでも500人分を用意したと紹介する。東海寺にいた沢庵は酒を賜り、将軍に望まれて一首を詠んだ。区史は、参勤交代が確立して将軍が大名の送迎をしなくなった後も、御殿山の御殿は将軍家の行事に使われたらしいと述べる。",
        "year": 1640,
        "yearEnd": null,
        "yearText": "寛永17年（1640年）9月16日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1633-goten-umazoroe",
          "ev-1636-kobori-enshu-kencha"
        ],
        "relatedPeople": ["pe-takuan-soho", "pe-tokugawa-iemitsu", "pe-mori-hidemoto"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「御殿山」401〜407頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1651-suzugamori-keijo",
        "name": "鈴ヶ森の刑場が設けられる",
        "summary": "慶安4年、大井村浜川町の南、東海道の西側の田畑5反歩が召し上げられ、江戸の南の刑場として鈴ヶ森刑場がつくられた。",
        "description": "区史によれば、北の浅草小塚原に対する江戸の南の刑場が鈴ヶ森で、幕府の公文書では小塚原・鈴ヶ森とは呼ばず、単に「浅草」「品川」と書くことが多い。寛文11年（1671年）6月には一部を百姓地へ戻し、元禄10年の検地帳には「獄門場 1反2畝歩 村持」と出てくる。",
        "year": 1651,
        "yearEnd": null,
        "yearText": "慶安4年（1651年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "site",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-436b7b608c"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「鈴ヶ森の刑場」449〜450頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1772-kagata-ganbun",
        "name": "寄洲を新地にしたいと、猟師町の年寄らが願い出る",
        "summary": "明和9年9月、南品川猟師町の年寄と百姓が、目黒川河口の寄洲約5,000坪を新地にしたいと奉行所に願い出た。利田新地の始まり。",
        "description": "願書によれば、寄洲を耕地ではなく家作地として築き、猟師や小商人を置くこと、河口に溜まった土砂で築きながら川浚えも行うことが狙いだった。区史は、普通の新田開発と違い、はじめから町地をつくることをねらっていたとみる。幕府は翌安永2年閏3月、艀下船の差配役を条件とする案は認めないと申し渡し、年寄は願人から離れた。",
        "year": 1772,
        "yearEnd": null,
        "yearText": "明和9年（1772年）9月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1834-kagata-shinchi"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-086da1e672"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「利田新地の開発」408〜413（開発願書）頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1774-kagata-ninka",
        "name": "利田新地の築立てが認可される",
        "summary": "安永3年5月13日、願人の治兵衛に、約1町歩の新地を築くことが認可された。地代金は10両、鍬下年季は3年。",
        "description": "区史によれば、金主は江戸中橋の兵助、証人は多摩郡中野村の万右衛門で、完成の保証として万右衛門の持地8町歩を質地に入れた。新地から北品川宿へ架ける橋は長さ20間余・幅2間と定められた。この認可のとおり、4年目に検地を受けて高入れとなるはずだったが、波に洗われて工事が進まず、検地は何度も延期された。",
        "year": 1774,
        "yearEnd": null,
        "yearText": "安永3年（1774年）5月13日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1772-kagata-ganbun",
          "ev-1834-kagata-shinchi"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-086da1e672"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「利田新地の開発」413〜415（幕府の認可と実施計画）頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1803-kyowa-tsunami",
        "name": "享和3年の津波で、猟師町との証文が流される",
        "summary": "享和3年の津波で、利田新地の願人と南品川猟師町が取り交わしていた証文が流失した。",
        "description": "区史は、文化5年に利田新地の願人が猟師町あてに出した一札の中で、先の願人が約束していた証文が享和3年の津波で流失していることを理由に挙げていると記す。津波の規模や被害の詳細は、区史は述べていない。",
        "year": 1803,
        "yearEnd": null,
        "yearText": "享和3年（1803年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1774-kagata-ninka"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「治兵衛の死亡と願人の交替」416〜417頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1856-kagata-saikenchi",
        "name": "台場の築造で、利田新地が再び検地される",
        "summary": "安政3年12月、品川台場の工事で利田新地の一部が土置場や通路になったため再び検地が行われ、新地は2反4畝9歩に減った。",
        "description": "天保5年の検地で3反8畝余だった利田新地は、安政元年に始まる台場の築造で、堀をつくるための土置場と兵員の通行道が地内に設けられた。再検地ではそれらを除いた11筆が新地として改められた。明治の地券交付願では19筆5反9畝余となっており、区史は、このあたりが案外正確な実面積だったのではないかとみている。",
        "year": 1856,
        "yearEnd": null,
        "yearText": "安政3年（1856年）12月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1834-kagata-shinchi",
          "ev-1853-daiba-start"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-086da1e672"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「検地」417〜418頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1792-gundai-kaieki",
        "name": "関東郡代の伊奈氏が改易され、品川は大貫次右衛門の支配となる",
        "summary": "寛政4年3月、関東郡代の伊奈忠尊が家事不取締りで改易され、約200年続いた伊奈氏の郡代時代が終わった。品川地方の担当は代官の大貫次右衛門になった。",
        "description": "関東の天領は天正18年の家康の関東入部以来、伊奈氏が代々支配してきた。改易後は勘定奉行が郡代を兼ね、その下に5人の代官が土地を分けて支配する形になった。品川地方は大貫次右衛門が寛政4年4月から受け持ち、のち中村八太夫らが続く。区史が引く歴代代官の表は『品川町史』による。",
        "year": 1792,
        "yearEnd": null,
        "yearText": "寛政4年（1792年）3月",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「関東郡代」459〜463頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1805-kanto-torishimari",
        "name": "関東取締出役（八州廻り）が置かれる",
        "summary": "文化2年6月、関東の治安を強めるため、関東取締出役、俗にいう八州廻りが設けられた。",
        "description": "郡代の伊奈家が改易されてから、関東農村の治安はいっそう不安定になっていた。幕府は代官の手付のうち10年以上勤めた有能な8人を選び、手代や足軽をつけて、天領・私領の別なく月に1回、1か所7日ほどの日程で巡視させ、無宿者や博徒の取り締まりと農民の不穏な動きの監視にあたらせた。",
        "year": 1805,
        "yearEnd": null,
        "yearText": "文化2年（1805年）6月",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1792-gundai-kaieki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「関東取締出役の設置」483〜484頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1855-ansei-jishin",
        "name": "安政の大地震で、品川宿の家々が大破し、台場の建物も崩れる",
        "summary": "安政2年10月2日の夜の大地震で、品川宿は家数1,691軒のうち1,422軒が大破するなど大きな被害を受けた。人の被害は少なかった。",
        "description": "区史が引く三宿名主の報告では、品川宿は半潰14軒・大破1,422軒・小破160軒などで、怪我人は多いが命にかかわる者はいなかった。ただし寺社の門前地では4人の死者が出たらしい。品川台場では建物が崩れて地中に沈み、火災が4日間続き、守備の会津藩士に50人の死者が出た。台場の火薬には燃え移らなかった。周辺の村々は、東大森・馬込・小山など低地や河川下流の地帯で被害が目立ち、大井・戸越・上大崎・下大崎・居木橋などの台地上の村は被害が無かった。",
        "year": 1855,
        "yearEnd": null,
        "yearText": "安政2年（1855年）10月2日",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「安政の地震と品川地区」498〜506頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1863-kumiai-saikyoka",
        "name": "関東取締出役が、組合村の取り締まりを再び強める",
        "summary": "文久3年4月10日、幕府は関東取締出役を通じて組合村の取り締まりを再強化する触を出した。7月にはより具体的な指示を出した。",
        "description": "触は、文政の改革で組合村をつくった趣意に戻れと求め、朽ちた杭を建て直すこと、江戸の者が近郊の田畑をつぶして家を建てることを戒めることを定めた。桐ヶ谷村・谷山村などは連印帳の提出が遅れて督促を受けた。区史は、時期が幕末に近く世情が騒然としていたため効果は薄く、7月に取出役が品川宿へ出張して改めて強い触を出したと述べる。",
        "year": 1863,
        "yearEnd": null,
        "yearText": "文久3年（1863年）4月10日",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1805-kanto-torishimari"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「取締りの強化」506〜508頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1866-bushu-ikki",
        "name": "武州一揆が起き、品川方面の村々にも急ぎの廻状が回る",
        "summary": "慶応2年6月14日、武州の山間部で大一揆が起こり、武州7郡・上州2郡に広がった。品川方面の村々にも関東取締出役から廻状が回された。",
        "description": "物価高と長州征伐で困窮した山あいの人々が、飯能宿の米屋などを打ちこわしたのが発端で、参加者は10万人を超えるともいわれる。区史は、江戸周辺の大一揆で幕府の受けた衝撃も大きく、取締出役が「容易ならざる事件」として、一刻も遅らせず時刻を書き入れて順に回すよう廻状を出したと紹介する（下蛇窪村の伊藤家文書）。区内での打ちこわしがあったとは述べていない。",
        "year": 1866,
        "yearEnd": null,
        "yearText": "慶応2年（1866年）6月14日",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "war",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「武州一揆」512〜513頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1867-satsuma-yakiuchi",
        "name": "薩摩藩邸焼討ち事件が起き、脱出した浪士が品川沖へ向かう",
        "summary": "慶応3年12月25日の明け方、江戸の三田にある薩摩藩邸などが幕府方に焼き討ちされた。逃れた浪士約30人は品川沖の薩摩藩の汽船で脱出した。",
        "description": "討幕派が関東の浪士を藩邸にかくまって江戸の治安を乱し、幕府を挑発したため、庄内藩を中心とする約2,000人が藩邸を囲んだ。区史は、これが大坂の会津・桑名藩兵を激昂させて鳥羽・伏見の戦いにつながり、薩長が幕府武力討伐の口実をつかむことになったと整理する。品川宿は三田に近く、浪士の海上からの脱出路にもあたり、人ごとではない事件だった。",
        "year": 1867,
        "yearEnd": null,
        "yearText": "慶応3年（1867年）12月25日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「薩摩藩邸焼討事件」515〜517頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1867-satsuma-kaji",
        "name": "浪士隊が品川宿を通り、南品川で「薩摩火事」が起きる",
        "summary": "薩摩藩邸焼討ちの当日、逃れた浪士約50人が東海道を品川宿へ進み、空砲を撃ち込み、南品川で火事を起こした。品川では「薩摩火事」と呼ばれる。",
        "description": "下蛇窪村の名主見習の報告書によれば、浪士隊は歩行新宿の遊女宿で放火を思いとどまり、北品川宿の旅籠屋では関東取締出役の服部桂之助らと鉢合わせして双方が散り散りになった。南品川宿では旅籠屋と隣の煮売屋に空砲を撃ち込み、火薬を仕掛けた草箒を屋根へ投げ上げたところ、折からの烈風で燃え広がった。続いて問屋場の役人から刀を取り上げ、大井村御林町の家へ上がり込んで飯を食べたという。",
        "year": 1867,
        "yearEnd": null,
        "yearText": "慶応3年（1867年）12月25日",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1867-satsuma-yakiuchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「品川における薩摩浪士」517〜520頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1853-keiko-daiba-diary",
        "name": "伊藤景湖が品川台場の築造事務を記録する",
        "summary": "下蛇窪村の名主だった伊藤景湖は、品川台場の築造事務に携わり、工事の様子を日記に残した。",
        "description": "景湖は当時の芝高輪にあった如来寺境内の事務所に詰めた。区史が紹介する日記は嘉永6年8月20日から安政元年12月23日までを収め、台場の配置や船の姿を描いた彩色図も含む。",
        "year": 1853,
        "yearEnd": 1854,
        "yearText": "嘉永6年（1853年）〜安政元年（1854年）",
        "era": "kinsei",
        "areas": [
          "ebara",
          "shinagawa"
        ],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1853-daiba-start"],
        "relatedPeople": ["pe-ito-keiko"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「杜松斎景湖」1082〜1083頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1863-keiko-manuscripts",
        "name": "伊藤景湖が大野景山の地誌を書き写す",
        "summary": "下蛇窪村の伊藤景湖は、大井村の大野景山が編んだ『南浦地名考』と『大井邑地名録再校』を書き写した。",
        "description": "『南浦地名考』は大井を中心に品川・大崎・荏原などの地名を扱う。区史編さんの際、伊藤家に伝わる写本の表紙の記載から、著者が景山であることが確認された。",
        "year": 1863,
        "yearEnd": null,
        "yearText": "文久3年（1863年）4月",
        "era": "kinsei",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1808-keizan-nanushi",
          "ev-1812-keiko"
        ],
        "relatedPeople": [
          "pe-ono-keizan",
          "pe-ito-keiko"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「杜格斎景山」1078〜1079頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1865-keizan-kuhi",
        "name": "大井の鹿島神社に大野景山の句碑が建てられる",
        "summary": "大井村の名主を務めた俳人、大野景山をしのび、後任の大野永綏が句碑を建てた。",
        "description": "区史によると、碑の裏には永綏が書いた鹿島神社と来迎院の由来や、来迎院にあった柳の清水についての文章が刻まれた。永綏も俳人で、乙雨と号し、のちに五世杜格斎を継いだ。",
        "year": 1865,
        "yearEnd": null,
        "yearText": "元治2年（1865年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1808-keizan-nanushi"],
        "relatedPeople": ["pe-ono-keizan"],
        "relatedPlaces": ["pl-1571b5feff"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「杜格斎景山」1080頁"
          }
        ],
        "verifiedAt": "2026-11-22"
      },
      {
        "id": "ev-1842-shinagawa-juku-daka",
        "name": "品川宿の石高が、南北あわせて990石余と書き上げられる",
        "summary": "天保13年の「宿方明細書上帳」は、南北品川宿の合計高を990石9斗5升9合と記す。",
        "description": "区史によれば、天保13年の「宿方明細書上帳」では、南北両品川宿の合計高が990石9斗5升9合で、そのうち南品川宿が545石5斗7升2合、北品川宿が445石3斗8升7合である。南品川宿の内には猟師町9石3斗6升6合7勺が、北品川宿の内には歩行新宿30石3斗3升3合が、それぞれ含まれている。",
        "year": 1842,
        "yearEnd": null,
        "yearText": "天保13年（1842年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1695-ryoshimachi-kenchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「品川宿」391〜396頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1802-shinagawa-juku-population",
        "name": "品川宿の家数と人口が、65年間の比較で増える",
        "summary": "享和2年から慶応2年までに、品川宿の家数は1603軒から1678軒に、人口は6120人から7554人に増えた。家数は途中で一度減っている。",
        "description": "区史によれば、享和2年から慶応2年までの65年間の比較で、品川宿の家数は1603軒から1678軒へ、人口は6120人から7554人へと大きく増えた。区史の「品川宿の家数人数表」では、家数は文政11年に1572軒、天保14年に1561軒と途中で減ってから慶応2年に増えており、人口は6290人、6890人、7554人と増え続けている。男女比では女性の数がいちじるしく多く、天保14年は男3272人に対して女3618人である。区史は、この地が江戸の一大遊興地で、その種の女性が非常に多かったことによると考えられるとし、そうした女性が少なかったと思われる猟師町だけは男女がほぼつり合っていることを、その裏づけに挙げる。",
        "year": 1802,
        "yearEnd": 1866,
        "yearText": "享和2年（1802年）〜慶応2年（1866年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「品川宿」391〜396頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1695-shimo-hebikubo-kenchi",
        "name": "下蛇窪村が検地を受け、村高が275石余と定まる",
        "summary": "元禄8年の検地で下蛇窪村の村高は277石8斗3升6合とされ、うち長徳寺の朱印地2石5斗を除いた275石3斗3升6合が実際の村高となった。",
        "description": "区史によれば、下蛇窪村では寛永21年7月に検地があり、寛文11年8月に再検地があったが、その結果は明らかでない。元禄8年には織田越前守の検地があり、村高277石8斗3升6合のうち長徳寺の朱印地が2石5斗あるので、実際の村高は275石3斗3升6合となった。反別は37町9反20歩で、田は53石8斗9升8合（6町4反8畝5歩）、畑は221石4斗3升8合（31町4反2畝15歩）である。村の成立は、天正19年に長徳寺の朱印地が村内に割られていることから、かなり古いと思われるが、正確なことは分からないという。",
        "year": 1695,
        "yearEnd": null,
        "yearText": "元禄8年（1695年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「下蛇窪村」433〜435頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1658-shimo-hebikubo-kosuu",
        "name": "下蛇窪村の家数が、品川用水の水を当て込んで3倍に増える",
        "summary": "下蛇窪村の家数は万治元年の15軒から寛政11年の46軒へと、およそ3倍に増えた。",
        "description": "区史が引く数字では、下蛇窪村の家数は万治元年に15軒（72人）、延宝4年に22軒（119人）、寛政11年に46軒（241人）、明治8年に57軒（311人）と増えている。区史は、この急増の理由を、村の水田のほとんどが品川用水の水に頼っており、品川用水ができた寛文年間以降に、その水を当て込んで田地が開発されたためと見る。その作業は元禄8年の検地のころまでに、ほぼ終わっていたのであろうという。",
        "year": 1658,
        "yearEnd": 1799,
        "yearText": "万治元年（1658年）〜寛政11年（1799年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "life",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1695-ishibashi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「下蛇窪村」433〜435頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1814-oi-mura-nengu-warituke",
        "name": "大井村の年貢割付状が、村高1655石余を記す",
        "summary": "文化11年の年貢割付状は、大井村の村高を1655石1斗5升1合4勺と記す。品川区域の村々のなかで最大の村である。",
        "description": "区史によれば、文化11年の「戌可納御年貢割付之事」（『大井町誌』所収）に、大井村の総石高は1655石1斗5升1合4勺、反別は199町8反7畝19歩とあり、うち田は572石8斗1升9合4勺（60町6反1畝15歩）、畑は1082石3斗3升2合（139町2反6畝4歩）である。大井村では寛永の検地のあと、元禄10年12月にも検地が行われ、その後少しずつ新田を繰り入れてこの石高になった。区史は大井村を品川区域の村々のなかで最大の村と述べる。",
        "year": 1814,
        "yearEnd": null,
        "yearText": "文化11年（1814年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「下蛇窪村の年貢」551〜554頁、四 近世編（一）品川区地域の町と村「大井村」437〜443頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1683-oi-mura-nengu-mishin",
        "name": "大井村が年貢の未進を責められ、名主らが田畑を売って納める",
        "summary": "天和3年、大井村は未納の年貢米1000俵と金500両余を納めるよう迫られ、名主や年寄の家族が牢に入れられた。",
        "description": "区史によれば、幕府の収入の大半を占めた鉱山の産出が寛永末年ごろから減り、貿易の収入も乏しくなって、延宝8年に綱吉が将軍になったときには、天領400万石の年貢以外に頼る財源がなくなっていた。このため大井村は天和3年に、年貢の未進分である米1000俵と金500両余をすぐに納めるよう求められ、名主と年寄の妻子が小杉の百姓牢に入れられ、手錠をかけられる者も出た。名主は店屋敷を65両で、相名主は田畑と家屋敷を130両余で売り払うなど苦心し、元禄14年3月9日に米20俵5斗2合5勺を納めて、残りを29俵2斗9升4合5勺まで減らした。",
        "year": 1683,
        "yearEnd": 1701,
        "yearText": "天和3年（1683年）〜元禄14年（1701年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「大井村の場合」465〜468頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1827-oimori-yoriba-kumiai",
        "name": "大森を中心とする37か村が組合村に組織され、大井村の名主が触頭となる",
        "summary": "文政10年、幕府は関東一円を組合村に組織し、大森村を中心に37か村で大森組寄場組合をつくった。",
        "description": "区史によれば、文政10年に幕府が関東一円を組合村に組織するにあたり、大森村を中心に37か村をまとめて大森組寄場組合がつくられた。その下にさらに小組合が置かれ、品川区域では大井・下蛇窪・上蛇窪・戸越・桐ケ谷・上大崎・下大崎・谷山・居木橋・二日五日市の10か村が一つの小組合となり、大井村の名主が触頭として、法令の伝達や諸役の割り付けにあたった。区史はこれを、大庄屋に似た役目と見ている。",
        "year": 1827,
        "yearEnd": null,
        "yearText": "文政10年（1827年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "shinagawa"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1805-kanto-torishimari",
          "ev-1863-kumiai-saikyoka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「村役人」463〜464頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1725-shimo-hebikubo-jomen",
        "name": "下蛇窪村で定免が始まり、明治4年まで続く",
        "summary": "享保10年、下蛇窪村の年貢は、その年の出来によらず一定額を納める定免になった。",
        "description": "区史によれば、下蛇窪村で定免が始まるのは享保10年で、年期は異なりながらも幕末・明治まで続く。最初は享保12年までの3か年、以後は寛政4年まで5か年期の定免が、宝暦6・7年の2か年を除いて13回続いた。寛政8年からは10か年期の定免の時代となり、慶応2年から明治8年までとされた最後の期間も、実際には明治4年で下蛇窪村の年貢免状は終わりになっている。年貢免状が残るのは延宝8年から明治4年までである。",
        "year": 1725,
        "yearEnd": null,
        "yearText": "享保10年（1725年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「下蛇窪村の定免」541〜544頁、「下蛇窪村の年貢」551〜554頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1720-shimo-hebikubo-takagake",
        "name": "下蛇窪村の年貢免状に、高掛三役の賦課が初めてあらわれる",
        "summary": "享保5年の年貢免状に、高掛三役の一つである御伝馬宿入用が見える。五街道の宿駅の費用にあてる賦課である。",
        "description": "区史によれば、下蛇窪村で高掛三役が年貢免状に最初に顔を出すのは、享保5年からである。御伝馬宿入用は宝永4年に五街道の宿駅に宿手代を置いたとき、その給米にあてるために課したもので、正徳2年に宿手代を廃止したあとも徴収され、五街道の問屋・本陣などへの給米や宿駅の費用にあてられた。課率は享保6年に高100石につき米6升と定められ、下蛇窪村では高275石分で1斗6升5合となる。この額は弘化元年まで続き、弘化2年に1斗6升6合と1合だけ増えて、明治元年まで続いた。",
        "year": 1720,
        "yearEnd": null,
        "yearText": "享保5年（1720年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「品川区地域の高掛物」564〜573頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1639-tokaiji-yaban",
        "name": "東海寺の夜番に、近在の村々が人足を出す",
        "summary": "寛永16年から、近在の村々が毎夜9人ずつ東海寺の夜番に人足を出した。下蛇窪村は月に6人、年72人を出した。",
        "description": "区史によれば、東海寺は将軍家光の命で沢庵が寛永14年に着工、翌15年に落成した寺で、寛永16年から近在の村々が毎夜9人ずつ人足を出し、境内4か所の番屋に詰めて夜番をした。はじまりは普請の材木の監視だといわれるが、夜番に出る村人は、沢庵が逃げ出さないよう幕府が見張らせたのが始まりと信じ、「沢庵番」と呼んだと伝わる。文政7年の下蛇窪村は月に6人ずつ、年72人（閏年は78人）の夜番人足を出し、近くで火事があれば火消の駆けつけ人足を16人出すことになっていた。嘉永3年の下大崎村は夜番が月7人、駆けつけが18人と、少し多かった。近火のときは近郷22か村から合わせて500人が駆けつける定めだった。",
        "year": 1639,
        "yearEnd": null,
        "yearText": "寛永16年（1639年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1638-tokaiji"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「農村部」575〜579頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1811-kera-mushi-jonou",
        "name": "鷹の餌のけら虫を、九か村が2万2500匹納める",
        "summary": "文化8年の「下大崎村御用留」によれば、大井村など9か村がけら虫2万2500匹を捕えて納めた。",
        "description": "区史によれば、鷹の生き餌にするけら虫やみみずは、餌差が直接採るのではなく、江戸周辺の村々に上納させた。文化8年の「下大崎村御用留」には、大井村・下蛇窪村・二日五日市村・上蛇窪村・戸越村・桐ケ谷村・上大崎村・下大崎村・居木橋村の9か村から、けら虫2万2500匹を捕えて納めたとある。品川区域の村々は将軍家の御鷹場に当たり、鷹場の整備や鷹狩のための人足も負担していた。",
        "year": 1811,
        "yearEnd": null,
        "yearText": "文化8年（1811年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「放鷹に関する職制」495〜498頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1885-reigenji-kasoba",
        "name": "桐ケ谷の霊源寺から、火葬場が分離する",
        "summary": "明治18年、桐ケ谷の霊源寺と火葬場が分かれた。霊源寺は、江戸時代から近郷に知られた火葬寺だった。",
        "description": "区史によれば、『新編武蔵風土記稿』の桐ケ谷村の項に、霊源寺という浄土宗の寺が見え、寺内に荼毘所があって、近郷の寺院から送られてくる葬送の者をここで荼毘にふすと注記されている。開基の霊源が寛文6年に死んでいるので、江戸時代の初期に開かれた寺とみられる。火葬が珍しかった時代に、この寺は早くから火葬寺として近在に知られたのであろうと区史は述べる。明治18年に寺と火葬場が分離し、今日の桐ケ谷の火葬場につながった。",
        "year": 1885,
        "yearEnd": null,
        "yearText": "明治18年（1885年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "life",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「火葬寺」428〜429頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1580-hasegawa-nawa",
        "name": "大井村に「長谷川縄」の呼び名が伝わる",
        "summary": "天正8年ごろ、地頭が行った検地の縄が厳しく、大井村の人々が貢租に耐えられず「長谷川縄」と唱えたと伝わる。",
        "description": "区史によれば、「長谷川縄」は『新編武蔵風土記稿』に出てくる言葉で、大井村の地頭の長谷川豊前守が、天正8年ごろにこの土地を検地した際、測る縄が大変きつかったため、村民が貢租に耐えかね、暴政の張本として「長谷川縄」と唱えたのだという。江戸時代の記録を通じて伝わる話で、区史は伝えとして紹介している。",
        "year": 1580,
        "yearEnd": null,
        "yearText": "天正8年（1580年）ごろ",
        "era": "chusei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "tradition",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「大井村」437〜443頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1251-samesu-same",
        "name": "品川沖に大きな鮫が漂ったという話が、鮫洲の地名の由来として伝わる",
        "summary": "建長3年に品川沖で大きな鮫の死骸が漂ったという伝えが、鮫洲の地名の由来として語られる。",
        "description": "区史によれば、鎌倉時代の建長3年に、品川沖に大きな鮫が死んで漂っていたという話が、鮫洲の地名の由来として伝わる。弘化2年9月の「沿革御調ニ付品川領宿村書上控」にもほぼ同じ話があり、そちらには鮫が揚がったのは建長3年5月7日と月日まで書かれている。区史は真偽は分からないとし、地名伝説としてはよくある種類のものと述べる。昭和7年刊の『大井町史』には、そのとき揚がった鮫の頭骨とされるものの写真が口絵に載っている。",
        "year": 1251,
        "yearEnd": null,
        "yearText": "建長3年（1251年）",
        "era": "chusei",
        "areas": ["oi"],
        "categories": ["placename"],
        "certainty": "tradition",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「鮫洲」443〜445頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1667-shinagawa-yosui-kaisetsu",
        "name": "品川用水が灌漑用水として開かれる",
        "summary": "寛文7年、旱害に苦しむ品川領の村々の要望で、細川家の屋敷の泉池用だった水路が灌漑用水に転用された。寛文9年に幕府の費用で拡張された。",
        "description": "区史によれば、品川用水の前身は、寛文2年に肥後熊本藩主の細川家が戸越・蛇窪両村の入会地に抱屋敷4万5000坪を拝領し、庭の泉池用に水を引いた水路だという。寛文3〜4年に武州多摩郡野川村から仙川用水を分水して引き入れた。寛文6年に細川家で水が不用となり、この水路を灌漑用水に使いたいと願い出て、翌7年、品川御伝馬宿と定助郷の村々の救済として許可された。ただ従来の水路は細く流れも悪かったため、寛文9年6月に堀浚いと拡張の工事が行われ、費用は幕府が出し、工事は町人たちが請け負った。",
        "year": 1667,
        "yearEnd": 1669,
        "yearText": "寛文7年（1667年）〜寛文9年（1669年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1695-ishibashi",
          "ev-1658-shimo-hebikubo-kosuu",
          "ev-1994-asahi-koen",
          "ev-1932-yosui-keitaku-hi",
          "ev-2016-kodogoe-bashi-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川用水の開設」811〜815頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1691-yosui-kaishu",
        "name": "品川用水に水が届かなくなり、幕府の立会いで大改修が行われる",
        "summary": "開設から20年の元禄2年、品川用水は品川領の村々まで水が届かなくなった。元禄4年に大改修が行われ、元禄5年に分水口の大きさが協定された。",
        "description": "区史によれば、寛文9年に開設された品川用水は、20年後の元禄2年に、肝心の品川領の村々まで水が届かなくなった。上流の上仙川村は開設以前から引水していたので自村の用水に不足のないようにと主張し、元禄3年5月に品川領9か村と出入になった。翌元禄4年、勘定所普請方の立会いで大規模な改修工事が始まり、区史はこれで用水がまったく整備されたと見る。元禄5年2月には各村の分水口の大きさの協定が結ばれた。大改修ののち、幕府の手で用水沿いの5か所に高札が建てられている。",
        "year": 1689,
        "yearEnd": 1692,
        "yearText": "元禄2年（1689年）〜元禄5年（1692年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "water",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1667-shinagawa-yosui-kaisetsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「上流分水口の閉鎖と用水の整備」815〜818頁、「用水の管理」823〜825頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1710-yosui-gofushin",
        "name": "品川用水が傷み、幕府の費用で伏せ替えの御普請が行われる",
        "summary": "宝永7年、水の流れが不足して田が荒れ、御伝馬宿・定助郷とも立ち行かないと訴え、御普請で伏せ替えが行われた。",
        "description": "区史によれば、品川用水は幕府の費用で造られた用水で、元禄4年の大改修のほか、重要な箇所の修復も幕府の手で行われた。宝永7年には、水行が不足して多くの場所が無田になり、御伝馬宿も定助郷も立ち行かなくなったと訴え出て、伏せ替えの御普請が実施された。ただ「御普請」といっても、宝暦11年の修復願いには、材木・鉄物・大工の賃金は幕府の費用だが、人足と諸色は品川領9か村組合の百姓役で出していると書かれており、農民の負担もあった。天保4年には土抱石垣が崩れて水洩れがひどいとして、永久保存のために石で造り直したいと願い出ている。",
        "year": 1710,
        "yearEnd": null,
        "yearText": "宝永7年（1710年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "water",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御普請と自普請」818〜822頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1754-yosui-suiryo-seigen",
        "name": "品川用水の取水量が絞られ、村々が増量を願い続ける",
        "summary": "品川用水は玉川上水の水を引くため、上水が不足すると取入口の開き方を絞られた。宝暦4年から、組合村々は水が届かないと訴えている。",
        "description": "区史によれば、宝暦4年に品川用水組合の村々は代官所へ、9里あまりの遠路を引いてくるので、分水口をすべて明けても水が届かないと訴えた。天明8年の答申書には、取入口の圦樋は以前は全開または半開を許されたが、近年は上水不足ということで開きを絞られているとある。享和2年からは定式として三分明きと定められ、上水不足の折には二分明きを命じられることも多く、増明願がしばしば出された。文化3年の増明願は、玉川上水から引水する他の用水は堀筋が短くて1〜2時間で田に水が行き届くが、品川用水は遠路のため、日照りが続くと昼夜2日がかりでようやく到達すると訴えている。",
        "year": 1754,
        "yearEnd": 1806,
        "yearText": "宝暦4年（1754年）〜文化3年（1806年）",
        "era": "kinsei",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「用水量の制限」822〜823頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1722-mita-yosui-hajimaru",
        "name": "三田上水が廃止され、旧上水が三田用水として灌漑に使われる",
        "summary": "享保7年10月、芝・金杉辺の水道だった三田上水が廃止された。残り水で田を作っていた14か村の願いで、旧上水が灌漑用水になった。",
        "description": "区史によれば、三田用水の前身は、寛文4年11月に幕府評定所が命じて開かせた三田上水で、芝・金杉辺の飲料水の水道だった。元禄11年には麻布御殿（白金御殿）にも引水され、白金上水とも呼ばれた。この御殿が焼失し、享保7年10月に上水は廃止された。それまで上水の残り水で田に作付けしていた14か村はたちまち用水に困り、旧上水を灌漑用水に利用したいと願い出て許可され、三田用水と呼ぶようになった。14か村には北品川宿・上大崎村・下大崎村・谷山村が含まれ、玉川上水から世田谷領下北沢村地内で分水して、二里余りを経て目黒川に注いだ。",
        "year": 1722,
        "yearEnd": null,
        "yearText": "享保7年（1722年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「三田用水」826〜828頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1658-obayashi-ura-iten",
        "name": "芝金杉の漁師6戸が、大井村の御林に移り住む",
        "summary": "万治元年、芝金杉の海辺が大名屋敷の用地になり、そこに住んでいた漁師6戸が大井村の御林という海岸に代地を与えられて移った。御林猟師町の始まりとされる。",
        "description": "区史は、元治元年に芝金杉・本芝の両浦から町奉行所へ出した書類に、御林浦の成立の事情が述べられているとして紹介する。それによると、万治元年に芝金杉の海手およそ3町が、磯付から地方の屋敷地にかけて御用地になり、因幡鳥取藩主の屋敷が築かれることになって、そこに住んでいた猟師6戸が、大井村のうち御林という海岸沿いの場所に代地を与えられて移転し、漁業を営んだ。このため、ここを御林猟師町と呼ぶようになったという。区史はほかに、慶長のころに駿河から移住した兄弟が鯛網を許されて以来、猟師が増えたという説や、正保4年に駿河から漁夫の一族が移住して漁業を始めたという話も伝える。",
        "year": 1658,
        "yearEnd": null,
        "yearText": "万治元年（1658年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、大井御林浦ができた年を万治2年（1659）とする。同じ元治元年の書上を引きながら、この項目の区史は万治元年としている。",
            "ref": "sgw-rekishikan-kaisetsu-17",
            "locator": "2頁「大井御林浦」"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「御林浦の成立」831〜833頁"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-17",
            "locator": "2頁「大井御林浦」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1378-shinagawa-minato-hobetsusen",
        "name": "品川湊に出入りする船に、帆別銭が課される",
        "summary": "永和4年、武蔵の守護が、神奈川・品川湊などに出入りする船に帆別銭を課し、寺の造営費にあてるよう命じた。",
        "description": "区史によれば、永和4年8月3日、武蔵の守護が守護代に対して、神奈川・品川湊などに出入りする船に帆別銭を課し、寺の造営費にあてるよう命じた史料がある。このほか湊船帳・帆別銭納帳などの史料から、品川湊が持っていた船の量は相当なものだったことが分かると区史は述べ、これを近世の品川浦の成立の前段として位置づけている。",
        "year": 1378,
        "yearEnd": null,
        "yearText": "永和4年（1378年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1392-minatobune-cho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川浦の成立」830〜831頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1799-okyubune-warituke",
        "name": "江戸の出水に備えて、品川猟師町などに救助船が割り当てられる",
        "summary": "寛政11年、江戸の出水の際の救助のため、品川猟師町・御林町などの浦に100艘の船を出すよう割り当てられた。品川からは10艘を出した。",
        "description": "区史によれば、文政7年の「宿差出明細帳」に、寛政11年の郡代の勤役中、深川猟師町・金杉町・本芝町・品川猟師町・大井御林町・羽田猟師町と、「三大森村」と記された浦に対して、100艘の舟を割り当てて差し出すよう命じられたとある。羽田猟師町は、江戸が出水のときは同様に満水となり救助の船を出せないとして免除を願って許され、不足分はほかの浦々に増舟が命じられた。天保14年の「宿方明細書上帳」には、寛政11年以降、8か所で御救船51艘とあり、一艘の差異はあるが、品川からは10艘で変わりがない。",
        "year": 1799,
        "yearEnd": null,
        "yearText": "寛政11年（1799年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "variants": [
          {
            "claim": "区史は割り当て先の一つを「三大森村」と記す。天保14年の記録は救助船の出し先を8か所とするが、区史の列挙は7つで数が合わず、「三」が別の浦の名の欠けなのか誤植なのか判断できないため、この浦の名は断定していない。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「浦役」840〜842頁"
          }
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「浦役」840〜842頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1816-uchiwan-44ura-gitei",
        "name": "内湾の44か浦が議定を結び、漁具を38種に限る",
        "summary": "文化13年6月、武蔵・相模・上総の44か浦の代表が神奈川に集まり、新興の漁村の進出を防ぐ議定を結んだ。使える漁具は38種に限られた。",
        "description": "区史によれば、享保17年には、金杉・本芝・大井御林町・羽田猟師町が、大森村と品川猟師町の漁民が「作り藻」でイカをとりつくしてしまうと訴えるなど、磯付村の勢力が強まり、新しい漁法や漁具をめぐる争いが続いた。そこで文化13年6月、武蔵・相模・上総3か国の44か浦の代表が新興の漁村の進出をはばむために神奈川で集会を開き、春に浦方が集まって取り締まりを相談すること、新規の漁猟は禁止のままとすること、申し合わせを忘れた村方には浦方が掛け合うことの3か条を申し合わせた。同時に漁具を38種類に限り、これを漁具三十八職という。区史は、これが近代の内湾漁業法の基礎になったと述べる。",
        "year": 1816,
        "yearEnd": null,
        "yearText": "文化13年（1816年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1732-tsukuri-mo-dispute", "ev-1862-kogeta-dispute"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「四十四ヵ浦の議定」850〜851頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1826-taiami-sojo",
        "name": "鯛網猟をめぐって、御菜八か浦と三十六か浦が争う",
        "summary": "文政9年11月、鯛網猟をめぐって御菜八か浦と、八か浦以外の36か浦が対立した。翌10年4月に示談が成立した。",
        "description": "区史によれば、文政9年11月、鯛網猟をめぐって、御菜八か浦と、八か浦以外の相模・武蔵・上総の36か浦が対立した。江戸内湾の44か浦は漁業専業の村落で、漁業の稼ぎ方は互いにさしさわりのないよう、新規の企ては文化13年の議定で禁止されているはずだ、という主張がなされた。翌文政10年4月に示談が成立した。",
        "year": 1826,
        "yearEnd": 1827,
        "yearText": "文政9年（1826年）〜文政10年（1827年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1816-uchiwan-44ura-gitei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「鯛網猟をめぐる紛争」852〜854頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1840-isotsuki-sojo",
        "name": "御菜八か浦と磯付18か村が争い、天保13年に示談となる",
        "summary": "天保11年、御菜八か浦と磯付の18か村の間に漁をめぐる紛争が起き、天保13年11月に示談となって済口証文が取り交わされた。",
        "description": "区史によれば、天保11年に、御菜八か浦と磯付18か村の間に紛争が生じた。この出入は天保13年11月に示談となり、済口証文が取り交わされた。示談の条項には、村々の者が魚貝類を少々、生活の品と代替することは、しきたり通り享保15年の御裁許を固く守ることとある。享保15年の裁許の内容は不明だが、区史は、とった魚貝類を少しばかり他の生活必需品と交換する程度なら許されたのであろうと推測している。",
        "year": 1840,
        "yearEnd": 1842,
        "yearText": "天保11年（1840年）〜天保13年（1842年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1826-taiami-sojo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「磯付村との争論」854〜855頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1768-shichiya-kabu",
        "name": "品川宿の質屋が48人に定められる",
        "summary": "明和5年、品川宿の質屋は48人と定められた。以後は株数が変わらず、実際に営業する者の数だけが移り変わった。",
        "description": "区史によれば、品川宿の質屋は明和5年に人数48人と定められ、株数の変動はなかったが、実際に営業している者の数には移動があった。安政2年の書上には、南品川宿4軒・北品川宿5軒・歩行新宿10軒の計19軒が営業を休んでいるとある。歩行新宿の質屋仲間は安永6年8月に仲間規約をつくり、安永8年8月には、質屋以外の素人が損料貸しをすることを禁じる訴えが認められた。天保14年の「宿方明細書上帳」では損料屋が8軒とあり、質屋から独立した業種になっていた。",
        "year": 1768,
        "yearEnd": null,
        "yearText": "明和5年（1768年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「質屋と古鉄商」892〜896頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1829-beikoku-jikikai-sosho",
        "name": "品川宿の米穀商が、江戸の問屋から「直買」を訴えられる",
        "summary": "文政12年、品川宿・大井村御林町・目黒・渋谷辺の米穀商が、産地から直接買い付けているとして、芝金杉の地廻り米問屋に訴えられた。和解は翌年9月だった。",
        "description": "区史によれば、文政12年、品川宿・大井村御林町・目黒・渋谷辺の米穀商が、在方から船積み・岡付ともに自由に直接買い付けていると、芝金杉の地廻り米問屋から訴えられた。この年の3月の大火で市中の問屋や春米屋が多数焼けたことから、9月限りで在方直買が許可され訴訟は中断したが、期限が過ぎても直買はやまず、以前にも増して盛んになって再燃し、文政13年9月に和解が成立した。同じ文政12年には、南品川宿の小売の薪炭商が無株で直接買い付けていると、川辺炭薪問屋からも訴えられている。",
        "year": 1829,
        "yearEnd": 1830,
        "yearText": "文政12年（1829年）〜文政13年（1830年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「江戸問屋との関係」886〜888頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1841-kabunakama-teishi",
        "name": "株仲間の停止で、品川宿の小売商が直買しやすくなる",
        "summary": "天保12年12月、株仲間の停止令が出された。品川宿の商人は直接買い付けを許され、嘉永4年の株仲間の再興では、在方商人も旧来の問屋商人と対等に扱われた。",
        "description": "区史によれば、天保12年12月に株仲間の停止令が出され、問屋仲間・組合などと名乗ることが禁じられた。弘化3年10月の南品川宿から代官への答申書には、商品は江戸の問屋から仕入れる定めだったが、天保13年の御改革で、江戸・在方とも問屋仲間を名乗ってはならないことになり、これまで扱っていない商品も諸国から自由に取引してよいと命じられ、それ以来、大坂・兵庫から入る米穀・乾物などを懇意の荷主から直接買って宿内などに売っていると述べる。区史は、直売買の公認が江戸周辺の在方商人の成長に拍車をかけ、嘉永4年の株仲間の再興にあたって、かれらの存在が幕府に認められ、旧来の問屋商人と平等に扱われることになったと述べる。",
        "year": 1841,
        "yearEnd": 1851,
        "yearText": "天保12年（1841年）〜嘉永4年（1851年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1829-beikoku-jikikai-sosho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「天保の改革と品川の商業」901〜904頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1843-shimogoe-nedan",
        "name": "品川宿が、下肥の値段と桶の大きさを取り決める",
        "summary": "天保14年、品川宿は下肥の値段を取り決めた。金1分につき平店は15荷、旅籠屋は20荷で、旅籠屋の方が安かった。",
        "description": "区史によれば、江戸周辺の農村は武家屋敷や町家と契約し、屎尿を汲み取らせてもらう代わりに下肥料（下掃除金）を納めた。品川宿では天保14年に下肥料の価格を取り決めており、平店は金1分につき15荷、旅籠屋は金1分につき20荷で、旅籠屋の方が安い。同時に桶の大きさを1荷4斗4升の積もりとし、村の名主が桶に焼印を押し、焼印の鑑を1枚、宿方の名主に渡すことにしている。下肥の商品価値が上がると仲買人が現れ、中延村の農家が下肥の仲買をして、大名家の屋敷の下肥を農家に売りさばいていたことも、その家の史料から分かる。",
        "year": 1843,
        "yearEnd": null,
        "yearText": "天保14年（1843年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川の農業」807〜811頁"
          }
        ],
        "verifiedAt": "2026-11-23"
      },
      {
        "id": "ev-1923-shinsai-higai-kyuugo",
        "name": "関東大震災で品川区域の家屋が倒れ、避難民の救護が翌年1月まで続く",
        "summary": "大正12年9月1日の関東大震災で、品川町と大井町は家屋の全半壊や死者を出した。大崎では陸軍の衛生材料廠から出た火が民家26棟に延びたが、区域の被害は市内より軽く、東京の被災者を受け入れる側になった。",
        "description": "区史によれば、品川町では家屋の全壊45戸・半潰502戸、被害者は1,783人に及び6人が圧死した。大井町では全壊38戸・半潰115戸で、圧死20人、傷死5人のほか、区外で亡くなった町民が14人いた。火災は大井・平塚にはほとんど起きず、大崎で陸軍衛生材料廠の薬品が自然発火して周辺の民家26棟に延びたのが最大で、三共製薬品川工場も半棟を焼いて鎮火した。一方、東京市内や横浜・川崎で被災した人びとが区域に流れ込み、品川町は避難所を7か所、大井町は4か所設けて炊き出しを行った。親戚や知人を頼って身を寄せた人は、品川町・大井町あわせて一時3万人以上、大崎町で2万5000人に及んだ。救護活動は翌年1月まで続いた。",
        "year": 1923,
        "yearText": "大正12年（1923年）9月1日",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi",
          "osaki"
        ],
        "categories": [
          "nature",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-shinsai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「未曽有の大震災」「罹災者の救助活動」442〜446頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1923-kaigenrei-ryugen",
        "name": "戒厳令下で流言が広まり、品川区域で朝鮮人が襲われる",
        "summary": "関東大震災の翌日、「朝鮮人が暴動を起こす」という根拠のない流言が区域にも広まった。自警団を組んだ住民が、大井町・大崎町・平塚村・品川町で朝鮮人らに暴行を加え、死者も出た。",
        "description": "区史によれば、震災翌日の大正12年9月2日、政府は東京市と荏原郡などに戒厳令を施行し、荏原郡は南警備隊の管轄になった。品川駅に検問所が置かれ、陸路でも大井の八ツ山下と大崎の五反田に検問所が設けられた。この日の午後、横浜方面から来た避難者によって流言が区域に伝わり、夕方には日本刀や鳶口を持った町民が自警団を組んだ。大井町の八ツ山下では、爆弾を持っているとして一人の朝鮮人が重傷を負わされたが、爆弾とされたのは缶詰とビールだった。大崎町桐ケ谷では朝鮮人5人が、平塚村下蛇窪でも2日間で2人が重傷を負わされ、品川町では朝鮮人と見誤られた町民が亡くなった。区史は、震災後の調査で朝鮮人の放火や暴行の事実は全く無かったと述べ、流言の根は朝鮮人への蔑視にあったと記している。",
        "year": 1923,
        "yearText": "大正12年（1923年）9月2日〜",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1923-shinsai",
          "ev-1923-shinsai-higai-kyuugo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戒厳令下の品川区域」446〜449頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1923-meguro-kamata-line",
        "name": "目蒲線の蒲田〜目黒間が開通し、小山駅ができる",
        "summary": "大正12年、目黒蒲田電鉄の蒲田〜目黒間が開通した。区域では小山駅（翌年に武蔵小山と改称）などが開業し、農村だった荏原の都市化の足がかりになった。",
        "description": "区史によれば、田園都市の開発を進めた田園土地会社が荏原電気鉄道の創立事務所を設け、大正9年に大井町・調布間、翌10年に大岡山〜目黒間の路線が認可された。大正11年9月には目蒲電鉄が創立され、蒲田〜目黒間が大正12年に開通した。小山駅はその年の3月に開業し、大正13年に武蔵小山と改称した。開通の半年後に関東大震災が起き、東京市内の被災者が目蒲線沿線の住宅地を求めて押し寄せた。",
        "year": 1923,
        "yearText": "大正12年（1923年）",
        "era": "taisho",
        "areas": [
          "ebara",
          "osaki"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "同じ区史の別の節（「大震災後の近郊町村の急変貌」）は、この開通を「大正11年（1922年）の目蒲線」と記している。大正11年は目蒲電鉄の創立年にあたり、開通は大正12年とする本節の記述に従った。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「大震災後の近郊町村の急変貌」449〜450頁"
          }
        ],
        "relatedEvents": [
          "ev-1923-shinsai",
          "ev-2000-mekama-chikatetsu-chokutsu",
          "ev-2006-meguro-sen-rittai",
          "ev-1928-nishikoyama-eki",
          "ev-1929-meguro-toyoko-shokudo",
          "ev-1997-meguro-chika-home"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「目蒲・大井町線の設立」492〜493頁、「武蔵小山商店街住宅街の成立」551〜554頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1921-ikegami-line-opens",
        "name": "池上線が蒲田から大崎広小路まで順次開通する",
        "summary": "池上電気鉄道が大正10年に蒲田〜池上間を開き、大正12年に雪ケ谷、昭和2年に大崎広小路まで延ばした。区域の北西部と都心をつなぐ郊外電車の一つになった。",
        "description": "区史によれば、池上電鉄は大正元年に目黒駅付近から大森駅付近までの路線を申請し、大正3年に認可、大正6年に会社が設立された。路線は蒲田〜池上間が大正10年、池上〜雪ケ谷間が大正12年5月4日、雪ケ谷〜大崎広小路間が昭和2年に開通し、難工事だった五反田の高架駅は昭和3年6月17日に開通した。",
        "year": 1921,
        "yearEnd": 1927,
        "yearText": "大正10年（1921年）〜昭和2年（1927年）",
        "era": "taisho",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-ikegami-gotanda",
          "ev-1990-ikegami-line-ue-koen",
          "ev-1945-kirigaya-eki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「池上線の設立」493〜494頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-oimachi-line-opens",
        "name": "大井町線の大岡山〜大井町間が開通する",
        "summary": "昭和2年7月6日、目蒲電鉄が大井町〜大岡山間の4.8キロを開通させた。荏原の西部から大井町駅へ出られるようになり、沿線の住宅地化が進んだ。",
        "description": "区史によれば、大井町線（現在の田園都市線の前身）は目蒲線と同じ会社が建設した。この開通で、大正末から昭和初めにかけて目蒲線・大井町線・池上線が出そろい、区内のどこからでも歩いて15〜16分で電車に乗れるようになった。大井町駅は大正3年に開業していた。",
        "year": 1927,
        "yearText": "昭和2年（1927年）7月6日",
        "era": "showa-pre",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の「目蒲・大井町線の設立」の節は、大井町線の開通を昭和3年（1928年）とする。同じ区史の別の節は昭和2年の秋までに開通していたとし、さらに別の節も「昭和2年の大井町線」と書く。東急の2冊の社史をはじめ、会社の歴史の年表がそろって昭和2年7月6日とし、区のまちづくりの資料も昭和2年とするので、この項目は昭和2年に合わせた。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「目蒲・大井町線の設立」492〜497頁、「昭和初期における各信用組合の動き」546〜550頁、「大震災後の近郊町村の急変貌」449〜450頁"
          }
        ],
        "relatedEvents": [
          "ev-1923-meguro-kamata-line",
          "ev-1918-ebara-denki-tetsudo",
          "ev-1936-ekimei-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「目蒲・大井町線の設立」「旅客量の増大」492〜497頁"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和2年7月6日の項、『東急100年史』の年表 昭和2年7月6日の項、『小田急五十年史』の年表 昭和2年7月6日の項"
          },
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ 10頁（図2-4）"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1919-bus-first-route",
        "name": "区域で最初のバス路線が八ツ山を中心に開かれる",
        "summary": "大正8年、旧品川町に八ツ山を中心に品川駅や六郷町（多摩川河口）などを結ぶバス路線が開かれた。区域で最初のバスで、昭和に入ると五反田・目黒・大井町を起点に路線が増えた。",
        "description": "区史によれば、昭和2年には池上電鉄が五反田〜中延間のバスを開業し、五反田〜田町、五反田〜目黒〜大橋、目黒駅〜東京駅、大井町〜碑衾町などの路線もでき、市営バスをはじめ各社のバスが電車とともに利用された。",
        "year": 1919,
        "yearText": "大正8年（1919年）",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「バス路線の発達」495頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1926-hiratsuka-machi-seiko",
        "name": "平塚村が町制を施行して平塚町になる",
        "summary": "人口が急増した平塚村は、大正14年11月に町制施行を村会で決め、東京府知事の許可を得て大正15年4月1日に平塚町となった。当時の戸数は1万7872戸、人口は7万2256人で、荏原郡で最も多かった。",
        "description": "区史によれば、村会の議決をうけた村長が大正15年2月15日付で町制施行を申請し、東京府知事は3月23日に許可した。申請書は、耕地整理で住宅地が開け、震災後に移住者が急に増え、目蒲電鉄の開通で交通が便利になって村が市街地に変わったことを理由に挙げている。",
        "year": 1926,
        "yearText": "大正15年（1926年）4月1日",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-meguro-kamata-line"],
        "relatedPeople": ["pe-takahashi-katsuzo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「平塚村の町制施行」450〜452頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1927-ebara-machi-kaisho",
        "name": "平塚町が荏原町に改称される",
        "summary": "同名の地が各地にあり郵便が遠回りするなどの不便が出たため、平塚町は昭和2年3月に町会で改称を決め、荏原郡の名にちなんで荏原町と改め、7月1日から実施した。",
        "description": "区史によれば、平塚の名は東京府の北豊島のほか神奈川・千葉・群馬の各県にもあり、郵便物が各県を一巡する恐れさえあった。昭和2年3月20日の町会が改称を決議し、古くからゆかりがあり郡名にもなっていた「荏原」を採って荏原町とすることにした。5月に東京府の許可指令が出て、7月1日に実施された。",
        "year": 1927,
        "yearText": "昭和2年（1927年）7月1日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1926-hiratsuka-machi-seiko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「平塚村の町制施行」450〜452頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1925-gokosha-moves-osaki",
        "name": "攻玉社が震災で焼けた芝から大崎の桐ケ谷へ移る",
        "summary": "大正14年9月、海軍の将官らを多く送り出した名門校の攻玉社が、震災で芝の校舎を失ったのを機に、大崎町桐ケ谷の不動ケ丘へ移転してきた。昭和6年には商業学校も開かれた。",
        "description": "区史によれば、移転当時の攻玉社は中学校・工学校・高等工学校を持っていた。",
        "year": 1925,
        "yearText": "大正14年（1925年）9月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-shinsai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「攻玉社の転入」584頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1926-ebara-jogakko",
        "name": "荏原婦人会が荏原女学校を開き、のち品川高等女学校ができる",
        "summary": "荏原郡の婦人会が大正14年に品川町権現山公園内に会館と女子授芸伝習所を建て、翌15年にそれを校舎として荏原女学校が発足した。昭和4年には旧品川小学校の跡地に正規の品川高等女学校が生まれた。",
        "description": "区史によれば、荏原婦人会は大正8年に荏原郡の婦人有志が結成した。授芸伝習所では裁縫・手芸・生花・茶の湯・料理を教えた。荏原女学校は普通科2年・高等科2年で、昭和4年に婦人会の創立10周年と御大礼の記念事業として、修業年限4年の品川高等女学校が設けられた（昭和12年に5年に延長）。現在の品川高等学校につながる。",
        "year": 1926,
        "yearEnd": 1929,
        "yearText": "大正15年（1926年）〜昭和4年（1929年）",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「品川高等女学校（現 品川高等学校）」583〜584頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1927-rissho-gakuen-founded",
        "name": "立正裁縫女学校が西大崎で開かれ、のち中延へ移る",
        "summary": "昭和2年、立正大学の関係者らが立正婦人会の協力で西大崎桐ケ谷に裁縫塾と幼稚園を開き、立正裁縫女学校となった。昭和4年に荏原町中延へ移り、立正学園女学校と改称した。",
        "description": "区史によれば、昭和3年に実業学校令による立正女子職業学校の名で認可されたが、定員200名に対して西大崎の校地が狭く、昭和4年に法蓮寺と地主の所有地約1,300坪に移り、約500坪の校舎を建てた。昭和7年には職業家庭科中心の学校のほかに5年制の普通科の高等女学校が新設され、従来の学校は高等家政女学校と改称された。",
        "year": 1927,
        "yearEnd": 1929,
        "yearText": "昭和2年（1927年）〜昭和4年（1929年）",
        "era": "showa-pre",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「立正学園女学校（現 立正学園女学校）」585頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-showa-ika-opens",
        "name": "昭和医学専門学校が中延に開校する",
        "summary": "昭和3年、東京大学の医局員らの企画した早期臨床医の養成校が、中延の農地約1万坪を校地に開校した。現在の昭和医科大学の前身で、住宅地化が進みながら医療施設の乏しかった荏原に付属の総合病院ができた。",
        "description": "区史によれば、大正14年に医学専門学校の設立が企画され、中延の鏑木忠正氏所有の農地約1万坪を敷地に準備が進められた。昭和3年に東京大学の名誉教授を初代校長に迎えて開校し、区史は、住民にとって「福音」だったと評している。",
        "year": 1928,
        "yearText": "昭和3年（1928年）",
        "era": "showa-pre",
        "areas": [
          "ebara"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-showa-ika-senka",
          "ev-1946-showa-ika-daigaku"
        ],
        "relatedPeople": [
          "pe-kaburaki-tadamasa",
          "pe-kamijo-hidesuke"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「昭和医学専門学校」585〜586頁"
          },
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」草創期（1928～）・充実期（1990～）の年譜"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1926-dressmaker-gakuin-osaki",
        "name": "ドレスメーカー女学院が上大崎へ移る",
        "summary": "大正15年3月に芝で洋裁の学校を開いた杉野芳子は、その年の11月、目蒲線目黒駅に接する上大崎に敷地を求めて移転した。",
        "description": "区史は、ドレスメーカー女学院の始まりとして、この移転を記している。",
        "year": 1926,
        "yearText": "大正15年（1926年）11月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-sugino-yoshiko"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「ドレスメーカー女学院」586頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1926-seinen-kunrensho",
        "name": "区域の各町村に青年訓練所が置かれる",
        "summary": "大正15年、陸軍省と文部省の協力で勤労青少年に軍事教練・修身・公民・普通学科を教える青年訓練所が各町村に設けられた。区域でも小学校内などに置かれ、昭和10年に実業補習学校と合併して青年学校になった。",
        "description": "区史によれば、品川町は東海小学校内、大井は大井小学校内、鮫浜は鮫浜小学校内などに訓練所を置いた。各町の当局は訓練所と実業補習学校の二重運営に悩み、昭和10年に両者が合併して青年学校が生まれた。",
        "year": 1926,
        "yearEnd": 1935,
        "yearText": "大正15年（1926年）〜昭和10年（1935年）",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「青年訓練所の設置」586頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1926-ebara-shogakko-zosetsu",
        "name": "荏原町で小学校が相次いで増設される",
        "summary": "震災後の人口急増で、荏原町は大正15年に大原・宮前・小山の3校、昭和3年に第二延山・後地・源氏前・大間窪の4校を創立した。明治に建てた3校の倍以上を短い間に増やしても、昭和6年にはなお二部授業が続いた。",
        "description": "区史によれば、昭和6年の調査では荏原町の小学校10校のうち9校が二部授業で、対象は約3,000人にのぼった。品川町・大崎町・大井町ではこの時点で二部授業は大崎・大井の各1校だけで、荏原町の学校増設の遅れが際立った。",
        "year": 1926,
        "yearEnd": 1928,
        "yearText": "大正15年（1926年）〜昭和3年（1928年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1926-hiratsuka-machi-seiko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「荏原町」582〜583頁、「社会的・文化的諸施設の貧困」459〜461頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1925-hino-shogakko",
        "name": "大崎町に第四・第五日野小学校ができる",
        "summary": "目蒲線の開通と震災で花ケ谷・谷山・谷戸付近に住宅が立ち並んだため、大崎町は大正14年に不動前駅の近くへ第四日野小学校を、翌15年9月に下大崎へ第五日野小学校を開いた。",
        "description": "区史によれば、第五日野小学校は第二日野・芳水小学校の生徒の一部を移して開校した。",
        "year": 1925,
        "yearEnd": 1926,
        "yearText": "大正14年（1925年）〜大正15年（1926年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「大崎町」581〜582頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1926-tachiai-shogakko",
        "name": "日本毛織の旧工場跡に立会尋常高等小学校ができる",
        "summary": "大井町は大正15年、京浜電鉄鮫洲駅の近くにあった日本毛織の旧工場跡約2,400坪を買い取り、立会尋常高等小学校を設けた。",
        "description": "区史は、大井町の都市化に伴う学校新設の例として挙げている。",
        "year": 1926,
        "yearText": "大正15年（1926年）",
        "era": "taisho",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1912-nippon-keori-oi",
          "ev-1925-hifuku-kojo-mitsugi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「大井町」581頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1929-gotenyama-shogakko",
        "name": "御殿山尋常小学校が品川・東海小学校から290人を移して開校する",
        "summary": "人口がすでに飽和していた品川町では、小学校の新設は昭和4年6月に大崎町との境に開いた御殿山小学校だけだった。品川・東海の両小学校から290人を移し、490人・9学級で授業が始まった。",
        "description": "区史によれば、敷地は約2,500坪だった。",
        "year": 1929,
        "yearText": "昭和4年（1929年）6月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「品川町」581頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1923-nanko-kyodosha",
        "name": "南郊共働社が設立される",
        "summary": "大正12年2月に設立された南郊共働社は、区域で最初の消費組合とみられている。",
        "description": "区史は、現在の品川区域での消費組合のはじまりを、この組合に置いている。",
        "year": 1923,
        "yearText": "大正12年（1923年）2月",
        "era": "taisho",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「南郊共働社と大崎消費組合」526〜529頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1925-osaki-shohi-kumiai",
        "name": "大崎消費組合が東京鉄工大崎支部を基盤に設立される",
        "summary": "大正14年8月20日、日本労働総同盟系の拠点だった東京鉄工大崎支部を基盤に、大崎消費組合が設立された。事務所は北品川に置かれ、翌年6月の組合員は118人だった。",
        "description": "区史によれば、組合は評議会系と対立する総同盟系の組合員で独立の生計を営む者を組合員とし、東京鉄工組合大崎第六支部の購買部の事業を引き継いだ。",
        "year": 1925,
        "yearText": "大正14年（1925年）8月20日",
        "era": "taisho",
        "areas": [
          "osaki",
          "shinagawa"
        ],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-nanko-kyodosha"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「南郊共働社と大崎消費組合」526〜529頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1927-godo-keori-merger",
        "name": "東京毛織と毛斯綸紡織が合併して合同毛織になる",
        "summary": "金融恐慌の昭和2年3月、東京毛織と毛斯綸紡織が双方とも1250万円に減資して合併し、合同毛織株式会社となった。区史は、大正9年の反動恐慌と関東大震災の被害に続く合併として記している。",
        "description": "区史によれば、毛織物工業は大正9年の反動恐慌と関東大震災で二重の打撃を受けた。震災で東京毛織の大井工場は大破し、全滅した王子工場と合わせた被害額は全社で約900万円にのぼったという。昭和4年12月には、合同毛織の救済のため日本毛織が賃借経営を試みた。",
        "year": 1927,
        "yearText": "昭和2年（1927年）3月",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1912-nippon-keori-oi",
          "ev-1923-shinsai",
          "ev-1939-kanebo-keshohin"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「昭和初期における毛織物工業の苦況」534〜536頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1929-goto-keori-hatan",
        "name": "大井町発展の原動力だった後藤毛織が破綻する",
        "summary": "大正7年10月に創立された後藤毛織は、関東大震災で東京工場が全滅して約600万円の損失を出し、昭和4年秋に破綻した。",
        "description": "区史によれば、後藤毛織は大井町の発展の原動力ともいわれた会社で、岐阜工場は200万円の社債の担保として日本興業銀行の手に移り、昭和4年12月に新設された共同毛織株式会社に引き継がれた。",
        "year": 1929,
        "yearText": "昭和4年（1929年）秋",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1927-godo-keori-merger"],
        "relatedPeople": ["pe-goto-joasaku"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「昭和初期における毛織物工業の苦況」534〜536頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1927-masaki-pencil-sogi",
        "name": "真崎大和鉛筆で金融恐慌下に2か月の争議が起きる",
        "summary": "昭和2年3月から4月にかけて、金融恐慌のさなかに、真崎大和鉛筆で2か月にわたる争議が起きた。社長が進めた経営の合理化と人員整理への反発とみられている。",
        "description": "区史は、争議は社長個人の排斥ではなく、合理化と人員整理に対する反発とみるべきだとしている。この厳しい合理化の中で、軸板用材の開発や油芯の改良、ラッカー塗装の開始など技術の改良が進み、昭和8年には特約代理店制度が導入された。",
        "year": 1927,
        "yearText": "昭和2年（1927年）3月〜4月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「昭和初期の真崎大和鉛筆」545頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1930-hoshi-seiyaku-sogi",
        "name": "星製薬で69日間、422人が参加する争議が起きる",
        "summary": "昭和5年5月29日から8月6日までの69日間、赤字経営が続いた星製薬で、男女計422人が参加する争議が起きた。",
        "description": "区史は内務省の労働運動年報を引き、同じ時期に三共製薬が利益を減らしながらも品川工場に細菌部門を設けるなど多角化を進めたのと対照的だったと述べている。",
        "year": 1930,
        "yearText": "昭和5年（1930年）5月29日〜8月6日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「昭和期における化学工業」544〜545頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1931-shigun-gappei-sokushinkai",
        "name": "隣接町村合併促進会が結成され、東京市への編入運動が動き出す",
        "summary": "昭和6年4月、市政評論誌が開いた近接36町村の議長らの座談会がきっかけとなり、6月に都市計画区域の全町村による「隣接町村合併促進会」が日比谷で発会式を開いた。昭和7年1月には五郡82町村が東京市郡併合期成同盟会を結成した。",
        "description": "区史によれば、東京市は明治期から首都にふさわしい自治体の制度を探り、郊外町村の編入のため大正8年に調査課を設け、昭和4年には市会が調査委員会の設置を決議していた。町村側の運動はこの座談会を機に高まった。",
        "year": 1931,
        "yearEnd": 1932,
        "yearText": "昭和6年（1931年）〜昭和7年（1932年）1月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「併合問題の発端」「合併にたいする挙郡一致の運動」「各町会の合併決議と東京市会・区会の動向」556〜566頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-shigun-gappei-kettei",
        "name": "東京府が五郡82町村の東京市への編入を内務大臣に上申する",
        "summary": "昭和7年5月5日、東京府知事は荏原・豊多摩・北豊島・南足立・南葛飾の五郡82町村を廃して東京市に編入し、10月1日から施行したいと内務大臣に上申した。23日には許可を申請した。",
        "description": "区史によれば、実施日の10月1日は、明治31年に東京市の特別市制が撤廃されて自治体として独立した自治記念日にあわせたものだった。知事は昭和7年1月の就任後、この問題を自分の使命として取り組んだ。上申書には市域拡張を必要とする理由が10項目にわたって添えられた。",
        "year": 1932,
        "yearText": "昭和7年（1932年）5月5日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1931-shigun-gappei-sokushinkai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「東京府の積極的姿勢と併合の確定」566〜574頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-shinagawa-ebara-ku-setchi",
        "name": "品川町・大崎町・大井町が品川区に、荏原町が荏原区になる",
        "summary": "昭和7年10月1日の市郡併合で、品川・大崎・大井の3町が合わせて品川区に、荏原町が単独で荏原区になり、東京35区の一員になった。荏原区は、東京市の原案にあった馬込町が大森区に回されて荏原1町となった。",
        "description": "区史によれば、府知事は10項目の新区設定基準（人口14万〜20万人ほど、町村界の踏襲など）で編成案を作り、昭和7年5月11日に市会へ諮問した。品川町・大崎町・大井町は区の構成や区役所の位置で意見が分かれたが、市・府の原案どおりに決まった。荏原区は、荏原町が馬込町との一区編成を望み、馬込町が大森区への編入を望んで対立し、東京市参事会が原案から馬込町を削って決着した。",
        "year": 1932,
        "yearText": "昭和7年（1932年）10月1日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-shigun-gappei-kettei",
          "ev-1947-ward-founded",
          "ev-1932-gongenyama-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「新区の編成と品川・荏原区の設置」574〜578頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1915-kiji-horen-togyo",
        "name": "雉子神社が即位記念に鳳輦渡御を始める",
        "summary": "下大崎の雉子神社は、大正4年に大正天皇の即位を記念して鳳輦渡御を始め、以来、氏子の各地区で神輿や山車をつくるようになった。区域の神輿や山車は、大正期以降に農村部へ広がった。",
        "description": "区史によれば、農村部の神社で神輿や山車をつくるようになったのは大正期以降で、とくに昭和に入って町会ができてから広まった。戸越では町会ごとに神輿が先、山車があとにつくられたという。",
        "year": 1915,
        "yearText": "大正4年（1915年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-9aaa87e538"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「祭礼の変化」515〜516頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-first-kukai-senkyo",
        "name": "品川区・荏原区で初めての区会議員選挙が行われる",
        "summary": "区制施行から約2か月後の昭和7年11月23日、品川・荏原を含む新設20区で初めての区会議員選挙が行われた。同じ月には東京市会議員選挙も行われた。",
        "description": "区史によれば、東京市の区は自治区として法人格を持ち、区会は区の自治の議決機関だった。市郡併合の直前の昭和7年6月には、荏原郡時代で最後の東京府会議員選挙が行われている。",
        "year": 1932,
        "yearText": "昭和7年（1932年）11月23日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「区会の成立」594〜595頁、「区政の施行と地方選挙」614〜616頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1934-shinagawa-kuyakusho-completed",
        "name": "品川区役所の新庁舎が北品川に完成する",
        "summary": "旧品川町が大正14年から積み立てて計画した庁舎は、区制施行後に東京市が設計を直して昭和8年11月に着工し、昭和9年12月に完成した。鉄筋コンクリート造り5階建てで、昭和43年5月に総合庁舎へ移るまで区行政の中心になった。",
        "description": "区史によれば、区役所は旧品川町に置かれ、はじめは目黒川改修工事のため東海小学校内に設けられた仮庁舎を使った。新庁舎の敷地は北品川3丁目244・245番地で、旧目黒川の廃川敷を東京府から払い下げてもらって広げた。旧品川町が昭和7年に着工した鉄骨の一部は未完成のまま残り、東京市土木局建築課が設計の不備を直して工事を引き継いだ。区会は、仮庁舎が東海小学校の運動場をふさいで二部授業の一因になっているとして、工事促進の意見書を市に出した。完成した庁舎は敷地493坪、庁舎面積863坪だった。",
        "year": 1934,
        "yearText": "昭和9年（1934年）12月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-2af6916919"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「品川区役所庁舎の新築」595〜597頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1938-ebara-kuyakusho-completed",
        "name": "荏原区役所の新庁舎が中延に完成する",
        "summary": "荏原区は合併のとき旧町役場を増築して庁舎にしたが、事務量の増加で手狭になり、昭和12年9月に着工して昭和13年6月に新庁舎が完成した。7月に移って事務を始め、昭和22年に品川区と統合するまでの荏原区役所になった。",
        "description": "区史によれば、昭和9年3月の区会が庁舎建築促進委員を設けて市に陳情を重ね、昭和10年に敷地が決まった。場所は中延町23番地で、敷地917坪、建坪956坪だった。",
        "year": 1938,
        "yearText": "昭和13年（1938年）6月",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-shinagawa-ebara-ku-setchi",
          "ev-1947-ward-founded"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「品川区役所庁舎の新築」595〜597頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1933-tamagawa-suido-enbun",
        "name": "玉川水道が塩分を含む水を送り、市営化を求める運動が起こる",
        "summary": "昭和8年6月、民営の玉川水道が多量の塩分を含む水を供給して住民の怒りが爆発した。料金の免除や値下げの要求は、営業許可が満了する昭和9年7月22日を機に、水道を東京市営に移す運動へ広がった。",
        "description": "区史によれば、玉川水道は大正7年に入新井・大森・羽田・蒲田の4町の荏原水道組合を基に創立され、翌年から品川・大井・大崎方面にも給水を始め、大正12年には平塚村へも施設を広げていた。荏原町は合併のとき約8,000栓で、合併後の昭和9年でも水道を使う家は1万2614戸にとどまり、井戸だけの家が1万8832戸あった。六区水連委員会は、悪水供給中の料金の全免と、水質が回復した後は市営水道と同じ料金にすることを会社に求めた。昭和9年5月、品川区会は営業許可の延長を認めず市で経営するよう求める意見書を出した。",
        "year": 1933,
        "yearEnd": 1934,
        "yearText": "昭和8年（1933年）6月〜昭和9年（1934年）7月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara",
          "oi",
          "osaki"
        ],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-tamagawa-suido",
          "ev-1935-tamagawa-suido-baishu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「上水道―玉川水道の市営化―」602〜605頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-togoshi-koen-kifu",
        "name": "三井家が戸越農園の一部を寄付し、戸越公園がつくられる",
        "summary": "昭和7年、三井家は戸越農園3万1000坪のうち8,650坪を大東京市制実施記念として寄付した。うち5,000坪あまりが公園に整えられ、工事は昭和9年2月から昭和10年3月20日まで続いた。",
        "description": "区史によれば、公園工事の費用1万7000円あまりは三井家の寄付金でまかなわれた。築山には樹齢百年に及ぶ老木が茂り、公園のなかった荏原区民の憩いの場として報じられた。",
        "year": 1932,
        "yearEnd": 1935,
        "yearText": "昭和7年（1932年）〜昭和10年（1935年）3月20日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "site",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1936-ekimei-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「三井家から戸越公園の寄付」649〜650頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1923-osaki-shokugyo-shokaijo",
        "name": "大崎町が震災で失業した人のために職業紹介所を開く",
        "summary": "大正12年9月15日、大崎町は第二日野小学校の校舎を借りて、関東大震災で失業した人びとを救う職業紹介所を開いた。求職者は創立時の164人から、金融恐慌の昭和2年に8,581人、昭和7年に1万61人へふくれ上がった。",
        "description": "区史によれば、芝には明治44年に東京市が全国にさきがけて職業紹介所を設けていたが、品川区域ではこの大崎町のものが先で、のちに品川・荏原・大井の各町にも町立の職業紹介所ができた。女性の求職者も、当初の139人から昭和12年には約18倍の2,530人に増えた。",
        "year": 1923,
        "yearText": "大正12年（1923年）9月15日",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-shinsai-higai-kyuugo"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-8944ec36af"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「大崎・品川・大井・荏原の各町立職業紹介所」636〜637頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-chotsuri-shokugyo-shokaijo",
        "name": "品川・荏原・大井の各町が町立の職業紹介所を設ける",
        "summary": "品川町は昭和3年7月に旧品川小学校の跡に仮事務所を設けて職業紹介所を始め、荏原町は昭和5年6月、大井町は昭和6年10月に町立の職業紹介所を設けた。恐慌で失業者が増えたことへの対応だった。",
        "description": "区史によれば、荏原町立の紹介所は中延33番地に置かれ、昭和6年4月に中延22番地へ移った。大井町立の紹介所は関ケ原町に置かれた。",
        "year": 1928,
        "yearEnd": 1931,
        "yearText": "昭和3年（1928年）7月〜昭和6年（1931年）10月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara",
          "oi"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-osaki-shokugyo-shokaijo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「大崎・品川・大井・荏原の各町立職業紹介所」636〜637頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1931-oimachi-shichiya-opens",
        "name": "大井町質屋が大井町駅の近くに開店する",
        "summary": "公益質屋の大井町質屋が、昭和6年12月15日、省線電車大井町駅の近くに開店した。",
        "description": "区史は、区域の社会事業のうち公益質屋の例として挙げている。",
        "year": 1931,
        "yearText": "昭和6年（1931年）12月15日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「公益質屋」651〜653頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-miki-shinryojo",
        "name": "済生会の三木診療所が品川診療所の出張所として開かれる",
        "summary": "品川・荏原地域には済生会の診療所が品川・三木・大崎・大井の4か所にあった。品川・大崎・大井は大正11〜12年に設立され、三木診療所は昭和7年10月に品川診療所の出張所として設けられた。",
        "description": "区史は、健康保険の対象が大正13年の制定後もごく一部の労働者に限られ、貧しい人にとって病気が家計を重く圧迫していた時代に、済生会診療所が主要な社会事業施設の一つだったと述べている。昭和6年度までの8年間の施療患者は延べ8万3730人にのぼった。",
        "year": 1932,
        "yearText": "昭和7年（1932年）10月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「済生会診療所」653〜655頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1936-shinagawa-takujijo",
        "name": "品川寺の境内に品川託児場が新築される",
        "summary": "昭和11年12月、品川寺の境内に品川託児場が新築された。三井慈善団の寄付金を基金に婦人会が運営し、工場で働く女性の多いこの地域で初めての託児場になった。",
        "description": "区史によれば、それまで子どもを持つ女性労働者の多くは、祖父母や兄姉に乳幼児を預けたり、工場へ連れていったりするしかなかった。",
        "year": 1936,
        "yearText": "昭和11年（1936年）12月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7ee2886587"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「隣保館」655〜658頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-homen-iin-setchi",
        "name": "品川区・荏原区に方面委員が置かれる",
        "summary": "東京で方面委員の制度が始まったのは大正9年12月で、品川区・荏原区には昭和7年10月の市郡併合を機に置かれた。名誉職ながら、昭和7年1月に施行された救護法の救護委員も兼ね、職務は広かった。",
        "description": "区史は、昭和9年3月に荏原区方面委員会の不正事件が新聞で報じられたことにも触れている。",
        "year": 1932,
        "yearText": "昭和7年（1932年）10月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「方面委員制度」659〜661頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-first-futsu-senkyo",
        "name": "第1回普通選挙で、平塚町役場の投票所に早朝から行列ができる",
        "summary": "昭和3年2月20日、普通選挙法による最初の総選挙が行われた。荏原郡では平塚町役場の投票所に午前6時半から有権者の列ができたと新聞が伝えている。",
        "description": "区史によれば、普通選挙法は大正14年に成立したが、労働組合が総同盟と評議会に分かれ、無産政党は昭和3年2月の第1回普選の前には左派・右派・中間派の三つに分かれていた。昭和4年の荏原郡町村会議員選挙では、19町村で20人の無産派議員が当選した。",
        "year": 1928,
        "yearText": "昭和3年（1928年）2月20日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「普選の実施と総選挙」609〜614頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-nikon-senkyobi-sogi",
        "name": "総選挙の投票日をめぐって日本光学の豊岡・大井両工場で争議が起こる",
        "summary": "昭和3年2月20日の総選挙が月曜日に行われたことをめぐり、労働組合は投票日の有給休暇を求めた。日本光学の豊岡・大井の両工場では組合幹部の出勤停止から争議になり、労働時間の短縮などを求めるストライキが選挙の後も続いた。",
        "description": "区史によれば、労働組合側は投票日を日曜日にしなかったのは労働者の投票を妨げるためだと主張した。ストライキは労働時間短縮、退職手当の増額、解雇手当の制定、健康保険法の改正などを要求した。日本光学が軍需品も生産するとして共産党もこの争議を重視し、昭和3年3月15日未明には争議の指導者の家に刑事が踏み込んでいる。",
        "year": 1928,
        "yearText": "昭和3年（1928年）2月20日〜",
        "era": "showa-pre",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-first-futsu-senkyo",
          "ev-1918-nikon-oi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「産業合理化と労働争議の激発」671〜674頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1934-tosei-sokushin-renmei",
        "name": "旧市域15区と新市域20区が東京都制促進全市三五区連盟を結成する",
        "summary": "昭和7年の市郡併合は都制の早期施行をねらったものだったが、昭和8年3月に政府が提出した都制案は成立しなかった。昭和9年1月、別々に運動してきた旧市域15区と新市域20区は合流して連盟をつくり、区長の公選などの自治権拡充を求めた。",
        "description": "区史によれば、品川区会は昭和8年3月2日の意見書で、都制の実現を区の自治権拡充の要求と結びつけて訴えた。昭和10年1月の意見書では、区長の公選と課税・起債権を求める一方、都長は官選とするよう主張した。昭和13年初めの地租付加税の市移管問題で自治権擁護の運動は再び高まったが、昭和12年7月の日中戦争の開始以後は自治権への圧迫が強まっていった。",
        "year": 1934,
        "yearText": "昭和9年（1934年）1月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「都制の促進と区自治権の拡充」597〜599頁、「都制要求運動とその挫折」693〜697頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1940-ku-kazeiken-ushinau",
        "name": "地方税制の改正で区が課税権を失う",
        "summary": "昭和15年の地方税制の全国的な改正で、区は従来の「区に属する市税」の課税権を失った。町会の整備とあわせて、戦時体制のなかで区の自治権は縮められていった。",
        "description": "区史によれば、荏原区は昭和13年12月末には7課編成だったが、昭和15年に保健課と社会課が合併して厚生課ができ、経済課が新設された。昭和17年9月2日の東京市訓令で課の編成はさらに戦時色の濃いものに変わった。昭和7年の区制施行以来、一貫して存在し続けた課は戸籍兵事課だけだった。",
        "year": 1940,
        "yearText": "昭和15年（1940年）",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦時体制の強化と区自治権の縮小」697〜698頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1943-tosei-shiko",
        "name": "東京都制が施行される",
        "summary": "昭和18年9月、東京都制が施行された。区史は、都長を官選とするという国家統制の強い形での実現で、区の自治権の拡充とひきかえに都長の官選を受け入れようとした区議会の動きを、内務省が巧みに取り込んだものだったと記している。",
        "description": "区史によれば、区行政や区会は戦時のなかで変質しており、そのなかで都制が施行された。",
        "year": 1943,
        "yearText": "昭和18年（1943年）9月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1934-tosei-sokushin-renmei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「都制の施行」698〜699頁、「都制の促進と区自治権の拡充」597〜599頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1942-doolittle-raid",
        "name": "東京初空襲で品川区の大井・東品川・西品川に爆弾が落ちる",
        "summary": "昭和17年4月18日、空母から発進した米軍のB25が東京を初めて空襲し、品川区では大井関ヶ原町・大井滝王子町・東品川5丁目・西品川4丁目に爆弾と焼夷弾が落ちた。死者26人、重傷31人、軽傷188人を出した。",
        "description": "区史が引く警視庁の資料によれば、全壊家屋は20戸、半壊・半焼・小破は84戸だった。国鉄大井工場の記録は、大崎の被服工場と大井の東京電気に爆弾が落ち多くの死傷者が出たこと、工場内にも焼夷弾が36発落ちたが職員が消し止めたことを伝えている。区史は、被害は軽微だったが、軍部は簡単に東京上空への侵入を許したことに大きな衝撃を受けたと記す。",
        "year": 1942,
        "yearText": "昭和17年（1942年）4月18日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi",
          "osaki"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1943-bokuu-kuchi-chiku",
        "name": "防空空地地区が指定され、品川区で13か所・荏原区で1か所が建築制限を受ける",
        "summary": "昭和18年3月、内務省告示で防空空地地区が指定され、指定地区内では新しい建築が禁止または制限された。品川区では13か所約4万2300坪、荏原区では1か所4,800坪が指定された。",
        "description": "区史は、この消極的な空地の指定だけでは火災の拡大を防げず、もっと積極的に空地を造り出す必要があったと記す。その後、昭和18年10月に防空法が改正されて疎開や退去命令の項目が加わり、同年12月に都市疎開実施要綱が閣議決定された。",
        "year": 1943,
        "yearText": "昭和18年（1943年）3月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「建物疎開」742〜745頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1944-kyosei-tatemono-sokai",
        "name": "強制建物疎開が始まり、品川区・荏原区で線路沿いや駅前の家が取り壊される",
        "summary": "昭和19年1月26日に内務省が東京で初めて強制建物疎開の第一次指定を行い、第四次(5月)までに品川区・荏原区でも大井町線、立会川線、東海道沿線、品鶴線、品川目黒線の沿線などが疎開空地帯になった。",
        "description": "区史によれば、疎開空地帯は大井町線(南品川3丁目〜大井立会町)、立会川線(大井浜川町〜大井山中町)、東海道沿線(南品川4丁目〜蒲田区仲六郷4丁目)、品鶴線(東大崎1丁目〜大井森前町)、品川目黒線(東大崎2丁目〜大崎本町3丁目)で、重要施設の周辺や、五反田駅東口の交通疎開空地、家屋の密集した小地帯の疎開小空地も指定された。昭和20年に入ると、密集地の一部の建物を都が買い取って小空地をつくる間引疎開も行われた。",
        "year": 1944,
        "yearText": "昭和19年（1944年）1月26日〜5月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara",
          "oi",
          "osaki"
        ],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1943-bokuu-kuchi-chiku",
          "ev-1838-kizami-tabako",
          "ev-1944-isuzu-minamioi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「建物疎開」742〜745頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1944-gakudo-shudan-sokai",
        "name": "国民学校の児童が集団疎開に出発する",
        "summary": "昭和19年6月30日の閣議決定で、東京の国民学校3〜6年生は申請により集団疎開することになった。8月4日、品川区の城南第二国民学校が西多摩郡瑞穂町へ疎開し、東京の学童疎開の第一陣になった。品川区は三多摩、荏原区は静岡が疎開先とされた。",
        "description": "区史によれば、品川区の対象児童は1万3647人で疎開児童は概数8,500人、荏原区の対象は1万4140人で疎開児童は概数6,700人だった。縁故疎開は昭和19年4月1日の時点で品川区3,460人、荏原区2,268人だった。疎開先は寺院や社務所、公会堂が多かったという。昭和20年10月10日の調べでは、集団疎開から戻った学童は品川区2,930人、荏原区2,767人だった。",
        "year": 1944,
        "yearText": "昭和19年（1944年）8月4日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-kyosei-tatemono-sokai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「学童疎開」745〜748頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1944-b29-hatsu-bakugeki",
        "name": "B29が東京を初めて爆撃し、荏原区・品川区にも爆弾が落ちる",
        "summary": "昭和19年11月1日にB29が東京上空に初めて現れ、24日に88機で最初の爆撃が行われた。目標は武蔵野町の中島飛行機だったが、雲のため一部は荏原・品川などにも投弾された。",
        "description": "区史によれば、区内では荏原区西戸越1丁目・平塚1丁目・東戸越3丁目・豊町1丁目、品川区西大崎1丁目・五反田1丁目・6丁目などに被害が出た。12月11日にはB29が2機来襲して大井滝王子町・庚塚町・出石町・森前町・坂下町・水神町に被害が出た。この日から東京は本格的な空襲にさらされるようになった。",
        "year": 1944,
        "yearText": "昭和19年（1944年）11月24日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara",
          "oi",
          "osaki"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "いすゞ自動車の社史の年表は、昭和19年12月10日の夜にB29が1機で来襲し、大井町から本社（いまの南大井）の付近に焼夷弾を落として、まわりの家が焼けたとする。区史は12月11日に2機が来襲して大井の各町に被害が出たと書いており、同じ夜の空襲とみられるが、日付と機数が違う。",
            "ref": "shibusawa-shashi",
            "locator": "『いすゞ自動車史』の年表 昭和19年12月10日の項"
          }
        ],
        "relatedEvents": ["ev-1942-doolittle-raid"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1945-0404-bakugeki",
        "name": "爆弾が大井坂下町や品川区役所付近に落ち、多くの人が亡くなる",
        "summary": "昭和20年4月4日、中島飛行機などを狙う爆撃のさなか、品川区大井坂下町に爆弾8個が落ちて死者13人、重傷11人、全壊12戸を出した。品川区役所付近でも明治護謨、区役所税務課、清見寺に落ちて死者19人、重傷4人の犠牲が出た。",
        "description": "区史によれば、荏原区では二葉町2・6丁目に爆弾が落ち、東中延4丁目の東京食糧倉庫事務所には250キロ爆弾が直撃して負傷者が出た。3月10日の東京大空襲では、品川区の被害は高射砲の破片による死者2人にとどまっていた。",
        "year": 1945,
        "yearText": "昭和20年（1945年）4月4日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi",
          "ebara"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-b29-hatsu-bakugeki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-0415-kushu",
        "name": "4月15・16日の空襲で、品川区・荏原区が初めて大きな被害を受ける",
        "summary": "昭和20年4月15日夜から16日にかけてB29約300機が東京・川崎・横浜を焼夷弾爆撃し、これまで大きな空襲を免れてきた品川区・荏原区にも火災が広がった。品川区は死者12人・全焼1,634戸、荏原区は死者1人・全焼1,766戸だった。",
        "description": "区史によれば、品川区では上大崎・大崎本町・五反田5丁目・大井水神町・鈴ヶ森町・倉田町・元芝町・関ヶ原町・坂下町・山中町・南浜川町・北浜川町・海岸町、荏原区では小山2〜6丁目・中延5丁目・東中延4丁目・荏原4丁目で火災が起きた。罹災者は品川区8,113人、荏原区6,797人にのぼった。4月19日には、荏原区の疎開跡地にP51が1機墜落し、搭乗員1人が捕虜になった。",
        "year": 1945,
        "yearText": "昭和20年（1945年）4月15日〜16日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-0404-bakugeki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-0524-kushu",
        "name": "5月24日の空襲で品川区・荏原区のほとんどが焼かれる",
        "summary": "昭和20年5月24日、B29が東京を空襲し(525機・3,687トン)、品川区・荏原区は最大の被害を受けた。品川区は死者68人・全焼9,540戸・罹災者3万4459人、荏原区は死者184人・全焼約1万5000戸・罹災者約6万人にのぼり、両区のほとんどの区域が火に包まれた。",
        "description": "区史によれば、品川区では南品川・西品川・東品川・北品川・五反田・大崎・大井の広い範囲が、荏原区では平塚・荏原・小山・二葉町・東中延などが罹災した。国鉄大井工場でも養成所の二階にエレクトロン焼夷弾が落ちて炎が広がり、職員更衣所・浴場・調理場・事務所・診療所を全焼したが、死傷者は出なかった。同工場の昭和19年11月から敗戦までの戦災職員は1,412人、死亡職員は10人だった。体験記を寄せた上大崎の住民は、近くの池田山や二本榎の山に逃れて夜を明かした。",
        "year": 1945,
        "yearText": "昭和20年（1945年）5月24日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-0415-kushu",
          "ev-1938-maruzen-ebara",
          "ev-1945-jonan-shinyo-kumiai",
          "ev-1945-kojo-kushu-shoshitsu",
          "ev-1945-jimusho-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-0525-kushu",
        "name": "翌5月25日の空襲で、荏原区の人びとが立会川に飛び込んで逃れる",
        "summary": "昭和20年5月25日夜、前夜に続いてB29約470機が東京を空襲した。品川区は死者9人・全焼750戸、荏原区は死者1人・負傷者268人・全焼467戸だった。",
        "description": "区史に載る西中延の住民の体験記によれば、焼夷弾の落下音のなかで人びとが立会川に飛び込み、川の水はお湯のように熱くなった。川に入って助かった人は数知れなかったが、焼夷弾の直撃で亡くなった人もいた。罹災したのは品川区の上大崎・長者丸・南品川など、荏原区の荏原・小山・平塚の一部だった。区史は、3月10日から5月25・26日までの5回の夜間焼夷弾攻撃で、東京は完全に焼け野原になったと記している。",
        "year": 1945,
        "yearText": "昭和20年（1945年）5月25日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-0524-kushu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-0813-last-kushu",
        "name": "8月13日の機銃掃射が品川区への最後の空襲になる",
        "summary": "昭和20年8月13日、艦上機約50機が品川・荏原などを機銃掃射し、品川区では東品川と大井の北浜川町・鹿島町・倉田町・出石町・滝王子町・関ヶ原町に被害が出て、死者14人、負傷者15人を出した。この日が品川区の最後の空襲になった。",
        "description": "区史によれば、5月29日にもB29とP51が来襲し、品川区の北品川・西大崎・東大崎・大井海岸町などで死者2人、全焼455戸の被害があった。",
        "year": 1945,
        "yearText": "昭和20年（1945年）8月13日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-0525-kushu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-sensai-hisai-ritsu",
        "name": "戦災で荏原区の95.78%が罹災し、両区の人口が大きく減る",
        "summary": "昭和20年6月21日の東京都の調べでは、品川区は10.16平方キロメートルのうち3.90平方キロメートルが罹災し(罹災率38.39%)、荏原区は3.8平方キロメートルのうち3.68平方キロメートルが罹災した(95.78%、35区で最高)。",
        "description": "区史によれば、品川区の人口は戦前の23万5215人から昭和20年4月に12万6937人、6月10日に9万6677人へ減り、荏原区は19万6720人から11万4877人、3万5313人へ減った。6月15日現在の罹災者は品川区4万8664人、荏原区7万399人だった。昭和19年2月から20年6月までの疎開による人口の減り方も、区史が記録している(品川区21万4274人→9万8064人、荏原区18万1497人→5万9673人)。",
        "year": 1945,
        "yearText": "昭和20年（1945年）6月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-0524-kushu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「戦災」748〜761頁、「建物疎開」742〜745頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1943-kokumin-choyorei-kaisei",
        "name": "改正国民徴用令で「不急不要」の職業が男子に禁じられ、区内の人びとが工場に徴用される",
        "summary": "昭和18年8月に改正国民徴用令が実施され、事務補助者・店員・行商・電話交換手・理髪師など「不急不要」とされた多くの職業で男子の就労が禁じられた。それまでそれらの仕事をしていた人びとは、工場の職工として徴用された。",
        "description": "区史によれば、昭和18年1月の閣議で国民皆働体制がうたわれ、7月には労務調整法の改正で男子の就業制限が可能になった。12月には軍需会社徴用規則が実施され、国民登録の男子の適用範囲も満45歳未満まで広げられた。区史は、荏原区で町会議員や区長を務めたことのある住民が、無職として徴用されて工場で機械加工の仕事をした例を載せている。",
        "year": 1943,
        "yearText": "昭和18年（1943年）8月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「徴用・勤労動員」733〜742頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1940-haikyu-seido-hajimaru",
        "name": "砂糖とマッチの切符制配給が始まり、区民の暮らしに配給制が広がる",
        "summary": "昭和15年6月、東京市で砂糖(1か月半斤)とマッチ(1日5本)の切符制配給が始まった。昭和17年2月の衣料品の点数切符制までに35品目が切符制になり、昭和16年4月からは米の通帳割当配給制も実施された。",
        "description": "区史によれば、配給が広がるにつれて買いだめが流行したが、多くの区民は石けん1個を手に入れるために長い列に並んだ。昭和17年10月に東京府食糧営団が設立され、主食の配給機構が整えられた。昭和18年1月からは玄米の配給が始まったが、食糧難は進み、闇への依存は高まった。",
        "year": 1940,
        "yearText": "昭和15年（1940年）6月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「切符制配給」724〜726頁、「米の通帳割当制」727頁、「食糧難」728〜729頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1944-oi-koujo-sakura-kirare",
        "name": "国鉄大井工場の名物だった桜が切り倒される",
        "summary": "昭和19年春、長く大井工場の名物だった桜の木が、つぼみがふくらんだ時期に全部切り倒された。「この重大時に花見をしているとは何ごとか」という投書がしきりに届いたためで、区史は当時の象徴的な出来事と記している。",
        "description": "区史は、工場長も結局は投書に迎合し、人びとの心がそれほどすさんでいたと述べている。",
        "year": 1944,
        "yearText": "昭和19年（1944年）春",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「切り倒された桜の木」732頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1935-chonaikai-sotsu",
        "name": "品川・荏原の両区から町会のない町がなくなる",
        "summary": "昭和7年の区制施行後、区役所や警察署が町会づくりを勧め、昭和10年6月には両区に町会のない町はなくなった。品川区は103町会と2つの部分的な連合会、荏原区は72町会と1つの連合会を持つようになった。",
        "description": "区史によれば、町会が各地にできたのは関東大震災後の人口の急増による面が大きく、大正12年から昭和7年の市郡併合までに42の町会がつくられた。自警団から町会になったものもあった。昭和12年の日中戦争の開始後、町会は戦時体制の末端に組み込まれ、昭和15年9月の内務省訓令でその整備が全国に指示された。品川区の隣組は昭和14年初めに3,156、昭和15年5月に4,223へ増えた。",
        "year": 1935,
        "yearText": "昭和10年（1935年）6月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1940-ku-kazeiken-ushinau"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「品川・荏原両区における町会の沿革」711〜713頁、「町会の戦時体制化と内務省の町会整備」719〜722頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1935-fu-denki-kogyo-gakko",
        "name": "東京府立電機工業学校が鮫洲先の埋立地に創立される",
        "summary": "昭和10年、鮫洲の先の新しい埋立地約1万坪に東京府立電機工業学校が創立された。軍需産業の興隆で電機の技術者養成が急がれていた時期で、昭和15年には府立高等工業学校も設けられた。",
        "description": "区史によれば、この学校は戦後、都立大学工学部・都立工科短期大学・都立工業高等専門学校の母体になった。昭和9年には、第八高女が埋立地の新校舎に移った跡の南品川浅間台の旧校舎に府立聾唖学校が設立され、これが都立品川ろう学校の前身になった。",
        "year": 1935,
        "yearText": "昭和10年（1935年）",
        "era": "showa-pre",
        "areas": [
          "oi"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1962-toritsu-kosen",
          "ev-1925-shinagawa-umetatechi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「公立学校」764頁"
          },
          {
            "ref": "metrocit-enkaku",
            "locator": "「前身校の沿革」東京都立工業高等専門学校の列"
          },
          {
            "ref": "metrocit-access",
            "locator": "「アクセス」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1934-shogakko-shinsetsu-showa",
        "name": "荏原区南部で小学校が相次いで新設され、三井別邸や研究所の跡地が校地になる",
        "summary": "昭和9年に戸越・中延・旗の台の3校、昭和12年に中原小学校、昭和15年に上神明校が荏原地区で新設された。校地を得るのが難しくなり、三井別邸の一画の寄付を受けた戸越小学校や、徳川生物学研究所の跡地を譲り受けた平塚小学校ができた。",
        "description": "区史によれば、大井地区では昭和9年に浜川小学校、11年に伊藤小学校が設けられ、品川地区では昭和13年に城南第二小学校が埋立地に設けられた。城南第二小学校は、廃校になった東海小学校の土地を売って約2.5倍の面積の校地を求めたもので、当時は荒野の中の孤塁のようだったという。昭和16年の国民学校令で義務教育が8年になり、大崎国民学校(昭和16年4月)と南功国民学校(昭和17年4月)が高等科の児童だけを収容する学校として生まれた。",
        "year": 1934,
        "yearEnd": 1942,
        "yearText": "昭和9年（1934年）〜昭和17年（1942年）",
        "era": "showa-pre",
        "areas": [
          "ebara",
          "oi",
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-togoshi-koen-kifu",
          "ev-1926-ebara-shogakko-zosetsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「小学校の新設」762〜763頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1941-korankan-moves-hatanodai",
        "name": "香蘭女学校が白金から旗の台へ移転する",
        "summary": "昭和16年、明治21年開校のミッション系の香蘭女学校が、校舎が狭くなった芝区白金から、荏原区旗の台の約4,300坪の敷地に移ってきた。",
        "description": "区史は、昭和期に区内に多くの私立女学校ができた例の一つとして挙げている。同じ時期には京南家政女学校(昭和8年、大井寺下町)、町田報徳学舎(昭和9年、南品川)、青蘭女子商業学校(昭和12年、二葉1丁目)も創設された。",
        "year": 1941,
        "yearText": "昭和16年（1941年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "京南家政女学校の創立を、区史は昭和8年、大井寺下町とする。いまの品川翔英の沿革は、昭和7年（1932年）10月4日、大井倉田町とする。",
            "ref": "shinagawa-shouei-enkaku",
            "locator": "「沿革」昭和7年の項"
          }
        ],
        "relatedEvents": [
          "ev-1932-keinan-kasei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「香蘭女学校の転入」765頁、「京南家政女学校」765頁、「町田報徳学舎と青蘭学院」765頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1868-enomoto-escape",
        "name": "榎本武揚が旧幕府の軍艦8隻を率いて品川沖を脱出する",
        "summary": "慶応4年(明治元年)8月19日、品川沖に停泊していた旧幕府の開陽丸など軍艦8隻が、榎本武揚に率いられて江戸湾を出て北へ向かった。品川の人びとにも東京市民にも大きな事件だった。",
        "description": "区史によれば、艦隊は房総沖で嵐にあって2隻を失い、6隻が松島湾に入った。のちに会津落城のあと北海道の五稜郭を占拠することになる。政府側はこの事件もあって、明治天皇の東幸を急ぐ声が高まった。",
        "year": 1868,
        "yearText": "慶応4年（1868年）8月19日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1868-anzaisho"],
        "relatedPeople": ["pe-enomoto-takeaki"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 2 明治維新と品川「榎本の品川沖脱出」11頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1869-shinagawa-ken-setchi",
        "name": "品川県が設置される",
        "summary": "明治2年2月9日、品川県が設置された。旧幕府の代官がもつ土地をもとに、小菅県・大宮県とあわせて三つの県がつくられたうちの一つで、荏原郡の品川宿とその周辺の村々もこの県に属した。",
        "description": "区史によれば、代官は維新後まず武蔵知県事と呼ばれ、品川県は明治2年2月9日、小菅県(1月13日)と大宮県(1月28日)に遅れて設置された。4日前の2月5日に出された「府県施政順序」には、租税、戸籍、凶荒の予防、窮民の救済、小学校の設置などが挙げられていた。県政が具体的に動き出したのは、6月の版籍奉還のあとだった。区史は、品川県がどのような政策を行ったかは詳しくは分からない、期間が短すぎたためと述べている。",
        "year": 1869,
        "yearText": "明治2年（1869年）2月9日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1869-shinagawa-beer"],
        "relatedPeople": ["pe-koga-ippei"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 2 明治維新と品川「品川県の設置」15〜17頁、「品川県門訴事件」20〜22頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1871-shinagawa-ken-kaisho",
        "name": "品川県が解消され、荏原郡などの村々が東京府に編入される",
        "summary": "廃藩置県のあと、明治4年12月5日に品川県の荏原郡85か村・豊島郡26か村・多摩郡55か村が東京府に編入された。品川宿とその周辺の村々は、抵抗なくすっきりと東京府に入った。",
        "description": "区史によれば、編入された荏原郡の村には南品川宿・北品川宿・戸越村・大井村・上下大崎村などが含まれる。編入後に一部の村は神奈川県へ管轄替えになり、中野村など39か村は府庁まで2〜3里なのに県庁が10里ほど先になって不便だとして反対陳情を続け、32か村が明治5年9月10日に東京府へ戻った。",
        "year": 1871,
        "yearText": "明治4年（1871年）12月5日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1869-shinagawa-ken-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 2 明治維新と品川「品川県の解消」25〜26頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1873-daiku-shoku-seido",
        "name": "朱引外に五つの大区が置かれ、品川区域は第七大区に入る",
        "summary": "明治6年3月18日、東京の市中の六大区に続いて、朱引の外の郷村部にも七〜十一の五大区が置かれた。品川区域の村々は第七大区(二・三・五小区)に入り、明治11年の荏原郡の設置まで、この区画が続いた。",
        "description": "区史によれば、明治4年11月28日に布告された大区小区制は市中を六大区に分けたもので、廃藩置県後は旧品川県の地域を「品川口」としてこれに付属させる変則的な形だった。明治6年に郷村部を含む形に改められ、七大区二小区には北品川宿・品川歩行新宿・南品川宿・南品川猟師町など、三小区には大井村・上下蛇窪村、五小区には上下大崎村・居木橋村・桐ケ谷村・戸越村・小山村・谷山村・中延村が属した。",
        "year": 1873,
        "yearText": "明治6年（1873年）3月18日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1871-shinagawa-ken-kaisho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 2 明治維新と品川「大区小区」40〜44頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1878-ebara-gun-setchi",
        "name": "荏原郡が置かれ、郡役所が品川に設けられる",
        "summary": "明治11年11月2日、郡区町村編制法に基づいて東京府が大小区を廃し、15区と6郡を設けた。荏原郡は第七大区の村々90宿町村をすべて管轄し、郡役所は品川に置かれた。",
        "description": "区史によれば、初代の郡長には桐ケ谷村の名主で第七大区の副区長を務めた林交周が任命され、明治28年まで18年間在職した。区域の宿町村は、数か町村で一人の戸長を置く連合戸長役場の形をとった。品川では、南品川宿・南品川猟師町・南品川利田新地・二日五日市村が南の戸長役場、北品川宿・品川歩行新宿が北の戸長役場にまとまった。",
        "year": 1878,
        "yearText": "明治11年（1878年）11月2日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1873-daiku-shoku-seido"],
        "relatedPeople": ["pe-hayashi-kosyu", "pe-rida-kunitaka"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 3 明治政府の諸政策と地方制度「郡制の実施と連合戸長役場の設置」48〜54頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1878-fukai-chosonkai-kaisetsu",
        "name": "東京府会が開かれ、郡部に町村会が置かれる",
        "summary": "明治11年12月に府県会規則で東京府会が開かれ、明治12年2月には市内の15区に区会、郡部の6郡に町村会を置くことが決まった。明治13年4月に区町村会法が公布され、各連合町村が町村会規則をつくった。",
        "description": "区史によれば、府会議員の定数は当初49人で、明治13年に75人に増えた。荏原郡の最初の選挙は、町村長が寄合って候補を決める形で行われたという。明治17年の区町村会法の改正で戸長が官選になり、町村は独立した自治団体としての性格を失った。",
        "year": 1878,
        "yearEnd": 1880,
        "yearText": "明治11年（1878年）12月〜明治13年（1880年）4月",
        "era": "meiji",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1878-ebara-gun-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 3 明治政府の諸政策と地方制度「府会の設置と荏原郡の代表」54〜59頁、「町村会の開設」59〜61頁、「区町村会の改正と戸長の官選」61〜63頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1889-chosonsei-shiko-ebara",
        "name": "町村制の施行で品川町・大井村・大崎村・平塚村が成立する",
        "summary": "明治22年5月、町村制の施行にあわせて町村合併が行われ、区域には品川町(6宿町村の合併)、大井村(単独)、大崎村(5か村と白金猿町の一部)、平塚村(5か村)の四つの自治体ができた。",
        "description": "区史によれば、品川町は府と郡が北品川宿などを芝区に編入する案を出したが、南品川と北品川の住民がそれぞれ独立を請願したものの認められず、6宿町村すべてで品川町になった(戸数3,601、人口16,530)。大崎村は旧連合戸長役場の5か村に白金猿町の一部が加わった。平塚村は戸越・上下蛇窪の3村と中延・小山の2村を合わせたもので、村名が戸越側の「竹旭村」案と中延側の「平塚村」案で紛糾し、平塚村に決まった。大井村は戸数・人口とも基準に達していたのでそのまま移行した。初代の村長は大井村が田中肇、大崎村が海老沢重治、平塚村が高橋勝蔵(同年6月選出)で、品川町は山本重興だった。",
        "year": 1889,
        "yearText": "明治22年（1889年）5月",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1878-ebara-gun-setchi"],
        "relatedPeople": ["pe-tanaka-hajime", "pe-ebisawa-shigeharu", "pe-takahashi-katsuzo", "pe-yamamoto-shigeoki"],
        "relatedPlaces": ["pl-5e31017ee8"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「市制町村制の施行」180〜181頁、「品川区域の町村合併」183〜187頁、「新しい町村役場と町村長」189〜191頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1890-first-shugiin-senkyo",
        "name": "第1回衆議院議員選挙で、荏原郡は第12区として1人を選ぶ",
        "summary": "明治23年7月1日の第1回衆議院議員選挙は、直接国税15円以上を納める人に選挙権があり、有権者は全人口の1.24%だった。品川区域の属する荏原郡は伊豆七島とともに東京の第12区で、定員は1人、選挙人は597人だった。",
        "description": "区史によれば、この選挙から明治31年の第6回総選挙まで、品川宿出身の高木正年と大井村の平林九兵衛が議席をめぐって争った。高木は明治30年に失明したが、昭和9年に没するまで衆議院議員として活動し、区史は「唯一人の盲人代議士」と記している。",
        "year": 1890,
        "yearText": "明治23年（1890年）7月1日",
        "era": "meiji",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の別の節は、高木正年が当選した第1回総選挙の施行を「明治22年7月」と書いている。「憲法発布と帝国議会の開設」の節が「翌23年7月1日」とするため、そちらに従った。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「地方政界の変貌と高木正年・漆昌巌」381〜384頁"
          }
        ],
        "relatedPeople": ["pe-hirabayashi-kyubei", "pe-takagi-masatoshi"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「憲法発布と帝国議会の開設」197〜200頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1908-oi-osaki-chosei",
        "name": "大井村・大崎村が町制を施行して大井町・大崎町になる",
        "summary": "人口の増加にともない、明治41年8月1日に大井村と大崎村がそろって町制を施行し、大井町・大崎町になった。",
        "description": "区史によれば、大井村の田中肇は明治22年に村長となり、町制施行で初代の町長になって大正5年に没するまで32年間その職にあった。大崎村の海老沢啓三郎は父重治のあとを継いで村長となり、町長として大正6年に没するまで26年間その職にあった。",
        "year": 1908,
        "yearText": "明治41年（1908年）8月1日",
        "era": "meiji",
        "areas": [
          "oi",
          "osaki"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1889-chosonsei-shiko-ebara",
          "ev-1907-hakuyosha-oi"
        ],
        "relatedPeople": [
          "pe-tanaka-hajime",
          "pe-ebisawa-keizaburo",
          "pe-sakurai-otaro"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「町村の発展と財政膨脹」191〜197頁、「新しい町村役場と町村長」189〜191頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1913-ebara-gunmin-taikai",
        "name": "憲政擁護の荏原郡民大会が清華園で開かれる",
        "summary": "大正2年2月1日、第一次護憲運動のなかで、閥族打破・憲政擁護を掲げた荏原郡民大会が清華園で開かれた。大正元年10月には、品川御殿山に隣接する海軍用水地の問題も起きていた。",
        "description": "区史は、日露戦争後の東京で民衆の運動が相次いだ流れのなかにこの大会を位置づけている。電車賃値上げ反対(明治39年)、増税反対(明治41年)、三悪税廃止運動(大正3年)を経て、民衆運動の最大の爆発が大正7年の米騒動だった。",
        "year": 1913,
        "yearText": "大正2年（1913年）2月1日",
        "era": "taisho",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「都市の民衆騒擾と品川区域」377〜381頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1913-yuaikai-bunkai",
        "name": "友愛会の大井分会・品川分会・大崎支部・荏原支部が発足する",
        "summary": "大正元年に東京で生まれた友愛会は、大正2年12月ごろに大井分会、大正3年1月3日に品川分会ができ、11月には大井分会が荏原支部に、大崎でも支部が発足した。鉄道院大井工場の労働者を中心にした中央第二支部も大正6年にできた。",
        "description": "区史によれば、大正3年11月1日に大井分会が荏原支部となり、翌4年1月3日に品川町の城南尋常高等小学校で発会式を開いた。大崎支部の発会式はそれより先の大正3年11月22日に大崎町立日野小学校で行われた。荏原支部は同4年7月には東京電気・日本毛織・三共製薬・後藤毛織・明治護謨・鉄道院工場などの分会を持つまで拡大した。大正5年9月の東京府は支部26、分会4で、全国の支部・分会の4割を占めた。",
        "year": 1913,
        "yearEnd": 1917,
        "yearText": "大正2年（1913年）12月ごろ〜大正6年（1917年）",
        "era": "taisho",
        "areas": [
          "oi",
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-suzuki-bunji"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「友愛会大井・品川分会の発足と城南支部第四十八部会」390〜392頁、「大井分会から荏原支部へ」392〜396頁、「荏原支部の発展」396〜400頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1920-sonoike-sogi-18days",
        "name": "園池製作所の労働者が八時間労働などを求めて18日間のストライキを行う",
        "summary": "大正9年正月、園池製作所の労働者は八時間労働制・賃金1割増・解雇手当・退職手当・職制の任免の5項目を求めて、18日間のストライキに入った。3月には明電舎でも争議があった。",
        "description": "区史によれば、区域の労働争議は大正7年から15年の間に機械・金属工業を中心に起こり、全国の件数が大正6〜8年にピークを迎えて以後急減するのに対し、区域では大正8年前後は賃上げ要求、その後は労働時間の短縮や八時間労働、大正9年の反動恐慌後は解雇手当の増額の要求へと重点が移った。",
        "year": 1920,
        "yearText": "大正9年（1920年）正月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1919-sonoike-sogi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「現品川区域の労働争議状況」401〜404頁、「「産業民主」の要求」407〜409頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1924-nihon-hokko-kumiai",
        "name": "日本縫工組合が結成され、のち北品川に縫工会館を建てる",
        "summary": "大正13年3月29日、大井鉄道被服工場内の東京洋服技工組合と裁縫同盟会・軍人親和会の3団体が合同して日本縫工組合を結成した。昭和4年1月には品川町北品川に縫工会館を建てた。",
        "description": "区史によれば、総同盟の方向転換のあと労働組合の合同が進み、総同盟の全盛期となった時期の動きだった。組合は昭和2年の岡谷争議に応援にかけつけるなど地道な活動を続けた。",
        "year": 1924,
        "yearText": "大正13年（1924年）3月29日",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「日本縫工組合」410〜412頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1923-kanto-tekko-osaki-shibu",
        "name": "関東鉄工組合の大崎支部が相次いで結成される",
        "summary": "大正12年1月に関東鉄工組合が生まれ、関東大震災後の11月9日に大崎支部が承認された。大正13年3月には第三支部などが結成され、同月1日に第一〜第四支部が承認された。",
        "description": "区史によれば、大崎の第一支部は東京衡器製作所、第二支部は日本鉄工所、第三支部は沖電気分工場に置かれた。大正13年4月の同組合第二回大会で左派の幹部が当選して右派が激怒し、総同盟の左右分裂の導火線になった。",
        "year": 1923,
        "yearEnd": 1924,
        "yearText": "大正12年（1923年）11月〜大正13年（1924年）3月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1919-oki-denki-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「関東鉄工組合大崎支部連合」412〜416頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1924-nanbu-godo-rodo-kumiai",
        "name": "南部合同労働組合が発会式を開く",
        "summary": "大正13年8月3日、目黒互楽亭で南部合同労働組合の発会式が開かれ、大崎・大井・平塚の工場の支部が加わった。大正14年6月には東洋製菓の従業員が品川製菓工支部を、翌年8月には品川の白煉瓦工場の労働者が煉瓦工支部を結成した。",
        "description": "区史によれば、品川製菓工支部は婦人労働者が多数を占め、当時の製菓工場の労働条件は非人道的だった。",
        "year": 1924,
        "yearText": "大正13年（1924年）8月3日",
        "era": "taisho",
        "areas": [
          "osaki",
          "oi",
          "ebara",
          "shinagawa"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「南部合同労働組合」416〜417頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1920-asamadai-shogakko",
        "name": "品川町に浅間台小学校が開かれ、品川小学校は権現山に移る",
        "summary": "品川町は人口増で教室が足りず、大正8年9月に浅間台で1,700坪を購入して起工し、15万円の予算の多くを寄付でまかなって、大正9年9月に浅間台小学校が完成した。品川小学校は大正13年に権現山の新校舎に移った。",
        "description": "区史によれば、大正元年に660人だった品川小学校をはじめ城南・東海小学校は900人を超え、大正5年には城南小学校が1,521人になった。西品川では大正10年に現在の三木小学校の地に敷地を求めて学校建設が始まった。",
        "year": 1920,
        "yearText": "大正9年（1920年）9月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「品川町」418〜421頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1918-osaki-shogakko-zosetsu",
        "name": "大崎町で芳水小学校・第三日野小学校が新設される",
        "summary": "大崎町は第一次大戦後に市内から工場が移り、工場数が明治44年の8から大正10年の131に増えた。児童数も大正元年の1,331人から大正10年の3,745人に増え、大正7年に東大崎の芳水小学校、大正11年4月に第三日野小学校が開校した。",
        "description": "区史によれば、第三日野小学校は上大崎の1,733坪の敷地に開かれ、約800人が第二日野小学校から転校した。",
        "year": 1918,
        "yearEnd": 1922,
        "yearText": "大正7年（1918年）〜大正11年（1922年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1925-hino-shogakko"],
        "relatedPeople": ["pe-shigemune-hosui"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「大崎町」421〜423頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1916-oi-shogakko-zosetsu",
        "name": "大井町で大井第二・鈴ケ森・原小学校が新設される",
        "summary": "国電の大井町駅ができて商家と小住宅が増えた大井町では、大正5年10月に大井第二小学校、大正9年4月に鈴ケ森小学校(児童217人・職員3人)、大正12年7月に原小学校が開校した。",
        "description": "区史によれば、鈴ケ森小学校は鮫浜小学校からの転校生で始まった小規模校だったが、すぐに生徒が増えて大正11年に大増築を行った。",
        "year": 1916,
        "yearEnd": 1923,
        "yearText": "大正5年（1916年）〜大正12年（1923年）",
        "era": "taisho",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「大井町」423〜424頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1918-ebara-gunritsu-jikka-jogakko",
        "name": "荏原郡立実科高等女学校ができ、のち東京府立品川女学校になる",
        "summary": "大正7年、荏原郡長らの企画で荏原郡立実科高等女学校が急きょ生まれた。大正8年1月に南品川宿の浅間台に移り、大正10年に高等女学校になり、大正12年の郡制廃止で東京府立品川女学校と改称して昭和2年に第八高女となった。",
        "description": "区史によれば、校舎が決まるまでは、お台場の赤レンガの精粉工場跡を教室にして授業を続けた。大正8年4月に修業年限を4年、定員400人としたが、その年の入学志願者は62人で全員が合格した。",
        "year": 1918,
        "yearText": "大正7年（1918年）",
        "era": "taisho",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "八潮高校の沿革は、設立時の名を荏原郡立実科女学校とし、北品川の郡役所の議事堂を仮校舎にしたとする。浅間台の校舎ができて移転を終えたのは大正8年9月1日とし、区史の大正8年1月と食い違う。",
            "ref": "toritsu-yashio-enkaku",
            "locator": "「沿革」の表 1頁目"
          },
          {
            "claim": "八潮高校の沿革は、大正12年に改めた名を東京府立品川高等女学校とする。",
            "ref": "toritsu-yashio-enkaku",
            "locator": "「沿革」の表 1頁目"
          }
        ],
        "relatedEvents": [
          "ev-1934-dai8-kojo-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「荏原郡立実科高等女学校の誕生」427〜428頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1923-fu-dai8-chugakko",
        "name": "府立第八中学校が平塚村小山に創立される",
        "summary": "東京の膨張にともなって府立中学が増やされ、大正10年に府立六中、11年に七中に続いて、大正12年に荏原郡平塚村小山に府立第八中学校が設立された。校舎ができるまでは三木小学校の一部を借りて授業を行い、翌13年4月から小山の校舎で授業を始めた。",
        "description": "区史によれば、府立の中学は大正9年まで5校しかなかった。初代校長は昭和12年まで十数年在職し、校風はその教育方針によるところが強いという。現在の小山台高等学校につながる。",
        "year": 1923,
        "yearText": "大正12年（1923年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-okada-tojuro"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「府立第八中学校の創立」428〜432頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1921-hoshi-shogyo-gakko",
        "name": "星商業学校が平塚村戸越に設立される",
        "summary": "大正10年、平塚村戸越(現在の星薬科大学の地)に星商業学校が設立された。大正13年には鉄筋4階建ての円形の講堂が完成し、これが現在の薬科大学の本館になっている。",
        "description": "区史は、荏原地区の教育機関の整備の一例として、この学校の創立を挙げている。",
        "year": 1921,
        "yearText": "大正10年（1921年）",
        "era": "taisho",
        "areas": [
          "ebara"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "星薬科大学の沿革は、星製薬商業学校の開校を大正11年（1922年）とする。大正10年は星薬業講習会を始めた年としている。",
            "ref": "hoshi-enkaku",
            "locator": "「沿革」大正10年・11年の項"
          }
        ],
        "relatedEvents": [
          "ev-1943-hoshi-hekiga",
          "ev-1950-hoshi-yakka-daigaku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「星商業学校の誕生」434〜435頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1918-jitsugyo-hoshu-yagakko",
        "name": "区域に実業補習学校や尋常夜学校が開かれる",
        "summary": "小学校を出てすぐ働く人のための実業補習学校が、大正7年に鮫浜・大井の両小学校内、大正8年に品川小学校内(品川商業補習夜学校)などで開かれた。大正7年からは品川・城南の両校に、12歳以上が3年で義務教育を終える尋常夜学校も置かれた。",
        "description": "区史によれば、城南夜学校は大正7年に約50人、東海夜学校は40人が入学した。荏原郡立工業補習学校は大正8年に荏原郡立実科女学校内に設けられ、大正12年に東京府立品川工業補習学校と改称された。",
        "year": 1918,
        "yearEnd": 1919,
        "yearText": "大正7年（1918年）〜大正8年（1919年）",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「実業補習学校と尋常夜学校の開設」432〜434頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-shokuryo-kiki",
        "name": "戦後の食糧危機が深まり、区民はヤミと買出しで食いつなぐ",
        "summary": "敗戦前後から主食の配給が減り、昭和20年10月ごろから栄養失調による死者が出始めた。昭和21年にかけて食糧事情は最悪になり、区民は買出しとヤミ物資に頼らなければ生きていけなかった。統制が解けたのは昭和23〜25年だった。",
        "description": "区史によれば、昭和20年5月に主食の配給基準が変わり、7月からは1割削減された。昭和21年2月から遅配が再び起こり、3月には手持ちの米が7日分から5日分に減った。民衆の怒りは5月1日の戦後初のメーデー、5月19日の食糧メーデーで頂点に達した。昭和21年から限界価格制度でヤミ売りの取り締まりが行われたが、警視庁の役人や警察官にも6月に「買い出し休暇」が認められるほどだった。配給統制は、昭和23年10月に果物類、24年4月に野菜・水産物、25年10月に砂糖などと順に解除された。",
        "year": 1945,
        "yearEnd": 1950,
        "yearText": "昭和20年（1945年）10月ごろ〜昭和25年（1950年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1940-haikyu-seido-hajimaru"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「食糧危機のはじまり」774〜775頁、「食糧危機の本格化」775〜779頁、「ヤミと買出し」782〜787頁、「配給統制の解除」788〜790頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1946-shinen-kirikae",
        "name": "新円切換えで、預金の引き出しが制限される",
        "summary": "昭和21年2月17日、政府は日本銀行券預入令と金融緊急措置令を公布した。社会不安から銀行の取り付けが起こりかねない情勢のなかでの措置で、区民の暮らしは「500円生活」の枠に縛られた。",
        "description": "区史によれば、昭和24年ごろの実質賃金は戦前の昭和9〜11年の48%にも達しなかった。民間産業はこの500円の枠を破って賃上げを実現していったが、公務員や教員はせいぜい100円ほどしか上がらず、昭和22年2月1日に計画されたゼネラル・ストライキは、公務員の賃上げを出発点にしていた(不発に終わった)。",
        "year": 1946,
        "yearText": "昭和21年（1946年）2月17日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-shokuryo-kiki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「新円切換え」779〜782頁、「二・一スト不発」883〜886頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1946-kome-yokose-ebara",
        "name": "荏原区の主婦たちが区役所に米よこせの陳情に押しかける",
        "summary": "昭和21年4月ごろ、近所の主婦ら64人が連れ立って荏原区役所に米の配給を求める陳情に出かけた。当時の給料は、1か月の食費の4分の1ほどしかない状態だった。",
        "description": "区史に載る体験談による。区史によれば、実質賃金は昭和12年を100とすると昭和20年12月に14.2に下がり、7分の1以下になっていた。",
        "year": 1946,
        "yearText": "昭和21年（1946年）4月ごろ",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-shokuryo-kiki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「米よこせ運動」873〜876頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1946-oi-kojo-rodokumiai",
        "name": "国鉄大井工場でも労働組合が結成される",
        "summary": "昭和21年1月30日、国鉄大井工場でも労働組合が結成された。2月8日には国鉄労働組合の東京地方で最初の地域組織が生まれ、大井工場の組合は待遇の改善や民主化、生活危機の突破に取り組んだ。",
        "description": "区史によれば、戦災で荒れた国電は、戦前の1,564両のうち昭和21年4月に稼働できるのは978両ほどで、残りは休車や不良車だった。大井工場は修理作業の一部を昭和21年6月から24年4月まで府中刑務所の受刑者に委託したこともあった。昭和21年には省電中央労働組合が国電安全運転闘争を行った。",
        "year": 1946,
        "yearText": "昭和21年（1946年）1月30日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1946-oi-kojo-postwar"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「国鉄大井工場の苦闘」870〜872頁、「大井工機部労働組合の結成」872〜873頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1947-ward-togo-process",
        "name": "品川・荏原両区の統合が決まり、初の区長公選と区会議員選挙が行われる",
        "summary": "東京都は昭和21年9月に区域整理委員会を設け、11月27日に22区案が承認されて品川・荏原両区の統合の方向が決まった。昭和22年2月6日に荏原区会が統合を可決し、4月5日に初めての区長直接公選、4月30日に区会議員選挙が行われた。",
        "description": "区史によれば、城南六区の正副議長は昭和21年12月17日に、統合は区民の福祉につながらず自治権の拡充にもならないと不満を示した。品川区会は11月20日に22区案への賛成をあげていたが、荏原区会は自治権拡充への不満から決定が遅れ、荏原区の財政難から統合に向かった。区長選挙では自由党の鏑木忠正が約3万7000票で、社会党・共産党の候補を抑えて初代の公選区長になった。区会議員選挙は定員45人に123人が立候補し、自由党23・社会党7・民主党3・国民協同党1・共産党1・無所属10の議席となり、女性の区議も生まれた。戦前の区会議員で選ばれたのは7人にとどまった。統合の余韻で、昭和24年8月になっても区民・税務・民生などの課は一課と二課に分かれ、品川・荏原を分担していた。",
        "year": 1947,
        "yearText": "昭和22年（1947年）2月〜4月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、荏原区会が新区名を品川と決めたのを昭和22年3月25日と記し、これを受けて両区が新たに品川区として発足したと続ける。区は3月15日を区制の起点としており、区史の記述の順序とは合わない。年表の統合の日は区の公式の3月15日を採り、区史の3月25日は区名決定の日として記録した。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「新品川区の成立」818〜821頁"
          }
        ],
        "relatedEvents": [
          "ev-1947-ward-founded",
          "ev-1932-shinagawa-ebara-ku-setchi"
        ],
        "relatedPeople": ["pe-kaburaki-tadamasa"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「新品川区の成立」818〜821頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-gakko-doukyo",
        "name": "戦災で校舎を失った国民学校が、残った校舎に同居して授業を続ける",
        "summary": "昭和20年の戦災で校舎を焼かれた学校が多く、芳水国民学校には第一〜第四日野国民学校など7校が、延山国民学校には上神明・源氏前・大原の3校が同居するなど、一つの校舎を複数校で使った。二部授業が解消されたのは昭和30年代に入ってからだった。",
        "description": "区史によれば、浜川国民学校には昭和23年8月まで大井第一国民学校が、中延国民学校には大間窪・宮前の2校が、後地国民学校には小山・平塚・南功・中原の4校が同居した。第二延山国民学校には旗の台国民学校が、半焼した原国民学校には山中・伊藤の2校が同居した。",
        "year": 1945,
        "yearText": "昭和20年（1945年）の戦災後〜",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "life",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-0524-kushu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「教室不足と二部授業」836〜838頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1948-gakko-kyushoku-hajimaru",
        "name": "荏原の学校で学校給食が始まる",
        "summary": "戦後の食糧難のなか、中延校を借りていた京陽小学校では、昭和23年1月21日に学校給食が始まった。昭和25年ごろからは調理室が建ち、栄養士が献立をたてて、パンとミルクにおかずのそろった完全給食へ順に切り替わった。",
        "description": "区史によれば、学校給食は昭和19年4月に六大都市の学校で始められた。米の収穫は敗戦の年に平年作の半分だった。区史が刊行されたころ(昭和47年度)、東京都の小学校で完全給食は99.3%で行われていた。",
        "year": 1948,
        "yearText": "昭和23年（1948年）1月21日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「食糧難と学校給食」838〜842頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1947-shinsei-chugaku-hossoku",
        "name": "六・三制が始まり、校舎のない新制中学が間借りで発足する",
        "summary": "昭和22年4月に新制中学が生まれた。伊藤中学は校舎がなく、原小学校の一部を借りて5月1日に授業を始めた。荏原第五中学も第二延山小学校に間借りして発足した。伊藤中学が独立校舎に移れたのは昭和26年2月だった。",
        "description": "区史によれば、伊藤中学の独立校舎は昭和24年に計画されたが、他の中学との敷地問題がこじれて昭和25年にようやく場所が決まり、工事に入ったところキティ台風の災害を受けて、昭和26年2月に移った。",
        "year": 1947,
        "yearText": "昭和22年（1947年）4月",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-gakko-doukyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「苦難のなかでの新制中学の発足」858〜862頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1946-daijokyo-kaisho",
        "name": "大乗教が旗の台を拠点に一派を立て、荏原地区に信者が広がる",
        "summary": "大乗教は、小坂井啓陽が大正10年ごろ五反田に教会を置いたのが始まりで、昭和9年に平塚(旗の台2丁目)へ移った。戦後、宗教団体への規制が解かれた昭和21年に大乗教と改称して一派を立て、品川区内、とくに荏原地区に多くの信者を得た。",
        "description": "区史によれば、本部は名古屋市にあったが、管長は品川区内で布教を続けた。区史は、戦後品川区内に本拠を置いて多くの信徒を擁した宗教団体として、この教団を挙げている。",
        "year": 1946,
        "yearText": "昭和21年（1946年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": ["pe-kosakai-keiyo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「大乗教」810〜811頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1949-meidensha-kaiko-moshiire",
        "name": "明電舎が組合の指導者16人の懲戒解雇を申し入れる",
        "summary": "昭和24年1月17日、明電舎は組合の指導者・活動家16人(本社4人・大崎4人・品川8人)の懲戒解雇を申し入れた。賃金が遅れ、2か月遅れで1か月分を9回に分けて払うほどの窮状のなか、労働組合は守勢に立たされていた。",
        "description": "区史によれば、昭和24年の定員法によるパージが組合にさらに追い打ちをかけた。昭和25年ごろを境に、区内の労働組合の指導権は共産党から社会党に移っていった。",
        "year": 1949,
        "yearText": "昭和24年（1949年）1月17日",
        "era": "showa-post",
        "areas": [
          "osaki",
          "shinagawa"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「労働組合の後退とレッドパージ」886〜891頁、「新しい区労協の発足」891〜894頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1956-trolleybus-shinagawa-ikebukuro",
        "name": "品川駅前と池袋駅を結ぶトロリーバスが開業する",
        "summary": "昭和31年9月21日、品川駅前〜池袋駅間のトロリーバスが工費4億9000万円で開業した。道路の混雑で速度が落ち乗客も減り、昭和42年12月に品川駅前〜渋谷間が廃止され、昭和43年に全廃された。",
        "description": "区史によれば、トロリーバスは昭和26年4月に特許が下りて工事が始まり、上野公園前・今井間に続く第二期工事として品川駅前・池袋駅間が着手された。路面を走るため、昭和32年ごろから都電と同じ運命をたどり、昭和37年からは乗客数が減る一方になった。区史は、時代の脚光を浴びて登場しながらわずか十数年で消えたと記している。",
        "year": 1956,
        "yearEnd": 1968,
        "yearText": "昭和31年（1956年）9月21日〜昭和43年（1968年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1952-trolleybus-gotanda-shinsei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「トロリーバスの廃止」970〜972頁、「都電の撤去」969〜970頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1963-shin-yatsuyama-bashi",
        "name": "新八ッ山橋が完成し、放射一号線が開通する",
        "summary": "昭和38年5月、区内で指折りの渋滞地点だった八ッ山橋陸橋の約100メートル南側に幅20メートルの新八ッ山橋が完成した。12月には旧大崎ロータリーから環状六号線へ抜ける放射一号線が開通した。",
        "description": "区史によれば、区内の自動車は昭和30年前後から急増し、昭和35年の2万163台が昭和40年に4万4361台、昭和45年に6万1566台に増えた。道路の舗装率は昭和30年の47.9%から昭和45年には98.6%になったが、増え続ける自動車には追いつかなかった。昭和43年には目黒駅付近の目黒通りのバイパスも開通した。",
        "year": 1963,
        "yearText": "昭和38年（1963年）5月・12月",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-keihin-kokudo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「一般道路の拡充とモータリゼーション」967〜969頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1964-monorail-kaigyo",
        "name": "東京モノレールが開業し、大井競馬場駅もできる",
        "summary": "浜松町と羽田空港を結ぶ東京モノレールが、オリンピックにあわせて昭和39年9月17日に開業した。昭和40年5月には大井競馬の客をねらって大井競馬場駅が開業し、昭和41年11月には運賃を250円から150円に大幅に引き下げた。",
        "description": "区史によれば、モノレールは昭和34年8月に創立された日本高架電鉄にはじまり、昭和39年5月に東京モノレールと社名を変えた。日立製作所のグループの支援で設立され、昭和42年には日立運輸などと合併して日立運輸東京モノレールになった。",
        "year": 1964,
        "yearText": "昭和39年（1964年）9月17日",
        "era": "showa-post",
        "areas": [
          "oi"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1950-oi-keibajo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「モノレールの開通」978〜980頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1968-toei-chikatetsu-shinagawa",
        "name": "都営地下鉄1号線の泉岳寺〜品川間が開通する",
        "summary": "昭和43年6月21日に都営地下鉄(東京都市計画高速鉄道一号線)の大門〜泉岳寺、泉岳寺〜品川間が開通した。西馬込〜押上間の建設は昭和33年に押上側から始まっていた。",
        "description": "区史によれば、地下鉄が本格的に計画的に建設されるようになったのは昭和30年以降で、都市交通審議会の第一次答申(昭和31年8月)を受けて、昭和32年6月に営団以外の者にも建設が認められた。",
        "year": 1968,
        "yearText": "昭和43年（1968年）6月21日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「都営地下鉄の開通と京浜急行電鉄の都心乗り入れ」972〜974頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1968-shinagawa-denshaku-new",
        "name": "山手線の新しい品川電車区が完成する",
        "summary": "山手線の電車を収容する品川・池袋の両電車区は、昭和42年には収容能力を倍も上回った。昭和39年8月に着工した新しい品川電車区は、約80億円の工事費で昭和43年に完成して全面使用を始めた。昭和43年10月からは山手線の10両編成運転が予定されていた。",
        "description": "区史は、戦後の相次ぐ車両の増備に対応した工事だったと記している。",
        "year": 1968,
        "yearText": "昭和43年（1968年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "国鉄の社史の年表は、昭和42年（1967年）10月1日に、大崎駅の近くに2階建ての立体式の電車区を新しく設け、品川電車区が移って使い始めたとする。区史のいう昭和43年は、完成して全面的に使い始めた年。",
            "ref": "shibusawa-shashi",
            "locator": "『日本国有鉄道百年史 年表』の昭和42年10月1日の項"
          }
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「新「品川電車区」の誕生」977頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1954-tetsudo-tairitsu-kosa",
        "name": "鉄道の高架・立体交差の工事が相次ぎ、踏切が除かれる",
        "summary": "昭和29〜32年に中延駅付近(第二京浜国道)で立体交差工事が行われ、昭和38〜39年には旗の台駅付近が高架になった。昭和40〜43年には長原駅付近で環七通りとの立体交差のため線路が半地下になり、昭和47〜48年には京浜急行の立会川〜大森町間が高架化されて踏切8か所が除かれた。",
        "description": "区史によれば、昭和30年代に入ると自動車の増加と列車の増発で踏切が交通渋滞の大きな原因になり、鉄道と道路の立体交差工事が急がれた。昭和49年2月の時点では、京浜急行の北品川〜青物横丁間の高架工事も進行中で、線路すれすれに人家が密集し約100メートルごとに踏切のある危険な区間が解消されることになっていた。",
        "year": 1954,
        "yearEnd": 1973,
        "yearText": "昭和29年（1954年）〜昭和48年（1973年）",
        "era": "showa-post",
        "areas": [
          "ebara",
          "oi",
          "shinagawa"
        ],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "京浜急行電鉄の年代記は、鈴ヶ森〜平和島間の高架化を昭和45年（1970年）とし、上り線は1月20日、上下線は12月1日に開通したとする。区史の「昭和47〜48年、立会川〜大森町間」とは、年も区間の示し方も合わない。",
            "ref": "keikyu-rekishikan",
            "locator": "年代記「発展期」1970年の項"
          }
        ],
        "relatedEvents": [
          "ev-1963-hatanodai-koka",
          "ev-1970-keikyu-suzugamori-koka",
          "ev-1976-shinbamba-eki",
          "ev-2006-meguro-sen-rittai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「進展する鉄道の高架工事」977〜978頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1962-gyogyo-hosho-kyotei",
        "name": "品川の漁業者が補償額330億円で協定に調印する",
        "summary": "昭和37年12月3日、都議会議長のあっせんで、都と内湾の漁協が補償額330億円で漁業補償協定を結んだ。都は同年3月に270億円を提示し、漁業者側は1,290億円から790億円、360億円へと要求を下げて交渉した。品川浦漁協の組合員は138人、品川東部漁協は42人だった。",
        "description": "区史によれば、昭和34年10月に東京都内湾漁業対策審議会が設置され、36年9月に補償交渉の機関が設けられた。昭和36年6月17日には、品川浦漁協などの中部七か浦組合が、大井埠頭の埋立てに関する補償を受けて都有地の譲渡を受ける契約を結んでいた。品川浦漁協の海苔の生産は、昭和30年度の約9,500万枚が昭和33年度には約620万枚に急減していた。当時の新聞は「消えゆくノリ舟」と報じた。",
        "year": 1962,
        "yearText": "昭和37年（1962年）12月3日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1962-gyogyoken-hoki",
          "ev-1883-nori-ishoku"
        ],
        "relatedPeople": ["pe-takaishi-hideyuki"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「漁業権の全面的放棄」987〜990頁、「埠頭の建設」985〜987頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1964-shinagawa-futo-kansei",
        "name": "品川埠頭が完成し、帰属は港区と品川区で半分ずつに決まる",
        "summary": "昭和26年3月に用地の造成が始まった品川埠頭は、約40億円をかけて昭和39年に完成した(78万平方メートル)。外貿・内貿・コンテナ埠頭からなり、昭和42年に帰属は港区と品川区でほぼ半分ずつと決まった。",
        "description": "区史によれば、品川区はこの埠頭は品川浦が発展したものだとして品川区への所属を主張してきた。昭和33年には一部の埋立権が東京電力に移され、昭和36年12月に同社の火力発電所が完成した。",
        "year": 1964,
        "yearText": "昭和39年（1964年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1962-gyogyo-hosho-kyotei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「埠頭の建設」985〜987頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1968-suzugamori-chu-bonon",
        "name": "鈴ケ森中学に二重窓の防音校舎「品川方式」が完成する",
        "summary": "昭和43年、鈴ケ森中学校の騒音と悪臭を防ぐため、鉄筋コンクリート4階建ての校舎を二重窓で密閉し、換気と冷暖房の装置を備えた防音校舎が完成した。「品川方式」と呼ばれた。",
        "description": "区史によれば、昭和39年に着任した校長は、100ホンを超える騒音の校舎で耳鳴りが治らなかった。昭和46年4月には、羽田空港を離着陸する飛行機が指定のコースをはずれて陸寄りを飛んでいることが都公害研究所の調べで明らかになり、昭和45年12月には環境庁が深夜の離着陸規制を勧告した。",
        "year": 1968,
        "yearText": "昭和43年（1968年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「交通騒音」1014〜1018頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1970-photochemical-smog",
        "name": "光化学スモッグや高濃度の亜硫酸ガスが区内にも及び、大気汚染の測定が始まる",
        "summary": "昭和45年7月、都内の空が光化学スモッグと亜硫酸ガスで二重に汚染されたと報じられた。品川区は昭和45年10月に区庁舎へ大気汚染自動測定記録装置を設け、同年以降昭和47年6月までに区内の光化学スモッグ被害の届出は330人だった。",
        "description": "区史によれば、夏には川崎の重化学工業地帯から高濃度の亜硫酸ガスが大田区を経て品川区へ流れてくる。昭和44年8月の区公害課の調査では、清水台小学校の亜硫酸ガスの最高着地濃度が国の環境基準の8倍以上だった。昭和47年11月30日現在の公害病の認定患者は、乳幼児22人・小学生20人・中学生2人の計44人だった。",
        "year": 1970,
        "yearText": "昭和45年（1970年）7月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "life",
          "nature"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1970-soon-higaisha-no-kai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「大気汚染」1021〜1026頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1973-oi-auto-race-haishi",
        "name": "大井オートレースが廃止される",
        "summary": "美濃部都知事就任以来の懸案だった都営ギャンブルの全廃が昭和45年3月15日の都議会で決まり、大井オートレースは昭和48年3月22日のレースを最後に完全に廃止された。昭和47年3月5日にはオートレース場で300人が投石・放火する、開設(昭和29年11月)以来最大の事件が起きていた。",
        "description": "区史によれば、昭和41年夏には区議会公害特別調査委員会が競馬開催日の不法駐車を調査し、区は昭和43年の補正予算から競馬場周辺環境整備費を計上した。区史は、ギャンブル場の周辺住民が受けた騒音や迷惑を「公害」として取り上げている。",
        "year": 1973,
        "yearText": "昭和48年（1973年）3月22日",
        "era": "showa-post",
        "areas": [
          "oi"
        ],
        "categories": [
          "lost",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1954-oi-auto-race",
          "ev-1950-oi-keibajo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「ギャンブル公害」1027〜1030頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1971-togoshi-koen-mansion-hantai",
        "name": "戸越公園一帯のマンション計画に、住民が3,000人の署名で用地の買い上げを請願する",
        "summary": "昭和46年秋、ある商社が豊町1丁目の戸越公園一帯の屋敷跡約1,400平方メートルに7階建て(一部9階)のマンションを計画した。11月、町ぐるみの応援で集めた3,000人の署名で、住民は区に用地を買い上げて福祉施設をつくるよう請願した。",
        "description": "区史によれば、同じころ区立荏原文化会館(中延1丁目、昭和45年秋完成)は日照を求める住民の反対で設計変更をし、旗の台5丁目の児童福祉・社会教育施設の計画も住民の反対を受けた。区史は、住民の姿勢が昭和46年にはいっそう強くなったと記している。",
        "year": 1971,
        "yearText": "昭和46年（1971年）11月",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "life",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-togoshi-koen-kifu",
          "ev-1968-minamishinagawa-mansion"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「住民の反対」1030〜1034頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1969-shinkakusen-mondai",
        "name": "品鶴線への客車乗り入れをめぐり、区議会が対策特別委員会を設ける",
        "summary": "昭和44年5月16日、国鉄が区に品鶴線への横須賀線の客車乗り入れを説明した。区議会は踏切の立体交差や区内に駅を一つ置くことなどを求め、昭和46年9月28日の本会議で品鶴線対策特別委員会の設置を全員一致で決めた。",
        "description": "区史によれば、区は昭和23年3月31日にすでに品鶴線の旅客電車の運転を請願しており、昭和35〜36年には品川・大田・横浜・川崎の二区二市が協議体をつくって促進を図っていた。乗り入れが具体化すると、騒音・振動・電波障害の緩和が求められた。昭和45年12月には区が国鉄に、区内5か所の踏切の立体交差、品川区南部への駅舎の設置、振動と騒音の緩和などを打ち合わせた。",
        "year": 1969,
        "yearEnd": 1971,
        "yearText": "昭和44年（1969年）5月16日〜昭和46年（1971年）9月28日",
        "era": "showa-post",
        "areas": [
          "ebara",
          "oi"
        ],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「品鶴線問題」1034〜1039頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1972-kucho-junkosen-jorei",
        "name": "区議会が「区長準公選条例」を可決し、区民投票が行われる",
        "summary": "住民の直接請求による「品川区長候補者決定に関する条例」(区長準公選条例)を、品川区議会は昭和47年7月31日に全会一致で修正可決した。区民投票は11月12日に行われた。",
        "description": "区史によれば、区長公選は昭和27年の地方自治法の改正で廃止され、区長は区議会が都知事の同意を得て選ぶようになっていた。区側は条例を違法として再議に付し、都知事に審査を申し立てたが、都知事は8月9日にこれを棄却し、区民が区長を自分の手で選べなかった20年間を挙げて準公選を当然の要求と評価した。品川区では昭和42年12月25日から翌年7月25日まで区長が空席だった時期がある。準公選運動は昭和42年に練馬区の住民が始め、23区のうち17区に広がった。",
        "year": 1972,
        "yearText": "昭和47年（1972年）7月31日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1947-ward-togo-process"],
        "relatedPeople": ["pe-taga-eitaro"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「「区長準公選条例」の制定」1039〜1045頁、「区民投票」1045〜1050頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1966-shinagawa-saikaihatsu-kenkyukai",
        "name": "民間の「品川再開発研究会」が発足する",
        "summary": "昭和41年10月6日、さびれつつあった品川宿の市街地の再開発を考える民間の研究会が発足した。研究会は北品川1丁目の商店主らと話し合いを重ね、成果は昭和45年9月号の雑誌で特集された。",
        "description": "区史によれば、品川地区が停滞の時期を経て再生の手掛かりをつかみ、周辺に変化を及ぼし始めるのは1975年以後とされ、区史はこの研究会を、昭和40年代の初めに区内の再開発問題に先鞭をつけたものと評価している。",
        "year": 1966,
        "yearText": "昭和41年（1966年）10月6日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「品川再開発研究会」1055〜1059頁、「再開発の設計プラン」1059〜1063頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1972-chouki-kihon-kosou",
        "name": "品川区長期計画審議会が昭和60年を目途にした基本構想を答申する",
        "summary": "区は昭和46年8月に品川区長期計画審議会を発足させて昭和60年を目途とする長期計画を諮問し、昭和47年9月に基本構想の答申を受けた。広報『しながわ』は昭和48年3月20日号を特集号にして区民の意見を求めた。",
        "description": "区史は、再開発や住宅・公害の問題を抱えた区が、区民の意見を取り入れて構想を立てようとした動きとして記している。",
        "year": 1972,
        "yearText": "昭和47年（1972年）9月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「「長期基本構想」」1066〜1070頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1924-osaki-gesuido-kairyo",
        "name": "大崎町が下水道の改良工事に着手する",
        "summary": "大崎町は大正9年に町長のもとで下水道改良の調査を始め、東京府の技師の設計で大正10年8月に町会に付議した。関東大震災などで遅れ、内務省の許可を得て工事に着手したのは大正13年4月だった。",
        "description": "区史によれば、品川区域では大正15年になって、道路幅を有効に使うため、従来の土留めの溝から鉄筋コンクリート管を埋める方式に改める方針が立てられた。大井町会は昭和7年2月に下水道の調査費の年期と支出方法を決め、昭和8年5月には品川区会が下水道事業の促進を求める意見書を市に出した。",
        "year": 1924,
        "yearText": "大正13年（1924年）4月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-tateishi-tomomitsu"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「（ハ） 下水道」605〜607頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1924-osaki-jinkai-shokyakujo",
        "name": "大崎町が目黒川沿いに町営の塵芥焼却場をつくる",
        "summary": "大崎町は大正13年に目黒川沿岸に町営の塵芥焼却場を建設し、昭和元年から町全体のごみを焼却処理する作業を始めた。区域のなかで早い取り組みだった。",
        "description": "区史によれば、昭和5年に汚物掃除法が改正され、ごみは原則として焼却処分とすることが義務づけられた。大井町は大正14年に大井の坂下にあった塵芥焼却場を買って町営にし、大正15年には焼却処理を目的に三陽株式会社が設立され、昭和7年8月に町が起債してこの会社を買収し、町の直営にした。",
        "year": 1924,
        "yearEnd": 1926,
        "yearText": "大正13年（1924年）〜昭和元年（1926年）",
        "era": "taisho",
        "areas": [
          "osaki",
          "oi"
        ],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1924-osaki-gesuido-kairyo",
          "ev-1973-oi-seiso-kojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「（ニ） 糞尿・塵芥処理」607〜609頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1870-shinagawa-todai",
        "name": "品川沖のお台場に「仮燈明台」の品川燈台が点火される",
        "summary": "明治3年3月5日(西暦1870年4月5日)、東京湾に入る船のために、二番台場(第四砲台)に煉瓦造りの円筒形の燈台が完成し、点火された。石油を燃やして不動の赤い光を放ち、約9里先まで届いたという。",
        "description": "区史によれば、横浜・築地間の海上交通が盛んになったため、品川県と神奈川県が明治2年12月に交渉して設置が決まった。計画・設計・施工はすべてお雇い外国人が行い、横須賀製鉄所の技師らが職人を連れて来て、工事のあいだは品川宿の旅館に泊まった。燈台は「東京開化名所」に必ず入る名所になり、区史は、明治の文明開化の恩恵はまず品川燈台から始まったと記している。明治7年4月には品川・鳥羽間の航路も開かれた。",
        "year": 1870,
        "yearText": "明治3年（1870年）3月5日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1869-shinagawa-ken-setchi", "ev-1957-shinagawa-todai-shoto"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 7 文明開化と生活風俗の変化「品川燈台」124〜125頁、「港湾としての品川沖」123頁"
          },
          {
            "ref": "tokokai-shinagawa-todai",
            "locator": "1頁「灯台の大きさ等」の設置年月（明治3年3月5日）"
          }
        ],
        "variants": [
          {
            "claim": "日本水産の社史の年表3点（『日本水産百年史』『日本水産の70年』『日本水産50年史』）は、品川灯台の点灯を明治3年3月1日とする。区史は3月5日に完成して点火されたとし、燈光会の資料も設置年月を3月5日とする。",
            "ref": "shibusawa-shashi",
            "locator": "『日本水産百年史』『日本水産の70年』『日本水産50年史』の年表 明治3年3月1日の項"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1869-shakura-fucho",
        "name": "品川県が管下の村々に備荒貯蓄の社倉をつくるよう布達する",
        "summary": "明治2年11月、品川県は凶荒に備えるため、管下の村々に石高に応じて米を出させる社倉の設置を布達した。県庁がまとめて管理する方式で、大凶作の年だったため、農民には税の上の税と受けとられた。",
        "description": "区史によれば、石高5石以上の農民は1石につき米2升、5石以下は暮らし向きで上・中・下に分け、1軒につき4升・3升・1升5合を出す割合だった。県庁は独断で米穀の売買を民間人に委託し、一部は有力者に貸し付けていた。明治4年7月に品川県が廃止されたあと、残った貯穀は明治8年以降、各村の学校設立の資金に回された。",
        "year": 1869,
        "yearText": "明治2年（1869年）11月",
        "era": "meiji",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1869-shinagawa-ken-setchi",
          "ev-1871-shinagawa-ken-kaisho"
        ],
        "relatedPeople": ["pe-koga-ippei"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 4 明治前期の農業「品川県の社倉問題」70〜73頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1871-shinagawa-yubin",
        "name": "南品川宿に品川郵便取扱所が置かれ、翌年品川郵便局になる",
        "summary": "区域の郵便の始まりとして、明治4年に問屋場や貫目改所のあった南品川宿3丁目に品川郵便取扱所が設置された。翌明治5年から品川郵便局と改称された。",
        "description": "区史によれば、維新後も当初は在来の飛脚制度のままで、明治6年7月には公用状の無賃の逓送が禁じられ、各地の飛脚賃銭が定められた。東京・京都間の官庁文書の飛脚便の運送賃が月に1,500両もかかったといわれ、これが郵便制度の導入につながった。",
        "year": 1871,
        "yearText": "明治4年（1871年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1872-shukueki-abolished"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 6 交通・通信制度の発達と宿場「郵便制度の導入」100〜101頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1870-tetsudo-tsutsumi-kirotori",
        "name": "鉄道の築堤のため、八ッ山と御殿山が切り崩される",
        "summary": "東京・横浜間の鉄道は、築堤に使う土砂を八ッ山と御殿山の切り取り場所から馬車で運んで、明治5年5月4日に築堤が完成した。明治3年から地元では、漁民の補償や川幅の拡張などの要求も出た。",
        "description": "区史によれば、橋梁工事は明治3年6月に始まり、六郷川橋梁は明治4年10月15日に完成した。明治4年8月には試運転が始まり、明治5年1月20日に品川停車場の本屋(現在より南寄りの芝高輪南町)が落成した。明治5年5月7日、鉄道が横浜まで初めて開通した日を、区史は品川にとって忘れてはならない日と記している。",
        "year": 1870,
        "yearEnd": 1872,
        "yearText": "明治3年（1870年）〜明治5年（1872年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1872-shinagawa-yokohama-rail",
          "ev-1872-station-to-takanawa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 6 交通・通信制度の発達と宿場「東京・横浜間の鉄道敷設」101〜103頁、「鉄道開通と品川宿の変化」110〜111頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1876-shinbashi-shinagawa-fukusen",
        "name": "新橋・品川間の複線化が完成する",
        "summary": "明治9年12月1日に新橋・品川間の複線化が完成し、中間に田町仮駅ができた。新橋・横浜間の列車の合間に、新橋と品川を結ぶ運転が1日10往復で始まった。品川・大森間の複線化は明治13年11月14日に完成した。",
        "description": "区史によれば、翌明治14年10月に池上本門寺で日蓮上人の六百年忌が行われた際には、新橋・大森間に1日11往復の臨時列車が走り、下等旅客には割引があった。",
        "year": 1876,
        "yearText": "明治9年（1876年）12月1日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1872-shinagawa-yokohama-rail",
          "ev-1884-shinagawa-sen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 6 交通・通信制度の発達と宿場「日本鉄道会社と品川線の建設」103〜107頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1873-kashizashiki-kisoku",
        "name": "貸座敷渡世規則と娼芸妓規則が制定され、品川宿の遊廓が貸座敷として続く",
        "summary": "明治5年の娼妓解放令のあと、東京府は明治6年12月10日に貸座敷渡世規則と娼芸妓規則を新たに制定し、娼妓が自分の希望で渡世したい場合は鑑札を受けて営業できることにした。品川宿の一時的な衰退や悲観論も、これで解消に向かった。",
        "description": "区史によれば、解放令は突然だったため、解放された女性たちの生活のあてがなく、私娼や密売が横行して府は対策を迫られた。表向きの解放令は、実際には旧に変わらない姿になったと区史は述べている。",
        "year": 1873,
        "yearText": "明治6年（1873年）12月10日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1872-shukueki-abolished",
          "ev-1865-maruya-hakimono"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 7 文明開化と生活風俗の変化「貸座敷制度」114〜117頁、「娼妓解放令」112〜113頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1873-kirishitan-kosatsu-tekkyo",
        "name": "品川橋のたもとの高札場から、キリスト教禁制の高札が撤去される",
        "summary": "明治6年2月の末、品川橋の北西のたもとにあった品川宿の高札場から、キリスト教を禁じる高札が取り除かれた。区域でのキリスト教の布教は、この後に始まる。",
        "description": "区史によれば、日本最初のプロテスタント教会として明治5年3月に横浜に日本基督公会ができ、明治6年9月20日には東京で最初のプロテスタント教会である東京基督公会が設立された。",
        "year": 1873,
        "yearText": "明治6年（1873年）2月末",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「教会形成への胎動」144〜145頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1877-shinagawa-kyokai",
        "name": "品川教会が創設される",
        "summary": "明治10年4月11日、信徒の家で品川教会が創設された。アメリカ長老派の宣教師が仮牧師を務め、明治11年6月に牧師が就任した。教会員は明治18年の60人から減り続け、明治21年には26人になった。",
        "description": "区史によれば、創立から1年足らずで礼拝の出席者が増え、六畳ほどの一室では手狭になって教会堂の建設が課題になった。この建物は明治20年以降は「武蔵屋」という旅館になり、第二次大戦末期まで残った。初代長老には南品川宿生まれの薪炭・油類の商人もいた。",
        "year": 1877,
        "yearText": "明治10年（1877年）4月11日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1873-kirishitan-kosatsu-tekkyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「品川教会の設立」146〜147頁、「創立当初の教会の人びと」147〜151頁、「品川教会の移転」151〜152頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1908-tenrikyo-tonan",
        "name": "区内最古の天理教会となる都南布教所が南品川に設けられる",
        "summary": "明治41年、南品川6丁目に都南布教所が設立された。品川区内で最も古い天理教会で、現在の都南分教会にあたる。",
        "description": "区史によれば、この布教所は、明治39年10月に京橋区木挽町から品川町二日五日市(現在の南品川6丁目)に移り住んだ信者が、近くの薬店の経営者の入信を得て始めたものだった。天理教が東京に伝わったのは明治12年ごろとされ、史料で確かめられる最初は明治18年の布教だった。",
        "year": 1908,
        "yearText": "明治41年（1908年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「教派神道の成立とその発展」136〜142頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1868-shinagawa-jinja-shinbutsu-bunri",
        "name": "品川神社の神主が神仏分離をめぐって新政府に働きかける",
        "summary": "慶応4年4月、品川神社の神主は、荏原郡の鎮守の別当や社僧の扱いについて新政府に願書を出した。明治元年11月7日には東京府社寺局から神祇官への出頭を通達され、翌明治2年には神祇官が市中の神社の神仏分離の実情調査を10人の神主に命じた。",
        "description": "区史によれば、品川神社の神主は、東京でも神職が新政府に働きかけるなかでその推進役の一人だったようで、願書は、別当や社僧が復飾を命じられたことを受けて、荏原郡中の村々の鎮守の扱いについて述べたものだった。神仏分離は、品川の寺社の関係にも大きな影響を及ぼした。",
        "year": 1868,
        "yearText": "慶応4年（1868年）4月〜明治2年（1869年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-548dab732d"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「神仏分離の実施」127〜135頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1881-ebara-gun-nodankai",
        "name": "荏原郡農談会が北品川宿の玄性院で開かれ始める",
        "summary": "荏原郡の農談会は、明治14年ごろに第1回が開かれ、以後、毎年2回ほど老農が集まって農業技術や経営について意見を交わした。会場はいずれも北品川宿の玄性院だった。",
        "description": "区史によれば、品川区域からの出席者は、第4回(明治16年5月)・第5回(同年11月)・第6回(明治17年4月)のいずれも、北品川宿・南品川宿・桐ケ谷・戸越・小山・大井などの老農で、合計21人・19人・23人だった。稲作の虫害の予防、特産物の実況、作物と農具の改良などが報告された。",
        "year": 1881,
        "yearText": "明治14年（1881年）ごろ",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "estimate",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 4 明治前期の農業「荏原郡農談会」83〜87頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1880-yosui-kumiai-rengo",
        "name": "品川養水組合町村聯合会議が開かれ、用水の費用と管理の規約が定まる",
        "summary": "明治13年2月6日、品川小学校で「品川養(用)水組合町村聯合会議」が開かれ、毎年の費用の分担や、各村に養水担当掛を1人ずつ置くことが決められた。規約は明治14年3月23日に東京府知事に裁定され、明治19年4月の聯合会では用水の管理人を郡長にした。",
        "description": "区史によれば、明治10年11月の協議会では、養水受持人の給料や修繕費などを組合の灌漑水田の反別に応じて賦課することを定めていた。明治18年12月14日の会議では、用水担当人を2人とし、聯合町村会議員で選ぶことになった。",
        "year": 1880,
        "yearEnd": 1886,
        "yearText": "明治13年（1880年）2月6日〜明治19年（1886年）4月",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "ebara"
        ],
        "categories": [
          "water",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1667-shinagawa-yosui-kaisetsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 4 明治前期の農業「品川用水」88〜89頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1883-ogaki-zosensho",
        "name": "緒明造船所が品川沖の第四砲台跡に造船工場を設ける",
        "summary": "明治16年、京橋で洋式造船所を営んでいた緒明造船所が、火災のあと、陸軍省の所管だった品川沖第四砲台の跡を利用して造船工場を設けた。明治20年代はじめから日本の造船業が急速に展開した時期にあたる。",
        "description": "区史によれば、造船所は明治12年に京橋区湊町に洋式の造船所として創設され、副業として隅田川で小蒸気船を運航し、のちの「一銭蒸汽」の端緒にもなったという。品川の工場の職工数は明治17年に43人、売り上げは7万7,685円だった。",
        "year": 1883,
        "yearText": "明治16年（1883年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": ["pe-ogaki-kikusaburo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 5 近代工業の形成「緒明造船所の創始」244〜245頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1892-goto-keori-oimura",
        "name": "後藤毛織製造所が大井村に工場を移す",
        "summary": "民間の毛織物工業を創始し、大井町の開発者ともいわれる後藤恕作の工場が、明治25年夏、当時の大井村580番地に移転した。以後、工場の棟数と職工数は年々増えた。",
        "description": "区史によれば、後藤は明治初年に外国商館に勤め、のち中国に留学して毛織物業を視察し、明治11年に帰国して官営千住製絨所を視察した。駒込に事業を起こしたが続かず、明治14年に後藤毛織製造所を起こした。日清戦争が起こると、東京毛布の軍需との結びつきで事業が伸びた。",
        "year": 1892,
        "yearText": "明治25年（1892年）夏",
        "era": "meiji",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1929-goto-keori-hatan"],
        "relatedPeople": ["pe-goto-joasaku"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 5 近代工業の形成「後藤毛織の創始」238〜241頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1896-komeisha-minamishinagawa",
        "name": "光明社が南品川に工場を移し、日本ペイントの前身がそろう",
        "summary": "芝区の光明社は、明治28年10月に資本金6万円の光明合資会社に改組し、翌29年3月、10万円への増資を機に荏原郡品川町の大字南品川に工場を移して新設した。日本ペイントの前身にあたる。",
        "description": "区史によれば、光明社は、明治14年の第2回内国勧業博覧会で油性塗料(調合ペイント)を出品して入賞した製造者の事業で、明治17年には売上金が2万円にのぼった。翌18年の工場焼失にもめげず、明治19年には皇居の造営に白ペイントを献上した。",
        "year": 1896,
        "yearText": "明治29年（1896年）3月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 5 近代工業の形成「日本ペイントの展開」259〜262頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1896-shinagawa-ginko",
        "name": "品川銀行が設立され、北品川宿に本店を置く",
        "summary": "日清戦争後の明治29年4月に「品川銀行設立趣意副申書」が東京府知事に出された。資本金1万円で、品川馬車の専務取締役らが発起人に名を連ね、本店は北品川宿本宿60番地に置かれた。",
        "description": "区史によれば、申請書は、水陸の便がよく工場が増えているのに、金融の便を欠いていると述べている。品川銀行は関東大震災後の大正14年6月に森村銀行に合併され、昭和4年5月に森村銀行が三菱銀行に買収されて、同行の品川支店になった。",
        "year": 1896,
        "yearText": "明治29年（1896年）4月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-urushi-shogan"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 5 近代工業の形成「品川銀行・大井銀行の創設」266〜267頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1900-oi-ginko",
        "name": "大井銀行が大井町に創立される",
        "summary": "明治33年8月10日、大井銀行が大井町473番地に本店を創立した。明治41年5月には取り付け騒ぎがあり、関東大震災後の大正13年12月15日に麹町銀行に合併され、のち三菱銀行大井支店になった。",
        "description": "区史によれば、発起人も資本金も分かっていない。麹町銀行は昭和2年12月、金融恐慌の直後に川崎第百銀行に吸収され、三菱銀行大井支店として続いた。",
        "year": 1900,
        "yearText": "明治33年（1900年）8月10日",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1896-shinagawa-ginko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 5 近代工業の形成「品川銀行・大井銀行の創設」266〜267頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1904-nippon-taiso-gakko-oi",
        "name": "日本体操学校が大井の北浜川の海岸に移ってくる",
        "summary": "明治37年9月、日本体育会と体操学校が麹町区の飯田町から当時の大井村北浜川の海岸沿いに移転した。翌38年4月には付属の荏原中学校が設立され、学校前の海岸に水泳場も開かれた。",
        "description": "区史によれば、水泳場はそれまで隅田川に設けられていたもので、明治38年から大正3年まで毎夏開設され、市内や周辺の小中学生が多く集まった。明治・大正期には体操学校にふさわしい環境だった大井も、のちの都市化や道路拡張で昭和期には手狭になった。",
        "year": 1904,
        "yearText": "明治37年（1904年）9月",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 7 明治後期の教育「日本体操学校」284〜285頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1898-ebara-gun-nokai",
        "name": "荏原郡農会が設立され、品川大崎連合農会がその前にできる",
        "summary": "明治31年2月に品川大崎連合農会が設立され、同年10月には荏原郡農会が成立した。明治19年に農業会に組織を変えた郡の農談会が、品評会との統合を経て系統化したものと考えられる。",
        "description": "区史によれば、荏原郡農談会は明治18年5月までに5回の会を開き、明治19年3月12日に農業会に組織変更した。明治23年には私立農談会となって郡内で120人ほどの会員を集めたという。法制度の裏付けは明治32年に公布された農会法で、会員資格は地租2円以上を納めるか田畑4反歩以上を持つ者とされた。",
        "year": 1898,
        "yearText": "明治31年（1898年）10月",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1881-ebara-gun-nodankai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 3 農漁業生産の変貌「農会と用水問題」207〜209頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1881-susaki-shogakko-gakkoba",
        "name": "洲崎小学校が海苔の柵場「学校場」で運営費をまかなう",
        "summary": "明治14年に開校した品川の洲崎小学校は、共同で新しいひび柵場を開いて小作に出し、その小作料を学校の費用にあてた。このような柵場を「学校場」といい、年間予算183円余りのほとんどが学校場からの収入だったという。",
        "description": "区史によれば、明治20年以前の品川では、海苔養殖が経済のなかで占める比重は小さくなく、小学校その他の費用の資金繰りのために、共同で新しいひび柵場を開くことが行われた。",
        "year": 1881,
        "yearText": "明治14年（1881年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1883-nori-ishoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 3 農漁業生産の変貌「明治後期の発展とその後の動向」222〜225頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1910-nippon-sanso-osaki",
        "name": "日本酸素が桐ケ谷に工場を設け、日本で最初の酸素の工業化に成功する",
        "summary": "日本酸素合資会社は明治43年10月10日に資本金5万円で創立され、大崎町桐ケ谷の谷戸窪に358坪の敷地を買って工場を建てた。明治44年5月3日の総合運転で、日本で最初の酸素の工業化に成功した。",
        "description": "区史によれば、工場の敷地は現在の西五反田5丁目にあたり、はじめは「合資会社日本酸素工場」、大正2年9月に広島の工場ができると「東京工場」、大正5年からは「大崎工場」と改称された。酸素の製造部と溶接・切断の工業部があったが、工業部は大正5年以降、本所押上の専門工場に移った。",
        "year": 1910,
        "yearEnd": 1911,
        "yearText": "明治43年（1910年）10月10日〜明治44年（1911年）5月3日",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1934-nippon-sanso-closed"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-2893d3ed1c"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「日本酸素と東洋酸素」307〜312頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1915-keihin-line-densha-saikai",
        "name": "京浜線の省線電車の運転が再開され、品川・大崎間に電車専用線ができる",
        "summary": "電化された京浜線の電車は、故障が続いて運転が止まり、大正4年5月10日に再開された。同年2月には品川・大崎間に電車専用線ができ、大正7年12月20日には大崎・恵比寿間にも専用線が通った。",
        "description": "区史によれば、大正3年12月に東京駅が新築落成して東京駅の開業に伴い新橋は汐留と改称され、山手線は同月27日に旅客列車を廃止して電車と貨物列車専用になった。大正8年1月からは中央線・山手線の直通で「の」の字型の運転が行われ、大正14年11月1日に山手線の循環運転が実現して廃止された。省線電車の再開は、私鉄の京浜電鉄に打撃を与えた。",
        "year": 1915,
        "yearText": "大正4年（1915年）5月10日",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1909-yamanote-denka",
          "ev-1925-keihin-takanawa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 3 鉄道の発展と陸上輸送の変化「東京周辺における院線電車の運転」347〜349頁、「「の」の字型運転の廃止」349〜353頁、「京浜電気鉄道の展開」356〜358頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1918-denen-toshi-kaisha",
        "name": "田園都市株式会社が設立され、荏原・大岡山一帯の住宅開発が動き出す",
        "summary": "のちの東急の生みの親にあたる田園都市株式会社は、米騒動が収まった大正7年9月2日に設立された。大正12年に田園調布の整地工事に着手し、大正13年には大岡山への東京高等工業学校の移転などが進んだ。",
        "description": "区史によれば、関東大震災のとき、都心の大火災はかえって郊外が安住の地であることを証明した。目黒蒲田電鉄は大正11年9月2日に創立され、荏原電気鉄道の敷設権は、大正11年9月2日の目蒲電鉄の創立と同時に同社へ譲渡された。昭和2年10月3日、田園都市株式会社は目黒蒲田電鉄に合併された。",
        "year": 1918,
        "yearText": "大正7年（1918年）9月2日",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1923-meguro-kamata-line",
          "ev-1918-ebara-denki-tetsudo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 3 鉄道の発展と陸上輸送の変化「田園都市株式会社の設立」358〜359頁、「目蒲電鉄の創立と荏原電鉄の経営譲渡」359頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1920-norriai-jidosha",
        "name": "区域に関係する乗合自動車の営業が始まる",
        "summary": "区域に関係する乗合自動車業は大正9年に始まった。区史が引く調査では、大正8年に東京乗合自動車が開通し、翌9年に八ツ山から六郷町に至る京浜乗合自動車が走った。昭和4年からは京浜電鉄・目蒲電鉄も乗合自動車業を始めた。",
        "description": "区史によれば、大正9年1月1日に都市計画法が六大都市に適用され、東京市と近郊町村を結ぶ道路網の整備が始まった時期にあたる。電鉄会社にとっては、自動車の研究が必要になった。",
        "year": 1920,
        "yearText": "大正9年（1920年）",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1919-bus-first-route",
          "ev-1929-megama-ikegami-bus"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 3 鉄道の発展と陸上輸送の変化「乗合自動車の創始」363〜367頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1917-shigaichi-shinyo-kumiai",
        "name": "市街地信用組合の制度が創設され、品川に産業組合中央会の荏原郡部会ができる",
        "summary": "大正6年7月21日に市街地信用組合制度が創設され、大正7年12月には品川町に産業組合中央会東京支会荏原郡部会が創立された。区域では、のちに品川・大井・大崎・荏原の各信用組合がつくられた。",
        "description": "区史によれば、信用組合は明治33年3月7日公布の産業組合法で発達した。大崎信用組合は大正11年夏に独自の事務所を持ったが、当時の五反田付近には広部銀行しかなく、貯金の勧誘も「お賽銭みたいに軒並み10銭」だったという。最も遅い大井信用組合は大正14年6月に設立された。",
        "year": 1917,
        "yearEnd": 1918,
        "yearText": "大正6年（1917年）7月〜大正7年（1918年）12月",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1896-shinagawa-ginko",
          "ev-1919-shinyo-kumiai-yon",
          "ev-1945-jonan-shinyo-kumiai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 4 商業金融機関の展開「市街地信用組合の生成と発展」369〜371頁、「大正期における大崎信用組合」373〜375頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1900-toyo-seika-shinagawa",
        "name": "品川町に本店を置く東洋製菓株式会社が創立される",
        "summary": "明治33年6月、品川町に本店をおき、ビスケットやドロップスなどの菓子製造にのり出す東洋製菓株式会社が、「喜楽煎餅」の店主を中心に創立された。大正14年には東洋製菓の従業員が南部合同労働組合の品川製菓工支部を結成した。",
        "description": "区史によれば、同じころ森永太一郎が明治32年に赤坂の溜池で西洋菓子の製造所を始めており、品川の製菓業は、のち森永の大崎工場(大正4年)などの進出につながる。",
        "year": 1900,
        "yearText": "明治33年（1900年）6月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1915-morinaga-osaki",
          "ev-1924-nanbu-godo-rodo-kumiai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「森永工場の進出」341〜344頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1881-naiwan-kumiai-keiyaku",
        "name": "内湾の漁村が「内湾組合漁業契約証」で84浦の組合になる",
        "summary": "明治8年に政府が海面の官有を宣言して海面借区制を定めたのを受け、漁村の間で文化13年の協定を再確認する動きが始まった。明治14年6月9日に「内湾組合漁業契約証」がまとまり、44浦に新たに40浦が加わって84浦の組合になった。",
        "description": "区史によれば、文化13年6月の協定は内湾の入会漁業の共同規制とされてきたが、その後自然消滅の形になっていた。明治17年11月の同業組合準則で東京湾漁業組合が組織され、南品川猟師町と大井村も加わり、明治21年11月22日には他の組合と組合連合会を結成した。元治から慶応にかけて品川浦と大井御林浦の間で起きた紛争は、明治元年7月の海軍総督の諭告で和解していた。",
        "year": 1881,
        "yearText": "明治14年（1881年）6月9日",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1884-naiwan-gyogyo-kumiai",
          "ev-1816-uchiwan-44ura-gitei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 3 農漁業生産の変貌「内湾漁業制度の変遷」211〜214頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1916-shogi-harimise-haishi",
        "name": "品川遊廓で娼妓の張見世が廃止される",
        "summary": "大正5年、品川の遊廓で娼妓が店先に並ぶ張見世が廃止された。関東大震災の翌年の大正13年には客数が前年の約1.6倍の52万7000人にふえたが、遊客一人あたりの消費額は下がった。",
        "description": "区史によれば、震災前の大正10年に貸座敷が得ていた所得は約86万円だったが、震災後の大正15年には約55万円に減り、昭和恐慌でも落ち込んだ。昭和7年の貸座敷は42軒、娼妓は407人だった。区史は、娼妓と貸座敷の間の水揚げの分配が、明治33年の47.7対52.3から昭和7年には33.1対66.9に変わったことを、取り分の悪化として記している。",
        "year": 1916,
        "yearText": "大正5年（1916年）",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1873-kashizashiki-kisoku",
          "ev-1865-maruya-hakimono"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「品川遊廓の変化」642〜648頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1918-hiratsuka-kochi-seiri",
        "name": "平塚村耕地整理組合が設立され、荏原の畑が住宅地に変わっていく",
        "summary": "平塚村で最も早い耕地整理の組合は、大正7年3月に組合員175人、高圧線予定地周辺の101町歩で設立された。工事は十数年かけて昭和6年に完了し、昭和8年に組合は解散した。蛇窪戸越組合や平塚町第二組合など、大正12〜13年に設立された組合も続いた。",
        "description": "区史によれば、整理法が施行されたあとも、有識者の間では必要が話題になりながら事業を始める決断には至らなかった。大正6年に村である出来事があり、事業が動き出した。大正12年は関東大震災の年で、この地区には急速に住宅地化のブームが起こり、人口が急増した。耕地整理の真の目的は、住宅地化だった。",
        "year": 1918,
        "yearEnd": 1933,
        "yearText": "大正7年（1918年）3月〜昭和8年（1933年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1912-kochi-seiri",
          "ev-1923-meguro-kamata-line"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「畑作地域の耕地整理と住宅地化」488〜491頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1911-hoshi-seiyaku-osaki-kojo",
        "name": "星製薬が設立され、大崎に模範工場を構える",
        "summary": "星製薬は明治44年11月に公称資本金50万円で設立され、大正3年にモルヒネの抽出に成功した。大崎工場は近代的な模範工場として知られ、大正8年ごろから工場内の空気洗滌を行い、診療所や保育園も設けたという。",
        "description": "区史によれば、資本金は大正2年に100万円、大正6年に200万円、翌7年に500万円と増えた。原料の確保のため、大正6年には南米ペルーに500町歩のコカ栽培農場を経営し、大正11年には台湾でキナの造林事業に着手した。製品はアルカロイド製剤を中心に、売薬・製剤およそ157種にのぼった。",
        "year": 1911,
        "yearText": "明治44年（1911年）11月",
        "era": "meiji",
        "areas": [
          "osaki"
        ],
        "categories": [
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1930-hoshi-seiyaku-sogi",
          "ev-1970-toc-building",
          "ev-1924-hoshi-seiyaku-reibo"
        ],
        "relatedPeople": [
          "pe-hoshi-hajime"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 5 近代工業の形成「星製薬の創業」257〜259頁、六 大正編 2 近代工業の展開「星製薬と海外進出」333〜335頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1920-tsuchiya-ko-toosen",
        "name": "漆昌巌が引退し、大崎在住の土屋興に地盤を譲る",
        "summary": "大正9年の第14回総選挙で、漆昌巌は十数年にわたる議員活動に終止符を打ち、地盤を大崎在住の土屋興に引き継いだ。土屋は昭和3年の第1回普選の前まで議員を務めたが、早く亡くなった。",
        "description": "区史によれば、漆の最後の選挙戦となった大正6年4月の第13回総選挙では、高木正年の1,222票に対し漆は1,193票で、差はわずか29票だった(大正4年の第12回では落選)。戦前の荏原郡の政界は、高木・漆の両派を軸に展開した。",
        "year": 1920,
        "yearText": "大正9年（1920年）",
        "era": "taisho",
        "areas": [
          "osaki",
          "shinagawa"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1890-first-shugiin-senkyo"],
        "relatedPeople": [
          "pe-urushi-shogan",
          "pe-takagi-masatoshi",
          "pe-tsuchiya-ko"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「荏原郡下における政党化の波」386〜389頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1934-takagi-masatoshi-death",
        "name": "高木正年が在職のまま没し、荏原区の伊藤武七郎が議席を継ぐ",
        "summary": "品川宿の出身で「唯一人の盲人代議士」といわれた高木正年は、昭和9年12月、衆議院議員の在職中に没した。あとは荏原区の伊藤武七郎が継ぎ、昭和11年の選挙で当選した。",
        "description": "区史によれば、高木は昭和9年まで衆議院選挙に出馬して当選を続けた。昭和3年の第1回普選以来、無産政党が登場して、戦前の荏原郡の政界に新たな要素が加わった。",
        "year": 1934,
        "yearText": "昭和9年（1934年）12月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1920-tsuchiya-ko-toosen"],
        "relatedPeople": [
          "pe-takagi-masatoshi",
          "pe-ito-butshichiro"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「荏原郡下における政党化の波」386〜389頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1945-korankan-shoshitsu",
        "name": "香蘭女学校が空襲で校舎を失い、再建まで間借りで授業を続ける",
        "summary": "旗の台の香蘭女学校は、戦時中は学校工場や帝都防衛司令部に使われ、昭和20年5月の空襲で全校舎が焼けた。昭和20年12月から3年間は世田谷区の九品仏浄真寺の境内を借り、昭和23年11月に校舎を再建して間借り授業を終えた。",
        "description": "区史によれば、昭和26年3月に増築して戦後初めて正規の授業ができるようになり、昭和30年代に現在の鉄筋コンクリートの校舎が建った。品川高等女学校は、学制改革で昭和22年に品川中学校、23年に品川高等学校となり、昭和4年来の高等女学校は24年で幕を閉じた。昭和21年4月には中延学園高等女学校が創立された。",
        "year": 1945,
        "yearEnd": 1948,
        "yearText": "昭和20年（1945年）5月〜昭和23年（1948年）11月",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1941-korankan-moves-hatanodai",
          "ev-1945-0524-kushu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「私立学校の変遷」863〜867頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1959-tachiai-tv-kounyu",
        "name": "立会小学校の児童が古新聞を売ってテレビを買う",
        "summary": "昭和34年1月、NHK教育テレビが始まって学校放送が行われるようになった。品川区立の立会小学校では、全校児童約1,200人が古新聞を学校に持ち寄り、それを売って受信機を購入したと新聞が伝えている。",
        "description": "区史によれば、昭和30年代にテレビの普及率が上がると、映画の観覧は昭和33年の一人年間12、13回を頂点に減った。昭和39年7月からは戸越銀座にストリップ劇場ができ、反対する住民運動が起きたが、区史はその背景にもテレビの急速な普及があったとしている。",
        "year": 1959,
        "yearText": "昭和34年（1959年）1月",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「テレビの普及と学校教育」940〜941頁、「映画の衰退」941〜942頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1956-shitetsu-zosha",
        "name": "目蒲線・池上線・田園都市線が増備とスピードアップで通勤の増加に対応する",
        "summary": "戦後の復興期を過ぎた昭和20年代後半から私鉄は車両を増やし、池上線は昭和31年4月に全電車を3両編成にして所要時間を27分から25分に縮めた。田園都市線は昭和32年に荏原町〜戸越公園間を立体交差にしてスピードアップし、昭和39年7月には全電車が4両編成になった。",
        "description": "区史によれば、東京都の人口の増加率は昭和30年以降に下がり、昭和35年以降は品川区を含む山手線の内側や周辺部でも人口が減るか停滞に転じた。目蒲線は昭和24年に3両、42年4月に4両(目黒・田園調布間の折り返しのみ)に編成を増強した。37キロレールを50キロレールに替える軌道の強化や、電車線電圧を600ボルトから1,500ボルトに上げる工事も各線で行われた。",
        "year": 1956,
        "yearEnd": 1964,
        "yearText": "昭和31年（1956年）〜昭和39年（1964年）",
        "era": "showa-post",
        "areas": [
          "ebara",
          "osaki"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1954-tetsudo-tairitsu-kosa"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「通勤者の増加と鉄道」974〜976頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1611-edo-shinagawa-dachin",
        "name": "江戸（日本橋）〜品川間の駄賃が一駄26文と定められ、その後引き上げられる",
        "summary": "慶長16年7月、江戸の日本橋から品川までの駄賃荷物は、一駄を40貫（45貫ともいう）として駄賃を26文と定め、板橋へは30文とした。元和2年には品川まで34文と約3割増になり、増銭を取る者には罰則が課された。",
        "description": "区史によれば、人足賃は馬の半分とされた。規定のほかに増銭を取った場合、元和2年には町じゅうの家1軒につき過料銭100文、本人は50日の牢舎と定められ、元和8年にはその町の年寄が過料5貫文を出すことになった。寛永3年には駄賃は平地1里につき10文という原則が示されたが、江戸・品川間は2里なので、34文という賃銭はこの原則に合わない。",
        "year": 1611,
        "yearText": "慶長16年（1611年）7月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、家康が関東移封後に一里の駄賃を16文に定めたという伝えを挙げるが、慶長16年の江戸・品川間の26文とは合わないと述べている。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「御定賃銭」624〜632頁"
          }
        ],
        "relatedEvents": ["ev-1601-tenma"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「御定賃銭」624〜632頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1733-kitashinagawa-toiyaba-saiken",
        "name": "北品川宿の問屋場の再建が願い出られ、許可される",
        "summary": "北品川宿の問屋場は、慶長6年の宿の設立のときに作られたが、正徳2年に焼失して再建されなかった。南品川宿の問屋場まで通う不便から、享保17年に北品川宿が代官所に再建を願い出て、翌18年に許可された。",
        "description": "区史によれば、問屋場がないために近隣の繁栄もなくなり、空き店が増えて北品川宿の者の負担が重くなった。南品川宿の問屋場は、慶長6年に名主で本陣だった吉十郎が百姓と相談して定めたもので、元禄8年の検地で問屋役屋敷と定まり、享保12年に敷地が半分に割られた。",
        "year": 1733,
        "yearText": "享保18年（1733年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1712-kanmearatamejo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「問屋場」609〜614頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1823-toiyaba-taika",
        "name": "品川宿の問屋場が大火のたびに類焼し、建て直される",
        "summary": "文政6年正月12日の品川宿の大火で、南北の問屋場が類焼し、一か所にまとめて翌7年に26坪あまりの本建築を建てた。嘉永5年7月28日の大火で焼け、翌6年に本建築を建てたが、慶応2年2月27日にも焼けて、翌3年に建て直した。",
        "description": "区史によれば、嘉永5年の大火のあと問屋場は一時歩行新宿に仮建築された。問屋場は、問屋・年寄らの宿役人が交代で勤務し、帳付が日々詰めて人馬供給の事務をとった場所である。解説シートによれば、問屋場は当初、南品川宿と北品川宿に1か所ずつあったが、文政6年の大火で2か所とも焼けてからは、南品川宿の1か所になった。",
        "year": 1823,
        "yearEnd": 1867,
        "yearText": "文政6年（1823年）正月12日〜慶応3年（1867年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1733-kitashinagawa-toiyaba-saiken",
          "ev-1866-shinagawa-fire"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「問屋場」609〜614頁"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-01",
            "locator": "2頁「宿場の役所―問屋場」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1843-ojobako-otsugisho",
        "name": "品川宿の御状箱御継所が、南北2か所で半月交代で事務をとる",
        "summary": "江戸の伝馬町から継ぎ立てられてくる御状箱や御用物を川崎宿へ送り、川崎から来たものを宛先の屋敷へ送る事務を扱う御状箱御継所が、天保14年の「宿村明細書上」では南品川宿と北品川宿の2か所にあり、半月交代で事務をとっていた。",
        "description": "区史によれば、責任者は南北両宿の名主2人で、享保年中に道中奉行が名主に苗字を許していた。実務は書役が行い、定使が書状の伝達などをした。天保3年の南品川宿の勘定帳には、御継所兼名主の給料が金7両と銀25匁、書役が金6両1朱と銭138文、定使が金4両1分と銭550文とある（閏月があり13か月分）。",
        "year": 1843,
        "yearText": "天保14年（1843年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「御状箱御継所」713〜717頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1770-kamiyui-kabu-seiritsu",
        "name": "歩行新宿の髪結床が、冥加金と引き換えに株になる",
        "summary": "歩行新宿の髪結床は、自身番を兼ねて宿内を警備していた。明和7年5月、床番人3人が宿への助成の冥加金を出すかわりに株にしてほしいと願い出て、1丁目は90両、2・3丁目は2か所で220両の株と定められた。",
        "description": "区史によれば、冥加金は株の金額の半分で、10か年賦で納めるよう命じられた。納付は滞りがちで、1丁目は4年後の安永3年9月までに納めたのは7両あまり、2・3丁目は21年後の寛政3年になっても完納できなかった。髪結床番屋の番人は触れ事の伝達や昼夜の見廻りを務め、番銭として1か月に表店1軒につき銭20文を集めていた。",
        "year": 1770,
        "yearText": "明和7年（1770年）5月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「髪結床番屋の相続」898〜901頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1746-nori-unjo-hajimaru",
        "name": "品川の海苔養殖に運上が課され始め、宝暦7年から箇所割になる",
        "summary": "海苔の養殖が産業として定着し、営業税の海苔運上を納めるようになったのは延享3年からだった。はじめは軒別割で、宝暦7年からは養殖場を長さ50間・横30間の1か所を単位とする箇所割になり、1か所の運上は海晏寺門前と同じ年に永706文5分、年季は7年とされた。",
        "description": "区史によれば、宝暦8年2月の各村の運上永の表が残る。文化8年(1811年)の大森村・糀谷村と羽田村の訴訟では論所改めの通達が出て、南品川宿・南品川猟師町・品川寺門前・海晏寺門前・大井村などが対象になった。論所改めは文化9年8月11日から9月4日まで行われ、解答が出たのは文化10年10月だった。",
        "year": 1746,
        "yearEnd": 1757,
        "yearText": "延享3年（1746年）〜宝暦7年（1757年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1811-gozennori-dispute",
          "ev-1813-nori-survey"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「（5） 海苔運上」870〜876頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1844-senjoin-ikken",
        "name": "利田新地の弁天社の堂守をめぐり、住民と修験者が争う（仙杖院一件）",
        "summary": "天保15年3月29日、南品川の利田新地の名主代理らが代官に願書を出し、弁天社（現在の利田神社）の堂守を務める修験者が「別当」を名乗るなど勝手をしているとして、立ち退きを求めた。修験者は4月に一札を出して詫びたが、その後も乱暴が続き、弘化2年に宿役人から堂守を追放された。",
        "description": "区史によれば、堂守の修験者の家は、文政3年に南品川宿の名主利田氏が造成した埋立地の弁天社の堂守になって移ってきた。修験者は、真言宗の指揮下にあるので他宗の寺判を出す必要はないと言って人別帳に必要な寺判を出さず、御札にも「弁天別当」と書いた。区史は、天保13年に幕府が俗人が修験山伏の業をすることを厳しく禁じたのも、宗教的な修行もなく生活の手段にした修験者がいたからだろうと述べている。",
        "year": 1844,
        "yearEnd": 1845,
        "yearText": "天保15年（1844年）3月〜弘化2年（1845年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-086da1e672"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「仙杖院一件」999〜1004頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1858-gunkan-gokoyado-futan",
        "name": "品川沖に外国の軍艦が来て、御用宿の旅籠屋に負担がかかる",
        "summary": "安政5年7月から翌年6月にかけて、アメリカ・ロシア・フランスなどの軍艦が相次いで品川沖に来て通商条約を求め、そのたびに幕府役人が品川宿に出役して数日間逗留した。御用宿の旅籠屋は営業を休んで応対し、他の旅籠屋が出し合った助成は1年間に420両にも及んだ。",
        "description": "区史によれば、御用宿へ宿方から助成する賄足銭は古くからあったが、幕末には公用旅行者の往来が増え、慶応3年には正月から6月初めまでの間に140両あまり、6月には220両あまり、7月には195両あまりと巨額に達した。御用宿をした旅籠屋は釜屋・村田屋・京屋などが多かった。区史は、幕府が公定した木銭などが公用旅行者に悪用され、旅籠屋は御用宿に指定されると負担がかかったと述べている。",
        "year": 1858,
        "yearEnd": 1859,
        "yearText": "安政5年（1858年）7月〜安政6年（1859年）6月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1853-daiba-start"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「旅籠屋の取締り」754〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1795-yadohiki-ukesho",
        "name": "六か宿の宿役人が、宿引や留女の勧誘を取り締まる請書を道中奉行に出す",
        "summary": "寛政7年12月、品川・川崎・神奈川・保土ケ谷・戸塚・藤沢の六か宿の宿役人は、宿引が旅人を強引に旅籠屋へ連れこんで口銭を取ることを、宿役人も旅籠屋も申し合わせてやめさせるとする請書を道中奉行に出した。",
        "description": "区史によれば、旅客を呼びとめるために宿引を出したり留女に呼びこませたりするのが旅籠屋の例で、強引に勧めて、応じない旅人に悪口を言ったり喧嘩を仕かけたりすることもあった。",
        "year": 1795,
        "yearText": "寛政7年（1795年）12月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "life"
        ],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「旅籠屋の取締り」754〜761頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1832-ukiyoe-gotenyama-hanami",
        "name": "歌川広重が「東都名所 御殿山花見 品川全図」を描く",
        "summary": "天保3年から13年（1832〜1842年）の間に、初代歌川広重が「東都名所 御殿山花見 品川全図」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は歌川広重（初代）、制作年は天保3年（1832年）〜天保13年（1842年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1832,
        "yearEnd": 1842,
        "yearText": "天保3年（1832年）〜天保13年（1842年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「東都名所 御殿山花見 品川全図」（目録 mp061020）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1815-ukiyoe-kujira-takanawa",
        "name": "勝川春亭が「品川沖之鯨高輪ヨリ見ル図」を描く",
        "summary": "文化12年から文政3年（1815〜1820年）の間に、勝川春亭が「品川沖之鯨高輪ヨリ見ル図」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は勝川春亭、制作年は文化12年（1815年）〜文政3年（1820年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1815,
        "yearEnd": 1820,
        "yearText": "文化12年（1815年）〜文政3年（1820年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1798-kujira"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「品川沖之鯨高輪ヨリ見ル図」（目録 mp061080）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1847-ukiyoe-kaikei-takara-no-kura",
        "name": "歌川芳藤が「海景宝乃蔵入」を描く",
        "summary": "弘化4年から嘉永5年（1847〜1852年）の間に、歌川芳藤が「海景宝乃蔵入」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は歌川芳藤、制作年は弘化4年（1847年）〜嘉永5年（1852年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1847,
        "yearEnd": 1852,
        "yearText": "弘化4年（1847年）〜嘉永5年（1852年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「海景宝乃蔵入」（目録 mp061060）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1857-ukiyoe-samezu-kaigan",
        "name": "広重の「名所江戸百景」に南品川の鮫洲海岸が描かれる",
        "summary": "安政4年（1857年）、初代歌川広重が「名所江戸百景」の一図として「南品川鮫洲海岸」を描いた。品川歴史館が所蔵し、同館の図録『浮世絵品川めぐり』（2006年）に収められている。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は歌川広重（初代）、制作年は安政4年（1857年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1857,
        "yearText": "安政4年（1857年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「名所江戸百景 南品川鮫洲海岸」（目録 mp061050）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1868-ukiyoe-shinagawa-takanawa-fukei",
        "name": "歌川国輝が「東京江戸品川高輪風景」を描く",
        "summary": "明治元年8月（1868年）、二代歌川国輝が「東京江戸品川高輪風景」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は歌川国輝（二代）、制作年は明治元年（1868年）8月。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1868,
        "yearText": "明治元年（1868年）8月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「東京江戸品川高輪風景」（目録 mp061070）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1870-ukiyoe-shinagawaoki-joki",
        "name": "広重（三代）が「東京三十六景 品川沖蒸気船」を描く",
        "summary": "明治3年（1870年）、三代歌川広重が「東京三十六景」の一図として「品川沖蒸気船」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は歌川広重（三代）、制作年は明治3年（1870年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1870,
        "yearText": "明治3年（1870年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「東京三十六景 品川沖蒸気船」（目録 mp061090）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1873-ukiyoe-shinagawaoki-tetsudo-enbo",
        "name": "歌川国輝が「東京各大区之内 品川沖蒸気船鉄道遠望」を描く",
        "summary": "明治6年（1873年）、二代歌川国輝が「東京各大区之内」の一図として「品川沖蒸気船鉄道遠望」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は歌川国輝（二代）、制作年は明治6年（1873年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1873,
        "yearText": "明治6年（1873年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1872-shinagawa-yokohama-rail"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「東京各大区之内 品川沖蒸気船鉄道遠望」（目録 mp061030）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1899-ukiyoe-gotenyama-yori-shinagawa",
        "name": "楊斎延一が「東京名所 御殿山より品川を望む」を描く",
        "summary": "明治32年（1899年）、楊斎延一が「東京名所」の一図として「御殿山より品川を望む」を描いた。品川歴史館が所蔵する。",
        "description": "しながわデジタルアーカイブ「浮世絵」の目録による。作者は楊斎延一、制作年は明治32年（1899年）。品川歴史館が所蔵し、画像の使用には同館の承諾が要る。",
        "year": 1899,
        "yearText": "明治32年（1899年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "adeac-shinagawa",
            "locator": "浮世絵「東京名所 御殿山より品川を望む」（目録 mp061040）"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1987-irukibashi-chosa",
        "name": "居木橋遺跡で個人住宅兼店舗の建設に伴い貝層が調査される",
        "summary": "昭和62年12月21日から30日、居木橋遺跡で個人住宅兼店舗の建設に伴う発掘調査が行われ、縄文時代の貝層が調べられた。縄文土器のほか、石鏃3点・石皿2点などが出土した。",
        "description": "全国文化財総覧の遺跡抄録による。主な遺構は貝層で、主な遺物は縄文土器、土器片錘、石鏃、石皿だった。",
        "year": 1987,
        "yearText": "昭和62年（1987年）12月21日〜12月30日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡」（1992年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1988-irukibashi-chosa",
        "name": "居木橋遺跡で貝塚と竪穴住居が調査され、縄文時代前期から後期までの土器が出土する",
        "summary": "昭和63年4月から5月、居木橋遺跡で建物の新築に伴う発掘調査が行われ、貝塚と竪穴住居、溝状遺構が確認された。縄文土器は条痕文土器、関山式、黒浜式、諸磯式、称名寺式、堀之内式が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。縄文時代のほか、弥生・古墳・古代・中世・近世・近代の遺物も出土し、貝や貝製品、陶磁器、ガラスなども見つかった。",
        "year": 1988,
        "yearText": "昭和63年（1988年）4月1日〜5月25日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡１（A地区）」（1989年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1993-irukibashi-chosa",
        "name": "居木橋遺跡で縄文前期の諸磯b式・関山式土器と前期後半の竪穴住居が確認される",
        "summary": "平成5年1月から3月、居木橋遺跡で共同住宅の建設に伴う発掘調査が行われ、縄文時代前期の諸磯b式土器と関山式土器が出土した。前期後半の竪穴住居も確認された。",
        "description": "全国文化財総覧の遺跡抄録による。主な遺構は貝塚と竪穴住居跡で、骨角器、貝、動物の遺体も出土した。",
        "year": 1993,
        "yearText": "平成5年（1993年）1月18日〜3月25日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡５（A地区）」（1994年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1994-irukibashi-chosa",
        "name": "居木橋遺跡で縄文前期（諸磯a式期）の竪穴住居と後期の土坑が確認される",
        "summary": "平成6年4月から5月、居木橋遺跡で個人住宅（一部診療所兼用）の建設に伴う発掘調査が行われ、縄文時代前期（諸磯a式期）の竪穴住居と、後期（称名寺式期）の土坑が確認された。",
        "description": "全国文化財総覧の遺跡抄録による。",
        "year": 1994,
        "yearText": "平成6年（1994年）4月15日〜5月2日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡７（B地区）」（1994年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1995-irukibashi-chosa",
        "name": "居木橋遺跡の土坑から玦状耳飾が出土する",
        "summary": "平成7年5月から6月、居木橋遺跡で個人住宅の建築に伴う発掘調査が行われ、縄文時代の土坑から玦状耳飾が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。",
        "year": 1995,
        "yearText": "平成7年（1995年）5月24日〜6月23日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡６（D地区）」（1996年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2010-irukibashi-chosa",
        "name": "居木橋遺跡で縄文時代の住居3軒と屋外炉などが調査される",
        "summary": "平成22年5月から8月、居木橋遺跡で発掘調査が行われ、縄文時代の住居3軒、屋外炉5基、土坑4基、斜面貝層1か所、ピット18基などが確認された。",
        "description": "全国文化財総覧の遺跡抄録による。縄文土器、石器、土製品、石製品に加え、骨角製品や貝加工品も出土した。",
        "year": 2010,
        "yearText": "平成22年（2010年）5月17日〜8月12日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡(A地区)」（2011年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2012-irukibashi-chosa",
        "name": "居木橋遺跡で縄文時代の住居3軒と屋外炉が確認される",
        "summary": "平成24年12月から翌25年1月、居木橋遺跡で発掘調査が行われ、縄文時代の住居3軒と屋外炉2基が確認された。縄文土器、石器、土製品、石製品が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。同じ報告書には、古墳時代の埴輪が出土した調査と、弥生時代の土器が出た調査も載る。",
        "year": 2012,
        "yearText": "平成24年（2012年）12月5日〜平成25年（2013年）1月17日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡(C地区)」（2013年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2020-irukibashi-chosa",
        "name": "居木橋遺跡で明治前半の刻印煉瓦と品川白煉瓦製造所の耐火煉瓦が出土する",
        "summary": "令和2年1月から3月、居木橋遺跡で個人住宅の建設に伴う発掘調査が行われ、縄文時代の貝層の続きが発見された。明治前半の刻印煉瓦や、近くにあった品川白煉瓦製造所の耐火煉瓦も出土した。",
        "description": "全国文化財総覧の遺跡抄録による。北側の隣地のA地区第2地点から続く貝層の範囲が見つかった。縄文土器、石器、貝、江戸時代の磁器・陶器、瓦も出土した。",
        "year": 2020,
        "yearText": "令和2年（2020年）1月29日〜3月6日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡（A地区）」（2021年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2021-irukibashi-chosa",
        "name": "居木橋遺跡の第14次調査で竪穴住居跡が検出される",
        "summary": "令和3年11月から12月、居木橋遺跡の第14次調査（介護施設の建設に伴う）で、竪穴住居跡や埋甕が検出された。報告は、居木橋遺跡において初となる竪穴住居跡と記している。",
        "description": "全国文化財総覧の遺跡抄録による。縄文土器、石器、土師器、埴輪、瓦などが出土した。",
        "year": 2021,
        "yearText": "令和3年（2021年）11月29日〜12月28日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "報告は「居木橋遺跡において初となる竪穴住居跡」と記すが、同じ遺跡の昭和63年・平成5年・平成6年の調査でも、竪穴住居が確認されたと記録されている。「初」はこの調査地区（地区の区分）についての記述とみられるが、確かめられていない。",
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡」（2023年刊）所収の居木橋遺跡第14次ほか"
          }
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡（B地区）」（2023年刊）所収の居木橋遺跡第14次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2022-irukibashi-chosa",
        "name": "居木橋遺跡の第15次調査でE地区の貝層範囲と土坑が確認される",
        "summary": "令和4年2月、居木橋遺跡の第15次調査（住宅の建設に伴う）で、E地区の貝層の範囲、土坑、遺物包含層が確認された。",
        "description": "全国文化財総覧の遺跡抄録による。縄文土器、弥生土器、土師器、石器、貝、瓦、陶磁器が出土し、縄文から近代までの時代にわたる。",
        "year": 2022,
        "yearText": "令和4年（2022年）2月14日〜2月25日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡（E地区）」（2023年刊）所収の居木橋遺跡第15次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2023-irukibashi-chosa",
        "name": "居木橋遺跡で第4次調査の竪穴住居跡が再確認され、5か所の貝層が確認される",
        "summary": "令和5年10月から12月、居木橋遺跡で共同住宅の建設に伴う発掘調査が行われ、竪穴住居跡はいずれも第4次調査の住居跡を確認したものだった。住居内の貝層のほか、単体の貝層の範囲が5か所で確認された。",
        "description": "全国文化財総覧の遺跡抄録による。縄文土器、土製品、貝、骨、須恵器、陶磁器、瓦などが出土した。",
        "year": 2023,
        "yearText": "令和5年（2023年）10月30日〜12月20日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡（D地区）」（2025年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1988-gotenyama-chosa",
        "name": "御殿山遺跡で範囲確認調査が行われ、縄文前期の土器が出土する",
        "summary": "昭和63年8月から9月、御殿山遺跡で範囲確認調査が行われ、包含層から貝殻条痕文土器と諸磯b式土器が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。縄文・弥生・古墳の時代にわたる遺構の存在が想定された。",
        "year": 1988,
        "yearText": "昭和63年（1988年）8月30日〜9月14日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7a34951d9b"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山北遺跡 御殿山遺跡」（1990年刊）所収の御殿山遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1994-gotenyama-chosa",
        "name": "御殿山遺跡で縄文と古墳時代の住居跡、炉穴、石製模造品が確認される",
        "summary": "平成6年7月、御殿山遺跡で個人住宅の建築に伴う発掘調査が行われ、住居跡、土坑、炉穴が確認された。土師器、須恵器、石製模造品が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。縄文時代と古墳時代の遺跡である。",
        "year": 1994,
        "yearText": "平成6年（1994年）7月5日〜7月31日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7a34951d9b"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「御殿山遺跡」（1995年刊）所収の御殿山遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2020-gotenyama-chosa",
        "name": "御殿山遺跡で近世の武家屋敷の土採坑や溝が検出される",
        "summary": "令和2年1月から2月、御殿山遺跡で集合住宅の建築に伴う発掘調査が行われ、近世の武家屋敷の土採坑や溝が検出された。土採坑からは近世の陶磁器、土器、自然遺物が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。人骨を含む自然遺物も出土した。",
        "year": 2020,
        "yearText": "令和2年（2020年）1月20日〜2月18日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7a34951d9b"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「御殿山遺跡」（2020年刊）所収の御殿山遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2021-gotenyama-9ji-chosa",
        "name": "御殿山遺跡の第9次調査で、弥生末から古墳初頭の方形周溝墓が検出される",
        "summary": "令和3年9月、御殿山遺跡の第9次調査（個人住宅兼集合住宅の建設に伴う）で、弥生時代末から古墳時代初頭の方形周溝墓が検出された。縄文時代早期後半から前期前半の土器も少数出土した。",
        "description": "全国文化財総覧の遺跡抄録による。井戸跡も確認された。同じ年の第8次調査（5月17日〜6月5日）では、縄文時代の土坑2基と、古墳時代の住居跡が確認された。",
        "year": 2021,
        "yearText": "令和3年（2021年）9月27日〜9月29日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7a34951d9b"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「御殿山遺跡」（2022年刊）所収の御殿山遺跡第９次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2023-gotenyama-chosa",
        "name": "御殿山遺跡の第10・11次調査で、縄文早期から前期の土器と古墳時代の住居跡が確認される",
        "summary": "令和5年2月から5月、御殿山遺跡の第10次・第11次調査で、縄文時代早期後半から前期を主体とする土器が出土し、古墳時代の中期から後期の住居跡や土坑が検出された。",
        "description": "全国文化財総覧の遺跡抄録による。江戸時代以降の溝や礎石、土坑も検出され、近代以降では、かつて御殿山地区にあった酒屋の屋号を記した徳利が出土した。",
        "year": 2023,
        "yearText": "令和5年（2023年）2月20日〜3月3日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7a34951d9b"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「御殿山遺跡」（2023年刊）所収の御殿山遺跡10次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2024-gotenyama-12ji-chosa",
        "name": "御殿山遺跡の第12次調査で、古墳時代の住居跡と江戸時代の地下室が検出される",
        "summary": "令和6年7月から9月、御殿山遺跡の第12次調査（個人住宅の建設に伴う）で、古墳時代中期の住居跡と、江戸時代の地下室3基などが検出された。地下室は19世紀前葉と中葉に廃絶を迎えている。",
        "description": "全国文化財総覧の遺跡抄録による。近代以降では、地下室を埋めたあとに礎石を据えた痕跡が確認され、戦時中の統制食器が出土した。",
        "year": 2024,
        "yearText": "令和6年（2024年）7月29日〜9月17日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-7a34951d9b"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「御殿山遺跡」（2025年刊）所収の御殿山遺跡12次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1988-ikeyamakita-chosa",
        "name": "池田山北遺跡で縄文早期の炉跡41基と前期の住居内貝層が確認される",
        "summary": "昭和63年7月から8月、池田山北遺跡で個人住宅の建設に伴う発掘調査が行われ、縄文時代早期（野島式〜鵜ガ島台式）の炉跡41基が確認された。前期の住居と、住居内の貝層も確認された。",
        "description": "全国文化財総覧の遺跡抄録による。縄文・弥生・古墳・近世の時代にわたる遺跡で、貝製品や骨角器も出土した。",
        "year": 1988,
        "yearText": "昭和63年（1988年）7月27日〜8月21日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-04a8c24316"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山北遺跡 御殿山遺跡」（1990年刊）所収の池田山北遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1990-ikeyamakita-chosa",
        "name": "池田山北遺跡の第2・3次調査で、住居16軒と玦状耳飾が見つかる",
        "summary": "平成2年12月から翌3年2月、池田山北遺跡の第2次・第3次調査で、住居16軒と土坑4基が確認され、縄文時代の土製と石製の玦状耳飾が1点ずつ出土した。",
        "description": "全国文化財総覧の遺跡抄録による。弥生時代の住居、竪穴、溝も確認された。",
        "year": 1990,
        "yearText": "平成2年（1990年）12月4日〜平成3年（1991年）2月25日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-04a8c24316"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山北遺跡」（1992年刊）所収の池田山北遺跡 第2次・第3次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2019-ikeyamakita-chosa",
        "name": "池田山北遺跡で縄文前期の竪穴住居5軒と弥生時代の竪穴住居が確認される",
        "summary": "令和元年9月から10月、池田山北遺跡で個人住宅の建設に伴う発掘調査が行われ、黒浜式期から諸磯a期の竪穴住居跡5件が確認された。うち1件は地点貝塚だった。弥生町式期から前野町式期の竪穴住居1軒も確認された。",
        "description": "全国文化財総覧の遺跡抄録による。縄文土器、石器、貝、弥生土器、土師器も出土した。",
        "year": 2019,
        "yearText": "令和元年（2019年）9月2日〜10月17日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-04a8c24316"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山北遺跡」（2020年刊）所収の池田山北遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1992-oikashima-chosa",
        "name": "大井鹿島遺跡で古墳〜奈良時代の竪穴建物が確認される",
        "summary": "平成4年1月から2月、大井鹿島遺跡で個人住宅の建設に伴う発掘調査が行われ、竪穴建物2軒が確認された。土師器と須恵器の杯などが出土した。",
        "description": "全国文化財総覧の遺跡抄録による。奈良時代の集落の遺跡である。",
        "year": 1992,
        "yearText": "平成4年（1992年）1月20日〜2月2日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1983-oikashima-hakken"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-9faa86944e"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「大井鹿島遺跡」（1992年刊）所収の大井鹿島遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2002-oikashima-chosa",
        "name": "大井鹿島遺跡で職員寮の建て替えに伴い竪穴建物3軒が確認される",
        "summary": "平成14年7月、大井鹿島遺跡で職員寮の建て替えに伴う発掘調査が行われ、竪穴建物3軒が確認された。土師器、須恵器、土錘が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。",
        "year": 2002,
        "yearText": "平成14年（2002年）7月12日〜7月28日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-9faa86944e"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「大井鹿島遺跡」（2002年刊）所収の大井鹿島遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2022-oikashima-chosa",
        "name": "大井鹿島遺跡の第10次調査で竪穴住居跡と鉄滓が見つかる",
        "summary": "令和4年11月から12月、大井鹿島遺跡の第10次調査（松滴庵の改修工事に伴う）で、竪穴住居跡が確認され、鉄滓が出土した。松滴庵の基礎と、その直前の段階の整地層も確認された。",
        "description": "全国文化財総覧の遺跡抄録による。縄文土器、石器、須恵器、土師器、陶磁器、ガラス製品も出土した。",
        "year": 2022,
        "yearText": "令和4年（2022年）11月24日〜12月27日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-9faa86944e"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「大井鹿島遺跡」（2023年刊）所収の大井鹿島遺跡第10次"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1991-sendaizaka-chosa",
        "name": "仙台坂遺跡で大名屋敷の土坑11基と遊びの品々が出土する",
        "summary": "平成3年12月から翌4年3月、仙台坂遺跡で都市計画道路の拡幅工事に伴う発掘調査が行われ、大名屋敷の土坑11基が確認された。陶磁器、灯明具、焼塩壺、土面子、ミニチュア玩具、土人形などが出土した。",
        "description": "全国文化財総覧の遺跡抄録による。江戸時代の遺跡である。",
        "year": 1991,
        "yearText": "平成3年（1991年）12月16日〜平成4年（1992年）3月6日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「仙台坂遺跡」（1992年刊）所収の仙台坂遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2018-ikeyama-chosa",
        "name": "池田山遺跡で岡山藩池田家大崎下屋敷の一部が初めて調査される",
        "summary": "平成30年2月から3月、池田山遺跡で住宅の建設に伴う発掘調査が行われ、岡山藩池田家の大崎下屋敷の一部が初めて調査された。屋敷内の水路が検出され、斜面地での大規模な造成の痕跡も認められた。",
        "description": "全国文化財総覧の遺跡抄録による。国産陶磁器、土器、瓦が出土した。",
        "year": 2018,
        "yearText": "平成30年（2018年）2月5日〜3月12日",
        "era": "heisei-reiwa",
        "areas": [
          "osaki"
        ],
        "categories": [
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1668-ikeda-osaki-yashiki"
        ],
        "relatedPeople": [],
        "relatedPlaces": [
          "pl-b9d5afe16d"
        ],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山遺跡１（品川区№28遺跡）」（2018年刊）所収の池田山遺跡１"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2017-jushoji-chosa",
        "name": "寿昌寺遺跡で近世に創建された寿昌寺の裏手の境内墓が調査される",
        "summary": "平成29年2月から4月、寿昌寺遺跡の発掘調査が行われた。武蔵野台地の東端の袖ヶ崎と称される舌状台地の西端に位置し、近世に創建された寿昌寺の裏手の境内墓と考えられている。",
        "description": "全国文化財総覧の遺跡抄録による。墓と土坑が検出され、土器、陶磁器、金属製品、木製品、ガラス製品が出土した。",
        "year": 2017,
        "yearText": "平成29年（2017年）2月27日〜4月14日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-dc1ee96168"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「寿昌寺遺跡第１地点」（2018年刊）所収の寿昌寺遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2017-myokokujikita-chosa",
        "name": "妙国寺北遺跡で大規模な砂利採掘坑と近代初頭の多量の陶磁器が見つかる",
        "summary": "平成29年6月から11月、妙国寺北遺跡で学校の建設に伴う発掘調査が行われ、大規模な砂利採掘坑と、生活区域の小規模な地業跡が検出された。盛り土の中から近代初頭の多量の陶磁器が出土した。",
        "description": "全国文化財総覧の遺跡抄録による。近世の陶磁器、中近世の中国陶磁なども出土し、石垣や井戸も確認された。",
        "year": 2017,
        "yearText": "平成29年（2017年）6月5日〜11月28日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-c2ec4e4c9a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「妙国寺北遺跡」（2019年刊）所収の妙国寺北遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2013-mori-kamiyashiki-chosa",
        "name": "播磨国三日月藩森家上屋敷跡遺跡で地下室6基、井戸7基、上水施設10基が確認される",
        "summary": "平成25年11月から翌26年1月、播磨国三日月藩の森家上屋敷跡で発掘調査が行われ、大名屋敷の地下室6基、土坑45基、井戸7基、上水施設10基などが確認された。",
        "description": "全国文化財総覧の遺跡抄録による。江戸時代の遺跡である。",
        "year": 2013,
        "yearText": "平成25年（2013年）11月6日〜平成26年（2014年）1月31日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-b51a4b4181"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「播磨国三日月藩森家上屋敷跡遺跡」（2014年刊）所収の播磨国三日月藩森家上屋敷跡遺跡"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-2000-oikanekoyama-chosa",
        "name": "大井金子山横穴墓群の調査で埋葬人骨が出土する",
        "summary": "平成12年12月、大井金子山横穴墓群で共同住宅の建設工事に伴う緊急の発掘調査が行われ、横穴墓から埋葬された人骨が出土した。成人5個体、未成人1個体、小児2個体以上で、鉄製品は刀子1点と鉄鏃1点だった。",
        "description": "全国文化財総覧の遺跡抄録による。古墳時代から奈良時代の横穴墓で、近世の遺物も出土した。",
        "year": 2000,
        "yearText": "平成12年（2000年）12月4日〜12月23日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「大井金子山横穴墓群」（2001年刊）所収の大井金子山横穴墓群"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1993-omori-kaizuka-chosa",
        "name": "大森貝塚で公園整備に伴う調査が行われ、竪穴住居が確認される",
        "summary": "平成5年7月から8月、大森貝塚で公園西部の整備計画に伴う発掘調査が行われ、竪穴住居が確認された。これにより、縄文時代の集落が形成された地域が復元された。",
        "description": "全国文化財総覧の遺跡抄録による。土器、土製品、骨角器、貝製品、自然遺物が出土した。",
        "year": 1993,
        "yearText": "平成5年（1993年）7月22日〜8月14日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「大森貝塚」（1996年刊）所収の大森貝塚"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1444-suzuki-doin-myokokuji",
        "name": "鈴木道胤が妙国寺の大檀那となり、伽藍の復興に取り組む",
        "summary": "文安元年（1444年）、南品川の船主の鈴木道胤が妙国寺の大檀那となり、子とともに伽藍の復興を進めた。五重塔を建て、長禄3年（1459年）に七堂伽藍が完成した。",
        "description": "区史 資料編の人物略伝による。文安3年（1446年）には梵鐘を寄進し、宝徳2年（1450年）の妙国寺文書には、関東管領が道胤に課した蔵役を免除したことが記されている。",
        "year": 1444,
        "yearEnd": 1459,
        "yearText": "文安元年（1444年）〜長禄3年（1459年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": ["temple"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1438-myokokuji-kishin",
          "ev-1470-dentosho-fuji-daisan"
        ],
        "relatedPeople": ["pe-suzuki-doin"],
        "relatedPlaces": ["pl-11e5d5f153"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「鈴木道胤」5頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1457-ota-dokan-shinagawaji",
        "name": "太田道灌が江戸城に移り、品川の旧居が品川寺になったと伝わる",
        "summary": "長禄元年（1457年）、太田道灌が江戸城に移った際に、品川の旧居を寺として品川寺とし、江戸城の鎮守にしたと『品川寺縁起』が伝える。",
        "description": "区史 資料編の人物略伝による。『永享記』も、道灌が品川の館に住んだのち江戸の館に移ったと伝え、道灌が品川に居館をもっていたことを示すとしている。",
        "year": 1457,
        "yearText": "長禄元年（1457年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": ["temple"],
        "certainty": "tradition",
        "relatedPeople": ["pe-ota-dokan"],
        "relatedPlaces": ["pl-7ee2886587"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「太田道灌」4〜5頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1457-udagawa-shinagawajo",
        "name": "宇田川長清が品川郷に移り、三木村に城を築いたと伝わる",
        "summary": "長禄元年（1457年）4月、太田道灌が江戸城に移って在地武士を再配置したとき、宇田川長清は品川郷に移されて初代品川城主となり、三木村に城を築いたと伝わる。",
        "description": "区史 資料編の人物略伝による。長清は文明14年（1482年）9月17日に没した。",
        "year": 1457,
        "yearText": "長禄元年（1457年）4月",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": ["lost"],
        "certainty": "tradition",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、のちに北品川宿の名主を世襲した宇田川家が、長禄元年（1457）に、太田道灌の江戸城築城に伴って日比谷から品川に移り、館を構えたとする。この項目の人物略伝は、品川郷に移されて三木村に城を築いたと伝える。",
            "ref": "sgw-rekishikan-kaisetsu-13",
            "locator": "2頁「品川宿の名主」"
          }
        ],
        "relatedEvents": ["ev-1457-ota-dokan-shinagawaji"],
        "relatedPeople": ["pe-udagawa-nagakiyo"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「宇田川長清」6頁"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-13",
            "locator": "2頁「品川宿の名主」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1829-osakien-no-ki",
        "name": "「大崎名園の記」が、松平不昧の大崎下屋敷の庭を伝える",
        "summary": "文政12年（1829年）3月18日の「大崎名園の記」が、茶人松平不昧の大崎下屋敷の庭（大崎園）を伝えている。面積は2万1千余坪、建物は3千余坪、茶屋は11か所あった。",
        "description": "区史 資料編の人物略伝による。庭は幕末の品川台場の築造の際に没収されて陣屋となり、庭石は運び去られて跡形もなくなった。",
        "year": 1829,
        "yearText": "文政12年（1829年）3月18日",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "lost",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1853-daiba-start"],
        "relatedPeople": ["pe-matsudaira-fumai"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「松平不昧」11頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1895-myokaen-kaien",
        "name": "南品川に私設公園の妙華園が開園する",
        "summary": "明治28年（1895年）、河瀬秀治が南品川の西部の眺望のよい地に、面積5,000坪の私設公園「妙華園」を開いた。4棟の温室と2棟の陳列室があり、西洋の草花を集めて、東京の名所になった。",
        "description": "区史 資料編の人物略伝による。池や築山、運動場、飲食店もあり、新しい種苗や園芸の技術の指導所でもあった。園の草花には、横文字だけの名称札がつけられて人目をひいた。",
        "year": 1895,
        "yearText": "明治28年（1895年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-kawase-hideharu"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「河瀬秀治」23頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1875-ogino-shogakko",
        "name": "北品川の家塾が文部省の認可を受けて荻野小学校になる",
        "summary": "明治8年7月、北品川にあった家塾が、文部省の示達に基づいて荻野小学校と称する私立の小学校として許可を受けた。明治29年に高等小学を併置し、40年に幼稚園を併設したが、大正5年に閉鎖された。",
        "description": "区史 資料編の人物略伝による。品川町における私立小学校として「荏原の慶応義塾」とたたえられ、品川の初等教育普及の先駆者だった。明治22年には品川町長と代用小学校の契約を結んだ。児童の定員は265人だった。",
        "year": 1875,
        "yearEnd": 1916,
        "yearText": "明治8年（1875年）7月〜大正5年（1916年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedPeople": ["pe-ogino-teijiro"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「荻野貞次郎」33頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-shinagawa-choshi-hensan",
        "name": "『品川町史』上・中・下3巻の編纂が始まり、昭和7年に完成する",
        "summary": "昭和3年4月に着手された『品川町史』の編纂は、昭和7年9月に上・中・下の3巻、2,900頁の大著として完成した。当時としては画期的な企てで、資料的価値が極めて高いと評されている。",
        "description": "区史 資料編の人物略伝による。編纂委員・主査を務めた村林彦之は、六行会の品川図書館（現在の区立品川図書館の前身）を経営し、財団法人六行会の中興の祖と仰がれた。",
        "year": 1928,
        "yearEnd": 1932,
        "yearText": "昭和3年（1928年）4月〜昭和7年（1932年）9月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": ["pe-murabayashi-hikoyuki"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「村林彦之」35頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1932-oi-choshi-kanko",
        "name": "市郡併合を記念して『大井町史』が刊行される",
        "summary": "昭和7年、市郡併合を記念して、大井町長の西村菊次郎のもとで『大井町史』が刊行された。",
        "description": "区史 資料編の人物略伝による。西村菊次郎は昭和7年4月に大井町長になった。",
        "year": 1932,
        "yearText": "昭和7年（1932年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": ["pe-nishimura-kikujiro"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「西村菊次郎」41頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1897-honda-nissho-myokokuji",
        "name": "本多日生が妙国寺の住職になり、のち顕本法華宗の管長になる",
        "summary": "明治30年5月21日、本多日生が南品川の妙国寺の住職になった。妙満寺派は翌31年に顕本法華宗と公称することが認められ、日生は明治38年に公選で管長に当選し、大正15年まで管長を務めた（区史は在職を「27年間」と記すが、年数が合わない。variants を参照）。",
        "description": "区史 資料編の人物略伝による。日蓮宗各派の統一を唱え、月刊誌「統一」（明治30年）や「教」（大正15年）を発行した。",
        "year": 1897,
        "yearEnd": 1926,
        "yearText": "明治30年（1897年）5月21日〜大正15年（1926年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["temple"],
        "certainty": "fact",
        "relatedPeople": ["pe-honda-nissho"],
        "relatedPlaces": ["pl-11e5d5f153"],
        "variants": [{"claim": "区史 資料編の人物略伝は、明治38年（1905年）に管長に当選し「以来大正十五年まで、二十七年間管長として」務めたと記す。しかし明治38年から大正15年（1926年）までは21年（両端を含めても22年）で、27年とは合わない。開始年・終了年・年数のどれが誤りかは、この資料だけでは判断できない。", "ref": "sgw-kushi-shiryo", "locator": "人物略伝「本多日生」37〜38頁"}],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「本多日生」37〜38頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1916-sakurai-otaro-oimachi-cho",
        "name": "桜井翁太郎が大井町長に選ばれ、大正11年まで務める",
        "summary": "大正5年2月23日の大井町会は、田中肇町長の死去を受けて助役の桜井翁太郎を町長に選んだ。桜井は道路の改修や学校の増築に努め、大正11年2月16日に病気で退いた。",
        "description": "区史 資料編の人物略伝による。後任には名和長憲が就いた。",
        "year": 1916,
        "yearEnd": 1922,
        "yearText": "大正5年（1916年）2月23日〜大正11年（1922年）2月16日",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1908-oi-osaki-chosei"],
        "relatedPeople": [
          "pe-sakurai-otaro",
          "pe-tanaka-hajime"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「桜井翁太郎」41頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1922-nawa-nagenori-oimachi-cho",
        "name": "名和長憲が大井町長に就任し、昭和7年まで10年務める",
        "summary": "大正11年、貴族院議員の名和長憲が大井町長に就任し、関東大震災後の市街地化に対応して、道路・下水・教育・衛生などの公共施設の充実を計画して実現し、昭和7年3月29日まで10年間務めた。",
        "description": "区史 資料編の人物略伝による。",
        "year": 1922,
        "yearEnd": 1932,
        "yearText": "大正11年（1922年）〜昭和7年（1932年）3月29日",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1916-sakurai-otaro-oimachi-cho",
          "ev-1923-shinsai"
        ],
        "relatedPeople": ["pe-nawa-nagenori"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「名和長憲」36頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1921-samejima-sokichi-osakicho",
        "name": "鮫島宗吉が大崎町長に選ばれ、大正14年まで務める",
        "summary": "大正10年4月、鮫島宗吉が大崎町長に選任され、4年間務めて大正14年4月に辞任した。",
        "description": "区史 資料編の人物略伝による。鮫島は桐ケ谷村の村役人の家の出身で、荏原郡農会の幹事も務めた。",
        "year": 1921,
        "yearEnd": 1925,
        "yearText": "大正10年（1921年）4月〜大正14年（1925年）4月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedPeople": ["pe-samejima-sokichi"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「鮫島宗吉」36頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1917-tateishi-tomomitsu-osakicho",
        "name": "立石知満が大崎町長に就任し、目黒川の改修と耕地整理に尽力する",
        "summary": "大正6年、立石知満が海老沢啓三郎の後の大崎町長になった。大崎目黒両町耕地整理組合長として、整地事業、とくに目黒川の改修事業に力を尽くした。",
        "description": "区史 資料編の人物略伝による。昭和32年11月には東五反田の雉子神社の境内に頌徳碑が建てられた。",
        "year": 1917,
        "yearText": "大正6年（1917年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1924-osaki-gesuido-kairyo",
          "ev-1919-shinyo-kumiai-yon"
        ],
        "relatedPeople": [
          "pe-tateishi-tomomitsu",
          "pe-ebisawa-keizaburo"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「立石知満」43頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1925-showaika-shikichi-teikyo",
        "name": "鏑木忠正が中延の土地1万余坪を提供し、昭和医学専門学校が昭和3年に開校する",
        "summary": "大正14年5月、上条秀介は医学専門学校の敷地として、受持患者だった鏑木忠正から平塚村中延の1万余坪の提供を受けた。昭和2年7月に着工し、昭和3年3月17日に昭和医学専門学校の設立が認可され、4月1日に開校した。",
        "description": "区史 資料編の人物略伝による。提供された土地は中延1,012番地から1,024番地にわたる。初代の校長兼理事長には東京帝大名誉教授が迎えられ、上条自身は付属医院長になり、鏑木は顧問兼監事に就いた。昭和13年に上条が校長に就任したとき、鏑木は理事長に選ばれた。昭和21年4月に昭和医科大学の設立が認可された。",
        "year": 1925,
        "yearEnd": 1928,
        "yearText": "大正14年（1925年）5月〜昭和3年（1928年）4月1日",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1928-showa-ika-opens"],
        "relatedPeople": [
          "pe-kamijo-hidesuke",
          "pe-kaburaki-tadamasa"
        ],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「上条秀介」52〜53頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1936-meiji-tenno-seiseki-hozonkai",
        "name": "明治天皇聖蹟保存会が設立され、北品川の行在所跡に記念公園ができる",
        "summary": "昭和11年7月、大橋清太郎が会長となって明治天皇聖蹟保存会が設立された。会は昭和13年11月に北品川の行在所跡に記念公園を完成させた。",
        "description": "区史 資料編の人物略伝による。",
        "year": 1936,
        "yearEnd": 1938,
        "yearText": "昭和11年（1936年）7月〜昭和13年（1938年）11月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1938-seiseki-park",
          "ev-1868-anzaisho"
        ],
        "relatedPeople": ["pe-ohashi-seitaro"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「大橋清太郎」46頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-origuchi-oi-ishide",
        "name": "折口信夫が大井町出石の借家に移り、25年住む",
        "summary": "昭和3年、慶應義塾大学の教授になった折口信夫は、大井町出石の借家に移り住んだ。この家は戦災をまぬがれ、折口は昭和28年に亡くなるまで、大井に25年住んだ。",
        "description": "区史 資料編の人物略伝による。折口信夫は歌人の釈迢空としても知られ、大井に住んでいたころの作とみられる歌が二首、略伝に載る。",
        "year": 1928,
        "yearEnd": 1953,
        "yearText": "昭和3年（1928年）〜昭和28年（1953年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedPeople": ["pe-origuchi-shinobu"],
        "sources": [
          {
            "ref": "sgw-kushi-shiryo",
            "locator": "人物略伝「折口信夫」49頁"
          }
        ],
        "verifiedAt": "2026-11-24"
      },
      {
        "id": "ev-1928-keihin-unga-jikiso",
        "name": "京浜運河の開さくに反対し、漁業者が天皇に直訴する",
        "summary": "昭和3年6月22日、大森の海苔漁業者が京浜運河の開さくを止めようと天皇に直訴した。背後には、品川・大井・大森・羽田・大師などの漁業者と海苔業者あわせて約2万世帯・10万人の反対運動があった。",
        "description": "区史によれば、京浜運河の計画に対しては、品川、大井、大森、入新井、羽田、大師などの漁業者と関係する海苔業者が、生活を守るために激しい反対運動を起こした。直訴はその最中に起きた事件で、計画はいったん中止の形になった。区史はこの事件を、品川区域を含む内湾の漁業者が、埋立てや港湾工事のたびに生活権を守るために闘ってきた歴史の一例として挙げている。計画は昭和10年に再び動き出す。",
        "year": 1928,
        "yearEnd": null,
        "yearText": "昭和3年（1928年）6月22日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1962-gyogyoken-hoki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「京浜運河その他の補償問題」982〜985頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1938-keihin-unga-hosho-doi",
        "name": "京浜運河の埋立てに、品川の3漁業組合が同意書を出す",
        "summary": "昭和13年4月28日、品川猟師町・大井町・南品川の3漁業組合が、京浜運河の埋立てに関する同意書を東京府に提出した。協定により、工事区域の漁業権は消滅した。",
        "description": "区史によれば、昭和10年に計画が再び動き出すと、前回の反対が激しかっただけに、東京府会は漁業権の補償と漁業者の救済を慎重に扱い、昭和12年12月に東京府補償委員会を置いた。品川区域の漁民は第一期工事区域（品川区鮫洲沖から大田区森ケ崎沖まで）に含まれ、3組合が代表を送って府と協議した。大森町漁業組合が漁場の価値の違いから補償に等級をつけるよう主張したのに対し、品川側は等級の撤廃を主張した。4月14日の協議会で大体の了解点に達し、4月28日付で3組合が同意書を出した。補償金の交付は昭和14年6月に始まり、第二期工事分を含めて昭和18年3月末までかかった。補償額（漁業補償額と救済額の合計）は、大井が約29万9千円、品川猟師町が約22万5千円、南品川が約8万2千円だった。協定書の第一条で工事区域の漁業権は消えたことになったが、区史は、この点が後の大井埠頭の建設をめぐる補償要求でふたたび問題になったと記す。",
        "year": 1938,
        "yearEnd": 1943,
        "yearText": "昭和13年（1938年）4月28日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-keihin-unga-jikiso",
          "ev-1962-gyogyoken-hoki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「京浜運河その他の補償問題」982〜985頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1939-keihin-unga-kojichaku",
        "name": "京浜運河の第一期工事が始まり、戦争のため半ばで打ち切られる",
        "summary": "京浜運河の工事は昭和14年4月1日に着手されたが、日華事変と太平洋戦争で労働力や資材が足りなくなり、昭和18年3月末で打ち切られた。進み具合は第一期工事の半分にも届かなかった。",
        "description": "区史によれば、第一期工事の区域は品川区鮫洲沖から大田区森ケ崎沖まで。日華事変の勃発と太平洋戦争への突入で、労働力も資材も調達しにくくなって工事が停滞し、昭和18年3月末に打ち切りとなった。区史は日華事変を着手の「その後」のこととして書くが、日華事変の開始は着手より前の昭和12年7月である（variants 参照）。",
        "year": 1939,
        "yearEnd": 1943,
        "yearText": "昭和14年（1939年）4月1日〜昭和18年（1943年）3月末",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "transport",
          "war"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、昭和14年4月1日に着手された工事が「その後日華事変の勃発、太平洋戦争への突入」で停滞したと書くが、日華事変の開始は昭和12年7月で、着手より前にあたる。工事の停滞の原因として日華事変と太平洋戦争を挙げる趣旨と読めるため、年表では着手年と打切り年は区史のとおりとし、前後関係だけを直して書いた。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「京浜運河その他の補償問題」984頁"
          }
        ],
        "relatedEvents": [
          "ev-1938-keihin-unga-hosho-doi",
          "ev-1942-shinagawa-furyo-shuyojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「京浜運河その他の補償問題」982〜985頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1950-bosen-ami-hosho",
        "name": "米海軍の防潜網で漁場が狭まり、漁民に補償が支払われる",
        "summary": "昭和25年ごろから米海軍が東京湾に防潜網を張りめぐらし、漁民は魚道が断たれたと撤去を求めた。防潜網は昭和30年4月19日に撤去が終わり、それまで補償が支給された。",
        "description": "区史によれば、千葉・神奈川・東京の1都2県の漁業関係者約2万8000人が、防潜網とそれに関連した水中工作物が魚の通り道をふさぎ、操業にも制限が出ていると訴え、即時の撤去を求めた。日米安全保障条約のもとで駐留軍の施設をすぐに撤去させるのは難しく、問題は途中から補償の要求に切り替わった。品川浦の組合では、補償額が昭和28年度に約82万円（対象200人）、昭和29年度に約47万円（対象200人）、昭和30年度の4月18日までに約47万円（対象150人）だった。",
        "year": 1950,
        "yearEnd": 1955,
        "yearText": "昭和25年（1950年）ごろ〜昭和30年（1955年）4月19日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1962-gyogyoken-hoki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「京浜運河その他の補償問題」982〜985頁（第239表）"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1954-tokyo-gas-juyu-ryushutsu",
        "name": "東京ガス大森工場の重油が流れ出し、品川の漁協にも補償が出る",
        "summary": "昭和29年3月5日、東京ガス大森工場から重油が流出して東京湾の海苔漁場が被害を受けた。東京ガスは総額1585万円を補償し、品川と品川東部の漁協は他の組合とあわせて185万円を受け取った。",
        "description": "区史によれば、流出した重油は湾内の海苔柵のおよそ60％をおおい、全体の26％は甚大な被害を受けた。特定の企業を相手にした漁業補償として注目された事件だった。大森漁協が1100万円、糀谷ほか2組合が300万円を受け取り、品川および品川東部の漁協は、芝・港・中央・佃島・隅田川の各組合とともに185万円の補償金を受け取った。",
        "year": 1954,
        "yearEnd": null,
        "yearText": "昭和29年（1954年）3月5日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "life",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1950-bosen-ami-hosho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「京浜運河その他の補償問題」982〜985頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1961-gotanda-toshikaizo",
        "name": "五反田駅周辺の都市改造が進み、景観が一変する",
        "summary": "五反田駅周辺は戦後の復興計画で区画整理が始まり、昭和35年ごろから都市改造が本格化した。昭和36年に放射一号線、39年に歩道橋、42年に都電の廃止、43年に都営地下鉄1号線の工事完成と続いた。",
        "description": "区史によれば、駅の北側から山手線の下をくぐり、環状六号線と交差して第二京浜国道と中原街道の分岐点に至る幅35メートルの放射一号線が昭和36年に完成した。駅の南側には幅20メートル・長さ100メートルの道路を兼ねた広場、北側には幅50メートル・長さ100メートルの広場ができ、その上をまたぐ横断歩道橋が昭和39年9月10日に竣工した。駅前を起点としていた都電銀座線は昭和42年12月9日に廃止され、地下では都営1号線の地下鉄工事が昭和43年に完成した。あわせて駅付近の建物の高層化も進んだ。区史は、目黒駅や大井町駅の周辺でも同じ変化が起きたと述べる。",
        "year": 1960,
        "yearEnd": 1968,
        "yearText": "昭和35年（1960年）ごろ〜昭和43年（1968年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "五反田駅前の横断歩道橋の完成を、橋を架けた横河橋梁の社史の年表は、昭和38年（1963年）9月10日とする。区史は昭和39年9月10日で、月日は同じだが年が1年違う。どちらが正しいかは確かめられていない。",
            "ref": "shibusawa-shashi",
            "locator": "『横河橋梁八十年史』の年表 昭和38年4月25日の項、『横河ブリッジ百年史』の年表 昭和38年4月25日の項"
          }
        ],
        "relatedEvents": [
          "ev-1963-shin-yatsuyama-bashi",
          "ev-1933-shiden-gotanda",
          "ev-1971-pola-gotanda"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「変わりゆく品川」993〜995頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1964-katsushima-soko-bakuhatsu",
        "name": "勝島の倉庫で連続爆発が起き、消防職員と消防団員の19人が殉職する",
        "summary": "昭和39年7月14日の夜、勝島の「宝組」の倉庫で連続して大爆発が起き、消防職員18人と消防団員1人の、あわせて19人が殉職した。危険物が野積みにされていたことによる化学爆発だった。",
        "description": "区史によれば、この事故をきっかけに、工場地帯だけでなく商店街や住宅地にも爆発の危険がある物が野積みにされていることが明らかになり、区民の公害に対する危機意識を強めた。区史は、当時の区民の生活をむしばんでいた都市公害の一つとして、交通量の増加による事故や騒音・排気ガス、五反田駅周辺の地盤沈下、目黒川の悪臭、新幹線工事の被害などと並べて取り上げている。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）7月14日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「品川の公害」1010〜1014頁"
          },
          {
            "ref": "tfd-oi-saigai",
            "locator": "「勝島倉庫爆発火災」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1964-tokaido-shinkansen-kaitsu",
        "name": "東海道新幹線が開通し、区内を通る",
        "summary": "昭和39年10月1日、東海道新幹線が開通し、品川区内を通過するようになった。同じころ、羽田空港と都心を結ぶ首都高速1号線やモノレールも区内を通ることになった。",
        "description": "区史は、昭和39年10月に東京でオリンピックが開かれたことが道路をはじめとする都市改造をいっそう急がせたと述べ、区に関する新しい交通機関として東海道新幹線の通過、首都高速1号線、モノレールを挙げる。モノレールと高速1号線が並んで走る東品川付近の景観を、現代東京の新名所と評している。一方で、新幹線の工事による被害は、同じ時期の公害関係の記事としても取り上げられている。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）10月1日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1964-monorail-kaigyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「変わりゆく品川」993〜995頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1965-oimachi-kokutetsu-saikaihatsu",
        "name": "大井町駅付近で、国鉄大井工場の用地が再開発される",
        "summary": "大井町駅付近の国鉄大井工場の用地では、昭和40年ごろから12階建の国鉄大井高層アパート群が建ちはじめた。区も国鉄用地を買って、鉄筋コンクリート8階建の総合庁舎を建てた。",
        "description": "区史によれば、この一帯は都市開発の谷間とされていた土地だった。区は総合庁舎によってこの付近を行政の中心、都市的な核のひとつにしようとしたが、交通が不便で十分に機能していないと、新聞に「『足』を忘れた都市開発」と批判されたという。区史は、区内の再開発はようやく動き出したものの、総合性に欠け、対症療法にすぎないと評している。",
        "year": 1965,
        "yearEnd": null,
        "yearText": "昭和40年（1965年）ごろ",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1966-shinagawa-saikaihatsu-kenkyukai",
          "ev-1985-oi-place-kosou"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「進行する再開発」1063〜1066頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-showa40s-higashishinagawa-toei-danchi",
        "name": "東品川に都営住宅が3か所建ち、バス車庫の上にも団地ができる",
        "summary": "品川再開発研究会が動き出したころから、東品川では移転した工場の跡地を都が買い、3か所に都営住宅が建った。入居は合計445戸で、うち1棟は都バス車庫の上に建つ11階建（280戸）だった。",
        "description": "区史によれば、地区内の商店が、客の人口が減った打撃から立ち直るために、移転した工場の敷地を都が買い取って団地を建て、人口を増やすよう関係機関に求め続けてきた。この要望が受け入れられ、都首都整備局の計画で建設された。都交通局品川自動車営業所の車庫の上の1棟は、1階を都バスの車庫に使い、2階以上を住宅にした珍しいものだった。建った年は区史の本文からは分からない。",
        "year": null,
        "yearEnd": null,
        "yearText": "昭和41年（1966年）の品川再開発研究会の発足以後（建設年は区史に無い）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1966-shinagawa-saikaihatsu-kenkyukai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「進行する再開発」1063〜1066頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1968-kogai-gakari-secchi",
        "name": "区に公害係ができ、翌年には公害課になる",
        "summary": "品川区には昭和40年になっても公害を担当する係すらなかった。昭和43年5月に建設部建築課に公害係が置かれ、翌44年4月に公害課になった。",
        "description": "区史によれば、昭和43年5月には都が公害パトロール隊を設け、品川区総合庁舎に城南（港・品川・目黒・大田の4区）を受け持つ分駐所を置いた。昭和44年4月に公害係が建設部公害課になると、騒音規制法や公害防止条例の事務が大幅に区長へ委任され、工場を新設するときの届け出も都から区へ移った。昭和49年4月には環境開発部公害課となった。区民からの苦情・陳情は年々増え、昭和46年度は騒音に関するものが46％でもっとも多かった。",
        "year": 1968,
        "yearEnd": 1969,
        "yearText": "昭和43年（1968年）5月・昭和44年（1969年）4月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1964-katsushima-soko-bakuhatsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「品川の公害」1010〜1014頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1971-jidosha-kogai-chosa",
        "name": "区が区内21地点で自動車公害の調査を行う",
        "summary": "昭和46年度の夏・秋・冬の3回、区の公害課は区内21地点で自動車公害を調べた。一酸化炭素濃度・鉛濃度・騒音レベル・交通量の4項目を測った。",
        "description": "区史によれば、区内全域を1キロメートル四方の碁盤の目に分け、各区画から1地点ずつ選んで行った。区は都心と京浜工業地帯を結ぶ中間にあり、高速1号線・産業道路・第一京浜国道・第二京浜国道・中原街道・高速2号線といった、都内でも交通量の多い幹線道路が南北に通る。そのため騒音・振動・排気ガスの交通公害が区の公害のなかで重い位置を占めていた。",
        "year": 1971,
        "yearEnd": null,
        "yearText": "昭和46年度（1971年度）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1968-kogai-gakari-secchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「品川の公害」1010〜1014頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1971-naiwan-gyogyo-koboshi",
        "name": "『東京都内湾漁業興亡史』が発行される",
        "summary": "昭和46年5月、内湾の漁場放棄を機に、内湾漁業の歴史を後世に残すために編集された『東京都内湾漁業興亡史』が刊行会から発行された。",
        "description": "区史によれば、漁業権を手放した漁民は転業の問題をかかえ、補償金で木造の小アパートや貸家、貸間を建てる人が品川区内には少なくなかった。転業した人は自営が多く、遊船業につく人も目立ったが、埋立てと汚染で湾内にはほとんど漁場が残らず、客が減って遊船業も斜陽になった。区史は、品川をはじめ東京の内湾漁業は完全に姿を消し、古老の語り草としてしか残らなくなるだろうと記している。",
        "year": 1971,
        "yearEnd": null,
        "yearText": "昭和46年（1971年）5月",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1962-gyogyoken-hoki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「漁業権放棄後の問題」991〜993頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1972-meguro-gawa-saikaihatsu-plan",
        "name": "区が「目黒川再開発プラン」を発表し、高速道路の高架に対抗する",
        "summary": "昭和47年11月、目黒川をきれいにして上流に桜並木の歩行者専用道、中流にショッピングセンター、下流に釣りや潮干狩りの場をつくる「目黒川再開発プラン」が新聞で報じられた。",
        "description": "区史によれば、このプランは、将来、森ケ崎の下水処理場の処理水をポンプで目黒川に戻し、雨水を下水道に回さず川へ流して水を浄化する構想だった。都が計画していた首都高速道路の中央環状線は、区内では目黒川を高架で抜ける予定で、プランはこれを拒むための対抗策として作られた。区史は、広い範囲の都市計画の弊害を区の側から先に防ごうとしたものとして評価している。日本経済新聞が昭和47年11月30日に報じた。",
        "year": 1972,
        "yearEnd": null,
        "yearText": "昭和47年（1972年）11月",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "admin",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1966-shinagawa-saikaihatsu-kenkyukai",
          "ev-2015-shutoko-shinagawa-sen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「進行する再開発」1063〜1066頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1939-yashio-umetate-chakushu",
        "name": "東京市が大井埠頭の埋立てに着手する（のちの八潮）",
        "summary": "昭和14年、東京市が大井埠頭の埋立地の埋立てに着手した。この埋立地がのちの八潮の町になる。",
        "description": "続資料編（一）の地名辞典によれば、「八潮」は大井埠頭の埋立地につけられた地名で、昭和14年に東京市が埋立てに着手し、昭和54年3月に品川区と大田区の境界が決まった。",
        "year": 1939,
        "yearEnd": null,
        "yearText": "昭和14年（1939年）",
        "era": "showa-pre",
        "areas": ["yashio"],
        "categories": [
          "admin",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1939-keihin-unga-kojichaku",
          "ev-1979-yashio-kyokai-kettei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔八潮〕100頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1943-katsushima-meimei",
        "name": "海軍省が浜川の海辺を埋め立て、「勝島」と名づける",
        "summary": "昭和18年、海軍省が浜川の海辺を埋め立てた土地が「勝島」と名づけられ、町名も「勝島町」となった。太平洋戦争のさなかで、戦争に勝つという意味がこめられた。",
        "description": "続資料編（一）の地名辞典によれば、現在は勝島1丁目と2丁目に分かれ、運河の埋立て部分が3丁目になっている。",
        "year": 1943,
        "yearEnd": null,
        "yearText": "昭和18年（1943年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "placename",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-nakajima-oi-hikojo",
          "ev-1943-katsushima-ginko"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔勝島〕100頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1979-yashio-kyokai-kettei",
        "name": "八潮の埋立地で、品川区と大田区の境界が決まる",
        "summary": "昭和54年3月、大井埠頭の埋立地（八潮）の、品川区と大田区の境界が決まった。",
        "description": "続資料編（一）の地名辞典による。埋立てに東京市が着手したのは昭和14年で、境界が決まるまでに40年がかかった。",
        "year": 1979,
        "yearEnd": null,
        "yearText": "昭和54年（1979年）3月",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1939-yashio-umetate-chakushu",
          "ev-1980-yashio-jukyo-hyoji"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔八潮〕100頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1980-yashio-jukyo-hyoji",
        "name": "「八潮」の住居表示が実施される",
        "summary": "昭和55年2月1日、大井埠頭の埋立地に「八潮」の住居表示が実施された。町名は公募で、511件の応募のなかから「八潮」が選ばれた。",
        "description": "続資料編（一）の地名辞典によれば、「八潮」は、古語で「多くの潮路」を意味する「八潮路」「八重潮路」から採られた。大井埠頭が多くの潮路の出発点として品川区の発展に役立つようにとの願いがこめられている。公募の時期は、この資料には書かれていない。",
        "year": 1980,
        "yearEnd": null,
        "yearText": "昭和55年（1980年）2月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "placename",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1979-yashio-kyokai-kettei",
          "ev-1982-higashi-yashio-kizoku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔八潮〕100頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1982-higashi-yashio-kizoku",
        "name": "13号埋立地の一部が品川区に帰属し、「東八潮」の町名がつく",
        "summary": "品川埠頭の沖合にある13号埋立地の一部が昭和57年10月15日に品川区へ帰属し、翌58年1月1日から「東八潮」と名づけられた。住居表示は2月1日から実施された。",
        "description": "続資料編（一）の地名辞典によれば、「東八潮」の名は、八潮地区の東側にあることからつけられた。",
        "year": 1982,
        "yearEnd": 1983,
        "yearText": "昭和57年（1982年）10月15日〜昭和58年（1983年）2月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "placename",
          "admin"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区の公園の台帳『しながわの公園』は、潮風公園（旧十三号地公園）が、昭和58年（1983年）6月1日付の告示により品川区に所在するとしている。区史の地名辞典が伝える、土地が品川区へ帰属した日（昭和57年10月15日）より後である。帰属とは別の手続きの告示なのかどうかは、確かめられていない。",
            "ref": "sgw-koen-daicho-r06",
            "locator": "47頁 1番「潮風公園」"
          }
        ],
        "relatedEvents": [
          "ev-1980-yashio-jukyo-hyoji",
          "ev-1974-shiokaze-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔東八潮〕100頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1903-shinagawa-shinbashi-densha",
        "name": "品川・新橋間に電車が走り始める",
        "summary": "明治36年8月22日、東京電車鉄道が品川・新橋間で電車の運転を始めた。八ッ山を起点に、運転車両は60台、1両の定員は40人だった。",
        "description": "区史によれば、東京馬車鉄道は明治33年10月に電気鉄道の敷設認可を受け、資本金を170万円から500万円に増やし、明治35年6月に東京電車鉄道と改称した。品川・新橋間は八ッ山・泉岳寺・札之辻・金杉橋・新橋で4区に分け、1区が2銭、2区以上は1区ごとに1銭を加えた。区史は『品川町史』下巻を引いて、この運賃の形は品川馬車鉄道のころと同じだったと記す。同年11月には新橋・上野間、翌37年3月には上野・浅草橋間が開通した。のちに三社が合併して東京鉄道となり、明治44年8月1日に東京市が買収して、市電の起源になった。",
        "year": 1903,
        "yearEnd": null,
        "yearText": "明治36年（1903年）8月22日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1889-shinagawa-basha-kaisha"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 4 交通機関の発達「市街電車の開通といわゆる「省線電車」の運転開始」231〜236頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1904-keihin-denki-yatsuyama",
        "name": "京浜電気鉄道が目黒川・八ッ山橋間を開通させる",
        "summary": "日露戦争が始まった明治37年5月8日、京浜電気鉄道の目黒川・八ッ山橋間が開通した。品川駅前まで延びたのは大正14年3月11日だった。",
        "description": "区史によれば、京浜電気鉄道の前身は明治31年3月に創立された大師電気鉄道で、明治32年11月には区域内にかかわる川崎・目黒川間の敷設が、明治35年11月29日には目黒川・八ッ山橋間の敷設が認可された。品川駅前までの延長は、『品川町史』下巻によれば大正14年3月11日である。区史は、品川を起点にした市街鉄道が発展したことと、東京・横浜間の中間にある区域が目黒川沿岸の近代産業と結びついて交通機関の発達に大きな役割を果たしたことをあわせて述べる。",
        "year": 1904,
        "yearEnd": null,
        "yearText": "明治37年（1904年）5月8日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1903-shinagawa-shinbashi-densha"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 4 交通機関の発達「市街電車の開通といわゆる「省線電車」の運転開始」231〜236頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1930-hoshi-seiyaku-sogi-keika",
        "name": "賃金の遅れから星製薬で争議が起こり、警察の仲立ちで覚書が結ばれる",
        "summary": "昭和5年4月16日、賃金の支払いが遅れていた星製薬で第1回の争議が起こった。5月29日に364人への解雇通知が出ると本格的な争議になり、6月22日に警察の仲立ちで解雇を認める覚書が結ばれた。",
        "description": "区史によれば、従業員1122人の星製薬は、昭和4年夏ごろから事業不振で賃金の支払いが滞っていた。争議団は工場に隣接する寄宿舎に本部を置き、6月3日には工場に入ろうとした争議団員を警察官が消防用ホースで阻み、投石などの衝突になって13人が検挙された。6月15日には応援に来た幹部ら約30人の演説をきっかけに35人が検束された。6月22日の覚書は、391人の解雇を認めること、解雇手当と見舞金として3万1000円を出すこと、賃金の分割払いや遅延をしないことなど8項目で、社員と会社の交渉は9月6日に分割払いで決着した。星製薬は昭和7年1月に破産の宣告を受け、同年12月に和議が成立せず、昭和8年1月に閉鎖した。区史は、滞納税金にからんで品川税務署員と大崎町助役らの汚職事件も起きたと記す。なお、別の節が内務省の労働運動年報を引いて数える「5月29日から69日間」の争議とは、数え方が異なる。",
        "year": 1930,
        "yearEnd": 1933,
        "yearText": "昭和5年（1930年）4月16日〜昭和8年（1933年）1月",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1930-hoshi-seiyaku-sogi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 5 輸出産業の発展と労働争議「星製薬労働争議」674〜677頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1933-gas-ryokin-nesage-undo",
        "name": "新市域の20区が、ガス料金の値下げを求めて連合する",
        "summary": "旧市域より高いガス料金に対し、昭和8年に品川区・荏原区を含む新市域20区の連合会ができた。運動は昭和11年11月の妥協で落ち着いた。",
        "description": "区史によれば、市郡併合のあと東京ガスは、旧市域を10熱単位につき1円99銭、新市域を2円18銭とする二本立ての料金を認めさせようとした。新市域では区会の議員を中心に値下げ運動が起こり、昭和8年に新市域20区の連合会ができて、同年7月に東京市長と市会議長へ陳情書を出した。昭和9年12月には、差額19銭のうち3銭をすぐに下げ、残り16銭を7年間で旧市域並みにする改訂案が仮調印された。昭和10年3月29日には連合委員会が東京ガス社長に要請を行い、品川区の値下げ委員会（5月3日）では、需要が旧市域並みに多い品川は他の19区と別に旧市内並みの料金を求めてはどうかという意見も出た。昭和11年11月、格差是正をすぐに10銭、その後1年4か月の間に9銭下げるという案が最終の妥協点となった。区史は、東京ガスの腰が重かった背景に、市が市郡併合と同時に道路占用料を引き上げたことがあったともいわれると記す。",
        "year": 1933,
        "yearEnd": 1936,
        "yearText": "昭和8年（1933年）〜昭和11年（1936年）11月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-first-kukai-senkyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 5 輸出産業の発展と労働争議「ガス料金値下げ運動」685〜692頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1935-ebara-seisakusho-sogi",
        "name": "荏原製作所で、組合を認めない会社と労働者の争議が起こる",
        "summary": "昭和10年3月6日、荏原製作所の従業員が要求を拒まれてストライキに入った。4月14日に解決したが、争議に加わった106人の解雇は取り消されず、26人だけが新規採用された。",
        "description": "区史によれば、総同盟東京鉄工組合の品川第二支部が1月28日に従業員大会を開き、翌29日に要求を工場長へ出した。会社は組合の介在を認めず、組合が品川警察署長に依頼した調停も拒んだ。ストライキに入った従業員に対し、会社は残った167人と新しく募集した臨時工を工場内に籠城させて作業を続け、争議団全員の懲戒解雇を3月20日と23日に通告した。4月5日に満洲国皇帝が来日するのを前に、警視庁などが交渉による解決を求め、4月12日からの2昼夜の交渉で、14日朝に争議団が遺憾の意を表し、要求書を撤回することなどを条件に解決した。会社が出した金一封は5万2000円だった。区史は、労働者にとってきわめて苛酷な条件だったと評している。",
        "year": 1935,
        "yearEnd": null,
        "yearText": "昭和10年（1935年）3月6日〜4月14日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の本文は争議を「六八日におよぶ」と記すが、本文の日付（3月6日にストライキ、4月14日に解決）で数えると約40日になる。年表では本文の日付を採り、日数は載せなかった。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 5 輸出産業の発展と労働争議「荏原製作所争議」677〜680頁"
          },
          {
            "claim": "同じ節の第134図の説明は、満洲国皇帝の入京を「昭和11年4月」とするが、本文は昭和10年4月5日としており、争議の年も昭和10年（『特高月報』昭和10年4月を典拠にしている）。年表では昭和10年とした。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 5 輸出産業の発展と労働争議「荏原製作所争議」677〜680頁"
          }
        ],
        "relatedEvents": ["ev-1930-hoshi-seiyaku-sogi-keika"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 5 輸出産業の発展と労働争議「荏原製作所争議」677〜680頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1936-dai19kai-sosenkyo",
        "name": "第19回総選挙で、品川・荏原の属する東京5区に無産派が躍進する",
        "summary": "昭和11年2月20日の第19回総選挙で、品川区・荏原区の属する東京5区は無産派が約4割を得票し、無産派の候補が全国最高点で当選した。",
        "description": "区史によれば、この選挙は両区が誕生して以来、はじめての総選挙だった。東京5区の無産派の得票は10万5999票（40.3％）、民政党は8万8546票（33.6％）、政友会は6万3129票（24％）だった。品川区の有権者は4万703人で棄権率は27.65％、荏原区は3万4316人で23.70％だった。当選したのは、全国最高点の加藤勘十（日本労働組合全国評議会）、麻生久（社会大衆党）、斯波貞吉（民政党）、牧野賤男（政友会）、伊藤武七郎（民政党）の5人で、前回1位だった政友会の三上英雄は落選した。区史は、東京5区の社会大衆党員は警視庁調べで品川67人・荏原142人など計460人しかいないのに5万余票を得たとして、この結果を、区民の反ファッショ的な気運と、都市の浮動票の動きの現れとみている。",
        "year": 1936,
        "yearEnd": null,
        "yearText": "昭和11年（1936年）2月20日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-first-kukai-senkyo"],
        "relatedPeople": ["pe-kato-kanju", "pe-aso-hisashi", "pe-shiba-teikichi", "pe-makino-shizuo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「第十九回総選挙の結果と無産派の進出」699〜702頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1936-kukai-giin-senkyo",
        "name": "区会議員選挙で、荏原区の民政党優位が崩れる",
        "summary": "昭和11年11月の区会議員選挙で、品川区は政友会の優勢が続いたが、荏原区は民政党の優位が崩れ、無産派と中立が議席を増やした。棄権は両区とも45％前後に達した。",
        "description": "区史によれば、品川区の議席は政友25、民政14、無産派3、中立2。荏原区は政友15、民政12、中立7、労農無産協議会4、社会大衆党2だった。荏原区での民政の退潮は、翌昭和12年3月の東京市議選挙にも続き、民政は4人が立候補して1人しか当選しなかった。品川区では無産派が乱立がたたって当選できず、市政革新同盟の候補が当選した。棄権率は総選挙・府会・区会・市会の順に、品川が27.7％、39.6％、45.8％、38.1％、荏原が23.7％、40％、44.7％、40.2％と推移した。区史は、4〜5か月に一度のように選挙が続いたことに加え、町会などを通じて棄権防止を訴えた官製の選挙粛正運動への批判が含まれていたとみる。",
        "year": 1936,
        "yearEnd": 1937,
        "yearText": "昭和11年（1936年）11月〜昭和12年（1937年）3月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1936-dai19kai-sosenkyo",
          "ev-1932-first-kukai-senkyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「二・二六事件後の各種選挙（ロ）昭和十一年の区会議員選挙」702〜704頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1937-dai20kai-sosenkyo",
        "name": "第20回総選挙で、東京5区の過半を無産派が占める",
        "summary": "昭和12年4月の第20回総選挙で、東京5区は社会大衆党2人と日本無産党1人が当選し、定数の過半を無産派が占めた。同年7月に日中戦争が始まると、この気運は戦争体制に押し流された。",
        "description": "区史によれば、当選したのは麻生久（社会大衆党）、加藤勘十（日本無産党）、斯波貞吉（民政党）、三輪寿壮（社会大衆党）、牧野賤男（政友会）の5人。東京5区の無産派の得票は9万4904票（42.5％）で、得票数は前回を1万票あまり下回った。棄権率は品川区が38.6％、荏原区が39.2％だった。区史は、無効票のなかに「軍部亡国」「軍部内閣打倒」と書かれたものが12票あったという品川警察署長の報告を引き、政治・政党への不信が広がっていたことを示すとみる。昭和12年7月の日中戦争の開始で国民の反ファッショ的な気運は押し流され、社会大衆党は戦争協力に踏み切り、日本無産党は同年12月に結社を禁止された。",
        "year": 1937,
        "yearEnd": null,
        "yearText": "昭和12年（1937年）4月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1936-dai19kai-sosenkyo",
          "ev-1936-kukai-giin-senkyo"
        ],
        "relatedPeople": ["pe-kato-kanju", "pe-aso-hisashi", "pe-shiba-teikichi", "pe-makino-shizuo", "pe-miwa-juso"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「二・二六事件後の各種選挙（ハ）昭和十二年の第二〇回総選挙」704〜705頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1874-shinagawa-gakko-ninka",
        "name": "寺子屋塾が認可され、公立小学品川学校になる",
        "summary": "明治6年に歩行新宿で数学を教える寺子屋塾が始まり、明治7年2月20日、東京府が公立の「第六番公立小学品川学校」として認可した。のちの品川小学校にあたる。",
        "description": "区史によれば、25歳の都築幾三郎が明治6年6月に歩行新宿の禅福寺を借りて塾を開き、すぐに法禅寺へ移って門弟60人あまりを教えた。当時の戸長はこれを公立学校にしようと東京府に願い出て、明治7年2月20日に認可を受けた。校長は都築が引き継ぎ、生徒は81人、教室は28坪と35坪の2棟を借料8円で借りて使った。生徒が増えて手狭になったため、明治10年に御殿山の土地に新校舎を建てて移り、隣の子爵邸の土地を無償で借りて使った。明治11年の生徒は男子68人・女子59人の計127人だった。経営は苦しく、明治7年から12年の間に約430円の赤字が出て、北品川宿の共有地有志の寄付金から支払ったという。",
        "year": 1874,
        "yearEnd": null,
        "yearText": "明治7年（1874年）2月20日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、認可の日を明治7年3月20日とし、名称を「第二中学区第六番公立小学品川学校」と書く。区史の2月20日と1か月ずれている。",
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "relatedEvents": ["ev-1889-shinagawa-basha-kaisha"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-2de8c135d9"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 9 明治前期の教育「品川小学校」156〜158頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1900-shogakkorei-kaisei-koto-ka",
        "name": "小学校令の改正を受け、大井・鮫浜小学校が高等科を置き、平塚高等小学校ができる",
        "summary": "明治33年の小学校令の改正を受け、区域の尋常小学校のうち大井・鮫浜の2校が高等科を置いた。荏原では平塚村に平塚高等小学校ができた。",
        "description": "区史によれば、明治19年の小学校令で義務制が示され、23年の新小学校令で強められたとき、区域では品川・城南の2校だけが高等科を置き、大井・大崎・荏原の各校は尋常科だけだった。区史はその理由を、町場にある品川の2校には高い教育を求める父兄が多く財政の裏付けもあったのに対し、ほかの3地区は農村で人口が少なく、尋常科の充実に力を注いだためとみる。明治33年に義務教育制度の整備を主眼とする3度目の改正があり、大井・鮫浜の2校が尋常高等小学校になった。大崎では第二日野尋常高等小学校を設け、明治34年に高等科を置いた。荏原では、京陽・延山・杜松の各尋常小学校の卒業生を受け入れる平塚高等小学校が、平塚村のほぼ中央に置かれた。小さな学校ごとに高等科を置く経費が重かったためで、この学校は大正14年に廃校になった。",
        "year": 1900,
        "yearEnd": 1903,
        "yearText": "明治33年（1900年）〜明治36年（1903年）",
        "era": "meiji",
        "areas": [
          "oi",
          "osaki",
          "ebara"
        ],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1874-shinagawa-gakko-ninka"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 7 明治後期の教育「小学校の整備と発展」279〜282頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1908-tokai-shogakko-kaiko",
        "name": "東海尋常高等小学校が、品川・城南小学校の高等科を集めて開校する",
        "summary": "児童の急増で教室が足りなくなり、明治41年、北品川宿御殿山に東海尋常高等小学校が開校した。生徒は604人、敷地は約4000坪で、府下でいちばん近代的な学校といわれた。",
        "description": "区史によれば、品川・城南の両小学校は生徒が明治30年の482人・452人から40年には794人・871人へほぼ倍増し、品川小学校は明治39年に元ガラス工場、40年に元税務署跡を借りるなどして凌いでいた。解決策として、高等科を主体とする学校を1校つくる計画が立てられ、旧明治ゴムの土地（御殿山281）に東海小学校ができた。2校の高等科全部と、尋常科4年以下の一部を収容し、尋常科451人、高等科153人の計604人、職員15人、13学級で始まった。同じころ大井小学校でも生徒が明治30年の142人から41年の562人に増え、二部授業が行われて、教室不足は明治43年の新校舎の落成まで続いた。",
        "year": 1908,
        "yearEnd": null,
        "yearText": "明治41年（1908年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1874-shinagawa-gakko-ninka",
          "ev-1900-shogakkorei-kaisei-koto-ka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 7 明治後期の教育「小学校の整備と発展」279〜282頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1927-kinyu-kyoko-toritsuke",
        "name": "金融恐慌で、区域の銀行支店に取付けの列ができる",
        "summary": "昭和2年3月から4月、金融恐慌で東京とその周辺の銀行に取付け騒ぎが起こり、品川・大崎・大井の銀行支店もほとんどが多かれ少なかれ取付けにあった。大井町では休業した銀行は1行もなかった。",
        "description": "区史によれば、当時の品川町には三菱銀行・日本昼夜銀行・東京貯蓄銀行の支店、大崎町には古河銀行・安田貯蓄銀行・川崎貯蓄銀行などの支店、大井町には安田貯蓄銀行・川崎貯蓄銀行・川崎第百銀行の支店があった。4月21日には一流銀行まで含むすべての銀行で取付けの長い列ができ、22日に政府は20日間の支払延期の緊急勅令を公布した。区史は『大井町史』を引いて、大井町の銀行から休業した銀行は出なかったと記し、品川・大崎・荏原の各町も同様だったとみている。続いて昭和5年の金解禁は世界恐慌の影響を受け、失業者が増えた。",
        "year": 1927,
        "yearEnd": null,
        "yearText": "昭和2年（1927年）3月〜4月22日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1931-daiichi-ginko-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 4 昭和恐慌下の世相「失業者の増大」633〜635頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1929-nichiyo-rodosha-toroku",
        "name": "昭和恐慌のなかで、区域の職業紹介所が日傭労働者の登録を始める",
        "summary": "昭和4年11月に大崎町、12月に品川、昭和6年末に大井の職業紹介所が日傭労働者の登録を始めた。登録は昭和7年が頂点で、昭和9年末の4か所の登録者は1064人だった。",
        "description": "区史によれば、大崎町立職業紹介所では昭和4年11月27日に185人、品川では12月8日に59人、大井では昭和6年末に260人が登録された。登録は方面委員や警察署長の調査証明にもとづき、生活状態や素行、場合によっては思想傾向まで調べられた。品川職業紹介所の登録者は昭和7年に346人で頂点となり、同年のあぶれは延べ4万4509日に上った。昭和9年末の五反田・品川・大井・中延（旧荏原）の4か所の登録者1064人のうち、30代・40代が7割あまりを占め、346人（32.5％）が朝鮮人だった。就労先は東京市や東京府の土木工事が中心で、日給は2〜3円、月収は46円ほどと見積もられ、失業保険も健康保険もなかった。",
        "year": 1929,
        "yearEnd": 1934,
        "yearText": "昭和4年（1929年）11月〜昭和9年（1934年）",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1927-kinyu-kyoko-toritsuke"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 4 昭和恐慌下の世相「日傭労働者の登録」637〜641頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1938-chokai-seibi",
        "name": "東京市が町会の整備に乗り出し、「東京市町会基準」を定める",
        "summary": "昭和13年4月、東京市は町会を行政の下部機構にするため整備に乗り出し、4月17日に「東京市町会基準」を出した。荏原区は35区のなかでもっとも反対が強かった。",
        "description": "区史によれば、日中戦争の開始後、内務省は区長を中心にした町会・隣組の構想を示したが、品川・荏原の町会は会員数が50人以下から2000人以上まで幅があり、区域も町・丁目と一致していなかった。昭和10〜11年の調べによれば、品川・荏原の両区とも、1丁目の一部だけを区域にする町会が多かった。市の「町会基準」は、名称に地名と町会であることを示す字句を使うこと、区域を町（丁目）単位にすること、数戸ずつの細分組織（隣組）をつくることを求め、5月には規約準則も示した。区史は、これは町会の官製化をねらったものだったとみる。荏原区は東京35区のうちでもっともこの事業に反対が強く、洗足自治会の会長が町会は命令伝達機関にすぎないとして反対の意見を述べた。",
        "year": 1938,
        "yearEnd": null,
        "yearText": "昭和13年（1938年）4月17日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1935-chonaikai-sotsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「両区の町会の状況と東京市の町会整備」715〜719頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1871-koseki-ho-jinshin-koseki",
        "name": "戸籍法が公布され、区域の戸籍も壬申戸籍に改まる",
        "summary": "明治4年4月5日に戸籍法が公布され、武家地・町地・社寺地の別を廃した戸籍が明治5年に整った（壬申戸籍）。区域では、その前の明治3年に品川県の命で戸籍が作られていた。",
        "description": "区史によれば、新しい戸籍法は市街・農村を問わず、武家地・社寺地などの区別を廃して区を設け、戸長・副戸長を任命制の官吏として戸数・人員・生死・出入を扱わせた。東京府は明治4年11月の県治条令で府下を6大区に分け、97の小区を置いた。明治5年の壬申戸籍はこの戸長が作る全国統一の戸籍で、士族も町人も居住地を主にして1つの戸籍簿に載った。区内では明治3年に品川県の命で戸籍が作られ、これは京都府の例にならって産業・田畑・山林・船・牛馬の数を上欄に記したが、壬申戸籍ではこの上欄が取り除かれ、純粋な戸籍簿になったと区史はいう。",
        "year": 1871,
        "yearEnd": 1872,
        "yearText": "明治4年（1871年）4月5日〜明治5年（1872年）",
        "era": "meiji",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1869-shinagawa-ken-setchi",
          "ev-1873-daiku-shoku-seido"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 2 明治維新と品川「戸籍法の制定」29〜31頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1871-ujiko-mamorifuda",
        "name": "氏子守札の制度が始まり、2年ほどで廃止される",
        "summary": "明治4年7月、寺院に代わって神社が氏子を把握する氏子守札の制が始まった。急な政策への不満や戸籍法の施行で後退し、明治6年に廃止された。",
        "description": "区史によれば、新政府は祭政一致をうたって神仏分離を進め、江戸時代に寺院が持っていた人別帳の役目を、神社と氏子の結びつきに置きかえようとした。しかし政策があまりに急だったうえ、施政者の中にも時代錯誤だと考える者がおり、国民の不満や仏教側の反撃もあって、明治4年8月に神祇官は神祇省となり、5年3月には教部省に改められた。氏子守札も戸籍法の施行で見合わせの指令が出て、明治6年に廃止された。それでも氏子と神社の結びつきは村人のなかに強く残り、のちの土産神尊崇につながったと区史は述べる。なお東京府文書に明治5年の「氏子調」があり、区内の例では、北品川宿の郷社・北品川神社の氏子は1260戸、5470人と記されている。",
        "year": 1871,
        "yearEnd": 1873,
        "yearText": "明治4年（1871年）7月〜明治6年（1873年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1871-koseki-ho-jinshin-koseki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 2 明治維新と品川「氏子守札」32〜35頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1875-kita-shinagawa-soudai",
        "name": "北品川宿で総代が選挙され、宿の事務を引き受ける",
        "summary": "明治8年12月、北品川宿の総代が改選された。住民が集会で信頼できる2人を選び、任期は3年、租税や力役の割当、神社・橋・用水の修理、貧しい人の救済や子弟の教育まで受け持った。",
        "description": "区史によれば、大区・小区制では最小単位の小区の戸長が官選で、上からの命令を伝え、願いや届けに奥書をするだけの役だった。宿や村の日々の事務と住民の利害を代表したのは、戸長の下に置かれた総代である。明治8年12月の北品川宿の総代の改選では、宿の総小前が連印して区長に証書を届け出た。『品川町史』下巻の引用によれば、総代の職務は租税・力役の割合や宿入用金の出し入れに立ち会うこと、神社・道橋・用水の修繕、鰥寡の救助、子弟の教育、風俗の善悪にまで及んだ。区史は、従来の村役人の仕事をほぼそのまま引き受けるもので、総代こそ本当の村の代表だったとみる。官治の方針を押しつける区長と戸長の幾重もの機関のために日常の事務はかえって繁雑になり、地方制度の改正と民会の設置が避けられなくなった。",
        "year": 1875,
        "yearEnd": null,
        "yearText": "明治8年（1875年）12月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1873-daiku-shoku-seido"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 3 明治政府の諸政策と地方制度「大区・小区制の矛盾」45〜46頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1876-chiso-kaisei",
        "name": "関東で地租改正が本格化し、区域の村々の等級が決まる",
        "summary": "東京府を含む関東は地租改正の着手が遅れ、明治9年3月3日に「関東八州地租改正着手の順序」が出された。区域の村々の等級づけは明治11年5月の第七大区五小区の組合村の例が残る。",
        "description": "区史によれば、地租改正は耕地・市街地・山林・原野の順に進み、東京・大阪は明治7年後半、京都は8年後半に着手した。関東は徳川氏の直轄で税が安く、改正で負担が増えるおそれがあったため後回しにされた。丈量検査から等級決定、収穫調査へと進み、等級は国から郡、区、村と順に決め、区長・総代・戸長・地主総代らの投票や老農の審議も用いた。区域の個別の過程は史料の制約で明らかにできないとしたうえで、東京府第七大区五小区の10か村では組合村が結成され、中等の桐ヶ谷村が模範村になって、その村を基準に組合内の等級が決められた。明治11年5月の各村の等級は、田方も畑方も目黒川沿いの村々が上位を占めた。",
        "year": 1876,
        "yearEnd": 1878,
        "yearText": "明治9年（1876年）3月3日〜明治11年（1878年）5月",
        "era": "meiji",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1873-daiku-shoku-seido"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 4 明治前期の農業「地租改正の実施」75〜78頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1936-yushutsu-denkyu-saikoki",
        "name": "輸出電球の数量が昭和11〜12年に最高記録となり、その後は戦時統制で衰える",
        "summary": "豆電球などの輸出電球は品川・荏原の代表的な産業で、昭和9〜10年の輸出減のあと、昭和11・12年に輸出数量が最高記録となった。昭和12年を頂点に衰え、昭和14年には電球に銅の使用制限が及んだ。",
        "description": "区史によれば、豆電球は生産が簡単で小資本ですむため、明治末から大正初めに芝区や品川・大井・大崎で零細業者が相次いで生まれた。第一次大戦で米国やロシアから注文が殺到し、輸出産業になった。昭和元年に3040万個・300万円未満だった輸出は急増し、昭和9〜10年には米国のダンピング法の適用やドイツの輸入割当制などで一時減って、硝子工場の窯の火が相次いで落とされた。その後、輸出品取締規則による強制検査、対英輸出協定、電球工業組合による統制などの対策が効き、昭和11・12年の輸出数量は最高記録を示した（金額はそれほど伸びなかった）。昭和10年には、東京市の電球製造業者の組合248業者のうち153業者（6割）が品川区・荏原区にあった。しかし昭和12年を頂点に輸出は下り坂となり、組合の豆球は11年から12年に生産個数・金額がほぼ半減した。昭和14年5月には電球に銅使用制限令が実施されて口金の真鍮が使えなくなり、昭和16年の計画輸出は植民地向けの1200万個にとどまって、発展期の組合の輸出個数の20分の1になった。",
        "year": 1936,
        "yearEnd": 1937,
        "yearText": "昭和11年（1936年）〜昭和12年（1937年）",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 5 輸出産業の発展と労働争議「輸出電球工業の発展」665〜671頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1945-minkan-kumiai-ketsusei",
        "name": "敗戦後、区域の工場で労働組合が次々に結成される",
        "summary": "昭和20年11月の品川製作所を皮切りに、翌21年1月から5月にかけて明電舎・いすゞ自動車・日本光学・日本ペイントなどに組合ができた。21年1月14日の明電舎労働組合の結成大会は、ラジオで放送された。",
        "description": "区史によれば、敗戦から昭和24年までに区域の工場や役所で結成された組合は、昭和20年11月1日の全国金属東京地方本部品川製作所支部が最初で、21年1月に明電舎・品川区役所・荏原区役所・いすゞ自動車・松下電器、2月に日本ペイント・日本光学、3月に寺岡製作所、4月に日本気化器、5月に芝運送・品川燃料と続いた。区史は、21年1月から5月が結成の最盛期で、食糧難による生活不安と民主化の波が重なった時期だったとみる。明電舎では、敗戦直後に品川工場の労働者が蒲田区の工場へ相談に行き、戦前の弾圧の記憶からひそかに準備した。結成大会は1月14日に品川工場で開かれ、組合の承認、最低賃金、経営への参与など7項目の要求を社長に出し、組合は即座に承認された。大会では戦時中の資材の行方不明事件も追及され、重役の多くが辞めることになった。",
        "year": 1945,
        "yearEnd": 1946,
        "yearText": "昭和20年（1945年）11月〜昭和21年（1946年）5月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編（二）戦災復興期の品川 7 民主勢力の抬頭「民間労働組合の結成」876〜882頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1731-kasukego-shitei",
        "name": "大通行に備えて、品川宿に加助郷21か村が指定される",
        "summary": "享保16年、品川宿は大通行のとき定助郷だけでは足りないと訴え、代官の役所が遠近を調べて加助郷21か村を指定した。寛政元年に2村が内藤新宿の助郷に移り、19か村になった。",
        "description": "区史によれば、加助郷は特別の大通行で宿と定助郷の人馬が足りないとき、宿と助郷があらかじめ願い出て、道中奉行の証文をもらって人馬を触れ当てられる村々である。品川宿の加助郷は橘樹郡や豊島郡の村々で、遠い村は宿から5里に及んだ。人馬触の伝達の便から4組に分かれ、初めの2組10か村を遠在加助郷、あとの2組9か村を江戸組加助郷と呼んだ。寛政元年に豊島郡の代々木村と角筈村が甲州道中の内藤新宿の助郷に指定されたため、その後は19か村になり、助郷高は表の合計で3039石になった。定助郷の大部分は2里以内で、近いものは2キロ弱だったのに比べ、加助郷は多くが2里以上あった。区史は、定助郷を補うものに、年季つきで指定される増助郷と、まったく臨時に指定される当分助郷もあったと説明する。",
        "year": 1731,
        "yearEnd": null,
        "yearText": "享保16年（1731年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の本文は19か村の助郷高を「三、〇三九名」と書くが、村名を挙げた表の高の合計（1578＋705＋383＋373）は3039石になる。単位は石の誤記とみて、石で載せた。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷と当分助郷」655〜660頁"
          }
        ],
        "relatedEvents": ["ev-1694-sukego"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷と当分助郷」655〜660頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1745-masu-sukego",
        "name": "日光門主の下向のため、世田谷の村々に増助郷が臨時に指定される",
        "summary": "延享2年5月、日光門主の下向で人馬が足りなくなり、道中奉行が15か村に増助郷を指定した。同年10月の勅使らの下向では、さらに16か村が加わった。",
        "description": "区史によれば、5月に指定された15か村のうち、谷町・市兵衛町・上渋谷村・穏田村・原宿村の5か村は以前に加助郷に指定されたところだった。野沢村以下の10か村は、甲州道中の高井戸宿の助郷だったが、品川宿の近くに助郷でない村がなかったため、臨時に指定された。この10村は今の世田谷区内にある。区史は、門主の通行中に限る指定なので、本来は当分助郷というべきものだったとみる。10月には、将軍家重の継統の祝儀のために下向した勅使・公家と、その謝礼のために上京する将軍の名代の通行のために、増助郷が指定された。前の15か町村のほかに、宮益町・若林村・松原村など16か村が加わり、その大部分は今の世田谷区内である。",
        "year": 1745,
        "yearEnd": null,
        "yearText": "延享2年（1745年）5月・10月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1731-kasukego-shitei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷と当分助郷」655〜660頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1854-perry-tobun-sukego",
        "name": "ペリーの再来で、四宿が当分助郷を許され、艦隊が去ると村が拒む",
        "summary": "安政元年正月、ペリーの再来航で江戸と浦賀の間の往来が増え、品川・川崎・神奈川・保土ヶ谷の四宿が共同して当分助郷を願い出て許された。3月に米艦が去ると、村々は人馬の触れ当てを拒んだ。",
        "description": "区史によれば、日米和親条約の交渉のために役人が江戸と浦賀を頻繁に行き来した。四宿が願い出て当分助郷が許されたが、3月に米艦が退去すると、当分助郷の村々は人馬の触れ当てを拒むようになった。そこで宿は道中奉行へ、継続を認めてほしいと願書を出した。願書は、異国船はまだ下田に碇泊していて往復が絶えず、三浦半島を警備する彦根・川越・熊本・萩の諸藩の人馬や、藩が国許から家来や武器を呼び寄せる輸送もおびただしく、定助郷の負担が重く困窮していると訴えた。何度も願い出たが、許可されなかったようだと区史は記す。",
        "year": 1854,
        "yearEnd": null,
        "yearText": "安政元年（1854年）1月〜3月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1745-masu-sukego"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷と当分助郷」655〜660頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1861-wakamiya-kasukego",
        "name": "和宮の降嫁で、品川宿の役人が当分助郷を訴えるが、加助郷が人馬を出す",
        "summary": "文久元年10月、皇妹和宮が将軍家茂に降嫁するため中山道を下向した。東海道も公家衆や御用物がおびただしく、品川宿の年寄らが当分助郷を訴えたが、新たな指定はなく、加助郷に人馬を出させた。",
        "description": "区史によれば、品川宿から蒲原宿まで、助郷のない箱根宿を除く14宿の役人惣代として、組合宿の取締役だった品川宿の年寄忠次郎ら4名が道中奉行所へ訴え出た。奉行所は新しい当分助郷を指定せず、加助郷に人馬を出させたため、区史はこれを「加助郷の当分助郷」という言いかたをしたと記す。このとき加助郷と、宿・定助郷との間に紛議が起こったと区史は述べる。",
        "year": 1861,
        "yearEnd": null,
        "yearText": "文久元年（1861年）10月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1854-perry-tobun-sukego",
          "ev-1731-kasukego-shitei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷と当分助郷」655〜660頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1863-sanshuku-sukego-gansho",
        "name": "品川・川崎・神奈川の三宿と助郷が、横浜御用の過役の免除を願い出る",
        "summary": "文久3年11月、品川・川崎・神奈川の三宿の役人と助郷惣代が、横浜への継立の過重な負担に耐えられず、今年かぎりで役を休みたいと道中奉行に願い出た。",
        "description": "区史が引く願書の大要によれば、嘉永6年・安政元年のペリー来航時に当分助郷が命じられたが、期限が切れて免除されたのち、神奈川開港で往来がますます増えた。横浜への継立は、文久元年の1年間で一宿あたり人足に直して4万人余、翌年は7万人余、文久3年7月から10月までの4か月では、人足2万8000人と馬1200疋余に達した。御用で休泊する武士の宿泊料の不足を補う足銭は、1年に200〜300両になった。助郷人馬は昔は年に5〜6万人だったが、近年は宿並で14〜15万人になり、三宿はそのほかに無賃の継立が10万人余あると訴えている。願書は、貿易御用や海防の費用を武蔵・相模の29郡の高割にしてほしいと文久元年4月から願ってきたが、沙汰がないとし、宿も助郷も日夜役に追われて農の季節を逃し、食料にも事欠くので、継立と無賃の休泊を免除してほしいと述べた。区史は、横暴な旗本の無銭の休泊など、宿駅制度の崩壊が近いことを示すとみる。",
        "year": 1863,
        "yearEnd": null,
        "yearText": "文久3年（1863年）11月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1861-wakamiya-kasukego"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「幕末の助郷」677〜682頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1864-gojusantsugi-domei",
        "name": "長州征伐を前に、東海道五十三宿が同盟して継立の軽減を願い出る",
        "summary": "元治元年8月28日、将軍の進発が伝えられると、品川から大津までの東海道五十三宿が同盟し、品川宿の問屋らを惣代に、道中奉行へ継立人馬の軽減などを願い出た。",
        "description": "区史によれば、願書は、御上洛の経費の借財や支払い残金が整理できないまま、軍用の器械や供奉の人数が加わる継立は、宿も助郷も逃げ去るしかなく、人馬を先般より減らすか別の方法を講じてほしいと述べた。9月には、組合宿の取締役だった南品川宿の年寄山本伴蔵が、品川宿は定助郷1万7000石と加助郷3000石の合わせて2万石で、100石に5人の割なら1000人が限度だが、御上洛のときは人足2〜3千人・馬2〜3百疋が必要な日もあったと訴えた。人馬を雇う金もなく、宿役人は昼夜の割り振りに追われ、横暴な武士に打たれて逃げ散ることもあるという。10月、幕府は500石以上の蔵米取・知行取には馬を与えず、病人馬の雇い賃は元賃銭の5倍を払うことなどを触れ出して応えようとした。区史は、人馬の制限や賃銭の増額では矛盾を抑えきれず、やがて幕府も倒れ、宿駅制度も廃止されると記す。",
        "year": 1864,
        "yearEnd": null,
        "yearText": "元治元年（1864年）8月28日〜10月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1863-sanshuku-sukego-gansho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「幕末の助郷」677〜682頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1867-tobun-sukego-negai-taisei",
        "name": "品川宿と定助郷が当分助郷の指定を願うが、大政奉還で沙汰がないまま終わる",
        "summary": "慶応3年10月、横浜開港や京都警衛で大名・旗本の通行が増え、品川宿と定助郷は当分助郷の指定を代官所へ願い出たが、同月の大政奉還の願いで幕府はそれどころではなく、そのままになった。",
        "description": "区史によれば、幕末には、横浜が開港場として江戸との往復が頻繁になり、尊王攘夷運動の激化で京都警衛の問題も起きて、東海道の諸大名・旗本の通行がおびただしく増えた。従来の宿の人馬と定助郷の人馬では応じきれず、品川宿と定助郷は、慶応3年10月に当分助郷の指定を代官所へ願い出た。その月には将軍慶喜が大政奉還を願い出ており、願いはそのままになった。区史は、こうして品川宿の助郷には大きな変動がないまま経過したが、宿と助郷の間にはつねに利害の衝突があり、紛争が生じたと記す。",
        "year": 1867,
        "yearEnd": null,
        "yearText": "慶応3年（1867年）10月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1864-gojusantsugi-domei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷と当分助郷」655〜660頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1754-oiwai-mochi-tsugitate",
        "name": "京都御所へ送る祝儀餅の荷73箇が、江戸から宿継ぎされる",
        "summary": "宝暦4年12月、幕府が京都御所へ送る祝儀餅など荷73箇と御状箱が、江戸の大伝馬町・南伝馬町から宿ごとに継ぎ立てられた。伝馬町は人足420人を出し、先触で先々の宿に人足の用意を触れた。",
        "description": "区史によれば、幕府の御用物と御状箱は老中の証文を添えて送られ、受け取りの記録（受取書）と先触で、時刻や数を確かめながら宿を継いだ。宝暦4年11月に祝儀餅を京都へ送るときは、大伝馬町と南伝馬町が人足420人を半分ずつ出し、当番の名主の馬込勘解由が裃で人足を連れて竜の口の畳蔵前へ行き、荷物73箇と御状箱を受け取った。それより前に、伝馬町は先々の宿に、人足の用意を求める先触を出した。品川宿は江戸を出て最初の宿で、先触は「品川から京都まで宿次問屋衆中」に宛てて出された。御状箱は遅れるとその宿が調べられ、罰せられたので、各宿は最も気を遣った。宝暦9年には、荷の枠のほぞが抜けているのを品川宿が見つけて伝馬町へ報告したが、道中奉行所へ訴え出なかったとして、伝馬役の馬込勘解由が過料5貫文の罰を受けた。",
        "year": 1754,
        "yearEnd": null,
        "yearText": "宝暦4年（1754年）11月〜12月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1843-ojobako-otsugisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「御状箱と御用物」705〜710頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1822-rokugo-mansui-jobako",
        "name": "六郷川の満水で御状箱の継立が1日遅れ、品川宿が道中奉行所へ届け出る",
        "summary": "文政5年5月、目付から浦賀奉行に宛てた御状箱を品川宿が継ぎ立てたが、六郷川が満水で止宿になり、翌日の渡舟まで遅れた。品川宿は道中奉行所へ、名主は代官所へ、事情を書面で届けた。",
        "description": "区史によれば、御状箱は川留で遅れても、いちいち報告する決まりだった。文政5年5月13日の午後4時ごろ、目付から相州浦賀奉行へ宛てた油紙包の御状箱1つを大伝馬町から受け取ってすぐに継ぎ立てたが、六郷川の満水で人馬が留められ、止宿となった。翌14日の未明から瀬踏みをさせ、午前11時過ぎにようやく渡舟できた。浦賀奉行にも添書をつけて継ぎ立て、品川宿の御状箱御継所の利田吉左衛門が道中奉行所へ、名主の吉左衛門が代官所へ、この旨を届けた。区史は、書付が「御止宿」「御渡舟」と敬語を使うことから、御状箱がいかに大事に扱われたかが分かると述べる。",
        "year": 1822,
        "yearEnd": null,
        "yearText": "文政5年（1822年）5月13日〜14日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "water"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史が引く届書は、止宿になった時刻を「辰上刻」とし、現代の時刻に直して「午後七時ごろ」と添える。辰は朝8時前後の刻にあたり、午後7時とは合わない。年表では時刻を載せず、受け取りを「午後4時ごろ」、止留めを「同日」、渡舟を翌14日の午前11時過ぎとした。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「御状箱と御用物」705〜710頁"
          }
        ],
        "relatedEvents": [
          "ev-1843-ojobako-otsugisho",
          "ev-1754-oiwai-mochi-tsugitate"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「御状箱と御用物」705〜710頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1856-owari-kokobito-tsumesho",
        "name": "尾張家の御小人目付の詰所が、南品川宿四町目に設けられる",
        "summary": "安政3年、尾張家が国許から差し下す御状箱・御用物に付き添っていた七里役所詰合の者を廃し、品川宿から府内まで御小人目付を付き添わせることにして、南品川宿四町目に詰所を置いた。",
        "description": "区史によれば、尾張家は文政5年に七里飛脚を廃して状箱も宿次にしたとされ、『品川町史』は天保14年に復活したと伝えるが、区史はその引用から復活を確認できないとする。安政3年の文書には、これまで七里御役所詰合の者が付き添っていたのをやめ、今後は御小人目付を付き添わせ、南品川宿四町目に詰所を設けて常駐させるとあり、七里役所は安政3年まであったことが明らかになる。区史は、天保に復活したのではなく、御状箱・御用物に付き添う者が駐在していたものと考える。詰所ができると、御小人目付が通行するときは不礼のないよう、地借・店借の末々の者にまで申し渡された。区史は、南品川宿の人々には迷惑千万だったろうと述べる。",
        "year": 1856,
        "yearEnd": null,
        "yearText": "安政3年（1856年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "『品川町史』は、尾張家の七里飛脚が文政5年に廃止されたのち、天保14年に復活したと伝える。区史はその引用文では復活を確認できず、安政3年まで七里役所があったことから、復活ではなく付き添いの駐在員がいたものと考える。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「大名飛脚」719〜724頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「大名飛脚」719〜724頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1849-daimyo-hikyaku-gansho",
        "name": "大名飛脚が追増賃銭を払わず、品川から箱根の十宿が訴え出る",
        "summary": "嘉永2年、品川宿から箱根宿までの十宿の役人が、鳥取・岡山・高知の諸家と島津家の飛脚が追増賃銭を払わず、馬を無理に急がせると訴え出た。翌年には、並の飛脚の早追い・夜通しの増加も訴えた。",
        "description": "区史によれば、夜通しや早追いで継ぎ立てる飛脚には増賃銭を払う決まりがあり、文政7年11月に道中奉行から江戸出口の四宿へ通達された。御定賃銭が本馬200文・軽尻148文・人足100文の場合の例では、夜通し継で本馬300文・軽尻200文・人足200文、夜の早追い継で本馬400文・軽尻300文・人足248文となる。当時は96文を100文と呼ぶ九六法が常態だった。しかし、天保6年に品川宿が書き上げたところでは、島津・池田（鳥取）・浅野・毛利の飛脚に権威がましいものがあったという。嘉永2年、品川から箱根までの十宿の役人は、松平喬松磨（鳥取の池田氏）・松平内蔵頭（岡山の池田氏）・松平土佐守（高知の山内氏）・松平大隅守（島津氏）の家の飛脚が、追増賃銭を払わず、険しい小田原・箱根でも平地同様に馬を急がせ、宿で余分の賃銭を与えてようやく継ぎ立てていると取締掛へ訴えた。翌年には、早駈け・夜通し継が増えて潰れ馬がおびただしく出ているとも訴えた。",
        "year": 1849,
        "yearEnd": 1850,
        "yearText": "嘉永2年（1849年）〜嘉永3年（1850年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「大名飛脚」719〜724頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1841-meshimori-ryokin-neage",
        "name": "天保の改革のころ、食売旅籠屋が旅籠代を5割値上げし、慶応3年にも改める",
        "summary": "天保12年8月、貨幣の改鋳で価値が下がり遊客も減ったため、食売旅籠屋は物日などの出費をやめる代わりに、酒食旅籠代を5割値上げした。文久3年と慶応3年1月にも値上げを定めた。",
        "description": "区史によれば、天保12年8月、食売旅籠屋は物日・節句仕舞・惣花などと称して旅人に出費をかけることをやめ、酒食旅籠代を銀10匁から金1分に、金2朱から3朱にと、5割引き上げることを決めた。文久3年には将軍の上洛などで支出が増え、旅籠代を順次値上げし、慶応3年正月にはさらに増額を取り決めた。慶応の取り決めは、間広旅籠屋の食売女1人が銀13匁から20匁、10匁から15匁、無部屋の女が10匁から12匁などで、小間旅籠屋は銭800文・700文が金2朱と銭200文に、揚女600文が金2朱になった。旅人1人あたり、間広旅籠屋は銀1匁、小間旅籠屋は銭72文の宿引料を水茶屋へ渡すことも決めた。区史は、品川宿は一般の旅行者の休泊が少なく、江戸の人びとの遊興で成り立っていたので、食売旅籠屋の盛衰が宿の財政に大きく響いたと述べる。",
        "year": 1841,
        "yearEnd": 1867,
        "yearText": "天保12年（1841年）8月〜慶応3年（1867年）1月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「天保十年の収支勘定」789〜800頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1862-kasukego-hanryo-gansho",
        "name": "和宮の下向で長期の当分助郷を命じられた加助郷10か村が、負担の軽減を願い出る",
        "summary": "文久2年6月、品川宿の加助郷のうち橘樹郡の10か村が、和宮の下向で課された当分助郷の負担にたえかね、人馬の軽減を道中奉行所に訴え出た。宿と定助郷は、加助郷の勤め不足を指摘して反論した。",
        "description": "区史によれば、和宮の下向のとき、品川宿の加助郷19か村は、通常の当分助郷の3日間ではなく、定助郷と同様に助郷高に応じて勤めるよう命じられ、期間は免除の指令があるまで延びた。江戸組9か村は金銭の契約で済ませたが、在方の橘樹郡10か村（上作延・久地・諏訪河原・北見方・梶ケ谷・末長・久本・馬絹・下作延・下菅生）には日々の人馬が割り当てられた。10か村は、川崎宿と比べて品川宿の人足の立高が多く、文久元年12月13日から16日の4日間では人足が合計9250人も品川宿に多かったとして軽減を求めた。また、品川宿まで4里半から6里半と遠く、六郷川の渡しもあるため、1日の役に2夜も3夜もかかり、農事がはかどらないと訴えた。これに対し、問屋の安之助と定助郷62か村の惣代は、定助郷と加助郷は平等に勤めるべきだと答えた。区史が引く「立高書上帳」では、文久元年11月2日から翌年3月15日までに、人足7万4826人余・馬8348疋が立ち、助郷勤めを人足に換算すると高100石につき331人余になった。当分助郷の加助郷分に3037人余の不足があり、在方10か村の分は2285人余・銭685貫余が滞納だった。結末は不明で、区史は、宿と助郷の間にはたびたび紛争があったと記す。",
        "year": 1862,
        "yearEnd": null,
        "yearText": "文久2年（1862年）6月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史の本文は、この当分助郷の期間を「十月から翌年の三月十五日まで」とするが、答弁書に添えた立高書上帳は「文久元年十一月二日より翌二年三月十五日まで」とする。年表では書上帳の日付を採り、開始の月は載せなかった。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷との紛争」663〜670頁"
          },
          {
            "claim": "訴えの文中は、在方の10か村が品川宿の加助郷を命じられたのを「延享年中」と書くが、区史は享保16年が正しいようだと注記する。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷との紛争」663〜670頁"
          }
        ],
        "relatedEvents": [
          "ev-1861-wakamiya-kasukego",
          "ev-1731-kasukego-shitei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「加助郷との紛争」663〜670頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1658-shuku-hatto-kishomon",
        "name": "万治元年、大目付らが宿々の法度を定め、宿役人と助馬村の村役人から起請文をとる",
        "summary": "万治元年12月、大目付と勘定奉行が宿々の法度を定め、宿役人と助馬村の村役人から起請文を出させた。宿が不必要な馬を朝から呼び寄せることなどを戒める内容だった。",
        "description": "区史によれば、このころはまだ道中奉行がなく、大目付と勘定奉行が道中方を管理し、助郷も制度になっていなかったので、人馬を出す村を助馬村と呼んだ。起請文前書からは、宿が不必要な馬を朝から呼び寄せたり、用がないのに夕方まで留めたりしていたこと、利益のある商人の荷を付け、利益のない公用の荷を助馬村に回そうとしていたことが分かる。また大名の参勤交代や大番の旗本の交代期には、代官が宿々を見回って指示することも命じた。区史は、のちの正徳2年の条目も、加宿や助郷へ無用の人馬を触れてはならないと定めたと記す。宿が余分な人馬を助郷に触れ当てることは、その後もしばしば紛争の原因になった。",
        "year": 1658,
        "yearEnd": null,
        "yearText": "万治元年（1658年）12月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1694-sukego"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿と助郷の利害の対立」660〜663頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1727-sukego-kakunen-tsutome",
        "name": "品川宿の助郷が二組に分けられ、1年おきに勤めることになる",
        "summary": "享保12年、道中奉行の命で品川宿の助郷は二組に分けられ、隔年で勤めることになった。享保16年に総高での勤めに戻すよう願ったが許可されず、この方法は幕末まで続いた。",
        "description": "区史によれば、助郷は一般に助郷高に比例して人馬を出したが、品川宿では享保12年から二組に分けて隔年に勤務した。農産物の価格が下がって馬を持てなくなった農民が、享保16年に隔年勤めをやめて惣高勤めにするよう願書を出したが、許可されなかった。幕末の記録では、助郷62か村のうち34か村（高8726石）と28か村（高8688石）の二組が、毎年7月から翌年6月までを1期として交代した。ただし、通行が多く、先触の人馬を総助郷高に平均して100石に7人5分以上になるときは、勤め中と休み中の区別なく62か村へ触れ当てた。公家や大家の通行で当分助郷を願うときも、この規定に関係なく惣助郷村へ触れ当てた。人馬の触れ当ての回数から、34か村の組を「五触三十四か村」、28か村の組を「四触二十八か村」と呼んだ。",
        "year": 1727,
        "yearEnd": null,
        "yearText": "享保12年（1727年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1694-sukego",
          "ev-1731-kasukego-shitei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「定助郷の変動」650〜653頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1729-kamimeguro-sukego-menjo",
        "name": "享保14年、上目黒村が助郷を免除され、下沼部・上沼部の2村が代わりに指定される",
        "summary": "享保14年、将軍の鷹狩の御拳場として多くの課役を負っていた上目黒村の助郷免除の願いが認められ、荏原郡の下沼部村と上沼部村が代わりに助郷に指定された。",
        "description": "区史によれば、上目黒村は将軍の鷹狩の御拳場で、駒場野御用など多くの課役を負っていたため、享保14年に赦免願いが認められ、荏原郡の下沼部村と上沼部村が代わりに助郷になった。その後の免除は、寛保3年の麻布町40石・今井村と下高輪村各5石・龍土町4石、寛延3年の下高輪村12石5斗5升、天明7年の上大崎村24石8斗余、嘉永6年の下高輪町25石1斗5升などで、安政5年には三田村の14石1斗3升9合が火薬の製造所の用地になったため免除された。慶応元年には上豊沢・中豊沢・中渋谷の3か村が、和泉新田の蔵の警衛付の村に指定されて全免された。こうして助郷高は少しずつ減り、幕末には1万7000石になった。定助郷の村数は、享保14年に58か村、のち60か村以上になり、幕末は62か村だった。区史は、品川宿では他の例と違い、免除されたときに新たな助郷を指定せず、残りの助郷が余荷づとめをしたので、その分の負担が増えたと述べる。",
        "year": 1729,
        "yearEnd": null,
        "yearText": "享保14年（1729年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1694-sukego",
          "ev-1727-sukego-kakunen-tsutome"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「定助郷の変動」650〜653頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1746-sukego-sosho-chotei",
        "name": "助郷21か村が品川宿の問屋を訴え、道中奉行の調停で立会人を出すことが決まる",
        "summary": "延享3年、助郷21か村が、助郷人馬の徴用が過分なのは問屋の不正だとして品川宿の問屋を訴えた。奉行の調停で、先触の人馬数の写しを助郷にも渡し、名主・年寄が3人ずつ問屋場へ詰めて日〆帳を作ることになった。",
        "description": "区史によれば、宿が人馬を使い切らないうちに助郷へ触れ当てることは、早くから紛争の種だった。延享3年の訴えに対して道中奉行の調停で示談となり、大名方の先触の人馬数は今後は助郷村にも写させること、助郷からも立会人を出し、名主・年寄のうちから3人ずつ品川宿の問屋場に詰めて、日々の人馬出勤表である日〆帳を作ることに双方が同意した。区史は、それでも宿から余分の人馬を助郷へ触れ当てることはなくならなかったと記す。",
        "year": 1746,
        "yearEnd": null,
        "yearText": "延享3年（1746年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1658-shuku-hatto-kishomon",
          "ev-1731-kasukego-shitei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿と助郷の利害の対立」660〜663頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1758-nanahachi-zukai",
        "name": "道中奉行が触書を出し、宿人馬の7割と8割を使い切ってから助郷へ触れる「七八遣い」を認める",
        "summary": "宝暦8年6月、道中奉行は東海道の宿々に触書を出し、無賃の人馬は助郷に触れ当てないことを戒めた。同年、宿の人馬100人・100疋のうち70人・80疋を使い切れば助郷へ触れてよいとする七八遣いを認めた。",
        "description": "区史によれば、無賃の人馬は宿の人馬で継ぎ立て、助郷には触れ当てないのが前々からの規定だったが、近ごろは無賃を助郷に回し、賃のつく人馬を宿で継ぎ立てていた。道中奉行はこれを不埒として、今後触れ当てたら助郷村から訴え出るように命じた。一方で助郷に対しても、遅参・不参や、老人・若輩など役に立たない者を出すことを戒め、惣代2〜3人が問屋場に立ち会って日〆帳を確かめて印を押すことを命じた。同年、宿立人馬100人・100疋のうち、先触のない不時の往来に備えて30人・20疋を保留し、その中の5人・5疋を急御用に備える定囲とし、70人・80疋を使い切ったら助郷へ触れ当てることを認めた。これを七八遣いと呼び、宿方に有利な措置だったが、紛争はなくならなかった。",
        "year": 1758,
        "yearEnd": null,
        "yearText": "宝暦8年（1758年）6月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1746-sukego-sosho-chotei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿と助郷の利害の対立」660〜663頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1858-shuku-sukego-jidan",
        "name": "安政5年、品川宿と助郷が示談し、人馬の使い方を厳しく改める",
        "summary": "安政5年、品川宿と助郷が示談して人馬の使い方に厳重な仕法を立てた。隣の川崎宿では前年から代官所の役人が日〆帳を調べていたため、品川宿の役人は、無用の人馬が多いのは恥だと申し合わせた。",
        "description": "区史によれば、示談のあと宿役人たちは、川崎宿は安政4年から代官所の出役が見回って日〆帳を調べ、万事を取り締まっているので、品川宿には無用の人馬が多く、恥辱の至りだと申し合わせた。品川宿は東海道の口宿で、先の宿の手本になるべきなのに、そのような未熟な計らいでは、助郷が聞き伝えて疑念を抱き、訴訟にもなりかねないと考えたのである。そのため、人馬の数が目立って減るよう上下の役人が専心すること、日〆帳の記載をなおざりにせず、下役が3日の非番の間に必ず自分で記して差し出すことを定めた。区史は、このときも品川宿の方に非分があったようだと記す。",
        "year": 1858,
        "yearEnd": null,
        "yearText": "安政5年（1858年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1758-nanahachi-zukai",
          "ev-1746-sukego-sosho-chotei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿と助郷の利害の対立」660〜663頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1822-kanmedokoro-kakucho",
        "name": "文政5年、道中奉行が貫目改所を拡張し、宿駅の見回りを始める",
        "summary": "文政5年、道中奉行は東海道・中山道の宿々の取締りを強めるため貫目改所を拡張した。品川宿では南北2か所の改所で秤を増やし、御普請役らが年に半年ほど各宿を見回ることになった。",
        "description": "区史によれば、拡張の費用は南品川宿の改所が金79両3分余、北品川宿の改所が金94両2分余で、ほかに1か所へ30貫目掛けの秤を2挺ずつ置き、増分の秤1挺は金4両2分だった。幕府は拡張のために臨時費928両を出し、毎年の経常費として米42石4斗8升と金282両余を増した。この経常費には、御普請役・評定所書役のうちから年に2人ずつを、五街道の宿々の見回りのために半年ほど出張させる旅費が含まれていた。区史は、これ以後、宿の戸口などの調査も行われ、宿・助郷の監理も行き届くようになったと述べる。品川宿の改所は、文政6年正月の大火で焼け、北品川宿の問屋場とともに廃止されて南品川宿の1か所になった（建坪35坪2合5勺）。",
        "year": 1822,
        "yearEnd": null,
        "yearText": "文政5年（1822年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1712-kanmearatamejo",
          "ev-1823-toiyaba-taika"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「貫目改所の機能」687〜690頁"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「道中奉行」601〜606頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1811-tsukiya-kabu-torihiki",
        "name": "南品川宿で米舂屋の営業場所が5両で取引され、舂屋株が成り立つ",
        "summary": "文化8年、南品川宿に米舂屋がなく不便だとして新規の営業を許したところ、既存の4人が得意先を奪われると訴えた。結果、営業場所は5両で平六に譲られた。宿では株を認めていなかったが、実際には株同然に売買された。",
        "description": "区史によれば、品川宿は宿の規定で商売の株を立てることを認めていなかったが、舂屋・水屋・駕籠屋などは宿役として駈付人足・火消道具持人足を出すことになっていた。文化8年8月、南品川宿には米舂屋がなく不便なので、百姓が相談して馬場町の権兵衛に舂屋の口入れを命じたところ、貴船門前の平六ら4人の米舂屋が、得意先を奪われて渡世に差し障るとして、権兵衛を町奉行所へ訴えた。結果は、権兵衛にいったん米舂屋を始めさせてすぐに平六に譲ること、平六は譲り受け金5両を権兵衛に渡すこと、駈付人足・火消道具持人足9人を差し出すことだった。区史は、舂き場所が株となり5両で取引されたと述べる。これより前の安永9年にも、歩行新宿の舂米屋が「舂屋は場所を株と心得ている」と記した文書があり、のちには譲渡も行われた。町方支配の寺社門前では株の売買は公然と行われ、文政3年には妙国寺門前の舂場所が38両2分で譲渡され、安政4年には海蔵寺門前の舂米屋株が5両で譲渡された。区史は、このころ品川組という舂米屋の仲間が形成されていたとみる。",
        "year": 1811,
        "yearEnd": null,
        "yearText": "文化8年（1811年）8月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（五）産業「品川宿の株仲間」889〜892頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1637-tokaiji-yochi-sesshu",
        "name": "家光のすすめで、長徳寺ほか3か寺と北品川稲荷社の一部が接収され、沢庵に約4万7000坪が下付される",
        "summary": "寛永14年、家光は景色のよい品川に沢庵の住居を建てるようすすめ、幕府は長徳寺ほか3か寺の境内地全部と北品川稲荷社の境内の一部を接収し、跡地約4万7000坪を沢庵に下付した。",
        "description": "区史によれば、沢庵は紫衣事件で出羽の上ノ山に預けられたのち、寛永9年に赦されて京都に帰り、寛永12年には家光のすすめで江戸に住居を定めた。寛永14年、家光は、品川は景色もよく自分も鷹野に行く場所なので、ここによい地を選んで沢庵の住居を建てるよう勧めた。この年、幕府は長徳寺ほか3か寺の境内地全部と北品川稲荷社の境内の一部を接収し、跡地約4万7000坪をあらためて沢庵に下付した。造営の奉行は八木勘十郎で、寛永15年に新寺が完成した。",
        "year": 1637,
        "yearEnd": null,
        "yearText": "寛永14年（1637年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1638-tokaiji"],
        "relatedPeople": ["pe-tokugawa-iemitsu"],
        "relatedPlaces": ["pl-f0dec3262a", "pl-76fe732985"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「東海寺の開創」914〜917頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1639-tokaiji-meimei-rinsenin",
        "name": "沢庵の新寺が「東海寺」と命名され、老中堀田正盛が塔頭臨川院を建てる",
        "summary": "寛永16年5月、沢庵は完成した新寺を東海寺と命名した。同年、老中の堀田正盛が境内に塔頭の臨川院（のち玄性院）を建て、以後、帰依する大名が次々に塔頭を建てた。",
        "description": "区史によれば、寛永15年11月に沢庵が入寺した新寺は、はじめは山門も本堂もない屋敷づくりで、沢庵屋敷とも呼ばれた。翌寛永16年5月に東海寺と命名された。広い境内は空地のままだったが、同年、老中の堀田加賀守正盛（佐倉藩主）が塔頭の臨川院を建て、のち玄性院と改称した。その後、寛永20年に細川光尚が妙解院を、寛永年間に小出吉親が雲竜院を、正保元年に沢庵を預かった土岐頼行が春雨庵を、慶安2年に旗本の座光寺清左衛門が清光院を建て、元禄15年には有馬頼光が高源院を造立した。区史は、こうして山内が整い、諸院・諸堂が並ぶようになったと述べる。",
        "year": 1639,
        "yearEnd": null,
        "yearText": "寛永16年（1639年）5月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1638-tokaiji",
          "ev-1637-tokaiji-yochi-sesshu"
        ],
        "relatedPeople": ["pe-hosokawa-mitsunao", "pe-koide-yoshichika"],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「東海寺の開創」914〜917頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1694-tokaiji-doyu-seibi",
        "name": "東海寺が焼失し、そのあとに山門・仏殿・客殿などの堂宇が整えられる",
        "summary": "区史は東海寺の山門や本堂が建てられたのは元禄7年3月27日の火災で焼失したあとだと述べ、総門・中門・山門・仏殿・客殿・御成書院などが整備されたとする。",
        "description": "区史によれば、東海寺は創建後しばらく、山門や本堂のない屋敷づくりのままだった。山門や本堂が建てられたのは、元禄7年3月27日の火災で焼失したあとのことで、この火災以降に総門・中門・山門・南門・仏殿・客殿・北の門・御成書院・法宝堂・釣玄室・浴室などの堂宇が整えられた。沢庵の死後は、大徳寺派の紫衣以上の高僧が1年ずつ当寺に輪番で入り、同派の関東触頭を委任されて関東の同派寺院を管掌した。",
        "year": 1694,
        "yearEnd": null,
        "yearText": "元禄7年（1694年）3月27日の焼失以降",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "本節は東海寺の焼失を元禄7年3月27日とするが、「近世品川周辺災害年表」は北品川から出火して東海寺などが類焼した日を元禄7年4月29日とする。同じ火災か、別の火災かは区史に書かれていない。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「東海寺の開創」914〜917頁"
          }
        ],
        "relatedEvents": [
          "ev-1694-kitashinagawa-fire",
          "ev-1639-tokaiji-meimei-rinsenin"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「東海寺の開創」914〜917頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1600-shinagawa-daimyojin-kessho-kigan",
        "name": "関ヶ原の戦いを前に、徳川家が品川大明神の神主に戦勝祈願を依頼し、神輿と神面を寄進する",
        "summary": "慶長5年の関ヶ原の戦いのとき、徳川家は品川大明神の神主の小泉（宇田川）勝重に戦勝祈願を依頼し、神輿と神面2面を寄進した。",
        "description": "区史によれば、小泉家は品川の小豪族だった宇田川氏の流れで、代々、品川大明神の神主を務めた。六代の勝重は、橘樹郡平村の八幡宮の神主小泉氏の次男で、文禄年中に先代勝定の養子となり、のち実家の姓の小泉を名乗った。慶長5年の関ヶ原の戦いの際、徳川家から戦勝祈願の依頼を受け、神輿と神面2面を寄進された。区史は、小泉家が管掌した北品川宿の鎮守の稲荷社を現在の品川神社とする。",
        "year": 1600,
        "yearEnd": null,
        "yearText": "慶長5年（1600年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1648-shinagawa-jinja-torii"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「神職の家系」948〜956頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1614-shinagawa-daimyojin-daidaikagura",
        "name": "大坂の陣を前に、将軍秀忠が品川大明神の神主に太々神楽の奏上を命じる",
        "summary": "慶長19年の大坂の陣のとき、将軍秀忠は関ヶ原の戦いの吉例にならい、品川大明神の神主の小泉勝重に太々神楽を奏上するよう命じた。戦後、勝重は江戸城に召し出され、品々を拝領した。",
        "description": "区史によれば、慶長19年の大坂の陣にあたり、小泉勝重は、慶長5年の戦勝祈願の吉例にならって、将軍秀忠から太々神楽の奏上を命じられた。戦争が終わると江戸城に召し出され、秀忠から数々の品物を拝領した。その後、家光が品川に来た際は5度にわたって神社に立ち寄り、社殿と神主の居宅の修復を受けた。勝重は家綱の誕生や疱瘡の際にも、健康や病気平癒の祈願を依頼されている。",
        "year": 1614,
        "yearEnd": null,
        "yearText": "慶長19年（1614年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1600-shinagawa-daimyojin-kessho-kigan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「神職の家系」948〜956頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1846-nakanobu-hachiman-shisha",
        "name": "弘化3年、中延八幡社の社前で、弓術師範の門人たちが試射を行う",
        "summary": "弘化3年3月28日、日置流道雪派の弓術師範跡部楽和の門人たちが、武運長久のため中延村の鎮守八幡社の社前で試射を行った。奉納された額の銘文から分かる。",
        "description": "区史によれば、中延村の鎮守八幡社では、毎年正月15日の祭礼で、甘酒をふるまう甘酒祭と、弓を射る備射神事が行われていた。これとは別に、区史が刊行された昭和48年（1973年）の時点で境内に残っていた額の銘文から、弘化3年3月28日に日置流道雪派の弓術師範跡部楽和の門人たちが、武運長久のために社前で試射を行ったことが分かる。試射の日は一定でなく、祭礼の日に限らないので、武の神の八幡社で弓術各派の武道者たちが任意の日に技を競ったものと区史はみる。一農村の鎮守がなぜ武士たちの祈願の場になったのかは分からず、近くの神社には見られない行事だったという。",
        "year": 1846,
        "yearEnd": null,
        "yearText": "弘化3年（1846年）3月28日",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「中延八幡社の祭礼と競射」983〜986頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1736-togoshi-bato-kannon-ko",
        "name": "戸越本村の馬持講中が、中原街道の旧道沿いに馬頭観音の供養塔を建てる",
        "summary": "元文元年11月、戸越村のうち本村の馬を持つ農民たちの講中が、中原街道の旧道沿いに馬頭観音の供養塔を建てた。塔には「戸越本村馬持講中」と刻まれている。",
        "description": "区史によれば、刊行された昭和48年（1973年）の時点で、品川区内には江戸時代の馬頭観音の供養塔が6基残っていた。そのうち西五反田六丁目の中原街道の旧道沿いにあった塔には、「元文元年十一月」と「戸越本村馬持講中」の文字が刻まれている。これにより、このころ戸越村の本村という集落に、馬を持つ農民の講中があって、馬頭観音を馬の守護仏として信仰していたことが分かる。区史は、街道沿いに立つことから、運送に関わる人びとの信仰でもあったとみる。",
        "year": 1736,
        "yearEnd": null,
        "yearText": "元文元年（1736年）11月",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「馬頭観音の信仰」1016〜1019頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1658-zenpukuji-nenbutsu-kuyoto",
        "name": "善福寺の住持想阿の指導で念仏供養塔が建てられ、品川宿周辺の念仏講が記録に現れる",
        "summary": "万治元年、北品川の善福寺の墓地に念仏供養塔が建てられた。銘文に念仏講とあり、区史は、品川宿周辺で住持の想阿の指導により念仏講が組織されていたと述べる。",
        "description": "区史によれば、念仏講の存在が区内で最初に記録に現れるのは、北品川一丁目の善福寺の墓地にある念仏供養塔（区史の刊行時に区認定文化財）の銘文である。表面に「念仏講為逆修菩提也」と刻まれ、側面の銘文から万治元年の造立と分かる。これにより、品川宿周辺では善福寺の住持想阿の指導で念仏講が組織されていたことが分かる。区史は、これより少し古い明暦2年の念仏供養塔が大井六丁目の来迎院の門前にあり、念仏講同行の文字が刻まれていたと推測できるとも述べる。このため、念仏講の存在は明暦2年まで遡る可能性がある。区史は、大井村にも江戸時代初期から念仏講があったと述べる。",
        "year": 1658,
        "yearEnd": null,
        "yearText": "万治元年（1658年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-26ec6dd1d6"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1826-ikibashi-ishibashi-koshinko",
        "name": "居木橋村が石橋16か所を修築し、庚申講もわずかに費用を補う",
        "summary": "文政9年3月、居木橋村は村の助成金の利息で石橋16か所の幅を広げ、石垣を新しくした。庚申講もその費用をわずかに補い、観音寺の境内に供養塔が建てられた。",
        "description": "区史（昭和48年・1973年刊）によれば、大崎三丁目の観音寺の境内にある石橋供養塔の銘文には、文政9年3月に、古くから橋幅が狭かった石橋16か所を、足し石と石垣をすべて新しくして整えたと刻まれている。費用は村方の助成金の利息でまかない、庚申講はごくわずかに加えるのみだったとある。世話人に庚申講の井上六左衛門と、松原荘左衛門の名が見える。区史は、居木橋村では村全体で一つの庚申講を組織していたとの伝承があり、延宝5年に村人が建てた庚申塔に79名の名が刻まれていることから、これが裏づけられるとする。庚申講は講金で石燈籠や狛犬、道標、念仏供養塔を造り、橋の修築にも補助を出した。",
        "year": 1826,
        "yearEnd": null,
        "yearText": "文政9年（1826年）3月",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "life",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申講」1045〜1048頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1736-minamishinagawa-koshinko-dohyo",
        "name": "南品川宿の庚申講中が、碑文谷道の分岐点に道標を建てる",
        "summary": "享保21年、南品川宿の庚申講中が費用を出し合い、碑文谷道の分岐点に道標の石を建てた。南品川四丁目の道標に「南品川かうしんかう中」と刻まれている。",
        "description": "区史（昭和48年・1973年刊）によれば、南品川四丁目の日本ペイント株式会社の門前にある享保21年の石造道標には「南品川かうしんかう中」と刻まれ、南品川宿の庚申講中が費用を出し合って、碑文谷道の分岐点に建てたことが分かる。区史は、庚申講が講金や寄付金で、石造の狛犬・燈籠・道標・念仏供養塔を建てたり、橋の修築に補助を出したりしていたと述べる。",
        "year": 1736,
        "yearEnd": null,
        "yearText": "享保21年（1736年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "road",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申講」1045〜1048頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1687-tokuzoji-shiojizo",
        "name": "徳蔵寺に石造の地蔵立像が建てられ、のちに眼病に効く「塩地蔵」と呼ばれる",
        "summary": "貞享4年10月、上大崎村の徳蔵寺の境内に、台石ともで高さ2メートルを超える石造の地蔵立像が建てられた。眼病に効くとされ、治ると塩を供える風習から塩地蔵と呼ばれた。",
        "description": "区史（昭和48年・1973年刊）によれば、西五反田三丁目の天台宗徳蔵寺の境内にある石造の地蔵立像は、身丈1.65メートルで、台石ともで2メートルを超える。背面に「為竜雲院一峰義天居士 三界万霊」と刻まれ、貞享4年10月の造立とされる。眼病に効験があるといわれ、眼を患った人が願をかけ、治るとお礼に塩を供える風習があったことから、塩地蔵と呼ばれた。並んで建つ三輪地蔵は、江戸下谷長者町の医師の妻お三輪が元文3年5月に亡くなったので、夫が菩提を弔うために建てたものである。",
        "year": 1687,
        "yearEnd": null,
        "yearText": "貞享4年（1687年）10月",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-77e6b7ccf6"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「地蔵の信仰」1019〜1025頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1652-gangyoji-shibarare-jizo",
        "name": "承応元年、願行寺に石造の地蔵坐像が迎えられ、のちに「縛られ地蔵」として信仰される",
        "summary": "承応元年、南品川の浄土宗願行寺に石造の地蔵坐像が迎えられた。縄で縛って祈願するとかなうといわれ、宝暦から天保にかけて高知藩主山内家の奥方が帰依して堂宇を修復したと伝わる。",
        "description": "区史（昭和48年・1973年刊）によれば、南品川二丁目の願行寺の堂内にある石造の地蔵坐像は、承応元年にここに迎えられたという。地蔵は病気や災難に苦しむ者の身代わりになって苦を受けるという思想があり、願をかける人が荒縄で縛るので、像はいつも全身が縛られているという。また、願をかける人が堂内の石の地蔵の首をそっと持ち帰って毎日祈り、かなったら首を二つにして返す習俗も残っているという。宝暦から天保にかけて、高知藩主山内家の奥方が代々帰依して堂宇を修復したといわれる。",
        "year": 1652,
        "yearEnd": null,
        "yearText": "承応元年（1652年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-d2ec933e85"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「地蔵の信仰」1019〜1025頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1708-shinagawadera-rokujizo",
        "name": "江戸の出入口六か所に建てる六地蔵の第一番として、品川寺の銅造地蔵菩薩坐像が開眼する",
        "summary": "宝永5年9月、深川の地蔵坊正元の勧進で、江戸六地蔵の第一番となる高さ9尺の銅造地蔵菩薩坐像が、南品川の品川寺に建てられて開眼供養が行われた。",
        "description": "区史によれば、江戸中期、深川の地蔵坊正元が江戸の出口六か所に六地蔵を建てることを発願し、江戸の諸所を勧進して資金を集め、高さ9尺（約2.7メートル）の銅造の地蔵菩薩坐像を造立した。第一番は東海道の第一宿の品川とされ、南品川三丁目の品川寺の境内に、宝永5年9月に完成し、開眼供養が行われた。像は神田の鋳物師太田駿河守正義が造り、蓮華座や台石に多くの寄進者の名が刻まれている。続いて浅草山谷の東禅寺、四谷の大宗寺、巣鴨の真性寺、深川の霊巌寺・永代寺に造立され、区史の刊行時点で現存する5体は都の重宝に指定されていた。江戸時代には、毎年7月24日の品川寺の地蔵祭が多くの参詣人でにぎわったという。",
        "year": 1708,
        "yearEnd": null,
        "yearText": "宝永5年（1708年）9月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-7ee2886587"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「地蔵の信仰」1019〜1025頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1667-togoshi-asahi-jizo",
        "name": "戸越村の有志16人が、地蔵の辻に石造の地蔵を建てる",
        "summary": "寛文7年、戸越村の有志16人が、後地の地蔵の辻に石造舟形の地蔵を建てた。のちに安産・厄除・子育てにご利益がある朝日地蔵と呼ばれ、九品仏の開山にまつわる伝承が残る。",
        "description": "区史（昭和48年・1973年刊）によれば、小山二丁目の地蔵の辻の一隅にある石造舟形の地蔵には、「武州荏原郡之内戸越村 造立同行拾六人」と「寛文七丁未年」の銘文が刻まれ、戸越村の有志16人が建てたことが分かる。昭和11年までは十字路の西側にあったという。伝承では、奥沢の九品仏浄真寺の開山の珂碩上人が、毎日芝の増上寺まで参詣に往復する途中、ここで朝日が昇るころになったため、朝日地蔵と名づけて祈願したとされる。安産・厄除・子育てにご利益があるといわれる。",
        "year": 1667,
        "yearEnd": null,
        "yearText": "寛文7年（1667年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「地蔵の信仰」1019〜1025頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1781-hamakawa-yakujin-sosetsu",
        "name": "天明のころ、修験の教光院了善が浜川町に厄神大権現を祀る",
        "summary": "天明年間、福島三右衛門が羽黒修験となって教光院了善と称し、浜川町の自宅に神祠を建てて厄神大権現と称した。のちの浜川神社のもとで、正・五・九月の23・24日の厄神祭は参詣人でにぎわった。",
        "description": "区史によれば、大井村のうち浜川町にあった厄神大権現は、のちの浜川神社で、もとは修験が祀ったものである。天明のころ、福島三右衛門という人が、幼いころから信仰心が厚く、富士山に登拝し、高尾山の琵琶の滝で修行し、出羽三山でも行を積んで羽黒修験となり、教光院了善と称した。浜川町に住み、自宅に神祠を建てて厄神大権現と称した。この社は『新編武蔵風土記稿』には載らないが、『東都歳事記』には、正月・5月・9月の23日・24日に鈴ケ森厄神祭が行われると記され、参詣人で大変にぎわったようだという。了善は輪王寺宮から権大僧都に任ぜられ、天保期には江戸城大奥の信頼を得て、将軍家斉の病気平癒を祈願したとされる。",
        "year": 1781,
        "yearEnd": 1789,
        "yearText": "天明のころ（1781〜1789年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「厄神と教光院」998〜999頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1842-kyokoin-ryozen-ento",
        "name": "教光院了善が、将軍呪詛の疑いをかけられて遠島になる",
        "summary": "天保13年、浜川町の修験教光院了善（79歳）は、町奉行鳥居耀蔵に忌み嫌われ、将軍を呪詛したとの濡れ衣で遠島の刑に処された。天保15年に鳥居が失脚した。",
        "description": "区史によれば、教光院了善は大奥や、御台所の実家である薩摩の島津家など諸侯の信頼を得たが、このことが町奉行の鳥居甲斐守忠耀に忌み嫌われ、将軍を呪詛したという濡れ衣を着せられ、天保13年に遠島の刑に処された。79歳のときだった。区史は、天保15年に忠耀が失脚したと記す。",
        "year": 1842,
        "yearEnd": null,
        "yearText": "天保13年（1842年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1781-hamakawa-yakujin-sosetsu"],
        "relatedPeople": ["pe-torii-yozo"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「厄神と教光院」998〜999頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1850-kyokoin-saiko",
        "name": "教光院が赦されて浜川町に戻り、孫が教光院と厄神大権現を再興する",
        "summary": "嘉永3年に教光院了善は遠島を許されて浜川町に戻り、嘉永5年に孫が教光院を再興して厄神大権現を再建した。明治維新の神仏分離で浜川神社となり、孫は還俗して神職になった。",
        "description": "区史によれば、鳥居忠耀の失脚の後、嘉永3年に教光院了善は遠島を許され、再興を認められて浜川町に戻った。嘉永5年に了善の孫が教光院を再興し、厄神大権現を再建した。まもなく明治維新を迎え、神仏分離の令によって神社となって浜川神社と称し、了善の孫は還俗して神職になった。区史は、厄神の信徒が上総・安房にも及んでいたと述べる。",
        "year": 1850,
        "yearEnd": 1852,
        "yearText": "嘉永3年（1850年）〜嘉永5年（1852年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "temple",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1842-kyokoin-ryozen-ento"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「厄神と教光院」998〜999頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1869-shinagawa-jinja-nenju-gyoji-hokoku",
        "name": "品川神社の神主が、新政府の神祇官に「品川神社年中行事」を報告する",
        "summary": "明治2年6月、品川神社の神主小泉帯刀が、新政府の神祇官に神社の年中行事を報告する書面を提出した。毎月1日の神楽や元日の新火神事など、江戸時代以来の祭事がうかがえる。",
        "description": "区史によれば、江戸時代の神職の日常をうかがう史料として、明治2年6月に品川神社の神主小泉帯刀が新政府の神祇官に出した「品川神社年中行事」の控が、区史の刊行時に品川神社文書として残っていた。官庁への報告だが、江戸時代の様式がかなりうかがえる。毎月1日に神主・祢宜が神前に出て祝詞を奏上し神楽3段を演じ、正月元日には子の刻に若水を供え、丑の刻に新火神事を行い、寅の刻に神饌や雑煮を供えて神楽5段を演じ、正月8日には神衣の神事で神楽7段を演じるなどとある。",
        "year": 1869,
        "yearEnd": null,
        "yearText": "明治2年（1869年）6月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1868-shinagawa-jinja-shinbutsu-bunri"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-548dab732d"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「神職の生活」957〜961頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1665-nakanobu-koshinto-kaburaki",
        "name": "中延村の鏑木惣左衛門らが、七字題目を刻んだ庚申塔を建てる",
        "summary": "寛文5年、中延村の鏑木惣左衛門らが、板碑型で七字題目を彫った庚申塔を建てた。区史は、寛永12年の徳蔵寺の塔に次ぐ古い庚申塔として挙げる。",
        "description": "区史によれば、区内で最古の寛永12年の徳蔵寺の庚申塔のつぎに建てられたのは、寛文5年に中延村の鏑木惣左衛門らが建てた庚申塔である。旗の台一丁目の東急バス車庫の脇に、区史の刊行時にあった板碑型の塔で、七字題目が彫られている。区史は、寛文期以降の庚申塔は、いずれもこの地域の人たちが建てたことが明らかなものだとし、徳蔵寺の塔が江戸の人々の造立だったのと対比している。",
        "year": 1665,
        "yearEnd": null,
        "yearText": "寛文5年（1665年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1635-koshinto"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申塔」1035〜1042頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1666-togoshi-koshinto-sanzaru",
        "name": "戸越村の人々が長文の願文を彫った庚申塔を建て、区内で初めて三猿が刻まれる",
        "summary": "寛文6年、戸越村の人々が中原街道の旧道沿いに笠塔婆型の庚申塔を建てた。区内の庚申塔で三猿が初めて刻まれたのがこの塔とされる。",
        "description": "区史によれば、寛文6年に戸越村の人々が建てた庚申塔は、区史の刊行時に平塚三丁目の中原街道の旧道に沿って建っていた笠塔婆型で、長文の願文が彫られている。区史は、庚申塔に三猿を刻むようになるのは江戸時代に入ってからで、区内では寛文6年に初めて現れ、平塚三丁目の中原街道旧道沿いのものが三猿像としては最も古いと述べる。区史は、江戸時代の庚申塔のうち37基（88.1％）に三猿が刻まれているとも記す。",
        "year": 1666,
        "yearEnd": null,
        "yearText": "寛文6年（1666年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1665-nakanobu-koshinto-kaburaki"],
        "relatedPeople": [],
        "variants": [
          {
            "claim": "区史は「江戸時代造立の四〇基の庚申塔のうち三七基（八八・一％）に三猿が刻まれている」と書くが、37÷40は92.5％で、割合と合わない。同じ節の冒頭と地域別の集計は江戸期の庚申塔を42基とし、37÷42が88.1％に一致する。基数は区史の中で40基と42基が混ざっているため、年表では基数を載せず、37基と88.1％という区史の数字だけを紹介している。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申塔」1035〜1042頁"
          }
        ],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申塔」1035〜1042頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1668-honkakuji-shomenkongo-koshinto",
        "name": "南品川宿の宇田河甚兵衛らが、区内で初めて青面金剛の像を彫った庚申塔を建てる",
        "summary": "寛文8年、南品川宿の宇田河甚兵衛らが本覚寺の境内に建てた庚申塔に、区内で初めて青面金剛の像が刻まれた。同じ年、下大崎村の宝塔寺の塔にも青面金剛の名が刻まれた。",
        "description": "区史によれば、区内の庚申塔に青面金剛の像が初めて現れるのは寛文8年で、区史の刊行時に南品川一丁目の本覚寺の境内にあった、南品川宿の宇田河甚兵衛らが建てた板碑型の塔である。同じ寛文8年に下大崎村の新井新右衛門らが東五反田一丁目の宝塔寺の境内に建てた板碑型の塔（区史の刊行時に現存）は、像は刻まれていないが、「南無青面金剛守護所」の文字が彫られている。区史は、江戸時代に建てられた庚申塔のうち19基（45.2％）に青面金剛の像があり、17世紀後半には27基中7基にとどまるが、18世紀に入ると宝永4年以降の13基のうち12基に刻まれるようになると記す。",
        "year": 1668,
        "yearEnd": null,
        "yearText": "寛文8年（1668年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1666-togoshi-koshinto-sanzaru"],
        "relatedPeople": [],
        "variants": [
          {
            "claim": "区史は「江戸期に造立された庚申塔四〇基のうち一九基（四五・二％）に青面金剛の像がある」と書くが、19÷40は47.5％で、割合と合わない。同じ節の冒頭と地域別の集計は江戸期の庚申塔を42基とし、19÷42が45.2％に一致する。基数は区史の中で40基と42基が混ざっているため、年表では基数を載せず、19基と45.2％という区史の数字だけを紹介している。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申塔」1035〜1042頁"
          }
        ],
        "relatedPlaces": ["pl-5771f69832"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申塔」1035〜1042頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1799-anrakuji-nisaru-koshinto",
        "name": "安楽寺の境内に、幣束を担いだ二猿を刻んだ庚申塔が建てられる",
        "summary": "寛政11年に造立された、西五反田五丁目の安楽寺の庚申塔は、三猿の定型によらず、幣束を担いだ二猿を刻んだ自由な構図である。",
        "description": "区史によれば、庚申塔の三猿は一般に3匹とも正面を向いた姿で刻まれるが、西五反田五丁目の安楽寺の境内にあった寛政11年造立の庚申塔には、区史の刊行時に、幣束を担いだ二猿を刻んだ自由な構図が見られた。",
        "year": 1799,
        "yearEnd": null,
        "yearText": "寛政11年（1799年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-ff5af64894"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庚申塔」1035〜1042頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1656-raikoin-nenbutsu-kuyoto-meireki",
        "name": "来迎院の門前に、念仏講の同行が建てたとみられる地蔵の供養塔が建てられる",
        "summary": "明暦2年11月、大井六丁目の来迎院の門前に、舟型の地蔵菩薩像を彫った供養塔が建てられた。銘文の欠けた部分は「念仏講同行」と推察され、念仏講の存在が明暦2年まで遡れる可能性がある。",
        "description": "区史によれば、大井六丁目の来迎院の門前に、明暦2年11月の銘がある舟型の地蔵菩薩像の供養塔があり、区史の刊行時に区認定文化財だった。銘文には「貳拾一人」と人数が刻まれ、欠損して判読できない部分は「念仏講同行」の5字と推察される。善福寺の万治元年の念仏供養塔より古く、区史は、念仏講の存在が明暦2年まで遡れることも考えられると述べる。つづく万治2年にも、同じ場所に念仏講と推察される同行8人の供養塔が建てられた。",
        "year": 1656,
        "yearEnd": null,
        "yearText": "明暦2年（1656年）11月",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、欠損部分を「念仏講同行」と推察するにとどまり、明暦2年を念仏講の記録上の初出とは断定していない。区内で記録に確かに現れる最初の念仏講は、善福寺の万治元年（1658年）の塔とされる。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          },
          {
            "claim": "区史は、この塔を二度「明暦二年（一六五五）」と書く。明暦元年が1655年なので、明暦2年は1656年にあたり、西暦の添え書きが1年ずれている。年表では元号に合わせて1656年とした。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          }
        ],
        "relatedEvents": ["ev-1658-zenpukuji-nenbutsu-kuyoto"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-1571b5feff"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1667-oimura-nenbutsuko-todo",
        "name": "来迎院の門前に、「大井村念仏講中」と刻んだ供養塔が建てられる",
        "summary": "寛文7年、大井六丁目の来迎院の門前に、「当座道場 大井村念仏講中」と刻んだ笠付宝塔型の供養塔が建てられた。願主は然誉念信。",
        "description": "区史によれば、寛文7年に建てられた、大井六丁目の来迎院の門前に建てられた笠付宝塔型の供養塔には、「当座道場 大井村念仏講中」の文字と、阿弥陀の名号、願主の然誉念信の名が刻まれている。区史は、これらの銘文から、大井村には江戸時代の初期に念仏講があったことがわかるとする。",
        "year": 1667,
        "yearEnd": null,
        "yearText": "寛文7年（1667年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1656-raikoin-nenbutsu-kuyoto-meireki"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-1571b5feff"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1669-saikoji-onna-nenbutsuko",
        "name": "西光寺の墓地に、女性のみの念仏講とみられる供養塔が建てられる",
        "summary": "寛文9年9月8日、大井四丁目の西光寺の墓地に、念仏講中の舟型の阿弥陀如来の供養塔が建てられた。女性12人の名が刻まれ、区史は、女性だけの念仏講があったとみる。",
        "description": "区史によれば、大井四丁目の西光寺の墓地の入口に、「寛文九己酉天九月八日為念仏講中」と刻んだ舟型の阿弥陀如来像の供養塔が建てられた。この塔には「おいな」「おむつ」など女性の名前が12名刻まれていて、区史は、女性だけの念仏講があったこともわかるとする。",
        "year": 1669,
        "yearEnd": null,
        "yearText": "寛文9年（1669年）9月8日",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1667-oimura-nenbutsuko-todo"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-6840966074"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1798-hozenji-hyakuban-junrei-to",
        "name": "江戸の戸田清蔵が、百番観音巡礼の記念に法禅寺の墓地へ供養塔を建てる",
        "summary": "寛政10年7月、江戸青山権田原の戸田清蔵が、西国・坂東・秩父の百番の観音霊場を巡った記念に、北品川二丁目の法禅寺の墓地に供養塔を建てた。",
        "description": "区史によれば、北品川二丁目の法禅寺の墓地に建てられた供養塔は、寛政10年7月に江戸青山権田原の戸田清蔵が建てたものである。西国三十三、坂東三十三、秩父三十四の合わせて百番の観音霊場を巡礼した記念で、先祖代々の供養も兼ね、各霊場の土を少しずつ持ち帰って塔の下に納めたことが銘文からわかる。区史は、戸田は区内の住民ではなく、当時の法禅寺の檀徒と思われると述べる。",
        "year": 1798,
        "yearEnd": null,
        "yearText": "寛政10年（1798年）7月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-2de8c135d9"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「観音の信仰」1011〜1015頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1789-anyoin-junrei-bato-kannon-to",
        "name": "桐ケ谷村の馬捨場に、燈伝が百か所巡礼を記念して馬頭観音の供養塔を建てる",
        "summary": "寛政元年、桐ケ谷村の馬捨場に、「奉順礼西国秩父坂東供養」と刻んだ馬頭観音の供養塔が建てられた。願主の燈伝は桐ケ谷村の人とみられる。塔は区史の刊行時には、西五反田四丁目の安養院の境内にあった。",
        "description": "区史によれば、寛政元年造立の馬頭観音の供養塔には「奉順礼西国秩父坂東供養」と刻まれ、願主の燈伝が百か所の巡礼を果たしたことがわかる。塔はもと桐ケ谷村の馬捨場に建てられていたので、燈伝は桐ケ谷村の住民と推察される。区史が刊行された昭和48年（1973年）の時点では、塔は西五反田四丁目の安養院の境内にあった。この塔には「念仏講中」の文字も刻まれ、区史は、このころ桐ケ谷村にも念仏講があったことが推察されるとする。",
        "year": 1789,
        "yearEnd": null,
        "yearText": "寛政元年（1789年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「観音の信仰」1011〜1015頁"
          },
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「念仏講」1051〜1055頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1828-ikibashi-matsubara-kannon-dohyo",
        "name": "居木橋村の松原氏が建てた道標に、観音の種子が刻まれる",
        "summary": "文政11年3月、居木橋村の名主松原氏が村内に建てた石造の道標2基に、観音の種子が刻まれた。観音寺に観音堂を設けた松原氏の観音信仰によるとみられる。",
        "description": "区史によれば、居木橋村の観音寺（大崎三丁目）には、如意輪観音を本尊とする観音堂が設けられ、区史は、大檀那である居木橋村の名主松原氏の観音信仰によるものと推察する。松原氏が村内各所に建てた石造の道標にも観音の種子が刻まれ、文政11年3月に造立された2基が、区史の刊行された昭和48年（1973年）の時点では、西品川三丁目の貴船神社の境内と、西品川一丁目の国鉄東京南局大崎寮の構内に残っていた。",
        "year": 1828,
        "yearEnd": null,
        "yearText": "文政11年（1828年）3月",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「観音の信仰」1011〜1015頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1793-kaiganji-amida-zazo",
        "name": "品川宿の人々が費用を出し合い、海晏寺に石造の阿弥陀如来坐像を建てる",
        "summary": "寛政5年5月、品川宿の南北の宿・歩行新宿のほか、猟師町・浜川町、高輪・芝大木戸の茶屋まで加わって、海晏寺に阿弥陀如来坐像を建てた。天下泰平・国土安穏が願われた。",
        "description": "区史によれば、南品川五丁目の海晏寺に建てられた石造の阿弥陀如来坐像の台石には、寛政5年5月の年紀と、天下泰平・国土安穏を願う銘文が刻まれている。願主には、北本宿・南本宿・歩行新宿の旅籠屋、茶屋、芸者、旅籠屋の若者たちのほか、洲崎猟師町・御林町・浜川町の漁民、高輪や芝大木戸の茶屋の経営者までが名を連ねる。区史は、品川宿の人々が費用を出し合って造立したことがわかり、庶民の切実な願いが読み取れると述べる。",
        "year": 1793,
        "yearEnd": null,
        "yearText": "寛政5年（1793年）5月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1495-kaiganji-gorinto"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-0eb88578f1"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「庶民の願い」1004〜1007頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1812-kamiosaki-himachi-sadame",
        "name": "上大崎村が、全戸で行う一村日待を取り決める",
        "summary": "文化9年、上大崎村は、毎年9月22日の夜に地借・店借まで全戸が集まって日待を行い、翌23日に当番が帳面を引き継ぐと定めた。",
        "description": "区史によれば、雉子神社所蔵の「上大崎村年行事留帳」の冒頭に、文化9年に上大崎村の村民が日待について取り決めた「定」が記されている。毎年9月22日の夜に、地借・店借まで残らず村中が集まって日待を行い、翌23日に、その年の当番が次の年の当番へ諸勘定と帳面を引き渡すとある。日待は村中の安全と豊年・豊作を祈るものとされた。上大崎村では当番を毎年5名ずつ選び、代表を当番、ほかの4名を下番と呼び、日待のときに交替して事務を引き継いだ。",
        "year": 1812,
        "yearEnd": null,
        "yearText": "文化9年（1812年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「お日待」1049〜1051頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1859-kamiosaki-mishima-inari-matsuri",
        "name": "上大崎村で、二月初午の三嶋稲荷の祭礼の費用を戸ごとに出し合う",
        "summary": "安政6年の「上大崎村年行事留帳」には、二月初午の三嶋稲荷祭のために、本百姓・地借・店借が負担金を出したことが記録されている。区史は、購入品から赤飯を炊いて共同飲食したと推測する。",
        "description": "区史によれば、雉子神社所蔵の「上大崎村年行事留帳」の安政6年の記録に、二月初午の三嶋稲荷社の祭礼の費用が記されている。本百姓は1戸当たり48文と餅米5合・白米4升、地借は32文、店借は24文を出し、合わせて3貫124文を集めた。支出は1貫128文で、赤飯や煮しめのための小豆・醤油・豆腐のほか、朱塗りの鳥居の塗り替えとみられる紅殻、御初穂200文が含まれる。区史は、御初穂は神職に祈祷を頼んだ費用だろうと推測する。区史は、小豆・醤油・豆腐などの購入品から、赤飯や煮しめをつくって共同飲食が行われたと推測する。",
        "year": 1859,
        "yearEnd": null,
        "yearText": "安政6年（1859年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "life",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（六）生活と文化「稲荷の信仰」1061〜1066頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1684-shimo-hebikubo-kusasen",
        "name": "下蛇窪村の年貢免状に、小物成の草銭が初めて記される",
        "summary": "貞享元年の年貢免状に、下蛇窪村の小物成として草銭永84文が初めて記された。それまで課税されなかった林野での採草に、この年から課税された。",
        "description": "区史によれば、下蛇窪村には延宝8年からの年貢免状があるが、小物成が初めて見えるのは貞享元年の免状で、「当子改 永八拾四文 草銭」とある。「当子改」の肩書があることから、区史は、この年から始まった課税と断定している。草銭は、村内かその周辺の林野で草を採る便益にかかる雑税と区史は解釈する。金額は小さいが、それまで課税されなかった林野での採草に、この年から小物成がかかるようになった変化に区史は注目する。区史は、この時期が五代将軍綱吉が堀田正俊を国用掛に任命して、年貢増徴を軸に幕府財政の建て直しに取り組んでいた時期にあたることから、草銭の新設もその動きの一環だったろうと推測する。",
        "year": 1684,
        "yearEnd": null,
        "yearText": "貞享元年（1684年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1695-shimo-hebikubo-kenchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「下蛇窪村の場合」554〜557頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1697-shimo-hebikubo-nosen-yabusen",
        "name": "下蛇窪村の小物成が、元禄10年分から草銭に代わって野銭・藪銭になる",
        "summary": "元禄10年分の年貢免状から、下蛇窪村の小物成は草銭に代わって、野銭永49文と藪銭永16文になった。免状は翌年3月に交付された。",
        "description": "区史によれば、下蛇窪村の小物成の草銭永84文は元禄9年まで同額で続いたが、元禄10年の年貢免状から姿を消し、代わって野銭永49文（反別2反4畝16歩）と藪銭永16文（反別1反19歩）が記される。この年は、前年から織田信久を総奉行とする武蔵国総検地が行われており、その結果の新しい検地帳の配付がおくれたため、免状は例年の11月でなく、翌元禄11年3月に交付された。区史は、野銭・藪銭という新しい小物成が現れたのを新検地による新しい税法の結果とする。草銭を課されていた土地の一部が検地で耕地に繰り込まれ、残る部分のうち2反4畝16歩に野銭、1反19歩に藪銭がかけられたものと考えるべきだとする。野銭・藪銭は、この元禄10年分の初出から天保13年まで同じ額で続いた。",
        "year": 1697,
        "yearEnd": null,
        "yearText": "元禄10年（1697年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1684-shimo-hebikubo-kusasen",
          "ev-1695-shimo-hebikubo-kenchi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「下蛇窪村の場合」554〜557頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1697-oimura-kenchi-mizucho-komononari",
        "name": "大井村の検地水帳の末尾に、百姓林・藪・野・芝にかかる小物成が記される",
        "summary": "元禄10年12月の大井村の検地水帳の末尾に、百姓林・百姓藪・野・芝原の面積と、反ごとの小物成が書かれた。",
        "description": "区史によれば、元禄10年12月の大井村の「検地水帳」の末尾には、松・杉・雑木の百姓林4町4反9畝8歩（91か所）に林銭永1貫123文（1反につき25文を毎年定納）、百姓藪3町7反5畝26歩（46か所）に藪銭永564文（1反につき15文）、萱・芦の野1町8反5畝1歩（44か所）に野銭永555文（1反につき30文）、芝原2町5反12歩（30か所）に芝銭永125文（1反につき5文）と書かれている。区史は、これによって林銭が百姓林、藪銭が百姓藪、野銭が萱・芦の生える百姓所持の野、芝銭が百姓所持の芝地にかかる小物成だったことがわかるとし、同じ性格の小物成が下蛇窪村などにもあったと推測する。区史は、原野・山林は江戸時代には原則として領主の所有だが、一定の貢租を取って農民に占有を許す場合があったと説明している。",
        "year": 1697,
        "yearEnd": null,
        "yearText": "元禄10年（1697年）12月",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "文化11年の大井村の年貢免状では、芝銭が永57文（反別1町1反4畝5歩）と書かれ、元禄10年の検地水帳の芝銭永125文（反別2町5反12歩）より少ない。区史はこの違いに触れていない。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「大井村の場合」558〜561頁"
          }
        ],
        "relatedEvents": ["ev-1697-shimo-hebikubo-nosen-yabusen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「大井村の場合」558〜561頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1792-osai-sakanadai-kinno",
        "name": "寛政4年から、御菜八か浦の鮮魚上納が代金の銭納になる",
        "summary": "寛政4年以降、御菜八か浦の江戸城への鮮魚上納は、上納した鮮魚の代金の平均の7割を銭で納める形に改まった。品川浦と大井御林浦もこの八か浦に含まれる。",
        "description": "区史によれば、御菜八か浦は、品川浦・大井御林浦（以上品川区）、本芝浦・芝金杉浦（以上港区）、羽田浦（大田区）、生麦浦・新宿浦・神奈川浦（以上横浜市）で、鮮魚を魚初穂として江戸城に上納する風習があった。区史は、その始まりは正確にはわからないとしつつ、天正18年に関東入国の徳川家康の船が芝浦で洲に乗り上げたとき、近辺の漁師が舟を出して助け、その恩に報いて鮮魚を上納するようになったという話を紹介する。この風習は寛政3年まで続いたが、寛政4年以降は、安永3年から寛政3年までの18年間の上納鮮魚を代金に見積もり、その平均の7割を銭で納めることになった。寛政4年分の「南品川宿年貢皆済目録」には御菜肴代永3貫630文5分の項目がある。区史は、文化11年の大井村の年貢免状にある御菜肴代銭28貫900文も、この金納になった上納鮮魚が大井村に割り掛けられたものとみる。",
        "year": 1792,
        "yearEnd": null,
        "yearText": "寛政4年（1792年）",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "admin",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1826-taiami-sojo",
          "ev-1840-isotsuki-sojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「大井村の場合」558〜561頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1814-oimura-menjo-komononari",
        "name": "大井村の年貢免状に、海苔運上・水車運上・砂利運上などの小物成が記される",
        "summary": "文化11年の大井村の年貢免状には、林銭・藪銭・芝銭・野銭のほか、御菜肴代や海苔運上、水車運上、砂利運上などが小物成として書かれている。",
        "description": "区史によれば、大井村の文化11年の年貢免状には、林銭永1貫123文、藪銭永564文、芝銭永57文、野銭永555文のほか、御菜肴代銭28貫900文（永4貫280文2分、金1両につき銭6貫750文の換算）、海苔運上永25貫515文9分（酉年から丑年までの5か年季）、水車運上永1貫20文、砂利運上永200文が書かれている。区史は、種類が下蛇窪村などよりはるかに多いとする。海苔運上は品川沖の江戸湾でつくる海苔の収入にかかるもので、永25貫余とかなりの高額と区史は述べる。水車運上は水車稼ぎ、砂利運上は大井海岸での砂利採取にかかる課税である。",
        "year": 1814,
        "yearEnd": null,
        "yearText": "文化11年（1814年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1697-oimura-kenchi-mizucho-komononari",
          "ev-1792-osai-sakanadai-kinno"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（三）貢租「大井村の場合」558〜561頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1738-rokugo-watashi-shinagawajuku",
        "name": "品川宿が六郷川の渡船場の運営を願い出て許されるが、翌年、申立の偽りが知れて取り上げられる",
        "summary": "元文3年、品川宿は困窮を理由に、六郷川の渡船場を川崎宿と一年おきに運営したいと願い出て許された。翌年、申立の偽りが知れて、問屋・名主らが退役を命じられ、渡場は川崎宿に返された。",
        "description": "区史によれば、六郷川は貞享3年6月に橋が流失してから舟渡になり、川崎宿の会所が渡船賃を取っていた。元文3年、品川宿は、困窮して馬持が退転し、往還御用が勤めにくいことを理由に、川崎宿と一年おきに渡し場を運営したいと代官伊奈半左衛門の役所に願い出て、同年2月に許可された。南品川が特に困窮しているとして、同年8月から翌年7月末までは南品川だけが引き受け、その次の一年は川崎宿、その次は南北品川が一体で引き受け、以後は川崎宿と一年おきに勤める取り決めだった。川崎宿は反対したが、代官所は品川宿の言い分を聞き入れた。ところが、願書では本宿と違って往還入用がかからず困窮もしていないとして加わっていなかった歩行新宿が、許可がおりてから、往還入用を負担しているとして加入を願い出たため、道中奉行の水野忠伸の調べとなった。その結果、南北品川の問屋・名主が偽りの申立をしたことが判明し、翌元文4年3月、北品川町の名主問屋権左衛門ら北品川町と南品川町の問屋・名主6人が退役を命じられ、50日の戸〆に処された。六郷の渡場は品川宿から取り上げられて川崎宿へ返され、代わりに南品川へ金344両が下付された。",
        "year": 1738,
        "yearEnd": 1739,
        "yearText": "元文3年（1738年）〜元文4年（1739年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「六郷川の渡船賃」804〜806頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1827-shinagawa-yoriba-ukesho",
        "name": "品川宿の年寄・問屋・名主が、関東取締出役の名をかたる者を帳面に記し、廻村の際に届けると誓う",
        "summary": "文政10年9月、品川宿の年寄・問屋・名主は連名で関東取締出役に請書を出し、役人の案内と称する者の姓名や、出張役人の休泊を帳面に記して、廻村の際に届けると誓った。",
        "description": "区史によれば、文政10年に組合村が結成されるにあたって、品川宿は47か村をまとめて一つの寄場組合をつくろうとしたが、諸事情で南北品川の品川宿だけが一つの寄場組合をつくることになった。武蔵国全体でも、内藤新宿・檜原・駒込・仙波・大宮・板橋のほか例の少ない特異な事例で、その事情は明らかでないと区史は述べる。文政10年9月、品川宿の年寄・問屋・名主は、連名で関東取締出役に「差上申御請書之事」を差し出した。その内容は、町奉行・関東取締出役・火付盗賊改の案内の者と称して宿に来て、旅籠屋の旅人をむやみに改めたり、御用宿を申し付けて木銭米代だけで、あるいはそれも払わずに泊まったりする者があれば、指示した者の姓名と、実際に来た者の名前・住所を帳面に記し、廻村の際に申し出る、また出張役人が休泊したときは、その姓名と連れの小者・案内の者まで帳面につけ、廻村の際に必ず見ていただく、というものである。",
        "year": 1827,
        "yearEnd": null,
        "yearText": "文政10年（1827年）9月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1827-oimori-yoriba-kumiai",
          "ev-1805-kanto-torishimari"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「品川寄場組合」492〜494頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1828-shinagawa-konin-wakamono-nakama",
        "name": "品川宿が、若者の仲間づくりを禁じ、五人組を中心に悪事を防ぐと請ける",
        "summary": "文政11年6月、品川宿は関東取締出役の申渡しに対する請証文を出し、若者が仲間を結ぶことを禁じて、五人組を中心に悪事を防ぐと誓った。",
        "description": "区史によれば、文政11年6月の「御取締被仰渡御請証文小前連印書上帳」は、前書と、二か条の後書からなる。前書では、若者たちが仲間をつくり、仲間内で意見が合わないと争って出入になることがあるが、仲間を立てること自体が不法なので、今後はさせない、不埓者が出たら五人組の者が忠告し、聞かなければ村役人へ申し出て意見を加えさせる、万事五人組が中心になって解決する、と記す。「村方五人組帳之内書抜」として、宿内の者は脇百姓・家抱・前地・店之者まで一人も漏れずに五人組に組織するともある。後書は、関東取締出役の申渡しのうち二か条を守るとして、品川宿一同が請印を押したものである。区史は、この請書が村方の組合議定書とかなり形式・内容を異にするとし、それが宿と村の機能の違いによるのかには疑問が残るとする。",
        "year": 1828,
        "yearEnd": null,
        "yearText": "文政11年（1828年）6月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1827-shinagawa-yoriba-ukesho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（二）行政組織「品川寄場組合」492〜494頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1697-kirigaya-kenchi",
        "name": "桐ケ谷村が武蔵国総検地を受け、石高が306石余と定まる",
        "summary": "元禄10年の武蔵国総検地で、桐ケ谷村の石高は306石1斗1升5合とされた。享保17年に新田が加わって367石3斗5升となり、幕末まで続いた。",
        "description": "区史によれば、元禄10年の武蔵国総検地によると、桐ケ谷村の田畑屋敷は合わせて45町5反9畝14歩で、石高は306石1斗1升5合とされた（『大崎町誌』による）。これに享保17年に新田を高入れして、石高は367石3斗5升となり、幕末まで続いたと区史は述べる。桐ケ谷村は荏原郡の東境にあり、東を相州街道が通る村で、小名は幡ケ谷・幡ケ谷上・花ケ谷・上の池・座頭窪・禿山・山伏塚の七つである。",
        "year": 1697,
        "yearEnd": null,
        "yearText": "元禄10年（1697年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「桐ケ谷村」426〜428頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1777-hatago-hikite-sen-haishi",
        "name": "品川宿の旅籠屋が引手銭の廃止を決め、代官所の命令で旅籠屋仲間の改所が設けられる",
        "summary": "安永6年、品川宿の旅籠屋は、引手茶屋へ払う引手銭の廃止を決め、代官所がこれを命じた。代わりに旅籠屋仲間の改所が設けられたが、同年12月に茶屋へ一部を渡すことになった。",
        "description": "区史によれば、品川宿では、旅籠屋が旅人を連れてきた茶屋へ引手銭を払う習慣が広まり、競って増銭して250文ぐらいまでせり上がった。旅籠の酒食代が銀10匁・銀7匁5分と決まっているなかから引手銭を出すと利益がなくなり、借金が年々増えて身上を維持できなくなった。安永6年に宿内で相談して、旅籠屋が出す引手銭の廃止を決め、支配の代官所へ願い出ると、代官所が旅人引手銭の廃止を命じた。その代わりに旅籠屋仲間の改所が建てられ、旅人一人につき銭100文を改所へ持参し、当番の旅籠屋と店頭が取り調べて、宿内の身元の確かな商人に預け、11月晦日限りに勘定して旅籠屋へ配当することになった。改所の費用は旅人一人一日6文の割で、六文銭とよばれた。区史は、引手銭を止めたためか休泊者が減り、茶屋が引手銭の復活を願い出たため、同年12月になって、刎銭100文のうち24文を茶屋へ渡すことにしたと述べる。",
        "year": 1777,
        "yearEnd": null,
        "yearText": "安永6年（1777年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「引手茶屋」775〜780頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1809-hatago-hikite-ryo-gin6bu",
        "name": "銭相場の下落で困窮した品川宿の旅籠屋が、旅籠の酒食代を時の相場で決め、引手料を銀6分にする",
        "summary": "文化6年、銭相場の下落で旅籠屋が困窮したため、品川宿は旅籠の酒食代を時の相場で決めることにし、茶屋の引手料も銀6分にした。",
        "description": "区史によれば、安永6年の引手銭の取り決めのあと、33年間は旅籠屋の数が減らずにきたが、文化年間になって銭相場が下落し、以前は金1両に銭5貫500〜600文ほどで旅籠の酒食代を決めていたのが、1両に6貫900文か7貫ぐらいになって、旅籠屋は困窮した。そのため文化6年に、旅籠の酒食代は時の相場で決めることとし、茶屋の引手料も銀6分にした（『品川町史』上巻による）。",
        "year": 1809,
        "yearEnd": null,
        "yearText": "文化6年（1809年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1777-hatago-hikite-sen-haishi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「引手茶屋」775〜780頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1828-samisen-geishi-kinshi",
        "name": "品川宿で、三味線芸師の名目で女を抱えることが、勘定奉行から禁じられる",
        "summary": "文政11年、勘定奉行は、三味線芸師の名目で女を抱え、芸が未熟なら他へ住み替えさせるやり方を、食売女にまぎらわしいとして禁じた。",
        "description": "区史によれば、文政11年に、品川宿では三味線芸師の名目で女を抱えておき、芸が未熟であればほかへ住み替えさせるなど、食売女にまぎらわしいことをしているとして、勘定奉行から禁止された。区史は、これを、高輪の茶屋が女芸者を置いて遊興の相手にし、遊女や食売女と変わらなくなって、吉原や品川から営業妨害で訴えられたという話と同じようなものとして挙げている。",
        "year": 1828,
        "yearEnd": null,
        "yearText": "文政11年（1828年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「引手茶屋」775〜780頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1831-hatago-hikite-kaisho-teisoku",
        "name": "品川宿の旅籠屋が、代官所の取締りで引手料を会所で取りまとめ、天保7年に規約を改める",
        "summary": "天保2年、代官所の取締りで、旅籠屋仲間が会所をつくって引手料を取りまとめることにし、会所を通さない払いが出たため天保7年に規約を改めた。",
        "description": "区史によれば、品川宿で茶屋へ払う引手料は、天保2年には銭50〜60文から100文にも及び、さらに音物までやるようになった。同年に支配代官所の取締りがあって、旅籠屋仲間が会所を建てておき、引手茶屋から案内された旅人の旅籠代を、会所から茶屋へ取集人を出して集めることにした。旅籠屋からは旅人一人につき銭100文を出して積み立て、うち48文を毎月5日に茶屋へ宿引料として渡し、残りの48文を五節句に旅籠屋へ配当して、そこから会所の費用を出すという取り決めだった。ところが旅籠屋と茶屋が馴れ合って、会所を通さずに茶屋へ引手料を多く払う者が出て、会所の費用も不足したため、天保7年に規約を改め、旅籠代は旅籠屋が毎朝直接茶屋から集め、そのうちから100文と諸雑費分を会所へ出すことにした。不正を防ぐため旅籠屋仲間から順番に出勤することや、茶屋の払いが滞れば旅籠屋との引合を断ることなども決めた。",
        "year": 1831,
        "yearEnd": 1836,
        "yearText": "天保2年（1831年）〜天保7年（1836年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1809-hatago-hikite-ryo-gin6bu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「引手茶屋」775〜780頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1835-shukuba-torishimari-mizujaya-geishi",
        "name": "宿々取締りの役人が出役し、品川宿の水茶屋61人・芸師50人も風俗を取り締まられる",
        "summary": "天保6年、宿々取締りの役人が出役して食売女の風俗などを改めたとき、品川宿の水茶屋61人と芸師50人も取締りを受け、衣類や髪飾りを質素にするよう申し渡された。",
        "description": "区史によれば、天保6年に、宿々取締りの役人が出役して食売女の風俗などを改めたとき、品川宿内の水茶屋61人と芸師50人も取締りを受けた。茶屋の妻・娘・下女および芸師らは、衣類や髪飾りに質素な品を用い、旅籠屋へ立ち入るときはもとより、宿内を通行するときにも目立つ風俗をしないこと、旅人が好んでも、往還通りの茶屋の表二階で音曲などをしないことなどを申し渡された（『品川町史』中巻による）。",
        "year": 1835,
        "yearEnd": null,
        "yearText": "天保6年（1835年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1828-samisen-geishi-kinshi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「引手茶屋」775〜780頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1698-shinagawajuku-jishi-menkyochi",
        "name": "品川宿の地子免許地が、元禄11年に5000坪増えて1万5000坪になる",
        "summary": "元文元年の資料によれば、元禄11年に品川宿の地子免許地が5000坪増え、1万5000坪になった。『品川町史』は、慶長6年の5000坪が寛永17年と元禄11年に5000坪ずつ増えたとする。",
        "description": "区史によれば、品川宿の地子免許地（地子の免除を許された土地）は、元文元年の資料では、元禄11年に5000坪増加して1万5000坪になったとされる。『品川町史』も、慶長6年に5000坪であったのが、寛永17年に5000坪を増し、元禄11年にさらに5000坪を増したとしている。同じ節で区史は、東海道の宿が出す馬の数が慶長6年に36疋と定められ、その後に増えた年代は不分明であるとし、寛永10年か17年か不明だが、そのころから品川宿の100人・100疋の定数が決まったものであろうと推測している。",
        "year": 1698,
        "yearEnd": null,
        "yearText": "元禄11年（1698年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "transport"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、『新編武蔵風土記稿』が、寛永17年に曽根源左衛門・伊奈半十郎が巡見して伝馬の数を100疋に増し、品川宿の地子免許地も1万5000石にしたとすることを紹介する。元文元年の資料や『品川町史』は、元禄11年に5000坪が増えて1万5000坪になったとしており、区史は年代の食い違いを決めていない。",
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「提供人馬の数」634〜636頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「提供人馬の数」634〜636頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1915-sonoike-osaki-iten",
        "name": "園池工具製作所が本郷から大崎町居木橋へ移る",
        "summary": "大正4年、園池工具製作所は工場の移転拡張のため、大崎町居木橋に約3,000坪の土地を買い、木造の工場を建てて本郷千駄木町から移った。付近は水田か雑木林だったという。",
        "description": "区史によれば、前身の池田工具製作所は明治45年6月に本郷千駄木町で始まり、大正3年3月に園田武彦が5万円を出資して共同経営となり、二人の頭文字から園池工具製作所と名乗った。千駄木町の工場は騒音や悪臭で近隣から苦情が出て、地盤も軟弱だったため、城南か京浜地方への移転が計画された。選ばれたのは電力に恵まれた明電舎の南隣で、約1,250坪の木造工場と約23坪の2階建て事務所を建てた。区史は、この移転を機に陸軍砲兵工廠・海軍工廠・唐津鉄工所から技術者を招き、工具メーカーから工作機械メーカーへ進んでいったと述べる。",
        "year": 1915,
        "yearText": "大正4年（1915年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1919-sonoike-sogi",
          "ev-1920-sonoike-sogi-18days"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「工具の園池製作所」313〜316頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1916-masaki-ichikawa-oimachi-iten",
        "name": "真崎市川鉛筆が大井町の後藤毛織工場を買い取って移る",
        "summary": "大正5年、真崎市川鉛筆は創業地の内藤新宿を離れ、大井町の後藤毛織の工場を9万5,000円で買い取って移転した。第一次大戦でドイツ製の輸出が途絶え、鉛筆の需要が高まっていた時期にあたる。",
        "description": "区史によれば、真崎市川鉛筆は明治41年に資本金10万円で設立され、真崎が製造、日本橋の輸入雑貨商の市川商店が販売を受け持って「月星鉛筆」を作った。最高級品のコッピー鉛筆の製造技術では他社に引けを取らなかったという。大井町の工場はもと後藤毛織のものだった。",
        "year": 1916,
        "yearText": "大正5年（1916年）",
        "era": "taisho",
        "areas": ["oi"],
        "categories": [
          "industry",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1892-goto-keori-oimura",
          "ev-1929-goto-keori-hatan",
          "ev-1964-mitsubishi-enpitsu-honsha"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「真崎市川鉛筆の分裂と真崎大和鉛筆の設立」344〜345頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1925-masaki-yamato-gappei",
        "name": "真崎鉛筆と大和鉛筆が合併し、真崎大和鉛筆会社が誕生する",
        "summary": "大正14年4月17日、黒芯に強い真崎鉛筆と色鉛筆に強い大和鉛筆が、ともに赤字経営のなかで合併し、真崎大和鉛筆会社となった。5月には資本金を25万円に増やした。",
        "description": "区史によれば、大正10年に真崎鉛筆は販売を受け持っていた市川商店と決裂し、その後も経営は好転しなかった。大和鉛筆は横浜で大正7年に発足した色鉛筆の会社で、関東大震災からは早く立ち直ったが、大正13年11月に隣の工場からの出火で全焼していた。合併時の資本金は13万5,000円で、5月20日に25万円へ増資し、社長には大和鉛筆の近藤賢二がついた。創立記念の特売は3か月の期間中、毎月10万〜12万円の売り上げがあったと区史は伝える。",
        "year": 1925,
        "yearText": "大正14年（1925年）4月17日",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1916-masaki-ichikawa-oimachi-iten",
          "ev-1927-masaki-pencil-sogi",
          "ev-1964-mitsubishi-enpitsu-honsha"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 2 近代工業の展開「真崎市川鉛筆の分裂と真崎大和鉛筆の設立」344〜345頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1887-kamenokomatsu-kaido",
        "name": "品川教会が北品川に「亀ノ甲松会堂」を建てる",
        "summary": "明治20年7月、品川教会は北品川宿の長者町に新しい会堂を建築し、9月17日に献堂式を行った。敷地の松が亀に似ていたため亀ノ甲松会堂と呼ばれ、屋根の十字架が地元の人の目には異国風に映った。",
        "description": "区史によれば、会堂は瓦葺き木造平屋建てで、旧目黒川が氾濫するたびに浸水したという。費用は青物横町の会堂と土地を売った260円を基金にしたが、総額980円78銭には足りず、築地ミッションの援助150円や信徒16人の献金などを充て、不足分は長老の梅田源左衛門と堀口孫次郎から350円を借りて払った。この借金と累積した赤字は、のちに外国ミッションの補助金と梅田の特別献金で完済された。区史は、教会財政の苦しさがうかがえると述べる。",
        "year": 1887,
        "yearText": "明治20年（1887年）7月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1877-shinagawa-kyokai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「品川教会の移転」151〜152頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1898-kamenokomatsu-baikyaku",
        "name": "品川教会が亀ノ甲松会堂を日本聖公会の聖馬利亜教会に売る",
        "summary": "明治31年10月、品川教会は大破した亀ノ甲松会堂を修繕する力がなく、英国監督教会（日本聖公会聖馬利亜教会）に売却した。以後、礼拝は信徒の家や廃校になった知本小学校の跡を借りて行われた。",
        "description": "区史によれば、売却後の礼拝はしばらく長老の梅田角蔵宅（南品川東広町）で行い、明治32年9月からは知本小学校の跡を借りた。同年8月、官公私立学校での宗教行事を禁じた文部省訓令12号の影響で、同校が廃校になったためである。翌33年9月からは知本幼稚園を仮会堂とした。区史の注によれば、日本聖公会の伝道は明治28年9月に北品川宿に定住した伝道師が始め、聖馬利亜聖堂は明治31年11月1日に設けられている。",
        "year": 1898,
        "yearText": "明治31年（1898年）10月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1887-kamenokomatsu-kaido"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「品川教会の推移」152〜153頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1922-oimachi-kyokai-kaisho",
        "name": "品川伝道教会が自給独立を回復し、日本基督大井町教会となる",
        "summary": "大正11年、品川の教会は自給独立を回復し、名称を日本基督大井町教会に改めた。明治40年に独立できず伝道教会へ格下げされた教会が、大井町の日曜学校を足がかりに立ち直った。",
        "description": "区史によれば、品川教会は明治40年に自給独立が不可能となり、日本基督品川伝道教会に格下げされた。明治44年に大井町で日曜学校が始まって教勢がやや活気づき、大正8年から教会は大井町409番地の大井日曜学校内に置かれた。昭和16年にはプロテスタント各派の合同で日本基督教団ができ、現在の日本基督教団大井町教会になったと区史は記す。",
        "year": 1922,
        "yearText": "大正11年（1922年）",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は日本基督教団の成立を昭和16年11月と記す。教団の公式沿革は、昭和16年6月24〜25日の創立総会で各派の合同が実現して教団が成立したとしており、成立の月が合わない。年表では成立月を書かず、区史の「昭和16年」だけを採った。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「品川教会の推移」153頁"
          }
        ],
        "relatedEvents": ["ev-1877-shinagawa-kyokai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川 8 新しい宗教事情「品川教会の推移」153頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1940-fukai-giin-senkyo",
        "name": "候補者が政党を名乗る最後の東京府会議員選挙が行われる",
        "summary": "昭和15年6月の東京府会議員選挙は、区史によれば候補者が政党を名乗る最後の選挙となった。品川区は民政党3人と政友会1人が当選し、荏原区は政友会2人と民政党1人が当選した。",
        "description": "区史によれば、府全体では民政党が絶対多数をとり、前回大きく伸びた社会大衆党は1人しか当選しなかった。品川区では大橋清太郎・中島勝五郎・西本啓（民政党）と石原永明（政友会）が当選し、社会大衆党の植田重義は1,900票余りで6位だった。荏原区では鏑木小平次・斎藤卯助（政友会）と平沢忠七（民政党）が当選し、社会大衆党の飯田五平は3,700票余りで次点に終わった。棄権率は品川区37.2％、荏原区39.3％と高く、区史は棄権防止の呼びかけにもかかわらずだと注意を促している。",
        "year": 1940,
        "yearText": "昭和15年（1940年）6月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1936-kukai-giin-senkyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「翼賛政治体制と選挙」706〜707頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1940-kukai-giin-senkyo-shintaisei",
        "name": "新体制運動のもとで、品川・荏原両区の区会議員選挙が行われる",
        "summary": "昭和15年11月、旧体制の選挙法による区会議員選挙が行われた。品川区は定員44人のうち前職が19人、荏原区は定員40人のうち前職が15人にとどまる大幅な入れ替わりとなり、棄権率は4割を超えた。",
        "description": "区史によれば、この選挙は政党が解消されたあとの総選挙として、政党の別への興味が薄いと新聞に評されていた。荏原区では、新人とされた者のなかに元議員5人、前回の落選者5人が含まれ、純粋の新人は15人ほどだった。棄権率は品川区45.3％、荏原区42.4％で、区史は「新体制」の掛け声にもかかわらず区民の関心は低かったとみている。同じ年の10月には、斯波貞吉と麻生久の死去に伴う東京第5区の衆議院議員補欠選挙もあり、大橋清太郎と広川弘禅が当選したが、第5区全体の棄権率は73％だった。",
        "year": 1940,
        "yearText": "昭和15年（1940年）11月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1936-kukai-giin-senkyo",
          "ev-1940-fukai-giin-senkyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「翼賛政治体制と選挙」707〜708頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1942-yokusan-sosenkyo",
        "name": "翼賛選挙といわれる総選挙が行われ、東京5区の品川・荏原でも推薦候補が当選する",
        "summary": "昭和17年4月30日の総選挙は、政府主導で候補者を推薦する翼賛選挙だった。品川・荏原両区を含む東京5区では定員5人に23人が立候補し、推薦候補3人が当選した。棄権率は品川区16.2％、荏原区13.8％と低かった。",
        "description": "区史によれば、政府は昭和17年2月に翼賛政治体制協議会を結成して推薦候補を選び、東京5区では大橋清太郎・牧野賤男・四王天延孝・津久井龍雄・三上英雄の5人が推薦された。当選した推薦候補のうち四王天延孝は各区からまんべんなく票を集め、全国最高点だった。推薦を受けなかった東方会の本領信治郎も当選した。品川区では旧民政党の大橋清太郎が13,563票を得ており、区史は旧政党の地元の地盤の堅さがうかがえるとみる。棄権率が低かったことについて区史は、隣組による「狩り出し」の効果が想像されると述べている。",
        "year": 1942,
        "yearText": "昭和17年（1942年）4月30日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1937-dai20kai-sosenkyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「翼賛政治体制と選挙」708〜710頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1942-shikai-giin-senkyo",
        "name": "東京市会議員選挙が行われ、品川・荏原でも推薦制度のもとで候補者が絞られる",
        "summary": "昭和17年6月、1年延期されていた東京市会議員選挙が行われた。候補者の推薦制度がとられ、品川区では定員6人いっぱいの6人、荏原区では4人が推薦された。棄権率は品川区18.2％、荏原区17.5％だった。",
        "description": "区史によれば、推薦の母体として5月に東京市翼賛市政確立協議会がつくられ、市全体では定員180人に174人が推薦された。品川区では現職の西本啓・石山賢吉ほか4人、荏原区では現職の鏑木小平次・石井良太郎ほか2人が推薦されたが、自由に立候補した者も品川区で6人、荏原区で2人いた。厳しい選挙運動の制限のなか、立候補辞退者は前回の20人を大きく超えて38人に達した。市全体では推薦候補が130人当選し、品川区では推薦の新人1人が落選して非推薦の現職石原永明が当選、荏原区では推薦候補が全員当選した。区史は、町会や隣組による投票者の動員があったことがうかがえるとみる。",
        "year": 1942,
        "yearText": "昭和17年（1942年）6月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1942-yokusan-sosenkyo",
          "ev-1943-tosei-shiko"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「翼賛政治体制と選挙」710〜711頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1943-tokai-giin-senkyo",
        "name": "都制施行後の初の東京都会議員選挙が行われ、戦前最後の選挙となる",
        "summary": "昭和18年9月、都制施行後はじめての東京都会議員選挙が行われた。品川区は3議席に7人、荏原区は2議席に6人が立候補し、前議員が強みを見せた。区史によれば、区民にとって戦前最後の選挙になった。",
        "description": "区史によれば、東京市会・府会は昭和18年7月の都制施行で自然消滅し、都議の定数は100人とされた。戦局の悪化のなかで生産力増強を妨げないよう選挙運動は例がないほど厳しく制限され、候補者の推薦制度は選挙干渉との批判を受けて後退した。品川区では中島勝五郎・西本啓・石原永明が、荏原区では斎藤卯助・石井良太郎が当選し、昭和7年から市議だった鏑木小平次は定数削減の影響で落選した。棄権率は品川区28.9％、荏原区21.9％で、翼賛選挙のときを上回った。区史は、区民が生産増強や生活難に追われ、隣組による規制も弱まっていたためとみている。",
        "year": 1943,
        "yearText": "昭和18年（1943年）9月",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1943-tosei-shiko",
          "ev-1942-shikai-giin-senkyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 6 区行政の戦時体制（2）戦時体制下の選挙の動向「翼賛政治体制と選挙」711頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1946-sengo-hatsu-sosenkyo",
        "name": "戦後はじめての総選挙が行われ、品川・荏原の属する東京2区で社会党が6人当選する",
        "summary": "昭和21年4月10日、婦人参政権が認められて初めての総選挙が行われた。品川・荏原両区の属した旧東京5区は旧7区と合わさって定員12人の東京2区になり、3人連記で投票した。社会党が6人、共産党が1人、自由党が4人当選した。",
        "description": "区史によれば、この選挙は占領軍の民主化政策のなかで、選挙法の改正により婦人参政権と20歳選挙権が実現して行われた。全国の投票率は72％、婦人は67％だった。東京2区では加藤シヅエ・中村高一・河野密・鈴木茂三郎・松岡駒吉・荒畑勝三の社会党6人と共産党の徳田球一が当選し、自由党は大久保留次郎・花村四郎・栗山長次郎・広川弘禅の4人で、残る1議席を婦人候補の松谷天光光が占めた。河野密は7月に辞表を出して山花秀雄が繰り上げ当選し、広川弘禅は6月の再選挙で当選している。区史は、東京2区での社会党・共産党の躍進を、食糧危機のなかでの幣原内閣打倒や政治的空白の端緒的な表れとみる。",
        "year": 1946,
        "yearText": "昭和21年（1946年）4月10日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-matsuoka-komakichi", "pe-kato-shidzue"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「戦後選挙の動向」822〜823頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1947-shugiin-sosenkyo-tokyo2",
        "name": "衆議院議員総選挙で、品川区・大田区の東京2区から社会党の松岡駒吉・加藤シヅエが当選する",
        "summary": "昭和22年4月25日の衆議院議員総選挙で、品川区・大田区と島部からなる東京2区は定員3人に16人が立候補する激戦になった。社会党の現職の松岡駒吉・加藤シヅエが1・2位で当選し、自由党は菊池義郎1人にとどまった。",
        "description": "区史によれば、選挙法の改正で衆議院は大選挙区制限連記制から中選挙区単記制に改められ、この選挙は4月の統一選挙のひとつとして行われた。社会党はこの選挙で全国一四三議席を得て第一党になり、社会党・民主党・国民協同党の連立内閣が成立して社会党の片山哲が首相になった。",
        "year": 1947,
        "yearText": "昭和22年（1947年）4月25日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1947-ward-togo-process"],
        "relatedPeople": ["pe-matsuoka-komakichi", "pe-kato-shidzue", "pe-kikuchi-yoshiro"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「戦後選挙の動向」825頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1947-tokai-giin-senkyo-shinshinagawa",
        "name": "新しい品川区で初の東京都会議員選挙が行われ、社会党の大塚実が最多票で当選する",
        "summary": "昭和22年4月30日、品川・荏原が統合した新品川区で都会議員選挙が行われた。定員5人に19人が立候補し、大塚実・西本啓・石原永明・伊藤喜一・鏡省三が当選した。区史は、旧品川出身の前議員の強さと社会党の進出がうかがえるとみる。",
        "description": "区史によれば、立候補したのは自由党6・民主党5・社会党4・共産党2・無所属2の19人で、旧両区選出の都議3人も含まれていた。得票は、大塚実（社新）7,812、西本啓（民前）7,120、石原永明（自前）7,039、伊藤喜一（社新）6,542、鏡省三（自新）5,948で、次点は小野慶十（自新）の5,676だった。都全体では自由党が41議席、社会党が38議席で第二党となり、前議員の当選は24人にとどまった。",
        "year": 1947,
        "yearText": "昭和22年（1947年）4月30日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1947-ward-togo-process",
          "ev-1943-tokai-giin-senkyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「戦後選挙の動向」824頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1959-shoda-michiko-kekkon",
        "name": "品川区民の正田美智子さんが皇太子妃に決まり、翌年4月に結婚式が行われる",
        "summary": "昭和33年11月に品川区民の正田美智子さんが皇太子妃になると発表され、翌34年4月10日に結婚式が挙行された。区内の池田山周辺は祝賀の気分にあふれた。",
        "description": "『品川の歴史』によれば、この出来事はいわゆるミッチー・ブームを呼び、池田山周辺には祝賀気分があふれたという。同書は、このころ区民生活が高度成長期に入って変わり始め、家庭電化製品の普及や団地生活が広がっていったと続ける。",
        "year": 1959,
        "yearText": "昭和34年（1959年）4月10日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-shinagawa-no-rekishi",
            "locator": "近代・現代の品川 4 戦後と品川区の誕生「区民生活の変化」247頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1975-kucho-koosen-fukkatsu",
        "name": "区長公選が23年ぶりに復活し、準公選で選ばれた多賀榮太郎が公選区長になる",
        "summary": "昭和50年4月27日、地方自治法の改正にもとづいて23年ぶりに区長公選が行われた。先に準公選で選ばれていた多賀榮太郎が、文字どおりの公選区長となった。",
        "description": "『品川の歴史』によれば、区長公選は昭和27年の地方自治法の改正で廃止され、区民が区長を自分たちの手で選ぶ権利は20年ほど奪われたままだった。品川区民は区長準公選運動に強い関心を寄せ、昭和47年11月12日に区民投票を行った。同書は、この準公選が公選復活への布石になったとみる。",
        "year": 1975,
        "yearText": "昭和50年（1975年）4月27日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1972-kucho-junkosen-jorei",
          "ev-1947-ward-togo-process"
        ],
        "relatedPeople": ["pe-taga-eitaro"],
        "sources": [
          {
            "ref": "sgw-shinagawa-no-rekishi",
            "locator": "近代・現代の品川 4 戦後と品川区の誕生「品川区の発足」246頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1976-choki-kihon-koso-gikettei",
        "name": "区議会が「品川区長期基本構想」を議決し、2年後に基本計画の素案が示される",
        "summary": "昭和51年7月、区議会が「品川区長期基本構想」を議決した。昭和53年4月には「品川区長期基本計画（素案）」が示され、住民参加による再開発計画が動き出した。",
        "description": "『品川の歴史』によれば、構想は将来の品川区を「住宅と産業の調和のとれた緑豊かな近代都市」にすることをめざしていた。人口の減少や騒音・大気汚染などの環境の悪化を背景に、長期的で総合的な再開発計画が必要とされた。区の面積のおよそ半分にあたる大井ふ頭の開発利用が計画の大きな比重を占めると同書は記し、その帰属問題が結着するかどうかが区の将来を左右するとみていた。",
        "year": 1976,
        "yearText": "昭和51年（1976年）7月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1972-chouki-kihon-kosou"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-shinagawa-no-rekishi",
            "locator": "近代・現代の品川 4 戦後と品川区の誕生「環境問題と再開発」248〜249頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1979-oi-futo-kizoku-chotei-an",
        "name": "都の調停委員会議が大井ふ頭の帰属で調停案を示し、8年越しの品川区と大田区の争いが決着に向かう",
        "summary": "昭和54年2月23日、都自治紛争調停委員会議が大井ふ頭の帰属についての調停案を示した。大田区との間で8年間争われた問題は、この案で決着し、総面積792ヘクタールの56％が品川区の区域に編入された。",
        "description": "『品川の歴史』によれば、大井ふ頭は区の現在の面積のおよそ半分にあたる広さで、区の長期的な再開発計画の実施で大きな比重を占めると考えられていた。そのため大田区との帰属問題がどう結着するかは、区の将来を左右する重大な問題とされた。",
        "year": 1979,
        "yearText": "昭和54年（1979年）2月23日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1979-yashio-kyokai-kettei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-shinagawa-no-rekishi",
            "locator": "近代・現代の品川 4 戦後と品川区の誕生「環境問題と再開発」249頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1985-hikaku-heiwa-sengen",
        "name": "品川区が「非核平和都市品川宣言」を制定する",
        "summary": "昭和60年3月26日、品川区は核兵器の廃絶と恒久平和を願って「非核平和都市品川宣言」を制定した。同じ年の7月には、宣言のシンボルマークが決まっている。",
        "description": "広報しながわ令和6年8月1日号は、制定から40周年にあたる令和6年度を前に、区内にある平和のシンボルをめぐる特集を組んだ。シンボルマークは平和の象徴のハトが爆弾をくわえて飛び去る姿を表し、ハトには「品川」の文字を図案化している。同号によれば、区は宣言の趣旨を伝えるため、青少年の広島・長崎への平和使節派遣や平和パネル展などを続けており、40周年の記念式典は令和7年3月に開く予定とされた。",
        "year": 1985,
        "yearText": "昭和60年（1985年）3月26日",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和6年8月1日号「非核平和都市品川宣言40周年」1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1985-shinagawa-rekishikan-secchi",
        "name": "品川歴史館が設立される",
        "summary": "昭和60年、郷土資料の保存と活用、区民文化の向上を目的に、品川歴史館が設立された。",
        "description": "広報しながわ令和6年4月11日号は、品川歴史館の設立を昭和60年（1985年）とし、その目的を郷土資料の保存と活用、区民文化の向上と書く。所在地は大井6丁目で、同号は開館から40年近くが経ったとしている。",
        "year": 1985,
        "yearText": "昭和60年（1985年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-6b12d55eea"],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和6年4月11日号「品川歴史館がリニューアルオープンします！」1頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1993-jinken-sonchou-toshi-sengen",
        "name": "品川区が「人権尊重都市品川宣言」を行う",
        "summary": "平成5年4月28日、品川区は「人権尊重都市品川」を宣言した。広報しながわは、これを「都内で唯一」と書いている。",
        "description": "宣言は、人間は生まれながらに自由で平等であるとの原理を掲げ、部落差別をはじめ障害者・女性・先住民族・外国人などへの差別の解消と、人権尊重思想の普及啓発・教育の推進を誓う内容である。広報しながわ令和5年4月11日の特集号は、制定30周年を機に憲法週間講演会を開くと伝え、宣言を「都内で唯一」と書いた（同号発行時点の記述）。",
        "year": 1993,
        "yearText": "平成5年（1993年）4月28日",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和5年4月11日人権尊重都市品川宣言特集号 表面「「人権尊重都市品川宣言」は制定30周年を迎えます」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2024-rekishikan-renewal",
        "name": "品川歴史館がリニューアルオープンする",
        "summary": "令和6年4月21日、施設の老朽化への対応と、歴史を伝え文化観光と交流の拠点にすることを目的に、品川歴史館がリニューアルオープンした。",
        "description": "広報しながわ令和6年4月11日号は、開館から40年近くが経ち老朽化に対応する必要が出たことと、歴史を伝える文化観光・交流の拠点をめざすことを、改装の理由として書く。4月21日午前11時から、囃子保存会の演奏やクイズラリーなどのオープニングイベントを開くと予告した。新しい館には特別展示室や庭園などが設けられると紹介されている。",
        "year": 2024,
        "yearText": "令和6年（2024年）4月21日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-6b12d55eea"],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和6年4月11日号「品川歴史館がリニューアルオープンします！」1頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2024-jidou-soudanjo-kaisetsu",
        "name": "品川区児童相談所が開設される",
        "summary": "令和6年10月1日、東京都が行ってきた児童相談の事務が区に移管され、北品川3丁目に品川区児童相談所が開設された。",
        "description": "広報しながわ令和6年9月1日の児童相談所開設特集号によれば、それまでは東京都品川児童相談所が品川・目黒・大田の3区を受け持っていたが、区の開設で管轄は品川区のみになり、意思決定が区で完結して虐待対応が迅速になるとされた。特別区が児童相談所を置けるようになったのは平成28年（2016年）の児童福祉法の改正による。同号は、都から移る事務は16件としている。",
        "year": 2024,
        "yearText": "令和6年（2024年）10月1日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和6年9月1日児童相談所開設特集号「品川区児童相談所 10月1日オープン！」1〜4頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2025-shin-sogo-chosha-kikou",
        "name": "品川区新総合庁舎の建設工事が始まる",
        "summary": "令和7年、品川区新総合庁舎の建設工事が始まった。広報しながわは、令和11年度の開庁をめざす工事期間を45か月としている。",
        "description": "広報しながわ令和7年11月1日号は、新庁舎のコンセプトを「Well-being & Inclusion Shinagawa（WISH）」とし、大井町駅から屋根のある歩行者デッキで直結すること、利用の多い窓口を低層階に集めること、災害時に非常用発電機などで7日間業務を続けられるように計画することを紹介した。同号に載る日程表では、令和7年度に準備・仮設工事に入り、竣工は令和11年度とされた（同号発行時点の予定）。",
        "year": 2025,
        "yearText": "令和7年（2025年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和7年11月1日号「品川区新総合庁舎の建設工事が始まりました」1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2025-tachiaigawa-hanran",
        "name": "豪雨で立会川が氾濫する",
        "summary": "令和7年9月11日の豪雨で、区内を流れる立会川が氾濫した。",
        "description": "広報しながわ令和8年3月11日の特集号は、「しながわ防災区民憲章」の行動指針の中でこの豪雨にふれ、令和元年の東日本台風とあわせて、区内に被害をもたらした風水害の例に挙げている。区は、地震だけでなく風水害への備えも必要だと述べた。",
        "year": 2025,
        "yearText": "令和7年（2025年）9月11日",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和8年3月11日しながわ防災区民憲章特集号「「しながわ防災区民憲章」を紹介します」2頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2026-bosai-kumin-kensho",
        "name": "「しながわ防災区民憲章」が制定される",
        "summary": "令和8年3月11日、東日本大震災から15年の節目に、品川区は「しながわ防災区民憲章」を制定した。",
        "description": "広報しながわ令和8年3月11日の特集号によれば、憲章は平成26年制定の「品川区災害対策基本条例」の前文の趣旨を踏まえ、区民アンケートやワークショップ、パブリックコメントなどで集めた約700件の意見をもとにまとめられた。「備える」「あいさつする」「伝える」「行動する」の4つのキーワードごとに行動指針が示されている。",
        "year": 2026,
        "yearText": "令和8年（2026年）3月11日",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho",
            "locator": "令和8年3月11日しながわ防災区民憲章特集号「「しながわ防災区民憲章」を制定しました」1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1700-shinagawa-juku-ruisho-kyusai",
        "name": "品川宿が元禄13〜16年に相次ぐ類焼で、幕府から拝借金を受ける",
        "summary": "元禄13年（1700年）から16年にかけて、品川宿は相次ぐ類焼にあい、幕府から救済の拝借金を受けた。16年春には、たびたびの類焼を理由に、家作料として3,371両が貸し付けられた。",
        "description": "区史は、元文4年（1739年）に日本橋の大伝馬町・南伝馬町の者が道中奉行へ報告した、宿駅への下付・貸付の一覧を引いている。そのうち品川宿の類焼にかかわるものは、元禄13年の「品川宿類焼につき御救拝借」金378両、15年の類焼につき金748両、同年冬の類焼につき金141両、16年春の「度々類焼につき」家作料の拝借金3,371両である。区史は、宿駅が成り立たなくなれば幕府の運輸・通信の仕組みが崩れるため、通常の農村とは違って幕府がかなりの補助をしていたとみる。ただし拝借金は年賦で返す決まりで、宿にはかえって負担が重なったという。",
        "year": 1700,
        "yearEnd": 1703,
        "yearText": "元禄13年（1700年）〜16年（1703年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（四）宿駅制度「宿の救済」801〜802頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1934-megama-ikegami-gappei",
        "name": "目黒蒲田電鉄が池上電鉄を合併する",
        "summary": "昭和8年7月、五島慶太の率いる目黒蒲田電鉄が池上電鉄の大株主から持株を譲り受け、昭和9年に池上電鉄を吸収合併した。",
        "description": "区史によれば、目蒲と池上の2線はどちらも蒲田駅を終点とし、区内では隣り合って並行して走るため、競争が激しかった。五島は池上電鉄の大株主である川崎財閥の川崎肇を説き、昭和8年7月に持株8万5000株を譲り受けた。池上電鉄は当時、資本金700万円、総株数14万株であった。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）",
        "era": "showa-pre",
        "areas": [
          "ebara"
        ],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1921-ikegami-line-opens",
          "ev-1923-meguro-kamata-line",
          "ev-1951-hatanodai-eki",
          "ev-1929-megama-ikegami-bus",
          "ev-1936-ekimei-kaisho"
        ],
        "relatedPeople": ["pe-goto-keita"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（四）都市化時代の品川「私鉄電鉄の動向」497〜498頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1936-keikyu-shinagawa-kamioka-kyuko",
        "name": "京浜電鉄が品川・上大岡間で急行電車の運転を始める",
        "summary": "昭和11年、京浜電気鉄道は品川・上大岡間で急行電車の運転を始めた。区史は、関東の私鉄で通勤用の急行運転としては初の試みとする。区内の停車駅は立会川と青物横丁だった。",
        "description": "区史によれば、京浜電鉄は旧東海道に沿って古くからの市街地を結ぶ鉄道で、沿線に大小の工場が並び、通勤客の足にもなっていた。国鉄の京浜東北線と並行しているため旅客の争奪も激しく、電車のスピードアップで対抗しようとしたという。区史は、運転区間を品川・上大岡間とし、昭和14年からは黄金町までの区間と注記している。",
        "year": 1936,
        "yearEnd": null,
        "yearText": "昭和11年（1936年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1925-keihin-takanawa"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（四）都市化時代の品川「私鉄電鉄の動向」498頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1942-keihin-dentetsu-tokyu-sanka",
        "name": "京浜電鉄が東急系の傘下に入り、区内の私鉄がすべて東急系になる",
        "summary": "昭和17年、目蒲電鉄を中心とする東急系が京浜電鉄も傘下におさめ、区内を走る私鉄はすべて東急系となった。京浜電鉄は戦後の昭和23年に東急から分離独立し、今日の京浜急行電鉄になった。",
        "description": "区史は、大正末から昭和初めの恐慌で私鉄各線の経営が苦しかったなか、五島慶太のもとで宅地開発・学校誘致・バス・百貨店などの多角経営を進めた目蒲電鉄が他社を圧倒したとする。池上電鉄の合併は昭和9年で、京浜電鉄の傘下入りはそれに続くものにあたる。区史は、京浜電鉄の場合は池上電鉄とは事情が違ったともいい、戦後の分離独立もそのためとみている。",
        "year": 1942,
        "yearEnd": null,
        "yearText": "昭和17年（1942年）",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1934-megama-ikegami-gappei"],
        "relatedPeople": ["pe-goto-keita"],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（四）都市化時代の品川「私鉄電鉄の動向」497〜498頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1938-chisokazeizei-shiikan-hantai",
        "name": "東京市の地租付加税の移管案に、品川・荏原を含む25区が反対し、市会で否決される",
        "summary": "昭和13年1月、東京市は区ごとにまちまちな家屋税付加税の負担を均すため、地租付加税を市に移して区に交付金で配る案を示した。品川・荏原を含む35区のうち25区が反対し、3月28日の市会で理事者案は否決された。",
        "description": "区史によれば、家屋税付加税の賦課率は昭和8年度で最高が蒲田区の本税1円につき3円、最低が70銭と4倍以上の開きがあり、12年度にはさらに広がった。東京市企画局の案に対し、反対した25区は、区の自治権を狭め、主な財源を奪って区財政を危うくする案だとして激しく反発した。区史の試算表（第167表）では、品川区は昭和12年度と比べて8,567円の減収、荏原区は1,867円の増収とされ、どちらも反対にまわった。区史は、賛成した区が城東区を除きおよそ1万円以上の増収が見込まれた区だったことから、反対と賛成の分かれ目は増収か減収かだったとみる。また、この運動は、区会議員の市への不満と区ごとの利害が一挙に出たものともいえるとしている。",
        "year": 1938,
        "yearEnd": null,
        "yearText": "昭和13年（1938年）1月〜3月28日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 現代編（一）非常時下の品川「地租付加税市移管反対問題」626〜632頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1697-futsuka-gonichiichi-kenchi",
        "name": "二日五日市村が検地を受け、総高が94石余と定まる",
        "summary": "元禄10年（1697年）、織田越前守の検地で、二日五日市村の総高は94石7斗7升5合、反別は11町6反1畝と定まった。",
        "description": "区史によれば、二日五日市村は南品川宿・北品川宿・居木橋村などに接し、他村との入り組みがはげしくて広さを測れないほどの村である。村名は、昔ここで毎月2と5のつく日に六斎市が開かれたことによるとされ、隣の妙国寺門前の青物市はその名残と『新編武蔵風土記稿』が述べている。元禄10年の検地帳が残っており、区史は上田・中田などの内訳を載せている。",
        "year": 1697,
        "yearEnd": null,
        "yearText": "元禄10年（1697年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「二日五日市村」419頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1761-futsuka-gonichiichi-shinden-kenchi",
        "name": "二日五日市村で新田検地が行われ、高2石4斗8升が加わる",
        "summary": "宝暦11年（1761年）、新田検地によって、二日五日市村に高2石4斗8升、反別3反4畝12歩が追加された。",
        "description": "区史は、元禄10年の検地帳に記された総高に、宝暦11年の新田検地で高2石4斗8升（反別3反4畝12歩）が加わったと書く。文久3年の年貢免状には、本途物成のほか林銭・野銭・芝野銭・質屋稼冥加永、御伝馬宿入用などがかかっていたことが記されている。",
        "year": 1761,
        "yearEnd": null,
        "yearText": "宝暦11年（1761年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「二日五日市村」419〜420頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1775-yayama-nengu-menjo",
        "name": "谷山村の年貢免状が、村高110石余と年貢の内訳を記す",
        "summary": "安永4年（1775年）の年貢免状によれば、谷山村の高は110石3斗9升1合、反別は16町3反9畝25歩で、田が2町2反3畝15歩、畑が13町8反6畝10歩だった。",
        "description": "区史は、安永4年の年貢免状をもとに谷山村の姿を述べる。免状には上田・中田・下田・上畑などの内訳と、御伝馬宿入用・六尺給米・御蔵前入用を合わせた年貢（米9石2斗2升6合、永13貫664文）が記されている。谷山は「ややま」と読み、東西6町、南北6〜7町ほどの村で、上・下大崎村との境に飛地があった。",
        "year": 1775,
        "yearEnd": null,
        "yearText": "安永4年（1775年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kushi-tsushi-jo",
            "locator": "四 近世編（一）品川区地域の町と村「谷山村」424〜425頁"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1952-kusei-monsho",
        "name": "品川区が区の紋章を定める",
        "summary": "昭和27年（1952年）、品川区は区の紋章を制定した。",
        "description": "区勢要覧（2026年版）の「歴史と区のあゆみ」は、昭和27年の項に「区の紋章を制定」と記す。品川区と荏原区が合併して現在の品川区となった昭和22年から5年後にあたる。",
        "year": 1952,
        "yearText": "昭和27年（1952年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1967-jukyo-hyoji-kanryo",
        "name": "区内の住居表示が完了する",
        "summary": "昭和42年（1967年）、区勢要覧によれば、区内の住居表示が完了した。",
        "description": "区勢要覧（2026年版）は、昭和42年の項に「区内の住居表示が完了」と記す。同じ項には、品川ふ頭の一部（東品川5丁目）が品川区の帰属になったことも載っている。",
        "year": 1967,
        "yearText": "昭和42年（1967年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1968-sogo-chosha-kansei",
        "name": "品川区総合庁舎が完成する",
        "summary": "昭和43年（1968年）、品川区総合庁舎が完成した。",
        "description": "区勢要覧（2026年版）は、昭和43年の項に「品川区総合庁舎完成」と記す。同じ年には、都営地下鉄1号線（押上〜西馬込間）の開通も載っている。平成29年（2017年）6月13日の行財政改革特別委員会で、経理課長は、この総合庁舎のうち、第一庁舎・議会棟・第三庁舎が昭和43年に竣工したと説明した。",
        "year": 1968,
        "yearText": "昭和43年（1968年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1994-bosai-center"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          },
          {
            "ref": "sgw-gyozaisei-iinkai-20170613",
            "locator": "行財政改革特別委員会、経理課長の説明「総合庁舎における今後の設備機器等の更新」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1975-hokenjo-ikan",
        "name": "自治権の拡充で、保健所などが東京都から区に移る",
        "summary": "昭和50年（1975年）、市並みの自治体へ自治権が拡充され、保健所などが東京都から品川区に移管された。",
        "description": "区勢要覧（2026年版）は、昭和50年の項に「市並みの自治体へ自治権拡充、保健所など都から区に移管」と記し、続けて24年ぶりに区長選挙が行われたと書く。区長公選の復活については別の項目にまとめている。",
        "year": 1975,
        "yearText": "昭和50年（1975年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1978-shinagawa-ondo",
        "name": "「品川音頭」が制定される",
        "summary": "昭和53年（1978年）、品川区は品川音頭を制定した。",
        "description": "区勢要覧（2026年版）は、昭和53年の項に「品川音頭を制定」と記す。同じ項には、区の木・花・鳥の決定と品川区長期基本計画の策定も載っている。",
        "year": 1978,
        "yearText": "昭和53年（1978年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1978-ku-no-ki-hana-tori",
        "name": "区の木・花・鳥が決まる",
        "summary": "昭和53年（1978年）、品川区は区の木・花・鳥を決めた。",
        "description": "区勢要覧（2026年版）は、昭和53年の項に「区の木・花・鳥を決定」と記す。何が選ばれたかは、この年表には書かれていない。",
        "year": 1978,
        "yearText": "昭和53年（1978年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1980-kinrosha-fukushi-kaikan",
        "name": "勤労者福祉会館が完成する",
        "summary": "昭和55年（1980年）、勤労者福祉会館が完成した。区勢要覧は、これを現在の中小企業センターと注記している。",
        "description": "区勢要覧（2026年版）は、昭和55年の項に「第二庁舎、勤労者福祉会館（現在の中小企業センター）完成」と記す。「現在」は、この要覧の発行時点（2026年版）の呼び名である。同じ項には、大井ふ頭の新町名を八潮と命名したことも載っている。平成18年（2006年）6月5日の区民委員会で、産業振興課長は、中小企業センターを、中小企業の振興と勤労者の福利厚生の支援を目的に昭和55年に開設したものと説明した。",
        "year": 1980,
        "yearText": "昭和55年（1980年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1995-kaigo-fukushi-senmon"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          },
          {
            "ref": "sgw-kumin-iinkai-20060605",
            "locator": "区民委員会、産業振興課長の説明「中小企業センター等運営」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1982-kumin-kensho",
        "name": "品川区民憲章が制定される",
        "summary": "昭和57年（1982年）、品川区は品川区民憲章を制定した。",
        "description": "区勢要覧（2026年版）は、昭和57年の項に「品川区民憲章を制定」と記す。同じ年表には、昭和53年の品川音頭、昭和59年の品川甚句の制定も載っている。",
        "year": 1982,
        "yearText": "昭和57年（1982年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1983-sogo-fukushi-center",
        "name": "社会福祉法人品川総合福祉センターが八潮に完成する",
        "summary": "昭和58年（1983年）、八潮に社会福祉法人品川総合福祉センターが完成した。",
        "description": "区勢要覧（2026年版）は、昭和58年の項に「八潮に社会福祉法人品川総合福祉センター完成」と記す。",
        "year": 1983,
        "yearText": "昭和58年（1983年）",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1984-shinagawa-jinku",
        "name": "「品川甚句」が制定される",
        "summary": "昭和59年（1984年）、品川区は品川甚句を制定した。",
        "description": "区勢要覧（2026年版）は、昭和59年の項に「品川甚句を制定」と記す。同じ年表には、昭和53年の品川音頭の制定も載っている。",
        "year": 1984,
        "yearText": "昭和59年（1984年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1985-omori-kaizuka-teien",
        "name": "大森貝塚遺跡庭園が開設される",
        "summary": "昭和60年（1985年）、大森貝塚遺跡庭園が開設された。",
        "description": "区勢要覧（2026年版）は、昭和60年の項に「品川歴史館、大森貝塚遺跡庭園開設」と記す。品川歴史館の設立は別の項目にまとめている。",
        "year": 1985,
        "yearText": "昭和60年（1985年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1986-nishi-oi-eki",
        "name": "横須賀線の西大井駅が開業する",
        "summary": "昭和61年（1986年）、横須賀線の西大井駅が開業した。",
        "description": "区勢要覧（2026年版）は、昭和61年の項に「横須賀線西大井駅開業」と記す。",
        "year": 1986,
        "yearText": "昭和61年（1986年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1987-shinagawa-kumin-koen",
        "name": "しながわ区民公園がオープンする",
        "summary": "昭和62年（1987年）、しながわ区民公園がオープンした。",
        "description": "区勢要覧（2026年版）は、昭和62年の項に「しながわ区民公園オープン」と記す。同じ項には、しながわ百景の選定と大崎ニューシティの完成も載っている。場所は南大井2丁目と勝島3丁目で、令和6年の台帳で広さは約12万7,400平方メートル。海水を入れた人工の湖「勝島の海」や水族館がある。",
        "year": 1987,
        "yearText": "昭和62年（1987年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区の公園の台帳『しながわの公園』は、開設の日を昭和58年（1983年）4月1日とする。昭和62年を「オープン」とする区勢要覧との違いの理由は、台帳に書かれていない。",
            "ref": "sgw-koen-daicho-r06",
            "locator": "17頁 91番「しながわ区民公園」"
          }
        ],
        "relatedEvents": [
          "ev-1927-nakajima-oi-hikojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "17頁 91番「しながわ区民公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1987-shinagawa-hyakkei",
        "name": "「しながわ百景」が選ばれる",
        "summary": "昭和62年（1987年）、品川区は「しながわ百景」を選定した。",
        "description": "区勢要覧（2026年版）は、昭和62年の項に「しながわ百景選定」と記す。どの景が選ばれたかは、この年表には書かれていない。",
        "year": 1987,
        "yearText": "昭和62年（1987年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1987-osaki-new-city",
        "name": "大崎ニューシティが完成する",
        "summary": "昭和62年（1987年）、大崎ニューシティが完成した。",
        "description": "区勢要覧（2026年版）は、昭和62年の項に「大崎ニューシティ完成」と記す。",
        "year": 1987,
        "yearText": "昭和62年（1987年）",
        "era": "showa-post",
        "areas": [
          "osaki"
        ],
        "categories": [
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1982-osaki-fukutoshin",
          "ev-1999-gate-city-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1988-kihon-koso",
        "name": "品川区が「品川区基本構想」を策定する",
        "summary": "昭和63年（1988年）、品川区は品川区基本構想を策定した。",
        "description": "区勢要覧（2026年版）は、昭和63年の項に「品川区基本構想を策定」と記す。昭和51年（1976年）に制定された品川区長期基本構想の後にあたる。",
        "year": 1988,
        "yearText": "昭和63年（1988年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「昭和時代」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1989-curian",
        "name": "品川区立総合区民会館「きゅりあん」がオープンする",
        "summary": "平成元年（1989年）、品川区立総合区民会館「きゅりあん」がオープンした。",
        "description": "区勢要覧（2026年版）は、平成元年の項に「品川区立総合区民会館『きゅりあん』オープン」と記す。同じ項には、第二次長期基本計画と品川区総合実施計画の策定も載っている。",
        "year": 1989,
        "yearText": "平成元年（1989年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1986-bunka-shinko-jigyodan"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1991-shinagawa-suizokukan",
        "name": "しながわ水族館がオープンする",
        "summary": "平成3年（1991年）、しながわ水族館がオープンした。",
        "description": "区勢要覧（2026年版）は、平成3年の項に「しながわ水族館オープン」と記す。令和3年（2021年）の項には「しながわ水族館開館30周年」とも載っている。",
        "year": 1991,
        "yearText": "平成3年（1991年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1992-nagisa-kaikan",
        "name": "区民斎場「なぎさ会館」が開館する",
        "summary": "平成4年（1992年）、区民斎場「なぎさ会館」が開館した。",
        "description": "区勢要覧（2026年版）は、平成4年の項に「区民斎場『なぎさ会館』開館」と記す。同じ項には、東京モノレール「天王洲アイル」駅の開業も載っている。",
        "year": 1992,
        "yearText": "平成4年（1992年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-1992-tennozu-isle-monorail",
        "name": "東京モノレールの「天王洲アイル」駅が開業する",
        "summary": "平成4年（1992年）、東京モノレールの「天王洲アイル」駅が開業した。",
        "description": "区勢要覧（2026年版）は、平成4年の項に「東京モノレール『天王洲アイル』駅開業」と記す。平成13年（2001年）の項には、りんかい線の「天王洲アイル」駅の開業も載っている。再開発を進めた協議会の元事務局長によれば、駅は天王洲の地権者が55億円を負担して開設された。",
        "year": 1992,
        "yearText": "平成4年（1992年）",
        "era": "heisei-reiwa",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1985-tennozu-kyogikai",
          "ev-1991-tennozu-daiichigo-building",
          "ev-2001-rinkai-tennozu-isle"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          },
          {
            "ref": "spf-tennozu-2016",
            "locator": "「天王洲アイルの開発」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1994-bosai-center",
        "name": "防災センターが完成する",
        "summary": "平成6年（1994年）、品川区の防災センターが完成した。",
        "description": "区勢要覧（2026年版）は、平成6年の項に「防災センター・第二庁舎完成」と記す。第二庁舎は昭和55年（1980年）の項にも完成として載っており、この年表だけでは両者の関係は分からない。平成29年（2017年）6月13日の行財政改革特別委員会で、経理課長は、総合庁舎の第二庁舎と防災センターは平成6年に竣工したと説明した。",
        "year": 1994,
        "yearText": "平成6年（1994年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["building"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区勢要覧（2026年版）は、第二庁舎を昭和55年の項にも完成として載せる。平成29年6月13日の行財政改革特別委員会で、経理課長は、第二庁舎と防災センターはともに平成6年に竣工したと説明した。両者の食い違いの理由は、どちらにも書かれていない。",
            "ref": "sgw-gyozaisei-iinkai-20170613",
            "locator": "行財政改革特別委員会、経理課長の説明「総合庁舎における今後の設備機器等の更新」"
          }
        ],
        "relatedEvents": [
          "ev-1968-sogo-chosha-kansei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          },
          {
            "ref": "sgw-gyozaisei-iinkai-20170613",
            "locator": "行財政改革特別委員会、経理課長の説明「総合庁舎における今後の設備機器等の更新」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-2000-seiso-jigyo-ikan",
        "name": "都区制度改革で、清掃事業が区に移管される",
        "summary": "平成12年（2000年）、都区制度改革により、清掃事業が東京都から区に移管された。",
        "description": "区勢要覧（2026年版）は、平成12年の項に「都区制度改革により、清掃事業が区に移管」と記す。同じ項には、介護保険制度の開始と、出張所が「地域センター」になったことも載っている。",
        "year": 2000,
        "yearText": "平成12年（2000年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1973-oi-seiso-kojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2000-shucchojo-chiiki-center",
        "name": "区の出張所が「地域センター」になる",
        "summary": "平成12年（2000年）、品川区の出張所が「地域センター」に改められた。",
        "description": "区勢要覧（2026年版）は、平成12年の項に「出張所が『地域センター』に」と記す。令和3年（2021年）の項に荏原第一地域センターの移転、令和6年（2024年）の項に大井第三地域センターの移転が載っている。",
        "year": 2000,
        "yearText": "平成12年（2000年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2001-rinkai-tennozu-isle",
        "name": "りんかい線の「天王洲アイル」駅が開業する",
        "summary": "平成13年（2001年）、りんかい線の「天王洲アイル」駅が開業した。",
        "description": "区勢要覧（2026年版）は、平成13年の項に「りんかい線『天王洲アイル』駅開業」と記す。翌平成14年（2002年）の項には「りんかい線全線開通」が載っている。",
        "year": 2001,
        "yearText": "平成13年（2001年）",
        "era": "heisei-reiwa",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1992-tennozu-isle-monorail"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2003-aruki-tabako-kinshi",
        "name": "「歩きたばこ禁止条例」が施行される",
        "summary": "平成15年（2003年）、罰則付きの「歩きたばこ禁止条例」が施行された。",
        "description": "区勢要覧（2026年版）は、平成15年の項に「罰則付き『歩きたばこ禁止条例』施行」と記す。同じ項には、区民向け公募債の発売も載っている。",
        "year": 2003,
        "yearText": "平成15年（2003年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2006-hino-gakuen",
        "name": "小中一貫校「日野学園」が開校する",
        "summary": "平成18年（2006年）、小中一貫校「日野学園」が開校した。",
        "description": "区勢要覧（2026年版）は、平成18年の項に「小中一貫校『日野学園』開校」と記す。同じ項には、小・中学校全校での小中一貫教育の開始も載っている。",
        "year": 2006,
        "yearText": "平成18年（2006年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2006-shochu-ikkan-kyoiku",
        "name": "区立の小・中学校全校で小中一貫教育が始まる",
        "summary": "平成18年（2006年）、区立の小・中学校全校で小中一貫教育が始まった。",
        "description": "区勢要覧（2026年版）は、平成18年の項に「小・中学校全校で小中一貫教育開始」と記す。",
        "year": 2006,
        "yearText": "平成18年（2006年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2014-kushi-2014",
        "name": "『品川区史2014』が刊行される",
        "summary": "平成26年（2014年）、『品川区史2014』が刊行された。",
        "description": "区勢要覧（2026年版）は、平成26年の項に「品川区史2014刊行」と記す。同じ項には、品川区長期基本計画の改訂と、品川区災害対策基本条例の制定も載っている。",
        "year": 2014,
        "yearText": "平成26年（2014年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2017-kusei-70shunen",
        "name": "品川区制70周年記念式典が開かれる",
        "summary": "平成29年（2017年）、品川区制70周年の記念式典が開かれた。",
        "description": "区勢要覧（2026年版）は、平成29年の項に「品川区制70周年記念式典開催」と記す。同じ年表の昭和22年（1947年）の項には、品川区と荏原区が合併して品川区となり、初の区長選挙が行われたと載っている。",
        "year": 2017,
        "yearText": "平成29年（2017年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「平成」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2019-jinko-40man",
        "name": "区の人口が40万人に達する",
        "summary": "令和元年（2019年）、品川区の人口が40万人に達した。",
        "description": "区勢要覧（2026年版）は、令和元年の項に「人口40万人到達」と記す。何月何日に達したかは、この年表には書かれていない。",
        "year": 2019,
        "yearText": "令和元年（2019年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「令和」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2020-corona-taisaku-honbu",
        "name": "新型コロナウイルス感染症対策本部が設置される",
        "summary": "令和2年（2020年）、品川区新型コロナウイルス感染症対策本部が設置された。",
        "description": "区勢要覧（2026年版）は、令和2年の項に「品川区新型コロナウイルス感染症対策本部設置」と記す。同じ項には、品川区PCR検査センターの開設と公式LINEアカウントの開設も載っている。",
        "year": 2020,
        "yearText": "令和2年（2020年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「令和」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2023-zero-carbon-city",
        "name": "「ゼロカーボンシティしながわ宣言」が行われる",
        "summary": "令和5年（2023年）、品川区長と品川区議会議長による「ゼロカーボンシティしながわ宣言」が行われた。",
        "description": "区勢要覧（2026年版）は、令和5年の項に「品川区長、品川区議会議長による『ゼロカーボンシティしながわ宣言』」と記す。",
        "year": 2023,
        "yearText": "令和5年（2023年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「歴史と区のあゆみ」「令和」"
          }
        ],
        "verifiedAt": "2026-12-14"
      },
      {
        "id": "ev-2008-kihon-kosou-sakutei",
        "name": "品川区が基本構想を策定し、将来像を「輝く笑顔 住み続けたいまち しながわ」と定める",
        "summary": "平成20年（2008年）4月、品川区は基本構想を策定し、区の将来像を「輝く笑顔 住み続けたいまち しながわ」とした。",
        "description": "区勢要覧（2026年版）は、基本構想を、区民と区との共同指針として2008（平成20）年4月に策定したと記す。3つの理念（暮らしが息づく国際都市をつくる、伝統と文化を育み活かす、区民と区との協働で「私たちのまち」をつくる）と、5つの都市像（だれもが輝くにぎわい都市、未来を創る子育て・教育都市、みんなで築く健康・福祉都市、次代につなぐ環境都市、暮らしを守る安全・安心都市）に基づき、区が向かうべき基本的方向性を示したという。",
        "year": 2008,
        "yearText": "平成20年（2008年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「区の計画・組織・財政・区議会など」「品川区の計画」基本構想 9頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2009-choki-kihon-keikaku-sakutei",
        "name": "品川区が最上位の行政計画として長期基本計画を策定する",
        "summary": "平成21年（2009年）、品川区は基本構想を実現するための最上位の行政計画として長期基本計画を策定した。平成26年（2014年）に改訂している。",
        "description": "区勢要覧（2026年版）は、長期基本計画を、基本構想を実現するための区の最上位の行政計画として2009（平成21）年に策定し、2014（平成26）年に改訂したと記す。",
        "year": 2009,
        "yearText": "平成21年（2009年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-2008-kihon-kosou-sakutei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「区の計画・組織・財政・区議会など」「品川区の計画」長期基本計画 9頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2020-choki-kihon-keikaku-shinkei",
        "name": "品川区が新しい長期基本計画を策定する",
        "summary": "令和2年（2020年）4月、品川区は新しい長期基本計画を策定した。",
        "description": "区勢要覧（2026年版）は、区内外の社会経済状況の変化や今後の将来動向を考慮したうえで、2020（令和2）年4月に新しい長期基本計画を策定したと記す。新計画は「未来につなぐ4つの視点」と、「地域」「人」「安全」の3つの政策分野で施策を進めるという。",
        "year": 2020,
        "yearText": "令和2年（2020年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-2009-choki-kihon-keikaku-sakutei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「区の計画・組織・財政・区議会など」「品川区の計画」長期基本計画 9頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1974-yoron-chosa-kaishi",
        "name": "品川区が区民を対象にした世論調査を始める",
        "summary": "区勢要覧（2026年版）によれば、品川区は昭和49年（1974年）から、区民を対象にした世論調査を2年に一度行っている。",
        "description": "区勢要覧（2026年版）は、1974（昭和49）年から2年に一度、区民を対象に世論調査を実施していると記す。2024（令和6）年の調査では、品川区に「ずっと住みたい」「当分は住みたい」と答えた人が9割を超え（92.6％）、定住意向は高いとしている。",
        "year": 1974,
        "yearText": "昭和49年（1974年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「区の計画・組織・財政・区議会など」「協働による区政運営の推進」世論調査 12頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1984-portland-shimai-toshi",
        "name": "ポートランド市（米国メイン州）が品川区の姉妹都市になる",
        "summary": "区勢要覧は、ポートランド市（米国メイン州）を品川区の姉妹都市とし、昭和59年（1984年）と記す。",
        "description": "区勢要覧（2026年版）は「国際友好都市」の表に、ポートランド市（米国メイン州）を姉妹都市として挙げ、1984（昭和59）年と記す。表は年だけを示し、月日や手続きは書いていない。",
        "year": 1984,
        "yearText": "昭和59年（1984年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「人 すこやか 共生」「多文化共生、国際交流の推進」国際交流 21頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1991-geneve-yuko-toshi",
        "name": "ジュネーヴ市（スイス連邦）が品川区の友好都市になる",
        "summary": "区勢要覧は、ジュネーヴ市（スイス連邦）を品川区の友好都市とし、平成3年（1991年）と記す。",
        "description": "区勢要覧（2026年版）は「国際友好都市」の表に、ジュネーヴ市（スイス連邦）を友好都市として挙げ、1991（平成3）年と記す。表は年だけを示し、月日や手続きは書いていない。",
        "year": 1991,
        "yearText": "平成3年（1991年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「人 すこやか 共生」「多文化共生、国際交流の推進」国際交流 21頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1993-auckland-yuko-toshi",
        "name": "オークランド市（ニュージーランド）が品川区の友好都市になる",
        "summary": "区勢要覧は、オークランド市（ニュージーランド）を品川区の友好都市とし、平成5年（1993年）と記す。",
        "description": "区勢要覧（2026年版）は「国際友好都市」の表に、オークランド市（ニュージーランド）を友好都市として挙げ、1993（平成5）年と記す。表は年だけを示し、月日や手続きは書いていない。",
        "year": 1993,
        "yearText": "平成5年（1993年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「人 すこやか 共生」「多文化共生、国際交流の推進」国際交流 21頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2005-kakko-shushu-zenku",
        "name": "ごみの各戸収集が区内全域で始まる",
        "summary": "区勢要覧（2026年版）によれば、品川区は平成17年（2005年）から、区内全域でごみの各戸収集を行っている。",
        "description": "区勢要覧（2026年版）は、分別意識の向上を目的とする各戸収集を、2005（平成17）年から区内全域で実施していると記す。",
        "year": 2005,
        "yearText": "平成17年（2005年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「安全 あんしん 持続」「環境にやさしいまちづくりの推進」各戸収集 22頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2019-kita-shinagawa-ekimae-keikaku",
        "name": "北品川駅前広場の整備が都市計画決定される",
        "summary": "令和元年（2019年）6月、北品川駅前広場の整備が都市計画決定され、令和2年（2020年）4月に事業認可を得た。",
        "description": "区勢要覧（2026年版）によると、京浜急行線の連続立体交差事業にあわせ、交通結節機能の強化と、イベントなどもできる歩行者中心の新たな駅前広場の整備に取り組んでいる。北品川駅の駅前広場は、令和元年6月に都市計画決定し、令和2年4月に事業認可を取得した。",
        "year": 2019,
        "yearText": "令和元年（2019年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「安全 あんしん 持続」「交通環境の整備」駅前広場等の整備の推進 24頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2023-togoshi-koen-ekimae-keikaku",
        "name": "戸越公園駅前広場の整備が都市計画決定される",
        "summary": "令和5年（2023年）10月、戸越公園駅前広場の整備が都市計画決定され、令和8年（2026年）2月に事業認可を得た。",
        "description": "区勢要覧（2026年版）によると、東急大井町線の連続立体交差事業にあわせ、交通結節機能の強化と、イベントなどもできる歩行者中心の新たな駅前広場の整備に取り組んでいる。戸越公園駅の駅前広場は、令和5年10月に都市計画決定し、令和8年2月に事業認可を取得した。",
        "year": 2023,
        "yearText": "令和5年（2023年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2019-kita-shinagawa-ekimae-keikaku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「安全 あんしん 持続」「交通環境の整備」駅前広場等の整備の推進 24頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2022-community-bus-shiko",
        "name": "西大井駅と大森駅を結ぶコミュニティバスの試行運行が始まる",
        "summary": "令和4年（2022年）3月、西大井駅と大森駅を結ぶ区間でコミュニティバスの試行運行が始まった。",
        "description": "区勢要覧（2026年版）は、西大井駅と大森駅の間を結ぶ区間で、令和4年3月からコミュニティバスの試行運行が始まったと記す。",
        "year": 2022,
        "yearText": "令和4年（2022年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「安全 あんしん 持続」「交通環境の整備」地域公共交通の充実 24頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2025-ai-ondemand-jisso",
        "name": "荏原地区の一部でAIオンデマンド交通の実証運行が始まる",
        "summary": "令和7年（2025年）7月、荏原地区の一部のエリアで、AIオンデマンド交通の実証運行が始まった。",
        "description": "区勢要覧（2026年版）は、新たな交通サービスであるAIオンデマンド交通の実証運行を、荏原地区の一部エリアで令和7年7月から始めていると記す。",
        "year": 2025,
        "yearText": "令和7年（2025年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-2022-community-bus-shiko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「安全 あんしん 持続」「交通環境の整備」地域公共交通の充実 24頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2021-shuwa-gengo-jorei",
        "name": "品川区手話言語条例が制定される",
        "summary": "令和3年（2021年）7月、品川区は手話言語条例を制定した。",
        "description": "区勢要覧（2026年版）は、令和3年7月に品川区手話言語条例を制定し、手話を必要とする方が安心して生活できる地域社会の実現を目指すと記す。手話は言語であるとの認識のもと、区民向けの手話体験講座や手話普及動画などで理解の促進と普及を行ってきたという。",
        "year": 2021,
        "yearText": "令和3年（2021年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「人 すこやか 共生」「障害者福祉」手話は言語 手話でつながる 21頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2025-ohara-jido-hattatsu-center",
        "name": "品川区立大原児童発達支援センターが開設される",
        "summary": "令和7年（2025年）9月、品川区立大原児童発達支援センターが開設された。",
        "description": "区勢要覧（2026年版）は、令和7年9月に品川区立大原児童発達支援センターが開設したと記す。子どもの発達支援に関する区の中核的施設として、発達支援室や遊戯室を備え、発達段階に応じた支援を行っている。2階に併設するインクルーシブひろばベルは、医療的ケアが必要な子どもやその保護者を中心に、安心安全に過ごせる場を提供しているという。",
        "year": 2025,
        "yearText": "令和7年（2025年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kusei-youran",
            "locator": "区勢要覧（2026年版）「人 すこやか 共生」「障害者福祉」品川区立大原児童発達支援センター 21頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1923-ekawamachi-bunko",
        "name": "六行会が荏川町倶楽部の階下に荏川町文庫を開く",
        "summary": "大正12年（1923年）6月、六行会が南品川に荏川町倶楽部を建て、その階下の一部に荏川町文庫を開いた。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、大正12年（1923年）6月、六行会が南品川に荏川町倶楽部を建て、その1階の一部に荏川町文庫を設けた。表はこの項から始まり、区立図書館の沿革の最初に置かれている。",
        "year": 1923,
        "yearText": "大正12年（1923年）",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1928-shinagawa-toshokan-tanjo",
        "name": "六行会経営の品川図書館が独立館として誕生する",
        "summary": "昭和3年（1928年）9月、荏川町倶楽部の隣接地に、財団法人六行会が経営する品川図書館が独立館として誕生した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和3年（1928年）9月、荏川町倶楽部の隣の土地に、財団法人六行会が経営する品川図書館が、独立した建物の館として生まれた。",
        "year": 1928,
        "yearText": "昭和3年（1928年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-ekawamachi-bunko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1932-toshokan-tokyo-shi-kifu",
        "name": "六行会が図書館を東京市に寄付し、東京市立品川図書館となる",
        "summary": "昭和7年（1932年）12月、財団法人六行会が図書館を東京市に寄付し、品川図書館は東京市立品川図書館となった。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和7年（1932年）12月、財団法人六行会が図書館を東京市に寄付し、品川図書館は東京市立の図書館になった。",
        "year": 1932,
        "yearText": "昭和7年（1932年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1928-shinagawa-toshokan-tanjo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1943-toritsu-shinagawa-toshokan",
        "name": "品川図書館が東京都立品川図書館と改称される",
        "summary": "昭和18年（1943年）7月、都制の施行にしたがい、品川図書館は東京都立品川図書館と改称した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和18年（1943年）7月、都制が施行されたことにともなって、東京都立品川図書館という名称になった。",
        "year": 1943,
        "yearText": "昭和18年（1943年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-toshokan-tokyo-shi-kifu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-toshokan-kyukan",
        "name": "戦争の激化で品川図書館が休館する",
        "summary": "昭和20年（1945年）3月、戦争の激化にともない、品川図書館は休館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和20年（1945年）3月、戦争が激しくなったため休館した。再開は、昭和21年（1946年）6月の項に載っている。",
        "year": 1945,
        "yearText": "昭和20年（1945年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1943-toritsu-shinagawa-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1946-toshokan-saikai",
        "name": "戦争の終結後、図書館の業務が再開される",
        "summary": "昭和21年（1946年）6月、戦争が終わったあと、図書館の業務が再開された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和21年（1946年）6月、戦争の終結後に、図書館の業務を再開した。",
        "year": 1946,
        "yearText": "昭和21年（1946年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-toshokan-kyukan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1947-toshokan-kanri-ininn",
        "name": "図書館管理の一部が東京都から品川区に委任される",
        "summary": "昭和22年（1947年）4月、都立図書館館則と処務規定が制定され、図書館管理の一部が品川区に委任された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和22年（1947年）4月、都立図書館の館則と処務規定ができ、図書館の管理の一部が品川区に任された。",
        "year": 1947,
        "yearText": "昭和22年（1947年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1943-toritsu-shinagawa-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-kumin-jido-toshokan",
        "name": "大井原町に区民児童図書館が開館する",
        "summary": "昭和25年（1950年）5月、大井原町に、開架で無料公開の区民児童図書館が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和25年（1950年）5月、大井原町に、開架式で無料公開の区民児童図書館が開館した。同じ年の10月には、この館が「東京都品川区立品川図書館大井分館」と改称されたことも、表に載っている。",
        "year": 1950,
        "yearText": "昭和25年（1950年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-toshokan-kanri-ijo",
        "name": "東京都が図書館の管理を全面的に品川区へ委譲する",
        "summary": "昭和25年（1950年）10月、東京都が一部を委任していた図書館の管理が、全面的に品川区へ委譲された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和25年（1950年）10月、東京都が一部を任せていた図書館の管理が、全面的に品川区へ移された。東京都立品川図書館は「東京都品川区立図書館」に、区民児童図書館は「東京都品川区立品川図書館大井分館」に、それぞれ名前が変わった。",
        "year": 1950,
        "yearText": "昭和25年（1950年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1947-toshokan-kanri-ininn",
          "ev-1950-kumin-jido-toshokan"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1951-nyukanryo-haishi",
        "name": "図書館の入館料の徴収が廃止される",
        "summary": "昭和26年（1951年）4月、区立図書館の入館料の徴収が廃止された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和26年（1951年）4月、入館料を取ることをやめた。入館料の額や、取り始めた時期は、表に書かれていない。",
        "year": 1951,
        "yearText": "昭和26年（1951年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1952-osaki-ebara-bunkan",
        "name": "児童図書館として大崎分館と荏原分館が置かれる",
        "summary": "昭和27年（1952年）6月、児童図書館として、大崎分館（芳水小学校内）と荏原分館（中延小学校内）が置かれた。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和27年（1952年）6月、児童向けの図書館として、芳水小学校の中に大崎分館を、中延小学校の中に荏原分館を置いた。大崎分館は、同じ年の11月に火災で焼けたことが、続けて載っている。",
        "year": 1952,
        "yearText": "昭和27年（1952年）",
        "era": "showa-post",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1952-osaki-bunkan-shoshitsu",
        "name": "大崎分館が火災で焼失する",
        "summary": "昭和27年（1952年）11月、大崎分館が火災で焼失した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和27年（1952年）11月、大崎分館が火災で焼けてなくなった。原因や被害の様子は、表に書かれていない。",
        "year": 1952,
        "yearText": "昭和27年（1952年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1952-osaki-ebara-bunkan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」75頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1966-osaki-bunkan-haishi",
        "name": "青年館（五反田文化センター）の新設で大崎分館が廃止される",
        "summary": "昭和41年（1966年）2月、青年館（五反田文化センター）の新設にともない、大崎分館が廃止された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和41年（1966年）2月、青年館（五反田文化センター）が新しくできたことにともない、大崎分館を廃止した。",
        "year": 1966,
        "yearText": "昭和41年（1966年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1952-osaki-bunkan-shoshitsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」76頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1970-futaba-toshokan",
        "name": "二葉図書館が開館する",
        "summary": "昭和45年（1970年）7月、二葉図書館（二葉1丁目）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和45年（1970年）7月、二葉1丁目に二葉図書館が開館した。同じ年の8月には、設置条例の改正で、品川区立図書館が品川区立品川図書館に、大井分館が二葉図書館大井分館に、それぞれ名前が変わったことも載っている。",
        "year": 1970,
        "yearText": "昭和45年（1970年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」76頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1970-ebara-toshokan",
        "name": "荏原図書館が開館する",
        "summary": "昭和45年（1970年）11月、荏原図書館（中延1丁目）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和45年（1970年）11月、中延1丁目に荏原図書館が開館し、それまでの荏原分館は荏原図書館西中延分館と名前を改めた。",
        "year": 1970,
        "yearText": "昭和45年（1970年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1952-osaki-ebara-bunkan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」76頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1971-minami-oi-toshokan",
        "name": "南大井図書館が開館する",
        "summary": "昭和46年（1971年）7月、南大井図書館（南大井3丁目）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和46年（1971年）7月、南大井3丁目に南大井図書館が開館した。",
        "year": 1971,
        "yearText": "昭和46年（1971年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」76頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1972-genjimae-toshokan",
        "name": "源氏前図書館が開館する",
        "summary": "昭和47年（1972年）7月、源氏前図書館（中延4丁目）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和47年（1972年）7月、中延4丁目に源氏前図書館が開館した。前の年の10月の項には、旧西中延分館にあたるこの館の開館準備を始めたと載っている。",
        "year": 1972,
        "yearText": "昭和47年（1972年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1970-ebara-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」76頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1975-yutaka-toshokan",
        "name": "ゆたか図書館が開館する",
        "summary": "昭和50年（1975年）10月、ゆたか図書館（豊町1丁目）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和50年（1975年）10月、豊町1丁目にゆたか図書館が開館した。昭和49年（1974年）1月の項には、建設のためのプロジェクトチームを作ったと載っている。",
        "year": 1975,
        "yearText": "昭和50年（1975年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」76〜77頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1978-oi-toshokan",
        "name": "大井図書館が開館する",
        "summary": "昭和53年（1978年）6月、大井図書館（大井5丁目）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和53年（1978年）6月、大井5丁目に大井図書館が開館した。同じ月に、品川図書館の受付と入館票がなくなったことも載っている。",
        "year": 1978,
        "yearText": "昭和53年（1978年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1950-kumin-jido-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」77頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1982-gotanda-toshokan",
        "name": "五反田図書館が開館する",
        "summary": "昭和57年（1982年）7月、五反田図書館（西五反田6丁目）が、電算機処理で開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和57年（1982年）7月、西五反田6丁目に五反田図書館が開館し、貸出などは電算機で処理した。",
        "year": 1982,
        "yearText": "昭和57年（1982年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」77頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1983-osaki-toshokan",
        "name": "大崎図書館が開館する",
        "summary": "昭和58年（1983年）7月、大崎図書館（大崎2丁目）が、共同書庫を併設して開館した。五反田図書館とはオンラインでつながった。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和58年（1983年）7月、大崎2丁目に大崎図書館が開館した。共同書庫を同じ建物に置き、五反田図書館とオンラインでつないだ。",
        "year": 1983,
        "yearText": "昭和58年（1983年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1982-gotanda-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」77頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1984-yashio-toshokan",
        "name": "八潮図書館が開館する",
        "summary": "昭和59年（1984年）7月、八潮図書館（八潮5丁目）が、コンピュータ処理で開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和59年（1984年）7月、八潮5丁目に八潮図書館が開館し、貸出などはコンピュータで処理した。昭和56年（1981年）12月の項には、新館建設のプロジェクトチームを作ったと載っている。",
        "year": 1984,
        "yearText": "昭和59年（1984年）",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」77〜78頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1986-heiwa-shiryo-corner",
        "name": "品川図書館に平和資料コーナーが開設される",
        "summary": "昭和61年（1986年）7月、品川図書館に、平和資料コーナーが開設された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、昭和61年（1986年）7月、品川図書館に平和資料コーナーを設けた。資料の内容や冊数は、表に書かれていない。",
        "year": 1986,
        "yearText": "昭和61年（1986年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」78頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1991-ebara-toshokan-shinso",
        "name": "荏原図書館が改築を終えて新装オープンする",
        "summary": "平成3年（1991年）6月、荏原図書館が、改築を終えて新装オープンした。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成3年（1991年）6月、荏原図書館が新しくなって開いた。平成2年（1990年）には、3月に改築のため休館し、7月から小山小学校に仮の館を置いたと載っている。",
        "year": 1991,
        "yearText": "平成3年（1991年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1970-ebara-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」79頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1991-shinagawa-toshokan-kyukan",
        "name": "品川図書館が改築の準備のため休館する",
        "summary": "平成3年（1991年）11月、品川図書館が、改築の準備のために休館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成3年（1991年）11月、品川図書館が改築の準備のため休館した。翌平成4年（1992年）の1月に品川区民会館へ移り、3月から仮の館で業務を始めたと続く。",
        "year": 1991,
        "yearText": "平成3年（1991年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-toshokan-tokyo-shi-kifu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」79頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1994-rokugyokai-building-shunko",
        "name": "六行会総合ビルが竣工する",
        "summary": "平成6年（1994年）11月、六行会総合ビルが竣工した。翌12月に品川図書館の新館が移転し、翌年3月に開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成6年（1994年）11月、六行会総合ビルができあがり、12月に品川図書館の新館がここへ移った。平成4年（1992年）8月に新館の工事が始まり、12月には六行会との間で区分所有建物の売買契約を結んだと載っている。",
        "year": 1994,
        "yearText": "平成6年（1994年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1991-shinagawa-toshokan-kyukan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」79〜80頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1995-shinagawa-toshokan-shinkan",
        "name": "品川図書館の新館が開館する",
        "summary": "平成7年（1995年）3月、品川図書館が、六行会総合ビルの新館で開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成7年（1995年）3月、新館で品川図書館が開館した。品川図書館だけは、火曜日から土曜日の開館時間を1時間延ばして9時から20時までとし、祝日にも開館するようになったほか、開館を記念する講演会も開かれた。",
        "year": 1995,
        "yearText": "平成7年（1995年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1994-rokugyokai-building-shunko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」80頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2004-business-shien-toshokan",
        "name": "大崎図書館2階にビジネス支援図書館がオープンする",
        "summary": "平成16年（2004年）7月、大崎図書館の2階に、ビジネス支援図書館がオープンした。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成16年（2004年）7月、大崎図書館の2階にビジネス支援図書館が開いた。平成27年（2015年）3月の項には、この事業が終わり、ビジネスコーナーになったと載っている。",
        "year": 2004,
        "yearText": "平成16年（2004年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1983-osaki-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」82・85頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2005-toshokan-5block",
        "name": "区立図書館10館が2館ずつの5ブロック制になる",
        "summary": "平成17年（2005年）4月、区立図書館10館が、2館ずつの5ブロック制になった。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成17年（2005年）4月、区立図書館10館を2館ずつ組み、5つのブロックに分けた（品川と八潮、五反田と大崎、荏原と源氏前、ゆたかと二葉、大井と南大井）。",
        "year": 2005,
        "yearText": "平成17年（2005年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」82頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2010-gotanda-toshokan-renewal",
        "name": "五反田図書館がリニューアルオープンする",
        "summary": "平成22年（2010年）10月、五反田図書館が、改修工事を終えてリニューアルオープンした。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成22年（2010年）10月、五反田図書館が改修を終えて再び開いた。平成20年（2008年）7月には、約2年間休館する改修工事に入り、TOCビル地下1階に臨時の窓口を置いたと載っている。",
        "year": 2010,
        "yearText": "平成22年（2010年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1982-gotanda-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」83頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2012-futaba-toshokan-kaichiku",
        "name": "二葉図書館が改築を終えてオープンする",
        "summary": "平成24年（2012年）3月、二葉図書館が、改築を終えてオープンした。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成24年（2012年）3月、改築を終えた二葉図書館が開いた。平成23年（2011年）6月には、耐震補強工事のため休館に入ったと載っている。",
        "year": 2012,
        "yearText": "平成24年（2012年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1970-futaba-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」84頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2015-shitei-kanrisha",
        "name": "品川図書館を除く地区館9館に指定管理者制度が導入される",
        "summary": "平成27年（2015年）4月、品川図書館を除く地区館9館に、指定管理者制度が導入された。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成27年（2015年）4月、品川図書館以外の地区図書館9館に指定管理者制度を取り入れた。あわせて全館の開館日と開館時間を広げ、月曜日の休館をやめて午後8時まで開け（荏原と五反田は第四月曜日が休館）、日曜日と祝日は午後7時まで開けるようにした。",
        "year": 2015,
        "yearText": "平成27年（2015年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」85頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2018-osaki-toshokan-iten",
        "name": "大崎図書館が北品川5丁目へ移転して開館する",
        "summary": "平成30年（2018年）6月、大崎図書館が北品川5丁目へ移転して開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成30年（2018年）、大崎図書館は北品川5丁目へ移るため、3月に縮小して開館したのち3月末で閉館し、6月に移転して開館した。新しい館は介護老人保健施設とリハビリ病院との複合施設で、5月には、運営事業者の公益財団法人河野臨牀医学研究所と合同で、落成式と内覧会を行った。",
        "year": 2018,
        "yearText": "平成30年（2018年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1983-osaki-toshokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」85〜86頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2019-osaki-toshokan-bunkan",
        "name": "大崎図書館分館が芳水小学校内に開館する",
        "summary": "平成31年（2019年）1月、大崎図書館分館（大崎3丁目・芳水小学校内）が開館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成31年（2019年）1月、大崎3丁目の芳水小学校内に、大崎図書館分館が開館した。2月には、開館記念の講演会「大崎の歴史－明治以降の出来事を中心に－」が開かれたと載っている。",
        "year": 2019,
        "yearText": "平成31年（2019年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2018-osaki-toshokan-iten"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」86頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2011-daishinsai-toshokan-kyukan",
        "name": "東日本大震災の日、区立図書館が早めに閉館し、全館が臨時休館する",
        "summary": "平成23年（2011年）3月、11日午後2時46分の地震の発生で午後5時に閉館し、12日と15日〜19日は全館を臨時休館した。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、平成23年（2011年）3月11日午後2時46分に地震が発生し、この日は午後5時に閉館した。3月12日と15日〜19日は全館を臨時休館し、3月20日〜4月14日は午後5時、4月15日〜6月30日は午後7時（日・月・祝日は午後5時）に閉めるなど、開館時間を短くした。",
        "year": 2011,
        "yearText": "平成23年（2011年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」84頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2020-toshokan-rinji-kyukan",
        "name": "新型コロナウイルスのため区立図書館が全館臨時休館する",
        "summary": "令和2年（2020年）4月、緊急事態宣言の発出と東京都の休業要請を受け、区立図書館が全館臨時休館した（4月9日から5月25日まで）。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、令和2年（2020年）、国の緊急事態宣言と東京都の休業要請を受けて、4月9日から5月25日まで全館を臨時休館した。2月28日から4月8日までは、予約した資料の貸出・返却と新規登録以外のサービスを休み、5月26日から31日までは、休館前に予約された資料の貸出と返却を再開した。",
        "year": 2020,
        "yearText": "令和2年（2020年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」86頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2023-digital-archive-unyo",
        "name": "「しながわデジタルアーカイブ」の運用が始まる",
        "summary": "令和5年（2023年）3月、「しながわデジタルアーカイブ」の運用が始まった（3月31日から）。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、令和5年（2023年）3月31日から、「しながわデジタルアーカイブ」の運用が始まった。区立図書館の沿革に載る項目で、公開される資料の内容は、表に書かれていない。",
        "year": 2023,
        "yearText": "令和5年（2023年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」88頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2023-shinagawa-toshokan-100shunen",
        "name": "品川図書館の100周年を記念する事業が開かれる",
        "summary": "令和5年（2023年）9月、品川図書館の100周年を記念して、記念誌の発行とパネル展が行われた。",
        "description": "品川区立図書館事業年報（令和7年度）の沿革の表によると、令和5年（2023年）9月に品川図書館の100周年記念誌が出され、記念のパネル展が開かれた。10月には、100周年の秋の講演会「町工場から見た品川の百年」（講師は星野博美氏）があった。平成25年（2013年）9月の項には、90周年の記念誌と記念事業も載っている。",
        "year": 2023,
        "yearText": "令和5年（2023年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-ekawamachi-bunko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-library-nenpo",
            "locator": "品川区立図書館事業年報（令和7年度）「七 品川区立図書館の沿革」84・88頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1986-sendaizaka-chosa",
        "name": "仙台坂遺跡の第1次調査で、縄文土器と打製石斧が出土し、近世の味噌醸造の遺構も報告される",
        "summary": "昭和61年11月から翌62年3月、仙台坂遺跡で道路建設工事に伴う第1次の発掘調査が行われ、約800平方メートルが調べられた。縄文土器と打製石斧が出土したが、この時代の遺構は見つからなかった。",
        "description": "全国文化財総覧の遺跡抄録による。調査期間と面積は抄録の最初の欄（縄文）に書かれている。同じ抄録には、古墳時代の周溝（埴輪・須恵器・土師器）、近世の大名屋敷の味噌醸造の遺構・堀・井戸、中世の遺物、近代の味噌工場跡の欄も並ぶ。それぞれの欄に調査期間は書かれていない。",
        "year": 1986,
        "yearText": "昭和61年（1986年）11月8日〜昭和62年（1987年）3月31日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、仙台坂トンネルの工事に伴う調査を1987年（昭和62）から88年にかけてと書く。抄録の調査期間（昭和61年11月〜62年3月）と始まりの年が合わない。",
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）1頁"
          }
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「仙台坂遺跡 第1次調査概報」（1988年刊）所収の仙台坂遺跡"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1988-irukibashi-b-chosa",
        "name": "居木橋遺跡B地区で、縄文時代の竪穴住居と土器が調査される",
        "summary": "昭和63年7月から8月、居木橋遺跡B地区で個人住宅の建設に伴う発掘調査が行われ、縄文時代の竪穴住居と土器が確認された。調査面積は41平方メートルだった。",
        "description": "全国文化財総覧の遺跡抄録による。遺跡の種別は集落と貝塚とされている。",
        "year": 1988,
        "yearText": "昭和63年（1988年）7月29日〜8月4日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡３（B・D地区）」（1991年刊）所収の居木橋遺跡B地区２"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1989-irukibashi-chosa",
        "name": "居木橋遺跡で縄文後期の土器が出土し、貝の散布は確かめられない",
        "summary": "平成元年1月、居木橋遺跡で共同住宅の建設に伴う発掘調査が行われ、縄文時代後期の土器が出土した。攪乱の影響で貝の散布は確認されず、調査面積は40.8平方メートルだった。",
        "description": "全国文化財総覧の遺跡抄録による。主な遺構は溝で、時代には縄文のほか中世と近世（細分不明）も挙げられている。抄録は、後期の土器が出たことから、この近くに縄文後期の集落があったと見込まれる、とまとめている。",
        "year": 1989,
        "yearText": "平成元年（1989年）1月18日〜1月25日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡２（D地区）」（1989年刊）所収の居木橋遺跡"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1990-irukibashi-chosa",
        "name": "居木橋遺跡B地区で、事務所の建設に伴い竪穴住居と土器が調査される",
        "summary": "平成2年5月から6月、居木橋遺跡B地区で事務所の建設に伴う発掘調査が行われ、竪穴住居と土器が確認された。調査面積は83.06平方メートルだった。",
        "description": "全国文化財総覧の遺跡抄録による。遺跡の種別は集落と貝塚とされているが、時代の欄は空いている。",
        "year": 1990,
        "yearText": "平成2年（1990年）5月24日〜6月13日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-a07e19c18a"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「居木橋遺跡３（B・D地区）」（1991年刊）所収の居木橋遺跡B地区３"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1993-ikeyamakita-chosa",
        "name": "池田山北遺跡で、住宅の建築に伴い多くの竪穴住居と貝層が確認される",
        "summary": "平成5年5月から7月、池田山北遺跡で住宅の建築に伴う発掘調査が行われ、竪穴住居と貝層が確認された。土器、石器、玦状耳飾、勾玉などが出土した。",
        "description": "全国文化財総覧の遺跡抄録による。抄録は「多くの住居跡が検出された」と特記し、遺跡の種別は集落としている。時代の欄は空いている。",
        "year": 1993,
        "yearText": "平成5年（1993年）5月24日〜7月21日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-04a8c24316"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山北遺跡４」（1996年刊）所収の池田山北遺跡"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1994-ikeyamakita-chosa",
        "name": "池田山北遺跡で、縄文・弥生・古墳の三つの時代にわたる住居と土坑が調査される",
        "summary": "平成6年9月から10月、池田山北遺跡で個人住宅の建設に伴う発掘調査が行われ、住居址と土坑が確認された。土器と土師器が出土し、時代は縄文・弥生・古墳にわたる。調査面積は291.86平方メートルだった。",
        "description": "全国文化財総覧の遺跡抄録による。遺跡の種別は貝塚とされている。",
        "year": 1994,
        "yearText": "平成6年（1994年）9月20日〜10月31日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedPeople": [],
        "relatedPlaces": ["pl-04a8c24316"],
        "sources": [
          {
            "ref": "nabunken-sitereports",
            "locator": "全国文化財総覧「池田山北遺跡５」（1995年刊）所収の池田山北遺跡"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1658-sendai-date-shimoyashiki",
        "name": "仙台藩伊達家が東大井に下屋敷を構える",
        "summary": "万治元年、陸奥国仙台藩の伊達家が、のちに仙台坂と呼ばれる一帯に下屋敷を構えた。",
        "description": "仙台坂の名は、この伊達家の下屋敷に由来する。発掘された仙台坂遺跡は、その屋敷の北東の隅にあたる。屋敷地と外を分ける堀（幅約5メートル、深さ約2メートル）が見つかり、内側には塀があったと考えられるが、堀は屋敷の完成後かなり早くに埋められたらしい。伊達家の家紋のうち縦三引両文と九曜文をあしらった瓦も多く出土し、建物の様子をうかがわせる。",
        "year": 1658,
        "yearEnd": null,
        "yearText": "万治元年（1658年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1986-sendaizaka-chosa",
          "ev-1991-sendaizaka-chosa",
          "ev-1761-minatoya-tatami"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1660-date-tsunamune-ingyo",
        "name": "伊達綱宗が隠居を命じられ、没するまで東大井の下屋敷で暮らす",
        "summary": "万治3年、仙台藩の3代藩主伊達綱宗が幕府から隠居を命じられ、正徳元年に没するまで50年以上、東大井の下屋敷で暮らした。",
        "description": "隠居を命じられた理由は不行跡とされる。仙台坂遺跡からは、有田の柿右衛門の皿など上質な陶器の破片や、高級な食卓塩の容器である焼塩壺が比較的多く出土している。解説シートは、これらを綱宗が暮らした時期のものと見て、隠居生活をうかがう手がかりとする。",
        "year": 1660,
        "yearEnd": 1711,
        "yearText": "万治3年（1660年）〜正徳元年（1711年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1658-sendai-date-shimoyashiki"],
        "relatedPeople": ["pe-date-tsunamune"],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-18c-sendai-miso",
        "name": "仙台坂の伊達家下屋敷で味噌の醸造が始まる",
        "summary": "18世紀中頃から、仙台坂の伊達家下屋敷では味噌が醸造されるようになった。",
        "description": "綱宗が没した後の出土品には日用品が増え、それを追うように味噌醸造の跡が現れる。発掘では、江戸時代の味噌醸造に使ったと推測される石組みの竈の跡が5か所見つかり、いちばん古いものは18世紀中頃とされる。屋敷での味噌造りは、はじめは江戸にいる伊達家の家臣用の小規模なものだったが、やがて商品として大量に作られるようになった。原料の大豆は、仙台藩が常陸国龍ヶ崎（いまの茨城県龍ケ崎市）に持っていた飛び地の産だという。",
        "year": null,
        "yearEnd": null,
        "yearText": "18世紀中頃",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "industry",
          "site"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区の冊子『しながわ百年力』は、いまの八木合名会社仙台味噌醸造所の創業を寛永2年（1625年）とし、屋敷に詰めた藩士のための味噌の醸造と備蓄の設備に始まるとする。伊達家がこの場所に下屋敷を構えた万治元年（1658年）より前の年にあたる。",
            "ref": "sgw-hyakunenryoku",
            "locator": "22頁「八木合名会社仙台味噌醸造所」、4頁「ダイジェスト」"
          }
        ],
        "relatedEvents": ["ev-1855-sendai-miso-yashiki"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）2頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1855-sendai-miso-yashiki",
        "name": "切絵図で、伊達家の下屋敷が「仙台味噌屋敷」と記される",
        "summary": "安政2年の切絵図には、仙台坂の伊達家下屋敷が「仙台味噌屋敷」と書かれている。",
        "description": "屋敷内で始まった味噌造りは、幕末には切絵図の屋敷名に味噌の名がつくほどの規模に育っていた。解説シートは、これを下屋敷が大名屋敷から味噌の工場へと姿を変えていった例として紹介している。",
        "year": 1855,
        "yearEnd": null,
        "yearText": "安政2年（1855年）",
        "era": "kinsei",
        "areas": ["oi"],
        "categories": [
          "industry",
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-18c-sendai-miso",
          "ev-1902-yagi-sendai-miso"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1902-yagi-sendai-miso",
        "name": "伊達家の味噌醸造会社が八木家に引き継がれ、八木合名会社仙台味噌醸造所となる",
        "summary": "明治35年、伊達家が営んでいた味噌醸造会社の経営権が八木家に移り、八木合名会社仙台味噌醸造所となった。",
        "description": "明治になると味噌の醸造施設は煉瓦造りに変わった。ボイラー、煙突、煙道、窯などの煉瓦の遺構が仙台坂遺跡で見つかり、近代的な工場が営まれたことがわかる。この遺構は、経営が八木家へ移った前後に築かれたと考えられている。戦争中は空襲を免れたものの、軍が仙台坂トンネルの予定地として敷地を貫く道路を計画し、古くからの貯蔵庫が取り壊されたところで終戦を迎えた。",
        "year": 1902,
        "yearEnd": null,
        "yearText": "明治35年（1902年）",
        "era": "meiji",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区の冊子『しながわ百年力』は、明治維新のあとに醸造所が八木家へ払い下げられ、明治35年（1902年）に合名会社になったとする。払い下げの年は書かれていない。",
            "ref": "sgw-hyakunenryoku",
            "locator": "22頁「八木合名会社仙台味噌醸造所」"
          }
        ],
        "relatedEvents": ["ev-1855-sendai-miso-yashiki"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）2頁"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "22頁「八木合名会社仙台味噌醸造所」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-6c-sendaizaka-kofun",
        "name": "仙台坂の一帯で、6世紀前半から中頃に古墳が築かれる",
        "summary": "6世紀前半から中頃、仙台坂の一帯に古墳が築かれたと考えられる。仙台坂遺跡の発掘で、その周溝が2か所見つかっている。",
        "description": "古墳そのものは現存しないが、遺跡の周辺では数基の古墳が確認されており、この一帯に品川大井古墳群が営まれたと考えられている。隣接地には縄文時代後期の貝塚（仙台坂貝塚、現存せず）もあり、縄文のころから人が暮らしていたことがわかる。",
        "year": null,
        "yearEnd": null,
        "yearText": "6世紀前半〜中頃",
        "era": "kodai",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-5564831d38"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-26",
            "locator": "品川歴史館解説シートNo.26「発掘された大名屋敷と味噌工場」（2003年11月再版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1885-minakata-omori",
        "name": "南方熊楠が大森貝塚で土器や骨を採取する",
        "summary": "明治18年、博物学者の南方熊楠が大森貝塚で土器や骨を採取した。",
        "description": "モースの発掘から8年後のことで、解説シートは「その後の発掘」の最初に挙げている。",
        "year": 1885,
        "yearEnd": null,
        "yearText": "明治18年（1885年）",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1877-omori-kaizuka"],
        "relatedPeople": ["pe-minakata-kumagusu"],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1908-emi-omori-rankutsu",
        "name": "江見水蔭が大森貝塚で遺物の収集を目的に乱掘し、顛末を『地中の秘密』に記す",
        "summary": "明治41年、作家の江見水蔭が遺物の収集を目的として大森貝塚を掘り、その顛末を著書『地中の秘密』に書いた。",
        "description": "解説シートは、この発掘を「乱掘」と呼んでいる。『地中の秘密』は、江見が品川に住んでいた時期に出した考古小説のひとつである。",
        "year": 1908,
        "yearEnd": null,
        "yearText": "明治41年（1908年）",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1877-omori-kaizuka",
          "ev-gongendai-lost"
        ],
        "relatedPeople": ["pe-emi-suiin"],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1941-keio-omori-hakkutsu",
        "name": "慶應義塾大学が大山柏を中心に大森貝塚を発掘する",
        "summary": "昭和16年、大山柏を中心とする慶應義塾大学が大森貝塚を発掘した。出土品と記録は戦災で焼けてしまった。",
        "description": "モースの調査以来、久しぶりに行われた学術的な発掘だった。だが、その出土品も記録も戦災で失われた。",
        "year": 1941,
        "yearEnd": null,
        "yearText": "昭和16年（1941年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1877-omori-kaizuka"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1955-omori-kuni-shiseki",
        "name": "大森貝塚が国の史跡に指定される",
        "summary": "昭和30年、大森貝塚が国の史跡に指定された。",
        "description": "指定の後、昭和40〜50年代には立ち入れない時期が続いて次第に荒れた。これを心配した地元の有志が大森貝塚保存会をつくり、保存の動きが高まっていった。",
        "year": 1955,
        "yearEnd": null,
        "yearText": "昭和30年（1955年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1877-omori-kaizuka",
          "ev-1985-omori-kaizuka-teien"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1977-omori-bunsho-hakken",
        "name": "モースの発掘保証金の文書から、貝塚の場所を示す地番と付図が見つかる",
        "summary": "昭和52年、モースが地主と交わした発掘保証金の文書の中から、発掘地の地番と付図が見つかった。",
        "description": "モースの報告書には正確な場所や周辺の地図がなく、その後の景観の変化もあって、発掘地はわからなくなっていた。文書には「大井村2960番地字鹿島谷」（いまの大井6丁目）の記載があった。のちの発掘調査で縄文後期の貝層や住居跡が近くから見つかったこともあり、モースが掘った貝塚の所在が裏づけられた。",
        "year": 1977,
        "yearEnd": null,
        "yearText": "昭和52年（1977年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1877-omori-kaizuka",
          "ev-1984-omori-kuchosa"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1984-omori-kuchosa",
        "name": "品川区が大森貝塚を発掘調査し、石鏃や貝製装飾品などが見つかる",
        "summary": "昭和59年、品川区による大森貝塚の発掘調査で、広い範囲の貝層が確認され、石鏃や貝製装飾品など多くの遺物が見つかった。",
        "description": "石鏃や貝製装飾品は、モースが「未出」と指摘していた種類の遺物である。区による発掘調査は2度行われ、これはその1度目にあたる。",
        "year": 1984,
        "yearEnd": null,
        "yearText": "昭和59年（1984年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1977-omori-bunsho-hakken",
          "ev-1993-omori-kuchosa"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1993-omori-kuchosa",
        "name": "大森貝塚の発掘調査で、貝層のほかに6軒の住居跡が確認される",
        "summary": "平成5年、品川区による2度目の大森貝塚の発掘調査で、貝層のほかに6軒の住居跡が確認された。",
        "description": "解説シートは、この住居跡の確認を重要な発見と位置づけている。",
        "year": 1993,
        "yearEnd": null,
        "yearText": "平成5年（1993年）",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1984-omori-kuchosa"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1996-omori-teien-kakucho",
        "name": "大森貝塚遺跡庭園の敷地が広げられ、現在の姿になる",
        "summary": "平成8年、大森貝塚遺跡庭園の敷地が広げられ、現在の庭園になった。",
        "description": "一帯は、昭和59年にモースの生誕地であるアメリカ合衆国メイン州ポートランド市と姉妹都市の提携を結んだのを記念して整備され、翌年に庭園として開園した。庭園には学習広場と体験広場があり、モースの銅像、姉妹都市提携の記念碑、貝層の剥離標本が置かれている。区の公園の台帳は、公園としての開設の日を、敷地が広げられた平成8年の4月1日としている。",
        "year": 1996,
        "yearEnd": null,
        "yearText": "平成8年（1996年）",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "site",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1985-omori-kaizuka-teien",
          "ev-1984-portland-shimai-toshi"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-be2e1fa0fd"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-02",
            "locator": "品川歴史館解説シート「大森貝塚」（2020年3月）2頁"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "21頁 123番「大森貝塚遺跡庭園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1874-jonan-gakko",
        "name": "城南学校が寺を借りて開校する",
        "summary": "明治7年12月、寺を借りて城南学校が開校した。",
        "description": "同じ年の3月には歩行新宿の法禅寺で品川学校が認可されていた。解説シートは、翌年の大井学校とともに、品川の最初期の公立学校として挙げている。",
        "year": 1874,
        "yearEnd": null,
        "yearText": "明治7年（1874年）12月",
        "era": "meiji",
        "areas": ["ward"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1874-shinagawa-gakko-ninka",
          "ev-1875-oi-gakko"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1875-oi-gakko",
        "name": "大井村に、寺を借りて大井学校が開校する",
        "summary": "明治8年、大井村に、寺を借りて大井学校が開校した。",
        "description": "前年の城南学校と同じく、寺の建物を借りての出発だった。",
        "year": 1875,
        "yearEnd": null,
        "yearText": "明治8年（1875年）",
        "era": "meiji",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1874-jonan-gakko",
          "ev-1876-samehama-gakko"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1876-samehama-gakko",
        "name": "鮫浜学校が八幡神社の境内に創設される",
        "summary": "明治9年9月、八幡神社の境内に鮫浜学校が創設された。",
        "description": "寺を借りた城南・大井の2校に続いて、今度は神社の境内に建てられた。",
        "year": 1876,
        "yearEnd": null,
        "yearText": "明治9年（1876年）9月",
        "era": "meiji",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1875-oi-gakko",
          "ev-1900-shogakkorei-kaisei-koto-ka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1878-hino-gakko",
        "name": "日野学校が上大崎村の徳蔵寺を借りて、4か村の協力で設立される",
        "summary": "明治11年、上大崎村の徳蔵寺を借りて、4か村の協力により日野学校が設立された。",
        "description": "このころ、品川・大井・大崎で公立学校の整備が少しずつ進んでいった。",
        "year": 1878,
        "yearEnd": null,
        "yearText": "明治11年（1878年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1876-samehama-gakko"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-77e6b7ccf6"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1878-keiyo-gakko",
        "name": "荏原で桐渓学校と中山学校が併合し、京陽学校が開かれる",
        "summary": "明治11年、荏原で、桐ヶ谷の民家で始まった桐渓学校と、中延・小山村の中山学校が併合して京陽学校が開かれた。",
        "description": "荏原の地区では、民家や村の学校が合わさって公立の学校になった。",
        "year": 1878,
        "yearEnd": null,
        "yearText": "明治11年（1878年）",
        "era": "meiji",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1879-toshou-gakko"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1879-toshou-gakko",
        "name": "下蛇窪の伊藤塾が、公立の杜松学校となる",
        "summary": "明治12年、下蛇窪の伊藤塾が、創始者の杜松斎景湖（伊藤清一郎）の名をつけた公立の杜松学校になった。",
        "description": "景湖は、邸内に寺子屋を設けた下蛇窪村の名主である。解説シートは、品川の学校の設立はどれも当時の人々の先見と努力の賜物だったと結んでいる。",
        "year": 1879,
        "yearEnd": null,
        "yearText": "明治12年（1879年）",
        "era": "meiji",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1812-keiko",
          "ev-1878-keiyo-gakko"
        ],
        "relatedPeople": ["pe-ito-keiko"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-09",
            "locator": "品川歴史館解説シートNo.9「品川の学校」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1944-sokai-kunai-kaishi",
        "name": "区内の国民学校で学童の集団疎開が始まる",
        "summary": "昭和19年8月14日から、品川区内の国民学校で学童の集団疎開が始まった。荏原区では21日から28日にかけて出発した。",
        "description": "品川区は、14日から19日に八王子市と西・南多摩郡へ20校約6,500人が出発した。荏原区は静岡県へ11校約4,000人、富山県へ5校約1,500人が出発した。8月4日に城南第二国民学校が瑞穂町へ出発して東京の第一陣となってから、10日後のことである。",
        "year": 1944,
        "yearEnd": null,
        "yearText": "昭和19年（1944年）8月14日〜28日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-gakudo-shudan-sokai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-06",
            "locator": "品川歴史館解説シートNo.6「品川の学童疎開」（2006年2月第6版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-sokai-dai2ji",
        "name": "品川・荏原両区で、1・2年生も対象の第二次集団疎開が始まる",
        "summary": "昭和20年3〜4月、品川・荏原の両区で、1・2年生も対象とした第二次の集団疎開が始まった。荏原区の学童は富山県へ向かった。",
        "description": "それまでの集団疎開は3年生以上が対象で、1・2年生は対象外だった。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）3月〜4月",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-sokai-kunai-kaishi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-06",
            "locator": "品川歴史館解説シートNo.6「品川の学童疎開」（2006年2月第6版）1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-sokai-gakuryo-shoshitsu",
        "name": "疎開先の学寮が空襲を受けて、5月から8月に9か所が全焼する",
        "summary": "昭和20年5月25日、7月6日、8月2日の空襲で、品川・荏原の学童の疎開先の学寮が計9か所全焼した。学童は全員無事だった。",
        "description": "5月25日はB29の大空襲で南多摩郡の3つの学寮（妙延寺・万松寺・宝蔵院）が焼け、7月6日の八王子空襲で円通寺の学寮が焼けた。8月2日の八王子大空襲では5つの学寮が全焼し、観栖寺の学寮にも焼夷弾が4か所に落ちた。いずれも学童は避難して無事だった。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）5月25日〜8月2日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-sokai-kidan-gisei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-06",
            "locator": "品川歴史館解説シートNo.6「品川の学童疎開」（2006年2月第6版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-sokai-kidan-gisei",
        "name": "疎開先で、機銃掃射を受けた2人の学童が亡くなる",
        "summary": "昭和20年7月、八王子方面で、原国民学校の4年生が戦闘機の銃弾を受けて亡くなり、第一日野国民学校の5年生が機銃掃射を受けて翌日亡くなった。",
        "description": "解説シートは、8日に原国民学校の4年生が米軍戦闘機P51の銃弾を受けて亡くなり、27日午後2時ごろ、第一日野国民学校の5年生が八王子方面から来た戦闘機の機銃掃射を受けて翌日亡くなったと記録している。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）7月8日・27日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-sokai-gakuryo-shoshitsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-06",
            "locator": "品川歴史館解説シートNo.6「品川の学童疎開」（2006年2月第6版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-sokai-aomori",
        "name": "静岡県に疎開した荏原区の11校が、青森県へ再疎開する",
        "summary": "昭和20年6月1日から12日にかけて、静岡県に疎開していた荏原区の11校の学童が、戦禍を避けて青森県へ再び疎開した。",
        "description": "写真の解説に、静岡県から青森県大鰐に再疎開した宮前国民学校の学童たちが載っている。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）6月1日〜12日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-sokai-kunai-kaishi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-06",
            "locator": "品川歴史館解説シートNo.6「品川の学童疎開」（2006年2月第6版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-sokai-fukki",
        "name": "疎開学童の復帰が通達され、9月末から引き揚げが始まる",
        "summary": "昭和20年9月26日に文部省が疎開学童の復帰を通達し、30日から学童は次々に疎開地から引き揚げた。12月13日には歓迎学芸会が開かれた。",
        "description": "学芸会では、派遣された職員に対して都長官の感謝の言葉が伝えられた。解説シートは、全校の復帰が済むまでに数か月かかったと述べている。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）9月26日〜12月13日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-gakudo-shudan-sokai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-06",
            "locator": "品川歴史館解説シートNo.6「品川の学童疎開」（2006年2月第6版）1〜2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1890-shinagawa-denki-kaisha",
        "name": "品川電灯会社が設立される",
        "summary": "明治23年、品川に品川電灯会社が設立された。",
        "description": "解説シートによれば、電気が一般に普及するのは明治40年ごろからで、大正になっても品川町の商店にはガスと電灯の両方を備えた家が多かった。",
        "year": 1890,
        "yearEnd": null,
        "yearText": "明治23年（1890年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "本文は設立の年を「明治23年(1990)」と書き、西暦が1890年の誤記である。",
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）1頁"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1902-tokyo-denki-kitashinagawa",
        "name": "東京電気が北品川に、電球のガラス球をつくる研究工場を設ける",
        "summary": "明治35年、東京電気株式会社が北品川に、電球のガラス球を製造する研究工場を設けた。",
        "description": "東京電気は、京橋の白熱舎が明治32年に社名を改めた会社である。解説シートは、明治44年に大井町へ大井工場を設け、タングステン電球の製造を始めたとする。",
        "year": 1902,
        "yearEnd": null,
        "yearText": "明治35年（1902年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "解説シートは大井工場の設立とタングステン電球の製造開始をどちらも明治44年とするが、区史は明治44年12月の工場借り受けと明治45年2月の製造開始を分けて書いており、製造開始の年が1年ずれている。",
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）1頁"
          }
        ],
        "relatedEvents": ["ev-1912-tokyo-denki-oi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1946-xmas-bulb-yushutsu",
        "name": "クリスマスツリー用電球の輸出が始まる",
        "summary": "昭和21年、戦後の品川でクリスマスツリー用電球の輸出が始まり、翌年には400万個が輸出された。",
        "description": "アメリカ向けの輸出クリスマスツリー用電球は、零細な家内工業に支えられ、戦前から品川の代表的な地場産業だった。解説シートは、戦後の復興が早かったと述べている。",
        "year": 1946,
        "yearEnd": null,
        "yearText": "昭和21年（1946年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1936-yushutsu-denkyu-saikoki",
          "ev-1958-xmas-bulb-kumiai",
          "ev-1960-minamishinagawa-supermarket"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1958-xmas-bulb-kumiai",
        "name": "日本輸出クリスマス電球工業組合が結成される",
        "summary": "昭和33年、零細な業者の乱立による低価格競争を抑えるため、日本輸出クリスマス電球工業組合が結成された。",
        "description": "組合は自主的に生産を調整し、価格の安定をはかった。解説シートの輸出の推移の表では、昭和35年に3億個、昭和41年に4億個を超えて最高を記録しており、品川区内の工場の生産量は日本一の約8割を占めていた。",
        "year": 1958,
        "yearEnd": null,
        "yearText": "昭和33年（1958年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1946-xmas-bulb-yushutsu",
          "ev-1964-xmas-bulb-akita"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1964-xmas-bulb-akita",
        "name": "クリスマス電球の18工場が、秋田市郊外の新しい工場に移る",
        "summary": "昭和39年、品川のクリスマスツリー用電球の18工場が、秋田市郊外に建てた新しい設備の工場へ移った。",
        "description": "賃金の上昇や労働力不足に対し、生産性を高め、労働力の豊富な地方へ工場を移して競争力を保とうとした動きである。ただし必ずしも順調ではなく、秋田県、茨城県、新潟県、五日市町（多摩地区）などへの移転は、区内全工場約360のうちの6〜7パーセントにとどまった。区内には昭和40年でも組合に加盟する162工場があった。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1958-xmas-bulb-kumiai",
          "ev-1971-xmas-bulb-decline"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-19",
            "locator": "品川歴史館解説シートNo.19「品川の電球工業」（2004年12月第4版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1872-izu-chohachi-shinagawa",
        "name": "伊豆長八が品川に招かれ、土蔵相模などに漆喰鏝絵を手がける",
        "summary": "明治5年、左官の名工伊豆長八が貸座敷の相模屋の要請を受けて品川に赴き、明治5〜6年に品川で集中して作品を残した。",
        "description": "解説シートの一覧では、長八とその門下の鏝絵は、土蔵相模（北品川1丁目）、寄木神社（東品川1丁目）、善福寺（北品川1丁目）、袖ヶ崎神社（東五反田3丁目）、松登楼（北品川1丁目）の5か所にあった。現存するのは寄木神社の「天鈿女命功績図」と善福寺の作品で、ほかは消失している。長八の作品は建築の装飾が中心のため、東京の作品の多くが関東大震災や戦災で失われた。",
        "year": 1872,
        "yearEnd": 1873,
        "yearText": "明治5年（1872年）〜明治6年（1873年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-izu-chohachi"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-22",
            "locator": "品川歴史館解説シートNo.22「伊豆長八の漆喰鏝絵」（2007年3月4版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1901-emi-bunshi-sumo",
        "name": "江見水蔭の邸で文士相撲大会が開かれる",
        "summary": "明治34年10月、北品川・陣屋横町に転居した作家の江見水蔭が、邸で文士相撲大会を開いた。",
        "description": "江見は相撲好きがこうじ、転居した時に文士相撲を思いつき、土俵を築いた。大会には坪井正五郎、与謝野鉄幹、泉鏡花のほか小説家や画家ら200名余りが集まり、盛大だったという。",
        "year": 1901,
        "yearEnd": null,
        "yearText": "明治34年（1901年）10月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": ["pe-emi-suiin"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-25",
            "locator": "品川歴史館解説シートNo.25「品川ゆかりの文人たち（1）」（2006年2月第2版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1904-emi-taiko-ibutsu-chinretsujo",
        "name": "江見水蔭が南品川に転居し、自宅に太古遺物陳列所を設ける",
        "summary": "明治37年7月、江見水蔭が南品川1丁目の御蔵山稲荷神社の裏に転居し、自宅に太古遺物陳列所を設けて公開した。",
        "description": "江見は遺跡の発掘に熱中し、太古遺跡研究会（翌明治38年5月に発足）を主宰していた。初めて大井の権現台貝塚を発掘したのは明治35年の秋である。のちに『地底探検記』『地中の秘密』『三千年前』の考古小説3部作を残した。",
        "year": 1904,
        "yearEnd": null,
        "yearText": "明治37年（1904年）7月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-gongendai-lost",
          "ev-1908-emi-omori-rankutsu"
        ],
        "relatedPeople": ["pe-emi-suiin"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-25",
            "locator": "品川歴史館解説シートNo.25「品川ゆかりの文人たち（1）」（2006年2月第2版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1953-yoshikawa-shinagawa",
        "name": "吉川英治が北品川に住み、品川文化人クラブの会長を務める",
        "summary": "昭和28年8月、作家の吉川英治が子どもの通学のために北品川5丁目へ移り、昭和32年5月に渋谷区へ転居するまで5年ほど品川に住んだ。",
        "description": "品川では『新・平家物語』を書き継ぎ、昭和30年からは『忘れ残りの記』を連載した。品川文化人クラブの会長を引き受け、東海寺墓地にある江戸時代中期の国学者賀茂真淵の墓の補修のために募金を行って整備を進めた。",
        "year": 1953,
        "yearEnd": 1957,
        "yearText": "昭和28年（1953年）8月〜昭和32年（1957年）5月",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1926-takuan-mabuchi-shiseki"],
        "relatedPeople": ["pe-yoshikawa-eiji"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-25",
            "locator": "品川歴史館解説シートNo.25「品川ゆかりの文人たち（1）」（2006年2月第2版）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1673-nori-hibi-yoshoku",
        "name": "品川の漁業者が、粗朶ヒビによる海苔の養殖法を見つけたと伝わる",
        "summary": "延宝年間のころ、品川の漁業者が魚簀の木柵に海苔が生えているのを見つけ、それが粗朶ヒビを海中に立てる養殖法につながったと伝わる。",
        "description": "暴風で流れ着いた木や竹の柵に海苔が育つのを見て養殖法を思いついたとも言われる。ヒビには江戸時代から明治の終わりごろまで粗朶が盛んに使われたが、需要に追いつかず、やがて孟宗竹に代わり、昭和5年にはほとんどが竹ヒビになった。",
        "year": null,
        "yearEnd": 1681,
        "yearText": "延宝年間（1673年〜1681年）ごろ",
        "era": "kinsei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "tradition",
        "relatedEvents": ["ev-1883-nori-ishoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-12",
            "locator": "品川歴史館解説シート「品川の海苔」（2021年1月）1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1963-nori-shinagawa-makuhiki",
        "name": "品川の海苔づくりが終わる",
        "summary": "昭和38年、前年の漁業権の放棄を受けて、品川の海苔づくりが終わった。",
        "description": "品川では昭和30年に約9,500万枚の海苔を生産していたが、東京港の建設のために昭和37年を限りに漁業権が全面的に放棄された。解説シートには、昭和38年2月9日の品川最後の海苔採りの写真が載っている。",
        "year": 1963,
        "yearEnd": null,
        "yearText": "昭和38年（1963年）",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1962-gyogyoken-hoki",
          "ev-1883-nori-ishoku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-12",
            "locator": "品川歴史館解説シート「品川の海苔」（2021年1月）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1960-minamishinagawa-yokoana",
        "name": "南品川の工場拡張工事で横穴墓群が見つかり、調査される",
        "summary": "昭和35年、南品川のゼームス坂上で、工場の拡張工事中に横穴墓群が発見され、調査された。",
        "description": "調査では人骨と鉄製の釧（腕輪）の破片が出土した。大井鹿嶋遺跡（いまの品川歴史館の所在地）に近いため、解説シートは両者の関連を想起させるとしている。区内の横穴墓は、このほかに平成12年（2000年）調査の大井金子山横穴墓群が知られる。",
        "year": 1960,
        "yearEnd": null,
        "yearText": "昭和35年（1960年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2000-oikanekoyama-chosa",
          "ev-kodai-yokoana"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-30",
            "locator": "品川歴史館解説シートNo.30「品川の横穴墓」（2009年3月初版）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1947-kusei-news-hakko",
        "name": "広報紙「品川区政ニュース」が発刊される",
        "summary": "昭和22年10月、新しい品川区が広報紙「品川区政ニュース」を発刊した。",
        "description": "第1号はザラ紙にガリ版で刷った4ページで、1部2〜3円で売られた。品川区と荏原区が合併してできた区の最初期の取り組みのひとつである。",
        "year": 1947,
        "yearEnd": null,
        "yearText": "昭和22年（1947年）10月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1947-ward-founded"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-mishin-kashitsuke",
        "name": "区がミシン貸付事業を始める",
        "summary": "昭和25年、衣料の不足が続くなか、区がミシン貸付事業を始めた。",
        "description": "衣料品の統制は昭和22〜23年になくなったが、暮らしの立て直しは「食べる」「着る」「住む」を取り戻すことから始まった。ミシンの貸付はそのうち衣の面の施策にあたる。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1952-kucho-senninsei",
        "name": "区長が区議会による選任制になる",
        "summary": "昭和27年から、区議会が都知事の同意を得て区長を選ぶ「区長選任制」になった。",
        "description": "その後、昭和47年には23区で初めて、区民投票で区長候補を決める「区長準公選」が行われた。",
        "year": 1952,
        "yearEnd": null,
        "yearText": "昭和27年（1952年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1972-kucho-junkosen-jorei",
          "ev-1975-kucho-koosen-fukkatsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1959-sandai-shisetsu",
        "name": "福祉センター・体育館・品川文化会館が相次いで完成する",
        "summary": "昭和34年、福祉センター、体育館、品川文化会館が相次いで完成し、福祉・体育・文化の中心となる三大施設がそろった。",
        "description": "人口が昭和35年に40万人を超えるなか、区は施設の建設や基盤の整備、教育の向上に力を注いでいた時期である。",
        "year": 1959,
        "yearEnd": null,
        "yearText": "昭和34年（1959年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1965-gakudo-hoiku-club",
        "name": "小学3年生までを対象に学童保育クラブが発足する",
        "summary": "昭和40年、小学3年生までを対象として、学童保育クラブが発足した。",
        "description": "共働きの家庭が増え、保育や児童福祉への対応が求められるようになった時期にあたる。区は保育園の増設とあわせ、児童センターや学童保育クラブの整備を進めた。",
        "year": 1965,
        "yearEnd": null,
        "yearText": "昭和40年（1965年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1967-kotsu-anzen-ku-sengen",
        "name": "品川区が「交通安全区宣言」をする",
        "summary": "昭和42年、品川区が「交通安全区宣言」を行い、ガードレールや道路標識、反射ミラーの設置を進めた。",
        "description": "昭和40年代の品川区は、人口や工場数がピークに達し、交通安全と公害という都市問題を抱えていた。大井町駅前では交通安全パレードも行われた。",
        "year": 1967,
        "yearEnd": null,
        "yearText": "昭和42年（1967年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1968-kogai-gakari-secchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1969-koreisha-fukushi-jigyo",
        "name": "一人暮らしの高齢者宅を訪ねる高齢者福祉事業が始まる",
        "summary": "昭和44年、一人暮らしの高齢者宅を定期的に訪問する活動など、区の高齢者福祉事業が始まった。",
        "description": "写真はホームヘルパーの家庭訪問の様子である。のちに高齢者事業団、特別養護老人ホームの建設へと施策が広がっていく。",
        "year": 1969,
        "yearEnd": null,
        "yearText": "昭和44年（1969年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1977-koreisha-jigyodan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1977-koreisha-jigyodan",
        "name": "品川区高齢者事業団が設立される",
        "summary": "昭和52年、のちのシルバー人材センターの前身にあたる「品川区高齢者事業団」が設立された。",
        "description": "写真には、ふすま張りの作業の様子が載っている。",
        "year": 1977,
        "yearEnd": null,
        "yearText": "昭和52年（1977年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1969-koreisha-fukushi-jigyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1983-yashio-parktown-nyukyo",
        "name": "八潮パークタウンの入居が始まる",
        "summary": "昭和58年、建設中だった八潮パークタウンで入居が始まった。",
        "description": "広報は、昭和57年に建設中の八潮パークタウンの写真を載せ、入居は翌年からと添えている。",
        "year": 1983,
        "yearEnd": null,
        "yearText": "昭和58年（1983年）",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1983-yashio-chiiki-netsu",
          "ev-1984-yashio-koen",
          "ev-1983-omori-yashio-bus"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1986-nishioi-saikaihatsu",
        "name": "西大井一丁目地区の再開発事業が完了する",
        "summary": "昭和61年、西大井一丁目地区の再開発事業が完了した。",
        "description": "翌昭和62年には大崎駅東口第一地区（大崎ニューシティ）の事業が完了し、平成元年には大井町駅東口第一地区の完了で総合区民会館「きゅりあん」が誕生した。昭和50年代から区内で進んでいた再開発が、形になって現れた時期である。",
        "year": 1986,
        "yearEnd": null,
        "yearText": "昭和61年（1986年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "building",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1987-osaki-new-city"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1986-heiwa-no-chikai-zo",
        "name": "大井町駅前に「平和の誓い」像が置かれる",
        "summary": "昭和61年、大井町駅前に「平和の誓い」像が設置された。",
        "description": "前年の昭和60年に品川区は、核兵器の廃絶と恒久平和を願う「非核平和都市品川宣言」を表明している。",
        "year": 1986,
        "yearEnd": null,
        "yearText": "昭和61年（1986年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1985-hikaku-heiwa-sengen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1988-dento-kogei-hozonkai",
        "name": "品川区伝統工芸保存会が結成される",
        "summary": "昭和63年、「品川区伝統工芸保存会」が結成された。",
        "description": "バブル景気のもとで地価が高騰し、工場の移転や転廃業が相次ぐなか、古い街並みや伝統工芸、商店街など地域の良さを見直す活動が始まった。保存会の結成はその動きのひとつである。",
        "year": 1988,
        "yearEnd": null,
        "yearText": "昭和63年（1988年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "culture",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1993-ikiiki-keikaku21",
        "name": "「品川区高齢社会保健福祉総合計画（いきいき計画21）」が策定される",
        "summary": "平成5年、品川区が高齢社会に備えて「品川区高齢社会保健福祉総合計画（いきいき計画21）」を策定した。",
        "description": "この計画に基づき、高齢者住宅や特別養護老人ホームの建設、24時間ホームヘルプサービスなどが始まった。同じ年に区は、都内で初めて「人権尊重都市品川宣言」も制定している。",
        "year": 1993,
        "yearEnd": null,
        "yearText": "平成5年（1993年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1993-jinken-sonchou-toshi-sengen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1994-english-koho",
        "name": "英字の広報紙が発刊される",
        "summary": "平成6年、外国籍の人も暮らしやすいまちをめざして、区が英字の広報紙を発刊した。",
        "description": "広報は、この取り組みを外国籍の住民に向けたまちづくりのひとつとして挙げている。",
        "year": 1994,
        "yearEnd": null,
        "yearText": "平成6年（1994年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1996-cable-tv-shinagawa",
        "name": "「ケーブルテレビ品川」が開局し、「品川区民チャンネル」が始まる",
        "summary": "平成8年、「ケーブルテレビ品川」が開局し、地元密着の情報を伝える「品川区民チャンネル」の放送が始まった。",
        "description": "区内の情報を映像で届ける手段が加わった。",
        "year": 1996,
        "yearEnd": null,
        "yearText": "平成8年（1996年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1996-chiiki-bosai-keikaku-minaoshi",
        "name": "地域防災計画が見直され、小・中学校などが避難所に位置づけられる",
        "summary": "平成8年、阪神・淡路大震災を受けて品川区が「地域防災計画」を見直し、小・中学校などを避難所に位置づけた。",
        "description": "見直しとあわせて、仮設トイレや備蓄倉庫の設置、プールのろ過器の配備などが始まった。区は震災の前年の平成6年に、地震を体感できる3Dシアターなどを備えた防災センターを開設していた。",
        "year": 1996,
        "yearEnd": null,
        "yearText": "平成8年（1996年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1994-bosai-center"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）4頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1999-kyoiku-plan21",
        "name": "品川の教育改革「プラン21」が策定される",
        "summary": "平成11年、教師の意識改革と学校教育の質の向上をめざして、品川の教育改革「プラン21」が策定された。",
        "description": "プランは、各学校が児童・生徒や地域の特性を生かした特色ある学校づくりを行い、学校を活性化することをねらいとした。これに基づいて、学校選択制、外部評価制度、小中一貫教育などが進められた。",
        "year": 1999,
        "yearEnd": null,
        "yearText": "平成11年（1999年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2006-hino-gakuen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2001-smile-school",
        "name": "「すまいるスクール」が第二延山小学校に開設される",
        "summary": "平成13年、放課後や土曜日に学校で学習・スポーツ・遊びができる「すまいるスクール」が、第二延山小学校に開設された。",
        "description": "子どもたちの放課後の居場所を学校の中につくる取り組みである。",
        "year": 2001,
        "yearEnd": null,
        "yearText": "平成13年（2001年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2002-futaba-sukoyaka-en",
        "name": "区独自の幼保一体施設「二葉すこやか園」が開園する",
        "summary": "平成14年、保育園と幼稚園の機能を併せ持つ区独自の幼保一体施設「二葉すこやか園」が開園した。",
        "description": "広報は、20世紀から21世紀への変わり目の区の取り組みのひとつとして、この施設を紹介している。",
        "year": 2002,
        "yearEnd": null,
        "yearText": "平成14年（2002年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2003-student-city",
        "name": "経済学習の体験施設「スチューデント・シティ」が八潮南小学校に開設される",
        "summary": "平成15年、子どもたちが社会性を身につけるための経済学習体験施設「スチューデント・シティ」が八潮南小学校に開設された。",
        "description": "子どもが仕事や買い物を体験しながら経済のしくみを学ぶ施設である。",
        "year": 2003,
        "yearEnd": null,
        "yearText": "平成15年（2003年）",
        "era": "heisei-reiwa",
        "areas": ["yashio"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2004-nemunoki-niwa",
        "name": "正田邸の跡地が区立公園「ねむの木の庭」として開園する",
        "summary": "平成16年、皇后陛下のご実家である正田邸の跡地が区立公園「ねむの木の庭」として整備され、開園した。",
        "description": "翌平成17年には、天皇・皇后両陛下がこの公園を訪れている。公園の名は、上皇后さまが高校生のころに作った詩「ねむの木の子守歌」にちなむ。",
        "year": 2004,
        "yearEnd": null,
        "yearText": "平成16年（2004年）8月26日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1959-shoda-michiko-kekkon"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "22頁 135番「ねむの木の庭」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2004-chuo-koen-zenmen-kaien",
        "name": "しながわ中央公園が全面開園する",
        "summary": "平成16年、しながわ中央公園が全面開園した。",
        "description": "公園には噴水、芝生、英国風のロックガーデンのある広場、スポーツ広場や健康遊具を備えたトリム広場がある。区の公園の台帳によると、公園は平成15年（2003年）4月1日に開設され、平成16年3月30日に約8,300平方メートルが加わった。平成29年（2017年）1月には、災害のときにヘリコプターが離着陸できる広場が西側に加わった。",
        "year": 2004,
        "yearEnd": null,
        "yearText": "平成16年（2004年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "22頁 131番「しながわ中央公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2005-kinrin-security",
        "name": "全国初の「近隣セキュリティシステム」が導入される",
        "summary": "平成17年、緊急時に児童が専用子機「まもるっち」のスイッチを引くと保護者や学校、付近の協力者に緊急通報が送られる「近隣セキュリティシステム」が、全国で初めて導入された。",
        "description": "広報は、この仕組みを全国初のものとして紹介している。",
        "year": 2005,
        "yearEnd": null,
        "yearText": "平成17年（2005年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2006-hamano-kucho-shunin",
        "name": "髙橋久二区長が急逝し、濱野健が区長に就任する",
        "summary": "平成18年、5期19年にわたって区長を務めた髙橋久二が急逝し、濱野健が新区長に就任した。",
        "description": "濱野区長の初登庁は平成18年である。広報は、髙橋区長を卓越した行政手腕を発揮した人として紹介している。",
        "year": 2006,
        "yearEnd": null,
        "yearText": "平成18年（2006年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）5頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1990-shukuba-matsuri",
        "name": "しながわ宿場まつりが始まる",
        "summary": "平成2年から、北品川から南品川にかけて「しながわ宿場まつり」が行われている。",
        "description": "東海道第一の宿場として栄えた品川宿の周辺で開かれ、「おいらん道中」や「江戸風俗行列」のパレードが江戸の情緒を伝える。",
        "year": 1990,
        "yearEnd": null,
        "yearText": "平成2年（1990年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）6頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1885-shinagawa-akabane-meguro-eki",
        "name": "品川・赤羽間の鉄道が通じ、目黒駅が開業する",
        "summary": "明治18年、品川〜赤羽間が開通し、区内では目黒駅が開業した。",
        "description": "資料は、明治5年の新橋〜横浜に続く鉄道の広がりとして、明治18年の品川〜赤羽間の開通と目黒駅の開業を挙げる。同じ年に東海道が国道に認定された。",
        "year": 1885,
        "yearEnd": null,
        "yearText": "明治18年（1885年）",
        "era": "meiji",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1884-shinagawa-sen",
          "ev-meiji-kume-meguro-sanso",
          "ev-2017-meguro-ekimae-saikaihatsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ5頁、8頁（図2-2）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1901-osaki-eki-kaigyo",
        "name": "大崎駅が開業する",
        "summary": "明治34年、大崎駅が開業した。",
        "description": "資料は、大崎駅（明治34年）、五反田駅（明治44年）、大井町駅（大正3年）が順に開業したことを、区の工業が目黒川沿いに集まる背景として挙げる。工場の進出は、駅の開業が目黒川の水資源や運輸の便と重なった結果だと資料は述べる。",
        "year": 1901,
        "yearEnd": null,
        "yearText": "明治34年（1901年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1894-shinagawa-seinan-sen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ5頁、9頁（図2-3）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1911-gotanda-eki-kaigyo",
        "name": "五反田駅が開業する",
        "summary": "明治44年、五反田駅が開業した。",
        "description": "資料は、大崎駅に続く駅として五反田駅の開業を挙げ、大井町駅の開業と合わせて、明電舎・日本精工・荏原製作所など機械・金属・化学の工場が進出したと述べる。",
        "year": 1911,
        "yearEnd": null,
        "yearText": "明治44年（1911年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1901-osaki-eki-kaigyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ5頁、9頁（図2-3）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1914-oimachi-eki-kaigyo",
        "name": "大井町駅が開業する",
        "summary": "大正3年、大井町駅が開業した。",
        "description": "資料は、大崎駅・五反田駅・大井町駅の開業を、目黒川の水資源や運輸の便と並ぶ工場進出の条件として挙げる。同じ時期に、目黒川の上流から大崎にかけて、工場の下請けにあたる町工場も立地していった。",
        "year": 1914,
        "yearEnd": null,
        "yearText": "大正3年（1914年）",
        "era": "taisho",
        "areas": ["oi"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1911-gotanda-eki-kaigyo",
          "ev-1914-oimachi-hendensho",
          "ev-1927-yamate-kyuko"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ5頁、9頁（図2-3）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1929-hinkaku-sen-kaigyo",
        "name": "品鶴線が開業する",
        "summary": "昭和4年、品鶴線が開業した。",
        "description": "資料の図は、昭和初期に開通した鉄道として、品鶴線（昭和4年）、大井町線・池上線（昭和2年）、京浜急行線の品川駅乗り入れ（昭和8年）を示す。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1969-shinkakusen-mondai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ10頁（図2-4）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1933-keikyu-shinagawa-noriire",
        "name": "京浜急行線が品川駅に乗り入れる",
        "summary": "昭和8年、京浜急行線が品川駅に乗り入れた。",
        "description": "資料は、昭和初期の私鉄網の整備が都市化を急がせた例として、目蒲線（大正12年）、大井町線・池上線（昭和2年）とともに、この乗り入れを挙げる。",
        "year": 1933,
        "yearEnd": null,
        "yearText": "昭和8年（1933年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1925-keihin-takanawa"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ6頁、10頁（図2-4）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1947-sensai-fukko-kukaku-gotanda",
        "name": "戦災復興の土地区画整理が五反田駅周辺で始まる",
        "summary": "戦災復興の土地区画整理（第5地区・五反田駅）が、昭和22〜41年度に33.68haで行われた。",
        "description": "整備の中身は、放射1号線と環状6号線（ともに幅員40m）、公園4か所（計1,639平方メートル）、駅前広場（6,837平方メートル）である。資料は、区内では五反田駅、大井町駅、現・二葉二丁目、大森駅周辺の4か所で戦災復興の区画整理が行われ、いまのまちの基盤になっていると述べる。",
        "year": 1947,
        "yearEnd": 1966,
        "yearText": "昭和22年度〜昭和41年度（1947〜1966年度）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "building",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1961-gotanda-toshikaizo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ22頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-sensai-fukko-kukaku-oimachi",
        "name": "戦災復興の土地区画整理が大井町駅周辺で始まる",
        "summary": "戦災復興の土地区画整理（第26-1地区・大井町駅）が、昭和25〜43年度に11.85haで行われた。",
        "description": "目的は、街の骨格づくり、宅地の規模の適正化、未利用地の宅地化、過密住宅地の解消である。補助26号線（幅員15m）と補助28号線（幅員33m）、公園1か所（2,044平方メートル）、駅前広場（7,738平方メートル）が整えられた。",
        "year": 1950,
        "yearEnd": 1968,
        "yearText": "昭和25年度〜昭和43年度（1950〜1968年度）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "building",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ22頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-sensai-fukko-kukaku-futaba",
        "name": "戦災復興の土地区画整理が現・二葉二丁目で行われる",
        "summary": "戦災復興の土地区画整理（第26-2地区・現在の二葉二丁目内）が、昭和25〜31年度に3.36haで行われた。",
        "description": "整えられた公共施設は、幅員12mと7mの区画街路である。",
        "year": 1950,
        "yearEnd": 1956,
        "yearText": "昭和25年度〜昭和31年度（1950〜1956年度）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["building"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ22頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1958-toshi-kaizo-nishiosaki",
        "name": "都市改造の土地区画整理が西大崎一丁目付近で行われる",
        "summary": "西大崎一丁目付近（いまの西五反田七丁目付近）の28.6haで、都市改造の土地区画整理が、昭和33年の事業告示から昭和43年の換地処分まで行われた。",
        "description": "事業告示は昭和33年3月31日、換地処分は昭和43年9月28日である。戦災復興の区画整理とは別の、都市改造の事業にあたる。",
        "year": 1958,
        "yearEnd": 1968,
        "yearText": "昭和33年（1958年）3月31日〜昭和43年（1968年）9月28日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["building"],
        "certainty": "fact",
        "relatedEvents": ["ev-1961-gotanda-toshikaizo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ23頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1963-toshi-kaizo-oikurata",
        "name": "都市改造の土地区画整理が大井倉田町付近で行われる",
        "summary": "大井倉田町付近（いまの大井一〜四丁目付近）の4.7haで、都市改造の土地区画整理が、昭和38年の事業告示から昭和44年の換地処分まで行われた。",
        "description": "事業告示は昭和38年4月13日、換地処分は昭和44年1月16日である。",
        "year": 1963,
        "yearEnd": 1969,
        "yearText": "昭和38年（1963年）4月13日〜昭和44年（1969年）1月16日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["building"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ23頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1982-osaki-fukutoshin",
        "name": "大崎駅周辺が東京の副都心のひとつに位置づけられる",
        "summary": "昭和57年、大崎駅周辺が東京の副都心のひとつに位置づけられた。",
        "description": "資料は、この位置づけののち、平成14年に大崎駅周辺が都市再生緊急整備地域に指定され、ものづくり産業をリードする拠点として発展し続けていると述べる。",
        "year": 1982,
        "yearEnd": null,
        "yearText": "昭和57年（1982年）",
        "era": "showa-post",
        "areas": [
          "osaki"
        ],
        "categories": [
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2002-osaki-toshi-saisei",
          "ev-1987-osaki-new-city",
          "ev-1999-gate-city-osaki",
          "ev-1994-sumitomo-jukikai-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ7頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1995-shinagawa-higashiguchi-kukaku",
        "name": "品川駅東口地区の土地区画整理事業が行われる",
        "summary": "品川駅東口地区土地区画整理事業が、平成7〜19年度に行われた。",
        "description": "資料は、近年の区内の土地区画整理としてこの事業だけを挙げ、ほかに区内での事例はないと述べる。",
        "year": 1995,
        "yearEnd": 2007,
        "yearText": "平成7年度〜平成19年度（1995〜2007年度）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ21頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2002-rinkai-zensen-kaitsu",
        "name": "りんかい線が全線開通し、区内の臨海部と副都心がつながる",
        "summary": "平成14年、りんかい線が全線開通した。",
        "description": "資料は、埼玉方面から新宿・渋谷などの副都心を経て、区内の大崎・大井町・品川シーサイド・天王洲の各地区を通り、臨海部へつながる鉄道アクセスが整ったと述べる。",
        "year": 2002,
        "yearEnd": null,
        "yearText": "平成14年（2002年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2001-rinkai-tennozu-isle",
          "ev-1937-senbai-shinagawa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ7頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2002-osaki-toshi-saisei",
        "name": "大崎駅周辺が都市再生緊急整備地域に指定される",
        "summary": "平成14年、都市再生特別措置法の制定とともに、大崎駅周辺が都市再生緊急整備地域に指定された。",
        "description": "資料は、これ以降の大崎駅周辺を、東京のものづくり産業をリードする拠点として位置づける。",
        "year": 2002,
        "yearEnd": null,
        "yearText": "平成14年（2002年）",
        "era": "heisei-reiwa",
        "areas": [
          "osaki"
        ],
        "categories": [
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1982-osaki-fukutoshin",
          "ev-2007-art-village-osaki",
          "ev-2009-osaki-west-city-towers",
          "ev-2015-park-city-osaki",
          "ev-2018-nishishinagawa-saikaihatsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ7頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2009-yashio-chiku-keikaku",
        "name": "八潮団地で地区計画が策定される",
        "summary": "平成21年、昭和58年に造成された八潮団地で、地区計画が策定された。",
        "description": "資料は、策定後は地区のニーズに沿ったまちづくりを進めてきたと述べる。",
        "year": 2009,
        "yearEnd": null,
        "yearText": "平成21年（2009年）",
        "era": "heisei-reiwa",
        "areas": ["yashio"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ7頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2010-keikan-keikaku",
        "name": "品川区が景観計画を策定する",
        "summary": "平成22年度、品川区が景観計画を策定した。",
        "description": "計画は、歴史・文化、自然、生活、新たなまちづくりの4つの視点から区の景観を整えるものと、資料は述べる。",
        "year": 2010,
        "yearEnd": null,
        "yearText": "平成22年度（2010年度）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ7頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1961-seisen-joshi-daigaku-shoyu",
        "name": "旧島津邸が清泉女子大学の所有となる",
        "summary": "昭和36年から、東五反田三丁目の旧島津邸が清泉女子大学の所有になった。",
        "description": "資料は、陸奥仙台藩の下屋敷跡にあたる東五反田三丁目周辺の邸宅について、明治初年に島津家の所有となり、大正時代に島津邸が建てられ、戦災を免れて占領期にGHQが使い、昭和36年から清泉女子大学の所有になったと述べる。清泉女子大学の年表によれば、昭和36年に日本銀行との売買契約がまとまり、大学は翌昭和37年に横須賀から移ってきた。",
        "year": 1961,
        "yearEnd": null,
        "yearText": "昭和36年（1961年）",
        "era": "showa-post",
        "areas": [
          "osaki"
        ],
        "categories": [
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "同じ資料は、GHQの使用期間の終わりを「昭和29年（1949年）まで」と書く。昭和29年は1954年、1949年は昭和24年にあたり、年が食い違う。建物を所有する清泉女子大学の年表は、接収の解除を昭和29年（1954年）とする。",
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ4頁"
          }
        ],
        "relatedEvents": [
          "ev-1917-shimazu-tei",
          "ev-1946-shimazu-sesshu",
          "ev-1962-seisen-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ4頁"
          },
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1662-togoshi-shimoyashiki-hairyo",
        "name": "熊本藩の分家・細川利重が戸越に屋敷を拝領する",
        "summary": "寛文2年、肥後国熊本藩の分家の細川利重が戸越の地に屋敷を拝領し、のちに本家の熊本藩の下屋敷になった。",
        "description": "のちに西側の土地を戸越村・中延村・下蛇窪村の3か村から抱え上げ、10万坪（約33万平方メートル）近い大きな屋敷になったが、完成から約11年でその部分は村々に返され、3万3309坪（約10万9920平方メートル）とほぼ当初の大きさになった。このうち幕府からの拝領地は7200坪（約2万3760平方メートル）で、残る2万6109坪（約8万6160平方メートル）は戸越村・下蛇窪村の土地を借りたものだった。屋敷の模型は品川歴史館に展示されている。",
        "year": 1662,
        "yearEnd": null,
        "yearText": "寛文2年（1662年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1758-togoshi-shimoyashiki-henjo",
          "ev-1671-togoshi-ezu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1758-togoshi-shimoyashiki-henjo",
        "name": "戸越下屋敷の南側3729.5坪が幕府に返上される",
        "summary": "宝暦8年、戸越下屋敷は南側の3729.5坪（約1万2307平方メートル）を幕府に返上した。",
        "description": "それでも残った2万9579.5坪（約9万7613平方メートル）の屋敷は、北は現在の「文庫の森」から南は旧荏原第四中学校までが入る広さがあった。　品川歴史館の解説シートは、このとき預り地が返されたのに伴い、屋敷の西南の一部が、奥高家の畠山国祐の下屋敷と預り地になったとする。のちにその土地は、姫路藩主の酒井忠以、大番頭の岡部長貴の手に渡った。",
        "year": 1758,
        "yearEnd": null,
        "yearText": "宝暦8年（1758年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1662-togoshi-shimoyashiki-hairyo",
          "ev-1806-togoshi-kumamoto-han-tebanasu",
          "ev-1700-togoshi-aitaigae"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "2頁「熊本藩戸越屋敷図」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1806-togoshi-kumamoto-han-tebanasu",
        "name": "熊本藩が戸越の下屋敷を手放す",
        "summary": "文化3年、熊本藩が戸越の下屋敷を手放した。",
        "description": "広報が載せる『品川区史 2014』の一節によれば、この屋敷は幕末には伊予国松山藩の下屋敷になっていた。　品川歴史館の解説シートは、同じ年に、残る下屋敷が相対替で石見国浜田藩主の松平康定のものになり、細川家の手を離れたとし、西南の一部は旗本の西郷斎宮の屋敷になったとする。",
        "year": 1806,
        "yearEnd": null,
        "yearText": "文化3年（1806年）",
        "era": "kinsei",
        "areas": ["ebara"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": ["ev-1758-togoshi-shimoyashiki-henjo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "2頁「熊本藩戸越屋敷図」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1893-mitsui-togoshi-noen",
        "name": "戸越下屋敷の跡地の大部分が三井財閥の所有となり、農園が設けられる",
        "summary": "明治26年ごろ、かつての戸越下屋敷の土地の大部分が三井財閥の所有になり、三井は農園を設けた。",
        "description": "三井はそこで、さまざまな花卉・果実の栽培や品種改良を行った。敷地内には外国からの客をもてなすための別邸も建てられた。正門は現在の「文庫の森」の北東にあり、池に面して和風の木造平屋建ての別邸と能楽堂があった。",
        "year": 1893,
        "yearEnd": null,
        "yearText": "明治26年（1893年）ごろ",
        "era": "meiji",
        "areas": ["ebara"],
        "categories": [
          "site",
          "industry"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "品川歴史館の解説シートは、戸越屋敷の跡が、明治23年（1890）に三井家の所有になったとする。この項目は、農園が設けられた明治26年ごろとしている。",
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "2頁「熊本藩戸越屋敷図」"
          }
        ],
        "relatedEvents": [
          "ev-1918-mitsui-bunko-kaisetsu",
          "ev-1914-mitsui-engei-shikenjo",
          "ev-1806-togoshi-kumamoto-han-tebanasu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "2頁「熊本藩戸越屋敷図」（明治23年に三井家の所有）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1918-mitsui-bunko-kaisetsu",
        "name": "三井家の史料を集めた三井文庫が戸越の敷地内に開設される",
        "summary": "大正7年、三井家の史料を収集した三井文庫が、戸越の三井別邸の敷地内に開設された。",
        "description": "広報は、別邸・農園・三井文庫を持つこの地が、三井家・三井財閥にとって、かつての大名下屋敷と同じような機能を持っていたと紹介する。",
        "year": 1918,
        "yearEnd": null,
        "yearText": "大正7年（1918年）",
        "era": "taisho",
        "areas": [
          "ebara"
        ],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1893-mitsui-togoshi-noen",
          "ev-1922-mitsui-bunko",
          "ev-1949-shiryokan",
          "ev-1914-mitsui-engei-shikenjo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1934-mitsui-noen-yoga-iten",
        "name": "三井財閥が戸越農園を玉川用賀町に移す",
        "summary": "昭和9年、三井財閥が戸越農園を玉川用賀町（現在の世田谷区用賀）に移した。",
        "description": "昭和初年に、都市計画道路が敷地内を2本通る計画が明らかになった。1本は敷地の南西を通る補助26号線、もう1本は敷地の西端を通る予定の補助29号線の原形にあたる道路だった。これを機に三井財閥は利用方法を見直し、農園を移転することにした。同時に別邸の一部を宅地として分譲し、のちにゆたか図書館・ゆたか保育園・ゆたか児童センターなどが建つ街区ができた。移った先の広さは約6,000坪だった。昭和10年6月には、三井合名が戸越町の土地約2万2,000坪を三井信託に任せ、宅地としての分譲を始めた。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "site",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-togoshi-koen-kifu",
          "ev-1914-mitsui-engei-shikenjo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『三井不動産四十年史』の年表 昭和9年・昭和10年6月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1935-togoshi-koen-shiritsu",
        "name": "戸越公園が東京市立公園となる",
        "summary": "昭和10年3月24日、三井家から寄付された公園用地が東京市立の戸越公園となった。",
        "description": "昭和7年9月に三井財閥が別邸の南側を小学校用地・公園用地として荏原町に寄付し、同年10月の東京市域拡張で荏原町は荏原区になった。小学校用地には昭和9年に戸越尋常小学校が開校した。公園の中心にある池は、公園と三井別邸の間に道が通されたことや戸越尋常小学校の建設で形が多少変わったが、細川家が下屋敷を構えて以来のものだと広報は述べる。",
        "year": 1935,
        "yearEnd": null,
        "yearText": "昭和10年（1935年）3月24日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "site",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-togoshi-koen-kifu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-togoshi-koen-senka-manugareru",
        "name": "空襲で荏原区に大きな被害が出るなか、戸越公園一帯の一角が戦火を免れる",
        "summary": "昭和20年5月24・25日の空襲で、戸越公園・戸越国民学校・三井別邸（三井文庫）の一角は戦火を免れた。",
        "description": "戦中の戸越公園には忠魂碑や大砲の弾丸が置かれ、食糧事情が厳しくなると広場は野菜畑になった。地域の人たちは公園を「ヤマ」と呼んでいたと伝えられ、公園一帯だけ樹木が茂っていたためだろうと広報は述べる。空襲の際には、公園付近の人が「ヤマに逃げて助かった」と、その体験を語り継いでいる。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）5月24・25日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-0524-kushu",
          "ev-1945-0525-kushu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1275-rokujo-hachimangu-zoei",
        "name": "六条八幡宮の造営に、「大井人々」「品河人々」が造営料を負担する",
        "summary": "建治元年、京都の六条八幡宮の造営に、「大井人々」「品河人々」が造営料を負担した。",
        "description": "『六条八幡宮造営用途注文』によれば、この年、大井氏・品河氏は京都六条八幡宮（若宮八幡宮）の造営料を負担するまでに、その地位を確立していた。広報が載せる『品川区史 2014』の一節は、大井氏と品河氏が鎌倉幕府の御家人として活躍した武士で、頼朝の家来として源氏と平氏を中心に戦われた治承・寿永の内乱で、大井実春を中心に活躍したと述べる。",
        "year": 1275,
        "yearEnd": null,
        "yearText": "建治元年（1275年）",
        "era": "chusei",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "admin",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-chusei-oishi-shutsuji",
          "ev-1184-shinagawa-go"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』322〜323頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1275-chiba-myoken-engi-shinagawajuku",
        "name": "『千葉妙見大縁起絵巻』の建治元年の条に品川宿の名があらわれる",
        "summary": "後代の作である『千葉妙見大縁起絵巻』（千葉市・栄福寺蔵）の建治元年の条に、品川宿の名があらわれる。",
        "description": "広報が載せる『品川区史 2014』の一節は、鎌倉時代の品川宿が、宿泊施設を中心とした近世の品川宿とは異なり、在地領主の支配下でその居館の周辺に形成された町場だったと考えられるとする。同じ節は、『曽我物語』（妙本寺本）に建久4年（1193年）に源頼朝が富士の裾野の巻狩へ向かう道すがら品川宿を訪れたと記されていることにも触れている。",
        "year": 1275,
        "yearEnd": null,
        "yearText": "建治元年（1275年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "placename",
          "road"
        ],
        "certainty": "tradition",
        "relatedEvents": ["ev-1184-shinagawa-go"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』322〜323頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1926-megurogawa-kaishu",
        "name": "目黒川の河口から大橋までの改修工事が始まる",
        "summary": "大正15年、目黒川の河口から大橋（目黒区）までの7,036メートルで、護岸の改修と河床の掘削が始まり、昭和14年まで続いた。",
        "description": "改修は大正11年12月に内閣の認可を受け、都市計画事業に組み入れられていた。沿岸に工場が進出し、水害のたびに操業が止まるようになって、治水の必要が高まったことが背景にある。改修によって目黒川は運河としても使われるようになり、品川駅からの物流の経路が開かれた。",
        "year": 1926,
        "yearEnd": 1939,
        "yearText": "大正15年（1926年）〜昭和14年（1939年）",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "water",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1917-tateishi-tomomitsu-osakicho",
          "ev-1929-sewage-flood",
          "ev-1925-shinagawa-umetatechi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節 表2-2「目黒川の改修工事の経緯」13頁"
          },
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第1章「歴史・文化」9頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1930-tachiaigawa-kaishu",
        "name": "立会川のほぼ全川で河川改修が行われる",
        "summary": "昭和5年から昭和14年にかけて、立会川のほぼ全川で河川改修が行われた。",
        "description": "立会川は目黒区碑文谷を源に、品川区の小山・中延・大井を経て海に注ぐ。改修が終わってから30年後の昭和44年に、月見橋より上流を暗渠にする工事が始まる。",
        "year": 1930,
        "yearEnd": 1939,
        "yearText": "昭和5年（1930年）〜昭和14年（1939年）",
        "era": "showa-pre",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": ["water"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1931-tachiai-flood",
          "ev-1969-tachiaigawa-ankyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節「洪水対策」11頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第1章「歴史と変遷」8頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1963-kasen-takashio-taisaku",
        "name": "目黒川と立会川の下流が、伊勢湾台風級の高潮に備える事業の対象になる",
        "summary": "昭和38年、東京都は伊勢湾台風と同じ規模の台風による高潮に備える事業を始めた。区内では目黒川と立会川の下流が対象になった。",
        "description": "目黒川では、河口からすずかけ歩道橋までの2.03キロメートルが事業の区間とされた。立会川では、河口の約50メートルの区間に昭和55年・56年に防潮堤が整備された。どちらの川の下流も地盤が低く軟弱で、高潮・洪水・地震に弱い地域とされている。",
        "year": 1963,
        "yearEnd": null,
        "yearText": "昭和38年（1963年）",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": [
          "water",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節「高潮対策」11頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節「高潮対策」10頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1966-megurogawa-kitagawa-umetate",
        "name": "目黒川の河口部で、北側の流路の埋め立てが始まる",
        "summary": "2つの流れに分かれて東京湾に注いでいた目黒川の河口部で、昭和41年から北側の流路の埋め立てが行われた。",
        "description": "北側の流路は、江戸時代に目黒川が流れていた道筋にあたる。新品川橋の付近から北へ向かい、旧東海道の海側を街道と並んで流れて東京湾に注いでいた。埋め立てられた跡は八ツ山通になっている。当時の目黒川は工場や家庭の排水が流れ込み、都内の主な21河川のうち2番目に汚れていた。",
        "year": 1966,
        "yearEnd": null,
        "yearText": "昭和41年（1966年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "water",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第1章「歴史・文化」9頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1969-tachiaigawa-ankyo",
        "name": "立会川の月見橋より上流が暗渠になる",
        "summary": "昭和44年から昭和47年にかけて、立会川は月見橋より上流が暗渠になり、下水道の幹線（立会川幹線）として整備された。",
        "description": "暗渠になったのは6.66キロメートルで、川のまま残ったのは月見橋から河口までの0.75キロメートルである。豪雨のときは、立会川幹線から月見橋より下流へ水が放流される。",
        "year": 1969,
        "yearEnd": 1972,
        "yearText": "昭和44年（1969年）〜昭和47年（1972年）",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "water",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1930-tachiaigawa-kaishu",
          "ev-1970-thunderstorm-tachiai",
          "ev-1973-tachiaigawa-jido-yuen",
          "ev-1972-hamakawa-pump"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節「洪水対策」11頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第1章「流域及び河川の概要」1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1974-typhoon8-tachiai",
        "name": "台風8号で立会川があふれ、流域の214棟が浸水する",
        "summary": "昭和49年7月7日、台風8号の雨で立会川があふれ、流域で床上28棟・床下186棟が浸水した。",
        "description": "品川の観測所では総雨量98ミリ、1時間に42ミリの雨を記録した。棟数は立会川の流域全体の数で、品川区のほか目黒区・大田区・世田谷区の一部を含む。",
        "year": 1974,
        "yearEnd": null,
        "yearText": "昭和49年（1974年）7月7日",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1969-tachiaigawa-ankyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節 表2-1「主要な浸水実績」9頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第1章 表1-1「立会川流域の諸元」1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1978-megurogawa-50mm-kaishu",
        "name": "目黒川で、1時間50ミリの雨に備える改修が始まる",
        "summary": "昭和53年度から、目黒川の河口から大橋（目黒区）までの7,410メートルで、1時間に50ミリ程度の雨に対応する改修事業が始まった。",
        "description": "下流は高潮対策事業、中流と上流は中小河川改修事業として工事が行われた。当初は河口から五反田の山手線までの2,500メートルが高潮対策の区間とされ、昭和58年からの計画の変更で、河口からすずかけ歩道橋までの2,030メートルに改められた。",
        "year": 1978,
        "yearEnd": null,
        "yearText": "昭和53年度（1978年度）",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": ["water"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1926-megurogawa-kaishu",
          "ev-1963-kasen-takashio-taisaku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節 表2-2「目黒川の改修工事の経緯」13頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1981-gou-tachiai",
        "name": "1時間80ミリの豪雨で、立会川の流域の164棟が浸水する",
        "summary": "昭和56年7月22日の集中豪雨で、立会川の流域では床上57棟・床下107棟が浸水した。品川の観測所では1時間に80ミリの雨を記録した。",
        "description": "下水などから水があふれる内水氾濫による被害だった。棟数は立会川の流域全体の数で、品川区のほか目黒区・大田区・世田谷区の一部を含む。同じ日の豪雨は目黒川の上流でも大きな浸水被害を出し、中目黒から大橋までの区間で緊急の改修が行われるきっかけになった。",
        "year": 1981,
        "yearEnd": null,
        "yearText": "昭和56年（1981年）7月22日",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節 表2-1「主要な浸水実績」9頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第1章 表1-1「立会川流域の諸元」1頁"
          },
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第1章「歴史・文化」9頁"
          },
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節 表2-2「目黒川の改修工事の経緯」13頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1987-bosuiban-josei",
        "name": "区が、建物に防水板を付ける工事への助成を始める",
        "summary": "昭和62年6月、区は「品川区防水板設置等工事助成要綱」を定め、大雨のときに建物への浸水を防ぐ防水板の工事費の一部を助成する制度を設けた。",
        "description": "昭和62年度から平成16年度までの助成は107件だった。平成20年度までの設置場所は、五反田駅の周辺、戸越銀座から三ツ木通りにかけて、立会道路沿いに集中している。",
        "year": 1987,
        "yearEnd": null,
        "yearText": "昭和62年（1987年）6月",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1987-gou-tachiai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第5章「防水板設置の促進」25頁"
          },
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第1章1-2 防水板設置工事助成の実績 3頁"
          },
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第3章3-5「防水板の設置状況」14頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1987-gou-tachiai",
        "name": "集中豪雨で、立会川の流域の412棟が浸水する",
        "summary": "昭和62年7月25日の集中豪雨で、立会川の流域では床上124棟・床下288棟が浸水した。",
        "description": "下水などから水があふれる内水氾濫による被害だった。棟数は立会川の流域全体の数で、品川区のほか目黒区・大田区・世田谷区の一部を含む。",
        "year": 1987,
        "yearEnd": null,
        "yearText": "昭和62年（1987年）7月25日",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1987-bosuiban-josei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節 表2-1「主要な浸水実績」9頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第1章 表1-1「立会川流域の諸元」1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1989-oame-shinsui",
        "name": "大雨で、区内の823棟が浸水する",
        "summary": "平成元年8月1日の大雨で、区内では床上590棟・床下233棟が浸水した。",
        "description": "品川の観測所では総雨量143ミリ、1時間に46ミリの雨を記録した。区の計画によれば、平成10年までの区内の浸水被害は、五反田駅の周辺を中心とした目黒川沿いに集中していた。",
        "year": 1989,
        "yearEnd": null,
        "yearText": "平成元年（1989年）8月1日",
        "era": "heisei-reiwa",
        "areas": [
          "ward",
          "osaki"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1999-gou-shinsui",
          "ev-2002-ebara-chosetsuchi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第2章 表2-1「品川区における過去の降雨と水害の状況」7頁"
          },
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第2章2-2「近年の浸水被害状況」8頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1991-sogo-chisui-keikaku",
        "name": "区が「品川区総合治水対策推進計画」をつくる",
        "summary": "平成3年3月、区は「品川区総合治水対策推進計画」をつくり、雨水をためたり地中にしみ込ませたりする施設を、公共施設と民間施設に設ける対策を進めることにした。",
        "description": "東京都と区市町村は昭和61年7月に総合的な治水対策のあり方をまとめ、平成元年5月には目黒川の流域の暫定計画ができていた。区の計画は区内全域を対象にしたもので、平成25年3月に改訂された。",
        "year": 1991,
        "yearEnd": null,
        "yearText": "平成3年（1991年）3月",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1989-oame-shinsui"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "表紙・第1章1-1「品川区総合治水対策の現状」2頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1999-gou-shinsui",
        "name": "1時間77ミリの豪雨で、区内の2,751棟が浸水する",
        "summary": "平成11年8月29日の集中豪雨で、区内では床上1,614棟・床下1,137棟が浸水した。荏原の観測所では1時間に77ミリの雨を記録した。",
        "description": "立会川の流域だけでも、目黒区などの一部を含めて2,009棟が浸水し、東京都の計画は特に被害が大きかった水害に挙げている。区の計画によれば、平成11年以降は五反田駅周辺の被害が軽くなる一方、立会川と下水道の立会川幹線の周辺や、戸越銀座から三ツ木通りにかけて浸水被害が発生している。",
        "year": 1999,
        "yearEnd": null,
        "yearText": "平成11年（1999年）8月29日",
        "era": "heisei-reiwa",
        "areas": [
          "ward",
          "oi",
          "ebara"
        ],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1958-kanogawa-flood",
          "ev-1989-oame-shinsui",
          "ev-2002-gou-shinsui"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第2章 表2-1「品川区における過去の降雨と水害の状況」7頁"
          },
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第2章2-2「近年の浸水被害状況」8頁"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節 表2-1「主要な浸水実績」9頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2002-gou-shinsui",
        "name": "集中豪雨で、区内の397棟が浸水する",
        "summary": "平成14年8月4日の集中豪雨で、区内では床上215棟・床下182棟が浸水した。",
        "description": "品川の観測所では総雨量70ミリのうち、1時間に64ミリが降った。区の計画に載る平成元年から平成22年までの水害のうち、浸水した棟数は平成11年8月29日、平成元年8月1日に次いで3番目に多い。",
        "year": 2002,
        "yearEnd": null,
        "yearText": "平成14年（2002年）8月4日",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "war",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1999-gou-shinsui",
          "ev-1989-oame-shinsui"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第2章 表2-1「品川区における過去の降雨と水害の状況」7頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2002-tachiaigawa-dosui",
        "name": "JR総武線の駅にしみ出した地下水を、立会川に流し始める",
        "summary": "平成14年度、東京都・品川区・JR東日本は、総武線の馬喰町駅と東京駅にしみ出した地下水を、立会川の月見橋付近に流し始めた。",
        "description": "立会川はふだんの水量がきわめて少なく、平成10年度の調査では、都内の中小河川の中で最も水質の悪い川の一つだった。導水量は1日に1,600立方メートルで、水質の改善と水量の確保が目的である。",
        "year": 2002,
        "yearEnd": null,
        "yearText": "平成14年度（2002年度）",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "water",
          "nature"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1969-tachiaigawa-ankyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第2節「水量」11頁・「水質」12頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2002-ebara-chosetsuchi",
        "name": "荏原市場の跡地の地下に、目黒川の水をためる荏原調節池が完成する",
        "summary": "平成14年、西五反田三丁目の荏原市場の跡地に、目黒川の増水時に水を取り込む荏原調節池が完成した。容量は20万立方メートルで、地下に4層の貯留部がある。",
        "description": "工事は平成3年に始まった。上の層から順に造る方法をとったため、工事の途中から水をためることができ、平成9年に暫定的に使われ始めた。上の層がいっぱいになると下の層へ流れ込む。地上には都営住宅や区の福祉施設などが建つ。",
        "year": 2002,
        "yearEnd": null,
        "yearText": "平成14年（2002年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "water",
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "完成年度を平成13年度とする。都の施設案内は平成14年度としている。",
            "ref": "sgw-sogo-chisui-2013",
            "locator": "第3章 表3-2「調節池の整備状況」10頁"
          }
        ],
        "relatedEvents": [
          "ev-1989-oame-shinsui",
          "ev-1989-ebara-shijo-heishi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節「調節池の整備状況」12頁"
          },
          {
            "ref": "tokyo-ebara-chosetsuchi",
            "locator": "「施設概要」「施設諸元」1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1925-osaki-keisatsusho",
        "name": "品川警察署の大崎分署が昇格し、大崎警察署になる",
        "summary": "大正14年10月、品川警察署の大崎分署が昇格して大崎警察署となり、大崎町下大崎に庁舎が新築された。",
        "description": "庁舎の場所は、現在の西五反田1丁目にあたる。当時は大崎町だけでなく、隣の平塚村も受け持っていた。平塚村の一帯は、3年後に荏原警察署として分かれる。",
        "year": 1925,
        "yearEnd": null,
        "yearText": "大正14年（1925年）10月",
        "era": "taisho",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-ebara-keisatsusho",
          "ev-1951-osaki-keisatsusho-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "mpd-osaki-gaiyo",
            "locator": "「沿革」"
          },
          {
            "ref": "mpd-ebara-gaiyo",
            "locator": "「署の歴史」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1928-ebara-keisatsusho",
        "name": "荏原警察署が大崎警察署から分かれて開かれる",
        "summary": "昭和3年9月1日、荏原警察署が大崎警察署から分離独立し、京陽小学校の分教場だった建物を庁舎にして仕事を始めた。",
        "description": "昭和10年12月24日には、荏原6丁目の現在地に鉄筋コンクリート2階建ての庁舎が完成した。昭和60年3月7日に、地上6階・地下2階の庁舎に建て替えられている。",
        "year": 1928,
        "yearEnd": null,
        "yearText": "昭和3年（1928年）9月1日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1925-osaki-keisatsusho",
          "ev-1926-hiratsuka-machi-seiko"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "mpd-ebara-gaiyo",
            "locator": "「署の歴史」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1932-shinagawa-shobosho",
        "name": "品川消防署が、警視庁第七方面消防署として開かれる",
        "summary": "昭和7年10月1日、東京市の市域拡張にあわせて、警視庁第七方面消防署（現在の品川消防署）が開かれた。職員84人、ポンプ車6台での出発だった。",
        "description": "品川町と大井町の消防組から機械器具と詰所を引き継ぎ、品川町消防組の第一部の詰所を仮の本署にした。南浜川・宮本・下大崎・桐ヶ谷の4か所に出張所、三ツ木と南品川に派出所を置いた。新しい庁舎は翌昭和8年3月31日に完成した。",
        "year": 1932,
        "yearEnd": null,
        "yearText": "昭和7年（1932年）10月1日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi",
          "osaki"
        ],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-shobo-shutchojo-shoshitsu",
        "name": "空襲で、鈴ヶ森・五反田・大崎の消防の拠点が焼ける",
        "summary": "昭和20年4月15日の空襲で品川消防署の鈴ヶ森出張所が、5月24日の空襲で五反田出張所・大崎派出所・三ツ木の器具置場が、焼夷弾を受けて焼失した。",
        "description": "同じ年の6月18日に百反・鈴ヶ森の両出張所と大崎派出所が廃止され、翌年2月15日には五反田出張所も廃止された。大崎と百反の出張所が復活するのは昭和22年3月20日である。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）4月15日〜5月24日",
        "era": "showa-pre",
        "areas": [
          "oi",
          "osaki"
        ],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-0415-kushu",
          "ev-1945-0524-kushu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1947-shinagawa-shobodan",
        "name": "品川消防団が結成される",
        "summary": "昭和22年10月30日、品川消防団が結成された。",
        "description": "当時、大井の一帯も品川消防署の受け持ちだった。昭和38年に大井消防署が独立すると、それにあわせて大井消防団が発足している。",
        "year": 1947,
        "yearEnd": null,
        "yearText": "昭和22年（1947年）10月30日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": [
          "life",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-shinagawa-shobosho",
          "ev-1963-oi-shobosho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          },
          {
            "ref": "tfd-oi-chiiki",
            "locator": "「大井消防団」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1948-osaki-shobo-meguro",
        "name": "大崎の消防の出張所が、2年あまり目黒消防署の受け持ちになる",
        "summary": "昭和23年10月21日、管轄区域の変更で、品川消防署の大崎出張所が目黒消防署の管轄に移った。品川消防署に戻ったのは昭和26年3月1日だった。",
        "description": "入れ替わりに高浜出張所が品川消防署の管轄に入り、昭和26年の見直しで高輪消防署へ移った。大崎出張所は、空襲で焼けたあと昭和22年3月に大崎本町で復活したばかりだった。",
        "year": 1948,
        "yearEnd": 1951,
        "yearText": "昭和23年（1948年）10月21日〜昭和26年（1951年）3月1日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-shobo-shutchojo-shoshitsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1951-osaki-keisatsusho-iten",
        "name": "大崎警察署が五反田から東大崎4丁目に移る",
        "summary": "昭和26年7月、大崎警察署が、東大崎4丁目（現在の大崎4丁目2番）の木造モルタル2階建ての庁舎に移った。",
        "description": "昭和43年6月に鉄筋コンクリート4階建ての庁舎になり、平成21年3月に同じ場所で地上9階・地下2階の庁舎が完成して、4月6日に業務を始めた。",
        "year": 1951,
        "yearEnd": null,
        "yearText": "昭和26年（1951年）7月",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1925-osaki-keisatsusho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "mpd-osaki-gaiyo",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1954-shinagawa-shobosho-iten",
        "name": "品川消防署の本署が北品川三丁目に移る",
        "summary": "昭和29年12月22日、北品川三丁目に品川消防署の本署庁舎が完成し、移転した。",
        "description": "昭和56年11月30日には、この地で新しい庁舎が完成し、12月11日に仕事を始めた。",
        "year": 1954,
        "yearEnd": null,
        "yearText": "昭和29年（1954年）12月22日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-shobosho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1963-oi-shobosho",
        "name": "大井消防署が品川消防署から独立する",
        "summary": "昭和38年8月1日、大井消防署が品川消防署から独立した。これにあわせて大井消防団も発足した。",
        "description": "品川消防署は、本署と東品川・百反・大崎の3つの出張所になった。大井消防署の管内では、独立から1年足らずの昭和39年7月14日に、勝島の倉庫で爆発火災が起きている。",
        "year": 1963,
        "yearEnd": null,
        "yearText": "昭和38年（1963年）8月1日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "admin",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-shinagawa-shobosho",
          "ev-1964-katsushima-soko-bakuhatsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          },
          {
            "ref": "tfd-oi-chiiki",
            "locator": "「大井消防団」"
          },
          {
            "ref": "tfd-oi-saigai",
            "locator": "「勝島倉庫爆発火災」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1963-shinagawa-futo-naibo",
        "name": "品川ふ頭で、国内貨物の岸壁が使われ始める",
        "summary": "昭和38年9月、品川ふ頭で、国内の貨物を扱う内貿岸壁の供用が始まった。",
        "description": "品川ふ頭は段階的に使われ始めた。都港湾局の年表では、昭和41年に外国貿易用の岸壁と桟橋、昭和42年にコンテナ用の桟橋が続く。埠頭そのものは、区史によれば昭和39年に完成した。",
        "year": 1963,
        "yearEnd": null,
        "yearText": "昭和38年（1963年）9月",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1964-shinagawa-futo-kansei",
          "ev-1967-shinagawa-futo-container"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kowan-enkaku",
            "locator": "2 東京港沿革抜粋年表 9頁"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「埠頭の建設」985〜987頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1967-shinagawa-futo-container",
        "name": "品川ふ頭に、日本で初めてのフルコンテナ船が入港する",
        "summary": "昭和42年9月、北米西岸定期航路の第一船としてコンテナ船「ハワイアン・プランター号」が品川ふ頭に入港した。都港湾局は、日本で初めてのフルコンテナ船の入港としている。",
        "description": "品川ふ頭のコンテナ埠頭も同じ月に使われ始め、東京港埠頭株式会社は日本で最初のコンテナ埠頭としている。品川ふ頭の帰属は、この年に港区と品川区でほぼ半分ずつと決まった。",
        "year": 1967,
        "yearEnd": null,
        "yearText": "昭和42年（1967年）9月",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1964-shinagawa-futo-kansei",
          "ev-1971-oi-container-futo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kowan-enkaku",
            "locator": "2 東京港沿革抜粋年表 9頁"
          },
          {
            "ref": "tokyo-kowan-rekishi",
            "locator": "「本格的な国際貿易港への飛躍」「年表で見る東京港の歩み」"
          },
          {
            "ref": "tptc-shinagawa-futo",
            "locator": "「品川コンテナ埠頭」「品川コンテナ埠頭施設一覧」"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「埠頭の建設」985〜987頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1971-oi-container-futo",
        "name": "大井コンテナふ頭の一部が使われ始め、欧州航路の船が入る",
        "summary": "昭和46年11月、大井コンテナふ頭の一部の供用が始まった。12月には、欧州定期航路の第一船としてコンテナ船「鎌倉丸」が入港した。",
        "description": "翌昭和47年には、北米東岸と地中海の定期航路の第一船も大井ふ頭に入っている。コンテナふ頭の前の水域は、現在の八潮二丁目にあたる。大井ふ頭の帰属は品川区と大田区で争われ、昭和54年の調停案で決着した。",
        "year": 1971,
        "yearEnd": null,
        "yearText": "昭和46年（1971年）11月〜12月",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1967-shinagawa-futo-container",
          "ev-1979-oi-futo-kizoku-chotei-an",
          "ev-1975-oi-container-futo-zen",
          "ev-1973-tokyo-kamotsu-terminal"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kowan-enkaku",
            "locator": "2 東京港沿革抜粋年表 9頁"
          },
          {
            "ref": "tokyo-oi-shunsetsu-2017",
            "locator": "「施工箇所」「工事の目的」1頁"
          },
          {
            "ref": "sgw-shinagawa-no-rekishi",
            "locator": "近代・現代の品川 4 戦後と品川区の誕生「環境問題と再開発」249頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1971-oi-karyoku",
        "name": "大井火力発電所の1号機が運転を始める",
        "summary": "昭和46年、大井火力発電所の1号機が運転を始めた。昭和47年に2号機、昭和48年に3号機が続いた。",
        "description": "出力は3基とも35万キロワットだった。平成29年の区議会の建設委員会で、区は、緑地の面積などの基準がかかる区内の4つの工場として、品川火力発電所と並べて大井火力発電所を挙げている。",
        "year": 1971,
        "yearEnd": 1973,
        "yearText": "昭和46年（1971年）〜昭和48年（1973年）",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1987-oi-karyoku-bakuhatsu",
          "ev-1960-shinagawa-karyoku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kankyo-karyoku",
            "locator": "「熱効率を向上させ、低炭素化を実現」の表"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20170227",
            "locator": "第28号議案の質疑、環境課長の答弁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1975-oi-container-futo-zen",
        "name": "大井コンテナふ頭の8つのバースがすべて使われ始める",
        "summary": "昭和50年10月、大井コンテナふ頭の全バースの供用が始まり、8つのバースがそろった。",
        "description": "昭和46年11月に一部が使われ始めてから、4年近くかけて全体が動き出した。のちに平成8年から再整備され、7つのバースに造り直される。",
        "year": 1975,
        "yearEnd": null,
        "yearText": "昭和50年（1975年）10月",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1971-oi-container-futo",
          "ev-1996-oi-container-futo-saiseibi",
          "ev-1973-tokyo-kamotsu-terminal"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kowan-enkaku",
            "locator": "2 東京港沿革抜粋年表 10頁"
          },
          {
            "ref": "tokyo-kowan-rekishi",
            "locator": "「年表で見る東京港の歩み」"
          },
          {
            "ref": "mlit-tokyo-kowan",
            "locator": "1「東京港の現状」35頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1976-shobo-shonendan",
        "name": "大井と品川に消防少年団ができる",
        "summary": "昭和51年に大井消防少年団が、昭和54年7月1日に品川消防少年団が結成された。",
        "description": "消防の仕事や火災予防に関心のある子どもが、消防署のもとで学ぶ団体である。",
        "year": 1976,
        "yearEnd": 1979,
        "yearText": "昭和51年（1976年）〜昭和54年（1979年）",
        "era": "showa-post",
        "areas": [
          "oi",
          "shinagawa",
          "osaki"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1963-oi-shobosho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-oi-chiiki",
            "locator": "「大井消防少年団」"
          },
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1987-oi-karyoku-bakuhatsu",
        "name": "大井火力発電所で原油のタンクが爆発し、4人が亡くなる",
        "summary": "昭和62年5月26日、東京電力の大井火力発電所で原油の中継タンクが爆発して火災になり、4人が亡くなった。",
        "description": "品川消防署の沿革に記録されている。発電所は、昭和46年から昭和48年にかけて3基が運転を始めていた。",
        "year": 1987,
        "yearEnd": null,
        "yearText": "昭和62年（1987年）5月26日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "war",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1971-oi-karyoku",
          "ev-1964-katsushima-soko-bakuhatsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tfd-shinagawa-enkaku",
            "locator": "「品川消防署の沿革」"
          },
          {
            "ref": "tokyo-kankyo-karyoku",
            "locator": "「熱効率を向上させ、低炭素化を実現」の表"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1996-oi-container-futo-saiseibi",
        "name": "大井コンテナふ頭の再整備が始まり、新しい7バースに造り直される",
        "summary": "平成8年、船の大型化と貨物の増加に応えるため、大井コンテナふ頭の再整備が始まった。平成16年1月に新しい7つのバースがすべて使えるようになった。",
        "description": "平成10年10月の新第7バースから順に使われ始めた。第4・第5・第6の3バースは、地震に強い耐震強化岸壁になっている。新しい岸壁は全長2,354メートル、水深15メートルである。",
        "year": 1996,
        "yearEnd": 2004,
        "yearText": "平成8年（1996年）〜平成16年（2004年）1月",
        "era": "heisei-reiwa",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1975-oi-container-futo-zen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kowan-enkaku",
            "locator": "2 東京港沿革抜粋年表 12頁"
          },
          {
            "ref": "mlit-tokyo-kowan",
            "locator": "1「東京港の現状」35頁"
          },
          {
            "ref": "tptc-oi-futo",
            "locator": "「大井コンテナ埠頭」「大井コンテナ埠頭施設一覧」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1743-date-osaki-shimoyashiki",
        "name": "いまの清泉女子大学の地が、仙台藩伊達家の下屋敷になる",
        "summary": "寛保3年、いまの東五反田の清泉女子大学がある土地が、仙台藩伊達家の下屋敷になった。",
        "description": "大学がまとめた年表による。土地は明治の初めに伊達家から島津家へ移る。",
        "year": 1743,
        "yearEnd": null,
        "yearText": "寛保3年（1743年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": ["building"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1873-shimazu-tochi",
          "ev-1658-sendai-date-shimoyashiki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1873-shimazu-tochi",
        "name": "伊達家の下屋敷だった東五反田の土地が、島津家に移る",
        "summary": "明治6年ごろ、仙台藩伊達家の下屋敷だった東五反田の土地の持ち主が、伊達家から島津家に変わった。",
        "description": "のちにこの地に島津公爵邸の洋館が建つ。いまは清泉女子大学がある。",
        "year": 1873,
        "yearEnd": null,
        "yearText": "明治6年（1873年）頃",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": ["building"],
        "certainty": "estimate",
        "relatedEvents": [
          "ev-1743-date-osaki-shimoyashiki",
          "ev-1881-shimazu-gyoko",
          "ev-1917-shimazu-tei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1881-shimazu-gyoko",
        "name": "明治天皇が、いまの東五反田にあった島津家の邸を訪れる",
        "summary": "明治14年、明治天皇が、いまの清泉女子大学の地にあった島津家の邸を訪れた。皇后と皇太后も訪れている。",
        "description": "洋館が建つ前の邸でのことである。洋館の落成を披露した大正6年5月8日には、大正天皇と皇后が訪れた。",
        "year": 1881,
        "yearEnd": null,
        "yearText": "明治14年（1881年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1873-shimazu-tochi",
          "ev-1917-shimazu-tei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1929-shimazu-baikyaku",
        "name": "島津公爵家が、東五反田の所有地のうち2万坪を売る",
        "summary": "昭和4年、島津公爵家は東五反田の所有地のうち、中心の8千坪を残して2万坪を売った。",
        "description": "大学の年表は、売却の理由に金融恐慌を挙げている。公爵家は、大正12年の関東大震災のあと、この邸を住まいにしていた。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1917-shimazu-tei",
          "ev-1944-shimazu-nichigin"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1944-shimazu-nichigin",
        "name": "島津公爵邸が日本銀行に売られる",
        "summary": "昭和19年、戦争が激しくなるなかで、東五反田の島津公爵邸は日本銀行に売られた。",
        "description": "終戦後は占領軍に接収され、昭和29年に接収が解かれて再び日本銀行のものになった。",
        "year": 1944,
        "yearEnd": null,
        "yearText": "昭和19年（1944年）",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "building",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1929-shimazu-baikyaku",
          "ev-1946-shimazu-sesshu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1946-shimazu-sesshu",
        "name": "旧島津公爵邸がGHQに接収され、将校クラブになる",
        "summary": "昭和21年、東五反田の旧島津公爵邸がGHQ（連合国軍総司令部）に接収され、将校クラブとして使われた。",
        "description": "接収は昭和29年に解かれ、建物は日本銀行に戻った。昭和36年に清泉女子大学が日本銀行から買い取る契約を結んだとき、敷地には雑草が茂り、建物は傷みがひどかったという。",
        "year": 1946,
        "yearEnd": 1954,
        "yearText": "昭和21年（1946年）〜昭和29年（1954年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "building",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1944-shimazu-nichigin",
          "ev-1961-seisen-joshi-daigaku-shoyu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1962-seisen-iten",
        "name": "清泉女子大学が横須賀から東五反田へ移る",
        "summary": "昭和37年、清泉女子大学が神奈川県横須賀市から東五反田に移り、旧島津公爵邸を校舎として使い始めた。",
        "description": "大学は昭和25年に横須賀で開かれた。米軍基地に隣り合う環境などを理由に、昭和31年に東京へ移る計画が立てられ、昭和36年に日本銀行と建物の売買契約がまとまっていた。",
        "year": 1962,
        "yearEnd": null,
        "yearText": "昭和37年（1962年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1961-seisen-joshi-daigaku-shoyu",
          "ev-2019-shimazu-juubun"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seisen-enkaku",
            "locator": "「学校の沿革」"
          },
          {
            "ref": "seisen-shimadzu",
            "locator": "「旧島津家本邸と清泉女子大学のあゆみ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1904-nichirenshu-daigakurin",
        "name": "日蓮宗大学林（のちの立正大学）が大崎に開かれる",
        "summary": "明治37年、日蓮宗の僧侶を育てる日蓮宗大学林が、大崎で開校した。のちの立正大学である。",
        "description": "前の年に、宗派の上級の学校を一つにまとめることが決まり、高輪の承教寺から大崎へ移った。専門学校令による学校で、5年制の中等科も置かれ、これがのちの立正中学校・高等学校になった。明治40年4月に日蓮宗大学と改称している。",
        "year": 1904,
        "yearEnd": null,
        "yearText": "明治37年（1904年）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1924-rissho-daigaku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "rissho-kosho-6",
            "locator": "「日蓮宗の教育機関」2頁"
          },
          {
            "ref": "rissho-chuko-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1911-osaki-joshi-hoshu",
        "name": "大崎町が女子実業補習学校を開く（のちの都立大崎高校）",
        "summary": "明治44年4月、大崎町立の大崎女子実業補習学校が、第一日野尋常高等小学校の中に生徒10人で開校した。いまの都立大崎高校の始まりである。",
        "description": "校長は小学校の校長が兼ねた。昭和2年に大崎実修女学校と改称し、昭和13年6月に第一日野小学校の隣に専用の校舎ができた。昭和17年に東京市立、昭和18年に東京都立となり、品川高等実践女学校と呼ばれた。",
        "year": 1911,
        "yearEnd": null,
        "yearText": "明治44年（1911年）4月",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-osaki-jissen-zensho",
          "ev-1950-osaki-koko-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-osaki-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1924-rissho-daigaku",
        "name": "大崎の日蓮宗大学が、大学令による立正大学になる",
        "summary": "大正13年、大崎の日蓮宗大学が、大学令にもとづく立正大学になった。",
        "description": "校名は、日蓮が著した「立正安国論」にちなむ。翌大正14年、付属の中等部は立正中学と改称し、僧侶の子弟に限らず一般の生徒を受け入れるようになった。",
        "year": 1924,
        "yearEnd": null,
        "yearText": "大正13年（1924年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "temple"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1904-nichirenshu-daigakurin",
          "ev-1952-ishibashi-gakucho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "rissho-episode",
            "locator": "「黎明期」"
          },
          {
            "ref": "rissho-chuko-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1934-dai8-kojo-iten",
        "name": "府立第八高等女学校が、東品川の新校舎へ移る（いまの八潮高校）",
        "summary": "昭和9年3月17日、東京府立第八高等女学校が、南品川の浅間台から東品川3丁目の新校舎への移転を終えた。いまの都立八潮高校の場所である。",
        "description": "校舎は昭和7年8月から3期に分けて造られ、昭和11年11月13日に落成式が行われた。昭和13年には25学級、定員1,200人の学校になった。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）3月17日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-ebara-gunritsu-jikka-jogakko",
          "ev-1949-koko-kyogaku",
          "ev-1925-shinagawa-umetatechi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-yashio-enkaku",
            "locator": "「沿革」の表 1頁目"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1935-dai8-yakan-chugaku",
        "name": "小山に府立第八夜間中学校が開校する（いまの小山台高校定時制）",
        "summary": "昭和10年4月、府立第八中学校のある小山に、夜に学ぶ東京府立第八夜間中学校が開校した。いまの都立小山台高校の定時制にあたる。",
        "description": "昭和18年に東京都立第八中学校と改称し、昭和23年の学制改革で新制高等学校になった。",
        "year": 1935,
        "yearEnd": null,
        "yearText": "昭和10年（1935年）4月",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1923-fu-dai8-chugakko",
          "ev-1950-toritsu-koko-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-koyamadai-teiji",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1943-hoshi-hekiga",
        "name": "荏原の星薬学専門学校の本館に、薬狩りの大壁画が完成する",
        "summary": "昭和18年、荏原にある星薬学専門学校（いまの星薬科大学）の本館に、「薬狩」と「鹿茸狩」の大きな壁画が完成した。",
        "description": "本館は、大正13年に大講堂として建てられた建物である。学校は昭和16年に専門学校になっていた。",
        "year": 1943,
        "yearEnd": null,
        "yearText": "昭和18年（1943年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1921-hoshi-shogyo-gakko",
          "ev-1979-hoshi-meikenchiku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hoshi-enkaku",
            "locator": "「沿革」"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「星商業学校の誕生」434〜435頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-osaki-jissen-zensho",
        "name": "都立品川高等実践女学校（いまの大崎高校）が戦災で全焼する",
        "summary": "昭和20年5月、都立品川高等実践女学校の校舎が戦災で全焼した。芳水小学校の校舎の一部を借りて、仮の校舎にした。",
        "description": "昭和21年4月に大崎高等女学校となり、昭和22年7月に西大崎1丁目にできた校舎へ移った。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）5月",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1911-osaki-joshi-hoshu",
          "ev-1950-osaki-koko-iten",
          "ev-1945-0524-kushu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-osaki-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-hoshi-sesshu",
        "name": "星薬学専門学校が校舎の一部を戦災で失い、校舎を進駐軍に接収される",
        "summary": "昭和20年、荏原の星薬学専門学校は戦災で校舎の一部を焼かれ、戦後はアメリカの進駐軍に校舎を接収された。授業は星製薬の社内の仮校舎で続けられた。",
        "description": "接収が解かれたのは昭和24年である。その間の昭和21年に男女共学になった。",
        "year": 1945,
        "yearEnd": 1949,
        "yearText": "昭和20年（1945年）〜昭和24年（1949年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1950-hoshi-yakka-daigaku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hoshi-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-rissho-gakuen-zensho",
        "name": "荏原の立正学園が、戦災で校舎をすべて失う",
        "summary": "昭和20年、立正学園（いまの文教大学付属中学校・高等学校）は、戦災で校舎をすべて焼失した。",
        "description": "学校はそののち復興し、学制改革で昭和22年に立正学園中学校、昭和23年に立正学園女子高等学校ができた。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-rissho-gakuen-founded",
          "ev-1998-bunkyo-kyogaku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "bunkyo-fuzoku-enkaku",
            "locator": "「沿革」"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「立正学園女学校（現 立正学園女学校）」585頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-showa-ika-senka",
        "name": "昭和医学専門学校が寄宿舎を取り壊され、入学式を長野県の疎開先で開く",
        "summary": "昭和20年、旗の台の昭和医学専門学校は、強制疎開の命令で学友会館と看護婦の寄宿舎を取り壊した。7月の1年生の入学式は、疎開先の長野県小海で行われた。",
        "description": "5月の荏原区の大空襲では、校舎と付属医院の被害はわずかだった。昭和19年には、軍の求めによる文部省の勧告で、総定員を600人から640人に増やしていた。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-showa-ika-opens",
          "ev-1945-0524-kushu",
          "ev-1946-showa-ika-daigaku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」草創期（1928～）の年譜"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1946-showa-ika-daigaku",
        "name": "昭和医学専門学校が、昭和医科大学になる",
        "summary": "昭和21年、旗の台の昭和医学専門学校が、予科3年・医学部4年の昭和医科大学に昇格した。",
        "description": "昭和27年に学校教育法による新しい制度の大学となり、同じ年に新校舎と上條講堂が完成した。",
        "year": 1946,
        "yearEnd": null,
        "yearText": "昭和21年（1946年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-showa-ika-senka",
          "ev-1964-showa-daigaku",
          "ev-1952-trolleybus-gotanda-shinsei"
        ],
        "relatedPeople": ["pe-kamijo-hidesuke"],
        "sources": [
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」草創期（1928～）の年譜"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1946-nakanobu-gakuen",
        "name": "中延学園高等女学校（いまの朋優学院高校）が開かれる",
        "summary": "昭和21年、いまの西大井6丁目に中延学園高等女学校が創立された。いまの朋優学院高校である。",
        "description": "昭和43年から普通・家政・経理・事務・デザインの5つのコースを置いた。平成13年（2001年）に朋優学院高等学校と改称し、男女共学になった。",
        "year": 1946,
        "yearEnd": null,
        "yearText": "昭和21年（1946年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-korankan-shoshitsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hoyu-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1949-koko-kyogaku",
        "name": "高等女学校から変わった区内の都立高校で、男女共学が始まる",
        "summary": "昭和24年4月、高等女学校だった都立の2校で男女共学が始まった。東品川の第八女子高校（いまの八潮高校）には、男子生徒11人が入学した。",
        "description": "第八女子高校の定員は、男子100人、女子300人とされた。もう1校は、いまの大崎高校である。大崎高校には、前の年の6月に定時制もできていた。",
        "year": 1949,
        "yearEnd": null,
        "yearText": "昭和24年（1949年）4月",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1934-dai8-kojo-iten",
          "ev-1950-toritsu-koko-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-yashio-enkaku",
            "locator": "「沿革」の表 1頁目"
          },
          {
            "ref": "toritsu-osaki-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-toritsu-koko-kaisho",
        "name": "都立高校が、小山台・八潮・大崎のいまの校名になる",
        "summary": "昭和25年1月、区内の都立高校の校名が改められ、小山の第八新制高校が小山台高校に、東品川の第八女子高校が八潮高校に変わった。大崎の高校も大崎高校となった。",
        "description": "八潮高校への改称は1月28日である。いずれも、いまも同じ校名が使われている。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）1月",
        "era": "showa-post",
        "areas": [
          "ebara",
          "shinagawa",
          "osaki"
        ],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1923-fu-dai8-chugakko",
          "ev-1949-koko-kyogaku",
          "ev-1950-osaki-koko-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-koyamadai-enkaku",
            "locator": "「沿革」"
          },
          {
            "ref": "toritsu-yashio-enkaku",
            "locator": "「沿革」の表 1頁目"
          },
          {
            "ref": "toritsu-osaki-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-osaki-koko-iten",
        "name": "都立大崎高校が、西大崎から豊町へ移る",
        "summary": "昭和25年9月、都立大崎高校が、いまの豊町2丁目に校舎を建てて移った。",
        "description": "校舎は昭和31年まで5期に分けて建て増された。昭和33年には、北側の校地1,980平方メートルを、戸越公園の同じ広さの敷地と交換している。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）9月",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-osaki-jissen-zensho",
          "ev-1950-toritsu-koko-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toritsu-osaki-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-hoshi-yakka-daigaku",
        "name": "荏原に星薬科大学ができる",
        "summary": "昭和25年、荏原の星薬学専門学校をもとに、星薬科大学が設立された。",
        "description": "はじめは薬学科だけで、昭和38年に衛生薬学科が加わった。創立者の星一は、大学ができた翌年の昭和26年にロサンゼルスで亡くなった。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1921-hoshi-shogyo-gakko",
          "ev-1945-hoshi-sesshu"
        ],
        "relatedPeople": ["pe-hoshi-hajime"],
        "sources": [
          {
            "ref": "hoshi-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-sugino-tandai",
        "name": "上大崎に杉野学園女子短期大学ができる",
        "summary": "昭和25年、ドレスメーカー女学院から始まった上大崎の杉野学園が、杉野学園女子短期大学の被服科を設けた。",
        "description": "昭和39年には杉野学園女子大学の家政学部もできた。大学は昭和40年に杉野女子大学、平成14年（2002年）に杉野服飾大学と改称し、男女共学になった。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1926-dressmaker-gakuin-osaki",
          "ev-1957-sugino-isho"
        ],
        "relatedPeople": ["pe-sugino-yoshiko"],
        "sources": [
          {
            "ref": "sugino-ayumi",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1952-ishibashi-gakucho",
        "name": "石橋湛山が立正大学の学長になる",
        "summary": "昭和27年12月1日、のちに内閣総理大臣になる石橋湛山が、大崎の立正大学の16代学長に就いた。学長は昭和43年3月31日まで務めた。",
        "description": "大学は戦時中の空襲で一部を除いて校舎を焼かれ、戦後に文学部と仏教学部で新制大学として再出発し、昭和25年に経済学部を設けていた。石橋学長のもとで総合大学への道を進んだ。",
        "year": 1952,
        "yearEnd": null,
        "yearText": "昭和27年（1952年）12月1日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1924-rissho-daigaku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "rissho-gakucho",
            "locator": "「歴代学長紹介」の表"
          },
          {
            "ref": "rissho-episode",
            "locator": "「新制立正大学の誕生」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1957-sugino-isho",
        "name": "杉野学園衣裳博物館が開館する",
        "summary": "昭和32年、ドレスメーカー女学院から始まった杉野学園が、衣裳博物館を開いた。",
        "description": "いまの所在地は上大崎4丁目で、西洋や日本の衣装、民族衣装などを集めている。",
        "year": 1957,
        "yearEnd": null,
        "yearText": "昭和32年（1957年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1926-dressmaker-gakuin-osaki",
          "ev-1950-sugino-tandai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sugino-ayumi",
            "locator": "「沿革」"
          },
          {
            "ref": "sugino-museum",
            "locator": "「アクセス」"
          },
          {
            "ref": "sugino-museum",
            "locator": "ページの説明文（meta description・keywords）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1962-toritsu-kosen",
        "name": "東大井に都立工業高等専門学校が開校する",
        "summary": "昭和37年4月1日、東京都立工業高等専門学校が開校した。いまの都立産業技術高等専門学校の品川キャンパス（東大井1丁目）の前身である。",
        "description": "昭和10年にできた府立電機工業学校の流れをくむ。都立工業短期大学付属工業高校の全日制の1・2年生が、希望と認定によって高専の2・3年に編入した。",
        "year": 1962,
        "yearEnd": null,
        "yearText": "昭和37年（1962年）4月1日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1935-fu-denki-kogyo-gakko",
          "ev-2006-sangi-kosen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "metrocit-enkaku",
            "locator": "「前身校の沿革」東京都立工業高等専門学校の列"
          },
          {
            "ref": "metrocit-access",
            "locator": "「アクセス」"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「公立学校」764頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1964-showa-daigaku",
        "name": "昭和医科大学が薬学部を設け、昭和大学に改称する",
        "summary": "昭和39年、旗の台の昭和医科大学が薬学部を設け、校名を昭和大学に改めた。",
        "description": "大学の病院も昭和大学病院になった。昭和52年には歯学部が加わった。令和7年に、61年ぶりに昭和医科大学の名に戻る。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1946-showa-ika-daigaku",
          "ev-2025-showa-ika-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」草創期（1928～）の年譜"
          },
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」成長・発展期（1965～）の年譜"
          },
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」充実期（1990～）の年譜"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1979-hoshi-meikenchiku",
        "name": "星薬科大学の本館が、日本建築学会の「近代日本の名建築」に選ばれる",
        "summary": "昭和54年、荏原の星薬科大学の本館が、日本建築学会の「近代日本の名建築」に挙げられた。",
        "description": "本館は大正13年に大講堂として完成した。平成14年に大規模な改修が終わっている。",
        "year": 1979,
        "yearEnd": null,
        "yearText": "昭和54年（1979年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1921-hoshi-shogyo-gakko",
          "ev-1943-hoshi-hekiga"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hoshi-enkaku",
            "locator": "「沿革」"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 7 近郊地域としての教育機関の整備「星商業学校の誕生」434〜435頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1998-bunkyo-kyogaku",
        "name": "旗の台の文教大学付属中学・高校が、男女共学になる",
        "summary": "平成10年、旗の台の文教大学付属中学校と付属高校が男女共学になった。昭和2年に女子の学校として始まってから71年後のことである。",
        "description": "昭和51年から52年にかけて、立正学園から文教大学付属へと校名を改めていた。",
        "year": 1998,
        "yearEnd": null,
        "yearText": "平成10年（1998年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-rissho-gakuen-founded",
          "ev-1945-rissho-gakuen-zensho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "bunkyo-fuzoku-enkaku",
            "locator": "「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2006-sangi-kosen",
        "name": "都立の2つの高専が統合され、都立産業技術高専の品川キャンパスができる",
        "summary": "平成18年4月1日、東大井の都立工業高専と荒川区の都立航空工業高専が統合・再編され、都立産業技術高等専門学校が開校した。東大井の校地は品川キャンパスになった。",
        "description": "卒業後にさらに学ぶ専攻科も置かれた。平成20年4月に公立大学法人首都大学東京へ移管された。",
        "year": 2006,
        "yearEnd": null,
        "yearText": "平成18年（2006年）4月1日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1962-toritsu-kosen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "metrocit-enkaku",
            "locator": "「東京都立産業技術高等専門学校開校」の表"
          },
          {
            "ref": "metrocit-enkaku",
            "locator": "「前身校の沿革」東京都立工業高等専門学校の列"
          },
          {
            "ref": "metrocit-access",
            "locator": "「アクセス」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2017-daigaku-renkei",
        "name": "品川区と区内の4大学が、しながわ大学連携推進協議会をつくる",
        "summary": "平成29年2月、品川区と立正大学・清泉女子大学・昭和大学・星薬科大学が、しながわ大学連携推進協議会を設立した。",
        "description": "区はそれまで大学ごとに協定を結んでいた。大学どうしの連携も進めるための組織で、学生が合同で地域の魅力を伝えるレポートを作るなどの活動をした。",
        "year": 2017,
        "yearEnd": null,
        "yearText": "平成29年（2017年）2月",
        "era": "heisei-reiwa",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": [
          "admin",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-daigaku-renkei-2019",
            "locator": "「しながわ大学連携推進協議会について」1 成り立ち"
          },
          {
            "ref": "hoshi-enkaku",
            "locator": "「沿革」平成29年の項"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2025-showa-ika-kaisho",
        "name": "昭和大学が、昭和医科大学に改称する",
        "summary": "令和7年、旗の台で始まった昭和大学が、昭和医科大学に改称した。昭和大学病院も昭和医科大学病院になった。",
        "description": "昭和21年から昭和39年まで使っていた名に戻ったことになる。学校法人の名も同時に改めた。",
        "year": 2025,
        "yearEnd": null,
        "yearText": "令和7年（2025年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1964-showa-daigaku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」充実期（1990～）の年譜"
          },
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」草創期（1928～）の年譜"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-taisho-togoshi-ginza-renga",
        "name": "銀座のレンガのがれきを通りに敷いたことから、「戸越銀座」を名乗る",
        "summary": "関東大震災のあと、水はけの悪さに困っていた戸越の商店主たちが、銀座で出たレンガのがれきをもらい受けて通りに敷いた。この縁と、銀座のにぎわいにあやかりたいという思いから、「戸越銀座」を名乗ったとされる。",
        "description": "商店街の公式サイトが伝える話で、年は書かれていない。商店街の東の端が「銀六」を名乗るのは、レンガをもらった先が銀座6丁目だったためという。震災のあとに下町や横浜から商業者が集まり、昭和2年に戸越銀座駅が開業すると、散らばっていた店が駅のまわりに集まった。水はけの悩みは、昭和30年代の中ごろに下水の大工事が行われるまで続いた。",
        "year": null,
        "yearEnd": null,
        "yearText": "大正12年（1923年）の関東大震災のあと（名乗った年は出典に無い）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "placename",
          "life"
        ],
        "certainty": "tradition",
        "relatedEvents": ["ev-1923-shinsai-higai-kyuugo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "togoshi-ginza-about",
            "locator": "「『戸越銀座』という地名の由来」"
          },
          {
            "ref": "togoshi-ginza-about",
            "locator": "「戸越銀座商店街の概要」「暗渠排水の大工事」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1945-toshiba-oi-byoin",
        "name": "南品川のゼームズ坂病院が改修され、東芝大井病院が開院する",
        "summary": "昭和20年1月15日、南品川のゼームズ坂病院を改修して、東芝大井病院が開院した。内科と外科の40床だった。",
        "description": "いまの東京品川病院の始まりにあたる。病院の沿革は、戦後の混乱期に、従業員の医療と地域の医療に役立ったと記す。昭和39年に東大井へ移った。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）1月15日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1964-toshiba-chuo-byoin",
          "ev-1935-chieko-james-zaka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-shinagawa-byoin-enkaku",
            "locator": "「病院沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1964-toshiba-chuo-byoin",
        "name": "東芝の病院が南品川から東大井へ移り、東芝中央病院になる",
        "summary": "昭和39年10月1日、南品川にあった東芝の病院が東大井に場所を移し、東芝中央病院として開院した。",
        "description": "会社の創立85周年の事業の一つだった。品川区医師会との話し合いにより、従業員のための職域病院に徹することになった。昭和45年5月には総合健診センターを設けた。平成5年1月に新しい1号館ができ、名前を東芝病院に改めた。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）10月1日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-toshiba-oi-byoin",
          "ev-2018-tokyo-shinagawa-byoin"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-shinagawa-byoin-enkaku",
            "locator": "「病院沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2018-tokyo-shinagawa-byoin",
        "name": "東芝病院の運営が医療法人に移り、東京品川病院になる",
        "summary": "平成30年4月、東大井の東芝病院が医療法人社団緑野会に譲られ、東京品川病院になった。",
        "description": "昭和20年に南品川で始まった会社の病院が、会社の手を離れたことになる。譲られた時の病床は296床だった。",
        "year": 2018,
        "yearEnd": null,
        "yearText": "平成30年（2018年）4月",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1964-toshiba-chuo-byoin"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-shinagawa-byoin-enkaku",
            "locator": "「病院沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1952-kanto-teishin-byoin",
        "name": "五反田の電気通信研究所の跡地で、関東逓信病院が診療を始める",
        "summary": "昭和27年1月、東五反田で関東逓信病院が外来の診療を始めた。3月には入院も始まった。いまのNTT東日本関東病院である。",
        "description": "昭和24年に逓信省が郵政省と電気通信省に分かれ、それまでの東京逓信病院が郵政省のものになったため、電気通信省が自前の病院を建てることになった。昭和25年11月、五反田にあった電気通信研究所の本部が三鷹へ移るのを機に、その敷地に開設準備室が置かれた。診療を受けられるのは職員とその家族に限られていた。",
        "year": 1952,
        "yearEnd": null,
        "yearText": "昭和27年（1952年）1月",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "病院の公式サイトは、病院の開設を昭和26年（1951年）12月とし、診療の開始を翌年1月とする。院長の寄稿は、病院の組織を定める省令の公布を昭和26年9月とする。この項目は、両者が一致する診療の開始で立てた。",
            "ref": "ntt-kanto-byoin-enkaku",
            "locator": "「病院概要」沿革"
          }
        ],
        "relatedEvents": ["ev-1986-kanto-teishin-ippan-kaiho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nms-kanto-byoin-2015",
            "locator": "205頁"
          },
          {
            "ref": "ntt-kanto-byoin-enkaku",
            "locator": "「病院概要」沿革"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1986-kanto-teishin-ippan-kaiho",
        "name": "職員と家族のための病院だった関東逓信病院が、一般に開放される",
        "summary": "昭和61年5月1日、東五反田の関東逓信病院が保険医療機関の指定を受け、だれでも診療を受けられるようになった。",
        "description": "それまで34年のあいだ、受診できるのは職員とその家族に限られていた。前の年の昭和60年4月に電電公社が民営化され、病院はNTTの本社の病院になっていた。",
        "year": 1986,
        "yearEnd": null,
        "yearText": "昭和61年（1986年）5月1日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1952-kanto-teishin-byoin",
          "ev-2000-ntt-kanto-shinbyoin"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nms-kanto-byoin-2015",
            "locator": "205頁"
          },
          {
            "ref": "ntt-kanto-byoin-enkaku",
            "locator": "「病院概要」沿革"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2000-ntt-kanto-shinbyoin",
        "name": "NTT東日本関東病院の新しい病院が開院する",
        "summary": "平成12年10月、東五反田でNTT東日本関東病院の新しい建物が完成し、12月4日に開院した。",
        "description": "前の年の平成11年7月、NTTの再編成により、関東逓信病院からいまの名前に改めていた。",
        "year": 2000,
        "yearEnd": null,
        "yearText": "平成12年（2000年）12月4日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1986-kanto-teishin-ippan-kaiho"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "ntt-kanto-byoin-enkaku",
            "locator": "「病院概要」沿革"
          },
          {
            "ref": "nms-kanto-byoin-2015",
            "locator": "206頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1999-showa-higashi-byoin",
        "name": "昭和大学病院の東棟が分かれ、附属東病院になる",
        "summary": "平成11年、昭和大学病院の東棟が病院から分かれ、昭和大学病院附属東病院として開院した。",
        "description": "東棟は昭和62年に完成した建物である。平成11年には中央棟の2期工事も終わり、昭和大学病院の整備計画が完成した。",
        "year": 1999,
        "yearEnd": null,
        "yearText": "平成11年（1999年）",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1964-showa-daigaku",
          "ev-2025-showa-ika-kaisho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」充実期（1990～）の年譜"
          },
          {
            "ref": "showa-enkaku",
            "locator": "「沿革」成長・発展期（1965～）の年譜"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1949-shiryokan",
        "name": "国が戸越の三井文庫の建物を買い取り、史料館を開く",
        "summary": "昭和24年10月、国は豊町にあった三井文庫の建物を、史料館の施設として買い取った。11月19日に開館式が行われた。",
        "description": "戦後の混乱で古い史料が散り散りになるのを防ぐため、文部省は昭和22年から史料を集め始めていた。昭和24年3月には、史料館の設置を求める請願が衆参両院に出された。省令にもとづく文部省史料館として正式に発足したのは、昭和26年5月30日である。",
        "year": 1949,
        "yearEnd": null,
        "yearText": "昭和24年（1949年）11月19日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-mitsui-bunko-kaisetsu",
          "ev-1922-mitsui-bunko",
          "ev-1945-togoshi-koen-senka-manugareru",
          "ev-1972-kokubunken"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nijl-shiryokan-40",
            "locator": "口絵の写真説明"
          },
          {
            "ref": "nijl-10nen-2002",
            "locator": "「史料館」ア 創設以来の概要"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1955-yoken-kamiosaki",
        "name": "国立予防衛生研究所が、上大崎の旧海軍大学校の跡地に移る",
        "summary": "昭和30年、国立予防衛生研究所が、上大崎の旧海軍大学校の跡地に移ってきた。いまの国立感染症研究所の前身で、ここは品川庁舎と呼ばれた。",
        "description": "昭和22年に厚生省の研究機関として設けられ、感染症の研究と、ワクチンなどの国の検定を受け持った。それまでは東京大学の伝染病研究所の中に置かれていた。平成4年に新宿区へ移る。",
        "year": 1955,
        "yearEnd": null,
        "yearText": "昭和30年（1955年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1992-yoken-toyama-iten"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "jihs-enkaku",
            "locator": "「沿革」国立感染症研究所の沿革"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1992-yoken-toyama-iten",
        "name": "国立予防衛生研究所が、上大崎から新宿区の戸山へ移る",
        "summary": "平成4年の秋、国立予防衛生研究所が、上大崎の品川庁舎から新宿区戸山へ移った。",
        "description": "昭和30年から37年にわたって、旧海軍大学校の跡地に置かれていた。",
        "year": 1992,
        "yearEnd": null,
        "yearText": "平成4年（1992年）秋",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1955-yoken-kamiosaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "jihs-enkaku",
            "locator": "「沿革」国立感染症研究所の沿革"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1972-kokubunken",
        "name": "国文学研究資料館が戸越に設けられる",
        "summary": "昭和47年5月1日、国文学の文献を調べ、集め、研究者に公開する国の施設として、国文学研究資料館が戸越に設けられた。",
        "description": "同じ場所にあった文部省史料館は、この館に付置された「史料館」になった。昭和52年7月に開館し、資料の閲覧が始まった。",
        "year": 1972,
        "yearEnd": null,
        "yearText": "昭和47年（1972年）5月1日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1949-shiryokan",
          "ev-2008-kokubunken-tachikawa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nijl-10nen-2002",
            "locator": "「管理運営の概況」"
          },
          {
            "ref": "nijl-gaiyo-2016",
            "locator": "「はじめに」「施設について」"
          },
          {
            "ref": "archives-jad-nijl",
            "locator": "「アーカイブズ所蔵機関の歴史」"
          },
          {
            "ref": "nijl-10nen-2002",
            "locator": "「閲覧業務」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2008-kokubunken-tachikawa",
        "name": "国文学研究資料館が、戸越から立川市へ移る",
        "summary": "平成20年3月、国文学研究資料館が、品川区豊町から立川市へ移った。",
        "description": "東京の都心への集中をやわらげるための、国の機関の移転の一つである。平成元年8月と平成5年6月の国の連絡会議で決まっていた。",
        "year": 2008,
        "yearEnd": null,
        "yearText": "平成20年（2008年）3月",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1972-kokubunken",
          "ev-1949-shiryokan",
          "ev-1918-mitsui-bunko-kaisetsu",
          "ev-2009-bunko-no-mori"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nijl-gaiyo-2016",
            "locator": "「はじめに」「施設について」"
          },
          {
            "ref": "archives-jad-nijl",
            "locator": "「アーカイブズ所蔵機関の歴史」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1950-oi-keibajo",
        "name": "大井競馬場が開場し、第1回の大井競馬が開かれる",
        "summary": "昭和25年5月、大井競馬場が開場し、第1回の大井競馬が開かれた。",
        "description": "競馬場の施設を持つ東京都競馬株式会社は、前の年の昭和24年12月に設立された。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）5月",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1954-oi-auto-race",
          "ev-1964-monorail-kaigyo",
          "ev-1986-oi-nighter"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tokeiba-enkaku",
            "locator": "「沿革」1949-1969"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1954-oi-auto-race",
        "name": "大井オートレース場が開場する",
        "summary": "昭和29年11月、大井オートレース場が開場し、第1回の大井オートレースが開かれた。",
        "description": "競馬場と同じ東京都競馬株式会社の施設だった。都営のギャンブルをやめる都の方針により、昭和48年3月に廃止された。",
        "year": 1954,
        "yearEnd": null,
        "yearText": "昭和29年（1954年）11月",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "life",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1950-oi-keibajo",
          "ev-1973-oi-auto-race-haishi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tokeiba-enkaku",
            "locator": "「沿革」1949-1969"
          },
          {
            "ref": "tokyo-tokeiba-enkaku",
            "locator": "「沿革」1970-1999"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「ギャンブル公害」1027〜1030頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1986-oi-nighter",
        "name": "大井競馬場で、ナイター競馬が始まる",
        "summary": "昭和61年7月、大井競馬場で、夜に照明のもとで走るナイター競馬が開かれた。競馬場の施設を持つ東京都競馬株式会社は、日本で初めてだったとする。",
        "description": "平成15年12月には、競馬場に新しいスタンド「L-WING」が開いた。",
        "year": 1986,
        "yearEnd": null,
        "yearText": "昭和61年（1986年）7月",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1950-oi-keibajo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-tokeiba-enkaku",
            "locator": "「沿革」1970-1999"
          },
          {
            "ref": "tokyo-tokeiba-enkaku",
            "locator": "「沿革」2000-2019"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1975-keihin-unga-ryokudo",
        "name": "都の海上公園が開園し始め、京浜運河緑道公園などができる",
        "summary": "昭和50年12月1日、いまの八潮1丁目・5丁目に京浜運河緑道公園が、いまの東八潮に東八潮緑道公園が開園した。",
        "description": "都は昭和45年に、埋立地と海辺に公園をつくる「海上公園構想」を決めた。昭和50年度には都内で13の公園が開き、この2つのほか、品川北ふ頭公園と品川南ふ頭公園も含まれる。京浜運河緑道公園は、平成29年（2017年）の都の資料で、運河沿いに約2.5kmの長さがある。",
        "year": 1975,
        "yearEnd": null,
        "yearText": "昭和50年（1975年）12月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1977-minatogaoka-futo-koen",
          "ev-1978-oi-chuo-kaihin-koen",
          "ev-1980-yashio-jukyo-hyoji",
          "ev-1979-yashio-kita-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kaijo-koen-shokai",
            "locator": "「京浜運河緑道公園」の頁"
          },
          {
            "ref": "tokyo-kaijo-koen-shokai",
            "locator": "「東八潮緑道公園」の頁"
          },
          {
            "ref": "tokyo-kaijo-koen-gaiyo-r7",
            "locator": "第8章「海上公園開園面積等の推移」190〜191頁"
          },
          {
            "ref": "tokyo-kaijo-koen-gaiyo-r7",
            "locator": "第8章「新たな海上公園への取組」181頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1977-minatogaoka-futo-koen",
        "name": "大井ふ頭に、みなとが丘ふ頭公園と大井ふ頭緑道公園が開園する",
        "summary": "昭和52年1月20日、いまの八潮3丁目にみなとが丘ふ頭公園が、八潮4丁目・5丁目に大井ふ頭緑道公園が開園した。",
        "description": "平成29年（2017年）の都の資料で、みなとが丘ふ頭公園は約5haの広さがあり、小高い丘の上からコンテナふ頭を望む。大井ふ頭緑道公園は、八潮団地の東側に約1km続く緑道である。",
        "year": 1977,
        "yearEnd": null,
        "yearText": "昭和52年（1977年）1月20日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1975-keihin-unga-ryokudo",
          "ev-1978-oi-chuo-kaihin-koen",
          "ev-1983-yashio-parktown-nyukyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kaijo-koen-shokai",
            "locator": "「みなとが丘ふ頭公園」の頁"
          },
          {
            "ref": "tokyo-kaijo-koen-shokai",
            "locator": "「大井ふ頭緑道公園」の頁"
          },
          {
            "ref": "tokyo-kaijo-koen-gaiyo-r7",
            "locator": "第8章「海上公園開園面積等の推移」190〜191頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1978-oi-chuo-kaihin-koen",
        "name": "大井ふ頭中央海浜公園が開園する",
        "summary": "昭和53年4月1日、いまの八潮4丁目に大井ふ頭中央海浜公園が開園した。",
        "description": "都の海上公園の一つで、平成29年（2017年）の時点で水面を含めて約45ha。野球場などのある「スポーツの森」と、水辺の「なぎさの森」に分かれている。開園のあとも、野球場などを加えて広げられた。",
        "year": 1978,
        "yearEnd": null,
        "yearText": "昭和53年（1978年）4月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1975-keihin-unga-ryokudo",
          "ev-1977-minatogaoka-futo-koen",
          "ev-1979-yashio-kita-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-kaijo-koen-shokai",
            "locator": "「大井ふ頭中央海浜公園」の頁"
          },
          {
            "ref": "tokyo-kaijo-koen-gaiyo-r7",
            "locator": "第8章「海上公園開園面積等の推移」190〜191頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1985-tennozu-kyogikai",
        "name": "天王洲の地権者が協議会をつくり、倉庫街の再開発が始まる",
        "summary": "昭和60年、東品川2丁目の天王洲で、22の地権者が天王洲総合開発協議会をつくり、約22haの再開発に乗り出した。",
        "description": "天王洲は、幕末に第四台場を築こうとして砂州が埋め立てられ、未完のまま残った土地で、そのあと工場や倉庫が並ぶようになった。地権者は、準工業地域から商業地域への変更を受けるかわりに、公開空地や護岸の整備、ビルどうしを2階でつなぐスカイウォーク、地域冷暖房などを引き受けた。",
        "year": 1985,
        "yearEnd": null,
        "yearText": "昭和60年（1985年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1991-tennozu-daiichigo-building",
          "ev-1992-tennozu-isle-monorail",
          "ev-1953-tennozu-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "spf-tennozu-2016",
            "locator": "「天王洲アイルの開発」"
          },
          {
            "ref": "tennozu-isle-history",
            "locator": "「天王洲アイルの概要と現状」"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20190610",
            "locator": "「景観形成の方針」歴史と文化の要素"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1991-tennozu-daiichigo-building",
        "name": "天王洲の再開発で、最初の商業ビルが完成する",
        "summary": "平成3年、天王洲の再開発で第一号となる商業ビルが完成した。",
        "description": "協議会の発足から6年後のことである。翌平成4年にはモノレールの駅もでき、再開発は軌道に乗った。",
        "year": 1991,
        "yearEnd": null,
        "yearText": "平成3年（1991年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1985-tennozu-kyogikai",
          "ev-1992-tennozu-isle-monorail"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "spf-tennozu-2016",
            "locator": "「天王洲アイルの開発」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1997-tennozu-soko-restaurant",
        "name": "天王洲の運河沿いの古い倉庫が、地ビールのレストランに生まれ変わる",
        "summary": "平成9年、寺田倉庫が、天王洲の運河に面した古い倉庫を改造して、地ビールのレストランを開いた。",
        "description": "当時、運河の水面は物流のためにしか使えず、水辺を生かそうとした地権者の申請は通っていなかった。運河に浮かぶレストランが実現するのは平成18年である。",
        "year": 1997,
        "yearEnd": null,
        "yearText": "平成9年（1997年）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1985-tennozu-kyogikai",
          "ev-2006-tennozu-suijo-restaurant"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "spf-tennozu-2016",
            "locator": "「初めての運河に浮かぶレストラン」"
          },
          {
            "ref": "spf-tennozu-2016",
            "locator": "「天王洲アイルの開発」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2005-unga-renaissance",
        "name": "品川浦と天王洲が、運河をにぎわいの場にする「運河ルネサンス」の地区になる",
        "summary": "平成17年4月に品川浦・天王洲地区の協議会ができ、6月に都の「運河ルネサンス」の推進地区に指定された。",
        "description": "物流に使われてきた運河を、人が楽しみ憩う水辺に変えようとする都の取り組みである。町会やNPO、地元の企業などが加わる協議会が、桟橋や催しの担い手になった。地区は平成24年7月に広げられた。",
        "year": 2005,
        "yearEnd": null,
        "yearText": "平成17年（2005年）6月",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2006-tennozu-suijo-restaurant",
          "ev-2007-unga-matsuri"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-unga-tennozu-r6",
            "locator": "「運河ルネサンスによる取組（品川浦・天王洲地区）」"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20190610",
            "locator": "「景観まちづくりの推進について」(2) 周辺との連携による景観まちづくり"
          },
          {
            "ref": "spf-tennozu-2016",
            "locator": "「天王洲アイルの開発」"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20190610",
            "locator": "「地元のまちづくり活動団体」の表"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2006-tennozu-suijo-restaurant",
        "name": "天王洲の運河に、水上レストランが浮かぶ",
        "summary": "平成18年2月、天王洲の運河に水上レストランと、船で訪れる人のための桟橋が設けられた。",
        "description": "運河ルネサンスによる規制緩和の第1号だった。寺田倉庫は初め、使わなくなったはしけを使い直す案で申請したが、縦24m・横8mの新しい台船にレストランを載せる計画に改めた。水の上の建物をどの役所が審査するのかがなかなか決まらず、品川区の建築の許可と国土交通大臣の認定を受けて実現した。",
        "year": 2006,
        "yearEnd": null,
        "yearText": "平成18年（2006年）2月",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2005-unga-renaissance",
          "ev-1997-tennozu-soko-restaurant"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-unga-tennozu-r6",
            "locator": "「運河ルネサンスによる取組（品川浦・天王洲地区）」"
          },
          {
            "ref": "spf-tennozu-2016",
            "locator": "「初めての運河に浮かぶレストラン」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2007-unga-matsuri",
        "name": "目黒川水門に鯨の絵が描かれ、「しながわ運河まつり」が始まる",
        "summary": "平成19年度、運河の景色をよくするため、目黒川水門に鯨の絵が描かれた。これを機に「しながわ運河まつり」が始まった。",
        "description": "水門の絵の描き替えは、運河ルネサンスの協議会が提案した。",
        "year": 2007,
        "yearEnd": null,
        "yearText": "平成19年度（2007年度）",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2005-unga-renaissance"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-unga-tennozu-r6",
            "locator": "「運河ルネサンスによる取組（品川浦・天王洲地区）」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1970-toc-building",
        "name": "五反田にTOCビルが完成する",
        "summary": "昭和45年、五反田に、東京卸売りセンターのTOCビルが完成した。",
        "description": "ビルを運営する株式会社東京卸売りセンターは、明治44年に星製薬として創業した会社の子会社で、昭和42年に設立された。昭和57年に親会社と合併し、社名は株式会社テーオーシーになった。",
        "year": 1970,
        "yearEnd": null,
        "yearText": "昭和45年（1970年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1911-hoshi-seiyaku-osaki-kojo",
          "ev-1987-osaki-new-city"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "toc-enkaku",
            "locator": "「会社概要」「沿革」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2007-thinkpark-tower",
        "name": "明電舎の大崎工場の跡地にThinkPark Towerが完成し、本社が大崎に移る",
        "summary": "平成19年、明電舎の大崎工場の跡地に、地上30階・地下2階のThinkPark Towerが完成した。明電舎は本社を大崎に移した。",
        "description": "大正2年に開いた大崎工場の土地を、世界貿易センタービルディングとの共同事業で建て替えたもので、平成17年に着工した。明電舎の本社の事務所は、昭和33年から千代田区、平成7年から中央区にあった。",
        "year": 2007,
        "yearEnd": null,
        "yearText": "平成19年（2007年）",
        "era": "heisei-reiwa",
        "areas": [
          "osaki"
        ],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1913-meidensha-osaki",
          "ev-2007-art-village-osaki",
          "ev-2009-osaki-west-city-towers",
          "ev-1994-sumitomo-jukikai-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "meidensha-enkaku",
            "locator": "「沿革」2000年代"
          },
          {
            "ref": "meidensha-enkaku",
            "locator": "「沿革」1897-1930年代・1940年代-1950年代・1990年代"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2024-nikon-honsha-nishioi",
        "name": "ニコンが、本社を西大井に移す",
        "summary": "令和6年7月29日、ニコンが本社を西大井に移した。大正7年に完成した大井第一工場の場所で、それ以来100年以上にわたって拠点を置いてきた。",
        "description": "会社の製品の歴史を見せる「ニコンミュージアム」も、本社の移転にあわせて新しく開き直した。",
        "year": 2024,
        "yearEnd": null,
        "yearText": "令和6年（2024年）7月29日",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-nikon-oi",
          "ev-1930-nikon-oi-expand",
          "ev-1933-nikon-oi-1gokan"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "nikon-rekishi",
            "locator": "「歴史」2024年の項"
          },
          {
            "ref": "nikon-rekishi",
            "locator": "「歴史」1918年の項"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1668-ikeda-osaki-yashiki",
        "name": "岡山藩の池田家が、大崎村の高台に下屋敷を構える",
        "summary": "寛文8年、岡山藩主の池田家が、いまの東五反田の高台に下屋敷を建てた。大崎村にあったことから「大崎屋敷」とも呼ばれた。",
        "description": "広い敷地には、カモを捕る鴨場もあった。高台はのちに「池田山」と呼ばれるようになる。昭和の初めまで池田家ゆかりの人が住み、その後、分譲されて住宅地になった。",
        "year": 1668,
        "yearEnd": null,
        "yearText": "寛文8年（1668年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1984-ikedayama-koen",
          "ev-2018-ikeyama-chosa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "okayama-ikedayama",
            "locator": "「池田山公園 岡山藩下屋敷」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1984-ikedayama-koen",
        "name": "池田家の屋敷の跡に、池田山公園が開園する",
        "summary": "昭和59年、品川区が旧池田邸の一部、約7千平方メートルを買い取って整備し、池のまわりをめぐる庭園として開園させた。",
        "description": "岡山県の東京事務所が、整備に携わった区の担当者の話として、土地は当時の持ち主の青果市場から買い、庭園はだいぶ荒れていたと伝えている。",
        "year": 1984,
        "yearEnd": null,
        "yearText": "昭和59年（1984年）4月1日",
        "era": "showa-post",
        "areas": [
          "osaki"
        ],
        "categories": [
          "life"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "しながわ観光協会は、区立の公園としての開園を昭和60年（1985年）とする。区の公園の台帳『しながわの公園』は昭和59年4月1日としており、この項目は台帳に合わせた。",
            "ref": "sgw-kanko-ikedayama",
            "locator": "「池田山公園」"
          }
        ],
        "relatedEvents": [
          "ev-1668-ikeda-osaki-yashiki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "okayama-ikedayama",
            "locator": "「池田山公園 岡山藩下屋敷」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "17頁 95番「池田山公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1900-meguro-shiken-byoho",
        "name": "目黒村と平塚村にまたがる土地に、山林局の目黒試験苗圃がつくられる",
        "summary": "明治33年、荏原郡目黒村下目黒と平塚村戸越にまたがる4万5千坪あまりの土地に、山林局の目黒試験苗圃が発足した。のちの林業試験場、いまの都立林試の森公園にあたる。",
        "description": "滝野川村西ケ原の樹木試験所で育てていた樹木が、ここへ移し植えられた。明治38年に林業試験所、明治43年に林業試験場と名を改めた。開設のころ、まわりは麦畑やススキの原、竹林だったという。",
        "year": 1900,
        "yearEnd": null,
        "yearText": "明治33年（1900年）",
        "era": "meiji",
        "areas": [
          "ebara"
        ],
        "categories": [
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1978-ringyo-shikenjo-iten",
          "ev-1989-rinshi-no-mori"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "meguro-ringyo-shikenjo",
            "locator": "「歴史を訪ねて 林業試験場」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1978-ringyo-shikenjo-iten",
        "name": "林業試験場が、78年間あった目黒・小山台から筑波へ移る",
        "summary": "昭和53年、目黒区と品川区にまたがっていた農林水産省の林業試験場が、筑波研究学園都市へ移転した。明治33年の試験苗圃の発足から78年だった。",
        "description": "移転は昭和36年に決まっていた。昭和55年5月、国有財産中央審議会が、跡地を避難場所を兼ねた公園として使うよう答申した。昭和49年の調査では、場内に400種あまりの草木が茂り、77種の鳥が見られた。",
        "year": 1978,
        "yearEnd": null,
        "yearText": "昭和53年（1978年）",
        "era": "showa-post",
        "areas": [
          "ebara"
        ],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1900-meguro-shiken-byoho",
          "ev-1989-rinshi-no-mori"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "meguro-ringyo-shikenjo",
            "locator": "「歴史を訪ねて 林業試験場」"
          },
          {
            "ref": "tokyo-rinshinomori-seibi-2020",
            "locator": "「1. 所在地」「3. 開園」「5. (2) 計画区域拡張までの経緯」1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1989-rinshi-no-mori",
        "name": "林業試験場の跡地に、都立林試の森公園が開園する",
        "summary": "平成元年6月1日、小山台二丁目と目黒区下目黒五丁目にまたがる林業試験場の跡地に、都立林試の森公園が開園した。",
        "description": "品川区と目黒区による一部の暫定開放を経て開園した。試験場のころに植えられた樹木と地形を生かしている。公園の南側にあった財務省の小山台住宅が廃止され、平成31年3月に公園の区域を広げる都市計画の変更が行われた。",
        "year": 1989,
        "yearEnd": null,
        "yearText": "平成元年（1989年）6月1日",
        "era": "heisei-reiwa",
        "areas": [
          "ebara"
        ],
        "categories": [
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1978-ringyo-shikenjo-iten",
          "ev-1900-meguro-shiken-byoho"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-rinshinomori-seibi-2020",
            "locator": "「1. 所在地」「3. 開園」「5. (2) 計画区域拡張までの経緯」1頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-meiji-kume-meguro-sanso",
        "name": "久米邦武が『米欧回覧実記』の下賜金で、目黒駅前の一帯の土地を買う",
        "summary": "明治10年代、歴史家の久米邦武が、『米欧回覧実記』を編修した功で受けた500円をもとに、いまの目黒駅前の一帯の土地を買った。",
        "description": "富士山がよく見えることを好み、京橋の本邸とは別の山荘として使った。明治30年代に本拠を目黒へ移し、大正6年には長男で洋画家の桂一郎の一家も同居した。久米家は、昭和43年に目黒通りの拡張で移るまで、ここに住んだ。",
        "year": null,
        "yearEnd": null,
        "yearText": "明治10年代（買った年は出典に無い）",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1982-kume-bijutsukan",
          "ev-1885-shinagawa-akabane-meguro-eki"
        ],
        "relatedPeople": ["pe-kume-kunitake"],
        "sources": [
          {
            "ref": "kume-museum-yurai",
            "locator": "「美術館の概要」「美術館の由来」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1982-kume-bijutsukan",
        "name": "目黒駅前の久米邸の跡に、久米美術館が開館する",
        "summary": "昭和57年、歴史家の久米邦武と、その長男で洋画家の桂一郎を記念して、目黒駅の西口前に久米美術館が開館した。",
        "description": "前の年に旧久米邸の跡の一角に建った久米ビルの8階にある。桂一郎の長女の晴が設けた。",
        "year": 1982,
        "yearEnd": null,
        "yearText": "昭和57年（1982年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-meiji-kume-meguro-sanso"],
        "relatedPeople": ["pe-kume-kunitake"],
        "sources": [
          {
            "ref": "kume-museum-yurai",
            "locator": "「美術館の概要」「美術館の由来」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1938-hara-tei",
        "name": "実業家の原邦造の邸宅が、渡辺仁の設計で建つ",
        "summary": "昭和13年、実業家の原邦造の邸宅が品川に建った。設計は、いまの東京国立博物館の本館や、銀座の旧服部時計店（和光）を手がけた渡辺仁。",
        "description": "中庭を囲むように弧を描く、白い壁の洋館だった。戦後は占領軍に接収されて将校の宿舎になり、昭和26年ごろに返された。昭和54年に原美術館として開かれた。",
        "year": 1938,
        "yearEnd": null,
        "yearText": "昭和13年（1938年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1979-hara-bijutsukan",
          "ev-2021-hara-bijutsukan-heikan",
          "ev-1918-takasago-tekkosho",
          "ev-1945-jimusho-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hara-museum-about",
            "locator": "「美術館について」「建築について」"
          },
          {
            "ref": "bijutsutecho-hara-2020",
            "locator": "原邸と開館の経緯"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1979-hara-bijutsukan",
        "name": "旧原邸を生かして、現代美術の原美術館が開館する",
        "summary": "昭和54年12月、空き家になっていた旧原邸を生かして、原美術館が開館した。当時の日本では数少ない、現代美術を専門とする美術館だった。",
        "description": "原邦造の孫の原俊夫が、昭和52年に設立した財団が運営した。居間や食堂、寝室は展示室に変わり、浴室などには作家に依頼した常設の作品が置かれた。平成15年には、近代建築の記録と保存を進める国際組織DOCOMOMOにも認められた。",
        "year": 1979,
        "yearEnd": null,
        "yearText": "昭和54年（1979年）12月",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1938-hara-tei",
          "ev-2021-hara-bijutsukan-heikan"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hara-museum-about",
            "locator": "「美術館について」「建築について」"
          },
          {
            "ref": "bijutsutecho-hara-2020",
            "locator": "原邸と開館の経緯"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2021-hara-bijutsukan-heikan",
        "name": "原美術館が、品川での活動を終える",
        "summary": "令和3年1月、原美術館が品川での活動を終えた。昭和54年の開館から40年あまりだった。",
        "description": "同じ財団が群馬県渋川市に持つ別館と統合し、同年4月からそちらが「原美術館ARC」となった。建物は、5月から9月までの予定で解体工事が行われることになった。",
        "year": 2021,
        "yearEnd": null,
        "yearText": "令和3年（2021年）1月",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1979-hara-bijutsukan",
          "ev-1938-hara-tei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "hara-museum-about",
            "locator": "「美術館について」「建築について」"
          },
          {
            "ref": "bijutsutecho-hara-2021",
            "locator": "解体工事の予定"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1944-isuzu-minamioi",
        "name": "ヂーゼル自動車工業（いまのいすゞ自動車）が、本社を東品川から南大井へ移す",
        "summary": "昭和19年3月、ヂーゼル自動車工業が、本社をいまの東品川から南大井へ移した。のちのいすゞ自動車にあたる。",
        "description": "会社は昭和12年に東京自動車工業として創立され、9月27日に本社を東品川5丁目へ移した。昭和16年に名を改めていた。東品川に残った旧本社の建物は、昭和19年9月に強制疎開で取り壊された。本社は令和4年5月に横浜へ移った。",
        "year": 1944,
        "yearEnd": null,
        "yearText": "昭和19年（1944年）3月",
        "era": "showa-pre",
        "areas": [
          "oi",
          "shinagawa"
        ],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1944-kyosei-tatemono-sokai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "isuzu-enkaku",
            "locator": "「歴史・沿革」1941年・1944年・2022年"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『いすゞ自動車史』の年表 昭和12年9月27日・昭和19年9月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1951-toyo-genzosho-gotanda",
        "name": "映画フィルムの現像を手がける東洋現像所が、五反田の工場で操業を始める",
        "summary": "昭和26年、映画フィルムの現像と上映用プリントを手がける東洋現像所（のちのIMAGICA）が、五反田の工場で操業を始めた。",
        "description": "会社は昭和10年に京都の太秦で極東現像所として生まれ、昭和17年に東洋現像所と改めた。昭和61年にIMAGICAとなり、平成元年には五反田に映像センターを開いた。五反田の拠点は、令和4年に公表された記事によれば、機能を竹芝へ移して閉じられた。",
        "year": 1951,
        "yearEnd": null,
        "yearText": "昭和26年（1951年）",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "imagica-rekishi",
            "locator": "「IMAGICA GROUPの歴史」1935年・1951年・1986年・1989年"
          },
          {
            "ref": "rockonpro-imagica-2022",
            "locator": "「五反田から竹芝の新拠点へ」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1982-yuport",
        "name": "五反田に「ゆうぽうと」が開業する",
        "summary": "昭和57年4月1日、西五反田に東京簡易保険会館、愛称「ゆうぽうと」が開業した。郵政省の簡易生命保険の資金をもとにした施設だった。",
        "description": "廃止されたあとの跡地には、地上20階の五反田JPビルディングが建ち、令和6年4月26日に開業した。3階と4階のホールとギャラリーは品川区が運営する。",
        "year": 1982,
        "yearEnd": null,
        "yearText": "昭和57年（1982年）4月1日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "culture",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "impress-gotanda-jp-2024",
            "locator": "ゆうぽうとの説明と、施設の紹介"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1951-hatanodai-eki",
        "name": "大井町線の東洗足駅と池上線の旗ヶ岡駅がまとめられ、旗の台駅になる",
        "summary": "昭和26年3月1日、大井町線の東洗足駅が移転して旗の台駅と改め、5月1日に池上線の駅も移ってきて、ひとつの乗換駅になった。",
        "description": "2つの線はもともと競い合う別の会社の路線で、駅も離れていた。両方が東急の路線になったあと、旗ヶ岡駅は空襲で駅舎が全焼していた。",
        "year": 1951,
        "yearEnd": null,
        "yearText": "昭和26年（1951年）3月1日・5月1日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1934-megama-ikegami-gappei",
          "ev-1963-hatanodai-koka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "norimono-togo-eki",
            "locator": "2頁目「旗の台」"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『東急100年史』の年表 昭和26年3月1日・5月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1970-keikyu-suzugamori-koka",
        "name": "京浜急行の鈴ヶ森〜平和島間が高架になる",
        "summary": "昭和45年12月1日、京浜急行の鈴ヶ森から大田区の平和島までの間が、上下線とも高架になった。上り線は同じ年の1月20日に先に開通していた。",
        "description": "区内の京浜急行の高架化は、昭和51年に北品川〜青物横丁間、平成2年に新馬場〜大森海岸間が完成した。",
        "year": 1970,
        "yearEnd": null,
        "yearText": "昭和45年（1970年）12月1日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["transport"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、立会川〜大森町間が昭和47年から48年にかけて高架になり、踏切8か所が除かれたとする。京急の年代記とは、年も区間の示し方も合わない。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「進展する鉄道の高架工事」977〜978頁"
          }
        ],
        "relatedEvents": [
          "ev-1954-tetsudo-tairitsu-kosa",
          "ev-1976-shinbamba-eki",
          "ev-1990-keikyu-shinbamba-omorikaigan",
          "ev-1927-keihin-kokudo",
          "ev-1944-keihin-eki-haishi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "keikyu-rekishikan",
            "locator": "年代記「発展期」1970年の項"
          },
          {
            "ref": "keikyu-rekishikan",
            "locator": "年代記「発展期」1976年の項"
          },
          {
            "ref": "keikyu-rekishikan",
            "locator": "年代記「飛躍期」1990年の項"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1976-shinbamba-eki",
        "name": "北馬場駅と南馬場駅がひとつになり、新馬場駅が開業する",
        "summary": "昭和51年10月15日、京浜急行の北品川〜青物横丁間の高架化が完成した。これにあわせて北馬場駅と南馬場駅がまとめられ、新馬場駅が開業した。",
        "description": "目黒川をはさんで北と南にあった駅を合わせたため、約200メートルの長いホームが川をまたいでいる。下り線は前の年に先に高架になり、それからの約1年は「北馬場・南馬場」と案内されていた。",
        "year": 1976,
        "yearEnd": null,
        "yearText": "昭和51年（1976年）10月15日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1970-keikyu-suzugamori-koka",
          "ev-1990-keikyu-shinbamba-omorikaigan",
          "ev-1954-tetsudo-tairitsu-kosa",
          "ev-1956-keikyu-senyo-kido",
          "ev-1944-keihin-eki-haishi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "keikyu-rekishikan",
            "locator": "年代記「発展期」1976年の項"
          },
          {
            "ref": "norimono-togo-eki",
            "locator": "2頁目「新馬場」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1990-keikyu-shinbamba-omorikaigan",
        "name": "京浜急行の新馬場〜大森海岸間の立体交差化が完成し、踏切13か所がなくなる",
        "summary": "平成2年12月2日、京浜急行の新馬場〜大森海岸間で下り線の立体交差化が完成した。前の年の6月25日に完成した上り線とあわせて、13か所の踏切がなくなった。",
        "description": "なくなったのは、新馬場第1踏切道から立会川第3踏切道までの踏切だった。",
        "year": 1990,
        "yearEnd": null,
        "yearText": "平成2年（1990年）12月2日",
        "era": "heisei-reiwa",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1976-shinbamba-eki",
          "ev-1970-keikyu-suzugamori-koka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "keikyu-rekishikan",
            "locator": "年代記「飛躍期」1990年の項"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2000-mekama-chikatetsu-chokutsu",
        "name": "目黒線が、地下鉄南北線・都営三田線との直通運転を始める",
        "summary": "平成12年9月、前の月に目蒲線から分かれたばかりの東急目黒線と、地下鉄の南北線・都営三田線が直通運転を始めた。横浜の方面から都心へ抜ける路線になった。",
        "description": "目蒲線は、直通に先立つ平成12年8月のダイヤ改正で、多摩川駅を境に目黒線と東急多摩川線に分かれ、「目蒲線」の名はなくなった。目黒線は目黒〜武蔵小杉間の運行になり、地下に移った目黒駅で地下鉄とつながった。平成13年3月からは埼玉高速鉄道とも直通し、平成18年9月には急行の運転が始まった。",
        "year": 2000,
        "yearEnd": null,
        "yearText": "平成12年（2000年）9月",
        "era": "heisei-reiwa",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "東京都建設局の資料は、平成12年9月に直通運転を始めた路線を「東急目蒲線」と書く。この事業の名前が目蒲線のままだったためと思われる。目黒区の資料では前の月に目黒線と東急多摩川線に分かれているので、ここでは目黒線とした。",
            "ref": "tokyo-mekama-rittai-2010",
            "locator": "「事業概要」"
          }
        ],
        "relatedEvents": [
          "ev-1923-meguro-kamata-line",
          "ev-2006-meguro-sen-rittai",
          "ev-1997-meguro-chika-home"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-mekama-rittai-2010",
            "locator": "「事業目的」「事業概要」"
          },
          {
            "ref": "sgw-meguro-sen-rittai",
            "locator": "冒頭の説明"
          },
          {
            "ref": "meguro-tayori-18",
            "locator": "「目蒲線開業100周年」3頁"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2006-meguro-sen-rittai",
        "name": "目黒線の目黒〜洗足駅付近の立体化が完成し、踏切18か所がなくなる",
        "summary": "平成18年7月2日、東急目黒線の地下化の切り替えが終わった。目黒駅付近から洗足駅付近までの約2.8キロメートルで、目黒区の分も含めて18か所あった踏切が、すべてなくなった。",
        "description": "平成7年10月に着手した東京都の事業で、平成15年1月には不動前の高架区間が完成していた。線路の跡は緑道などに使われ、武蔵小山駅には駅前広場がつくられた。総事業費は約873億円で、平成21年3月に事業を終えた。",
        "year": 2006,
        "yearEnd": null,
        "yearText": "平成18年（2006年）7月2日",
        "era": "heisei-reiwa",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": [
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2000-mekama-chikatetsu-chokutsu",
          "ev-1923-meguro-kamata-line",
          "ev-1954-tetsudo-tairitsu-kosa",
          "ev-2019-musashikoyama-palm-ekimae",
          "ev-2009-meguro-sen-ryokudo",
          "ev-1928-nishikoyama-eki",
          "ev-1997-meguro-chika-home"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-mekama-rittai-2010",
            "locator": "「事業目的」「事業概要」"
          },
          {
            "ref": "sgw-meguro-sen-rittai",
            "locator": "「事業の経緯」「立体交差により解消される踏切等」"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20201130",
            "locator": "「連続立体交差事業と駅周辺のまちづくりについて」(2/2)"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1999-gate-city-osaki",
        "name": "大崎駅の東口に、ゲートシティ大崎が開業する",
        "summary": "平成11年2月10日、大崎駅東口第2地区の再開発で建てられたゲートシティ大崎が開業した。昭和59年に準備組合ができてから15年の事業だった。",
        "description": "オフィスや商業施設、住宅のほか、清掃事務所、工場、変電所、ホール、公園なども組み込まれた。延床面積は約29万平方メートル。昭和62年に完成した大崎ニューシティに続く、東口の再開発だった。",
        "year": 1999,
        "yearEnd": null,
        "yearText": "平成11年（1999年）2月10日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "大崎駅東口第4地区のまちづくりガイドラインは、写真の説明で、ゲートシティ大崎を平成10年とする。建物の竣工は平成11年1月なので、年度で記したものと思われる。",
            "ref": "sgw-osaki-higashi4-guideline",
            "locator": "空中写真（昭和63年・平成26年撮影）の説明文"
          }
        ],
        "relatedEvents": [
          "ev-1987-osaki-new-city",
          "ev-1982-osaki-fukutoshin",
          "ev-2007-art-village-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "gatecity-osaki-gaiyo",
            "locator": "「開発概要」「都市デザイン」「建物概要」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2007-art-village-osaki",
        "name": "大崎駅東口第3地区の再開発で、アートヴィレッジ大崎が完成する",
        "summary": "平成19年1月、大崎一丁目の約2.5ヘクタールで、オフィスと店舗、住宅からなるアートヴィレッジ大崎が完成した。",
        "description": "大崎駅東口第3地区の再開発組合が、平成16年8月に着工した。大崎駅の周辺は平成14年に都市再生緊急整備地域に指定されていて、平成19年8月には西口でThinkPark Towerも完成した。",
        "year": 2007,
        "yearEnd": null,
        "yearText": "平成19年（2007年）1月",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "大崎駅東口第4地区のまちづくりガイドラインは、写真の説明で、アートヴィレッジ大崎を平成18年とする。平成19年1月の竣工を、年度で記したものと思われる。",
            "ref": "sgw-osaki-higashi4-guideline",
            "locator": "空中写真（昭和63年・平成26年撮影）の説明文"
          }
        ],
        "relatedEvents": [
          "ev-1999-gate-city-osaki",
          "ev-2002-osaki-toshi-saisei",
          "ev-2007-thinkpark-tower"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "naikakufu-osaki-profile",
            "locator": "「2.主要プロジェクト」大崎駅東口第3地区・大崎駅西口E東地区"
          },
          {
            "ref": "naikakufu-osaki-profile",
            "locator": "「地域指定・地域整備方針の変遷」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2009-osaki-west-city-towers",
        "name": "大崎駅の西口で、大崎ウエストシティタワーズが完成する",
        "summary": "平成21年9月、大崎二丁目の約1.8ヘクタールの再開発で、共同住宅とオフィス、店舗、保育所などからなる大崎ウエストシティタワーズが完成した。",
        "description": "西口の中地区の再開発組合が、平成18年12月に着工した。西口では続いて、平成23年3月にソニーのNBF大崎ビル、平成26年1月に南地区の大崎ウィズシティが完成した。",
        "year": 2009,
        "yearEnd": null,
        "yearText": "平成21年（2009年）9月",
        "era": "heisei-reiwa",
        "areas": [
          "osaki"
        ],
        "categories": [
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2007-thinkpark-tower",
          "ev-2002-osaki-toshi-saisei",
          "ev-2015-park-city-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "naikakufu-osaki-profile",
            "locator": "「2.主要プロジェクト」大崎駅西口中地区・大崎駅西口C地区・大崎駅西口南地区"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2015-park-city-osaki",
        "name": "北品川五丁目の約3.6ヘクタールの再開発で、パークシティ大崎が完成する",
        "summary": "平成27年9月、北品川五丁目第1地区の再開発の建物が竣工した。約3.6ヘクタールに、住宅、オフィス、店舗、公益施設などが建った。",
        "description": "都市計画は平成19年8月に決まり、平成24年4月に着工した。近くの東五反田二丁目でも、平成22年6月に東京サザンガーデンが、平成23年12月に東洋製罐の大崎フォレストビルディングが完成している。",
        "year": 2015,
        "yearEnd": null,
        "yearText": "平成27年（2015年）9月",
        "era": "heisei-reiwa",
        "areas": [
          "shinagawa",
          "osaki"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2002-osaki-toshi-saisei",
          "ev-2009-osaki-west-city-towers",
          "ev-2000-toyo-seikan-tokyo-kojo-heisa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "naikakufu-osaki-profile",
            "locator": "「2.主要プロジェクト」北品川五丁目第1地区・東五反田二丁目第2地区・東五反田（B地区）"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2017-meguro-ekimae-saikaihatsu",
        "name": "目黒駅の東側で、都有地を核にした再開発の建物が完成する",
        "summary": "平成29年11月、上大崎二丁目と三丁目の約2.3ヘクタールで進められた、目黒駅前地区の再開発の建物が完成した。",
        "description": "地区の大半は、使われていない都有地だった。都市計画は平成22年12月に決まり、平成26年8月に着工した。住宅約940戸のほか、商業と業務の施設が入る。",
        "year": 2017,
        "yearEnd": null,
        "yearText": "平成29年（2017年）11月",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1885-shinagawa-akabane-meguro-eki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-meguro-ekimae-saikaihatsu",
            "locator": "「概要」「計画内容」「主な経過及び予定」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2018-nishishinagawa-saikaihatsu",
        "name": "西品川一丁目の約3.9ヘクタールの再開発で、建物の工事が終わる",
        "summary": "平成30年7月10日、西品川一丁目地区の再開発で、住宅などの街区の工事完了が公告された。オフィスなどの街区は同じ年の1月29日に公告されていて、これで2つの街区の工事が終わった。",
        "description": "大きな低利用の土地の転換に、まわりの木造の密集市街地の整備をあわせた事業で、地域の防災活動にも使うオープンスペースや、都市計画道路の拡幅が盛り込まれた。平成21年12月に準備組合ができ、平成27年7月に着工した。",
        "year": 2018,
        "yearEnd": null,
        "yearText": "平成30年（2018年）7月10日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-2002-osaki-toshi-saisei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-nishishinagawa-1",
            "locator": "「1 計画の概要」「4 事業計画の概要」「5 経緯」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-2019-musashikoyama-palm-ekimae",
        "name": "武蔵小山の駅前で、木造の密集地の再開発の建物が完成する",
        "summary": "令和元年12月、小山三丁目の武蔵小山パルム駅前地区で、再開発の建物が完成した。約0.9ヘクタールに、住宅624戸と店舗などが入る。",
        "description": "老朽化した木造の建物が密集し、防災の面で課題のある一帯だった。都市計画は平成25年3月に決まり、平成28年3月に着工した。駅のまわりの交通の便がよくなり、基盤の整備も進んだことが、事業の背景に挙げられている。",
        "year": 2019,
        "yearEnd": null,
        "yearText": "令和元年（2019年）12月",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2006-meguro-sen-rittai",
          "ev-1956-musashikoyama-arcade"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-musashikoyama-palm",
            "locator": "「概要」「計画内容」「主な経過及び予定」"
          }
        ],
        "verifiedAt": "2026-12-15"
      },
      {
        "id": "ev-1761-minatoya-tatami",
        "name": "品川宿に、畳屋の「湊屋」が店を開く",
        "summary": "宝暦11年、いまの北品川二丁目で「湊屋」という畳屋が商売を始めた。明治からは加藤畳店と名乗り、区が平成30年（2018年）に出した冊子の時点で14代目が続けていた。",
        "description": "もらい火で何度も店が全焼し、そのたびに建て直したという。南品川にも安永8年（1779年）創業の畳屋があり、こちらの初代は伊豆の下田から船で品川に来て修業した人で、仙台藩の下屋敷のお抱え職人だったと家に伝わる。",
        "year": 1761,
        "yearEnd": null,
        "yearText": "宝暦11年（1761年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1658-sendai-date-shimoyashiki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "22頁「有限会社加藤畳店」"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "23頁「有限会社畳松岡」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1838-kizami-tabako",
        "name": "南品川に残る老舗のたばこ店が、刻みたばこを作って売る商売を始める",
        "summary": "天保9年、のちに南品川で続いていくたばこ店が商売を始めた。葉を仕入れ、職人が刻みたばこに仕上げて売っていた。",
        "description": "明治になって仕入れと販売の許しを受けたときの、「煙草仕入鑑札」と「煙草出売鑑札」の木札が店に残る。戦争中は、空襲の火が燃え広がるのを防ぐための強制疎開で店と住まいを取り壊され、戦後すぐに先代が土地を買って店を再開した。出典には、創業したときの店の場所は書かれていない。",
        "year": 1838,
        "yearEnd": null,
        "yearText": "天保9年（1838年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1944-kyosei-tatemono-sokai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "24頁「山崎商店」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1849-masuoken",
        "name": "品川宿の江戸寄りの端に、菓子の店「桝翁軒」が開く",
        "summary": "嘉永2年、品川宿のなかでも江戸に近い端で「桝翁軒」が商売を始めた。茶店として、長く花柳界を得意先にしていたという。",
        "description": "空襲で店と住まいが焼けたが、戦地から戻った5代目が建て直した。",
        "year": 1849,
        "yearEnd": null,
        "yearText": "嘉永2年（1849年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "25頁「桝翁軒」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1865-maruya-hakimono",
        "name": "北品川に、遊郭を得意先とする履物店「丸屋」が開く",
        "summary": "慶応元年、立会川で履物屋をしていた本家から分かれて、「丸屋」が北品川に店を構えた。昭和33年（1958年）に「赤線」が廃止されるまで、品川の遊郭が代々の得意先だった。",
        "description": "区が平成30年（2018年）に出した冊子で、5代目の店主は、子どものころは店の前の通りを渡れないほどの人出があり、履物屋も10軒ほどあったと話している。冊子の時点で残っていたのはこの店だけだった。",
        "year": 1865,
        "yearEnd": null,
        "yearText": "慶応元年（1865年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1873-kashizashiki-kisoku",
          "ev-1916-shogi-harimise-haishi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "27頁「丸屋履物店」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1882-yutakacho-kamisuki",
        "name": "いまの豊町で、岡島幸次郎が紙すきを始める",
        "summary": "明治15年、岡島幸次郎が、いまの豊町で和紙を作る仕事を始めた。",
        "description": "家業はしばらく和紙作りを続けたあと、戦後に大崎広小路で文具の卸と小売の店になった。当時、店の周りには東京通信工業（いまのソニー）など、いくつもの大きな会社が社屋を構えていて、その社員が使う文具や事務用品の注文が増えていったという。",
        "year": 1882,
        "yearEnd": null,
        "yearText": "明治15年（1882年）",
        "era": "meiji",
        "areas": ["ebara"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "28頁「株式会社オカジマ」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1895-akioka-senbei",
        "name": "北品川に、海苔を巻いた「品川巻」を売るせんべいの店が開く",
        "summary": "明治28年、秋岡松蔵が北品川でせんべいの店を始めた。海苔の漁師から仕入れた海苔を棒の形のあられに巻き、「品川巻」として売り出した。",
        "description": "当時の品川一帯は海苔の名産地だった。戦中から戦後にかけては米が手に入らず店を休んだが、米が出回るようになると再開した。大正元年（1912年）には、同じ北品川に、品川の海苔を作って料亭や寿司屋に納める店もできている。",
        "year": 1895,
        "yearEnd": null,
        "yearText": "明治28年（1895年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1883-nori-ishoku",
          "ev-1962-gyogyoken-hoki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "33頁「せんべい処あきおか」"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "37頁「品川屋海苔店」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1960-minamishinagawa-supermarket",
        "name": "南品川の酒屋が、スーパーマーケットに変わる",
        "summary": "昭和35年、天妙国寺の門前で代々続いてきた酒屋「平野屋」が、当時はまだ珍しかったスーパーマーケットの形に店を変えた。",
        "description": "戦後のこのあたりには海外向けの豆電球を作る工場が並び、それぞれ100人以上が働いていた。店は工場を相手に酒や乾物を売っていたが、工場が減って商売の形を変える必要があったという。店の始まりは寛政12年（1800年）とされる。",
        "year": 1960,
        "yearEnd": null,
        "yearText": "昭和35年（1960年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1946-xmas-bulb-yushutsu",
          "ev-1971-xmas-bulb-decline"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "23頁「株式会社平野屋堀江商店」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1910-takigen-osakimachi",
        "name": "大崎町に、鍋や釜を売る瀧源商店が開く",
        "summary": "明治43年3月18日、荏原郡大崎町325番地に、鍋や釜を売る瀧源商店（いまのタキゲン製造）が開いた。",
        "description": "昭和20年（1945年）の戦災で営業所と工場を失い、翌年、いまの西五反田一丁目で再開した。戦後の五反田の周りには、配電盤や分電盤の箱を作る業者が多くいた。店は、その箱の取っ手の形や材質がメーカーごとにばらばらなことに目をつけ、産業用の金具を扱う会社になっていった。",
        "year": 1910,
        "yearEnd": null,
        "yearText": "明治43年（1910年）3月18日",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "takigen-gaiyo",
            "locator": "「会社概要」創立・沿革1910年・1945年・1946年の項"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "12頁「タキゲン製造株式会社」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1916-kogyo-seisakusho",
        "name": "大崎電気工業の前身、弘業製作所が、いまの品川区で創業する",
        "summary": "大正5年8月、電気器具を作る弘業製作所が、いまの品川区で創業した。",
        "description": "昭和16年（1941年）4月に大崎工業を合併し、社名を大崎電気工業に改めた。戦災で焼けた工場を戦後に建て直し、昭和24年（1949年）に最初の電力量計を作った。出典には、創業した場所の町名までは書かれていない。",
        "year": 1916,
        "yearEnd": null,
        "yearText": "大正5年（1916年）8月",
        "era": "taisho",
        "areas": ["ward"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "osaki-denki-enkaku",
            "locator": "「大崎電気グループの歴史」1916年・1941年の項"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "13頁「大崎電気工業株式会社」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1920-toyo-seikan-tokyo-kojo",
        "name": "東洋製罐が、いまの東五反田に東京工場を設ける",
        "summary": "大正9年、缶詰の缶を作る東洋製罐が、いまの東五反田に東京工場を設けた。会社が大阪で生まれてから3年後のことだった。",
        "description": "ぶりきに印刷する大きな機械を入れて缶作りを広げ、関東大震災のあとは、缶詰のほかに美術缶などの注文も増えて工場を建て増した。戦後しばらくは物が足りず、紙の缶を作っていた。昭和42年（1967年）には美術缶の専門工場になった。",
        "year": 1920,
        "yearEnd": null,
        "yearText": "大正9年（1920年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-2000-toyo-seikan-tokyo-kojo-heisa"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tskg-enkaku",
            "locator": "「沿革」1917年・1920年の項"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "16頁「東洋製罐グループホールディングス株式会社」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1931-ishikawa-shiki-togoshi",
        "name": "西洋料理に使う紙の器を作る石川商店が、戸越に工場を移す",
        "summary": "昭和6年、西洋料理に添える紙の器を作る石川商店（いまの泰正）が、戸越に工場を移した。",
        "description": "石川禮興が明治24年（1891年）に、西洋料理店「築地精養軒」の創業者・北村重威の指導を受けて始めた仕事だった。昭和20年（1945年）の空襲で工場が全焼していったん解散したが、2年後、3代目が焼け跡から機械を掘り出し、直して再開した。",
        "year": 1931,
        "yearEnd": null,
        "yearText": "昭和6年（1931年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "31頁「株式会社泰正」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1933-nikon-oi-1gokan",
        "name": "日本光学の大井の工場に、4階建ての1号館が完成する",
        "summary": "昭和8年、日本光学工業（いまのニコン）の大井の工場に、4階建ての1号館が完成した。のちに101号館と呼ばれ、平成29年（2017年）に解体された。",
        "description": "昭和23年（1948年）に発売された小型カメラ「ニコンⅠ型」や、昭和34年（1959年）の一眼レフカメラ「ニコンF」は、この建物で作られた。大井町駅から工場までの約1キロメートルの道は、通勤する社員が多く、いつしか「光学通り」と呼ばれるようになった。",
        "year": 1933,
        "yearEnd": null,
        "yearText": "昭和8年（1933年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "industry",
          "building",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-nikon-oi",
          "ev-1930-nikon-oi-expand",
          "ev-2024-nikon-honsha-nishioi",
          "ev-1933-nikon-honten-oi",
          "ev-1964-nikon-belgium-oh"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "15頁「株式会社ニコン」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1934-mitsumura-osaki",
        "name": "光村原色版印刷所が、大崎に社屋と工場を建てて移る",
        "summary": "昭和9年、美術印刷で知られた光村原色版印刷所（いまの光村印刷）が、大崎に写真スタジオ、印刷工場、社屋を建てて移ってきた。",
        "description": "明治34年（1901年）に光村利藻が神戸で始めた会社がもとで、大正3年（1914年）に東京の神田神保町で印刷所を開いていた。昭和24年（1949年）には、教科書を出すために光村図書出版を設立した。いまの本社のビルは平成8年（1996年）に完成した。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1932-dnp-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "mitsumura-enkaku",
            "locator": "「沿革」1901年・1914年・1928年・1934年・1949年の項"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "10頁「光村印刷株式会社」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2000-toyo-seikan-tokyo-kojo-heisa",
        "name": "東洋製罐の東京工場が閉じ、東五反田での80年の缶作りが終わる",
        "summary": "平成12年、東洋製罐の東京工場が横浜工場に統合されて閉じた。大正9年（1920年）から続いた東五反田の工場だった。",
        "description": "跡地には平成23年（2011年）に大崎フォレストビルディングが完成し、会社は翌年、本社をここへ移した。1階には、容器と包装の歴史を見せる容器文化ミュージアムがある（平成30年・2018年の時点）。",
        "year": 2000,
        "yearEnd": null,
        "yearText": "平成12年（2000年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1920-toyo-seikan-tokyo-kojo",
          "ev-2015-park-city-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tskg-enkaku",
            "locator": "「沿革」2000年・2011年・2012年の項"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "16頁「東洋製罐グループホールディングス株式会社」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1925-ikeda-kikunae-tei",
        "name": "うま味を発見した化学者の池田菊苗が、いまの豊町に鉄筋コンクリートの家を建てる",
        "summary": "大正14年、昆布のだしから「うま味」のもとを見つけた化学者・池田菊苗の、住まいを兼ねた研究室が、いまの豊町に建てられた。木造の家がまだ多かった時代の、鉄筋コンクリートの家だった。",
        "description": "学校の説明によれば、池田は東京帝国大学の教授で、明治40年（1907年）に昆布の煮汁からグルタミン酸ナトリウムを取り出した。これはのちに「味の素」の名で売り出されている。建物は戦災を免れ、戦後は音楽学校の校舎になった。いまも品川学藝高等学校の1号館として、レッスン室や小ホールに使われている。",
        "year": 1925,
        "yearEnd": null,
        "yearText": "大正14年（1925年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "building",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1947-nihon-ongaku-gakko"],
        "relatedPeople": ["pe-ikeda-kikunae"],
        "sources": [
          {
            "ref": "shinagawa-gakugei-annai",
            "locator": "「1号館の歴史」"
          },
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "20頁「学校法人三浦学園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1947-nihon-ongaku-gakko",
        "name": "明治生まれの音楽学校、日本音楽学校が、豊町に校舎を移す",
        "summary": "昭和22年、日本音楽学校が校舎を豊町に移した。明治36年（1903年）に山田源一郎が神田に開いた音楽遊戯協会に始まり、学園は日本で最初の私立の音楽学校だったとしている。",
        "description": "戦争中、中野にあった校舎が陸軍に接収されることになり、大森高等音楽院の院長だった三浦泰が学校を引き継いだ。豊町では昭和24年（1949年）に附属幼稚園を、昭和25年（1950年）に日本音楽高等学校を開いた。高校は令和5年（2023年）に品川学藝高等学校と名を改め、男女共学になった。",
        "year": 1947,
        "yearEnd": null,
        "yearText": "昭和22年（1947年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1925-ikeda-kikunae-tei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "20頁「学校法人三浦学園」"
          },
          {
            "ref": "miura-gakuen-ayumi",
            "locator": "「学校法人 三浦学園のあゆみ」明治36年・昭和24年・昭和25年の項"
          },
          {
            "ref": "shinagawa-gakugei-annai",
            "locator": "「沿革」2023年の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1973-oi-seiso-kojo",
        "name": "いまの八潮一丁目に、大井清掃工場が開く（いまの品川清掃工場）",
        "summary": "昭和48年9月、いまの八潮一丁目に、ごみを燃やして処理する清掃工場が開いた。平成18年（2006年）に設備を造り替え、いまの品川清掃工場になっている。",
        "description": "東京都が行っていた清掃事業は平成12年（2000年）4月に23区へ移され、工場は23区がつくる東京二十三区清掃一部事務組合に引き継がれた。平成13年（2001年）3月に、設備を入れ替えるため運転を止めた。",
        "year": 1973,
        "yearEnd": null,
        "yearText": "昭和48年（1973年）9月",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1924-osaki-jinkai-shokyakujo",
          "ev-1983-yashio-chiiki-netsu",
          "ev-2000-seiso-jigyo-ikan",
          "ev-2006-shinagawa-seiso-kojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seiso-shinagawa-kankyo-2025",
            "locator": "「はじめに」"
          },
          {
            "ref": "seiso-ichikumi-jigyogaiyo-r8",
            "locator": "表Ⅵ－５「東京二十三区清掃一部事務組合事業史年表」114〜115頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1983-yashio-chiiki-netsu",
        "name": "清掃工場でごみを燃やした熱が、八潮団地の冷暖房に使われ始める",
        "summary": "昭和58年度、大井清掃工場（いまの品川清掃工場）が、ごみを燃やしたときに出る熱を、八潮団地の地域冷暖房を営む東京熱供給に売り始めた。",
        "description": "清掃工場の熱を有償で送る取り組みは、光が丘の団地に送る取り組みとあわせて、この年度に始まった。品川清掃工場の熱の供給は、令和8年（2026年）4月の時点でも続いている。",
        "year": 1983,
        "yearEnd": null,
        "yearText": "昭和58年度（1983年度）",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1973-oi-seiso-kojo",
          "ev-1983-yashio-parktown-nyukyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seiso-ichikumi-jigyogaiyo-r8",
            "locator": "「ごみ焼却熱の有効利用」エ 熱供給、表Ⅲ－20"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2006-shinagawa-seiso-kojo",
        "name": "大井清掃工場の設備が造り替えられ、品川清掃工場として完成する",
        "summary": "平成18年3月、八潮の大井清掃工場の設備を造り替える工事が終わり、品川清掃工場として完成した。1日に300トンを燃やせる炉を2つ備え、その熱で発電もする。",
        "description": "工事は平成14年（2002年）9月に始まり、建設費は275億円だった。完成した年の7月には、プラスチックのごみを燃やして熱を使うために試しに集めたごみの受け入れが、この工場で始まった。",
        "year": 2006,
        "yearEnd": null,
        "yearText": "平成18年（2006年）3月",
        "era": "heisei-reiwa",
        "areas": ["yashio"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1973-oi-seiso-kojo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "seiso-shinagawa-gaiyo",
            "locator": "「概要」の表"
          },
          {
            "ref": "seiso-ichikumi-jigyogaiyo-r8",
            "locator": "表Ⅵ－５「東京二十三区清掃一部事務組合事業史年表」114〜115頁"
          },
          {
            "ref": "tokyo-assess-shinagawa-seiso",
            "locator": "「対象事業」「工事完了届」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1995-musashikoyama-kasai",
        "name": "武蔵小山商店街で火災が起きる",
        "summary": "平成7年3月、武蔵小山商店街で火災が起きた。",
        "description": "小山三丁目の時計と眼鏡の店は、延焼は免れたものの、消火の放水で水浸しになった。商店街の人たちが商品を運び出すのを手伝い、店はその年のうちに再開できたという。出典はこの店の話を伝えるもので、火災の全体の規模は書かれていない。",
        "year": 1995,
        "yearEnd": null,
        "yearText": "平成7年（1995年）3月",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1956-musashikoyama-arcade"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "36頁「株式会社東京堂」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2015-eizoku-jigyosho-kensho",
        "name": "区が、100年以上続く事業所をたたえる制度を始める",
        "summary": "平成27年度、区は、創業から100年以上たち、区内で70年以上続いている事業所の顕彰を始めた。最初の年は22の事業所を選び、平成28年（2016年）2月24日に式典を開いた。",
        "description": "平成29年度までの3年間に59の事業所が選ばれた。創業した時代は、江戸時代が13、明治時代が29、大正時代が17だった。区は平成30年（2018年）1月、59の事業所の歩みをまとめた冊子『しながわ百年力』を出した。",
        "year": 2015,
        "yearEnd": null,
        "yearText": "平成27年度（2015年度）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-hyakunenryoku",
            "locator": "2頁「『しながわ百年力』発行にあたって」、3頁「品川区永年継続事業所顕彰事業とは」、4頁「ダイジェスト」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1932-gongenyama-koen",
        "name": "北品川の権現山公園と八ツ山公園が開設される",
        "summary": "区の公園の台帳『しながわの公園』（令和6年度）に載る区立公園のうち、開設の日がいちばん古いのは、北品川の権現山公園と八ツ山公園である。どちらも昭和7年10月1日で、品川・大崎・大井の3町が品川区になった日にあたる。",
        "description": "権現山公園は、江戸時代に桜の名所だった御殿山に連なる高台にある、細長い公園である。八ツ山公園は港区との境の近くにある。区ができる前から公園として使われていたのかどうかは、台帳からは分からない。",
        "year": 1932,
        "yearEnd": null,
        "yearText": "昭和7年（1932年）10月1日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1932-shinagawa-ebara-ku-setchi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "6頁 1番「権現山公園」、2番「八ツ山公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1941-higashishinagawa-koen",
        "name": "東品川公園と中延公園（いまの荏原南公園）が、戦時中に開設される",
        "summary": "太平洋戦争が始まって間もない昭和16年12月20日に東品川公園が、昭和18年3月30日に中延公園が開設された。中延公園は、いまの荏原6丁目にある荏原南公園の、もとの名前である。",
        "description": "令和6年の台帳では、東品川公園は約9,000平方メートルで、弓道場とテニスコートがあり、交通公園の役割も持つ。荏原南公園は約3,300平方メートルある。",
        "year": 1941,
        "yearEnd": 1943,
        "yearText": "昭和16年（1941年）12月20日〜昭和18年（1943年）3月30日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1934-untenshu-shikenjo-samezu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "6頁 6番「東品川公園」、7番「荏原南公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1952-oi-suijin-koen",
        "name": "東海道線沿いに、大井水神公園が開設される",
        "summary": "昭和27年4月22日、南大井の東海道線沿いに大井水神公園が開設された。細長い公園で、道路によって3つの区域に分かれている。",
        "description": "令和6年の台帳で、広さは約1万2,900平方メートル。大森駅寄りの区域には、水神にちなんだ龍の形の遊具がある。",
        "year": 1952,
        "yearEnd": null,
        "yearText": "昭和27年（1952年）4月22日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "7頁 10番「大井水神公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1953-tennozu-koen",
        "name": "東品川に、天王洲公園が開設される",
        "summary": "昭和28年10月30日、東品川2丁目に天王洲公園が開設された。",
        "description": "令和6年の台帳で、広さは約3万平方メートル。野球やサッカーができる人工芝の広場が大部分を占め、再開発された天王洲の端に位置する。",
        "year": 1953,
        "yearEnd": null,
        "yearText": "昭和28年（1953年）10月30日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1985-tennozu-kyogikai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "7頁 11番「天王洲公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1955-koyamadai-koen",
        "name": "小山台に、荏原公園（いまの小山台公園）が開設される",
        "summary": "昭和30年10月15日、小山台2丁目に荏原公園が開設された。いまの小山台公園である。",
        "description": "高低差のある3つの部分からなり、令和6年の台帳で、広さは約4,300平方メートル。名前が変わった時期は、台帳に書かれていない。",
        "year": 1955,
        "yearEnd": null,
        "yearText": "昭和30年（1955年）10月15日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "7頁 13番「小山台公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1964-samezu-undo-koen",
        "name": "東大井に、鮫洲運動公園・大井公園・東大井公園が続けて開設される",
        "summary": "昭和39年10月5日に鮫洲運動公園、昭和40年4月1日に大井公園、昭和41年4月1日に東大井公園が、いずれも東大井に開設された。",
        "description": "令和6年の台帳で、広さは鮫洲運動公園が約1万4,200平方メートル、大井公園が約9,100平方メートル、東大井公園が約4,700平方メートル。大井公園は、急な坂をはさんで南北に分かれている。",
        "year": 1964,
        "yearEnd": 1966,
        "yearText": "昭和39年（1964年）10月5日〜昭和41年（1966年）4月1日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "8頁 17番「鮫洲運動公園」、18番「大井公園」、19番「東大井公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1969-koen-6kasho",
        "name": "区内の6か所で、公園が同じ日に開設される",
        "summary": "昭和44年3月31日、荏原中央公園、東品川の東海公園、北品川の品海公園と北品川公園、西大井の金子山公園、南大井の鈴ヶ森道路公園が、同じ日に開設された。",
        "description": "区の台帳には、昭和40年代（昭和40〜49年）に開設された公園が、のちに廃止されたものも含めて45か所載っている。児童遊園は別に数えられている。鈴ヶ森道路公園は、平成7年（1995年）に児童遊園に変わった。金子山公園は、平成10年（1998年）3月まで西大井公園という名前だった。",
        "year": 1969,
        "yearEnd": null,
        "yearText": "昭和44年（1969年）3月31日",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi",
          "ebara"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "9頁 25番「鈴ヶ森道路公園」〜30番「金子山公園」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "8〜13頁 18番「大井公園」〜62番「西八丁公園」の開設年月日"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1970-kodomo-no-mori",
        "name": "北品川に、のちに「かいじゅう公園」と呼ばれる子供の森公園が開設される",
        "summary": "昭和45年3月25日、北品川3丁目に子供の森公園が開設された。",
        "description": "令和6年の台帳によると、子ども専用の野球場と、恐竜の森をテーマにした遊び場があり、動物の像も含めて8基の恐竜の像が置かれている。通称は「かいじゅう公園」。像がいつ置かれたのかは、台帳に書かれていない。",
        "year": 1970,
        "yearEnd": null,
        "yearText": "昭和45年（1970年）3月25日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "9頁 32番「子供の森公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1973-tachiaigawa-jido-yuen",
        "name": "暗渠になった立会川の上に、細長い児童遊園が続けて開設される",
        "summary": "昭和48年10月19日、大井町駅の西口から立会道路に沿って続く、大井町緑地児童遊園が開設された。翌年の2月から3月には、旗の台の3か所に立会川児童遊園が開設された。どれも立会川の上を使っている。",
        "description": "旗の台の3か所は、中原街道から大井町線の荏原町駅まで、川の道筋をたどるように並んでいる。池上線と清水橋の間の1か所は、蛙の像があり「カエル公園」とも呼ばれる。",
        "year": 1973,
        "yearEnd": 1974,
        "yearText": "昭和48年（1973年）10月19日〜昭和49年（1974年）3月30日",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": [
          "life",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1969-tachiaigawa-ankyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "32頁 44番「大井町緑地児童遊園」、46〜48番「立会川児童遊園」"
          },
          {
            "ref": "tokyo-tachiaigawa-seibi-2015",
            "locator": "第2章第1節「洪水対策」11頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1974-shiokaze-koen",
        "name": "いまの東八潮に、のちの潮風公園となる都立公園が開園する",
        "summary": "昭和49年6月1日、いまの東八潮に、都立の十三号地公園が開設された。平成5年（1993年）5月の都の告示で、潮風公園という名前になった。",
        "description": "開設されたころ、この土地はまだ品川区ではなかった。区史の地名辞典によれば、13号埋立地の一部が品川区へ帰属したのは、昭和57年（1982年）10月15日である。令和6年の台帳で、広さは約15万4,500平方メートルある。",
        "year": 1974,
        "yearEnd": null,
        "yearText": "昭和49年（1974年）6月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["life"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区の公園の台帳『しながわの公園』は、潮風公園（旧十三号地公園）が、昭和58年（1983年）6月1日付の告示により品川区に所在するとしている。区史の地名辞典が伝える、土地が品川区へ帰属した日（昭和57年10月15日）より後である。帰属とは別の手続きの告示なのかどうかは、確かめられていない。",
            "ref": "sgw-koen-daicho-r06",
            "locator": "47頁 1番「潮風公園」"
          }
        ],
        "relatedEvents": ["ev-1982-higashi-yashio-kizoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "47頁 1番「潮風公園」"
          },
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔東八潮〕100頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1977-bosai-katsudo-hiroba",
        "name": "西五反田三丁目に、防災活動広場が開設される",
        "summary": "昭和52年、西五反田3丁目に防災活動広場が開設された。区の台帳で、開設の年がいちばん古い防災活動広場である。昭和54年（1979年）3月には、西五反田5丁目と荏原3丁目にも開設された。",
        "description": "台帳には、平成4年（1992年）2月までに防災活動広場として開設された19か所が載っている。19か所はどれも、平成5年（1993年）4月1日に特定児童遊園として開設されたことになっている。多くの広場には、ポンプや消火器の格納庫と、防災の資機材の倉庫がある。西五反田3丁目の広場は、平成15年（2003年）に廃止された。",
        "year": 1977,
        "yearEnd": null,
        "yearText": "昭和52年（1977年）",
        "era": "showa-post",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "38〜40頁 「防災広場」1番〜19番"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1979-yashio-kita-koen",
        "name": "八潮1丁目に、都の海上公園として八潮北公園が開園する",
        "summary": "昭和54年4月1日、東京都の海上公園として八潮北公園が開設された。平成10年（1998年）10月30日に都から区へ移され、11月1日から区立の公園になった。",
        "description": "令和6年の台帳で、広さは約2万2,200平方メートル。スケートボード場、テニスコート、フットサルコート、野球場がある。",
        "year": 1979,
        "yearEnd": null,
        "yearText": "昭和54年（1979年）4月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1975-keihin-unga-ryokudo",
          "ev-1978-oi-chuo-kaihin-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "21頁 126番「八潮北公園」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "48頁 8番「八潮北公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1980-nishioi-hiroba-koen",
        "name": "西大井に、西大井広場公園が開設される",
        "summary": "昭和55年3月31日、西大井1丁目と二葉2丁目に、西大井広場公園が開設された。立会道路をはさんで南北に分かれている。",
        "description": "南側は大部分が広場で、北側は緑道のように整備されている。昭和61年（1986年）に3,125平方メートルが加わり、令和6年の台帳で、広さは約1万3,500平方メートルある。",
        "year": 1980,
        "yearEnd": null,
        "yearText": "昭和55年（1980年）3月31日",
        "era": "showa-post",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "16頁 83番「西大井広場公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1984-yashio-koen",
        "name": "八潮に、八潮公園が開設される",
        "summary": "昭和59年4月1日、八潮5丁目に八潮公園が開設された。昭和61年（1986年）4月1日には、八潮団地の南の端にしおじ公園が開設された。",
        "description": "令和6年の台帳で、広さは八潮公園が約2万4,900平方メートル、しおじ公園が約1万200平方メートル。しおじ公園は道路で東西に分かれ、歩道橋で結ばれている。",
        "year": 1984,
        "yearEnd": null,
        "yearText": "昭和59年（1984年）4月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1983-yashio-parktown-nyukyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "17頁 94番「八潮公園」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "18頁 98番「しおじ公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1984-nishioi-ryokuchi-koen",
        "name": "伊藤博文の墓所の一部が、西大井緑地公園になる",
        "summary": "昭和59年3月10日、西大井6丁目に西大井緑地公園が開設された。伊藤博文の墓所の一部を整備した公園である。",
        "description": "令和6年の台帳で、広さは約600平方メートル。高い木に囲まれている。",
        "year": 1984,
        "yearEnd": null,
        "yearText": "昭和59年（1984年）3月10日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1909-ito-death"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "17頁 93番「西大井緑地公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1990-ikegami-line-ue-koen",
        "name": "掘割になった池上線にふたをかけ、その上に4つの公園が開設される",
        "summary": "平成2年11月1日、東急池上線の線路の上に、平塚たけのこ公園、東中はなみずき公園、延山くすのき公園、西中お日さま公園が開設された。地面を掘り下げた線路にふたをかけ、その上を公園にしたものである。",
        "description": "4つの公園は、平塚1丁目から旗の台駅の北側まで、線路に沿って細長く並ぶ。土地はどれも東急電鉄が持っている（令和6年の台帳による）。「平塚たけのこ公園」の名は、大正のころまでこの地域が筍の産地だったことによる。",
        "year": 1990,
        "yearEnd": null,
        "yearText": "平成2年（1990年）11月1日",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "life",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1921-ikegami-line-opens",
          "ev-1789-mosochiku",
          "ev-1989-ikegami-line-rittai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "18〜19頁 103番「平塚たけのこ公園」〜106番「西中お日さま公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1994-asahi-koen",
        "name": "小山に、品川用水のまわりの風景をテーマにしたあさひ公園が開設される",
        "summary": "平成6年10月28日、小山2丁目にあさひ公園が開設された。昔の品川用水のまわりの風景の再現をテーマにした公園である。",
        "description": "用水路を模した流れに石の橋をかけ、水車をイメージした像も置かれている。",
        "year": 1994,
        "yearEnd": null,
        "yearText": "平成6年（1994年）10月28日",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1667-shinagawa-yosui-kaisetsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "20頁 120番「あさひ公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1996-higashishinagawa-kaijo-koen",
        "name": "目黒川の河口に、東品川海上公園が開設される",
        "summary": "平成8年4月1日、目黒川が天王洲南運河に注ぐ河口に、東品川海上公園が開設された。運河沿いに板張りの遊歩道がある。",
        "description": "平成9年（1997年）から令和3年（2021年）にかけて何度も区域が広げられた。令和6年の台帳で、広さは約2万2,100平方メートルある。",
        "year": 1996,
        "yearEnd": null,
        "yearText": "平成8年（1996年）4月1日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "water"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2006-higashishinagawa-pump"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "21頁 124番「東品川海上公園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2009-bunko-no-mori",
        "name": "国文学研究資料館の跡地に公園が開設され、のちに「文庫の森」と名づけられる",
        "summary": "平成21年4月24日、豊町1丁目の国文学研究資料館の跡地に、公園が開設された。初めは「国文学研究資料館跡地公園」という仮の名前だったが、平成25年（2013年）2月に区域を広げ、「文庫の森」に改めた。",
        "description": "令和6年の台帳で、広さは約1万4,700平方メートル。もとからある池や木を生かしている。戸越公園と同じく、熊本藩の下屋敷の跡の一部にあたり、都市計画では戸越公園と一体の公園とされている。",
        "year": 2009,
        "yearEnd": null,
        "yearText": "平成21年（2009年）4月24日",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "life",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2008-kokubunken-tachikawa"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "23頁 143番「文庫の森」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2009-meguro-sen-ryokudo",
        "name": "地下に移った目黒線の跡に、不動前緑道・武蔵小山緑道・西小山緑道ができる",
        "summary": "平成21年5月1日に不動前緑道と武蔵小山緑道が、9月25日に西小山緑道が開設された。東急目黒線が地下に移ったあとの、線路の上の土地を使っている。",
        "description": "3つを合わせた広さは約1万平方メートルで、台帳では児童遊園として数えられている。武蔵小山緑道には、鉄道の敷地だったことを示す、電車の形を思わせる日よけの棚がある。",
        "year": 2009,
        "yearEnd": null,
        "yearText": "平成21年（2009年）5月1日〜9月25日",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": [
          "life",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2006-meguro-sen-rittai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "36頁 78番「不動前緑道」〜80番「西小山緑道」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1963-shutoko-haneda-sen",
        "name": "首都高速1号羽田線が、東品川と鮫洲の海沿いを通る",
        "summary": "昭和38年、首都高速1号羽田線のうち、長さ1,200メートルの東品川桟橋と、460メートルの鮫洲埋立部が使われ始めた。東品川では海の上に桟橋を、鮫洲では埋立てをして道路を通した。",
        "description": "東京都の資料によれば、首都高速道路は昭和37年（1962年）に京橋〜芝浦間が開通し、東京オリンピックに向けて、空港と競技場の方面を中心に整備された。平成26年（2014年）の首都高速道路の更新計画は、桟橋を、海面から離れた高架に架け替えるとしている。",
        "year": 1963,
        "yearEnd": null,
        "yearText": "昭和38年（1963年）",
        "era": "showa-post",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "transport",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1967-shutoko-2go"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "mlit-shutoko-koshin-2014",
            "locator": "「1号羽田線（東品川桟橋・鮫洲埋立部）の概要」「更新イメージ」4〜5頁"
          },
          {
            "ref": "tokyo-toshizukuri-ayumi",
            "locator": "3章04「車社会の到来と地下鉄への移行」「道路整備と首都高速道路」72頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2015-shutoko-shinagawa-sen",
        "name": "首都高速中央環状品川線が開通する",
        "summary": "平成27年3月、八潮3丁目と目黒区青葉台4丁目を結ぶ、長さ9.4キロメートルの首都高速中央環状品川線が開通した。湾岸線と3号渋谷線をつなぐ路線で、これで中央環状線の全線がつながった。",
        "description": "平成16年度（2004年度）に都市計画が決まり、平成18年度（2006年度）に工事が始まった。初めは平成25年度（2013年度）に開通する計画だったが、トンネルを掘り終えたあとの出入口や換気所の工事で水が出て、1年延びた。",
        "year": 2015,
        "yearEnd": null,
        "yearText": "平成27年（2015年）3月",
        "era": "heisei-reiwa",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1972-meguro-gawa-saikaihatsu-plan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "mlit-shinagawa-sen-hyoka-r1",
            "locator": "「事業概要」「事業期間」「事業遅延の理由」1頁"
          },
          {
            "ref": "mlit-chuokanjo-koka",
            "locator": "「中央環状品川線」「H27.3開通」「中央環状線全線開通により」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2016-tokyoko-tunnel-357",
        "name": "国道357号の東京港トンネルが開通し、八潮と江東区青海が結ばれる",
        "summary": "平成28年3月26日、江東区青海1丁目と八潮2丁目を結ぶ国道357号の東京港トンネルのうち、海側の西行きが開通した。令和元年（2019年）6月3日には、東行きも開通した。",
        "description": "長さは約1.9キロメートル。先にあった高速湾岸線の東京港トンネルが混雑していたため、それに並行して、一般の道路として造られた。都市計画は昭和45年（1970年）1月に決まり、事業は平成14年度（2002年度）に始まった。",
        "year": 2016,
        "yearEnd": null,
        "yearText": "平成28年（2016年）3月26日",
        "era": "heisei-reiwa",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1976-shutoko-tokyoko-tunnel"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "ktr-tokyoko-tunnel",
            "locator": "「事業の目的」「事業の概要」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1972-hamakawa-pump",
        "name": "東大井の浜川ポンプ場が動き始める",
        "summary": "昭和47年度、東大井2丁目の浜川ポンプ場が動き始めた。約30ヘクタールの地域の雨水と汚水をくみ上げ、雨水を勝島運河へ流し、汚水を大田区の処理場（いまの森ケ崎水再生センター）へ送る施設である。",
        "description": "雨水の行き先を京浜運河に変えて勝島運河の水質をよくするなどの目的で、平成5年（1993年）に勝島ポンプ場が都市計画に加えられた。役目を移し終える見込みになり、令和4年（2022年）3月の区の審議会に、浜川ポンプ場を廃止する都市計画の変更が示された。",
        "year": 1972,
        "yearEnd": null,
        "yearText": "昭和47年度（1972年度）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1969-tachiaigawa-ankyo",
          "ev-2012-katsushima-pump"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-tokei-hamakawa-2022",
            "locator": "「変更の背景・概要」「これまでの経緯と今後の予定」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1998-osaki-saiseisui",
        "name": "大崎地区で、下水を処理した再生水の利用が始まる",
        "summary": "平成10年10月、大崎地区で、芝浦処理場から送られる再生水の利用が始まった。再生水は、下水を処理して、もう一度使えるようにした水である。",
        "description": "再生水の供給は、平成20年（2008年）12月に東品川地区で、平成22年（2010年）9月に八潮地区で始まった。",
        "year": 1998,
        "yearEnd": null,
        "yearText": "平成10年（1998年）10月",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-gesui-rekishi-h26",
            "locator": "第8章「東京下水道の歴史」82頁、84頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2006-higashishinagawa-pump",
        "name": "東品川ポンプ所が動き始め、翌年、屋上に庭園ができる",
        "summary": "平成18年4月、東京都下水道局の東品川ポンプ所が動き始めた。平成19年（2007年）3月31日には、その屋上に区の東品川屋上庭園が開設された。",
        "description": "屋上庭園は約4,700平方メートルで、草花を中心にした洋風の庭と、和風の庭に分かれ、隣の東品川海上公園と一体で使える。",
        "year": 2006,
        "yearEnd": null,
        "yearText": "平成18年（2006年）4月",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1996-higashishinagawa-kaijo-koen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-gesui-rekishi-h26",
            "locator": "第8章「東京下水道の歴史」84頁"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "36頁 76番「東品川屋上庭園」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-2012-katsushima-pump",
        "name": "勝島ポンプ所の一部が動き始める",
        "summary": "平成24年4月、東京都下水道局の勝島ポンプ所の一部が動き始めた。平成5年（1993年）に都市計画に加えられた施設で、勝島運河の水質をよくし、流域の浸水を防ぐため、雨水を京浜運河へ流す。",
        "description": "平成25年（2013年）4月には、東大井1丁目で、下水道局の鮫洲ポンプ所の雨水貯留池の上に、区の鮫洲入江広場が開設された。9月には、勝島ポンプ所のまわりの護岸に、勝島かもめ水辺広場が開設された。",
        "year": 2012,
        "yearEnd": null,
        "yearText": "平成24年（2012年）4月",
        "era": "heisei-reiwa",
        "areas": ["oi"],
        "categories": [
          "water",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1972-hamakawa-pump"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-gesui-rekishi-h26",
            "locator": "第8章「東京下水道の歴史」85頁"
          },
          {
            "ref": "sgw-tokei-hamakawa-2022",
            "locator": "「変更の背景・概要」「これまでの経緯と今後の予定」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "24頁 148番「鮫洲入江広場」"
          },
          {
            "ref": "sgw-koen-daicho-r06",
            "locator": "45頁 9番「勝島かもめ水辺広場」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1881-kaiin-kishukusho",
        "name": "海員掖済会の海員寄宿所が、南品川の心海寺に開かれる",
        "summary": "明治14年6月1日、船で働く人を助ける団体の海員掖済会が、南品川の心海寺に海員寄宿所を開いた。",
        "description": "日本ペイントの社史の年表に載る。寺に置かれた理由や、いつまで続いたかは、年表には書かれていない。",
        "year": 1881,
        "yearEnd": null,
        "yearText": "明治14年（1881年）6月1日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "relatedPlaces": ["pl-114fca2745"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本ペイント百年史』の年表 明治14年6月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1894-shinagawa-seinan-sen",
        "name": "大崎と大井を結ぶ軍用の線路「品川西南線」ができる",
        "summary": "明治27年7月、陸軍省の依頼で、日本鉄道の線路の大崎から分かれて東海道線の大井につながる軍用の線路が着工し、8月下旬に完成した。「品川西南線」という。",
        "description": "目黒〜品川間にある大崎と、品川〜大森間にある大井を結んだ。工事のさなかの8月1日には、清に対する宣戦が布告されている。大崎駅ができるのは、この7年後の明治34年である。",
        "year": 1894,
        "yearEnd": null,
        "yearText": "明治27年（1894年）7月〜8月下旬",
        "era": "meiji",
        "areas": [
          "osaki",
          "oi"
        ],
        "categories": [
          "transport",
          "war"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1884-shinagawa-sen",
          "ev-1901-osaki-eki-kaigyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本国有鉄道百年史 年表』 明治27年7月の項、『ニッピ八十五年史 上巻』の年表 明治27年8月1日の項"
          },
          {
            "ref": "sgw-machizukuri-ayumi",
            "locator": "「品川区の概況と課題」2.1 市街地形成のあゆみ5頁、9頁（図2-3）"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1894-sakuragumi-kitashinagawa",
        "name": "西村勝三の桜組が、北品川に革と靴の工場を置く",
        "summary": "明治27年、西村勝三の桜組が、北品川に革をつくる工場を設けた。明治29年7月には、靴をつくる工場も完成した。",
        "description": "ニッピの社史は、日清戦争で軍の需要が増え、革と靴の業績が上がったことと並べて記す。明治30年2月には、作業を分けて受け持つ分業のやり方で「改良靴」をつくり、1日に500足を生産した。西村は、明治20年に御殿山下へ白煉瓦工場を移した人でもある。",
        "year": 1894,
        "yearEnd": 1897,
        "yearText": "明治27年（1894年）〜明治30年（1897年）2月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1887-shinagawa-shirorenga"],
        "relatedPeople": ["pe-nishimura-katsuzo"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『ニッピ八十五年史 上巻』の年表 明治27年8月1日・明治29年7月の項、『大塚製靴百年史』の年表 明治27年・明治30年2月の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（一）明治前期の品川「品川白煉瓦製造所」94〜95頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1901-minamishinagawa-denwasho",
        "name": "南品川電話所ができ、電話の通話が始まる",
        "summary": "明治34年6月25日、南品川電話所が設けられ、通話が始まった。10月1日には、電話の呼出しの取扱いも始めた。",
        "description": "品川町は、明治30年に東京の電話に加入できる区域が決められたとき、東京市の外の「特別加入区域」の一つになっていた。",
        "year": 1901,
        "yearEnd": null,
        "yearText": "明治34年（1901年）6月25日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京の電話 その五十万加入まで 上』の年表 明治30年・明治34年6月25日・10月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1907-hakuyosha-oi",
        "name": "白洋舎が、大井にドライクリーニングの工場を設ける",
        "summary": "明治40年7月、白洋舎が大井にドライクリーニングの工場を新しく設けて移ってきた。それまでの呉服町の店は閉じた。",
        "description": "社史の年表は場所を「大井町」と書くが、大井村が町制を施行して大井町になるのは翌年の8月1日で、この時はまだ大井村だった。",
        "year": 1907,
        "yearEnd": null,
        "yearText": "明治40年（1907年）7月",
        "era": "meiji",
        "areas": ["oi"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1908-oi-osaki-chosei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『白洋舎五十年史』の年表 明治40年7月の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川 2 市制・町村制の施行と町村合併「町村の発展と財政膨脹」191〜197頁、「新しい町村役場と町村長」189〜191頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1909-danboru",
        "name": "井上貞治郎が、北馬場で段ボールの製造を始める",
        "summary": "明治42年8月、井上貞治郎が品川に三盛舎をおこし、段ボールの事業を始めた。いまのレンゴーの始まりで、同社は日本で初めての段ボールの事業としている。",
        "description": "社史の年表によると、資本金は200円で、2人の出資者とともに始めた。仕事場は、品川町北品川宿の北馬場143番地、本照寺の裏の借家に置いた。社史は、この場所を北品川2丁目20番としている。三盛舎は、のちに三成社と名を改めた。",
        "year": 1909,
        "yearEnd": null,
        "yearText": "明治42年（1909年）8月",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "社史のデータベースに載る『レンゴー株式会社八十年史』の年表では、この出来事が明治43年（1910年）8月16日の項にある。会社の公式サイトの沿革は1909年8月、『三菱製紙百年史』は明治42年8月16日とするので、この項目は明治42年に合わせた。",
            "ref": "shibusawa-shashi",
            "locator": "『レンゴー株式会社八十年史』の年表 明治43年8月16日の項"
          },
          {
            "claim": "王子製紙と北越製紙の社史の年表は、三盛舎が段ボールの事業を始めた月を、明治42年4月とする。",
            "ref": "shibusawa-shashi",
            "locator": "『王子製紙社史 本編』の年表 明治42年4月の項、『北越製紙百年史』の年表 明治42年4月の項"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": ["pe-inoue-teijiro"],
        "sources": [
          {
            "ref": "rengo-enkaku",
            "locator": "「1909年8月」の項"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『レンゴー株式会社八十年史』の年表 明治43年8月16日の項、『三菱製紙百年史 資料編』の年表 明治42年8月16日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1910-yamada-hikosen",
        "name": "山田式1号飛行船が、大崎から駒場まで飛ぶ",
        "summary": "明治43年9月8日、山田猪三郎がつくった山田式1号飛行船が、大崎の気球製作所から目黒村駒場の農場まで飛んだ。国産で初めての飛行船とされる。",
        "description": "山田は明治40年に大崎に飛行船の工場を建てていた。出身地の和歌山県の紹介は、大崎と駒場のあいだを足かけ2日で往復したとする。のちの3号飛行船は、大崎から品川、お台場をめぐる約20キロを飛んだ。",
        "year": 1910,
        "yearEnd": null,
        "yearText": "明治43年（1910年）9月8日",
        "era": "meiji",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "transport"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "『日本国有鉄道百年史 年表』は、大崎・駒場間の初飛行を明治42年（1909年）9月8日とする。",
            "ref": "shibusawa-shashi",
            "locator": "『日本国有鉄道百年史 年表』 明治42年9月8日の項"
          },
          {
            "claim": "『日本航空史 明治・大正編』の本文は明治42年9月8日とするが、同じ本の主要事項年表は明治43年9月8日としている。",
            "ref": "crd-yamada-hikosen",
            "locator": "「回答」のうち『日本航空史 明治・大正編』の項"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": ["pe-yamada-isaburo"],
        "sources": [
          {
            "ref": "crd-yamada-hikosen",
            "locator": "「回答」"
          },
          {
            "ref": "wakayama-yamada-isaburo",
            "locator": "「山田猪三郎」の本文"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1914-mitsui-engei-shikenjo",
        "name": "三井園芸試験場（戸越農園）が開設される",
        "summary": "大正3年、三井園芸試験場が荏原郡平塚村戸越に開設された。通称を戸越農園という。",
        "description": "区の広報は、三井がこの土地の大部分を手に入れて農園を設けたのは明治26年ごろとしている。農園は昭和9年に玉川用賀町へ移った。",
        "year": 1914,
        "yearEnd": null,
        "yearText": "大正3年（1914年）",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": [
          "industry",
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1893-mitsui-togoshi-noen",
          "ev-1918-mitsui-bunko-kaisetsu",
          "ev-1934-mitsui-noen-yoga-iten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三井不動産四十年史』の年表 大正3年・昭和9年の項"
          },
          {
            "ref": "sgw-koho-20140801",
            "locator": "広報しながわ2014年8月1日号（品川区史特集号）2頁（『品川区史 2014』350〜351頁の掲載見本）"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1914-sankyo-bakelite",
        "name": "三共が、目黒川の南側にベークライトなどの工場を建て始める",
        "summary": "大正3年11月、三共が、品川工場から目黒川をはさんだ南側の土地を買い、合成樹脂のベークライトと、薬の原料のサリチル酸の工場を建て始めた。",
        "description": "ベークライトの工場は火事で焼け、大正8年4月に向島へ移った。一方、南側の土地は、その後の品川工場の始まりになった。昭和9年には、川向こうのもとの工場の作業がこちらへ移り終わり、もとの工場はオートバイのハーレーダビッドソンを売る会社に譲られた。川向こうの品川工場では、大正3年8月に、輸入していたタカヂアスターゼを国産にする工場も完成している。",
        "year": 1914,
        "yearEnd": null,
        "yearText": "大正3年（1914年）11月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "買った土地は、『三共百年史』では北品川宿百反耕地888番地ほかの東京硝子工場の跡、『三共六十年史』と『住友ベークライト社史』では西品川1丁目88番地の品川硝子製作所の跡となっている。",
            "ref": "shibusawa-shashi",
            "locator": "『三共六十年史』の年表 大正3年の項、『住友ベークライト社史』の年表 大正3年11月の項"
          }
        ],
        "relatedEvents": [
          "ev-1908-sankyo-shinagawa",
          "ev-1934-sankyo-rc"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共百年史』の年表 大正3年8月・大正3年11月・大正8年4月10日・昭和9年の項、『三共六十年史』の年表 大正3年11月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1914-oimachi-hendensho",
        "name": "大井町変電所から、山手線などへの送電が始まる",
        "summary": "大正3年12月、東京駅の開業を前に、大井町変電所から山手線やほかの変電所への送電が始まった。",
        "description": "建物は大正2年3月に着工し、9月に完成していた。送電までのあいだに、試運転や送電の試験が行われた。煉瓦造りの建物は、いまの東京総合車両センターの中に残る。",
        "year": 1914,
        "yearEnd": null,
        "yearText": "大正3年（1914年）12月",
        "era": "taisho",
        "areas": ["oi"],
        "categories": [
          "transport",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1915-oi-kojo",
          "ev-1914-oimachi-eki-kaigyo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-4",
            "locator": "節「広大な『鉄道局 大井工場』」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1917-nichiban-minamishinagawa",
        "name": "のちのニチバンが、南品川の壁紙工場を買い取る",
        "summary": "大正6年11月、のちにニチバンとなる会社が、品川町南品川の二日五日市13番地にあった壁紙の工場を買い取った。",
        "description": "この会社は、昭和20年6月21日に本社工場を品川工場と呼び改め、昭和23年9月に品川工場を売却した。",
        "year": 1917,
        "yearEnd": null,
        "yearText": "大正6年（1917年）11月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『ニチバン80年史』の年表 大正6年11月・昭和20年6月21日・昭和23年9月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1918-ebara-denki-tetsudo",
        "name": "渋沢栄一らが、大井町を起点とする荏原電気鉄道を発起する",
        "summary": "大正7年1月7日、渋沢栄一らが発起人となって、大井町から玉川村の駒沢停車場付近までの鉄道を申請した。荏原電気鉄道という。",
        "description": "大正9年3月6日に、大井町〜調布村間の免許が下りた。発起人は4月の総会で、鉄道を敷く権利を田園都市株式会社に無償で譲ることを決め、5月18日に譲渡が済んで発起人会は解散した。",
        "year": 1918,
        "yearEnd": 1920,
        "yearText": "大正7年（1918年）1月7日〜大正9年（1920年）5月18日",
        "era": "taisho",
        "areas": [
          "oi",
          "ebara"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-denen-toshi-kaisha",
          "ev-1928-oimachi-line-opens"
        ],
        "relatedPeople": ["pe-shibusawa-eiichi"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 大正7年1月7日・大正9年3月6日・4月10日・5月18日の項、『街づくり五十年』の年表 大正7年1月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1919-shinyo-kumiai-yon",
        "name": "大崎・品川・荏原・大井に、信用組合があいついで生まれる",
        "summary": "大正8年7月9日に大崎信用組合、大正11年5月6日に品川信用組合、大正13年6月16日に荏原信用組合、大正14年6月4日に大井信用組合が設立された。",
        "description": "大崎信用組合は、大崎町役場の応接間で、従業員3人で始まった。はじめの1年ほどは、事務用品は役場のものを使い、仕事も役場の書記が手伝った。設立したときの組合長は、大崎が立石知満、品川が漆昌巌だった。4つの組合は、昭和20年にまとまって城南信用組合になる。",
        "year": 1919,
        "yearEnd": 1925,
        "yearText": "大正8年（1919年）7月9日〜大正14年（1925年）6月4日",
        "era": "taisho",
        "areas": [
          "osaki",
          "shinagawa",
          "ebara",
          "oi"
        ],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1917-shigaichi-shinyo-kumiai",
          "ev-1917-tateishi-tomomitsu-osakicho",
          "ev-1945-jonan-shinyo-kumiai"
        ],
        "relatedPeople": [
          "pe-tateishi-tomomitsu",
          "pe-urushi-shogan"
        ],
        "sources": [
          {
            "ref": "meigaku-jonan-shinkin",
            "locator": "13〜14頁、24頁 表1「城南信用金庫前身各組合の概要」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1925-hifuku-kojo-mitsugi",
        "name": "鉄道の被服工場が、震災で焼けて南品川の三ツ木へ移る",
        "summary": "大正14年4月15日、関東大震災で焼けた鉄道省の被服工場が、南品川の三ツ木に移った。",
        "description": "もとの工場は芝にあった。震災のあとしばらくは、大井町駅の東側にあった日本毛織の東京工場を借りて使っていた。",
        "year": 1925,
        "yearEnd": null,
        "yearText": "大正14年（1925年）4月15日",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": [
          "industry",
          "transport"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "街の歴史の紹介では、被服工場が日本毛織の東京工場を使っていたのは大正15年（1926年）までとされ、鉄道の年表の移転の日と合わない。",
            "ref": "smtrc-shinagawa-7",
            "locator": "節「『立会尋常高等小学校』の開校」"
          }
        ],
        "relatedEvents": [
          "ev-1926-tachiai-shogakko",
          "ev-1965-osaki-hifuku-kojo-haishi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本国有鉄道百年史 年表』 大正14年4月15日の項"
          },
          {
            "ref": "smtrc-shinagawa-7",
            "locator": "節「『立会尋常高等小学校』の開校」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1925-shinagawa-umetatechi",
        "name": "天王洲から鮫洲にかけての沖に、東京府の品川埋立地がつくられる",
        "summary": "大正14年、目黒川の改修工事とあわせて、天王洲・品川・鮫洲の沖合の埋立てが始まり、昭和7年ごろまでに大部分ができた。広さは約32万7,000坪あった。",
        "description": "目黒川の改修で出た土や、東京湾の底をさらった土が使われた。新しい土地には、警視庁の自動車運転手試験場、府立第八高等女学校（いまの都立八潮高校）、府立電機工業学校、専売局の品川工場など、広い敷地のいる施設が移ってきた。天王洲の付近ができたのは、昭和16年ごろだった。",
        "year": 1925,
        "yearEnd": 1932,
        "yearText": "大正14年（1925年）〜昭和7年（1932年）ごろ",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "site",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1926-megurogawa-kaishu",
          "ev-1934-dai8-kojo-iten",
          "ev-1935-fu-denki-kogyo-gakko",
          "ev-1934-untenshu-shikenjo-samezu",
          "ev-1937-senbai-shinagawa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-7",
            "locator": "節「『東京地方専売局品川工場』から『品川シーサイドフォレスト』へ」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1926-ebara-denwakyoku",
        "name": "荏原電話局ができる",
        "summary": "大正15年11月29日、荏原電話局が設けられた。電話の社史は、日本で初めての「2等電話局」としている。",
        "description": "昭和2年3月31日に、交換手がつなぐ磁石式で交換を始めた。昭和5年4月27日には、ダイヤルでつながる自動式に変わった。昭和10年9月1日からは、荏原から東京へ、ダイヤルを回すだけでつながるようになり、社史はこれを自動即時通話の初めとする。昭和13年4月1日には、東京中央電話局の分局になった。",
        "year": 1926,
        "yearEnd": null,
        "yearText": "大正15年（1926年）11月29日",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1969-ryokinkyoku-gotanda"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京の電話 その五十万加入まで 上』の年表 大正15年11月29日の項、同 中の年表 昭和2年3月31日・昭和5年4月27日・昭和10年9月1日の項、『関東電信電話百年史 上』の年表 昭和10年9月1日・昭和13年4月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1927-keihin-kokudo",
        "name": "京浜国道の東京府内の改築が終わる",
        "summary": "大正9年に始まった京浜国道の東京府内の区間の改築が、昭和2年に終わった。八ツ山橋から鈴ヶ森までは、京浜電鉄の線路の西側に新しい道路が造られた。",
        "description": "交通量が増えたため、八ツ山橋から横浜までの改築が決まった。鈴ヶ森では、国道と京浜電鉄の線路が立体交差になった。京浜電鉄は、大正15年6月29日に、この場所の新しい線路を使い始めている。昭和27年に、この道は国道15号になった。",
        "year": 1927,
        "yearEnd": null,
        "yearText": "昭和2年（1927年）",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "road",
          "transport"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "鈴ヶ森の線路が高くなった時期について、街の歴史の紹介は、鈴ヶ森駅の高架のホームが大正14年（1925年）に置かれたとする。『京浜急行百年史』は、変更線の使用開始を大正15年6月29日とする。",
            "ref": "smtrc-shinagawa-5",
            "locator": "節「『東海道』から発展した『京浜国道』」"
          }
        ],
        "relatedEvents": [
          "ev-1963-shin-yatsuyama-bashi",
          "ev-1970-keikyu-suzugamori-koka",
          "ev-1956-keikyu-senyo-kido"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-5",
            "locator": "節「『東海道』から発展した『京浜国道』」"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『京浜急行百年史』の年表 大正15年6月29日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1927-nakajima-oi-hikojo",
        "name": "いまのしながわ区民公園のあたりに、中島大井飛行場ができる",
        "summary": "昭和2年、中島飛行機が、大井の海辺に水上飛行機の飛行場を設けた。滑走台と格納庫があり、飛行機の試験などに使われた。",
        "description": "昭和4年から6年までは、下田港を経由して清水港へ向かう定期便が出ていた。昭和6年4月1日の便には「エアガール」（のちの客室乗務員）が乗り、日本で初めてと紹介されている。飛行場は昭和15年に廃止された。一帯の海は戦時中までに埋め立てられて勝島になり、陸とのあいだに残った勝島運河の南側が、のちに埋め立てられて、しながわ区民公園になった。",
        "year": 1927,
        "yearEnd": 1940,
        "yearText": "昭和2年（1927年）〜昭和15年（1940年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "transport",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1943-katsushima-meimei",
          "ev-1987-shinagawa-kumin-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-5",
            "locator": "節「日本初の『エアガール』が飛び立った『中島大井飛行場』」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1927-yamate-kyuko",
        "name": "大井町から東京の外側を回る「東京山手急行電鉄」に、免許が下りる",
        "summary": "昭和2年4月19日、大井町から世田谷・中野・板橋・千住・亀戸などを回って洲崎に至る、50.6キロの鉄道に免許が下りた。東京山手急行電鉄という。",
        "description": "京王電鉄の社史の年表は、通る町や村の名を、大井町、馬込、池上から洲崎まで並べている。小田急電鉄の社史の年表によると、昭和7年11月28日に大井町〜駒込間の工事に着手したが、昭和15年4月22日に、この区間の事業をやめることが許可された。",
        "year": 1927,
        "yearEnd": null,
        "yearText": "昭和2年（1927年）4月19日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1914-oimachi-eki-kaigyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『京王電鉄五十年史』の年表 昭和2年4月19日の項、『小田急五十年史』の年表 昭和2年4月19日・昭和7年11月28日・昭和15年4月22日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1928-nishikoyama-eki",
        "name": "目蒲線に西小山駅ができる",
        "summary": "昭和3年8月1日、目蒲線に西小山駅が新しくできた。",
        "description": "目蒲線の目黒〜蒲田間が通じてから、5年後のことだった。いまは目黒線の駅で、付近の線路は平成18年に地下へ移った。",
        "year": 1928,
        "yearEnd": null,
        "yearText": "昭和3年（1928年）8月1日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1923-meguro-kamata-line",
          "ev-2006-meguro-sen-rittai"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和3年8月1日の項、『東急100年史』の年表 昭和3年8月1日の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「目蒲・大井町線の設立」492〜493頁、「武蔵小山商店街住宅街の成立」551〜554頁"
          },
          {
            "ref": "tokyo-mekama-rittai-2010",
            "locator": "「事業目的」「事業概要」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1928-shiseido-shinagawa",
        "name": "資生堂が、南品川に工場を建てる",
        "summary": "昭和3年3月、資生堂の品川工場が南品川2丁目に完成した。木挽町の製造部と大阪の工場をまとめたものだった。",
        "description": "品川工場は昭和5年12月に廃止され、設備は寺島の石鹸工場へ移された。",
        "year": 1928,
        "yearEnd": 1930,
        "yearText": "昭和3年（1928年）3月〜昭和5年（1930年）12月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『資生堂社史』の年表 昭和3年3月・昭和5年12月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1928-shirokiya-gotanda",
        "name": "百貨店の白木屋が、五反田と大井町に分店を出す",
        "summary": "昭和3年12月18日、日本橋の百貨店の白木屋が、五反田に分店を開いた。翌年の9月30日には、大井町駅の前にも大井分店を開いた。",
        "description": "五反田の分店は、昭和11年12月11日に増築して3階建てになった。昭和31年11月1日には、新しくつくられた白木興業に、五反田など3店の経営が任された。",
        "year": 1928,
        "yearEnd": 1929,
        "yearText": "昭和3年（1928年）12月18日〜昭和4年（1929年）9月30日",
        "era": "showa-pre",
        "areas": [
          "osaki",
          "oi"
        ],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-ikegami-gotanda",
          "ev-1952-shoken-gotanda",
          "ev-1980-gotanda-tokyu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『白木屋三百年史』の年表 昭和3年12月18日・昭和4年9月30日・昭和11年12月11日・昭和31年11月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1929-megama-ikegami-bus",
        "name": "目蒲電鉄と池上電鉄が、区域で乗合自動車を走らせる",
        "summary": "昭和4年6月25日、目黒蒲田電鉄が大井町駅前〜荏原車庫前で乗合自動車を始めた。9月25日には、池上電気鉄道が五反田〜品川で始めた。",
        "description": "池上電気鉄道は、昭和6年10月30日に中延に車庫を新しく設けた。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）6月25日・9月25日",
        "era": "showa-pre",
        "areas": [
          "oi",
          "ebara",
          "osaki",
          "shinagawa"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1920-norriai-jidosha",
          "ev-1934-megama-ikegami-gappei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和4年6月25日・9月25日・昭和6年10月30日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1930-nihon-musen-osaki",
        "name": "日本無線が、大崎の居木橋に本社と工場を移す",
        "summary": "昭和5年1月、日本無線が大崎町居木橋261番地に約3,280平方メートルの工場を建て、恵比寿の本社と工場を移した。",
        "description": "昭和13年7月には、三鷹に新しい本社と工場を建て、大崎の本社工場と洗足の工場を移した。",
        "year": 1930,
        "yearEnd": 1938,
        "yearText": "昭和5年（1930年）1月〜昭和13年（1938年）7月",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本無線55年の歩み』の年表 昭和5年1月・昭和13年7月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1932-dnp-osaki",
        "name": "のちの大日本印刷が、大崎にグラビア印刷の工場を開く",
        "summary": "昭和7年10月1日、のちの大日本印刷の大崎分工場が、グラビア印刷を専門にする工場として開業した。大森にあったグラビアの工場を移したものだった。",
        "description": "土地は、昭和4年6月に大崎町で2,100坪を買っていた。場所は上大崎4丁目185番地にあたる。昭和14年4月に大崎工場と名を改め、昭和26年11月には紙の器をつくる専門の工場として再開した。昭和47年7月1日に五反田工場と呼び改めた。",
        "year": 1932,
        "yearEnd": null,
        "yearText": "昭和7年（1932年）10月1日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1934-mitsumura-osaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『大日本印刷百三十年史 資料編』の年表 昭和4年6月・昭和7年10月1日・昭和14年4月11日・昭和26年11月・昭和47年7月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1933-shiden-gotanda",
        "name": "東京市電が、白金台町から五反田まで通じる",
        "summary": "昭和8年11月5日、東京市電の五反田〜白金台町間が開通した。",
        "description": "五反田駅前を起点とする都電の線は、昭和42年12月9日に廃止された。",
        "year": 1933,
        "yearEnd": null,
        "yearText": "昭和8年（1933年）11月5日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1961-gotanda-toshikaizo",
          "ev-1928-ikegami-gotanda"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和8年11月5日の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "八 現代編「変わりゆく品川」993〜995頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1934-untenshu-shikenjo-samezu",
        "name": "警視庁の自動車運転手試験場が、東品川から鮫洲へ移る",
        "summary": "昭和9年、東品川の埋立地にあった警視庁の自動車運転手試験場が、1キロほど南の鮫洲の埋立地へ移った。",
        "description": "昭和3年に、東品川3丁目の付近へ置くことが決まったが、道路や橋の工事が終わっておらず、はじめは洲崎の埋立地に仮に開かれた。東品川の試験場は昭和5年に完成した。品川宿に近く、騒音が問題になって、町議会や住民が陳情していた。昭和33年に本体が府中へ移ると、鮫洲はいったん支所になり、昭和40年に鮫洲運転免許試験場になった。",
        "year": 1934,
        "yearEnd": null,
        "yearText": "昭和9年（1934年）",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "transport",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1925-shinagawa-umetatechi",
          "ev-1941-higashishinagawa-koen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-7",
            "locator": "節「昭和初期に開設された運転免許試験場」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1935-koito-shinagawa",
        "name": "小糸製作所が、東品川に工場を建てる",
        "summary": "昭和10年2月28日、小糸製作所の品川工場が東品川4丁目に完成し、月島の工場の設備を移した。",
        "description": "同社は大正13年4月から昭和4年5月まで、大崎の居木橋に鉄道の信号灯などをつくる工場を置いていた。昭和13年6月には東品川4丁目39番地に光学ガラスの工場を建て、大型のフレネルレンズをつくり始めた。昭和31年1月には本社も品川工場の中に移った。工場は昭和40年3月に閉じられ、設備は横浜工場へ移された。",
        "year": 1935,
        "yearEnd": 1965,
        "yearText": "昭和10年（1935年）2月28日〜昭和40年（1965年）3月30日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『小糸製作所50年史』の年表 大正13年4月10日・昭和10年2月28日・昭和13年6月30日・昭和40年3月30日の項、『小糸製作所70年史』の年表 昭和4年5月・昭和10年3月5日・昭和31年1月15日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1935-matsushita-shinagawa",
        "name": "松下電器が、東品川に工場を開く",
        "summary": "昭和10年6月、松下電器が、電熱器具をつくる東京品川工場を東品川5丁目24番地に開いた。",
        "description": "昭和13年10月には、電熱の工場の跡に、松下無線の東京研究所が置かれ、昭和16年11月に大阪の門真へ移った。昭和31年1月には同じ番地にテレビの品川工場が開かれ、昭和42年10月まで続いた。",
        "year": 1935,
        "yearEnd": null,
        "yearText": "昭和10年（1935年）6月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『松下電器五十年の略史』の年表 昭和10年6月・昭和13年10月・昭和31年1月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1935-chieko-james-zaka",
        "name": "高村智恵子が、南品川のゼームス坂病院に入院する",
        "summary": "昭和10年、洋画家で、彫刻家・詩人の高村光太郎の妻の智恵子が、南品川のゼームス坂病院に入院した。昭和13年に、この病院で亡くなった。",
        "description": "ゼームス坂病院は、大正12年に開かれた精神科の病院だった。光太郎が智恵子の最期をうたった詩「レモン哀歌」は、昭和16年の詩集『智恵子抄』に収められている。病院の建物は昭和20年に改修されて東芝大井病院になり、平成7年には、跡地に「レモン哀歌の碑」が建てられた。",
        "year": 1935,
        "yearEnd": 1938,
        "yearText": "昭和10年（1935年）〜昭和13年（1938年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-toshiba-oi-byoin"],
        "relatedPeople": ["pe-takamura-chieko"],
        "sources": [
          {
            "ref": "smtrc-shinagawa-7",
            "locator": "節「『ゼームス坂病院』と高村光太郎氏」"
          },
          {
            "ref": "sgw-library",
            "locator": "品川ゆかりの人物"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1936-ekimei-kaisho",
        "name": "大井町線の蛇窪駅が戸越公園駅に、戸越駅が下神明駅に変わる",
        "summary": "昭和11年1月1日、大井町線の蛇窪駅が「戸越公園」、戸越駅が「下神明」と名を改めた。",
        "description": "目黒蒲田電鉄はこの日、目蒲線・大井町線・池上線の6つの駅の名をまとめて変えた。区内の駅は、この2つである。",
        "year": 1936,
        "yearEnd": null,
        "yearText": "昭和11年（1936年）1月1日",
        "era": "showa-pre",
        "areas": [
          "ebara",
          "oi"
        ],
        "categories": [
          "transport",
          "placename"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-oimachi-line-opens",
          "ev-1932-togoshi-koen-kifu",
          "ev-1934-megama-ikegami-gappei"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和11年1月1日の項、『東急100年史』の年表 昭和11年1月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1937-senbai-shinagawa",
        "name": "専売局の品川工場ができ、たばこをつくり始める",
        "summary": "昭和12年、専売局の品川工場が、東京府の品川埋立地で操業を始めた。敷地は約2万4,000坪で、主に「ゴールデンバット」をつくった。",
        "description": "もとは淀橋にあった工場で、関東大震災からの復旧をきっかけに移転が決まり、昭和10年に着工した。工事を請け負った会社の社史は、完成を昭和12年4月とする。昭和15年には年に75億本を超えるたばこをつくり、1,300人近くが働いた。昭和21年からは「ピース」もつくった。工場はのちに日本たばこ産業のものになり、跡地は平成12年に着工した再開発で、品川シーサイドフォレストになった。",
        "year": 1937,
        "yearEnd": null,
        "yearText": "昭和12年（1937年）",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1925-shinagawa-umetatechi",
          "ev-2002-rinkai-zensen-kaitsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-7",
            "locator": "節「『東京地方専売局品川工場』から『品川シーサイドフォレスト』へ」"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『清水建設百七十年』の年表 昭和12年4月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1938-maruzen-ebara",
        "name": "丸善が、中延の万年筆工場を買い取る",
        "summary": "昭和13年3月22日、書籍や文具の丸善が、荏原区中延1004番地の坂斉万年筆工場を買い取った。12月16日に荏原工場として発足し、万年筆をつくった。",
        "description": "工場は、昭和20年5月24日の空襲で全焼した。",
        "year": 1938,
        "yearEnd": 1945,
        "yearText": "昭和13年（1938年）3月22日〜昭和20年（1945年）5月24日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-0524-kushu",
          "ev-1945-kojo-kushu-shoshitsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『丸善百年史 資料編』の年表 昭和13年3月22日・昭和20年5月24日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1939-kanebo-keshohin",
        "name": "鐘淵紡績が、大井工場で化粧品をつくり始める",
        "summary": "昭和14年11月、鐘淵紡績が大井工場のビルの中に化粧品の研究所を置き、化粧品の生産を始めた。",
        "description": "大井工場は、大井町駅の西側にあった毛織物の工場を引き継いだものだった。昭和25年に一部が閉じられ、その後は関連の会社の工場として使われ、昭和40年にすべて閉じられた。",
        "year": 1939,
        "yearEnd": null,
        "yearText": "昭和14年（1939年）11月",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-godo-keori-merger",
          "ev-1953-hankyu-oi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『鐘紡百年史』の年表 昭和14年11月・昭和25年10月9日の項、『三井事業史 本篇 第3巻 中』の年表 昭和14年11月の項"
          },
          {
            "ref": "smtrc-shinagawa-4",
            "locator": "節「大井町発展のきっかけとなった毛織工場」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1943-ebarago-kaitakudan",
        "name": "武蔵小山の商店主らが、開拓団として満州へ渡る",
        "summary": "昭和18年、戦時の経済統制で商売が続けられなくなった武蔵小山の商店主とその家族1,039人が、「第十三次満州興安東京荏原郷開拓団」として満州に渡った。",
        "description": "商店街の組合は、この年に解散していた。終戦の前後の混乱のなかで多くの人が亡くなり、生きて帰れた人は約80人だったと紹介されている。武蔵小山駅の近くの朗惺寺には、開拓団の殉難者の慰霊碑が建つ。",
        "year": 1943,
        "yearEnd": null,
        "yearText": "昭和18年（1943年）",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1956-musashikoyama-arcade"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-6",
            "locator": "節「武蔵小山の商店街」"
          },
          {
            "ref": "genron-ebarago-kaitakudan",
            "locator": "冒頭の慰霊碑の紹介"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1945-kirigaya-eki",
        "name": "池上線の桐ヶ谷駅が営業を休み、そのまま廃止される",
        "summary": "昭和20年7月25日、池上線の桐ヶ谷駅が営業を休んだ。再開しないまま、昭和28年8月11日に廃止された。",
        "description": "昭和2年8月28日に、雪ヶ谷から桐ヶ谷までの線路が通じたときの終点だった。同じ年の10月9日に、線路は大崎広小路まで延びた。",
        "year": 1945,
        "yearEnd": 1953,
        "yearText": "昭和20年（1945年）7月25日〜昭和28年（1953年）8月11日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "transport",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1921-ikegami-line-opens"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和2年8月28日・10月9日・昭和20年7月25日・昭和28年8月11日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1945-jonan-shinyo-kumiai",
        "name": "15の信用組合がまとまり、城南信用組合が生まれる",
        "summary": "昭和20年8月10日、品川・荏原・大森・蒲田・目黒・世田谷の各区にあった15の市街地信用組合が合併し、城南信用組合ができた。いまの城南信用金庫の前身にあたる。",
        "description": "区内からは、大崎・品川・荏原・大井の4組合が加わった。初代の組合長になる予定だった大崎信用組合長の立石知満は、合併の約束が結ばれた直後の5月15日に亡くなった。24日の空襲で各地区が焼け、6月1日の予定だった合併は延びた。組合員が疎開などで散り散りになって総会を開けず、7月17日の国の命令による合併の形をとった。昭和26年10月20日に信用金庫になった。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）8月10日",
        "era": "showa-pre",
        "areas": ["ward"],
        "categories": [
          "industry",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1919-shinyo-kumiai-yon",
          "ev-1917-shigaichi-shinyo-kumiai",
          "ev-1945-0524-kushu"
        ],
        "relatedPeople": ["pe-tateishi-tomomitsu"],
        "sources": [
          {
            "ref": "meigaku-jonan-shinkin",
            "locator": "2頁、22〜24頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1946-toyokeizai-insatsu",
        "name": "東洋経済新報社が、上大崎に印刷工場を置く",
        "summary": "昭和21年1月、東洋経済新報社が、上大崎長者丸284番地に印刷工場を置いた。",
        "description": "雑誌『東洋経済新報』は、2月2日号からここで印刷された。昭和26年7月には、国のものだった工場の払下げを受ける契約を結んだ。昭和42年11月25日に工場を売却した。",
        "year": 1946,
        "yearEnd": 1967,
        "yearText": "昭和21年（1946年）1月〜昭和42年（1967年）11月25日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東洋経済新報社百年史』の年表 昭和21年1月・昭和26年7月21日・昭和42年11月25日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1950-mitsubishi-bulldozer",
        "name": "三菱の大井工場で、ブルドーザーの生産が始まる",
        "summary": "昭和25年2月、のちの三菱日本重工業の大井工場で、10トンのブルドーザーと、道路をならすモーターグレーダーの生産が始まった。",
        "description": "昭和26年3月に完成した15トンのブルドーザーを、社史は当時の国内で最大とする。昭和31年12月21日には、大井工場でつくった建設機械が通算で1,000台を超えた。昭和35年6月から、組立ては丸子工場に集められた。",
        "year": 1950,
        "yearEnd": null,
        "yearText": "昭和25年（1950年）2月",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-mitsubishi-oi",
          "ev-1973-mitsubishi-oi-sagamihara"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三菱日本重工業株式会社史』の年表 昭和25年2月・昭和26年3月・昭和31年12月21日・昭和35年6月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1953-hankyu-oi",
        "name": "大井町に、阪急百貨店の東京大井店が開く",
        "summary": "昭和28年11月23日、大井町駅の西側に、阪急百貨店の東京大井店が開いた。",
        "description": "建物には、鐘淵紡績の大井工場にあった、昭和14年築の事務所ビルが使われた。昭和40年に工場が閉じると、跡地は売り場を広げることなどに使われた。平成12年に「阪急大井町デイリーショッパーズ」となり、再開発のため、平成20年3月31日に食品館を閉じた。平成23年3月16日に新しい食品館が開業し、いまの「阪急大井町ガーデン」になった。",
        "year": 1953,
        "yearEnd": null,
        "yearText": "昭和28年（1953年）11月23日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1939-kanebo-keshohin"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『松坂屋百年史』の年表 昭和28年11月23日の項、『伊勢丹百年史』の年表 昭和28年11月23日の項"
          },
          {
            "ref": "smtrc-shinagawa-4",
            "locator": "節「大井町発展のきっかけとなった毛織工場」"
          },
          {
            "ref": "h2o-enkaku",
            "locator": "2008年3月31日・2011年3月16日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1956-musashikoyama-arcade",
        "name": "武蔵小山の商店街に、初めてのアーケードができる",
        "summary": "昭和31年、武蔵小山の商店街に、長さ470メートルの初代のアーケードが完成した。",
        "description": "いまは、武蔵小山駅から中原街道まで、約800メートルのアーケードが続いている。",
        "year": 1956,
        "yearEnd": null,
        "yearText": "昭和31年（1956年）",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "life",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1943-ebarago-kaitakudan",
          "ev-1995-musashikoyama-kasai",
          "ev-2019-musashikoyama-palm-ekimae"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-shinagawa-6",
            "locator": "節「武蔵小山の商店街」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1956-keikyu-senyo-kido",
        "name": "京浜急行の品川〜北品川間が、専用の線路になる",
        "summary": "昭和31年6月27日、京浜急行の品川〜北品川間で、電車だけが走る専用の線路の工事が終わった。",
        "description": "八ツ山橋の付近では、線路が道路の上を走っていた。戦時中の昭和20年2月24日に専用の線路への変更が認められ、昭和30年11月に工事が始まっていた。",
        "year": 1956,
        "yearEnd": null,
        "yearText": "昭和31年（1956年）6月27日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-keihin-kokudo",
          "ev-1976-shinbamba-eki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『京浜急行百年史』の年表 昭和20年2月24日・昭和30年11月・昭和31年6月27日の項"
          },
          {
            "ref": "smtrc-shinagawa-5",
            "locator": "節「『東海道』から発展した『京浜国道』」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1960-shinagawa-karyoku",
        "name": "東品川で、品川火力発電所が運転を始める",
        "summary": "昭和35年3月25日、東京電力の品川火力発電所の1号機が運転を始めた。4月14日に2号機、翌年の10月21日に3号機が続き、あわせて37万5,000キロワットになった。",
        "description": "昭和37年9月には、大気中の二酸化硫黄を自動で測る装置が付けられ、その後、東京電力のすべての火力発電所に広がった。石油を燃やす古い設備は平成8年3月に止まり、同じ敷地に高効率の設備が建てられた。平成13年から15年にかけて順に運転を始め、出力は114万キロワットになった。",
        "year": 1960,
        "yearEnd": 1961,
        "yearText": "昭和35年（1960年）3月25日〜昭和36年（1961年）10月21日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1971-oi-karyoku",
          "ev-1969-shinagawa-gas-turbine"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京電力三十年史』の年表 昭和35年3月25日・4月14日・昭和36年10月21日・昭和37年9月の項"
          },
          {
            "ref": "tepco-shinagawa-2003",
            "locator": "本文と「品川火力発電所1号系列の概要」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1971-pola-gotanda",
        "name": "五反田に、ポーラ五反田ビルができる",
        "summary": "昭和46年4月、日建設計が設計したポーラ五反田ビルが完成した。",
        "description": "日本建築学会賞の作品賞と、建築業協会の賞（BCS賞）を受けた。エレベーターや階段などをまとめた「コア」を2か所に分けて置く、ダブルコアの平面が特徴とされる。",
        "year": 1971,
        "yearEnd": null,
        "yearText": "昭和46年（1971年）4月",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["building"],
        "certainty": "fact",
        "relatedEvents": ["ev-1961-gotanda-toshikaizo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日建設計の歴史 1900-1980』の年表 昭和46年4月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1972-nikkei-osaki",
        "name": "日本経済新聞社の大崎工場ができ、新聞を刷り始める",
        "summary": "昭和47年7月31日、日本経済新聞社の大崎工場が完成した。8月に東京本社とのあいだに大容量の回線が引かれ、10月1日にファクシミリで紙面を送る試し刷りが始まった。",
        "description": "昭和48年1月20日に夕刊、4月27日に朝刊の印刷を始めた。10月1日に創刊した『日経産業新聞』も、大崎工場で刷られた。",
        "year": 1972,
        "yearEnd": 1973,
        "yearText": "昭和47年（1972年）7月31日〜昭和48年（1973年）10月1日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "『日本経済新聞社110年史』の年表は、大崎工場で朝刊を刷り始めた日を昭和48年9月27日とする。百年史・120年史・130年史はいずれも4月27日とするので、この項目は4月27日に合わせた。",
            "ref": "shibusawa-shashi",
            "locator": "『日本経済新聞社110年史』の年表 昭和48年9月27日の項"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本経済新聞社百年史』の年表 昭和47年7月31日・8月・10月1日・昭和48年1月20日・4月27日・10月1日の項、『日本経済新聞社130年史』の年表 昭和48年4月27日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1989-ikegami-line-rittai",
        "name": "池上線の戸越銀座〜旗の台間が立体交差になり、踏切13か所がなくなる",
        "summary": "平成元年3月19日、東急池上線の戸越銀座〜旗の台間が立体交差になり、13か所の踏切がなくなった。",
        "description": "工事は昭和54年12月に始まった。線路を真上や真下に造って切り替える「STRUM工法」が使われた。東京鉄骨橋梁の社史は、この切替えを、この工法の最初の実施とする。この工事は、平成3年5月に土木学会の技術開発賞を受けた。",
        "year": 1989,
        "yearEnd": null,
        "yearText": "平成元年（1989年）3月19日",
        "era": "heisei-reiwa",
        "areas": ["ebara"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1990-ikegami-line-ue-koen",
          "ev-1963-hatanodai-koka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東急100年史』の年表 平成元年3月19日・平成3年5月29日の項、『東京鉄骨橋梁百年史』の年表 昭和54年12月・昭和63年の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1899-choshumaru-shinsui",
        "name": "国産の鋼の捕鯨船「第一長周丸」が、品川沖で進水する",
        "summary": "明治32年10月5日、捕鯨船の第一長周丸が、東京の品川沖で進水した。",
        "description": "日本水産の社史は、国産の鋼製の捕鯨船のはじめとする。どこの造船所でつくられたかは、年表には書かれていない。",
        "year": 1899,
        "yearEnd": null,
        "yearText": "明治32年（1899年）10月5日",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本水産百年史』の年表 明治32年10月5日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1916-kitashinagawa-taika",
        "name": "大みそかの北品川で大火が起き、264戸が全焼する",
        "summary": "大正5年12月31日、北品川で大火があり、264戸が全焼した。",
        "description": "読売新聞は、年末で休刊にしていたが、この火事のために2ページの臨時の号外を出した。",
        "year": 1916,
        "yearEnd": null,
        "yearText": "大正5年（1916年）12月31日",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『読売新聞百年史 資料・年表』の年表 大正5年12月31日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1918-tamagawa-suido",
        "name": "玉川水道が、多摩川の水を荏原郡の町村に送り始める",
        "summary": "大正7年、民間の会社の玉川水道が設立され、水を送り始めた。多摩川の水を取って、品川町など荏原郡の14町村に届けた。",
        "description": "最初の工事は大正7年9月に始まり、11月に終わった。都の水道局の歴史の本は、会社が水道を敷く条件がゆるめられたあと、最初にできた民営の水道とする。",
        "year": 1918,
        "yearEnd": null,
        "yearText": "大正7年（1918年）",
        "era": "taisho",
        "areas": [
          "shinagawa",
          "ebara",
          "oi",
          "osaki"
        ],
        "categories": ["water"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、玉川水道が大正7年に入新井・大森・羽田・蒲田の4町の水道組合をもとに創立され、品川・大井・大崎の方面に水を送り始めたのは翌年からとする。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「上水道―玉川水道の市営化―」602〜605頁"
          }
        ],
        "relatedEvents": [
          "ev-1933-tamagawa-suido-enbun",
          "ev-1935-tamagawa-suido-baishu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "smtrc-jiyugaoka-3",
            "locator": "節「『玉川水道』の施設」"
          },
          {
            "ref": "suido-125nenshi",
            "locator": "第一章「東京水道100年の概観」14頁、統計資料等「浄水施設の沿革」114頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1918-furukawa-oi-shikenjo",
        "name": "古河鉱業の分析所が平塚村へ移り、大井試験所になる",
        "summary": "大正7年11月、古河鉱業の分析所が、平塚村のいまの二葉にあたる場所へ移り、大井試験所が置かれた。",
        "description": "昭和28年には、この地にあった古河電工の中央研究所のなかに、日本ゼオンが技術研究所を開いている。平成元年10月に三菱地所が借りた二葉の「NFパークビル」は、古河電工の研究所の跡に建つ。",
        "year": 1918,
        "yearEnd": null,
        "yearText": "大正7年（1918年）11月",
        "era": "taisho",
        "areas": ["ebara"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『創業100年史』（古河電気工業）の年表 大正7年11月の項、『日本ゼオン二十年史』の年表 昭和28年9月の項、『丸の内百年のあゆみ 三菱地所社史 資料・年表・索引』の年表 平成元年10月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1918-takasago-tekkosho",
        "name": "大崎の工場が改組され、高砂鉄工所が創立される",
        "summary": "大正7年6月、実業家の原邦造が、大正2年にできた斉藤大崎工場を改組し、株式会社高砂鉄工所を創立した。",
        "description": "原は、のちに北品川の御殿山に邸宅を建てる。工場のくわしい場所は、年表には書かれていない。",
        "year": 1918,
        "yearEnd": null,
        "yearText": "大正7年（1918年）6月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1938-hara-tei"],
        "relatedPeople": ["pe-hara-kunizo"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『高砂熱学工業70年の歩み』の年表 大正7年6月の項"
          },
          {
            "ref": "hara-museum-about",
            "locator": "「美術館について」「建築について」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1919-oki-denki-osaki",
        "name": "沖電気が、大崎に工場を開く",
        "summary": "大正8年、電話機などをつくる沖電気が、大崎工場を開き、そのなかに無線機器の工場を設けた。",
        "description": "大正13年には、関東鉄工組合の大崎第三支部が、沖電気の分工場に置かれている。",
        "year": 1919,
        "yearEnd": null,
        "yearText": "大正8年（1919年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-kanto-tekko-osaki-shibu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『沖電気100年のあゆみ』の年表 大正8年の項、『進取の精神 沖電気120年のあゆみ』の年表 大正8年の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "六 大正編 5 大正期の民衆運動と地方政界「関東鉄工組合大崎支部連合」412〜416頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1921-shibuya-yushi-kogyosho",
        "name": "大崎町居木橋に、織物の仕上げに使う油の工場ができる",
        "summary": "大正10年、大崎町居木橋38番地に渋谷油脂工業所ができ、染め物や織物の仕上げに使う油をつくり始めた。",
        "description": "昭和9年に、製品を売っていた三木産業が出資して株式会社になり、大昭化学工業と名のった。本店は東大崎5丁目38番地に置かれた。",
        "year": 1921,
        "yearEnd": null,
        "yearText": "大正10年（1921年）",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "同じ年表の大正10年の項は、株式会社になった時期を昭和9年9月とする。昭和9年5月9日の項は、その日に大昭化学工業が設立されたと書いている。",
            "ref": "shibusawa-shashi",
            "locator": "『出藍録 三木産業小誌』の年表 大正10年の項"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『出藍録 三木産業小誌』の年表 大正10年・昭和9年5月9日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1923-teikoku-zoki-oi",
        "name": "震災で製造が止まった帝国臓器が、大井に応急の工場を建てる",
        "summary": "大正12年12月、製薬会社の帝国臓器が、関東大震災への応急の対策として大井工場を建て、薬づくりを再開した。",
        "description": "翌年の1月に、大井工場でつくった最初の4品目を出荷した。工場は昭和3年4月に閉じた。",
        "year": 1923,
        "yearEnd": 1928,
        "yearText": "大正12年（1923年）12月〜昭和3年（1928年）4月",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1923-shinsai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『帝国臓器製薬80年史』の年表 大正12年12月・大正13年1月・昭和3年4月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1924-hoshi-seiyaku-reibo",
        "name": "星製薬の大崎工場に、井戸水を使った冷房が入る",
        "summary": "大正13年4月、星製薬の大崎工場に、井戸水で冷やす空調の設備が完成した。",
        "description": "同じ年の9月には、売薬をつくる工場の増築も終わっている。",
        "year": 1924,
        "yearEnd": null,
        "yearText": "大正13年（1924年）4月",
        "era": "taisho",
        "areas": ["osaki"],
        "categories": [
          "industry",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1911-hoshi-seiyaku-osaki-kojo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『大気社80年史 環境づくりの記録』の年表 大正13年4月の項、『清水建設兼喜会五十年』の年表 大正13年9月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1929-meguro-toyoko-shokudo",
        "name": "目黒駅に「第2東横食堂」が開店する",
        "summary": "昭和4年9月21日、東京横浜電鉄が、上大崎にある目黒駅に「第2東横食堂」を開いた。",
        "description": "昭和28年には目黒駅の改築が行われ、5月22日に始まった工事が12月12日に終わった。",
        "year": 1929,
        "yearEnd": null,
        "yearText": "昭和4年（1929年）9月21日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1923-meguro-kamata-line",
          "ev-1997-meguro-chika-home"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和4年9月21日・昭和28年5月22日・12月12日の項、『東京横浜電鉄沿革史』の年表 昭和4年9月21日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1931-daiichi-ginko-osaki",
        "name": "第一銀行が古河銀行を引き継ぎ、大崎支店を開く",
        "summary": "昭和6年8月24日、第一銀行が古河銀行の営業の大部分を引き継ぎ、大崎など5か所に支店を開いた。",
        "description": "古河銀行は、昭和2年の金融恐慌のときにも大崎町に支店を置いていた。昭和31年3月19日、第一銀行の大崎支店は場所を移し、五反田支店と名を改めた。",
        "year": 1931,
        "yearEnd": null,
        "yearText": "昭和6年（1931年）8月24日",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1927-kinyu-kyoko-toritsuke",
          "ev-1938-gotanda-ginko-shiten"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『第一銀行史 下巻』の年表 昭和6年8月24日の項、『第一銀行史追録 稿本』の年表 昭和31年3月19日の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編 4 昭和恐慌下の世相「失業者の増大」633〜635頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1932-keinan-kasei",
        "name": "大井倉田町に京南家政女学校ができる（いまの品川翔英）",
        "summary": "昭和7年10月4日、大井倉田町に京南家政女学校ができた。いまの品川翔英中学校・高等学校のはじまり。",
        "description": "昭和13年に大井高等家政女学校と改めた。戦後は昭和22年に大井中学校、翌年に大井女子高等学校を設けて大井森前町へ移り、昭和32年に小野学園女子中学校・高等学校などの名にした。令和2年4月に、いまの校名になった。",
        "year": 1932,
        "yearEnd": null,
        "yearText": "昭和7年（1932年）10月4日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["culture"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "区史は、京南家政女学校の創設を昭和8年、場所を大井寺下町とする。学校の沿革は昭和7年10月4日、大井倉田町とするので、この項目は学校の沿革に合わせた。",
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「京南家政女学校」765頁"
          }
        ],
        "relatedEvents": ["ev-1941-korankan-moves-hatanodai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shinagawa-shouei-enkaku",
            "locator": "「沿革」昭和7年・昭和13年・昭和22年・昭和23年・昭和32年・令和2年の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1935-tamagawa-suido-baishu",
        "name": "東京市が玉川水道を買い取り、市の水道にする",
        "summary": "昭和10年3月、東京市が民営の玉川水道を買い取った。23日に引き継ぎが終わり、市の水道になった。",
        "description": "昭和8年に塩分を含む水が送られて怒りが広がり、市営にするよう求める運動が起きていた。同じ3月に、荏原区中延町に市の水道の荏原派出所が置かれた。昭和13年4月には平塚に移って、荏原営業所になっている。",
        "year": 1935,
        "yearEnd": null,
        "yearText": "昭和10年（1935年）3月23日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "ebara",
          "oi",
          "osaki"
        ],
        "categories": [
          "water",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1933-tamagawa-suido-enbun",
          "ev-1918-tamagawa-suido"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "suido-125nenshi",
            "locator": "統計資料等「事業及び経営計画の沿革」112〜113頁、「営業所の変遷」104〜105頁"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京の電話 その五十万加入まで 中』の年表 昭和10年3月23日の項"
          },
          {
            "ref": "smtrc-jiyugaoka-3",
            "locator": "節「『玉川水道』の施設」"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「上水道―玉川水道の市営化―」602〜605頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1936-ebara-bunjo",
        "name": "東京市中央卸売市場の荏原分場が開く",
        "summary": "昭和11年6月、東京市の中央卸売市場の荏原分場が業務を始めた。淀橋・豊島・足立とともに、市が計画した第2次の分場のひとつだった。",
        "description": "昭和7年7月に市議会が建設を決め、昭和10年3月に国の認可を受け、昭和11年5月に完成した。昭和12年に世田谷、昭和15年に調布の配給所も置かれた。年表には場所が書かれていないが、平成元年に閉じたときの荏原市場は、いまの西五反田三丁目にあった。",
        "year": 1936,
        "yearEnd": null,
        "yearText": "昭和11年（1936年）6月",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "life",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1989-ebara-shijo-heishi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-shijo-nenpyo",
            "locator": "昭和7年7月・10年3月・11年5月・6月・12年1月・15年12月の項"
          },
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節「調節池の整備状況」12頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1936-gotanda-eki-biru",
        "name": "五反田駅に、4階建ての駅の建物ができる",
        "summary": "昭和11年11月、池上線の五反田駅に、地上4階・地下1階の建物が完成した。",
        "description": "東急の社史は「五反田駅付属建物」と書く。池上線は昭和3年に五反田まで通じ、昭和2年には、五反田駅で乗り換えるための跨線橋を東京鉄骨橋梁が受注していた。橋梁の会社は、これを自社の本格的な橋の第1号とする。",
        "year": 1936,
        "yearEnd": null,
        "yearText": "昭和11年（1936年）11月",
        "era": "showa-pre",
        "areas": ["osaki"],
        "categories": [
          "building",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-ikegami-gotanda",
          "ev-1980-gotanda-tokyu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和3年6月17日・昭和11年11月の項、『東京鉄骨橋梁百年史』の年表 昭和2年の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1937-takamine-kenkyujo",
        "name": "三共の品川工場の研究部門が、高峰記念研究所になる",
        "summary": "昭和12年12月、三共は、品川工場のなかの研究部門を高峰記念研究所と名づけた。タカヂアスターゼを見つけた高峰譲吉の業績を記念した名だった。",
        "description": "終戦の直前には「皇国第45232工場研究部」と呼ばれた。昭和21年1月に、高峰研究所と名を改めた。",
        "year": 1937,
        "yearEnd": null,
        "yearText": "昭和12年（1937年）12月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1908-sankyo-shinagawa",
          "ev-1934-sankyo-rc",
          "ev-1998-sankyo-shinagawa-gosei-end"
        ],
        "relatedPeople": ["pe-takamine-jokichi"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共六十年史』の年表 昭和12年・昭和21年1月の項、『三共九十年史』の年表 昭和12年12月・昭和20年8月1日・昭和21年1月の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "五 近代編（二）明治後期の品川「三共合資会社品川工場の創設」255〜257頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1938-meidensha-haidenban",
        "name": "明電舎が、西品川に配電盤の工場を開く",
        "summary": "昭和13年4月、明電舎が西品川に、電気を分けて送る配電盤の工場を開いた。敷地は6,880坪で、232人が働いた。",
        "description": "翌年の10月30日には、戸越に明電舎の青年学校ができた。昭和18年8月1日には、大崎に診療所を開いている。",
        "year": 1938,
        "yearEnd": null,
        "yearText": "昭和13年（1938年）4月",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1913-meidensha-osaki"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『明電舎100年史 沿革・資料編』の年表 昭和13年4月・昭和14年10月30日・昭和18年8月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1938-gotanda-ginko-shiten",
        "name": "五反田や南品川に、銀行の支店が相次いで開く",
        "summary": "昭和13年6月16日に野村銀行が南品川5丁目に品川支店を、11月1日に安田銀行が五反田支店を開いた。五反田には、翌年の7月18日に三井銀行、昭和18年5月5日に住友銀行も支店を開いた。",
        "description": "三井銀行は昭和18年3月に第一銀行と合併して帝国銀行になった。引き継がれた五反田支店は、昭和20年5月24日の空襲で被災している。",
        "year": 1938,
        "yearEnd": 1943,
        "yearText": "昭和13年（1938年）6月16日〜昭和18年（1943年）5月5日",
        "era": "showa-pre",
        "areas": [
          "osaki",
          "shinagawa"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-ikegami-gotanda",
          "ev-1931-daiichi-ginko-osaki"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『野村銀行二十年史』の年表 昭和13年6月16日の項、『安田銀行六十年誌』の年表 昭和13年11月1日の項、『三井銀行八十年史』の年表 昭和14年7月18日・昭和20年5月24日の項、『住友銀行史』の年表 昭和18年5月5日の項、『創業100年史』（古河電気工業）の年表 昭和18年3月27日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1942-shinagawa-furyo-shuyojo",
        "name": "東品川に、連合国の捕虜を入れる品川俘虜収容所が置かれる",
        "summary": "昭和17年9月12日、東品川3丁目にあった京浜運河の建設事務所の建物を使って、品川俘虜収容所が開かれた。9月25日に、東京俘虜収容所の本所となった。",
        "description": "「俘虜」は捕虜のこと。戦争で捕らえた連合国の兵士が入れられた。昭和18年7月20日、本所は大森区の埋立地、いまの大田区平和島へ移った。移った先には、京浜運河の工事が止まって残った、完成していない埋立地が使われた。",
        "year": 1942,
        "yearEnd": 1943,
        "yearText": "昭和17年（1942年）9月12日〜昭和18年（1943年）7月20日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1939-keihin-unga-kojichaku",
          "ev-1943-shinagawa-furyo-byoin"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "pow-research-camps",
            "locator": "「東京俘虜収容所」「本所」の項"
          },
          {
            "ref": "smtrc-omori-6",
            "locator": "節「『平和島』の由来となった『東京俘虜収容所』」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1943-nikon-shinryojo",
        "name": "日本光学（いまのニコン）が、二葉町に診療所を開く",
        "summary": "昭和18年5月15日、日本光学工業が、荏原区二葉町に日本光学診療所を開いた。社史は「大井病院」とも書く。",
        "description": "会社は昭和9年3月14日に、大井工場の構内にも診療所を設けていた。昭和20年5月25日の空襲では、診療所や青年学校、資材の倉庫などが焼けた。",
        "year": 1943,
        "yearEnd": null,
        "yearText": "昭和18年（1943年）5月15日",
        "era": "showa-pre",
        "areas": ["ebara"],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-nikon-oi",
          "ev-1945-kojo-kushu-shoshitsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『光とミクロと共に ニコン75年史 資料集』の年表 昭和9年3月14日・昭和18年5月15日・昭和20年5月25日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1943-shinagawa-furyo-byoin",
        "name": "東品川の収容所の跡が、捕虜の病院「品川俘虜病院」になる",
        "summary": "昭和18年8月1日、東品川3丁目の捕虜収容所の跡に、品川俘虜病院が開かれた。東京の本所や分所から、病気の重い捕虜が移された。",
        "description": "戦後の戦犯裁判では、病院長が、捕虜への人体実験の罪に問われた。",
        "year": 1943,
        "yearEnd": null,
        "yearText": "昭和18年（1943年）8月1日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["war"],
        "certainty": "fact",
        "relatedEvents": ["ev-1942-shinagawa-furyo-shuyojo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "pow-research-camps",
            "locator": "「品川俘虜病院」の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1943-katsushima-ginko",
        "name": "できたばかりの勝島町に、帝国銀行が出張所を開く",
        "summary": "昭和18年10月1日、帝国銀行が勝島町に出張所を開いた。海軍省が埋め立てた土地に、勝島の名がついた年だった。",
        "description": "帝国銀行は、同じ年の3月に三井銀行と第一銀行が合併してできた銀行。出張所は、終戦のあとの昭和20年11月30日に廃止された。銀行は昭和23年にまた2つに分かれたため、出張所の開設も廃止も、第一銀行と三井銀行の両方の社史に同じ日付で載っている。",
        "year": 1943,
        "yearEnd": 1945,
        "yearText": "昭和18年（1943年）10月1日〜昭和20年（1945年）11月30日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1943-katsushima-meimei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『第一銀行史 下巻』の年表 昭和18年3月27日・10月1日・昭和20年11月30日・昭和23年2月4日の項、『三井銀行八十年史』の年表 昭和18年10月1日・昭和20年11月30日の項"
          },
          {
            "ref": "sgw-kushi-zokushiryo-1",
            "locator": "大井地区の地名「勝島・八潮地区」〔勝島〕100頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1944-keihin-eki-haishi",
        "name": "京浜線の北馬場駅や鈴ヶ森駅などが、戦争中に使われなくなる",
        "summary": "昭和19年11月10日、いまの京急線にあたる東急の京浜線で、北馬場駅や鈴ヶ森駅などが廃止された。",
        "description": "京浜電気鉄道は昭和17年5月に東急と合併し、東京急行電鉄の路線になっていた。昭和19年の5月1日には、鮫洲駅が川崎の側へ164メートル移っている。戦後、北馬場駅は昭和51年に南馬場駅とまとめられ、新馬場駅になった。いつから再び使われたかは、確かめられていない。",
        "year": 1944,
        "yearEnd": null,
        "yearText": "昭和19年（1944年）11月10日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "oi"
        ],
        "categories": [
          "transport",
          "war"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "『東急100年史』の年表は、同じ日に廃止された駅に浜川駅も挙げる。『東京急行電鉄50年史』の年表には、浜川駅は書かれていない。",
            "ref": "shibusawa-shashi",
            "locator": "『東急100年史』の年表 昭和19年11月10日の項"
          },
          {
            "claim": "京浜急行の年代記は、浜川・鈴ヶ森・総持寺の3駅を「休止」と書き、北馬場駅を挙げていない。",
            "ref": "keikyu-rekishikan",
            "locator": "年代記「統合期」の写真「浜川・鈴ヶ森・総持寺駅休止のポスター」"
          }
        ],
        "relatedEvents": [
          "ev-1976-shinbamba-eki",
          "ev-1970-keikyu-suzugamori-koka"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和19年5月1日・11月10日の項"
          },
          {
            "ref": "keikyu-rekishikan",
            "locator": "年代記「統合期」1942年の項、「発展期」1976年の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1945-kojo-kushu-shoshitsu",
        "name": "5月の空襲で、大崎や大井の工場と倉庫が相次いで焼ける",
        "summary": "昭和20年5月24日の空襲で、大崎の電気化学工業と、大井の三菱鉛筆の工場が全焼した。東京ガスの荏原の供給所と大崎の派出所も全焼した。",
        "description": "明電舎は23日の空襲で大崎の資材倉庫が全焼し、五反田の工場の一部を失った。25日には三共の品川工場の一部が、3月に続いて再び焼けた。同じ5月に、日本油脂の大崎工場と、日本精工の大崎工場の製品倉庫も焼けている。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）5月23日〜25日",
        "era": "showa-pre",
        "areas": [
          "osaki",
          "oi",
          "ebara",
          "shinagawa"
        ],
        "categories": [
          "war",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1945-0524-kushu",
          "ev-1938-maruzen-ebara",
          "ev-1943-nikon-shinryojo",
          "ev-1964-mitsubishi-enpitsu-honsha",
          "ev-1945-sankyo-gunju-kojo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『電気化学工業株式会社三十五年史』の年表 昭和20年5月24日の項、『時代を書きすすむ三菱鉛筆100年』の年表 昭和20年5月24日の項、『東京ガス百年史』の年表 昭和20年5月24日の項、『明電舎100年史 沿革・資料編』の年表 昭和20年5月23日の項、『三共百年史』の年表 昭和20年3月・5月25日の項、『日本油脂50年史』の年表 昭和20年5月の項、『日本精工五十年史 ベアリング その発達と技術』の年表 昭和20年5月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1945-jimusho-iten",
        "name": "都心の会社が、空襲や接収で事務所を品川に移す",
        "summary": "昭和20年3月、空襲でビルの中まで焼けた町田糸店が、南品川の町田報徳学舎を仮の事務所にした。夏には、高砂熱学工業が本店の事務所を、北品川3丁目の原邦造の邸宅に疎開させた。",
        "description": "大日本製糖は4月に事務所を五反田の池田山に移したが、5月の空襲で五反田の事務所を失った。終戦のあとの9月15日には、入っていた東京海上ビルを占領軍に接収された東海カーボンが、大井元芝町の工場の跡に仮の事務所を置いた。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）3月〜9月15日",
        "era": "showa-pre",
        "areas": [
          "shinagawa",
          "osaki",
          "oi"
        ],
        "categories": [
          "war",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1938-hara-tei",
          "ev-1945-0524-kushu"
        ],
        "relatedPeople": ["pe-hara-kunizo"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『町田百年略史』の年表 昭和20年3月の項、『高砂熱学工業70年の歩み』の年表 昭和20年の項、『日糖六十五年史』の年表 昭和20年4月・5月の項、『東海カーボン六十五年史』の年表 昭和20年9月15日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1952-shoken-gotanda",
        "name": "証券会社が、五反田と大井町に店を出し始める",
        "summary": "昭和27年9月10日、日興証券が、五反田の白木屋のなかに投資の相談所を開いた。翌年の11月には山一証券も、五反田2丁目に営業所を開いた。",
        "description": "大井町の近くの大井鎧町にも、昭和30年11月18日に山一証券、昭和34年10月22日に日興証券が営業所を開いた。日興証券の大井町の支店は、昭和39年12月26日に閉じている。山種証券も、同じ年の10月に五反田の営業所を閉じた。",
        "year": 1952,
        "yearEnd": 1959,
        "yearText": "昭和27年（1952年）9月10日〜昭和34年（1959年）10月22日",
        "era": "showa-post",
        "areas": [
          "osaki",
          "oi"
        ],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1928-shirokiya-gotanda"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『五十年史 資料編』（日興証券）の年表 昭和27年9月10日・昭和34年10月22日・昭和39年12月26日の項、『山一証券史』の年表 昭和28年11月17日・昭和30年11月18日の項、『山種証券50史話』の年表 昭和39年10月31日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1952-trolleybus-gotanda-shinsei",
        "name": "五反田駅と昭和医大前を結ぶトロリーバスが計画される",
        "summary": "昭和27年12月8日、東急が、五反田駅から昭和医大前までを走るトロリーバスの特許を申請した。路線を開くための許可にあたる。",
        "description": "目黒駅から中根町までの路線も、あわせて申請した。東京では、同じ年の5月に都営のトロリーバスが今井橋〜上野間で走り始めていた。東急の2冊の社史の年表に、この路線が開業した記録は見つからなかった。",
        "year": 1952,
        "yearEnd": null,
        "yearText": "昭和27年（1952年）12月8日",
        "era": "showa-post",
        "areas": [
          "osaki",
          "ebara"
        ],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1956-trolleybus-shinagawa-ikebukuro",
          "ev-1946-showa-ika-daigaku"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京急行電鉄50年史』の年表 昭和27年5月20日・12月8日の項、『東急100年史』の年表 昭和27年12月8日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1954-oi-kojo-keikinzoku",
        "name": "国鉄の大井工場で、軽い金属を使った電車ができる",
        "summary": "昭和29年8月12日、国鉄の大井工場で、車体の内側のつくりに軽金属を使った新しい電車6両が完成した。",
        "description": "日本軽金属の社史の年表に載る。電車の形式や、どの線を走ったかは書かれていない。",
        "year": 1954,
        "yearEnd": null,
        "yearText": "昭和29年（1954年）8月12日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "industry",
          "transport"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1915-oi-kojo",
          "ev-1946-oi-kojo-postwar"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本軽金属二十年史』の年表 昭和29年8月12日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1964-mitsubishi-enpitsu-honsha",
        "name": "三菱鉛筆が、本社を大井に移す",
        "summary": "昭和39年3月5日、三菱鉛筆が、工場のある大井に本社を移した。",
        "description": "大井工場は昭和20年5月の空襲で全焼したが、翌年には鉛筆づくりを再開していた。昭和43年11月に黒い芯をつくる部門が群馬の工場へ移り始め、昭和44年8月19日、大井工場の焼成炉が火を止めて、50年の歴史を閉じた。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）3月5日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1916-masaki-ichikawa-oimachi-iten",
          "ev-1925-masaki-yamato-gappei",
          "ev-1945-kojo-kushu-shoshitsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『時代を書きすすむ三菱鉛筆100年』の年表 昭和20年5月24日・昭和21年3月・昭和39年3月5日・昭和43年11月11日・昭和44年8月19日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1965-osaki-hifuku-kojo-haishi",
        "name": "国鉄の大崎の被服工場が廃止される",
        "summary": "昭和40年5月31日かぎりで、国鉄の大崎の被服工場が廃止された。大宮の被服工場も、同じ日に廃止された。",
        "description": "大正14年には、関東大震災で焼けた鉄道の被服工場が、南品川の三ツ木に移っていた。社史の年表には大崎の工場の所在地が書かれておらず、同じ工場かどうかは確かめられていない。",
        "year": 1965,
        "yearEnd": null,
        "yearText": "昭和40年（1965年）5月31日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1925-hifuku-kojo-mitsugi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本国有鉄道百年史 年表』の昭和40年5月29日の項"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本国有鉄道百年史 年表』 大正14年4月15日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1967-shutoko-2go",
        "name": "首都高速2号線が、戸越まで開通する",
        "summary": "昭和42年9月30日、中央区の銀座から戸越までの首都高速2号線が開通した。全体の長さは8.5キロメートル。",
        "description": "「2号目黒線」とも呼ばれる。高架の下には、昭和43年から、移転の難しい地権者のために、事務所や店の建物が設けられて貸し出された。",
        "year": 1967,
        "yearEnd": null,
        "yearText": "昭和42年（1967年）9月30日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": [
          "transport",
          "road"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "東急車輛製造の社史の年表は、昭和39年（1964年）8月1日に首都高速道路の1・2号線が開通したとする。2号線のどの区間かは書かれていない。戸越までの全線は昭和42年度に使われ始めたとする都の資料と合わせ、この項目は昭和42年とした。",
            "ref": "shibusawa-shashi",
            "locator": "『美しい時代の創造 東急車輛50年史』の年表 昭和39年8月1日の項"
          }
        ],
        "relatedEvents": ["ev-1963-shutoko-haneda-sen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『大和運輸五十年史』の年表 昭和42年9月30日の項"
          },
          {
            "ref": "tokyo-kansa-shutoko-2003",
            "locator": "表1「首都高速道路事業の現況」、2号目黒線高架下の附帯事業の説明"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1968-minamishinagawa-mansion",
        "name": "三菱系の会社が、南品川を皮切りに分譲マンションを建て始める",
        "summary": "昭和43年、三菱地所の子会社の菱和不動産が、南品川マンションを完成させた。この会社が分譲マンションの建設に進み出た、最初の例とされる。",
        "description": "三菱地所も、昭和45年12月11日に御殿山パークハウスを、昭和46年2月12日にゼームス坂パークハウスを完成させ、分譲した。",
        "year": 1968,
        "yearEnd": 1971,
        "yearText": "昭和43年（1968年）〜昭和46年（1971年）2月12日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": [
          "building",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1971-togoshi-koen-mansion-hantai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三菱の百年』の年表 昭和43年の項、『丸の内百年のあゆみ 三菱地所社史 資料・年表・索引』の年表 昭和45年1月・4月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1969-ryokinkyoku-gotanda",
        "name": "電話料金を計算する東京料金局が、五反田に移る",
        "summary": "昭和44年11月6日、電電公社の東京料金局の五反田庁舎が完成し、電話料金の計算に使うコンピューターが動き始めた。引っ越しは12月24日に終わった。",
        "description": "工事は昭和41年10月に始まった。昭和42年4月23日には、品川電話局も開いている。",
        "year": 1969,
        "yearEnd": null,
        "yearText": "昭和44年（1969年）11月6日〜12月24日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "life",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1926-ebara-denwakyoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京の電信電話 続・東京の電話 下』の年表 昭和41年10月6日・昭和42年4月23日・昭和44年11月6日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1973-mitsubishi-oi-sagamihara",
        "name": "三菱重工の大井工場が、相模原への移転を終える",
        "summary": "昭和48年4月1日、三菱重工業の東京製作所の大井工場が、神奈川県相模原市への移転を終えた。東京製作所は相模原製作所と名を改めた。",
        "description": "昭和3年に三菱航空機の東京製作所の工場となり、戦車や、戦後はブルドーザーをつくってきた工場だった。",
        "year": 1973,
        "yearEnd": null,
        "yearText": "昭和48年（1973年）4月1日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "industry",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-mitsubishi-oi",
          "ev-1950-mitsubishi-bulldozer"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『海に陸にそして宇宙へ 続三菱重工業社史 1964-1989 資料編』の年表 昭和48年4月1日の項"
          },
          {
            "ref": "sgw-kushi-tsushi-ge",
            "locator": "七 昭和編「日本光学と三菱航空機株式会社東京製作所の設立」541〜544頁"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『三菱日本重工業株式会社史』の年表 昭和25年2月・昭和26年3月・昭和31年12月21日・昭和35年6月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1973-tokyo-kamotsu-terminal",
        "name": "大井ふ頭に、東京貨物ターミナル駅が開業する",
        "summary": "昭和48年10月1日、国鉄の東京貨物ターミナル駅が開業した。いまの八潮3丁目にある、鉄道の貨物の駅。",
        "description": "国鉄は昭和44年7月18日に「大井貨物ターミナル」の建設を決めていた。昭和46年には、近くのコンテナふ頭が一足先に使われ始めている。",
        "year": 1973,
        "yearEnd": null,
        "yearText": "昭和48年（1973年）10月1日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1971-oi-container-futo",
          "ev-1975-oi-container-futo-zen"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『ヤマト運輸70年史』の年表 昭和48年10月1日の項、『陸と海と空と 日本通運創業115年・創立50年の歩み』の年表 昭和48年10月の項、『大和運輸五十年史』の年表 昭和44年7月18日の項"
          },
          {
            "ref": "jrf-railgate-2019",
            "locator": "「東京レールゲートWEST概要」"
          },
          {
            "ref": "tokyo-kowan-enkaku",
            "locator": "2 東京港沿革抜粋年表 9頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1976-shutoko-tokyoko-tunnel",
        "name": "首都高速湾岸線の、東京港トンネルが開通する",
        "summary": "昭和51年8月12日、海の底をくぐる首都高速湾岸線の東京港トンネルが開通した。",
        "description": "函の形の大きな部品を海の底に沈めてつなぐ「沈埋」の方法でつくられた。大林組の社史は、この工事が昭和45年12月に始まったとし、国内で最初の超大型のものとする。昭和53年1月20日には、大井ふ頭から新木場、千葉県の浦安までの湾岸道路が通じた。のちに、八潮2丁目と江東区青海1丁目を結ぶ国道357号の東京港トンネルが、これに並べて造られた。",
        "year": 1976,
        "yearEnd": null,
        "yearText": "昭和51年（1976年）8月12日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-2016-tokyoko-tunnel-357"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『若築建設百年史』の年表 昭和51年8月12日の項、『大林組八十年史』の年表 昭和45年12月の項、『モビリティライフの創造 神奈川トヨタ50年の軌跡』の年表 昭和53年1月20日の項"
          },
          {
            "ref": "ktr-tokyoko-tunnel",
            "locator": "「事業の目的」「事業の概要」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1980-gotanda-tokyu",
        "name": "五反田駅前に東急五反田ビルができ、「五反田とうきゅう」が開店する",
        "summary": "昭和55年2月20日、池上線の五反田駅前に東急五反田ビルが開業し、スーパーの「五反田とうきゅう」が開店した。",
        "description": "東急の社史は、都市型の大型店とする。工事は昭和53年3月に始まっていた。",
        "year": 1980,
        "yearEnd": null,
        "yearText": "昭和55年（1980年）2月20日",
        "era": "showa-post",
        "areas": ["osaki"],
        "categories": [
          "life",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1928-shirokiya-gotanda",
          "ev-1936-gotanda-eki-biru"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東急100年史』の年表 昭和55年2月20日の項、『東急建設の二十五年 資料編』の年表 昭和53年3月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1983-omori-yashio-bus",
        "name": "大森駅と八潮パークタウンを結ぶバスが走り始める",
        "summary": "昭和58年3月25日、京浜急行が、大森駅と八潮パークタウンのあいだの8.5キロメートルを結ぶバスを走らせ始めた。",
        "description": "入居が始まった年だった。4月5日には、大和銀行が八潮に出張所を開いた。",
        "year": 1983,
        "yearEnd": null,
        "yearText": "昭和58年（1983年）3月25日",
        "era": "showa-post",
        "areas": ["yashio"],
        "categories": [
          "transport",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1983-yashio-parktown-nyukyo"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『京浜急行90年史 写真でつづる最近10年のあゆみ』の年表 昭和58年3月25日の項、『大和銀行七十年史』の年表 昭和58年の項"
          },
          {
            "ref": "sgw-koho-20160901",
            "locator": "広報しながわ（2016年9月1日号・区制70周年特集号）3頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1989-ebara-shijo-heishi",
        "name": "荏原市場が、大田市場の開業にあわせて閉じる",
        "summary": "平成元年5月、大田市場で野菜と果物の取引が始まり、いまの西五反田三丁目にあった東京都中央卸売市場の荏原市場が廃止された。神田市場も、同じときに廃止された。",
        "description": "昭和11年に開いた東京市の荏原分場が前身にあたる。昭和47年3月に世田谷市場が開いたときには、荏原市場の世田谷・調布・玉川の3つの分場がなくなっていた。跡地の地下には、目黒川の水をためる調節池がつくられた。",
        "year": 1989,
        "yearEnd": null,
        "yearText": "平成元年（1989年）5月",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "life",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2002-ebara-chosetsuchi",
          "ev-1936-ebara-bunjo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "tokyo-shijo-nenpyo",
            "locator": "昭和11年6月・昭和47年3月・平成元年5月の項"
          },
          {
            "ref": "tokyo-megurogawa-seibi-2024",
            "locator": "第2章第1節「調節池の整備状況」12頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1990-gotenyama-hills",
        "name": "北品川に「御殿山ヒルズ」ができる",
        "summary": "平成2年7月、森ビル開発の「御殿山ヒルズ」の建物が完成した。",
        "description": "工事は昭和62年4月に始まり、鹿島建設などが共同で建てた。区は平成16年の区議会の委員会で、北品川四丁目の御殿山ヒルズを、街区ごとに建物の高さや容積率の上限などを定める「特定街区」の制度を使った、区内の3か所のひとつに挙げている。",
        "year": 1990,
        "yearEnd": null,
        "yearText": "平成2年（1990年）7月",
        "era": "heisei-reiwa",
        "areas": [
          "shinagawa"
        ],
        "categories": [
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『鹿島建設社史 1970年～2000年 付録・年表』の年表 昭和62年4月・平成2年7月の項"
          },
          {
            "ref": "sgw-machizukuri-iinkai-20040701",
            "locator": "地区計画についての都市計画課長の説明、特定街区の制度を活用した地区の段落"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1994-sumitomo-jukikai-osaki",
        "name": "住友重機械工業が、本社を大手町から大崎へ移す",
        "summary": "平成6年8月1日、住友重機械工業が、本社を千代田区の大手町から大崎に移した。都内に8つあった事務所も、大崎にまとめた。",
        "description": "大きなメーカーが、ほかの場所から品川区内へ本社の機能を移す動きは、その後も続いた。平成11年5月に神戸製鋼所の東京本社が北品川へ、平成19年8月に日本製鋼所の本社が大崎へ移っている。",
        "year": 1994,
        "yearEnd": null,
        "yearText": "平成6年（1994年）8月1日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1982-osaki-fukutoshin",
          "ev-2007-thinkpark-tower"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『浦賀・追浜百年の航跡 1897-1997』の年表 平成6年8月1日の項、『神戸製鋼100年 1905-2005』の年表 平成11年5月の項、『日本製鋼所百年史 鋼と機械とともに』の年表 平成19年8月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1997-meguro-chika-home",
        "name": "東急の目黒駅が、地下のホームに移る",
        "summary": "平成9年7月27日、上大崎にある目黒駅で、東急の目蒲線が地下の新しいホームを使い始めた。",
        "description": "3年後の平成12年9月、地下に移った目黒駅を通じて、目黒線と名を変えた電車が、地下鉄の南北線・都営三田線と直通し始めた。",
        "year": 1997,
        "yearEnd": null,
        "yearText": "平成9年（1997年）7月27日",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-2000-mekama-chikatetsu-chokutsu",
          "ev-2006-meguro-sen-rittai",
          "ev-1923-meguro-kamata-line",
          "ev-1929-meguro-toyoko-shokudo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東急100年史』の年表 平成9年7月27日の項"
          },
          {
            "ref": "meguro-tayori-18",
            "locator": "「目蒲線開業100周年」3頁"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1921-sankyo-gosei-shu-jikkenjo",
        "name": "三共の品川工場に、合成酒の実験所が開かれる",
        "summary": "大正10年9月、三共が品川工場の構内に、合成酒の実験所を開いた。",
        "description": "鈴木梅太郎の指導を受けた実験所で、三共の社史は、日本で合成清酒をつくり始めるきっかけになったとする。",
        "year": 1921,
        "yearEnd": null,
        "yearText": "大正10年（1921年）9月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1908-sankyo-shinagawa",
          "ev-1923-sankyo-gosei-seishu"
        ],
        "relatedPeople": ["pe-suzuki-umetaro"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共六十年史』の年表 大正10年9月の項、『三共九十年史』の年表 大正10年9月の項、『三共百年史』の年表 大正10年9月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1921-sankyo-chloropicrin",
        "name": "三共の品川工場で、燻蒸殺虫剤のクロルピクリンの研究が仕上がる",
        "summary": "大正10年4月、三共の品川工場で、燻蒸殺虫剤のクロルピクリン（商品名コクゾール）の研究が仕上がった。",
        "description": "鈴木梅太郎が顧問として研究したもので、製造は向島工場で始まった。三共の社史は、同社の農薬づくりの出発点とする。",
        "year": 1921,
        "yearEnd": null,
        "yearText": "大正10年（1921年）4月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1908-sankyo-shinagawa"],
        "relatedPeople": ["pe-suzuki-umetaro"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共六十年史』の年表 大正10年4月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1922-sankyo-vitamin-ad",
        "name": "三共の品川工場で、鱈の肝油からビタミンADが取り出される",
        "summary": "大正11年、三共の品川工場で、鱈の肝油からビタミンADを取り出すことに成功した。",
        "description": "ビタミンをつくる部門は、昭和21年1月に葛飾区の亀有に新しくできた工場へ移された。",
        "year": 1922,
        "yearEnd": null,
        "yearText": "大正11年（1922年）",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1908-sankyo-shinagawa"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共六十年史』の年表 大正11年の項、『三共八十年史』の年表 昭和21年1月の項、『三共九十年史』の年表 昭和21年1月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1923-sankyo-gosei-seishu",
        "name": "品川工場で合成清酒がつくられ、三共の関係会社の大和醸造ができる",
        "summary": "大正12年2月、三共の品川工場で合成清酒が完成し、関係会社の大和醸造株式会社が設立された。",
        "description": "資本金は100万円で、鈴木梅太郎の指導で品川工場がつくった合成清酒を売り出すための会社だった。2年前の大正10年9月に、工場の構内に実験所が開かれていた。",
        "year": 1923,
        "yearEnd": null,
        "yearText": "大正12年（1923年）2月",
        "era": "taisho",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1921-sankyo-gosei-shu-jikkenjo"],
        "relatedPeople": ["pe-suzuki-umetaro"],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共六十年史』の年表 大正12年2月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1945-sankyo-gunju-kojo",
        "name": "三共の品川工場が、軍需工場に指定される",
        "summary": "昭和20年3月26日、厚生大臣が三共の品川工場を軍需工場に指定した。",
        "description": "同じ月に、空襲で品川工場の一部が焼け、5月にも再び焼けた。同年12月には、工場の研究部が「品川工場研究部」と呼ばれるようになった。",
        "year": 1945,
        "yearEnd": null,
        "yearText": "昭和20年（1945年）3月26日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": [
          "war",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1945-kojo-kushu-shoshitsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共百年史』の年表 昭和20年3月26日・12月1日の項、『三共六十年史』の年表 昭和20年3月・3月26日・5月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1998-sankyo-shinagawa-gosei-end",
        "name": "三共の品川工場で、薬の合成の作業が終わる",
        "summary": "平成10年3月31日、三共の品川工場で、薬の合成の作業が終わった。",
        "description": "品川工場は、明治41年に品川硝子会社の跡を買ってつくられた三共の工場だった。",
        "year": 1998,
        "yearEnd": null,
        "yearText": "平成10年（1998年）3月31日",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1908-sankyo-shinagawa",
          "ev-1937-takamine-kenkyujo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『三共百年史』の年表 平成10年3月31日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1924-nikon-honten-mita",
        "name": "日本光学工業が本店を芝区の三田へ移し、大井は「大井工場」になる",
        "summary": "大正13年5月1日、日本光学工業が本店を芝区三田豊岡町に移した。東京支店をなくし、大井と芝の工場をそれぞれ「大井工場」「芝工場」と呼ぶことにした。",
        "description": "大井町に本店を置いてから6年めのことだった。本店は、昭和8年に大井へ戻った。",
        "year": 1924,
        "yearEnd": null,
        "yearText": "大正13年（1924年）5月1日",
        "era": "taisho",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1918-nikon-oi",
          "ev-1933-nikon-honten-oi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『50年の歩み』（日本光学工業）の年表 大正13年5月1日の項、『光とミクロと共に ニコン75年史 資料集』の年表 大正13年5月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1933-nikon-honten-oi",
        "name": "日本光学工業が、本店を大井森前町へ移す",
        "summary": "昭和8年5月28日、日本光学工業が本店を大井森前町5447番地に移した。登記は6月15日だった。",
        "description": "大正13年に本店が芝区の三田へ移ってから、9年がたっていた。この年には、大井の工場に4階建ての1号館も建った。",
        "year": 1933,
        "yearEnd": null,
        "yearText": "昭和8年（1933年）5月28日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1924-nikon-honten-mita",
          "ev-1933-nikon-oi-1gokan",
          "ev-1918-nikon-oi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『50年の歩み』（日本光学工業）の年表 昭和8年5月28日の項、『光とミクロと共に ニコン75年史 資料集』の年表 昭和8年5月28日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1938-nikon-oi-koin-yoseijo",
        "name": "日本光学の大井工場に、工員養成所が開かれる",
        "summary": "昭和13年4月1日、日本光学工業が大井に工員養成所を開き、第1期生73人を迎えた。",
        "description": "工場で働く人を、会社の中で育てるための施設だった。",
        "year": 1938,
        "yearEnd": null,
        "yearText": "昭和13年（1938年）4月1日",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1918-nikon-oi"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『光とミクロと共に ニコン75年史 資料集』の年表 昭和13年4月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1964-nikon-belgium-oh",
        "name": "日本光学の大井製作所を、ベルギー国王ボードワン1世の一行が視察する",
        "summary": "昭和39年1月22日、ベルギー国王ボードワン1世の一行が、日本光学工業の大井製作所を視察した。",
        "description": "日本光学の社史の年表に載る。",
        "year": 1964,
        "yearEnd": null,
        "yearText": "昭和39年（1964年）1月22日",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1933-nikon-oi-1gokan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『50年の歩み』（日本光学工業）の年表 昭和39年1月22日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1936-nippon-hodo-shinagawa",
        "name": "日本鋪道が、品川の埋立地を買って格納所と試験研究所を置く",
        "summary": "昭和11年6月8日、日本鋪道が、品川の埋立地1,300坪を東京府から買った。",
        "description": "同じ年の12月に、この土地へ「品川格納所」を開いた。東京の日石有楽ビルの地下にあった試験室も品川へ移し、「試験研究所」と名を改めた。戦後の昭和33年6月には東品川4丁目21に研修所を置き、品川の格納所は8月にモータープールに格上げされた。",
        "year": 1936,
        "yearEnd": null,
        "yearText": "昭和11年（1936年）6月8日",
        "era": "showa-pre",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『日本鋪道五十年史』の年表 昭和11年6月8日の項、『日本鋪道五十年史』の年表 昭和11年12月の項、『日本鋪道五十年史』の年表 昭和33年6月18日の項、『日本鋪道五十年史』の年表 昭和33年8月1日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1957-shinagawa-todai-shoto",
        "name": "品川灯台の消灯式が開かれる",
        "summary": "昭和32年3月7日、品川灯台の消灯式が開かれた。",
        "description": "電話の歴史をまとめた本の年表に載る。品川歴史館の「昭和100年 しながわめぐり」展の資料目録には、昭和32年以前の写真として「品川第二台場と品川灯台」が挙がっている。",
        "year": 1957,
        "yearEnd": null,
        "yearText": "昭和32年（1957年）3月7日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["transport"],
        "certainty": "fact",
        "relatedEvents": ["ev-1870-shinagawa-todai"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京の電話 その五十万加入まで 下』の年表 昭和32年3月7日の項"
          },
          {
            "ref": "sgw-rekishikan-showa100-list",
            "locator": "資料目録 1頁「品川第二台場と品川灯台」"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1969-shinagawa-gas-turbine",
        "name": "東京電力の品川発電所に、ガスタービンの設備ができる",
        "summary": "昭和44年8月12日、東京電力の品川火力発電所で、ガスタービンが出力2万8,000キロワットで運転を始めた。10月31日には、最終の出力が3万キロワットになった。",
        "description": "東京電力の社史の年表が、会社の動きとして載せる。四国電力の社史の年表は、これを8月に出力3万キロワットの設備ができたと書いていて、運転開始と最終出力の時点が一つになっている。",
        "year": 1969,
        "yearEnd": null,
        "yearText": "昭和44年（1969年）8月12日",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": ["ev-1960-shinagawa-karyoku"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京電力三十年史』の年表 昭和44年8月12日の項"
          },
          {
            "ref": "shibusawa-shashi",
            "locator": "『四国電力20年のあゆみ』の年表 昭和44年8月の項"
          }
        ],
        "variants": [
          {
            "claim": "四国電力の社史の年表は、昭和44年8月に品川発電所で出力3万キロワットのガスタービンの設備ができたとする。東京電力の社史の年表では、8月12日の運転開始は2万8,000キロワット、3万キロワットになったのは10月31日の最終出力とされる。",
            "ref": "shibusawa-shashi",
            "locator": "『四国電力20年のあゆみ』の年表 昭和44年8月の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1970-tepco-shinagawa-shisha",
        "name": "東京電力の小山支社が移転し、品川支社になる",
        "summary": "昭和45年12月14日、東京電力の小山支社が移転して、名前を品川支社に改めた。",
        "description": "移転先は、年表には書かれていない。",
        "year": 1970,
        "yearEnd": null,
        "yearText": "昭和45年（1970年）12月14日",
        "era": "showa-post",
        "areas": ["ebara"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "shibusawa-shashi",
            "locator": "『東京電力三十年史』の年表 昭和45年12月14日の項"
          }
        ],
        "verifiedAt": "2026-12-16"
      },
      {
        "id": "ev-1392-minatobune-cho",
        "name": "「湊船帳」に、品川に着いた船の名と船主・問が書き上げられる",
        "summary": "明徳3年（1392年）の「湊船帳」に、品川に着いた船の船名・船主・問（廻船業者）が書き上げられた。",
        "description": "称名寺に伝わり、神奈川県立金沢文庫が保管する帳面で、正月から8月までの分が残る。解説シートは、南北朝時代の品川湊のにぎわいを伝える史料の一つとして載せる。",
        "year": 1392,
        "yearEnd": null,
        "yearText": "明徳3年（1392年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "transport",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1378-shinagawa-minato-hobetsusen"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-28",
            "locator": "1頁「太平洋海運と品川」、湊船帳の図版と図注"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1633-goten-umazoroe",
        "name": "品川御殿で、将軍家光の馬揃えが行われる",
        "summary": "寛永10年（1633年）8月、品川御殿で馬揃え（閲兵式）が行われた。このときの御殿は、仮のものだった。",
        "description": "解説シートは、歴代の将軍のなかで最も品川を訪れたのは三代家光で、品川への御成は18年間で200回近くになるとする。茶会や鷹狩のほか、馬揃えのような幕府の重要な行事にも、品川御殿が使われた。",
        "year": 1633,
        "yearEnd": null,
        "yearText": "寛永10年（1633年）8月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1640-gotenyama-chakai",
          "ev-1702-goten-fire"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-29",
            "locator": "1頁「徳川家光の品川御成」、2頁「御殿山の大茶会」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1634-myokokuji-garan-saiken",
        "name": "家光が、妙国寺の五重塔を含む伽藍を再建する",
        "summary": "寛永11年（1634年）、徳川家光が南品川の妙国寺（現・天妙国寺）で、五重塔を含む伽藍を再建した。",
        "description": "解説シートによれば、家光は東海寺を建てる前には、妙国寺へ多くの寄進をしていた。この五重塔は、元禄15年に焼けた。",
        "year": 1634,
        "yearEnd": null,
        "yearText": "寛永11年（1634年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1614-gojunoto-fall",
          "ev-1702-gojunoto-fire"
        ],
        "relatedPeople": ["pe-tokugawa-iemitsu"],
        "relatedPlaces": ["pl-11e5d5f153"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-29",
            "locator": "2頁「御殿山の大茶会」（家光の足跡）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1636-kobori-enshu-kencha",
        "name": "品川御殿で、小堀遠州による献茶が行われる",
        "summary": "寛永13年（1636年）5月21日、小堀遠州による献茶が、品川御殿で行われた。このときまでに、林に囲まれた御殿が整えられていた。",
        "description": "解説シートは、家光の在世中に品川で開かれた茶会を、自ら亭主になったものを含めて22回と数える。寛永17年9月の毛利秀元の茶会は、そのなかで最大の規模だった。",
        "year": 1636,
        "yearEnd": null,
        "yearText": "寛永13年（1636年）5月21日",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1640-gotenyama-chakai"],
        "relatedPeople": ["pe-kobori-enshu"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-29",
            "locator": "2頁「御殿山の大茶会」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1638-irukibashi-nanka",
        "name": "居木橋南瓜の栽培が始まったと伝わる",
        "summary": "寛永15年（1638年）、上方から取り寄せた種を、居木橋村の名主に栽培させたのが、居木橋南瓜の始まりと伝わる。",
        "description": "解説シートによれば、禅僧の沢庵が、家光に東海寺の開山を命じられた年の話という。皮が多くの突起でおおわれた縮緬南瓜で、荏原郡と近くの村々に広まり、昭和の初めまで関東地方で広く栽培された。",
        "year": 1638,
        "yearEnd": null,
        "yearText": "寛永15年（1638年）",
        "era": "kinsei",
        "areas": ["osaki"],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "tradition",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-14",
            "locator": "1頁「品川産の江戸野菜」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1660-tokaiji-ezu",
        "name": "東海寺の想絵図が描かれる",
        "summary": "万治3年（1660年）に描かれた東海寺の想絵図は、東海寺に残る最も古い境内絵図とされる。",
        "description": "絵図には、本坊・開山塔と、長松院・妙解院・臨川院・雲了院・春雨庵などの塔頭が描かれる。解説シートは、東海寺を、朱印領500石、47,666坪の広大な寺域で、最盛期に17の塔頭があった大寺とする。東海寺の所蔵で、品川歴史館に寄託されている。",
        "year": 1660,
        "yearEnd": null,
        "yearText": "万治3年（1660年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["temple"],
        "certainty": "fact",
        "relatedEvents": ["ev-1638-tokaiji"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-f0dec3262a"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-27",
            "locator": "2頁「東海寺の境内」、図注「東海寺想絵図」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1671-togoshi-ezu",
        "name": "熊本藩戸越屋敷の全体を描いた「戸越御屋敷惣御絵図」ができる",
        "summary": "寛文11年（1671年）、熊本藩戸越屋敷の全体を描いた「戸越御屋敷惣御絵図」ができた。",
        "description": "屋敷は、中央を南北に走る馬場で東西に分かれ、東側の庭園には御殿の群れと築山・園池があった。西側の庭園は東の2倍以上の広さで、琵琶湖に見立てた大きな泉水があった。東側は、いまの戸越公園の敷地とほぼ重なる。絵図は永青文庫が所蔵する。",
        "year": 1671,
        "yearEnd": null,
        "yearText": "寛文11年（1671年）",
        "era": "kinsei",
        "areas": [
          "ebara"
        ],
        "categories": [
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1662-togoshi-shimoyashiki-hairyo",
          "ev-1678-togoshi-yashiki-shoshitsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "1頁図版、2頁「熊本藩戸越屋敷図」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1678-togoshi-yashiki-shoshitsu",
        "name": "熊本藩の戸越屋敷が、御茶屋からの出火で焼ける",
        "summary": "延宝6年（1678年）、熊本藩の戸越屋敷が、御茶屋からの出火で焼けた。",
        "description": "解説シートが、戸越屋敷のその後の歩みの一つとして書く。出火の原因や焼けた範囲は、書かれていない。",
        "year": 1678,
        "yearEnd": null,
        "yearText": "延宝6年（1678年）",
        "era": "kinsei",
        "areas": [
          "ebara"
        ],
        "categories": [
          "war",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1671-togoshi-ezu",
          "ev-1700-togoshi-aitaigae"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "2頁「熊本藩戸越屋敷図」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1685-goten-shuzen",
        "name": "品川御殿が、角田川御殿とともに修繕される",
        "summary": "貞享2年（1685年）8月、品川御殿が角田川御殿とともに修繕された。",
        "description": "17年後の元禄15年2月、品川御殿は麻布御殿とともに焼け、再建されなかった。",
        "year": 1685,
        "yearEnd": null,
        "yearText": "貞享2年（1685年）8月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["building"],
        "certainty": "fact",
        "relatedEvents": ["ev-1702-goten-fire"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-29",
            "locator": "2頁「元禄15年の焼失とその後」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1700-togoshi-aitaigae",
        "name": "戸越屋敷の拝領地の一部が、相対替で幕府の預り地になる",
        "summary": "元禄13年（1700年）、戸越屋敷の拝領地の一部が、他家と屋敷を取り替える相対替のため、幕府の預り地になった。",
        "description": "預り地になった部分も、宝暦8年（1758）までは、細川家が管理していた。",
        "year": 1700,
        "yearEnd": null,
        "yearText": "元禄13年（1700年）",
        "era": "kinsei",
        "areas": [
          "ebara"
        ],
        "categories": [
          "site"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1678-togoshi-yashiki-shoshitsu",
          "ev-1758-togoshi-shimoyashiki-henjo"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-18",
            "locator": "2頁「熊本藩戸越屋敷図」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1804-seikei-zusetsu-shinagawa-kabu",
        "name": "『成形図説』に、品川蕪が載る",
        "summary": "文化元年（1804年）に、薩摩藩が編んだ『成形図説』の菜蔬部に、品川蕪が紹介された。",
        "description": "薩摩藩主の島津重豪が進めた編纂で、品川の蕪は幕府に納められたと書かれる。根がやや長い長蕪で、漬け物の材料として重んじられた。解説シートは、京浜急行の駅名に残る青物横丁を、品川宿に接した青物市場があった場所とする。",
        "year": 1804,
        "yearEnd": null,
        "yearText": "文化元年（1804年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-14",
            "locator": "2頁「品川産の江戸野菜」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1843-shukueki-chosa",
        "name": "幕府の宿駅調査で、品川宿の本陣と脇本陣の数が記録される",
        "summary": "天保14年（1843年）、幕府の道中奉行が五街道の宿駅を調べ、品川宿には、北品川宿に本陣1軒、南品川宿と歩行新宿に脇本陣1軒ずつがあると記録された。",
        "description": "解説シートは、本陣を勅使・公家・大名・幕府の役人などが泊まる宿、脇本陣を本陣が満室のときに使う宿とし、庶民は本陣を使えなかったとする。",
        "year": 1843,
        "yearEnd": null,
        "yearText": "天保14年（1843年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1771-honjin-fire"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-13",
            "locator": "2頁「宿泊施設」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1843-meshimori-hatago-92",
        "name": "品川宿に、食売旅籠屋が92軒あると記録される",
        "summary": "天保14年（1843年）3月の品川宿の記録に、食売女を置いた旅籠屋（食売旅籠屋）が92軒あると書かれた。",
        "description": "『宿方明細書上帳』という、品川宿の公式の記録による。解説シートは、品川宿を、昼夜を問わずにぎわった宿場とする。",
        "year": 1843,
        "yearEnd": null,
        "yearText": "天保14年（1843年）3月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "life",
          "industry"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1764-meshimori-500"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-13",
            "locator": "1頁「東海道の首駅」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1845-goten-ato-meisaicho",
        "name": "品川宿の明細帳に、御殿の跡地の礎石が残ると記される",
        "summary": "弘化2年（1845年）9月の品川宿の明細帳に、御殿山の北に、御殿の跡地として礎石が残っていると記された。",
        "description": "跡地は、8間に6間（約14.4メートル×10.8メートル）の規模だった。起立の年は分からないが、焼けてから約150年たっても、品川御殿の存在が確かめられたと、解説シートはいう。所在地は、いまの北品川4丁目の東京マリオットホテルの付近と推定されている。",
        "year": 1845,
        "yearEnd": null,
        "yearText": "弘化2年（1845年）9月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "site",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1702-goten-fire"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-29",
            "locator": "2頁「品川御殿の跡地」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1932-yosui-keitaku-hi",
        "name": "品川用水の歴史を刻んだ「惠澤潤洽」の碑が建てられる",
        "summary": "昭和7年（1932年）、大井の鹿嶋神社の境内に、品川用水の歴史を刻んだ「惠澤潤洽」の石碑が建てられた。",
        "description": "品川用水は、寛文9年（1669）に開通した用水で、碑は、その歴史を刻む。",
        "year": 1932,
        "yearEnd": null,
        "yearText": "昭和7年（1932年）",
        "era": "showa-pre",
        "areas": ["oi"],
        "categories": [
          "water",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1667-shinagawa-yosui-kaisetsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-15",
            "locator": "1頁図版「品川用水「惠澤潤洽」の碑」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1948-edo-gyogyo-konpon-hi",
        "name": "寄木神社に「江戸漁業根元之碑」が建てられる",
        "summary": "昭和23年（1948年）、寄木神社の境内に、「江戸漁業根元之碑」が建てられた。",
        "description": "撰文は本山荻舟。神社の創建の由来と、御菜肴八ヶ浦の歴史、海苔養殖の本場として栄えた品川浦の歴史が刻まれている。",
        "year": 1948,
        "yearEnd": null,
        "yearText": "昭和23年（1948年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": ["ev-1655-ryoshimachi"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-bdeb7c9ebc"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-17",
            "locator": "1頁「品川浦」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1954-yosui-ankyo",
        "name": "品川用水の暗渠化工事が行われる",
        "summary": "昭和29年（1954年）、品川用水の暗渠化工事が行われた。",
        "description": "解説シートは、品川用水が近代以降の市街地化に伴って排水路になり、暗渠にされたとし、昭和29年の工事の前後の写真を載せる。写真の場所は、書かれていない。",
        "year": 1954,
        "yearEnd": null,
        "yearText": "昭和29年（1954年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "water",
          "road"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-15",
            "locator": "2頁「品川用水の影響」、図版の図注"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1983-oikashima-hakken",
        "name": "品川歴史館の建設工事中に、大井鹿島遺跡が見つかる",
        "summary": "昭和58年（1983年）、品川歴史館（大井6丁目）の建設工事中に、大井鹿島遺跡が見つかった。",
        "description": "約1,500平方メートルから、26軒の竪穴式住居跡と、土器・紡錘車・砥石が出た。区内で古代の遺跡が調べられたのは、これが初めてだった。平成21年（2009）までに9次の調査があり、住居跡は合計45軒になった。解説シートは、古代東海道の「大井駅」の推定地の一つに挙げる。",
        "year": 1983,
        "yearEnd": null,
        "yearText": "昭和58年（1983年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": ["site"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1992-oikashima-chosa",
          "ev-kodai-oi-umaya"
        ],
        "relatedPeople": [],
        "relatedPlaces": ["pl-9faa86944e"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-21",
            "locator": "1頁「大井鹿島遺跡の概要」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-2016-kodogoe-bashi-iten",
        "name": "品川用水の古戸越橋が、しながわ中央公園に移される",
        "summary": "平成28年（2016年）、品川用水の古戸越橋が、旧所在地の西品川1丁目28番から、しながわ中央公園の中に移された。",
        "description": "解説シートが、品川用水に関連する場所の一つとして、古戸越橋の写真を載せる。",
        "year": 2016,
        "yearEnd": null,
        "yearText": "平成28年（2016年）",
        "era": "heisei-reiwa",
        "areas": ["osaki"],
        "categories": [
          "water",
          "lost"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1667-shinagawa-yosui-kaisetsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-15",
            "locator": "2頁、図版「古戸越橋」の図注"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1470-dentosho-fuji-daisan",
        "name": "『伝燈抄』に、妙国寺の檀越・鈴木道胤が毎年6月に富士へ代参を送ったと記される",
        "summary": "文明2年（1470年）、日蓮宗の僧・日親が記した『伝燈抄』に、南品川の妙国寺の檀越で熊野出身の有徳人・鈴木道胤が、毎年6月に代参を6人ずつ富士へ派遣したとある。",
        "description": "解説シートは、室町時代には富士に登れば災難から逃れられると信じられ、富士が参詣の対象になっていたと書き、中世の品川と富士信仰を示す例としてこの記事を挙げる。鈴木道胤は品川湊の繁栄を支えた有徳人とされる。",
        "year": 1470,
        "yearEnd": null,
        "yearText": "文明2年（1470年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1444-suzuki-doin-myokokuji",
          "ev-1869-fujizuka"
        ],
        "relatedPeople": ["pe-suzuki-doin"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-05",
            "locator": "1頁「中世の品川と富士信仰」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1495-kaiganji-gorinto",
        "name": "海晏寺の五輪塔に、明応4年の年と逆修の供養が刻まれる",
        "summary": "海晏寺（南品川5丁目）にある4基の五輪塔のうち2基に、明応4年（1495年）の年を示す銘があり、死後の法事を生前にあらかじめ営む「逆修」の供養であることも記されている。",
        "description": "海晏寺は南品川と大井の境にある禅宗の寺である。解説シートは、海晏寺の五輪塔には地輪に短冊状の意匠を施し、その中に銘文を刻む例もあるとし、これは16世紀後半の北武蔵を中心に見られる例で、品川の周辺では他に認められない特異な例として重要と評価する。",
        "year": 1495,
        "yearEnd": null,
        "yearText": "明応4年（1495年）",
        "era": "chusei",
        "areas": ["shinagawa"],
        "categories": [
          "temple",
          "culture"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1793-kaiganji-amida-zazo"],
        "relatedPeople": [],
        "relatedPlaces": ["pl-0eb88578f1"],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-11",
            "locator": "2頁「海晏寺五輪塔」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1888-shinagawa-glass-kaisha",
        "name": "品川硝子製造所が、資本金15万円の「品川硝子会社」として発足する",
        "summary": "明治21年（1888年）、品川硝子製造所は業務の拡張に伴い、資本金15万円で新たに「品川硝子会社」として発足した。",
        "description": "解説シートによれば、この会社は横浜の麒麟麦酒の新発売に伴い、日本で初めてビール壜の大量生産を手がけ、薬壜やプレスガラスの皿などとともに主力商品とした。しかし折からの経済恐慌と、板ガラス製造の失敗がたたり、明治25年11月に解散した。",
        "year": 1888,
        "yearEnd": null,
        "yearText": "明治21年（1888年）",
        "era": "meiji",
        "areas": ["shinagawa"],
        "categories": ["industry"],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1885-glass-sold",
          "ev-1892-glass-dissolved",
          "ev-1908-sankyo-shinagawa"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-16",
            "locator": "2頁「西村勝三と品川ガラス」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1661-gotenyama-sakura",
        "name": "吉野山の桜が御殿山に移し植えられたと伝わる",
        "summary": "寛文年間（1661年〜1673年）、奈良の吉野山の桜が御殿山に移し植えられたと伝わり、以後、御殿山は桜の名所として花見客でにぎわった。",
        "description": "解説シートは、江戸時代の品川の四季の一つとして、この御殿山の花見を載せる。別の解説シートも、御殿山は多くの錦絵に描かれたように、江戸中期以降、桜の名所として人びとに親しまれた場所だったと書く。",
        "year": 1661,
        "yearEnd": 1673,
        "yearText": "寛文年間（1661年〜1673年）",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "nature",
          "culture"
        ],
        "certainty": "tradition",
        "relatedEvents": [
          "ev-1854-gotenyama",
          "ev-1861-gotenyama-kensetsu"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-04",
            "locator": "1頁「江戸名所品川」"
          },
          {
            "ref": "sgw-rekishikan-kaisetsu-23",
            "locator": "1頁「御殿山に外国公使館を建設」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1980-tokoname-okame",
        "name": "北品川の御殿山の土地で、中世の常滑産の大甕が譲り受けられる",
        "summary": "昭和55年（1980年）、北品川の御殿山の土地で開発計画があり、遺跡の有無を地主と協議する中で、邸内に放置されていた中世の常滑産の大甕が譲り受けられた。",
        "description": "大甕は愛知県の常滑窯で作られた。口径58.4cm、肩の最大径94.0cm、高さ74.8cmで、ほぼ完全な形が残り、品川歴史館が所蔵している。製作は15世紀とされ、前半にさかのぼるとの見方もある。所有者は戦前からその土地に住んでおり、甕はすでにそこにあったという。解説シートは、品川が関東の入口にあたる主要な港で、中世には各地を結ぶ海の流通が盛んだったことから、この甕と港町品川との関係に注目している。",
        "year": 1980,
        "yearEnd": null,
        "yearText": "昭和55年（1980年）",
        "era": "showa-post",
        "areas": ["shinagawa"],
        "categories": ["culture"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-24",
            "locator": "1頁「常滑の大甕」、2頁「甕の入手経路」「甕はいつつくられたか」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1861-gotenyama-koshikan-kettei",
        "name": "幕府が、外国公使館を御殿山に建てることで、諸国の公使と同意する",
        "summary": "文久元年（1861年）2月、幕府は外国公使館を御殿山に建てることで、諸国の公使と同意した。前月には、公使館用地の候補として深川と御殿山をあげていた。",
        "description": "品川宿は、御殿山が由緒のある場所で庶民の憩いの場であることを理由に、建設に反対する意見書を出した。御殿山の公使館は、寺院を間借りしていたこれまでのものと違って完全な洋風建築で、周囲に深い空堀と高い柵をめぐらし、跳橋を設けるなど、攘夷派の襲撃に備えた造りだった。建設は幕府作事方大棟梁の辻内近江が請け負い、最初に建てられたのは御殿山東南の英国公使館である。",
        "year": 1861,
        "yearEnd": null,
        "yearText": "文久元年（1861年）2月",
        "era": "kinsei",
        "areas": ["shinagawa"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [
          "ev-1861-gotenyama-kensetsu",
          "ev-1862-gotenyama-yakiuchi"
        ],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-rekishikan-kaisetsu-23",
            "locator": "1頁「御殿山に外国公使館を建設」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1985-oi-place-kosou",
        "name": "区が、旧国鉄大井工場地区の開発構想「大井プレイス」をまとめる",
        "summary": "昭和60年（1985年）、区が、国鉄の大井工場が移転した場合に備えて、旧国鉄大井工場地区の将来の開発の基本構想をまとめた。通称は「大井プレイス」。",
        "description": "平成14年（2002年）6月11日の街づくり特別委員会で、都市開発課長が説明した。広場を中心にした開発という構想が打ち出されている。",
        "year": 1985,
        "yearEnd": null,
        "yearText": "昭和60年（1985年）",
        "era": "showa-post",
        "areas": ["oi"],
        "categories": [
          "admin",
          "building"
        ],
        "certainty": "fact",
        "variants": [
          {
            "claim": "平成15年（2003年）6月9日の建設委員会で、都市開発課長は、旧国鉄大井工場地区について、昭和62年（1987年）に整備構想をまとめたと述べた。この項目は、平成14年6月11日の街づくり特別委員会での都市開発課長の答弁に従い、昭和60年としている。",
            "ref": "sgw-kensetsu-iinkai-20030609",
            "locator": "建設委員会、都市開発課長の説明「旧国鉄大井工場地区」"
          }
        ],
        "relatedEvents": ["ev-1965-oimachi-kokutetsu-saikaihatsu"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-iinkai-20020611",
            "locator": "街づくり特別委員会、都市開発課長の説明「旧国鉄大井工場地区整備構想」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1988-hosogai-kakufuku",
        "name": "区が細街路拡幅整備事業を始める",
        "summary": "昭和63年（1988年）、区が細街路拡幅整備事業を始めた。",
        "description": "平成13年（2001年）11月29日の街づくり特別委員会で、建築課長が、2項道路でのセットバックの話に関連して、この事業は昭和63年に始め、細街路の拡幅整備が4万6,000m以上に達したと述べた。平成25年（2013年）1月21日の建設委員会では、建築課長が、事業開始から延べ86kmの拡幅整備がなされ、整備対象の2項道路延べ274kmのおよそ30%にあたると説明した。",
        "year": 1988,
        "yearEnd": null,
        "yearText": "昭和63年（1988年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "road",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-machizukuri-iinkai-20011129",
            "locator": "街づくり特別委員会、建築課長の答弁（2項道路）"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20130121",
            "locator": "建設委員会、建築課長の説明（細街路拡幅整備）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1999-ku-homepage",
        "name": "品川区が公式のホームページを開設する",
        "summary": "平成11年（1999年）、品川区が公式のホームページを開設した。",
        "description": "平成18年（2006年）6月5日の総務委員会で、広報広聴課長が、開設から毎月15万件から20万件のアクセスがあるまでに育ったと説明し、前年と当年にホームページのリニューアルに取り組んだと述べた。",
        "year": 1999,
        "yearEnd": null,
        "yearText": "平成11年（1999年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "variants": [
          {
            "claim": "平成26年（2014年）6月9日の総務委員会で、広報広聴課長は「平成11年度の開設以来」と述べた。年度なら、平成12年3月までの開設になる。この項目は、平成18年6月5日の答弁にある「平成11年に開設」に従っている。",
            "ref": "sgw-somu-iinkai-20140609",
            "locator": "総務委員会、広報広聴課長の説明（ホームページ）"
          }
        ],
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-somu-iinkai-20060605",
            "locator": "総務委員会、広報広聴課長の説明「インターネット品川区ホームページ」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1986-bunka-shinko-jigyodan",
        "name": "品川文化振興事業団が設けられる",
        "summary": "昭和61年（1986年）、財団法人品川文化振興事業団が設けられた。区の文化の振興を担う団体で、区が運営費を助成している。",
        "description": "区民の文化的な要望に応え、文化の振興を通じて地域社会づくりに寄与することを目的とする。平成16年（2004年）6月4日の区民委員会で、区民課長は、運営する施設として西大井メイプルセンター、O美術館、品川区民ギャラリー、きゅりあんの4施設をあげた。平成25年（2013年）6月10日の区民委員会で、文化スポーツ振興課長は、この4施設に、同年4月に開館したスクエア荏原を加えた5施設と説明した。",
        "year": 1986,
        "yearEnd": null,
        "yearText": "昭和61年（1986年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "culture",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": ["ev-1989-curian"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kumin-iinkai-20040604",
            "locator": "区民委員会、区民課長の説明（品川文化振興事業団への助成）"
          },
          {
            "ref": "sgw-kumin-iinkai-20130610",
            "locator": "区民委員会、文化スポーツ振興課長の説明（品川文化振興事業団への助成）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1977-shinshin-fukushi-kaikan",
        "name": "品川区立心身障害者福祉会館が開設される",
        "summary": "昭和52年（1977年）、品川区立心身障害者福祉会館が開設された。",
        "description": "平成13年（2001年）6月5日の厚生委員会で、障害者福祉課長が、この年の4月に心身障害者福祉会館が障害者福祉課に統合されたと述べ、障害者の自立と社会参加の拠点としてさまざまな機能を担ってきたと説明した。平成26年（2014年）6月9日の厚生委員会では、自立訓練センターとして機能訓練と生活訓練をそれぞれ定員6人規模で行っていると説明している。",
        "year": 1977,
        "yearEnd": null,
        "yearText": "昭和52年（1977年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": [
          "life",
          "building"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kosei-iinkai-20010605",
            "locator": "厚生委員会、障害者福祉課長の説明（心身障害者福祉会館）"
          },
          {
            "ref": "sgw-kosei-iinkai-20140609",
            "locator": "厚生委員会、障害者福祉課長の説明「区立の障害者施設」"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1994-midori-jorei",
        "name": "品川区みどりの条例が制定される",
        "summary": "平成6年（1994年）、品川区みどりの条例が制定された。",
        "description": "平成21年（2009年）1月20日の建設委員会で、道路公園課長が、区の緑化施策を、昭和59年の緑の基本構想、平成6年のみどりの条例、平成8年の緑化推進計画の順に説明した。平成13年（2001年）10月9日の決算特別委員会では、道路公園課長が、条例と計画に基づく指導で、民間の建築や開発のときの接道部の緑化が進み、みどりの量が増えたと述べた。",
        "year": 1994,
        "yearEnd": null,
        "yearText": "平成6年（1994年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "nature",
          "admin"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kessan-iinkai-20011009",
            "locator": "決算特別委員会、道路公園課長の答弁（みどり）"
          },
          {
            "ref": "sgw-kensetsu-iinkai-20090120",
            "locator": "建設委員会、道路公園課長の説明（区の緑化施策）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1995-kaigo-fukushi-senmon",
        "name": "品川介護福祉専門学校が開校する",
        "summary": "平成7年（1995年）4月、品川介護福祉専門学校が開校した。区内の福祉人材を養成・育成する拠点である。",
        "description": "平成17年（2005年）6月6日の厚生委員会で、福祉高齢事業部の副参事が、開校から10年がたち、この3月の卒業生まで357名を出したと説明した。定員は1学年40人で、2学年80人で運営している。平成18年（2006年）6月5日の区民委員会で、産業振興課長は、中小企業センターの5階と6階を専門学校が使っていると述べた。",
        "year": 1995,
        "yearEnd": null,
        "yearText": "平成7年（1995年）4月",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["life"],
        "certainty": "fact",
        "relatedEvents": ["ev-1980-kinrosha-fukushi-kaikan"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kosei-iinkai-20050606",
            "locator": "厚生委員会、福祉高齢事業部の副参事の説明（品川介護福祉専門学校）"
          },
          {
            "ref": "sgw-kumin-iinkai-20060605",
            "locator": "区民委員会、産業振興課長の説明（中小企業センター等運営）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1988-yamakita-kyotei",
        "name": "区が神奈川県の山北町と協定を結び、交流を始める",
        "summary": "昭和63年（1988年）、品川区が神奈川県の山北町と協定を結び、市町村の交流を始めた。",
        "description": "平成21年（2009年）6月1日の区民委員会で、地域活動課長が説明した。山北町との交流事業は、町が主催する事業への派遣や、町で区が主催する事業、区民の利用などで、「ひだまりの里」のふれあい区民農園を使った交流事業もある。",
        "year": 1988,
        "yearEnd": null,
        "yearText": "昭和63年（1988年）",
        "era": "showa-post",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1990-hayakawa-kyotei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kumin-iinkai-20090601",
            "locator": "区民委員会、地域活動課長の説明（市町村交流担当の事業）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1990-hayakawa-kyotei",
        "name": "区が山梨県の早川町と協定を結び、交流を始める",
        "summary": "平成2年（1990年）、品川区が山梨県の早川町と協定を結び、市町村の交流を始めた。",
        "description": "昭和63年（1988年）に始めた神奈川県の山北町との交流に続く、2か所目の市町村交流である。平成21年（2009年）6月1日の区民委員会で、地域活動課長が説明した。",
        "year": 1990,
        "yearEnd": null,
        "yearText": "平成2年（1990年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": ["admin"],
        "certainty": "fact",
        "relatedEvents": ["ev-1988-yamakita-kyotei"],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kumin-iinkai-20090601",
            "locator": "区民委員会、地域活動課長の説明（市町村交流担当の事業）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1997-shohisha-center-jorei",
        "name": "区が、国の法律によらず、消費者センターの設置条例を定める",
        "summary": "平成9年（1997年）、品川区が、国の法律に基づかず、独自に消費者センターの設置条例を定めた。",
        "description": "平成28年（2016年）2月22日の区民委員会で、商業・ものづくり課長が、消費者相談センターの条例改正を説明する中で述べた。条例には設置が定められていて、相談員の質の確保などは、条例の下位にある規則で担保していたという。",
        "year": 1997,
        "yearEnd": null,
        "yearText": "平成9年（1997年）",
        "era": "heisei-reiwa",
        "areas": ["ward"],
        "categories": [
          "admin",
          "life"
        ],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kumin-iinkai-20160222",
            "locator": "区民委員会、商業・ものづくり課長の説明（消費者センター条例の改正）"
          }
        ],
        "verifiedAt": "2026-12-17"
      },
      {
        "id": "ev-1999-samezu-irie-umetate",
        "name": "鮫洲入江の埋立工事に着手する",
        "summary": "平成11年（1999年）6月、鮫洲入江の埋立工事に着手した。",
        "description": "平成13年（2001年）7月2日の建設委員会で、下水道河川課長が、（その3）工事の再開を報告する中で説明した。平成12年4月からは、埋立護岸の築造などの（その3）工事を進めていたが、入江には従前から水域を占用している人がいて、すでに完成した護岸へ移ってもらう手続きが必要だった。",
        "year": 1999,
        "yearEnd": null,
        "yearText": "平成11年（1999年）6月",
        "era": "heisei-reiwa",
        "areas": ["shinagawa"],
        "categories": ["water"],
        "certainty": "fact",
        "relatedEvents": [],
        "relatedPeople": [],
        "sources": [
          {
            "ref": "sgw-kensetsu-iinkai-20010702",
            "locator": "建設委員会、下水道河川課長の報告「鮫洲入江埋立工事（その3）の再開」"
          }
        ],
        "verifiedAt": "2026-12-17"
      }
  ]
};
