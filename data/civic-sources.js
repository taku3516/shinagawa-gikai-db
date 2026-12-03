/* 公式資料と突き合わせた事実。確認日は資料の閲覧日。 */
window.SHINAGAWA_CIVIC_SOURCES = {
  sessions: [{
    id: "r08-4t", name: "令和8年第4回定例会", start: "2026-12-03", end: "2026-12-17",
    source: { label: "令和8年第4回定例会の日程", url: "https://gikai.city.shinagawa.tokyo.jp/schedule/20843.html", locator: "会期および日程表", checkedAt: "2026-11-25" },
    events: [
      ["2026-12-02", "議会運営委員会（開会前）"], ["2026-12-03", "一般質問"],
      ["2026-12-04", "一般質問・議案上程"], ["2026-12-07", "常任委員会"],
      ["2026-12-08", "常任委員会"], ["2026-12-09", "特別委員会"],
      ["2026-12-10", "特別委員会"], ["2026-12-16", "議会運営委員会"],
      ["2026-12-17", "委員長報告・表決"]
    ]
  }],
  votes: {},
  voteSessions: {},
  budgets: {
    population: {
      "fy-r08": { count: 417833, date: "2026-04-01", url: "https://www.city.shinagawa.tokyo.jp/contentshozon2026/202604a.pdf" },
      "fy-r07": { count: 414581, date: "2025-04-01", url: "https://www.city.shinagawa.tokyo.jp/kusei/kohokocho/1005753/1005894/1006269/1006320/1006326.html" },
      "fy-r06": { count: 410260, date: "2024-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2025.06.09kou02.pdf" },
      "fy-r05": { count: 406362, date: "2023-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2025.06.09kou02.pdf#page=16" },
      "fy-r04": { count: 404405, date: "2022-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2025.06.09kou02.pdf#page=16" },
      "fy-r03": { count: 406083, date: "2021-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2025.06.09kou02.pdf#page=16" },
      "fy-r02": { count: 404823, date: "2020-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2020.06.08.ko03.pdf" },
      "fy-r01": { count: 396996, date: "2019-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2020.06.08.ko03.pdf" },
      "fy-h30": { count: 390397, date: "2018-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2020.06.08.ko03.pdf" },
      "fy-h29": { count: 385122, date: "2017-04-01", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2020.06.08.ko03.pdf" }
    },
    years: {
      "fy-r08": {
        sources: [
          { label: "令和8年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005654.html", locator: "一般会計 歳入・歳出", checkedAt: "2026-11-25" }
        ],
        income: [
          ["特別区税",65592120000], ["地方譲与税",537300000], ["利子割交付金",300000000],
          ["配当割交付金",1200000000], ["株式等譲渡所得割交付金",1500000000], ["地方消費税交付金",13900000000],
          ["環境性能割交付金",1000], ["地方特例交付金",368000000], ["特別区交付金",52000000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",745630000], ["使用料及び手数料",4676738000],
          ["国庫支出金",38486163000], ["都支出金",26159266000], ["財産収入",1052883000],
          ["寄附金",631001000], ["繰入金",19577139000], ["繰越金",4000000000],
          ["諸収入",6156759000], ["特別区債",0]
        ],
        spending: [
          ["議会費",832747000], ["総務費",27086768000], ["民生費",120081607000],
          ["衛生費",19063814000], ["産業経済費",3876763000], ["土木費",31139944000],
          ["教育費",33184450000], ["公債費",1347907000], ["予備費",300000000]
        ]
      },
      "fy-r07": {
        sources: [
          { label: "令和7年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005655.html", locator: "一般会計 歳入・歳出（令和7年度の列）", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",59319835000], ["地方譲与税",547300000], ["利子割交付金",300000000],
          ["配当割交付金",1200000000], ["株式等譲渡所得割交付金",900000000], ["地方消費税交付金",12500000000],
          ["環境性能割交付金",140000000], ["地方特例交付金",200000000], ["特別区交付金",48000000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",1424910000], ["使用料及び手数料",4694430000],
          ["国庫支出金",42285199000], ["都支出金",26033242000], ["財産収入",825058000],
          ["寄附金",128001000], ["繰入金",18423620000], ["繰越金",4000000000],
          ["諸収入",7360405000], ["特別区債",6450000000]
        ],
        spending: [
          ["議会費",828057000], ["総務費",36060317000], ["民生費",114315076000],
          ["衛生費",16917459000], ["産業経済費",3750334000], ["土木費",32550034000],
          ["教育費",28671916000], ["公債費",1369807000], ["予備費",300000000]
        ]
      },
      "fy-r06": {
        sources: [
          { label: "令和7年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005655.html", locator: "一般会計 歳入・歳出（令和6年度の列）", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",53951000000], ["地方譲与税",557000000], ["利子割交付金",120000000],
          ["配当割交付金",700000000], ["株式等譲渡所得割交付金",700000000], ["地方消費税交付金",11000000000],
          ["環境性能割交付金",120000000], ["地方特例交付金",2200000000], ["特別区交付金",43800000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",2002086000], ["使用料及び手数料",4594283000],
          ["国庫支出金",33942946000], ["都支出金",18816737000], ["財産収入",739138000],
          ["寄附金",93001000], ["繰入金",15668179000], ["繰越金",4000000000],
          ["諸収入",9220630000], ["特別区債",1400000000]
        ],
        spending: [
          ["議会費",840510000], ["総務費",24930655000], ["民生費",104213043000],
          ["衛生費",15939072000], ["産業経済費",4196050000], ["土木費",28374388000],
          ["教育費",23650836000], ["公債費",1211446000], ["予備費",300000000]
        ]
      },
      "fy-r05": {
        sources: [
          { label: "令和5年度品川区各会計予算", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/r05_01t_05.pdf", locator: "一般会計・歳入の総括（49頁）", checkedAt: "2026-11-29" },
          { label: "令和5年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005657.html", locator: "一般会計 歳出", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",54904000000], ["地方譲与税",545900000], ["利子割交付金",120000000],
          ["配当割交付金",700000000], ["株式等譲渡所得割交付金",700000000], ["地方消費税交付金",11800000000],
          ["環境性能割交付金",100000000], ["地方特例交付金",210000000], ["特別区交付金",44900000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",1935306000], ["使用料及び手数料",4607442000],
          ["国庫支出金",30910765000], ["都支出金",16715474000], ["財産収入",704925000],
          ["寄附金",18001000], ["繰入金",13377345000], ["繰越金",3000000000],
          ["諸収入",8402842000], ["特別区債",5111000000]
        ],
        spending: [
          ["議会費",841956000], ["総務費",26695373000], ["民生費",95673113000],
          ["衛生費",16577977000], ["産業経済費",4283125000], ["土木費",28210006000],
          ["教育費",25120040000], ["公債費",1092410000], ["予備費",300000000]
        ]
      },
      "fy-r04": {
        sources: [
          { label: "令和4年度の歳入予算", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/r05_01t_05.pdf", locator: "令和5年度予算書49頁・歳入総括の令和4年度の列", checkedAt: "2026-11-29" },
          { label: "令和4年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005658.html", locator: "一般会計 歳出・令和4年度予算額", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",51980980000], ["地方譲与税",556800000], ["利子割交付金",120000000],
          ["配当割交付金",640000000], ["株式等譲渡所得割交付金",620000000], ["地方消費税交付金",10200000000],
          ["環境性能割交付金",80000000], ["地方特例交付金",200000000], ["特別区交付金",41800000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",2470116000], ["使用料及び手数料",4518664000],
          ["国庫支出金",28207385000], ["都支出金",16304047000], ["財産収入",696259000],
          ["寄附金",1716451000], ["繰入金",12058668000], ["繰越金",3000000000],
          ["諸収入",6871630000], ["特別区債",7000000000]
        ],
        spending: [
          ["議会費",808120000], ["総務費",24374158000], ["民生費",99354338000],
          ["衛生費",16246189000], ["産業経済費",3628764000], ["土木費",23193841000],
          ["教育費",20051959000], ["公債費",1114631000], ["予備費",300000000]
        ]
      },
      "fy-r03": {
        sources: [
          { label: "令和3年度の歳入予算", url: "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/659/20210121100139_9.pdf#page=7", locator: "49頁・歳入総括の令和3年度の列", checkedAt: "2026-11-29" },
          { label: "令和3年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005659.html", locator: "一般会計 歳出・令和3年度予算額", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",49391400000], ["地方譲与税",552300000], ["利子割交付金",120000000],
          ["配当割交付金",620000000], ["株式等譲渡所得割交付金",600000000], ["地方消費税交付金",10290000000],
          ["環境性能割交付金",80000000], ["地方特例交付金",190000000], ["特別区交付金",38800000000],
          ["交通安全対策特別交付金",29000000], ["分担金及び負担金",2471616000], ["使用料及び手数料",4276775000],
          ["国庫支出金",28581531000], ["都支出金",17117246000], ["財産収入",828350000],
          ["寄附金",13451000], ["繰入金",15253237000], ["繰越金",3000000000],
          ["諸収入",6865094000], ["特別区債",3400000000]
        ],
        spending: [
          ["議会費",834362000], ["総務費",19932642000], ["民生費",93556629000],
          ["衛生費",18051445000], ["産業経済費",4055570000], ["土木費",21731060000],
          ["教育費",22617959000], ["公債費",1200333000], ["予備費",500000000]
        ]
      },
      "fy-r02": {
        sources: [
          { label: "令和2年度の歳入予算", url: "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/659/20210121100139_9.pdf#page=7", locator: "令和3年度予算書49頁・歳入総括の令和2年度の列", checkedAt: "2026-11-29" },
          { label: "令和2年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005660.html", locator: "一般会計 歳出・令和2年度予算額", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",51219700000], ["地方譲与税",552300000], ["利子割交付金",120000000],
          ["配当割交付金",630000000], ["株式等譲渡所得割交付金",520000000], ["地方消費税交付金",11380000000],
          ["環境性能割交付金",105000000], ["地方特例交付金",220000000], ["特別区交付金",41000000000],
          ["交通安全対策特別交付金",30000000], ["分担金及び負担金",2399963000], ["使用料及び手数料",4296058000],
          ["国庫支出金",26335378000], ["都支出金",17354996000], ["財産収入",1291230000],
          ["寄附金",15001000], ["繰入金",19908458000], ["繰越金",3000000000],
          ["諸収入",6346916000], ["特別区債",1600000000]
        ],
        spending: [
          ["議会費",851410000], ["総務費",19627554000], ["民生費",94983511000],
          ["衛生費",13878098000], ["産業経済費",2701497000], ["土木費",26956666000],
          ["教育費",27768199000], ["公債費",1258065000], ["予備費",300000000]
        ]
      },
      "fy-r01": {
        sources: [
          { label: "平成31年度の歳入予算", url: "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/661/02-31-sai.pdf#page=11", locator: "47頁・歳入総括の平成31年度予算額", checkedAt: "2026-11-29" },
          { label: "平成31年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005661.html", locator: "一般会計 歳出・平成31年度予算額", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",47821000000], ["地方譲与税",504900000], ["利子割交付金",120000000],
          ["配当割交付金",630000000], ["株式等譲渡所得割交付金",520000000], ["地方消費税交付金",8050000000],
          ["自動車取得税交付金",187000000], ["地方特例交付金",200000000], ["特別区交付金",42100000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",3088869000], ["使用料及び手数料",4369387000],
          ["国庫支出金",27750525000], ["都支出金",16094614000], ["財産収入",839685000],
          ["寄附金",15701000], ["繰入金",24978812000], ["繰越金",3000000000],
          ["諸収入",7452507000]
        ],
        spending: [
          ["議会費",857861000], ["総務費",21179726000], ["民生費",92605479000],
          ["衛生費",12399094000], ["産業経済費",2743146000], ["土木費",31775740000],
          ["教育費",24550887000], ["公債費",1342067000], ["予備費",300000000]
        ]
      },
      "fy-h30": {
        sources: [
          { label: "平成30年度の歳入予算", url: "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/662/02-30-sai.pdf#page=11", locator: "47頁・歳入総括の平成30年度の列", checkedAt: "2026-11-29" },
          { label: "平成30年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005662.html", locator: "一般会計 歳出・平成30年度予算額", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",45186500000], ["地方譲与税",510000000], ["利子割交付金",120000000],
          ["配当割交付金",550000000], ["株式等譲渡所得割交付金",470000000], ["地方消費税交付金",8770000000],
          ["自動車取得税交付金",260000000], ["地方特例交付金",160000000], ["特別区交付金",40600000000],
          ["交通安全対策特別交付金",31000000], ["分担金及び負担金",3474203000], ["使用料及び手数料",4141534000],
          ["国庫支出金",27868544000], ["都支出金",15423517000], ["財産収入",833165000],
          ["寄附金",8501000], ["繰入金",18495357000], ["繰越金",3000000000],
          ["諸収入",4675679000], ["特別区債",0]
        ],
        spending: [
          ["議会費",870159000], ["総務費",17641125000], ["民生費",87114567000],
          ["衛生費",11768273000], ["産業経済費",2908398000], ["土木費",32352031000],
          ["教育費",20025885000], ["公債費",1597562000], ["予備費",300000000]
        ]
      },
      "fy-h29": {
        sources: [
          { label: "平成29年度の歳入予算", url: "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/662/02-30-sai.pdf#page=11", locator: "平成30年度予算書47頁・歳入総括の平成29年度の列", checkedAt: "2026-11-29" },
          { label: "平成29年度当初予算", url: "https://www.city.shinagawa.tokyo.jp/kusei/zaisei/1005653/1005663.html", locator: "一般会計 歳出・平成29年度予算額", checkedAt: "2026-11-29" }
        ],
        income: [
          ["特別区税",44479120000], ["地方譲与税",520000000], ["利子割交付金",120000000],
          ["配当割交付金",360000000], ["株式等譲渡所得割交付金",430000000], ["地方消費税交付金",10300000000],
          ["自動車取得税交付金",170000000], ["地方特例交付金",150000000], ["特別区交付金",38800000000],
          ["交通安全対策特別交付金",32000000], ["分担金及び負担金",3258342000], ["使用料及び手数料",4141188000],
          ["国庫支出金",31612272000], ["都支出金",12379248000], ["財産収入",810875000],
          ["寄附金",8501000], ["繰入金",8064396000], ["繰越金",2500000000],
          ["諸収入",5272458000], ["特別区債",1127600000]
        ],
        spending: [
          ["議会費",845732000], ["総務費",18630727000], ["民生費",74635429000],
          ["衛生費",11820337000], ["産業経済費",3211986000], ["土木費",36990579000],
          ["教育費",16247048000], ["公債費",1854162000], ["予備費",300000000]
        ]
      }
    }
  },
  projects: [],
  petitionFollowup: {},
  reviews: {},
  // 地域センターの所管区域は番・号の単位で決まり、町丁目が2つの地区にまたがることがある。
  // 町丁目の大部分を所管する地域センターの地区を「主な地区」とする。
  // 他方の地区には、町会データにある番地の範囲だけを「一部」として示す。
  areas: {
    source: {
      label: "品川区地域センターの設置に関する条例 新旧対照表（第14号議案 区民委員会資料）",
      url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2021.02.22.ku01.pdf",
      locator: "別表（第２条関係） 所管区域（新）",
      checkedAt: "2026-11-28"
    },
    townDistricts: {
      "東五反田2丁目": "大崎", // 大崎第一 1～15番／品川第一 16～22番
      "東五反田3丁目": "大崎", // 大崎第一 1～17番ほか／品川第一 18・19番、20番17号
      "小山台1丁目": "荏原", // 荏原第一 1～31番ほか／大崎第一 32・33番の一部
      "荏原1丁目": "荏原", // 荏原第一／大崎第一 桐ケ谷通り沿いの一部
      "小山1丁目": "荏原", // 荏原第一／大崎第一 1～4番の一部
      "西品川1丁目": "大崎", // 大崎第二 1～24・27番／荏原第五 25・26・28～30番
      "西品川2丁目": "大崎", // 大崎第二／荏原第五 9番の一部
      "戸越1丁目": "荏原", // 荏原第三 1～24番ほか／大崎第二 25～31番の一部
      "豊町1丁目": "荏原", // 荏原第五／大崎第二 2番の一部
      "大井2丁目": "大井", // 大井第二 1番3～25号、2～27番／荏原第五 1番の一部
      "二葉1丁目": "荏原", // 荏原第五 1～20番ほか／大井第二 21・22番の一部
      "西大井6丁目": "大井" // 大井第三 2～18番／荏原第四 1番
    }
  }
};

(() => {
  const civic = window.SHINAGAWA_CIVIC_SOURCES;
  const votePdf = "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/";

  /**
   * 1会期分の表決を登録する。列順・会派は会期ごとの公式表のまま持つ。
   * 議長の列は記号の代わりに「長」。無所属議員は会派の票として合算しない。
   * 会派の略称は年によって意味が違うため、正式名（groupNames）も会期ごとに持つ。
   * data/votes.js（scripts/prepare_votes.py で公式PDFから生成）から呼ばれる。
   * @param {string} sessionId 会議ID（例 "r08-3t"）
   * @param {{name: string, file: string, checkedAt: string, groups: [string, string][], groupNames?: Record<string, string>, common: string, rows: [string, number, string?][]}} table
   * @returns {void}
   */
  function addVoteSession(sessionId, { name, file, checkedAt, groups, groupNames = {}, common, rows }) {
    const roster = groups.flatMap(([group, members]) => members.split(" ").map(memberId => ({ group, memberId })));
    const chairColumn = common.indexOf("長");
    if (chairColumn < 0 || common.length !== roster.length) throw new Error(`${sessionId} の表決の列数が名簿と一致しません`);
    civic.voteSessions[sessionId] = {
      name, roster, chairColumn, groupNames,
      source: { label: `${name} 議案と各議員の賛否の状況`, url: votePdf + file, checkedAt }
    };
    // 行は [番号, 頁, 記号列?, 採決の段階?]。記号列が省略・null なら共通の記号列。
    // 1つの議案を修正案と原案のように2回以上採決したときは、同じ番号の行が段階つきで並ぶ。
    // 表決（votes[議案ID]）は最後の採決とし、段階ごとの表決を stages に持つ
    for (const [number, page, symbols, stage] of rows) {
      const marks = symbols ?? common;
      const vote = {
        session: sessionId, page, symbols: marks,
        type: marks.includes("×") ? "split" : "unanimous",
        locator: `${page}頁 ${number}` + (stage ? `（${stage}）` : "")
      };
      const id = `${sessionId}:${number}`;
      if (!stage) {
        civic.votes[id] = vote;
        continue;
      }
      const stages = [...(civic.votes[id]?.stages || []), { ...vote, stage }];
      // どれかの段階で割れていれば、議案として「賛否が割れた」に入れる
      civic.votes[id] = { ...vote, stages, type: stages.some(item => item.type === "split") ? "split" : "unanimous" };
    }
  }
  civic.addVoteSession = addVoteSession;

  const ordinance = { label: "第80号議案 品川区児童相談所設置条例", url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/r05_04t_04.pdf", locator: "提出文および条例第1条・附則" };
  const implementation = { label: "広報しながわ 2025年11月11日号", url: "https://www.city.shinagawa.tokyo.jp/kusei/kohokocho/1005753/1005894/1006269/1006403/1006406.html", locator: "児童相談所開設1年" };
  const evaluation = { label: "令和7年度事務事業評価結果", url: "https://www.city.shinagawa.tokyo.jp/kusei/shisakukeikaku/1005171/1005172/1005173.html", locator: "行政評価シート（品川区児童相談所）。令和6年度実施事業が対象" };
  const evaluationPdf = "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/173/20240222105532_42.pdf";
  const billId = "r05-4t:第80号議案";
  civic.projects.push({
    id: "child-guidance-center", name: "品川区児童相談所の設置・運営",
    purpose: "子どもに関する相談を受け、子どもと家庭を支援する。",
    office: "子ども未来部（組織条例の分掌事務）", startYear: "令和6年度",
    audience: "原則として18歳未満の子どもとその家庭",
    legal: "児童福祉法第12条第1項・第59条の4第1項、品川区児童相談所設置条例",
    bills: [billId],
    finance: [
      { id: "transfer", label: "児童相談所移管推進事業", budgetYen: 83460000, settledYen: 78844000, rate: 94.5, evaluation: "D 完了・廃止する事業", page: 1 },
      { id: "operations", label: "児童相談所運営費", budgetYen: 172439000, settledYen: 149439000, rate: 86.7, evaluation: "A 拡大する事業", page: 2 },
      { id: "temporary-care", label: "一時保護所運営費", budgetYen: 49434000, settledYen: 40106000, rate: 81.1, evaluation: "B 継続する事業", page: 3 },
      { id: "maintenance", label: "児童相談所維持管理経費", budgetYen: 82501000, settledYen: 76933000, rate: 93.3, evaluation: "B 継続する事業", page: 4 }
    ].map(account => ({
      ...account, year: "令和6年度", evaluationYear: "令和7年度",
      source: { label: "令和7年度事務事業評価シート（品川区児童相談所）", url: evaluationPdf + "#page=" + account.page,
        locator: account.page + "頁「4 予算・決算（概要）」「6 評価」" }
    })),
    indicators: [{
      label: "虐待相談対応件数", target: 913, actual: 602, unit: "件",
      year: "令和6年度", source: { label: "児童相談所運営費の評価シート", url: evaluationPdf + "#page=2", locator: "2頁「3 事業の実績・課題」" }
    }, {
      label: "外部専門研修参加人数", target: 228, actual: 178, unit: "人（延べ）",
      year: "令和6年度", source: { label: "児童相談所運営費の評価シート", url: evaluationPdf + "#page=2", locator: "2頁「3 事業の実績・課題」" }
    }],
    changes: ["令和6年度に移管推進事業を完了。開設後は運営・維持管理の各事業を開始（公式評価シート1頁）"],
    timeline: [
      { date: "2023-11-22", label: "設置条例案を提出", source: ordinance },
      { date: "2024-10-01", label: "区が東京都から相談事務の移管を受け、児童相談所を開設", source: implementation },
      { date: "令和7年度", label: "令和6年度実施の4小事業を事務事業評価", source: evaluation }
    ],
    sources: [ordinance, implementation, evaluation, {
      label: "令和5年第4回定例会 提出議案等",
      url: "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r05_04t/r05_04t1-2",
      locator: "第77号・第80号議案"
    }]
  });
  civic.billDetails = {
    [billId]: {
      policy: "子ども・子育て",
      easy: "品川区が、子どもと家族のための相談所を設ける案です。2024年10月1日から施行されます。",
      detail: "児童福祉法に基づいて品川区児童相談所を設置し、名称・位置・所管区域を定めます。",
      points: "品川区の全域を所管する児童相談所を北品川三丁目に設置する。",
      impact: "東京都から相談事務が移管され、品川区児童相談所が子どもに関する相談を受け付ける。",
      affected: "原則として18歳未満の子どもとその家庭。",
      timeline: [{ stage: "提出", date: "2023-11-22", label: "区長が議案を提出", url: ordinance.url }],
      related: [{ label: "児童相談所の事業ごとの記録", url: "jigyo.html?id=child-guidance-center" }, implementation]
    }
  };

  /** @param {number} documentId @returns {string} */
  const minutesUrl = documentId => `https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=${documentId}#one`;
  const septemberPlenary = minutesUrl(7203);
  const septemberVote = minutesUrl(7205);
  const octoberVote = minutesUrl(7207);
  const introduced = { stage: "上程", date: "2025-09-19", label: "本会議で上程", url: septemberPlenary };
  const octoberDecision = { stage: "表決", date: "2025-10-23", label: "本会議で原案可決", url: octoberVote };

  // 9月19日の議事日程第6〜24と、9月30日・10月23日の委員長報告を照合した。
  const committeeBills = [
    ["総務委員会", 7185, [102, 103, 107, 108, 109], octoberDecision],
    ["総務委員会", 7185, [110, 111, 112],
      { stage: "表決", date: "2025-09-30", label: "本会議で原案可決", url: septemberVote }],
    ["区民委員会", 7165, [104], octoberDecision],
    ["建設委員会", 7209, [105], octoberDecision],
    ["文教委員会", 7161, [106], octoberDecision],
    ["厚生委員会", 7163, [113, 114, 115, 116, 117, 118, 119, 120], octoberDecision]
  ];
  for (const [committee, documentId, bills, vote] of committeeBills) {
    for (const number of bills) {
      civic.billDetails[`r07-3t:第${number}号議案`] = {
        timeline: [
          introduced,
          { stage: "委員会付託", date: "2025-09-19", label: `${committee}へ付託`, url: septemberPlenary },
          { stage: "審査", date: "2025-09-22", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          vote
        ]
      };
    }
  }

  // 議事日程第25。10月23日の各委員長報告で所管別審査と総合審査を確認した。
  civic.billDetails["r07-3t:第101号議案"] = {
    timeline: [
      introduced,
      { stage: "委員会付託", date: "2025-09-19", label: "所管の常任委員会・総務委員会へ付託", url: septemberPlenary },
      { stage: "審査", date: "2025-09-22", label: "区民委員会で所管分を審査・採決", url: minutesUrl(7165) },
      { stage: "審査", date: "2025-09-22", label: "厚生委員会で所管分を審査・採決", url: minutesUrl(7163) },
      { stage: "審査", date: "2025-09-22", label: "文教委員会で所管分を審査・採決", url: minutesUrl(7161) },
      { stage: "審査", date: "2025-09-24", label: "総務委員会で総合審査・採決", url: minutesUrl(7187) },
      octoberDecision
    ]
  };

  // 10月23日の追加議事日程第1。提出前の案文審議と、議案の委員会付託を区別する。
  civic.billDetails["r07-3t:議員提出第4号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "提出後の委員会審査なし",
    timeline: [
      { date: "2025-09-24", label: "総務委員会で提出前の意見書案文を審議", url: minutesUrl(7187) },
      { stage: "上程", date: "2025-10-23", label: "本会議の議事日程に追加・上程", url: octoberVote },
      octoberDecision
    ]
  };

  const historicalSessions = {
    "h20-1t": { introduced: ["2008-02-22", 206], reviewed: "2008-02-25", voted: ["2008-03-27", 210] },
    "h20-2t": { introduced: ["2008-06-20", 214], reviewed: "2008-06-23", voted: ["2008-07-03", 216] },
    "h20-3t": { introduced: ["2008-09-26", 220], reviewed: "2008-09-29", voted: ["2008-10-22", 222] },
    "h20-4t": { introduced: ["2008-11-21", 226], reviewed: "2008-11-25", voted: ["2008-12-05", 228] },
    "h21-1t": { introduced: ["2009-02-27", 234], reviewed: "2009-03-02", voted: ["2009-03-30", 238] },
    "h21-2t": { introduced: ["2009-06-19", 242], reviewed: "2009-06-22", voted: ["2009-07-01", 244] },
    "h21-3t": { introduced: ["2009-09-18", 248], reviewed: "2009-09-24", voted: ["2009-10-21", 252] },
    "h21-4t": { introduced: ["2009-11-27", 256], reviewed: "2009-11-30", voted: ["2009-12-08", 260] },
    "h22-1t": { introduced: ["2010-02-26", 266], reviewed: "2010-03-01", voted: ["2010-03-26", 270] },
    "h22-2t": { introduced: ["2010-06-25", 274], reviewed: "2010-06-28", voted: ["2010-07-07", 276] },
    "h22-3t": { introduced: ["2010-10-22", 280], reviewed: "2010-10-25", voted: ["2010-11-16", 282] },
    "h22-4t": { introduced: ["2010-12-10", 286], reviewed: "2010-12-13", voted: ["2010-12-22", 288] },
    "h23-1t": { introduced: ["2011-02-25", 294], reviewed: "2011-02-28", voted: ["2011-03-29", 298] },
    "h23-2t": { introduced: ["2011-06-24", 302], reviewed: "2011-06-27", voted: ["2011-07-06", 304] },
    "h23-3t": { introduced: ["2011-09-22", 308], reviewed: "2011-09-26", voted: ["2011-10-21", 310] },
    "h23-4t": { introduced: ["2011-11-25", 314], reviewed: "2011-11-28", voted: ["2011-12-07", 316] },
    "h24-1t": { introduced: ["2012-02-24", 322], reviewed: "2012-02-27", voted: ["2012-03-23", 326] },
    "h24-2t": { introduced: ["2012-06-22", 330], reviewed: "2012-06-25", voted: ["2012-07-05", 332] },
    "h24-3t": { introduced: ["2012-09-21", 336], reviewed: "2012-09-24", voted: ["2012-10-19", 338] },
    "h24-4t": { introduced: ["2012-11-22", 342], reviewed: "2012-11-26", voted: ["2012-12-07", 346] }
  };
  // 議事日程と委員長報告で旧来の詳細IDを照合し、本会議の採決方法を記録する。
  const historicalRegularBills = [
    ["h20-1t", "総務委員会", 1776, [[11, "sb6au0"], [12, "6hd4xz"], [13, "1rfukab"], [14, "25qy4y"], [15, "5f2jn9"], [25, "16buylt"]], [11]],
    ["h20-1t", "区民委員会", 2508, [[16, "1v6crrq"], [21, "1wm4ycz"]], [16]],
    ["h20-1t", "厚生委員会", 3194, [[17, "1w7havq"], [18, "1d9uvci"], [19, "1auee00"], [20, "3yhjhp"]], [17, 19]],
    ["h20-1t", "建設委員会", 3902, [[22, "xtzhen"]], []],
    ["h20-1t", "文教委員会", 4626, [[23, "1rkm7k5"], [24, "1yq2wxm"]], []],
    ["h20-1t", "厚生委員会", 3194, [[26, "1cvmsu4"], [27, "xv1saf"]], [27], { voted: ["2008-03-06", 208] }],
    ["h20-1t", "厚生委員会", 3198, [[29, "ygej8a"]], [], { introduced: ["2008-03-27", 210], reviewed: "2008-03-27" }],
    ["h20-2t", "総務委員会", 1788, [[52, "3ipuo8"], [53, "1uxxmhs"], [54, "f3t54b"], [55, "3n700m"]], []],
    ["h20-2t", "総務委員会", 1790, [[56, "7xc28p"], [57, "z5zx6p"], [58, "thrz94"], [59, "idhiwy"]], [56, 57, 58, 59], { reviewed: "2008-06-24" }],
    ["h20-2t", "区民委員会", 2520, [[45, "1cg48wd"], [46, "1gh2u4z"]], []],
    ["h20-2t", "厚生委員会", 3206, [[47, "lqns1y"]], [47]],
    ["h20-2t", "建設委員会", 3914, [[48, "1gunlzs"]], [48]],
    ["h20-2t", "文教委員会", 4636, [[49, "c0le18"], [50, "1gvj13q"], [51, "u2wq4n"]], []],
    ["h20-3t", "総務委員会", 1796, [[65, "ar3sku"], [69, "1ajy9ek"], [70, "3lza5s"], [72, "1cj8iuu"], [73, "1awjus5"]], []],
    ["h20-3t", "厚生委員会", 3214, [[66, "1j9t25w"]], []],
    ["h20-3t", "建設委員会", 3922, [[67, "w5lbdl"], [68, "1r1fye9"], [71, "izxclz"]], [71]],
    ["h20-4t", "総務委員会", 1802, [[74, "jwnkzs"], [75, "xwbzss"], [78, "v9ific"], [79, "un7hqe"], [86, "1plk76g"], [87, "1y3csyh"]], [74, 75]],
    ["h20-4t", "区民委員会", 2534, [[76, "1e3vj3t"], [77, "1bpugmz"], [88, "1a7titl"]], [76]],
    ["h20-4t", "厚生委員会", 3220, [
      [80, "ei6g9w"], [81, "oqkmci"], [82, "1uit9ac"], [83, "c5qto8"], [89, "osuat4"], [90, "ritqex"],
      [91, "1lhxty1"], [92, "qdyxk3"]
    ], [82, 83, 89, 91]],
    ["h20-4t", "建設委員会", 3928, [[84, "1pvpm69"], [85, "1nm1tbl"], [93, "1s1skzt"]], [85, 93]],
    ["h20-4t", "総務委員会", 1806, [[94, "jrzy9b"]], [], { introduced: ["2008-12-05", 228], reviewed: "2008-12-05" }],
    ["h20-4t", "文教委員会", 4654, [[95, "1erg5f3"]], [], { introduced: ["2008-12-05", 228], reviewed: "2008-12-05" }],
    ["h21-1t", "総務委員会", 1812, [
      [13, "rvoz17"], [14, "1gvjvrm"], [15, "104wsf7"], [16, "me2plt"], [17, "zqouar"], [18, "1le8ai3"],
      [19, "1fylc5k"], [20, "185h3lj"], [21, "her3zv"], [22, "185zdiu"], [42, "1if4o1v"], [47, "1xonbah"]
    ], [13, 15]],
    ["h21-1t", "総務委員会", 1812, [[43, "11uycv9"], [44, "kxdpta"], [45, "1wl4jc0"], [46, "pqp7yq"]], [43], { voted: ["2009-03-10", 236] }],
    ["h21-1t", "区民委員会", 2542, [[23, "15a1p90"], [24, "oarepu"], [25, "yjwtic"]], [25]],
    ["h21-1t", "厚生委員会", 3228, [[26, "nrc26q"], [27, "5hsceb"], [28, "190ipy1"], [29, "2hbgw2"], [30, "1uoaff1"], [31, "19xp7at"]], [28]],
    ["h21-1t", "建設委員会", 3936, [[32, "1cx26k1"], [33, "1sfv5kl"], [34, "g6ite6"], [35, "t9nv7h"]], [32]],
    ["h21-1t", "文教委員会", 4660, [[36, "1e3915e"], [37, "vccetg"], [38, "dp76ub"], [39, "cyvkjc"], [40, "cgt77e"], [41, "5h14nj"]], []],
    ["h21-2t", "総務委員会", 1824, [
      [60, "1adnfc1"], [61, "qh5l5i"], [67, "h5ev27"], [68, "11tl537"], [69, "12gzvaf"], [70, "1rbc7va"],
      [71, "18t12fh"], [72, "1vrziv1"], [73, "1csix9g"], [74, "dn5fhi"]
    ], [61, 70, 71, 72, 73]],
    ["h21-2t", "区民委員会", 2552, [[62, "pashjd"], [63, "lfg2va"]], []],
    ["h21-2t", "厚生委員会", 3238, [[64, "1y7x5f7"], [65, "k0yee2"]], []],
    ["h21-2t", "文教委員会", 4672, [[66, "14ygckd"]], [66]],
    ["h21-2t", "建設委員会", 3948, [[75, "1i7w4er"]], [75]],
    ["h21-3t", "総務委員会", 1832, [[81, "1iav0ah"], [82, "1jo2yx9"], [83, "ei6v5i"]], [81, 82]],
    ["h21-3t", "建設委員会", 3956, [[80, "fr1gn0"], [84, "14qwhsw"]], [80, 84]],
    ["h21-4t", "総務委員会", 1838, [[89, "1vn5ix9"], [90, "18bh25"], [91, "1pu0evt"], [92, "pa7unp"]], []],
    ["h21-4t", "区民委員会", 2566, [[86, "11s91vk"]], []],
    ["h21-4t", "文教委員会", 4686, [[87, "16bnmip"], [88, "1combpy"]], []],
    ["h21-4t", "総務委員会", 1838, [[93, "ecjh43"], [94, "h2wjmz"], [95, "1mwjmv"]], [], { voted: ["2009-11-30", 258] }],
    ["h21-4t", "文教委員会", 4686, [[96, "1ln459j"], [97, "1l9o9rn"]], [], { voted: ["2009-11-30", 258] }],
    ["h22-1t", "総務委員会", 1844, [
      [11, "8g8kib"], [12, "1xo73w"], [13, "4e9iu"], [14, "vofipu"], [15, "y7fmma"], [16, "hpb3xq"],
      [17, "z9e0uf"], [18, "1jpt37t"], [19, "1e2fgzy"], [20, "6ta93f"], [35, "o2klg1"], [36, "1blhiz0"],
      [37, "pol1gg"]
    ], [15]],
    ["h22-1t", "区民委員会", 2572, [[21, "1pok4xg"], [22, "ier4sb"]], []],
    ["h22-1t", "厚生委員会", 3258, [[24, "mzaihc"], [38, "19wyy2s"], [39, "ggmxti"]], [24]],
    ["h22-1t", "建設委員会", 3968, [[25, "1g7gtfp"], [26, "67zfi3"], [27, "1a19g92"], [28, "ubeof4"], [29, "1qvdjqf"], [40, "7zopqu"], [41, "1findib"]], []],
    ["h22-1t", "文教委員会", 4692, [[23, "15bjpqv"], [30, "lsb7ac"], [31, "2xtk8j"], [32, "26888u"], [33, "q8kpa4"], [34, "11nbsjw"]], [23]],
    ["h22-1t", "総務委員会", 1848, [[49, "1o0hlwc"]], [], { introduced: ["2010-03-26", 270], reviewed: "2010-03-26" }],
    ["h22-2t", "総務委員会", 1856, [
      [53, "mu4btc"], [54, "szx1b6"], [55, "tkwj6"], [56, "7119hr"], [63, "exs8t4"], [64, "yrzcjg"],
      [65, "xzrca5"], [66, "1ak1tau"], [67, "1iz2bwi"], [69, "f3qdhd"]
    ], [56, 63]],
    ["h22-2t", "区民委員会", 2582, [[57, "t6ploi"]], []],
    ["h22-2t", "建設委員会", 3980, [[58, "7g84rp"], [68, "nk24ot"]], []],
    ["h22-2t", "文教委員会", 4702, [[59, "s7g3m6"], [60, "2n8n1o"], [61, "nxef2k"], [62, "1ooelo8"]], [59]],
    ["h22-3t", "総務委員会", 1866, [
      [79, "1sija9n"], [80, "movel8"], [81, "1hb7kx6"], [82, "zqdo9b"], [83, "15f4g4"], [84, "gjq16z"],
      [85, "zxxqwf"], [86, "dk7vfh"], [87, "awq5x0"]
    ], [86]],
    ["h22-3t", "厚生委員会", 3280, [[74, "ad1ifv"], [75, "1yqur2m"], [76, "1bqefzf"]], []],
    ["h22-3t", "建設委員会", 3990, [[77, "1ih0afr"]], []],
    ["h22-3t", "文教委員会", 4712, [[78, "1f9z6vv"]], [78]],
    ["h22-4t", "総務委員会", 1872, [[114, "11966ia"], [115, "31m5r6"]], []],
    ["h22-4t", "区民委員会", 2596, [[92, "36735l"], [93, "kq5isg"], [96, "1mmu5zv"], [97, "1tv4fzo"]], []],
    ["h22-4t", "文教委員会", 4718, [[94, "c30c5q"], [95, "s7j2np"], [98, "eezc2k"]], [95]],
    ["h22-4t", "厚生委員会", 3284, [
      [99, "14m7pt5"], [100, "1msq4sj"], [101, "fbvkzl"], [102, "11ivzxg"], [103, "1qbaux8"], [104, "108fohr"],
      [105, "696fcs"], [106, "57dr76"], [107, "11p9c31"], [108, "27wzct"], [109, "1ffgbgo"], [110, "1yyzkah"],
      [111, "19m2cdg"], [112, "ozfzon"]
    ], []],
    ["h22-4t", "建設委員会", 3996, [[113, "1al1ygn"]], []],
    ["h23-1t", "総務委員会", 1878, [
      [10, "1h87kf7"], [11, "1s312iq"], [12, "11zuiqa"], [13, "1q0fs6s"],
      [14, "r213zw"], [15, "l0q7mo"], [16, "1r1ogt4"], [17, "1pgau7m"]
    ], [10, 11, 12]],
    ["h23-1t", "区民委員会", 2602, [[18, "1uij6a5"]], []],
    ["h23-1t", "厚生委員会", 3290, [[19, "1c3h5y6"], [20, "wqxjp8"], [21, "1co6x47"]], [21]],
    ["h23-1t", "建設委員会", 4002, [[22, "1esdedt"], [23, "qs9epx"], [24, "1n00z6w"]], [22]],
    ["h23-1t", "文教委員会", 4724, [[25, "1weoyi4"], [26, "1eov86o"], [27, "19fnn35"]], []],
    ["h23-2t", "総務委員会", 1884, [
      [33, "vcrjia"], [34, "1xthtbg"], [37, "1sbilgg"], [38, "4wyqfx"], [39, "1g70bp5", "起立全員"],
      [40, "e0ke4e"], [41, "amd7u7"], [42, "mbrk7g"], [43, "uv8rek"], [44, "1axhs46"]
    ], [40, 41, 42, 43]],
    ["h23-2t", "区民委員会", 2608, [[35, "bxate7"]], [35]],
    ["h23-2t", "文教委員会", 4730, [[36, "1ves7kl"]], []],
    ["h23-3t", "総務委員会", 1892, [[48, "136ztxp"]], [48]],
    ["h23-3t", "文教委員会", 4738, [[49, "1cous1b"]], [49]],
    ["h23-3t", "厚生委員会", 3304, [[50, "1jdgp74"], [51, "1f5dm6k"]], []],
    ["h23-3t", "建設委員会", 4016, [[52, "16hqcne"]], []],
    ["h23-4t", "総務委員会", 1898, [[54, "1f8ybsh"], [61, "7va2d1"]], []],
    ["h23-4t", "区民委員会", 2622, [[55, "19lgu44"], [56, "g89el1"]], [55]],
    ["h23-4t", "厚生委員会", 3310, [[62, "1a3w65j"], [63, "zfvp43"], [64, "urr06p"], [65, "1kex3bg"]], []],
    ["h23-4t", "建設委員会", 4024, [[58, "kktteb"], [66, "16hwlbg"], [67, "1ln3ly2"], [68, "76lcr2"], [69, "1gd9me7"]], [66, 68, 69]],
    ["h23-4t", "文教委員会", 4744, [[57, "9mutto"], [59, "31hiy9"], [60, "8onbr9"]], [60]],
    ["h23-4t", "総務委員会", 1902, [[70, "1lril1m"]], [], { introduced: ["2011-12-07", 316], reviewed: "2011-12-07" }],
    ["h23-4t", "文教委員会", 4748, [[71, "asz7oy"], [72, "1db8zuu"]], [], { introduced: ["2011-12-07", 316], reviewed: "2011-12-07" }],
    ["h24-1t", "総務委員会", 1906, [[9, "1x7wvt2"], [10, "tij887"], [41, "1w15wx3"], [42, "qswr17"], [43, "8mr77r"]], [10]],
    ["h24-1t", "区民委員会", 2628, [[11, "u3au8p"], [12, "145w5wl"], [13, "je6crv"], [14, "122k9ix"], [15, "14bcrvp"], [16, "1j20f1e"], [17, "1qiruvj"]], [11, 12]],
    ["h24-1t", "厚生委員会", 3316,
      [
        [19, "nm9249"], [20, "bi6l5d"], [21, "17ejzcs"], [22, "aij9oi"], [23, "16h2pz"], [24, "1qzld8c"], [25, "80gfu1"], [26, "1vrnfy6"], [27, "c3de1i"],
        [28, "1tt3r0y"], [29, "krex2u"], [30, "wq1ol2"], [31, "12q4rhl"], [32, "1cmcc45"], [33, "1sxafl"], [34, "1e7rsvp"], [44, "7xnsi8"]
      ], [22, 27]],
    ["h24-1t", "建設委員会", 4030, [[18, "j1wr4y"], [35, "173vvtg"], [36, "mig3bc"], [37, "11dx2dq"], [38, "1drjrah"]], []],
    ["h24-1t", "文教委員会", 4752, [[39, "zriafn"], [40, "i45ojt"]], [39]],
    ["h24-2t", "総務委員会", 1916, [[49, "uajcgm"], [56, "1ghfatg"], [57, "nuwaym"]], [49]],
    ["h24-2t", "区民委員会", 2638, [[50, "lt5do8"], [51, "sztial"]], [51]],
    ["h24-2t", "厚生委員会", 3326, [[52, "13kv9ay"], [53, "kuijkn"]], []],
    ["h24-2t", "建設委員会", 4040, [[54, "ozs0ko"], [55, "1u2r1z"]], []],
    ["h24-3t", "総務委員会", 1924, [[72, "1g6uw64"]], []],
    ["h24-3t", "区民委員会", 2646, [[60, "mbcx9r"], [73, "1n5mxbn"]], [73]],
    ["h24-3t", "厚生委員会", 3334, [[64, "1unnjs3"], [65, "1cehakq"], [66, "1kv88u3"]], []],
    ["h24-3t", "建設委員会", 4050, [[67, "1vxt9yh"], [68, "1erphzq"]], []],
    ["h24-3t", "文教委員会", 4770, [[61, "78tewd"], [62, "1efvdmy"], [63, "16huo42"], [69, "100rqrh"], [70, "1uh8rz6"]], [63, 69]],
    ["h24-4t", "総務委員会", 1930, [[81, "18qxnb2"], [82, "x7exlz"], [83, "n6b8y9"], [84, "139y1xn"]], [84]],
    ["h24-4t", "建設委員会", 4058, [[76, "3v8qd5"], [77, "1m4rti0"], [78, "6kvh6k"], [79, "1vwkwbc"], [85, "5xt70m"], [86, "1q5gr"], [87, "10qfbjp"]], [77, 79, 86]],
    ["h24-4t", "文教委員会", 4776, [[74, "qd6qh5"], [80, "z4cxmg"]], [74, 80]],
    ["h24-4t", "建設委員会", 4058, [[75, "5wehsy"]], [], { voted: ["2012-11-27", 344] }],
    ["h24-4t", "総務委員会", 1930, [[88, "rtyx6x"]], [], { voted: ["2012-11-27", 344] }],
    ["h24-4t", "総務委員会", 1934, [[89, "17bvc43"]], [], { introduced: ["2012-12-07", 346], reviewed: "2012-12-07" }],
    ["h24-4t", "文教委員会", 4780, [[90, "15yw28j"], [91, "1grr8ch"]], [], { introduced: ["2012-12-07", 346], reviewed: "2012-12-07" }]
  ];

  for (const [meeting, committee, reviewId, records, majority, changes] of historicalRegularBills) {
    const { introduced: [introDate, introId], reviewed, voted: [voteDate, voteId] } =
      { ...historicalSessions[meeting], ...changes };
    const reviewPrefix = introDate === reviewed ? "本会議休憩中に" : "";
    for (const [number, key, recordedMethod] of records) {
      const method = recordedMethod || (majority.includes(number) ? "起立多数" : "異議なし");
      civic.billDetails[`${meeting}:record-${key}`] = {
        timeline: [
          { stage: "上程", date: introDate, label: `本会議で第${number}号議案を上程`, url: minutesUrl(introId) },
          { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: minutesUrl(introId) },
          { stage: "審査", date: reviewed, label: `${reviewPrefix}${committee}で審査・採決`, url: minutesUrl(reviewId) },
          { stage: "表決", date: voteDate, label: `本会議で${method}により原案可決`, url: minutesUrl(voteId) }
        ]
      };
    }
  }

  const h20BudgetReviews = [
    ["2008-03-04", 894, "歳入・議会費・公債費・予備費など"],
    ["2008-03-06", 896, "総務費"],
    ["2008-03-07", 898, "民生費"],
    ["2008-03-10", 900, "衛生費・産業経済費"],
    ["2008-03-11", 902, "土木費"],
    ["2008-03-12", 904, "教育費"]
  ];
  const h20BudgetKeys = ["1q9rhfe", "ackzk9", "10bg5di", "j1hqv7", "17bkr0x", "1gq2n0x", "1mvwj0y", "1yk240k", "1b5e92"];
  for (const [index, key] of h20BudgetKeys.entries()) {
    const number = index + 1;
    const supplemental = number <= 4;
    const scopedReviews = number === 5 ? h20BudgetReviews : [["2008-03-07", 898, "当該会計の歳入・歳出"]];
    const reviews = supplemental
      ? [{ stage: "審査", date: "2008-03-03", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(892) }]
      : [
        ...scopedReviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2008-03-17", label: "予算特別委員会で総括質疑・一括採決", url: minutesUrl(906) }
      ];
    const method = number <= 3 ? "異議なし" : "起立多数";
    civic.billDetails[`h20-1t:record-${key}`] = {
      timeline: [
        { stage: "上程", date: "2008-02-22", label: `本会議で第${number}号議案を上程`, url: minutesUrl(206) },
        { stage: "委員会付託", date: "2008-02-22", label: "予算特別委員会を設置し審査を付託", url: minutesUrl(206) },
        ...reviews,
        { stage: "表決", date: supplemental ? "2008-03-06" : "2008-03-27",
          label: `本会議で${method}により原案可決`, url: minutesUrl(supplemental ? 208 : 210) }
      ]
    };
  }

  for (const [meeting, key, item, result, earlyVote] of [
    ["h20-1t", "8y99f9", "第28号議案", "原案に同意"],
    ["h20-2t", "15rqcko", "第60号議案", "原案に同意"],
    ["h20-2t", "1dl3dsq", "第61号議案", "区長推薦のとおり賛成と決定"],
    ["h20-2t", "yosqow", "議員派遣の件", "派遣を決定"],
    ["h20-3t", "c4g7tf", "議員提出第2号議案", "原案可決", ["2008-09-26", 220]]
  ]) {
    const [date, documentId] = earlyVote || historicalSessions[meeting].voted;
    const url = minutesUrl(documentId);
    civic.billDetails[`${meeting}:record-${key}`] = {
      referral: "本会議で直ちに採決",
      timeline: [
        { stage: "上程", date, label: `本会議で${item}を上程`, url },
        { stage: "表決", date, label: `本会議で異議なしにより${result}`, url }
      ]
    };
  }

  civic.billDetails["h20-2t:record-820k2p"] = {
    timeline: [
      { stage: "上程", date: "2008-06-20", label: "本会議で議員提出第1号議案を上程", url: minutesUrl(214) },
      { stage: "委員会付託", date: "2008-06-20", label: "厚生委員会へ付託", url: minutesUrl(214) },
      { stage: "審査", date: "2008-06-23", label: "厚生委員会で否決すべきものと決定", url: minutesUrl(3206) },
      { stage: "表決", date: "2008-07-03", label: "本会議で原案を採決し、起立少数により否決", url: minutesUrl(216) }
    ]
  };

  const h20SettlementReviews = [
    ["2008-10-06", 1292, "歳入全般・議会費など"],
    ["2008-10-07", 1294, "総務費"],
    ["2008-10-09", 1296, "民生費"],
    ["2008-10-10", 1298, "衛生費・産業経済費"],
    ["2008-10-14", 1300, "土木費"],
    ["2008-10-15", 1302, "教育費"]
  ];
  for (const account of ["general", "national-health", "old-age-medical", "long-term-care"]) {
    const reviews = account === "general" ? h20SettlementReviews : [["2008-10-09", 1296, "当該会計の歳入・歳出"]];
    const method = account === "old-age-medical" ? "単独で採決し、異議なし" : "3会計を一括採決し、起立多数";
    civic.billDetails[`h20-3t:fy2007-${account}`] = {
      timeline: [
        { stage: "上程", date: "2008-09-26", label: "本会議で4会計の決算を一括上程", url: minutesUrl(220) },
        { stage: "委員会付託", date: "2008-09-26", label: "決算特別委員会を設置し審査を付託", url: minutesUrl(220) },
        ...reviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `決算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2008-10-17", label: `決算特別委員会で総括質疑の後、${method}により認定すべきものと決定`, url: minutesUrl(1304) },
        { stage: "表決", date: "2008-10-22", label: `本会議で${method}により認定`, url: minutesUrl(222) }
      ]
    };
  }

  const h21BudgetReviews = [
    ["2009-03-09", 912, "歳入・議会費・公債費・予備費など"],
    ["2009-03-10", 914, "総務費"],
    ["2009-03-12", 916, "民生費"],
    ["2009-03-13", 918, "衛生費・産業経済費"],
    ["2009-03-16", 920, "土木費"],
    ["2009-03-23", 922, "教育費"]
  ];
  const h21Budgets = [
    [3, "72hvkr"], [4, "6cfn0"], [5, "xgnbiv"], [6, "1vg3jbd"], [7, "ltgyxd"], [48, "raqlmg"],
    [8, "74btj0"], [9, "1n4xkkv"], [10, "1j2717t"], [11, "1k3ou90"], [12, "1n39iuz"]
  ];
  for (const [number, key] of h21Budgets) {
    const supplemental = number <= 7 || number === 48;
    const scopedReviews = number === 8 ? h21BudgetReviews : [["2009-03-12", 916, "当該会計の歳入・歳出"]];
    const reviews = supplemental
      ? [{ stage: "審査", date: "2009-03-06", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(910) }]
      : [
        ...scopedReviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2009-03-26", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(924) }
      ];
    const method = [3, 4, 5, 48, 10].includes(number) ? "異議なし" : "起立多数";
    civic.billDetails[`h21-1t:record-${key}`] = {
      timeline: [
        { stage: "上程", date: "2009-02-27", label: `本会議で第${number}号議案を上程`, url: minutesUrl(234) },
        { stage: "委員会付託", date: "2009-02-27", label: "予算特別委員会を設置し審査を付託", url: minutesUrl(234) },
        ...reviews,
        { stage: "表決", date: supplemental ? "2009-03-10" : "2009-03-30",
          label: `本会議で${method}により原案可決`, url: minutesUrl(supplemental ? 236 : 238) }
      ]
    };
  }

  for (const [meeting, key, number, result] of [
    ["h21-1t", "17uenmc", "第49号議案", "起立多数により原案に同意"],
    ["h21-1t", "1cfwg1x", "第50号議案", "異議なしにより区長推薦のとおり賛成と決定"],
    ["h21-1t", "jrx2ja", "議員提出第2号議案", "異議なしにより原案可決"],
    ["h21-2t", "1dy118s", "第76号議案", "異議なしにより原案に同意"],
    ["h21-4t", "fubger", "議員提出第6号議案", "異議なしにより原案可決"]
  ]) {
    const [date, documentId] = historicalSessions[meeting].voted;
    const url = minutesUrl(documentId);
    civic.billDetails[`${meeting}:record-${key}`] = {
      referral: "本会議で直ちに採決",
      timeline: [
        { stage: "上程", date, label: `本会議で${number}を上程`, url },
        { stage: "表決", date, label: `本会議で${result}`, url }
      ]
    };
  }

  civic.billDetails["h21-1t:record-10qhvos"] = {
    timeline: [
      { stage: "上程", date: "2009-02-27", label: "本会議で議員提出第1号議案を上程", url: minutesUrl(234) },
      { stage: "委員会付託", date: "2009-02-27", label: "厚生委員会へ付託", url: minutesUrl(234) },
      { stage: "審査", date: "2009-03-02", label: "厚生委員会で否決すべきものと決定", url: minutesUrl(3228) },
      { stage: "表決", date: "2009-03-30", label: "本会議で原案を採決し、起立少数により否決", url: minutesUrl(238) }
    ]
  };

  const h21SettlementReviews = [
    ["2009-09-30", 1308, "歳入全般・議会費など"],
    ["2009-10-02", 1310, "総務費"],
    ["2009-10-05", 1312, "民生費"],
    ["2009-10-06", 1314, "衛生費・産業経済費"],
    ["2009-10-07", 1316, "土木費"],
    ["2009-10-13", 1318, "教育費"]
  ];
  for (const account of ["general", "national-health", "old-age-medical", "elderly-health", "long-term-care"]) {
    const reviews = account === "general" ? h21SettlementReviews : [["2009-10-05", 1312, "当該会計の歳入・歳出"]];
    civic.billDetails[`h21-3t:fy2008-${account}`] = {
      timeline: [
        { stage: "上程", date: "2009-09-18", label: "本会議で5会計の決算を一括上程", url: minutesUrl(248) },
        { stage: "委員会付託", date: "2009-09-18", label: "決算特別委員会を設置し審査を付託", url: minutesUrl(248) },
        ...reviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `決算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2009-10-15", label: "決算特別委員会で総括質疑・一括採決", url: minutesUrl(1320) },
        { stage: "表決", date: "2009-10-21", label: "本会議で5会計を一括採決し、起立多数で認定", url: minutesUrl(252) }
      ]
    };
  }

  const h22BudgetReviews = [
    ["2010-03-08", 930, "歳入・議会費・公債費・予備費など"],
    ["2010-03-09", 932, "総務費"],
    ["2010-03-11", 934, "民生費"],
    ["2010-03-12", 936, "衛生費・産業経済費"],
    ["2010-03-15", 938, "土木費"],
    ["2010-03-16", 940, "教育費"]
  ];
  const h22BudgetKeys = ["18ng2mu", "15fcv83", "rcssgg", "xlqb6d", "1k60kpe", "1ouqvkf", "y2zidl", "hdiwa2", "1uspfm7", "1lpfizb"];
  for (const [index, key] of h22BudgetKeys.entries()) {
    const number = index + 1;
    const supplemental = number <= 5;
    const scopedReviews = number === 6 ? h22BudgetReviews : [["2010-03-11", 934, "当該会計の歳入・歳出"]];
    const reviews = supplemental
      ? [{ stage: "審査", date: "2010-03-05", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(928) }]
      : [
        ...scopedReviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2010-03-23", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(942) }
      ];
    const method = [2, 3, 8].includes(number) ? "異議なし" : "起立多数";
    civic.billDetails[`h22-1t:record-${key}`] = {
      timeline: [
        { stage: "上程", date: "2010-02-26", label: `本会議で第${number}号議案を上程`, url: minutesUrl(266) },
        { stage: "委員会付託", date: "2010-02-26", label: "予算特別委員会を設置し審査を付託", url: minutesUrl(266) },
        ...reviews,
        { stage: "表決", date: supplemental ? "2010-03-09" : "2010-03-26",
          label: `本会議で${method}により原案可決`, url: minutesUrl(supplemental ? 268 : 270) }
      ]
    };
  }

  for (const [meeting, key, number, date, documentId, result] of [
    ["h22-1t", "1hb5zss", "第42号議案", "2010-03-26", 270, "起立多数により原案に同意"],
    ["h22-1t", "195cuxv", "第43号議案から第48号議案まで", "2010-03-26", 270, "一括採決し、異議なしにより6件とも区長推薦のとおり賛成と決定"],
    ["h22-2t", "d3wl3", "第70号議案", "2010-07-07", 276, "異議なしにより区長推薦のとおり賛成と決定"],
    ["h22-3t", "1sn2o54", "第88号議案", "2010-10-22", 280, "異議なしにより原案に同意"],
    ["h22-4t", "79cxi4", "第116号議案", "2010-12-22", 288, "異議なしにより区長推薦のとおり賛成と決定"]
  ]) {
    const url = minutesUrl(documentId);
    civic.billDetails[`${meeting}:record-${key}`] = {
      referral: "本会議で直ちに採決",
      timeline: [
        { stage: "上程", date, label: `本会議で${number}を上程`, url },
        { stage: "表決", date, label: `本会議で${result}`, url }
      ]
    };
  }

  civic.billDetails["h22-2t:record-wglmts"] = {
    timeline: [
      { stage: "上程", date: "2010-06-25", label: "本会議で議員提出第2号議案を上程", url: minutesUrl(274) },
      { stage: "委員会付託", date: "2010-06-25", label: "厚生委員会へ付託", url: minutesUrl(274) },
      { stage: "審査", date: "2010-06-28", label: "厚生委員会で否決すべきものと決定", url: minutesUrl(3270) },
      { stage: "表決", date: "2010-07-07", label: "本会議で原案を採決し、起立少数により否決", url: minutesUrl(276) }
    ]
  };

  const h22SettlementReviews = [
    ["2010-10-29", 1324, "歳入全般・議会費など"],
    ["2010-11-01", 1326, "総務費"],
    ["2010-11-04", 1328, "民生費"],
    ["2010-11-05", 1330, "衛生費・産業経済費"],
    ["2010-11-08", 1332, "土木費"],
    ["2010-11-09", 1334, "教育費"]
  ];
  for (const account of ["general", "national-health", "old-age-medical", "elderly-health", "long-term-care"]) {
    const reviews = account === "general" ? h22SettlementReviews : [["2010-11-04", 1328, "当該会計の歳入・歳出"]];
    const method = account === "old-age-medical" ? "単独で採決し、異議なし" : "4会計を一括採決し、起立多数";
    civic.billDetails[`h22-3t:fy2009-${account}`] = {
      timeline: [
        { stage: "上程", date: "2010-10-22", label: "本会議で5会計の決算を一括上程", url: minutesUrl(280) },
        { stage: "委員会付託", date: "2010-10-22", label: "決算特別委員会を設置し審査を付託", url: minutesUrl(280) },
        ...reviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `決算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2010-11-11", label: `決算特別委員会で総括質疑の後、${method}により認定すべきものと決定`, url: minutesUrl(1336) },
        { stage: "表決", date: "2010-11-16", label: `本会議で${method}により認定`, url: minutesUrl(282) }
      ]
    };
  }

  const h23BudgetReviews = [
    ["2011-03-08", 948, "歳入・議会費・公債費・予備費などを審査"],
    ["2011-03-10", 950, "総務費を審査"],
    ["2011-03-11", 952, "民生費を審査"],
    ["2011-03-14", 954, "民生費の審査を続け、衛生費・産業経済費・土木費・教育費の説明を聴取"],
    ["2011-03-15", 956, "衛生費・産業経済費・教育費を審査"],
    ["2011-03-16", 958, "土木費と地震関連を審査"]
  ];
  const h23BudgetKeys = ["1cef5b1", "1jlo3gv", "pskx9p", "6v8tac", "rk4gox", "1k5fvlu", "y7rdxm", "i22box", "9umt81"];
  for (const [index, key] of h23BudgetKeys.entries()) {
    const number = index + 1;
    const supplemental = number <= 5;
    const scopedReviews = number === 6 ? h23BudgetReviews : [["2011-03-11", 952, "当該会計の歳入・歳出を審査"]];
    const reviews = supplemental
      ? [{ stage: "審査", date: "2011-03-07", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(946) }]
      : [
        ...scopedReviews.map(([date, id, label]) => ({
          stage: "審査", date, label: `予算特別委員会で${label}`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2011-03-22", label: "予算特別委員会で総括質疑・一括採決", url: minutesUrl(960) }
      ];
    const method = number === 3 ? "異議なし" : "起立多数";
    civic.billDetails[`h23-1t:record-${key}`] = {
      timeline: [
        { stage: "上程", date: "2011-02-25", label: `本会議で第${number}号議案を上程`, url: minutesUrl(294) },
        { stage: "委員会付託", date: "2011-02-25", label: "予算特別委員会を設置し審査を付託", url: minutesUrl(294) },
        ...reviews,
        { stage: "表決", date: supplemental ? "2011-03-10" : "2011-03-29",
          label: `本会議で${method}により原案可決`, url: minutesUrl(supplemental ? 296 : 298) }
      ]
    };
  }

  for (const [meeting, key, number, date, documentId, result] of [
    ["h23-1t", "8u827v", 28, "2011-03-29", 298, "原案に同意"],
    ["h23-2t", "1goavh8", 45, "2011-07-06", 304, "区長推薦のとおり賛成と決定"],
    ["h23-3t", "1fwydoh", 53, "2011-09-22", 308, "原案に同意"]
  ]) {
    const url = minutesUrl(documentId);
    civic.billDetails[`${meeting}:record-${key}`] = {
      referral: "本会議で直ちに採決",
      timeline: [
        { stage: "上程", date, label: `本会議で第${number}号議案を上程`, url },
        { stage: "表決", date, label: `本会議で異議なしにより${result}`, url }
      ]
    };
  }

  for (const [meeting, key, number, committee, reviewId] of [
    ["h23-1t", "um98ee", 1, "厚生委員会", 3290],
    ["h23-4t", "17niviu", 5, "建設委員会", 4024]
  ]) {
    const { introduced: [date, introId], reviewed, voted: [voteDate, voteId] } = historicalSessions[meeting];
    civic.billDetails[`${meeting}:record-${key}`] = {
      timeline: [
        { stage: "上程", date, label: `本会議で議員提出第${number}号議案を上程`, url: minutesUrl(introId) },
        { stage: "委員会付託", date, label: `${committee}へ付託`, url: minutesUrl(introId) },
        { stage: "審査", date: reviewed, label: `${committee}で否決すべきものと決定`, url: minutesUrl(reviewId) },
        { stage: "表決", date: voteDate, label: "本会議で原案を採決し、起立少数により否決", url: minutesUrl(voteId) }
      ]
    };
  }

  const h23SettlementReviews = [
    ["2011-10-03", 1340, "歳入全般・議会費など"],
    ["2011-10-04", 1342, "総務費"],
    ["2011-10-05", 1344, "民生費"],
    ["2011-10-11", 1346, "衛生費・産業経済費"],
    ["2011-10-12", 1348, "土木費"],
    ["2011-10-13", 1350, "教育費"]
  ];
  for (const account of ["general", "national-health", "old-age-medical", "elderly-health", "long-term-care"]) {
    const reviews = account === "general" ? h23SettlementReviews : [["2011-10-05", 1344, "当該会計の歳入・歳出"]];
    const method = account === "old-age-medical" ? "単独で採決し、異議なし" : "4会計を一括採決し、起立多数";
    civic.billDetails[`h23-3t:fy2010-${account}`] = {
      timeline: [
        { stage: "上程", date: "2011-09-22", label: "本会議で5会計の決算を一括上程", url: minutesUrl(308) },
        { stage: "委員会付託", date: "2011-09-22", label: "決算特別委員会を設置し審査を付託", url: minutesUrl(308) },
        ...reviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `決算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2011-10-17", label: `決算特別委員会で総括質疑の後、${method}により認定すべきものと決定`, url: minutesUrl(1352) },
        { stage: "表決", date: "2011-10-21", label: `本会議で${method}により認定`, url: minutesUrl(310) }
      ]
    };
  }

  // 補正予算の先行採決と当初予算の会計別審査を区別する。
  const h24BudgetReviews = [
    ["2012-03-06", 966, "歳入・議会費・公債費・予備費など"],
    ["2012-03-08", 968, "総務費"],
    ["2012-03-09", 970, "民生費"],
    ["2012-03-12", 972, "衛生費・産業経済費"],
    ["2012-03-13", 974, "土木費"],
    ["2012-03-14", 976, "教育費"]
  ];
  const h24BudgetKeys = ["1jmasq1", "lrcudj", "bcqhti", "1xzkz7s", "1m71nt7", "1wnrd20", "3xbl4h", "1d0k4vx"];
  for (const [index, key] of h24BudgetKeys.entries()) {
    const number = index + 1;
    const supplemental = number <= 4;
    const scopedReviews = number === 5 ? h24BudgetReviews : [["2012-03-09", 970, "当該会計の歳入・歳出"]];
    const reviews = supplemental
      ? [{ stage: "審査", date: "2012-03-05", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(964) }]
      : [
        ...scopedReviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2012-03-19", label: "予算特別委員会で総括質疑・一括採決", url: minutesUrl(978) }
      ];
    const method = number === 3 ? "異議なし" : "起立多数";
    civic.billDetails[`h24-1t:record-${key}`] = {
      timeline: [
        { stage: "上程", date: "2012-02-24", label: `本会議で第${number}号議案を上程`, url: minutesUrl(322) },
        { stage: "委員会付託", date: "2012-02-24", label: "予算特別委員会を設置し審査を付託", url: minutesUrl(322) },
        ...reviews,
        { stage: "表決", date: supplemental ? "2012-03-08" : "2012-03-23",
          label: `本会議で${method}により原案可決`, url: minutesUrl(supplemental ? 324 : 326) }
      ]
    };
  }

  for (const [meeting, key, number, committees, overallDate, overallId, method, earlyVote] of [
    ["h20-2t", "1ez51fw", 44, [["区民", 2520], ["厚生", 3206], ["建設", 3914], ["文教", 4636]], "2008-06-24", 1790, "起立多数"],
    ["h20-3t", "1wncr2h", 62, [["区民", 2528], ["厚生", 3214], ["建設", 3922], ["文教", 4644]], "2008-09-30", 1798, "起立多数"],
    ["h20-3t", "k0rg28", 63, [["区民", 2528]], "2008-09-30", 1798, "異議なし"],
    ["h20-3t", "9t5tpb", 64, [["厚生", 3214]], "2008-09-30", 1798, "異議なし"],
    ["h21-2t", "1jfpf8", 58, [["区民", 2552], ["厚生", 3238], ["建設", 3948]], "2009-06-23", 1826, "異議なし"],
    ["h21-2t", "1slw8s2", 59, [["厚生", 3238]], "2009-06-23", 1826, "異議なし"],
    ["h21-3t", "rm5gej", 77, [["区民", 2560], ["厚生", 3246], ["建設", 3956], ["文教", 4680]],
      "2009-09-25", 1834, "起立多数", ["2009-09-30", 250]],
    ["h21-3t", "1te1vy4", 78, [["厚生", 3246]], "2009-09-25", 1834, "起立多数", ["2009-09-30", 250]],
    ["h21-3t", "htbq2", 79, [["厚生", 3246]], "2009-09-25", 1834, "異議なし", ["2009-09-30", 250]],
    ["h21-4t", "1wx7lep", 85, [["厚生", 3252], ["建設", 3962], ["文教", 4686]], "2009-12-01", 1840, "起立多数"],
    ["h22-2t", "1d03sy3", 52, [["厚生", 3270]], "2010-06-29", 1858, "異議なし"],
    ["h22-3t", "6vkfey", 71, [["区民", 2592], ["厚生", 3280], ["建設", 3990], ["文教", 4712]], "2010-10-26", 1868, "異議なし"],
    ["h22-3t", "176agxl", 72, [["厚生", 3280]], "2010-10-26", 1868, "異議なし"],
    ["h22-3t", "6pjn2a", 73, [["厚生", 3280]], "2010-10-26", 1868, "異議なし"],
    ["h23-2t", "1gx6x1g", 32, [["区民", 2608], ["厚生", 3296], ["建設", 4008], ["文教", 4730]], "2011-06-28", 1886, "異議なし"],
    ["h23-3t", "b04ctt", 46, [["区民", 2616], ["厚生", 3304], ["建設", 4016], ["文教", 4738]], "2011-09-27", 1894, "起立多数"],
    ["h23-3t", "1divrxy", 47, [["厚生", 3304]], "2011-09-27", 1894, "異議なし"],
    ["h24-2t", "1jfod24", 48, [["厚生", 3326], ["建設", 4040]], "2012-06-26", 1918, "異議なし"],
    ["h24-3t", "eer965", 59, [["区民", 2646], ["厚生", 3334], ["建設", 4050], ["文教", 4770]], "2012-09-25", 1926, "起立多数"]
  ]) {
    const { introduced: [date, introId], reviewed, voted } = historicalSessions[meeting];
    const [voteDate, voteId] = earlyVote || voted;
    civic.billDetails[`${meeting}:record-${key}`] = {
      timeline: [
        { stage: "上程", date, label: `本会議で第${number}号議案を上程`, url: minutesUrl(introId) },
        { stage: "委員会付託", date, label: "所管の常任委員会・総務委員会へ付託", url: minutesUrl(introId) },
        ...committees.map(([name, id]) => ({
          stage: "審査", date: reviewed, label: `${name}委員会で所管分を審査・採決`, url: minutesUrl(id)
        })),
        { stage: "審査", date: overallDate, label: "総務委員会で総合審査・採決", url: minutesUrl(overallId) },
        { stage: "表決", date: voteDate, label: `本会議で${method}により原案可決`, url: minutesUrl(voteId) }
      ]
    };
  }

  for (const [meeting, key, number, result] of [
    ["h24-1t", "2xqgnu", 45, "原案に同意"],
    ["h24-1t", "1ncf697", 46, "区長推薦のとおり賛成と決定"],
    ["h24-2t", "clnk8w", 58, "原案に同意"]
  ]) {
    const [date, id] = historicalSessions[meeting].voted;
    const url = minutesUrl(id);
    civic.billDetails[`${meeting}:record-${key}`] = {
      referral: "本会議で直ちに採決",
      timeline: [
        { stage: "上程", date, label: `本会議で第${number}号議案を上程`, url },
        { stage: "表決", date, label: `本会議で異議なしにより${result}`, url }
      ]
    };
  }

  civic.billDetails["h24-2t:record-19m3eu0"] = {
    timeline: [
      { stage: "上程", date: "2012-06-22", label: "本会議で議員提出第3号議案を上程", url: minutesUrl(330) },
      { stage: "委員会付託", date: "2012-06-22", label: "建設委員会へ付託", url: minutesUrl(330) },
      { stage: "審査", date: "2012-06-25", label: "建設委員会で否決すべきものと決定", url: minutesUrl(4040) },
      { stage: "表決", date: "2012-07-05", label: "原案を採決し、起立少数により否決", url: minutesUrl(332) }
    ]
  };
  civic.billDetails["h24-3t:record-145hqe"] = {
    timeline: [
      { stage: "上程", date: "2012-09-21", label: "本会議で第71号議案を上程", url: minutesUrl(336) },
      { stage: "委員会付託", date: "2012-09-21", label: "総務委員会へ付託", url: minutesUrl(336) },
      { stage: "審査", date: "2012-09-24", label: "総務委員会で審査", url: minutesUrl(1924) },
      { date: "2012-10-18", label: "区長が議案の撤回を申し出", url: minutesUrl(338) },
      { stage: "表決", date: "2012-10-19", label: "本会議で異議なしにより議案の撤回を承認", url: minutesUrl(338) }
    ]
  };

  const h24SettlementReviews = [
    ["2012-10-02", 1356, "歳入全般・議会費など"],
    ["2012-10-03", 1358, "総務費"],
    ["2012-10-04", 1360, "民生費"],
    ["2012-10-05", 1362, "衛生費・産業経済費"],
    ["2012-10-09", 1364, "土木費"],
    ["2012-10-10", 1366, "教育費"]
  ];
  for (const account of ["general", "national-health", "elderly-health", "long-term-care"]) {
    const reviews = account === "general" ? h24SettlementReviews : [["2012-10-04", 1360, "当該会計の歳入・歳出"]];
    civic.billDetails[`h24-3t:fy2011-${account}`] = {
      timeline: [
        { stage: "上程", date: "2012-09-21", label: "本会議で4会計の決算を一括上程", url: minutesUrl(336) },
        { stage: "委員会付託", date: "2012-09-21", label: "決算特別委員会を設置し審査を付託", url: minutesUrl(336) },
        ...reviews.map(([date, id, subject]) => ({
          stage: "審査", date, label: `決算特別委員会で${subject}を審査`, url: minutesUrl(id)
        })),
        { stage: "審査", date: "2012-10-16", label: "決算特別委員会で総括質疑・一括採決", url: minutesUrl(1368) },
        { stage: "表決", date: "2012-10-19", label: "本会議で4会計を一括採決し、起立多数で認定", url: minutesUrl(338) }
      ]
    };
  }

  const february22H25Date = "2013-02-22";
  const march7H25Date = "2013-03-07";
  const march26H25Date = "2013-03-26";
  const june28H25Date = "2013-06-28";
  const july11H25Date = "2013-07-11";
  const february22H25Plenary = minutesUrl(352);
  const march7H25Plenary = minutesUrl(354);
  const march26H25Plenary = minutesUrl(356);
  const june28H25Plenary = minutesUrl(360);
  const july11H25Plenary = minutesUrl(364);
  const september20H25Date = "2013-09-20";
  const october21H25Date = "2013-10-21";
  const november22H25Date = "2013-11-22";
  const december6H25Date = "2013-12-06";
  const september20H25Plenary = minutesUrl(368);
  const october21H25Plenary = minutesUrl(370);
  const november22H25Plenary = minutesUrl(374);
  const december6H25Plenary = minutesUrl(376);

  // 同名の指定管理者議案は、委員長報告に記載された施設名で照合した。
  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, groups] of [
    ["h25-1t", february22H25Date, february22H25Plenary, "2013-02-25", march26H25Date, march26H25Plenary, [
      ["総務委員会", 1938, [[11, "1pxyyd3"], [12, "13zcm50"], [13, "61qlgj"], [14, "lkusb4"], [33, "1qcg0jb"]], [11]],
      ["区民委員会", 2658, [[15, "dnkzcj"], [16, "1dpgjia"], [17, "wikm6f"]], []],
      ["文教委員会", 4784, [[18, "vqqpbi"]], [18]],
      ["厚生委員会", 3346, [[19, "kcndpq"], [20, "1sok0we"], [21, "1rso7a6"], [22, "1l76si1"], [23, "hp1c7l"]], []],
      ["建設委員会", 4064, [
        [24, "f6iiec"], [25, "1iiy16b"], [26, "1cwqf41"], [27, "nwg3vo"], [28, "gkm2fb"],
        [29, "7r9d9e"], [30, "1ujzio3"], [31, "1edv26q"], [32, "1udpsm3"]
      ], [24, 25]]
    ]],
    ["h25-1t", march7H25Date, march7H25Plenary, "2013-03-21", march26H25Date, march26H25Plenary, [
      ["総務委員会", 1942, [[34, "h97yk2"]], []],
      ["厚生委員会", 3350, [[35, "1vpc7yd"]], [35]]
    ]],
    ["h25-2t", june28H25Date, june28H25Plenary, "2013-07-01", july11H25Date, july11H25Plenary, [
      ["総務委員会", 1950, [[46, "w1m9dq"], [51, "1wzjxwr"], [52, "ept2tj"], [53, "1nswrfr"], [54, "zb18eu"]], [51, 52, 53, 54]],
      ["文教委員会", 4794, [[47, "e8t0a4"], [50, "7urwxt"]], []],
      ["建設委員会", 4076, [[48, "7pck37"], [49, "1smn4nx"]], [48]]
    ]],
    ["h25-2t", july11H25Date, july11H25Plenary, july11H25Date, july11H25Date, july11H25Plenary, [
      ["総務委員会", 1954, [[57, "11h9ep3"], [58, "110k50u"]], [58]]
    ]],
    ["h25-3t", september20H25Date, september20H25Plenary, "2013-09-24", october21H25Date, october21H25Plenary, [
      ["総務委員会", 1960, [[60, "zwagys"], [61, "18yjx2r"], [62, "1pc0zup"]], []],
      ["厚生委員会", 3366, [[63, "pev6lr"], [64, "jffsgd"]], [63, 64]],
      ["建設委員会", 4084, [[65, "8qspmm"]], []]
    ]],
    ["h25-4t", november22H25Date, november22H25Plenary, "2013-11-25", december6H25Date, december6H25Plenary, [
      ["厚生委員会", 3372, [
        [67, "xolsz6"], [68, "6glmfl"], [73, "lkrfgm"], [74, "1btuoxk"], [75, "1ey7slc"], [76, "e04hf3"], [77, "1ancr9h"]
      ], [73, 77]],
      ["建設委員会", 4092, [[69, "fwmq0g"], [70, "7bhpkj"], [71, "1hbmx88"], [78, "13a56fl"]], [71, 78]],
      ["文教委員会", 4808, [[72, "1pxoopy"]], []]
    ]],
    ["h25-4t", december6H25Date, december6H25Plenary, december6H25Date, december6H25Date, december6H25Plenary, [
      ["総務委員会", 1970, [[79, "12th0s5"], [80, "w2c4in"]], []],
      ["文教委員会", 4812, [[81, "1uqf564"], [82, "roust5"]], []]
    ]]
  ]) {
    for (const [committee, documentId, records, majority] of groups) {
      for (const [number, key] of records) {
        const duringRecess = introDate === voteDate ? "本会議休憩中に" : "";
        const method = majority.includes(number) ? "起立多数" : "異議なし";
        civic.billDetails[`${meeting}:record-${key}`] = {
          timeline: [
            { stage: "上程", date: introDate, label: `本会議で第${number}号議案を上程`, url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${duringRecess}${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${method}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  const h25FirstBudgetReviews = [
    ["2013-03-05", 984, "歳入・議会費・公債費・予備費など"],
    ["2013-03-07", 986, "総務費"],
    ["2013-03-08", 988, "民生費"],
    ["2013-03-11", 990, "衛生費・産業経済費"],
    ["2013-03-12", 992, "土木費"],
    ["2013-03-13", 994, "教育費"]
  ];
  const h25FirstBudgetRecords = ["1vxpcd0", "180iz8e", "x2skta", "3axax0", "hej3b8", "lptphp", "1ijvggo", "ubjxlg"];
  for (const [index, key] of h25FirstBudgetRecords.entries()) {
    const number = index + 1;
    const supplemental = number <= 4;
    const voteDate = supplemental ? march7H25Date : march26H25Date;
    const voteUrl = supplemental ? march7H25Plenary : march26H25Plenary;
    const voteMethod = number >= 2 && number <= 4 ? "異議なし" : "起立多数";
    const scopedReview = number === 5 ? h25FirstBudgetReviews : [["2013-03-08", 988, "当該会計の歳入・歳出"]];
    const reviews = supplemental
      ? [{ stage: "審査", date: "2013-03-04", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(982) }]
      : [
        ...scopedReview.map(([date, documentId, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2013-03-18", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(996) }
      ];
    civic.billDetails[`h25-1t:record-${key}`] = {
      timeline: [
        { stage: "上程", date: february22H25Date, label: `本会議で第${number}号議案を上程`, url: february22H25Plenary },
        { stage: "委員会付託", date: february22H25Date, label: "予算特別委員会を設置し審査を付託", url: february22H25Plenary },
        ...reviews,
        { stage: "表決", date: voteDate, label: `本会議で${voteMethod}により原案可決`, url: voteUrl }
      ]
    };
  }

  civic.billDetails["h25-1t:record-1tytuvf"] = {
    timeline: [
      { stage: "上程", date: february22H25Date, label: "本会議で議員提出第4号議案を上程", url: february22H25Plenary },
      { stage: "委員会付託", date: february22H25Date, label: "文教委員会へ付託", url: february22H25Plenary },
      { stage: "審査", date: "2013-02-25", label: "文教委員会で審査・採決", url: minutesUrl(4784) },
      { stage: "表決", date: march26H25Date, label: "本会議で起立少数により原案否決", url: march26H25Plenary }
    ]
  };

  for (const [id, number, introDate, introUrl, reviewDate, overallDate, voteDate, voteUrl, committees, overallId, method] of [
    ["h25-2t:record-wiiwr9", 45, june28H25Date, june28H25Plenary, "2013-07-01", "2013-07-02",
      "2013-07-02", minutesUrl(362), [["区民", 2668], ["厚生", 3358], ["文教", 4794]], 1952, "起立全員"],
    ["h25-3t:record-17xqcq5", 59, september20H25Date, september20H25Plenary, "2013-09-24", "2013-09-25",
      october21H25Date, october21H25Plenary, [["区民", 2676], ["厚生", 3366], ["建設", 4084], ["文教", 4802]], 1962, "起立多数"],
    ["h25-4t:record-15wcagv", 66, november22H25Date, november22H25Plenary, "2013-11-25", "2013-11-26",
      december6H25Date, december6H25Plenary, [["区民", 2682], ["建設", 4092], ["文教", 4808]], 1968, "起立多数"]
  ]) {
    civic.billDetails[id] = {
      timeline: [
        { stage: "上程", date: introDate, label: `本会議で第${number}号議案を上程`, url: introUrl },
        { stage: "委員会付託", date: introDate, label: "所管の常任委員会・総務委員会へ付託", url: introUrl },
        ...committees.map(([name, documentId]) => ({
          stage: "審査", date: reviewDate, label: `${name}委員会で所管分を審査・採決`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: overallDate, label: "総務委員会で総合審査・採決", url: minutesUrl(overallId) },
        { stage: "表決", date: voteDate, label: `本会議で${method}により原案可決`, url: voteUrl }
      ]
    };
  }

  for (const [meeting, key, number, date, url, stage, result] of [
    ...[
      ["1x6m6t5", "第9号議案"], ["97fyvr", "第10号議案"], ["1ixknen", "議員提出第1号議案"],
      ["srh2do", "議員提出第2号議案"], ["c3hm2n", "議員提出第3号議案"]
    ].map(([key, number]) => ["h25-1t", key, number, february22H25Date, february22H25Plenary, "表決", "異議なしにより原案可決"]),
    ["h25-1t", "hnrhgj", "第36号議案", march26H25Date, march26H25Plenary, "表決", "異議なしにより原案に同意"],
    ["h25-1t", "1bcb5c5", "第37号議案から第42号議案まで", march26H25Date, march26H25Plenary, "表決",
      "一括採決し、異議なしにより6件とも区長推薦のとおり賛成と決定"],
    ["h25-2t", "1cyp7jg", "第55号議案", july11H25Date, july11H25Plenary, "表決", "異議なしにより原案に同意"],
    ["h25-2t", "stem07", "第56号議案", july11H25Date, july11H25Plenary, "表決", "異議なしにより区長推薦のとおり賛成と決定"],
    ["h25-4t", "1nr83hi", "第83号議案", december6H25Date, december6H25Plenary, "表決", "異議なしにより区長推薦のとおり賛成と決定"],
    ["h25-4t", "1hg7m6z", "議員提出第9号議案", november22H25Date, november22H25Plenary, "表決", "起立多数により原案可決"],
    ["h25-4t", "tr8mfr", "議員提出第10号議案", november22H25Date, november22H25Plenary, "議事処理", "一事不再議の原則により議決不要"]
  ]) {
    civic.billDetails[`${meeting}:record-${key}`] = {
      referral: "委員会付託を省略",
      timeline: [
        { stage: "上程", date, label: `本会議で${number}を上程`, url },
        { stage, date, label: `本会議で${result}`, url }
      ]
    };
  }

  const h25SettlementReviews = [
    [2, 1372, "歳入全般・議会費など"],
    [3, 1374, "総務費"],
    [4, 1376, "民生費"],
    [7, 1378, "衛生費・産業経済費"],
    [8, 1380, "土木費"],
    [9, 1382, "教育費"]
  ];
  for (const account of ["general", "national-health", "elderly-health", "long-term-care"]) {
    const reviews = account === "general" ? h25SettlementReviews
      : [[4, 1376, "当該会計の歳入・歳出"]];
    civic.billDetails[`h25-3t:fy2012-${account}`] = {
      timeline: [
        { stage: "上程", date: september20H25Date, label: "本会議で4会計の決算を一括上程", url: september20H25Plenary },
        { stage: "委員会付託", date: september20H25Date, label: "決算特別委員会を設置し審査を付託", url: september20H25Plenary },
        ...reviews.map(([day, documentId, subject]) => ({
          stage: "審査", date: `2013-10-0${day}`, label: `決算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2013-10-16", label: "決算特別委員会で総括質疑・一括採決", url: minutesUrl(1384) },
        { stage: "表決", date: october21H25Date, label: "本会議で4会計を一括採決し、起立多数で認定", url: october21H25Plenary }
      ]
    };
  }

  const february21H26Date = "2014-02-21";
  const march6H26Date = "2014-03-06";
  const march26H26Date = "2014-03-26";
  const june27H26Date = "2014-06-27";
  const june30H26Date = "2014-06-30";
  const july9H26Date = "2014-07-09";
  const february21H26Plenary = minutesUrl(382);
  const march6H26Plenary = minutesUrl(384);
  const march26H26Plenary = minutesUrl(386);
  const june27H26Plenary = minutesUrl(390);
  const july9H26Plenary = minutesUrl(392);
  const h26FirstRecords = {
    1: "luafzc", 2: "xhkv8n", 3: "1ji6hta", 4: "17ouqt4", 5: "71oxxh", 6: "ataed6",
    7: "1cit1y7", 8: "9t9l0m", 9: "95orzn", 10: "1tih1gv", 11: "yakjmz", 12: "5opemm",
    13: "d111x0", 14: "6q5exl", 15: "1s8hw0n", 16: "1jacam", 17: "164n3zz", 18: "ksji12",
    19: "182vevp", 20: "fwcadu", 21: "rx2r82", 22: "1m9nhhl", 23: "1rc4v0q", 24: "ckcfr6",
    25: "6msw48", 26: "1u8ne4c", 27: "k3sjt7", 28: "mpp4sh", 29: "1v55vvl", 30: "1g9ed4c",
    31: "u8pl1z", 32: "uolrt3", 33: "1ozw526", 35: "164kgge", 36: "zf8eam", 37: "va3vg9",
    38: "1miv372", 39: "15bc1lw", 40: "al98t4", 41: "h0nkra", 42: "igjq4h", 43: "ja45gn",
    44: "wmwofy", 45: "1dkz428", 46: "4aftpl", 47: "111sb04", 48: "1qkjwc", 49: "gi5tme",
    50: "cdap2k", 51: "razck1", 52: "1f1umxe", 53: "19s81z6", 54: "fczakp", 55: "3w0fhq"
  };

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h26-1t", february21H26Date, february21H26Plenary, "2014-02-24", march26H26Date, march26H26Plenary, [
      ["総務委員会", 1974, [9, 10, 11, 12, 13, 14, 29], [14]],
      ["区民委員会", 2688, [15, 16], [16]],
      ["厚生委員会", 3378, [19, 20, 21, 22, 23, 24, 25, 30], [22]],
      ["建設委員会", 4098, [26, 27], [27]],
      ["文教委員会", 4816, [17, 18, 28], [28]]
    ]],
    ["h26-2t", june27H26Date, june27H26Plenary, june30H26Date, july9H26Date, july9H26Plenary, [
      ["総務委員会", 1986, [36, 49, 50], []],
      ["区民委員会", 2698, [51], [51]],
      ["厚生委員会", 3388, [41, 42, 43, 52, 53], []],
      ["建設委員会", 4108, [44, 45, 46, 47, 54], [46]],
      ["文教委員会", 4826, [37, 38, 39, 40, 48], [38, 39, 40]]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        const voteMethod = number === 54 ? "起立全員" : majority.includes(number) ? "起立多数" : "異議なし";
        civic.billDetails[`${meeting}:record-${h26FirstRecords[number]}`] = {
          timeline: [
            { stage: "上程", date: introDate, label: "本会議で上程", url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${voteMethod}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  const firstH26BudgetReviews = [
    ["2014-03-04", 1002, "歳入・議会費・公債費・予備費など", [5]],
    ["2014-03-06", 1004, "総務費", [5]],
    ["2014-03-07", 1006, "民生費", [5]],
    ["2014-03-07", 1006, "当該会計の歳入・歳出", [6, 7, 8]],
    ["2014-03-10", 1008, "衛生費・産業経済費", [5]],
    ["2014-03-11", 1010, "土木費", [5]],
    ["2014-03-12", 1012, "教育費", [5]]
  ];
  for (const number of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const supplemental = number <= 4;
    const reviews = supplemental
      ? [{ stage: "審査", date: "2014-03-03", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1000) }]
      : [
        ...firstH26BudgetReviews.filter(([, , , numbers]) => numbers.includes(number)).map(([date, documentId, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2014-03-17", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(1014) }
      ];
    civic.billDetails[`h26-1t:record-${h26FirstRecords[number]}`] = {
      timeline: [
        { stage: "上程", date: february21H26Date, label: "本会議で上程", url: february21H26Plenary },
        { stage: "委員会付託", date: february21H26Date, label: "予算特別委員会を設置し付託", url: february21H26Plenary },
        ...reviews,
        { stage: "表決", date: supplemental ? march6H26Date : march26H26Date, label: `本会議で4件を一括採決し、${supplemental ? "異議なし" : "起立多数"}により原案可決`, url: supplemental ? march6H26Plenary : march26H26Plenary }
      ]
    };
  }

  for (const number of [32, 33]) {
    civic.billDetails[`h26-1t:record-${h26FirstRecords[number]}`] = {
      timeline: [
        { stage: "上程", date: march26H26Date, label: `追加日程第${number - 31}として本会議で上程`, url: march26H26Plenary },
        { stage: "委員会付託", date: march26H26Date, label: "総務委員会へ付託", url: march26H26Plenary },
        { stage: "審査", date: march26H26Date, label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(1978) },
        { stage: "表決", date: march26H26Date, label: "本会議で2件を一括採決し、異議なしにより原案可決", url: march26H26Plenary }
      ]
    };
  }

  civic.billDetails[`h26-2t:record-${h26FirstRecords[35]}`] = {
    timeline: [
      { stage: "上程", date: june27H26Date, label: "日程第21として本会議で上程", url: june27H26Plenary },
      { stage: "委員会付託", date: june27H26Date, label: "所管の常任委員会と総務委員会へ付託", url: june27H26Plenary },
      ...[["区民委員会", 2698], ["厚生委員会", 3388], ["建設委員会", 4108], ["文教委員会", 4826]]
        .map(([committee, documentId]) => ({ stage: "審査", date: june30H26Date, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
      { stage: "審査", date: "2014-07-01", label: "総務委員会で総合審査・採決", url: minutesUrl(1988) },
      { stage: "表決", date: july9H26Date, label: "本会議で起立多数により原案可決", url: july9H26Plenary }
    ]
  };
  civic.billDetails["h26-2t:record-2xbal5"] = {
    timeline: [
      { stage: "上程", date: june27H26Date, label: "追加日程第1として本会議で上程", url: june27H26Plenary },
      { stage: "委員会付託", date: june27H26Date, label: "厚生委員会へ付託", url: june27H26Plenary },
      { stage: "審査", date: june30H26Date, label: "厚生委員会で審査し、否決すべきものと決定", url: minutesUrl(3388) },
      { stage: "表決", date: july9H26Date, label: "本会議で起立少数により原案否決", url: july9H26Plenary }
    ]
  };

  for (const [id, agenda, date, url, outcome] of [
    [`h26-1t:record-${h26FirstRecords[31]}`, "日程第27", march26H26Date, march26H26Plenary, "異議なしにより原案に同意"],
    [`h26-2t:record-${h26FirstRecords[55]}`, "日程第22", july9H26Date, july9H26Plenary, "異議なしにより区長推薦のとおり賛成と決定"],
    ["h26-2t:議員提出第2号議案", "追加日程第1", july9H26Date, july9H26Plenary, "討論後、起立多数により原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const february20H27Date = "2015-02-20";
  const march5H27Date = "2015-03-05";
  const march27H27Date = "2015-03-27";
  const may26H27Date = "2015-05-26";
  const may27H27Date = "2015-05-27";
  const june26H27Date = "2015-06-26";
  const july8H27Date = "2015-07-08";
  const february20H27Plenary = minutesUrl(412);
  const march5H27Plenary = minutesUrl(414);
  const march27H27Plenary = minutesUrl(416);
  const may26H27Plenary = minutesUrl(746);
  const may27H27Plenary = minutesUrl(748);
  const june26H27Plenary = minutesUrl(420);
  const july8H27Plenary = minutesUrl(422);
  const h27FirstRecords = {
    1: "4pn9l5", 2: "1kfv7x4", 3: "1lvmpk5", 4: "195apbq", 5: "1qg3h4", 6: "1rnx8jq",
    7: "q007g4", 8: "bqhamc", 9: "z6ibd1", 10: "1lswtno", 11: "1r7vaqu", 12: "1wgjl4p",
    13: "2iojgy", 14: "qqwk6g", 15: "1hqyqbt", 16: "120fjnd", 17: "l4kirx", 18: "10ccwhu",
    19: "1mmk8kc", 20: "1bghugv", 21: "3eh3hk", 22: "vdna15", 23: "ooikra", 24: "18ftc7m",
    25: "1ht84e9", 26: "1ms510p", 27: "sl9whl", 28: "vwvzk4", 29: "1g93hgw", 30: "1iqgih9",
    31: "diojpp", 32: "19irrc5", 33: "j7aoe8", 34: "9am9wa", 35: "13v3gie", 36: "l78t5x",
    37: "pevqf6", 38: "l8ehi2", 39: "lcuw2w", 40: "6ksq0o", 41: "1cpshtm", 42: "r5et7z",
    43: "rnr25k", 44: "1xocwy1", 45: "o32eis", 46: "nc4jou", 47: "mclsmc", 48: "15b6yb4",
    55: "1h84lkw", 56: "1f9qf1f", 57: "1h38x6v", 58: "1716pmg", 59: "13dkxa7", 60: "1xev30r",
    61: "17z9yu6", 62: "1v7qmdv", 63: "19v6t7z", 64: "1dcftvj", 65: "12zfnbl", 66: "1m3didl"
  };

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h27-1t", february20H27Date, february20H27Plenary, "2015-02-23", march27H27Date, march27H27Plenary, [
      ["総務委員会", 2010, [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 41], [17]],
      ["区民委員会", 2718, [20], [20]],
      ["厚生委員会", 3408, [27, 28, 29, 30, 31, 32, 33, 42, 43], [27, 28, 29, 32, 42, 43]],
      ["建設委員会", 4132, [34, 35, 36, 44, 45], [34, 36]],
      ["文教委員会", 4848, [21, 22, 23, 24, 25, 26, 37, 38, 39, 40], [21]]
    ]],
    ["h27-2t", june26H27Date, june26H27Plenary, "2015-06-29", july8H27Date, july8H27Plenary, [
      ["総務委員会", 2018, [56, 64, 65, 66], []],
      ["区民委員会", 2724, [57], [57]],
      ["厚生委員会", 3418, [60], []],
      ["建設委員会", 4138, [61], [61]],
      ["文教委員会", 4856, [58, 59, 62, 63], [59, 63]]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        civic.billDetails[`${meeting}:record-${h27FirstRecords[number]}`] = {
          timeline: [
            { stage: "上程", date: introDate, label: "本会議で上程", url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${majority.includes(number) ? "起立多数" : "異議なし"}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  const firstH27BudgetReviews = [
    ["2015-03-03", 1020, "歳入・議会費・公債費・予備費など", [5]],
    ["2015-03-05", 1022, "総務費", [5]],
    ["2015-03-06", 1024, "民生費", [5]],
    ["2015-03-06", 1024, "当該会計の歳入・歳出", [6, 7, 8]],
    ["2015-03-09", 1026, "衛生費・産業経済費", [5]],
    ["2015-03-10", 1028, "土木費", [5]],
    ["2015-03-11", 1030, "教育費", [5]]
  ];
  for (const number of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const supplemental = number <= 4;
    const outcome = [2, 3].includes(number) ? "異議なし" : "起立多数";
    const reviews = supplemental
      ? [{ stage: "審査", date: "2015-03-02", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1018) }]
      : [
        ...firstH27BudgetReviews.filter(([, , , numbers]) => numbers.includes(number)).map(([date, documentId, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2015-03-17", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(1032) }
      ];
    civic.billDetails[`h27-1t:record-${h27FirstRecords[number]}`] = {
      timeline: [
        { stage: "上程", date: february20H27Date, label: "本会議で上程", url: february20H27Plenary },
        { stage: "委員会付託", date: february20H27Date, label: "予算特別委員会を設置し付託", url: february20H27Plenary },
        ...reviews,
        { stage: "表決", date: supplemental ? march5H27Date : march27H27Date, label: `本会議で${outcome}により原案可決`, url: supplemental ? march5H27Plenary : march27H27Plenary }
      ]
    };
  }

  for (const [id, agenda, introDate, introUrl, committee, reviewDate, documentId, voteDate, voteUrl, outcome] of [
    [`h27-1t:record-${h27FirstRecords[46]}`, 1, march5H27Date, march5H27Plenary, "厚生委員会", "2015-03-18", 3412, march27H27Date, march27H27Plenary, "起立多数"],
    ["h27-1r:第50号議案", 10, may26H27Date, may26H27Plenary, "厚生委員会", may26H27Date, 3414, may27H27Date, may27H27Plenary, "異議なし"],
    ["h27-1r:第51号議案", 11, may26H27Date, may26H27Plenary, "総務委員会", may27H27Date, 2014, may27H27Date, may27H27Plenary, "異議なし"]
  ]) {
    civic.billDetails[id] = {
      timeline: [
        { stage: "上程", date: introDate, label: `追加日程第${agenda}として本会議で上程`, url: introUrl },
        { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
        { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
        { stage: "表決", date: voteDate, label: `本会議で${outcome}により原案可決`, url: voteUrl }
      ]
    };
  }

  for (const [id, agenda, introDate, introUrl, reviewDate, groups, finalReviewDate, finalReviewDoc, voteDate, voteUrl, outcome] of [
    ["h27-1r:第49号議案", "追加日程第12", may26H27Date, may26H27Plenary, may26H27Date, [["文教委員会", 4852]], may27H27Date, 2014, may27H27Date, may27H27Plenary, "異議なし"],
    [`h27-2t:record-${h27FirstRecords[55]}`, "日程第13", june26H27Date, june26H27Plenary, "2015-06-29", [["区民委員会", 2724], ["厚生委員会", 3418], ["建設委員会", 4138], ["文教委員会", 4856]], "2015-06-30", 2020, july8H27Date, july8H27Plenary, "起立多数"]
  ]) {
    civic.billDetails[id] = {
      timeline: [
        { stage: "上程", date: introDate, label: `${agenda}として本会議で上程`, url: introUrl },
        { stage: "委員会付託", date: introDate, label: "所管の常任委員会と総務委員会へ付託", url: introUrl },
        ...groups.map(([committee, documentId]) => ({ stage: "審査", date: reviewDate, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
        { stage: "審査", date: finalReviewDate, label: "総務委員会で総合審査・採決", url: minutesUrl(finalReviewDoc) },
        { stage: "表決", date: voteDate, label: `本会議で${outcome}により原案可決`, url: voteUrl }
      ]
    };
  }

  for (const [id, agenda, date, url, outcome] of [
    [`h27-1t:record-${h27FirstRecords[47]}`, 1, march27H27Date, march27H27Plenary, "異議なしにより原案に同意"],
    [`h27-1t:record-${h27FirstRecords[48]}`, 2, march27H27Date, march27H27Plenary, "異議なしにより区長推薦のとおり賛成と決定"],
    ["h27-1t:record-32xyal", 3, march27H27Date, march27H27Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h27-1t:record-1buxt80", 4, march27H27Date, march27H27Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h27-1r:第52号議案", 1, may26H27Date, may26H27Plenary, "鈴木真澄議員の除斥後、起立多数により原案に同意"],
    ["h27-1r:第53号議案", 2, may26H27Date, may26H27Plenary, "いながわ貴之議員の除斥後、起立多数により原案に同意"],
    ["h27-1r:議員提出第3号議案", 3, may26H27Date, may26H27Plenary, "本多健信議員の除斥後、起立多数により候補者への推薦を決定"],
    ["h27-1r:第54号議案", 9, may26H27Date, may26H27Plenary, "異議なしにより原案に同意"],
    ["h27-2t:record-4hv9d6", 1, june26H27Date, june26H27Plenary, "異議なしにより議員派遣を決定"],
    ["h27-2t:record-fp3iu1", 1, july8H27Date, july8H27Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h27-2t:record-1juq1kp", 2, july8H27Date, july8H27Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h27-2t:議員提出第7号議案", 3, july8H27Date, july8H27Plenary, "討論後、起立多数により原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const february19H28Date = "2016-02-19";
  const march4H28Date = "2016-03-04";
  const march23H28Date = "2016-03-23";
  const may26H28Date = "2016-05-26";
  const june24H28Date = "2016-06-24";
  const june28H28Date = "2016-06-28";
  const july7H28Date = "2016-07-07";
  const february19H28Plenary = minutesUrl(442);
  const march4H28Plenary = minutesUrl(444);
  const march23H28Plenary = minutesUrl(446);
  const may26H28Plenary = minutesUrl(750);
  const june24H28Plenary = minutesUrl(450);
  const june28H28Plenary = minutesUrl(452);
  const july7H28Plenary = minutesUrl(454);

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h28-1t", february19H28Date, february19H28Plenary, "2016-02-22", march23H28Date, march23H28Plenary, [
      ["総務委員会", 2038, [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 42, 43, 44, 45, 46, 47], [11, 12, 13, 16, 19, 21]],
      ["区民委員会", 2744, [22, 23, 24, 25, 26, 27], [22, 23, 24]],
      ["厚生委員会", 3438, [28, 29, 30, 31, 32, 48], [30, 32]],
      ["建設委員会", 4162, [33, 34, 35, 36, 37], []],
      ["文教委員会", 4876, [38, 39, 40, 41], [39, 40, 41]]
    ]],
    ["h28-2t", june24H28Date, june24H28Plenary, "2016-06-27", july7H28Date, july7H28Plenary, [
      ["総務委員会", 2048, [54, 55, 56, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76], []],
      ["区民委員会", 2754, [57], []],
      ["建設委員会", 4172, [61, 62], []],
      ["文教委員会", 4886, [58, 59, 60, 63], []]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        civic.billDetails[`${meeting}:第${number}号議案`] = {
          timeline: [
            { stage: "上程", date: introDate, label: "本会議で上程", url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${majority.includes(number) ? "起立多数" : "異議なし"}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  const firstH28BudgetReviews = [
    ["2016-03-02", 1038, "歳入・議会費・公債費・予備費など", [5]],
    ["2016-03-04", 1040, "総務費", [5]],
    ["2016-03-07", 1042, "民生費", [5]],
    ["2016-03-07", 1042, "当該会計の歳入・歳出", [6, 7, 8]],
    ["2016-03-08", 1044, "衛生費・産業経済費", [5]],
    ["2016-03-10", 1046, "土木費", [5]],
    ["2016-03-14", 1048, "教育費", [5]]
  ];
  for (const number of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const supplemental = number <= 4;
    const reviews = supplemental
      ? [{ stage: "審査", date: "2016-03-01", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1036) }]
      : [
        ...firstH28BudgetReviews.filter(([, , , numbers]) => numbers.includes(number)).map(([date, documentId, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2016-03-16", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(1050) }
      ];
    const outcome = [3, 4].includes(number) ? "異議なし" : "起立多数";
    civic.billDetails[`h28-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: february19H28Date, label: "本会議で上程", url: february19H28Plenary },
        { stage: "委員会付託", date: february19H28Date, label: "予算特別委員会を設置し付託", url: february19H28Plenary },
        ...reviews,
        { stage: "表決", date: supplemental ? march4H28Date : march23H28Date, label: `本会議で${outcome}により原案可決`, url: supplemental ? march4H28Plenary : march23H28Plenary }
      ]
    };
  }

  for (const [number, agenda, hearings, outcome] of [
    [52, "日程第25", [["区民委員会", 2754], ["厚生委員会", 3448], ["建設委員会", 4172], ["文教委員会", 4886]], "起立多数"],
    [53, "日程第26", [["厚生委員会", 3448]], "異議なし"],
    [77, "追加日程第1", [], "異議なし"]
  ]) {
    const referral = number === 77 ? "総務委員会へ付託" : "所管の常任委員会と総務委員会へ付託";
    civic.billDetails[`h28-2t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: june24H28Date, label: `${agenda}として本会議で上程`, url: june24H28Plenary },
        { stage: "委員会付託", date: june24H28Date, label: referral, url: june24H28Plenary },
        ...hearings.map(([committee, documentId]) => ({ stage: "審査", date: "2016-06-27", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
        { stage: "審査", date: june28H28Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2050) },
        { stage: "表決", date: june28H28Date, label: `本会議で${outcome}により原案可決`, url: june28H28Plenary }
      ]
    };
  }

  for (const [id, agenda, date, url, outcome] of [
    ["h28-1t:第49号議案", "追加日程第1", march23H28Date, march23H28Plenary, "異議なしにより原案に同意"],
    ["h28-1t:第50号議案", "追加日程第2", march23H28Date, march23H28Plenary, "異議なしにより区長推薦のとおり賛成と決定"],
    ["h28-1t:議員提出第1号議案", "追加日程第3", march23H28Date, march23H28Plenary, "異議なしにより原案可決"],
    ["h28-1r:第51号議案", "追加日程第1", may26H28Date, may26H28Plenary, "石田秀男議員の除斥後、異議なしにより原案に同意"],
    ["h28-1r:rio-delegation", "追加日程（4）第2", may26H28Date, may26H28Plenary, "討論後、起立多数により議員派遣を決定"],
    ["h28-2t:第78号議案", "追加日程第1", july7H28Date, july7H28Plenary, "異議なしにより原案に同意"],
    ...[79, 80, 81, 82, 83, 84].map(number => [`h28-2t:第${number}号議案`, `追加日程第${number - 77}`, july7H28Date, july7H28Plenary, "6件を一括採決し、異議なしにより区長推薦のとおり賛成と決定"]),
    ["h28-2t:geneva-delegation", "日程第24", july7H28Date, july7H28Plenary, "討論後、起立多数により議員派遣を決定"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const february24H29Date = "2017-02-24";
  const march9H29Date = "2017-03-09";
  const march28H29Date = "2017-03-28";
  const may26H29Date = "2017-05-26";
  const july7H29Date = "2017-07-07";
  const july19H29Date = "2017-07-19";
  const february24H29Plenary = minutesUrl(474);
  const march9H29Plenary = minutesUrl(476);
  const march28H29Plenary = minutesUrl(478);
  const may26H29Plenary = minutesUrl(752);
  const july7H29Plenary = minutesUrl(482);
  const july19H29Plenary = minutesUrl(484);

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h29-1t", february24H29Date, february24H29Plenary, "2017-02-27", march28H29Date, march28H29Plenary, [
      ["総務委員会", 2068, [10, 11, 12, 13, 14, 15, 16, 17, 18, 34, 35], [10, 11, 12, 16, 17, 18]],
      ["区民委員会", 2774, [19], []],
      ["厚生委員会", 3468, [22, 23, 24, 25], [23, 24, 25]],
      ["建設委員会", 4194, [26, 27, 28], []],
      ["文教委員会", 4906, [20, 21, 29, 30, 31, 32, 33], [31, 33]]
    ]],
    ["h29-2t", july7H29Date, july7H29Plenary, "2017-07-10", july19H29Date, july19H29Plenary, [
      ["総務委員会", 2080, [42, 43, 49, 50, 51, 52, 53, 54, 55, 56], []],
      ["文教委員会", 4916, [44, 45, 46], []],
      ["厚生委員会", 3480, [47], []],
      ["建設委員会", 4204, [48], [48]]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        civic.billDetails[`${meeting}:第${number}号議案`] = {
          timeline: [
            { stage: "上程", date: introDate, label: "本会議で上程", url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${majority.includes(number) ? "起立多数" : "異議なし"}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  const firstH29BudgetReviews = [
    ["2017-03-07", 1056, "歳入・議会費・公債費・予備費など", [5]],
    ["2017-03-09", 1058, "総務費", [5]],
    ["2017-03-09", 1058, "災害復旧特別会計の歳入・歳出", [9]],
    ["2017-03-10", 1060, "民生費", [5]],
    ["2017-03-10", 1060, "当該会計の歳入・歳出", [6, 7, 8]],
    ["2017-03-13", 1062, "衛生費・産業経済費", [5]],
    ["2017-03-14", 1064, "土木費", [5]],
    ["2017-03-15", 1066, "教育費", [5]]
  ];
  for (const number of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const supplemental = number <= 4;
    const reviews = supplemental
      ? [{ stage: "審査", date: "2017-03-06", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1054) }]
      : [
        ...firstH29BudgetReviews.filter(([, , , numbers]) => numbers.includes(number)).map(([date, documentId, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2017-03-22", label: "予算特別委員会で総括質疑の後、5会計を一括採決", url: minutesUrl(1068) }
      ];
    civic.billDetails[`h29-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: february24H29Date, label: "本会議で上程", url: february24H29Plenary },
        { stage: "委員会付託", date: february24H29Date, label: "予算特別委員会を設置し付託", url: february24H29Plenary },
        ...reviews,
        { stage: "表決", date: supplemental ? march9H29Date : march28H29Date, label: `本会議で${number === 3 ? "異議なし" : "起立多数"}により原案可決`, url: supplemental ? march9H29Plenary : march28H29Plenary }
      ]
    };
  }

  civic.billDetails["h29-1t:第36号議案"] = {
    timeline: [
      { stage: "上程", date: march9H29Date, label: "追加日程第1として本会議で上程", url: march9H29Plenary },
      { stage: "委員会付託", date: march9H29Date, label: "厚生委員会へ付託", url: march9H29Plenary },
      { stage: "審査", date: "2017-03-17", label: "厚生委員会で審査・採決", url: minutesUrl(3472) },
      { stage: "表決", date: march28H29Date, label: "本会議で起立多数により原案可決", url: march28H29Plenary }
    ]
  };
  civic.billDetails["h29-1r:第38号議案"] = {
    timeline: [
      { stage: "上程", date: may26H29Date, label: "追加日程第1として本会議で上程", url: may26H29Plenary },
      { stage: "委員会付託", date: may26H29Date, label: "総務委員会へ付託", url: may26H29Plenary },
      { stage: "審査", date: may26H29Date, label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(2076) },
      { stage: "表決", date: may26H29Date, label: "本会議で異議なしにより原案可決", url: may26H29Plenary }
    ]
  };
  civic.billDetails["h29-2t:第41号議案"] = {
    timeline: [
      { stage: "上程", date: july7H29Date, label: "日程第17として本会議で上程", url: july7H29Plenary },
      { stage: "委員会付託", date: july7H29Date, label: "歳出の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: july7H29Plenary },
      { stage: "審査", date: "2017-07-10", label: "厚生委員会で所管分を審査・採決", url: minutesUrl(3480) },
      { stage: "審査", date: "2017-07-10", label: "文教委員会で所管分を審査・採決", url: minutesUrl(4916) },
      { stage: "審査", date: "2017-07-11", label: "総務委員会で総合審査・採決", url: minutesUrl(2082) },
      { stage: "表決", date: july19H29Date, label: "本会議で異議なしにより原案可決", url: july19H29Plenary }
    ]
  };

  for (const [id, agenda, date, url, outcome] of [
    ["h29-1t:第37号議案", 1, march28H29Date, march28H29Plenary, "起立多数により原案に同意"],
    ["h29-1r:第39号議案", 6, may26H29Date, may26H29Plenary, "渡辺裕一議員の除斥後、起立多数により原案に同意"],
    ["h29-1r:第40号議案", 7, may26H29Date, may26H29Plenary, "大倉たかひろ議員の除斥後、起立多数により原案に同意"],
    ["h29-2t:第57号議案", 1, july19H29Date, july19H29Plenary, "異議なしにより原案に同意"],
    ["h29-2t:第58号議案", 2, july19H29Date, july19H29Plenary, "異議なしにより区長推薦のとおり賛成と決定"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const february23H30Plenary = minutesUrl(506);
  const march8H30Plenary = minutesUrl(508);
  const march27H30Plenary = minutesUrl(510);
  const february23H30Date = "2018-02-23";
  const march8H30Date = "2018-03-08";
  const march27H30Date = "2018-03-27";
  const firstH30Intro = { stage: "上程", date: february23H30Date, label: "本会議で上程", url: february23H30Plenary };
  const firstH30Committees = [
    ["総務委員会", 2100, [10, 11, 12, 13, 37, 41]],
    ["区民委員会", 2802, [14]],
    ["厚生委員会", 3498, [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 38]],
    ["建設委員会", 4224, [30, 31, 32, 33]],
    ["文教委員会", 4934, [15, 16, 17, 18, 34, 35, 36, 39, 40]]
  ];
  const firstH30Majority = new Set([10, 20, 21, 22, 29, 33, 39, 40]);
  for (const [committee, documentId, numbers] of firstH30Committees) {
    for (const number of numbers) {
      const early = number === 29;
      const outcome = early ? "討論後、起立多数" : firstH30Majority.has(number) ? "起立多数" : "異議なし";
      civic.billDetails[`h30-1t:第${number}号議案`] = {
        timeline: [
          number === 41 ? { ...firstH30Intro, label: "追加日程第1として本会議で上程" } : firstH30Intro,
          { stage: "委員会付託", date: february23H30Date, label: `${committee}へ付託`, url: february23H30Plenary },
          { stage: "審査", date: "2018-02-26", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          { stage: "表決", date: early ? march8H30Date : march27H30Date, label: `本会議で${outcome}により原案可決`, url: early ? march8H30Plenary : march27H30Plenary }
        ]
      };
    }
  }

  const firstH30BudgetReview = [
    ["2018-03-06", 1074, "歳入・議会費・公債費・予備費など", [5]],
    ["2018-03-08", 1076, "総務費", [5]],
    ["2018-03-09", 1078, "民生費", [5]],
    ["2018-03-09", 1078, "当該会計の歳入・歳出", [6, 7, 8]],
    ["2018-03-12", 1080, "衛生費・産業経済費", [5]],
    ["2018-03-13", 1082, "土木費", [5]],
    ["2018-03-13", 1082, "災害復旧特別会計の歳入・歳出", [9]],
    ["2018-03-14", 1084, "教育費", [5]]
  ];
  for (const number of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const supplemental = number <= 4;
    const reviews = supplemental
      ? [{ stage: "審査", date: "2018-03-05", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1072) }]
      : [
        ...firstH30BudgetReview.filter(([, , , numbers]) => numbers.includes(number)).map(([date, documentId, subject]) => ({
          stage: "審査", date, label: `予算特別委員会で${subject}を審査`, url: minutesUrl(documentId)
        })),
        { stage: "審査", date: "2018-03-19", label: "予算特別委員会で総括質疑・採決", url: minutesUrl(1086) }
      ];
    civic.billDetails[`h30-1t:第${number}号議案`] = {
      timeline: [
        firstH30Intro,
        { stage: "委員会付託", date: february23H30Date, label: "予算特別委員会を設置し付託", url: february23H30Plenary },
        ...reviews,
        { stage: "表決", date: supplemental ? march8H30Date : march27H30Date, label: `本会議で${number === 3 ? "異議なし" : "起立多数"}により原案可決`, url: supplemental ? march8H30Plenary : march27H30Plenary }
      ]
    };
  }

  civic.billDetails["h30-1t:第42号議案"] = {
    timeline: [
      { stage: "上程", date: march8H30Date, label: "追加日程第1として本会議で上程", url: march8H30Plenary },
      { stage: "委員会付託", date: march8H30Date, label: "厚生委員会へ付託", url: march8H30Plenary },
      { stage: "審査", date: "2018-03-15", label: "厚生委員会で審査・採決", url: minutesUrl(3502) },
      { stage: "表決", date: march27H30Date, label: "本会議で討論後、起立多数により原案可決", url: march27H30Plenary }
    ]
  };
  civic.billDetails["h30-1t:第43号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: march27H30Date, label: "追加日程第1として本会議で上程", url: march27H30Plenary },
      { stage: "表決", date: march27H30Date, label: "本会議で異議なしにより原案に同意", url: march27H30Plenary }
    ]
  };
  civic.billDetails["h30-1r:chair-no-confidence"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2018-05-29", label: "追加日程（3）第1として本会議で上程", url: minutesUrl(754) },
      { stage: "表決", date: "2018-05-29", label: "無記名投票で賛成19票、反対10票、棄権7票により可決", url: minutesUrl(754) }
    ]
  };

  // 平成30年6月29日の日程第2〜30と、7月11日の日程第1〜29・追加日程第1を照合した。
  const june2018Plenary = minutesUrl(514);
  const july2018Plenary = minutesUrl(516);
  const june2018Introduction = { stage: "上程", date: "2018-06-29", label: "本会議で上程", url: june2018Plenary };
  const july2018Decision = { stage: "表決", date: "2018-07-11", label: "本会議で原案可決", url: july2018Plenary };
  const july2018Reviews = [
    ["総務委員会", 2110, [45, 46, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]],
    ["区民委員会", 2812, [47]],
    ["文教委員会", 4944, [48]],
    ["厚生委員会", 3510, [49, 50, 51, 52, 53, 54]],
    ["建設委員会", 4236, [55, 72]]
  ];
  for (const [committee, documentId, bills] of july2018Reviews) {
    for (const number of bills) {
      civic.billDetails[`h30-2t:第${number}号議案`] = {
        timeline: [
          june2018Introduction,
          { stage: "委員会付託", date: "2018-06-29", label: `${committee}へ付託`, url: june2018Plenary },
          { stage: "審査", date: "2018-07-02", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july2018Decision
        ]
      };
    }
  }

  civic.billDetails["h30-2t:第44号議案"] = {
    timeline: [
      june2018Introduction,
      { stage: "委員会付託", date: "2018-06-29", label: "歳出の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june2018Plenary },
      { stage: "審査", date: "2018-07-02", label: "区民委員会で所管分を審査・採決", url: minutesUrl(2812) },
      { stage: "審査", date: "2018-07-02", label: "厚生委員会で所管分を審査・採決", url: minutesUrl(3510) },
      { stage: "審査", date: "2018-07-02", label: "建設委員会で所管分を審査・採決", url: minutesUrl(4236) },
      { stage: "審査", date: "2018-07-02", label: "文教委員会で所管分を審査・採決", url: minutesUrl(4944) },
      { stage: "審査", date: "2018-07-03", label: "総務委員会で総合審査・採決", url: minutesUrl(2112) },
      july2018Decision
    ]
  };
  civic.billDetails["h30-2t:第73号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2018-07-11", label: "追加日程第1として本会議で上程", url: july2018Plenary },
      { stage: "表決", date: "2018-07-11", label: "本会議で区長推薦のとおり賛成と決定", url: july2018Plenary }
    ]
  };

  const august24H30Date = "2018-08-24";
  const august24H30Plenary = minutesUrl(756);
  const october25H30Plenary = minutesUrl(518);
  const october26H30Date = "2018-10-26";
  const october26H30Plenary = minutesUrl(520);
  const november21H30Date = "2018-11-21";
  const november21H30Plenary = minutesUrl(522);
  const november21H30Decision = { stage: "表決", date: november21H30Date, label: "本会議で原案可決", url: november21H30Plenary };
  for (const [id, agenda, date, url, outcome] of [
    ["h30-2r:議員提出第1号議案", 1, august24H30Date, august24H30Plenary, "討論を経て、起立多数により可決"],
    ["h30-2r:議員提出第2号議案", 2, august24H30Date, august24H30Plenary, "討論を経て、無記名投票で賛成26票、反対9票により可決"],
    ["h30-3t:議員提出第3号議案", 1, "2018-10-25", october25H30Plenary, "無記名投票で賛成20票、反対10票、棄権7票により可決"],
    ["h30-3t:第82号議案", 1, october26H30Date, october26H30Plenary, "異議なしにより原案に同意"],
    ["h30-3t:議員提出第4号議案", 1, november21H30Date, november21H30Plenary, "異議なしにより原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const october29H30Date = "2018-10-29";
  for (const [committee, documentId, numbers] of [
    ["厚生委員会", 3520, [78, 81]],
    ["建設委員会", 4246, [79]],
    ["文教委員会", 4954, [75, 76, 77, 80]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`h30-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: october26H30Date, label: `日程第${number - 72}として本会議で上程`, url: october26H30Plenary },
          { stage: "委員会付託", date: october26H30Date, label: `${committee}へ付託`, url: october26H30Plenary },
          { stage: "審査", date: october29H30Date, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          november21H30Decision
        ]
      };
    }
  }
  civic.billDetails["h30-3t:第74号議案"] = {
    timeline: [
      { stage: "上程", date: october26H30Date, label: "日程第10として本会議で上程", url: october26H30Plenary },
      { stage: "委員会付託", date: october26H30Date, label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: october26H30Plenary },
      ...[["厚生委員会", 3520], ["建設委員会", 4246], ["文教委員会", 4954]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: october29H30Date, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2018-10-30", label: "総務委員会で総合審査・採決", url: minutesUrl(2122) },
      { ...november21H30Decision, label: "本会議で異議なしにより原案可決" }
    ]
  };

  const settlement2017Reviews = [
    ["2018-11-05", 1452, [11]],
    ["2018-11-06", 1454, [11, 15]],
    ["2018-11-08", 1456, [11, 12, 13, 14]],
    ["2018-11-09", 1458, [11]],
    ["2018-11-12", 1460, [11]],
    ["2018-11-13", 1462, [11]]
  ];
  for (const [key, agenda] of [
    ["settlement-2017-general", 11],
    ["settlement-2017-national-health", 12],
    ["settlement-2017-late-elderly", 13],
    ["settlement-2017-nursing-care", 14],
    ["settlement-2017-disaster-recovery", 15]
  ]) {
    const committeeResult = agenda === 15 ? "全会一致" : "賛成多数";
    const outcome = agenda === 15 ? "異議なしにより認定" : "4件を一括採決し、起立多数により認定";
    civic.billDetails[`h30-3t:${key}`] = {
      timeline: [
        { stage: "上程", date: october26H30Date, label: `日程第${agenda}として本会議で上程`, url: october26H30Plenary },
        { stage: "委員会付託", date: october26H30Date, label: "決算特別委員会へ付託", url: october26H30Plenary },
        ...settlement2017Reviews.filter(([, , agendas]) => agendas.includes(agenda))
          .map(([date, documentId]) => (
            { stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) }
          )),
        { stage: "審査", date: "2018-11-16", label: `決算特別委員会で${committeeResult}により認定すべきものと決定`, url: minutesUrl(1464) },
        { stage: "表決", date: november21H30Date, label: `本会議で${outcome}`, url: november21H30Plenary }
      ]
    };
  }

  const december7H30Date = "2018-12-07";
  const december7H30Plenary = minutesUrl(526);
  const december19H30Decision = { stage: "表決", date: "2018-12-19", label: "本会議で原案可決", url: minutesUrl(528) };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2124, [84, 85, 86, 87, 88, 89, 90]],
    ["区民委員会", 2826, [91]],
    ["厚生委員会", 3524, [83, 93, 94, 95, 96, 97]],
    ["文教委員会", 4958, [92, 98]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`h30-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: december7H30Date, label: `日程第${number - 81}として本会議で上程`, url: december7H30Plenary },
          { stage: "委員会付託", date: december7H30Date, label: `${committee}へ付託`, url: december7H30Plenary },
          { stage: "審査", date: "2018-12-10", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          december19H30Decision
        ]
      };
    }
  }

  const october24H26Date = "2014-10-24";
  const october27H26Date = "2014-10-27";
  const october28H26Date = "2014-10-28";
  const november21H26Date = "2014-11-21";
  const december12H26Date = "2014-12-12";
  const december25H26Date = "2014-12-25";
  const october24H26Plenary = minutesUrl(396);
  const october28H26Plenary = minutesUrl(398);
  const november21H26Plenary = minutesUrl(400);
  const december12H26Plenary = minutesUrl(404);
  const december25H26Plenary = minutesUrl(406);
  const h26AutumnRecords = {
    56: "y3j94h", 57: "1e074gp", 58: "1v0ev6r", 59: "1kdb2dr", 60: "15ynfj8", 61: "ymdqsa",
    62: "1qdt9lo", 63: "18ht3a2", 64: "34dy1t", 65: "qivbeo", 66: "nbvj43", 67: "19elswv",
    68: "6qhfka", 69: "1oww5q3", 70: "1975xk1", 71: "pgyavw", 72: "trcpt7", 73: "15ywsq4",
    74: "78a99u", 75: "latjpg", 76: "ngl0u7", 77: "runkgd", 82: "3awcrl", 83: "rde0i9",
    84: "15rhje4", 85: "hu77m3", 86: "fmb84r", 87: "1el6q5g", 88: "1g8cg0z", 89: "qbxepp",
    90: "1f7c0po", 91: "s5kl76", 92: "128q095", 93: "1taypng", 94: "qqdu3f", 95: "93uyt9",
    96: "5a8b8g"
  };

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h26-3t", october24H26Date, october24H26Plenary, october27H26Date, october28H26Date, october28H26Plenary, [
      ["総務委員会", 1996, [68, 69, 70, 71], []]
    ]],
    ["h26-3t", october24H26Date, october24H26Plenary, october27H26Date, november21H26Date, november21H26Plenary, [
      ["総務委員会", 1996, [58, 59, 72, 73, 74, 75], [58, 59]],
      ["厚生委員会", 3398, [64, 65], []],
      ["建設委員会", 4120, [66], [66]],
      ["文教委員会", 4836, [60, 61, 62, 63, 67, 76], [62, 63, 76]]
    ]],
    ["h26-4t", december12H26Date, december12H26Plenary, "2014-12-15", december25H26Date, december25H26Plenary, [
      ["総務委員会", 2004, [82, 90, 91, 92, 93, 94, 95], []],
      ["厚生委員会", 3402, [83], []],
      ["建設委員会", 4126, [84, 85, 86, 87, 96], [84, 85, 86, 96]],
      ["文教委員会", 4842, [88, 89], []]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        civic.billDetails[`${meeting}:record-${h26AutumnRecords[number]}`] = {
          timeline: [
            { stage: "上程", date: introDate, label: "本会議で上程", url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${majority.includes(number) ? "起立多数" : "異議なし"}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  for (const [number, agenda, groups, voteDate, voteUrl, outcome] of [
    [56, 22, [["区民委員会", 2708], ["厚生委員会", 3398], ["建設委員会", 4120], ["文教委員会", 4836]], october28H26Date, october28H26Plenary, "討論後、起立多数"],
    [57, 23, [["厚生委員会", 3398]], november21H26Date, november21H26Plenary, "異議なし"]
  ]) {
    civic.billDetails[`h26-3t:record-${h26AutumnRecords[number]}`] = {
      timeline: [
        { stage: "上程", date: october24H26Date, label: `日程第${agenda}として本会議で上程`, url: october24H26Plenary },
        { stage: "委員会付託", date: october24H26Date, label: "所管の常任委員会と総務委員会へ付託", url: october24H26Plenary },
        ...groups.map(([committee, documentId]) => ({ stage: "審査", date: october27H26Date, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
        { stage: "審査", date: october28H26Date, label: "総務委員会で総合審査・採決", url: minutesUrl(1998) },
        { stage: "表決", date: voteDate, label: `本会議で${outcome}により原案可決`, url: voteUrl }
      ]
    };
  }

  civic.billDetails["h26-3t:第78号議案"] = {
    timeline: [
      { stage: "上程", date: november21H26Date, label: "追加日程（2）第1として本会議で上程", url: november21H26Plenary },
      { stage: "委員会付託", date: november21H26Date, label: "総務委員会へ付託", url: november21H26Plenary },
      { stage: "審査", date: november21H26Date, label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(2000) },
      { stage: "表決", date: november21H26Date, label: "本会議で異議なしにより原案可決", url: november21H26Plenary }
    ]
  };

  const settlement2013Reviews = [
    ["2014-11-04", 1388], ["2014-11-05", 1390], ["2014-11-07", 1392],
    ["2014-11-10", 1394], ["2014-11-11", 1396], ["2014-11-13", 1398]
  ];
  for (const [key, agenda] of [["general", 24], ["national-health", 25], ["elderly-health", 26], ["long-term-care", 27]]) {
    const reviews = key === "general" ? settlement2013Reviews : [["2014-11-07", 1392]];
    civic.billDetails[`h26-3t:fy2013-${key}`] = {
      timeline: [
        { stage: "上程", date: october24H26Date, label: `日程第${agenda}として本会議で上程`, url: october24H26Plenary },
        { stage: "委員会付託", date: october24H26Date, label: "決算特別委員会へ付託", url: october24H26Plenary },
        ...reviews.map(([date, documentId]) => ({ stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) })),
        { stage: "審査", date: "2014-11-18", label: "決算特別委員会で4会計を一括採決し、起立多数により認定すべきものと決定", url: minutesUrl(1400) },
        { stage: "表決", date: november21H26Date, label: "本会議で4会計を一括採決し、起立多数により認定", url: november21H26Plenary }
      ]
    };
  }

  for (const [id, agenda, date, url, outcome] of [
    [`h26-3t:record-${h26AutumnRecords[77]}`, "追加日程第1", october24H26Date, october24H26Plenary, "異議なしにより原案に同意"],
    ["h26-3t:record-resnd1", "追加日程第2", october24H26Date, october24H26Plenary, "異議なしにより原案可決"],
    ["h26-3t:auckland-delegation", "日程第30", october24H26Date, october24H26Plenary, "討論後、起立多数により議員派遣を決定"],
    ["h26-3t:議員提出第3号議案", "追加日程第1", november21H26Date, november21H26Plenary, "異議なしにより原案可決"],
    ["h26-3t:議員提出第4号議案", "追加日程第2", november21H26Date, november21H26Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h26-3t:議員提出第5号議案", "追加日程第3", november21H26Date, november21H26Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h26-3t:議員提出第6号議案", "追加日程第4", november21H26Date, november21H26Plenary, "異議なしにより原案可決"],
    ["h26-4t:議員提出第7号議案", "追加日程第1", december25H26Date, december25H26Plenary, "異議なしにより原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const september18H27Date = "2015-09-18";
  const october23H27Date = "2015-10-23";
  const november27H27Date = "2015-11-27";
  const november30H27Date = "2015-11-30";
  const december9H27Date = "2015-12-09";
  const september18H27Plenary = minutesUrl(426);
  const october23H27Plenary = minutesUrl(428);
  const november27H27Plenary = minutesUrl(432);
  const november30H27Plenary = minutesUrl(434);
  const december9H27Plenary = minutesUrl(436);

  // 公開済みの議案詳細URLに使う記録キーを維持する。
  const h27AutumnRecords = {
    68: "120356b", 69: "16xaciv", 70: "1vwmjiz", 71: "1v81j0q", 72: "4klnei", 73: "v6pdph",
    74: "tnpyxq", 75: "8f15nj", 76: "x9fbgv", 77: "1frnt1z", 78: "pkh9lf", 79: "rmw875",
    80: "8jwa8r", 81: "1gegpkm", 82: "19nqs7w", 85: "16lmu8c", 86: "g24a3a", 87: "1fiaxh1",
    88: "1oyowbx", 89: "1wejoo9", 90: "q7s4pw", 91: "1yyp5c8", 92: "7d0a83", 93: "14k3rt0",
    94: "13k5fzj", 95: "ovsg1z", 96: "b2fmqy", 97: "29l9ma", 98: "1ja7gxt", 99: "1le306d",
    100: "3k9d27", 101: "rdj6ng", 102: "18hqb9s", 103: "bkkard", 104: "445tju", 105: "1nctjpe",
    106: "1geskwk", 107: "1y8g8ah", 108: "1ozr7xt", 109: "1unzq71", 110: "1gayvvk", 111: "m9eivr",
    112: "8qan3f", 113: "j486dt", 114: "1esglg1", 115: "1u0kgam", 116: "glyoxz"
  };

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h27-3t", september18H27Date, september18H27Plenary, "2015-09-24", october23H27Date, october23H27Plenary, [
      ["総務委員会", 2026, [68, 77, 78, 79, 80, 81, 82], []],
      ["厚生委員会", 3426, [72, 73, 74, 75], []],
      ["建設委員会", 4148, [76], [76]],
      ["文教委員会", 4864, [69, 70, 71], [69, 70, 71]]
    ]],
    ["h27-4t", november27H27Date, november27H27Plenary, november30H27Date, december9H27Date, december9H27Plenary, [
      ["総務委員会", 2032, [85, 86, 94], [85]],
      ["区民委員会", 2738, [87, 95, 96], [87]],
      ["文教委員会", 4870, [88, 89, 90, 91, 92, 93, 97], [89, 90, 91, 92, 93]],
      ["厚生委員会", 3432, [98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112], []],
      ["建設委員会", 4156, [113], [113]]
    ]],
    ["h27-4t", november27H27Date, november27H27Plenary, november30H27Date, november30H27Date, november30H27Plenary, [
      ["総務委員会", 2032, [114], [114]],
      ["文教委員会", 4870, [115, 116], [115, 116]]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        const agenda = number >= 114 ? `追加日程第${number - 113}として` : "";
        civic.billDetails[`${meeting}:record-${h27AutumnRecords[number]}`] = {
          timeline: [
            { stage: "上程", date: introDate, label: `${agenda}本会議で上程`, url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${majority.includes(number) ? "起立多数" : "異議なし"}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  for (const [id, agenda, introDate, introUrl, reviewDate, groups, finalReviewDate, finalReviewDoc, voteDate, voteUrl, outcome] of [
    ["h27-3t:record-1xf1ne1", 17, september18H27Date, september18H27Plenary, "2015-09-24", [["区民委員会", 2732], ["厚生委員会", 3426], ["建設委員会", 4148], ["文教委員会", 4864]], "2015-09-25", 2028, october23H27Date, october23H27Plenary, "起立多数"],
    ["h27-4t:record-167iv2g", 31, november27H27Date, november27H27Plenary, november30H27Date, [["建設委員会", 4156], ["文教委員会", 4870]], "2015-12-01", 2034, december9H27Date, december9H27Plenary, "異議なし"]
  ]) {
    civic.billDetails[id] = {
      timeline: [
        { stage: "上程", date: introDate, label: `日程第${agenda}として本会議で上程`, url: introUrl },
        { stage: "委員会付託", date: introDate, label: "所管の常任委員会と総務委員会へ付託", url: introUrl },
        ...groups.map(([committee, documentId]) => ({ stage: "審査", date: reviewDate, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
        { stage: "審査", date: finalReviewDate, label: "総務委員会で総合審査・採決", url: minutesUrl(finalReviewDoc) },
        { stage: "表決", date: voteDate, label: `本会議で${outcome}により原案可決`, url: voteUrl }
      ]
    };
  }

  const settlement2014Reviews = [
    ["2015-10-02", 1404], ["2015-10-05", 1406], ["2015-10-06", 1408],
    ["2015-10-07", 1410], ["2015-10-13", 1412], ["2015-10-14", 1414]
  ];
  for (const [key, agenda] of [["general", 18], ["national-health", 19], ["elderly-health", 20], ["long-term-care", 21]]) {
    const reviews = key === "general" ? settlement2014Reviews : [["2015-10-06", 1408]];
    civic.billDetails[`h27-3t:fy2014-${key}`] = {
      timeline: [
        { stage: "上程", date: september18H27Date, label: `日程第${agenda}として本会議で上程`, url: september18H27Plenary },
        { stage: "委員会付託", date: september18H27Date, label: "決算特別委員会へ付託", url: september18H27Plenary },
        ...reviews.map(([date, documentId]) => ({ stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) })),
        { stage: "審査", date: "2015-10-20", label: "決算特別委員会で4会計を一括採決し、起立多数により認定すべきものと決定", url: minutesUrl(1416) },
        { stage: "表決", date: october23H27Date, label: "本会議で4会計を一括採決し、起立多数により認定", url: october23H27Plenary }
      ]
    };
  }

  for (const [id, agenda, date, url, outcome] of [
    ["h27-3t:record-sd4jn9", "追加日程第1", september18H27Date, september18H27Plenary, "異議なしにより原案に同意"],
    ["h27-3t:record-h9iud8", "日程第22", september18H27Date, september18H27Plenary, "異議なしにより議員派遣を決定"],
    ["h27-3t:議員提出第10号議案", "追加日程第1", october23H27Date, october23H27Plenary, "異議なしにより原案可決"],
    ["h27-3t:議員提出第8号議案", "追加日程第2", october23H27Date, october23H27Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h27-3t:議員提出第9号議案", "追加日程第3", october23H27Date, october23H27Plenary, "2件を一括採決し、異議なしにより原案可決"],
    ["h27-3t:議員提出第11号議案", "追加日程第4", october23H27Date, october23H27Plenary, "異議なしにより原案可決"],
    ["h27-4t:record-17tqznr", "追加日程第1", december9H27Date, december9H27Plenary, "2件を一括採決し、異議なしにより原案に同意"],
    ["h27-4t:record-3h3mj3", "追加日程第2", december9H27Date, december9H27Plenary, "2件を一括採決し、異議なしにより原案に同意"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const september26H28Date = "2016-09-26";
  const october24H28Date = "2016-10-24";
  const november25H28Date = "2016-11-25";
  const november29H28Date = "2016-11-29";
  const december7H28Date = "2016-12-07";
  const september26H28Plenary = minutesUrl(458);
  const october24H28Plenary = minutesUrl(460);
  const november25H28Plenary = minutesUrl(464);
  const november29H28Plenary = minutesUrl(466);
  const december7H28Plenary = minutesUrl(468);

  for (const [meeting, introDate, introUrl, reviewDate, voteDate, voteUrl, committees] of [
    ["h28-3t", september26H28Date, september26H28Plenary, "2016-09-27", october24H28Date, october24H28Plenary, [
      ["総務委員会", 2056, [86, 92], []],
      ["厚生委員会", 3456, [88, 89, 93], []],
      ["建設委員会", 4182, [90], []],
      ["文教委員会", 4894, [87, 91], [87]]
    ]],
    ["h28-4t", november25H28Date, november25H28Plenary, "2016-11-28", december7H28Date, december7H28Plenary, [
      ["総務委員会", 2062, [95, 96, 97, 103, 104], [95, 96]],
      ["厚生委員会", 3462, [105, 106, 107, 108, 109], []],
      ["建設委員会", 4188, [101, 102, 110, 111, 112], [101, 102, 110, 111, 112]],
      ["文教委員会", 4900, [98, 99, 100], []]
    ]],
    ["h28-4t", november25H28Date, november25H28Plenary, "2016-11-28", november29H28Date, november29H28Plenary, [
      ["総務委員会", 2062, [113], [113]],
      ["文教委員会", 4900, [114, 115], [114, 115]]
    ]]
  ]) {
    for (const [committee, documentId, numbers, majority] of committees) {
      for (const number of numbers) {
        const agenda = number >= 113 ? `追加日程第${number - 112}として` : "";
        civic.billDetails[`${meeting}:第${number}号議案`] = {
          timeline: [
            { stage: "上程", date: introDate, label: `${agenda}本会議で上程`, url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: reviewDate, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${majority.includes(number) ? "起立多数" : "異議なし"}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  for (const [id, agenda, introDate, introUrl, reviewDate, groups, finalReviewDate, finalReviewDoc, voteDate, voteUrl, outcome] of [
    ["h28-3t:第85号議案", 10, september26H28Date, september26H28Plenary, "2016-09-27", [["区民委員会", 2762], ["厚生委員会", 3456], ["文教委員会", 4894]], "2016-09-28", 2058, october24H28Date, october24H28Plenary, "異議なし"],
    ["h28-4t:第94号議案", 20, november25H28Date, november25H28Plenary, "2016-11-28", [["厚生委員会", 3462], ["建設委員会", 4188], ["文教委員会", 4900]], november29H28Date, 2064, december7H28Date, december7H28Plenary, "起立多数"]
  ]) {
    civic.billDetails[id] = {
      timeline: [
        { stage: "上程", date: introDate, label: `日程第${agenda}として本会議で上程`, url: introUrl },
        { stage: "委員会付託", date: introDate, label: "所管の常任委員会と総務委員会へ付託", url: introUrl },
        ...groups.map(([committee, documentId]) => ({ stage: "審査", date: reviewDate, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
        { stage: "審査", date: finalReviewDate, label: "総務委員会で総合審査・採決", url: minutesUrl(finalReviewDoc) },
        { stage: "表決", date: voteDate, label: `本会議で${outcome}により原案可決`, url: voteUrl }
      ]
    };
  }

  const settlement2015Reviews = [
    ["2016-10-04", 1420], ["2016-10-05", 1422], ["2016-10-11", 1424],
    ["2016-10-12", 1426], ["2016-10-14", 1428], ["2016-10-17", 1430]
  ];
  for (const [key, agenda] of [["general", 11], ["national-health", 12], ["elderly-health", 13], ["long-term-care", 14]]) {
    const general = key === "general";
    const reviews = general ? settlement2015Reviews : [["2016-10-11", 1424]];
    const method = general ? "単独で採決" : "3会計を一括採決";
    civic.billDetails[`h28-3t:fy2015-${key}`] = {
      timeline: [
        { stage: "上程", date: september26H28Date, label: `日程第${agenda}として本会議で上程`, url: september26H28Plenary },
        { stage: "委員会付託", date: september26H28Date, label: "決算特別委員会へ付託", url: september26H28Plenary },
        ...reviews.map(([date, documentId]) => ({ stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) })),
        { stage: "審査", date: "2016-10-19", label: `決算特別委員会で${method}し、起立多数により認定すべきものと決定`, url: minutesUrl(1432) },
        { stage: "表決", date: october24H28Date, label: `本会議で${method}し、起立多数により認定`, url: october24H28Plenary }
      ]
    };
  }

  for (const [id, agenda, date, url, outcome] of [
    ["h28-3t:urban-conference-delegation", "日程第15", september26H28Date, september26H28Plenary, "異議なしにより議員派遣を決定"],
    ["h28-3t:議員提出第2号議案", "追加日程第1", october24H28Date, october24H28Plenary, "異議なしにより原案可決"],
    ["h28-3t:議員提出第3号議案", "追加日程第2", october24H28Date, october24H28Plenary, "異議なしにより原案可決"],
    ["h28-4t:第116号議案", "追加日程第1", december7H28Date, december7H28Plenary, "異議なしにより区長推薦のとおり賛成と決定"],
    ["h28-4t:議員提出第4号議案", "追加日程第2", december7H28Date, december7H28Plenary, "異議なしにより原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const september22H29Date = "2017-09-22";
  const september29H29Date = "2017-09-29";
  const october19H29Date = "2017-10-19";
  const september22H29Plenary = minutesUrl(488);
  const september29H29Plenary = minutesUrl(490);
  const october19H29Plenary = minutesUrl(492);
  const november27H29Date = "2017-11-27";
  const november29H29Date = "2017-11-29";
  const december7H29Date = "2017-12-07";
  const november27H29Plenary = minutesUrl(496);
  const november29H29Plenary = minutesUrl(498);
  const december7H29Plenary = minutesUrl(500);

  // 会期ごとに、同じ日程・審査先・採決方法の議案をまとめる。
  for (const [meeting, introduction, review, decision, groups] of [
    ["h29-3t", [september22H29Date, september22H29Plenary], "2017-09-25", [october19H29Date, october19H29Plenary], [
      ["総務委員会", 2086, [64, 65, 66, 67, 68, 69, 70], "異議なし"],
      ["建設委員会", 4212, [60, 61], "異議なし"],
      ["文教委員会", 4922, [62], "異議なし"],
      ["文教委員会", 4922, [63], "討論後、起立多数"]
    ]],
    ["h29-4t", [november27H29Date, november27H29Plenary], "2017-11-28", [december7H29Date, december7H29Plenary], [
      ["総務委員会", 2094, [72, 74], "異議なし"],
      ["区民委員会", 2796, [75], "異議なし"],
      ["建設委員会", 4218, [73], "異議なし"],
      ["建設委員会", 4218, [76, 77], "起立多数"]
    ]],
    ["h29-4t", [november29H29Date, november29H29Plenary], november29H29Date, [november29H29Date, november29H29Plenary], [
      ["総務委員会", 2096, [78, 79, 80, 81, 82], "起立多数"],
      ["文教委員会", 4930, [83, 84], "起立多数"]
    ]]
  ]) {
    const [introDate, introUrl] = introduction;
    const [voteDate, voteUrl] = decision;
    for (const [committee, documentId, numbers, outcome] of groups) {
      for (const number of numbers) {
        civic.billDetails[`${meeting}:第${number}号議案`] = {
          timeline: [
            { stage: "上程", date: introDate, label: "本会議で上程", url: introUrl },
            { stage: "委員会付託", date: introDate, label: `${committee}へ付託`, url: introUrl },
            { stage: "審査", date: review, label: `${review === introDate ? "本会議の休憩中に" : ""}${committee}で審査・採決`, url: minutesUrl(documentId) },
            { stage: "表決", date: voteDate, label: `本会議で${outcome}により原案可決`, url: voteUrl }
          ]
        };
      }
    }
  }

  civic.billDetails["h29-3t:第59号議案"] = {
    timeline: [
      { stage: "上程", date: september22H29Date, label: "日程第13として本会議で上程", url: september22H29Plenary },
      { stage: "委員会付託", date: september22H29Date, label: "歳出の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: september22H29Plenary },
      ...[["区民委員会", 2790], ["厚生委員会", 3486], ["建設委員会", 4212], ["文教委員会", 4922]]
        .map(([committee, documentId]) => ({ stage: "審査", date: "2017-09-25", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) })),
      { stage: "審査", date: "2017-09-26", label: "総務委員会で総合審査・採決", url: minutesUrl(2088) },
      { stage: "表決", date: september29H29Date, label: "本会議で起立多数により原案可決", url: september29H29Plenary }
    ]
  };
  civic.billDetails["h29-3t:第71号議案"] = {
    timeline: [
      { stage: "上程", date: september29H29Date, label: "日程第2として本会議で上程", url: september29H29Plenary },
      { stage: "委員会付託", date: september29H29Date, label: "総務委員会へ付託", url: september29H29Plenary },
      { stage: "審査", date: september29H29Date, label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(2090) },
      { stage: "表決", date: september29H29Date, label: "本会議で異議なしにより原案可決", url: september29H29Plenary }
    ]
  };

  for (const [meeting, number, agenda, date, url, outcome] of [
    ["h29-3t", 1, 1, october19H29Date, october19H29Plenary, "異議なし"],
    ["h29-3t", 2, 2, october19H29Date, october19H29Plenary, "異議なし"],
    ["h29-4t", 3, 1, december7H29Date, december7H29Plenary, "起立多数"]
  ]) {
    civic.billDetails[`${meeting}:議員提出第${number}号議案`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}により原案可決`, url }
      ]
    };
  }

  const settlement2016Reviews = [
    ["2017-10-02", 1436], ["2017-10-03", 1438], ["2017-10-05", 1440],
    ["2017-10-06", 1442], ["2017-10-10", 1444], ["2017-10-11", 1446]
  ];
  for (const [key, agenda] of [["general", 14], ["national-health", 15], ["late-elderly", 16], ["nursing-care", 17]]) {
    const meetings = key === "general" ? settlement2016Reviews : [["2017-10-05", 1440]];
    civic.billDetails[`h29-3t:settlement-2016-${key}`] = {
      timeline: [
        { stage: "上程", date: september22H29Date, label: `日程第${agenda}として本会議で上程`, url: september22H29Plenary },
        { stage: "委員会付託", date: september22H29Date, label: "決算特別委員会へ付託", url: september22H29Plenary },
        ...meetings.map(([date, documentId]) => ({ stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) })),
        { stage: "審査", date: "2017-10-16", label: "決算特別委員会で総括質疑の後、4会計を一括して起立多数により認定すべきものと決定", url: minutesUrl(1448) },
        { stage: "表決", date: october19H29Date, label: "本会議で4会計を一括採決し、起立多数により認定", url: october19H29Plenary }
      ]
    };
  }

  const february22H31Date = "2019-02-22";
  const february22H31Plenary = minutesUrl(534);
  const march26H31Date = "2019-03-26";
  const march26H31Plenary = minutesUrl(538);
  const march26H31Decision = { stage: "表決", date: march26H31Date, label: "本会議で原案可決", url: march26H31Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2130, [10, 11, 12, 13, 14]],
    ["厚生委員会", 3530, [20, 21, 30, 31]],
    ["建設委員会", 4256, [22, 23, 24, 25]],
    ["文教委員会", 4964, [15, 16, 17, 18, 19, 26, 27, 28, 29]]
  ]) {
    for (const number of numbers) {
      const agenda = number >= 30 ? `追加日程第${number - 29}` : `日程第${number - 8}`;
      civic.billDetails[`r01-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: february22H31Date, label: `${agenda}として本会議で上程`, url: february22H31Plenary },
          { stage: "委員会付託", date: february22H31Date, label: `${committee}へ付託`, url: february22H31Plenary },
          { stage: "審査", date: "2019-02-25", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          march26H31Decision
        ]
      };
    }
  }

  // 当初予算の審査日は会計によって異なる。
  const budget2019Reviews = [
    ["2019-03-05", 1092, [5]],
    ["2019-03-07", 1094, [5]],
    ["2019-03-08", 1096, [5, 6, 7, 8]],
    ["2019-03-11", 1098, [5]],
    ["2019-03-12", 1100, [5, 9]],
    ["2019-03-13", 1102, [5]]
  ];
  const budget2019Outcomes = {
    5: "一括採決の結果、起立多数により原案可決",
    6: "単独採決の結果、起立多数により原案可決",
    7: "一括採決の結果、起立多数により原案可決",
    8: "一括採決の結果、起立多数により原案可決",
    9: "異議なしにより原案可決"
  };
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2019-03-04", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1090) }]
      : budget2019Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => (
          { stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }
        ));
    if (!supplementary) {
      const result = number === 9 ? "全会一致" : "賛成多数";
      reviews.push({ stage: "審査", date: "2019-03-18", label: `予算特別委員会で${result}により原案を可決すべきものと決定`, url: minutesUrl(1104) });
    }
    const decision = supplementary
      ? { stage: "表決", date: "2019-03-07", label: "本会議で一括採決し、起立多数により原案可決", url: minutesUrl(536) }
      : { ...march26H31Decision, label: `本会議で${budget2019Outcomes[number]}` };
    civic.billDetails[`r01-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: february22H31Date, label: `日程第${number + 21}として本会議で上程`, url: february22H31Plenary },
        { stage: "委員会付託", date: february22H31Date, label: "予算特別委員会へ付託", url: february22H31Plenary },
        ...reviews,
        decision
      ]
    };
  }

  for (const [id, agenda, outcome] of [
    ["r01-1t:第32号議案", 1, "異議なしにより区長推薦のとおり賛成と決定"],
    ["r01-1t:第33号議案", 2, "異議なしにより区長推薦のとおり賛成と決定"],
    ["r01-1t:議員提出第1号議案", 3, "討論を経て、起立少数により原案を否決"],
    ["r01-1t:議員提出第2号議案", 4, "討論を経て、起立全員により原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date: march26H31Date, label: `追加日程第${agenda}として本会議で上程`, url: march26H31Plenary },
        { ...march26H31Decision, label: `本会議で${outcome}` }
      ]
    };
  }

  const may27R01Date = "2019-05-27";
  const may27R01Plenary = minutesUrl(758);
  const june27R01Date = "2019-06-27";
  const june27R01Plenary = minutesUrl(540);
  const june28R01Date = "2019-06-28";
  const june28R01Plenary = minutesUrl(542);
  const july1R01Date = "2019-07-01";
  const july10R01Date = "2019-07-10";
  const july10R01Plenary = minutesUrl(544);
  const july10R01Decision = { stage: "表決", date: july10R01Date, label: "本会議で原案可決", url: july10R01Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2136, [37, 38, 39, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 67]],
    ["区民委員会", 2838, [40, 41]],
    ["厚生委員会", 3536, [48, 49, 50, 51, 65, 66]],
    ["建設委員会", 4262, [52]],
    ["文教委員会", 4970, [42, 43, 44, 45, 46, 47, 53]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r01-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: june28R01Date, label: `日程第${number - 35}として本会議で上程`, url: june28R01Plenary },
          { stage: "委員会付託", date: june28R01Date, label: `${committee}へ付託`, url: june28R01Plenary },
          { stage: "審査", date: july1R01Date, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july10R01Decision
        ]
      };
    }
  }
  civic.billDetails["r01-2t:第36号議案"] = {
    timeline: [
      { stage: "上程", date: june28R01Date, label: "日程第33として本会議で上程", url: june28R01Plenary },
      { stage: "委員会付託", date: june28R01Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june28R01Plenary },
      ...[["区民委員会", 2838], ["建設委員会", 4262]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: july1R01Date, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2019-07-02", label: "総務委員会で総合審査・採決", url: minutesUrl(2138) },
      { ...july10R01Decision, label: "本会議で異議なしにより原案可決" }
    ]
  };

  // 臨時会の議員提出第3号は、台帳で使用済みの議案IDを参照する。
  for (const [id, agenda, date, url, outcome] of [
    ["r01-1r:第34号議案", 1, may27R01Date, may27R01Plenary, "異議なしにより原案に同意"],
    ["r01-1r:第35号議案", 2, may27R01Date, may27R01Plenary, "異議なしにより原案に同意"],
    ["r01-1r:第3号議案", 3, may27R01Date, may27R01Plenary, "起立多数により候補者の推薦を決定"],
    ["r01-2t:議員提出第4号議案", 1, june27R01Date, june27R01Plenary, "起立多数により原案のとおり賀詞を奉呈すると決定"],
    ["r01-2t:第68号議案", 1, june28R01Date, june28R01Plenary, "起立多数により原案に同意"],
    ["r01-2t:第69号議案", 2, june28R01Date, june28R01Plenary, "異議なしにより原案に同意"],
    ["r01-2t:議員提出第5号議案", 3, june28R01Date, june28R01Plenary, "異議なしにより原案可決"],
    ...[70, 71, 72, 73, 74].map(number => [
      `r01-2t:第${number}号議案`, number - 69, july10R01Date, july10R01Plenary, "異議なしにより区長推薦のとおり賛成と決定"
    ])
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  const september20R01Date = "2019-09-20";
  const september20R01Plenary = minutesUrl(548);
  const september24R01Date = "2019-09-24";
  const october23R01Date = "2019-10-23";
  const october23R01Plenary = minutesUrl(550);
  const october23R01Decision = { stage: "表決", date: october23R01Date, label: "本会議で原案可決", url: october23R01Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2144, [76, 77, 78, 79, 80, 87]],
    ["区民委員会", 2846, [81, 88]],
    ["文教委員会", 4978, [82, 83, 84, 85, 86]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r01-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: september20R01Date, label: `日程第${number - 74}として本会議で上程`, url: september20R01Plenary },
          { stage: "委員会付託", date: september20R01Date, label: `${committee}へ付託`, url: september20R01Plenary },
          { stage: "審査", date: september24R01Date, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          october23R01Decision
        ]
      };
    }
  }
  civic.billDetails["r01-3t:第75号議案"] = {
    timeline: [
      { stage: "上程", date: september20R01Date, label: "日程第15として本会議で上程", url: september20R01Plenary },
      { stage: "委員会付託", date: september20R01Date, label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: september20R01Plenary },
      ...[["区民委員会", 2846], ["建設委員会", 4272], ["文教委員会", 4978]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: september24R01Date, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2019-09-25", label: "総務委員会で総合審査・採決", url: minutesUrl(2146) },
      { ...october23R01Decision, label: "本会議で起立多数により原案可決" }
    ]
  };

  for (const [id, agenda, date, url, outcome] of [
    ["r01-3t:第89号議案", 1, september20R01Date, september20R01Plenary, "異議なしにより原案に同意"],
    ["r01-3t:議員提出第6号議案", 2, september20R01Date, september20R01Plenary, "討論を経て、起立少数により原案を否決"],
    ["r01-3t:議員提出第7号議案", 3, september20R01Date, september20R01Plenary, "討論を経て、起立多数により原案可決"],
    ["r01-3t:議員提出第8号議案", 1, october23R01Date, october23R01Plenary, "異議なしにより原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label: `本会議で${outcome}`, url }
      ]
    };
  }

  // 9月20日の上程時の日程番号で、決算特別委員会の審査対象を参照する。
  const settlement2018Reviews = [
    ["2019-10-02", 1468, [16]],
    ["2019-10-03", 1470, [16]],
    ["2019-10-04", 1472, [16, 17, 18, 19]],
    ["2019-10-07", 1474, [16]],
    ["2019-10-08", 1476, [16, 20]],
    ["2019-10-09", 1478, [16]]
  ];
  for (const [key, agenda, outcome] of [
    ["settlement-2018-general", 16, "一括採決の結果、起立多数により認定"],
    ["settlement-2018-national-health", 17, "単独採決の結果、起立多数により認定"],
    ["settlement-2018-late-elderly", 18, "一括採決の結果、起立多数により認定"],
    ["settlement-2018-nursing-care", 19, "一括採決の結果、起立多数により認定"],
    ["settlement-2018-disaster-recovery", 20, "異議なしにより認定"]
  ]) {
    const committeeResult = agenda === 20 ? "全会一致" : "賛成多数";
    civic.billDetails[`r01-3t:${key}`] = {
      timeline: [
        { stage: "上程", date: september20R01Date, label: `日程第${agenda}として本会議で上程`, url: september20R01Plenary },
        { stage: "委員会付託", date: september20R01Date, label: "決算特別委員会へ付託", url: september20R01Plenary },
        ...settlement2018Reviews.filter(([, , agendas]) => agendas.includes(agenda))
          .map(([date, documentId]) => (
            { stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) }
          )),
        { stage: "審査", date: "2019-10-16", label: `決算特別委員会で${committeeResult}により認定すべきものと決定`, url: minutesUrl(1480) },
        { stage: "表決", date: october23R01Date, label: `本会議で${outcome}`, url: october23R01Plenary }
      ]
    };
  }

  const november28R01Date = "2019-11-28";
  const november28R01Plenary = minutesUrl(552);
  const november29R01Date = "2019-11-29";
  const november29R01Plenary = minutesUrl(554);
  // 給与・報酬関係は11月28日の本会議散会後に審査し、翌日に議決した。
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2150, [104, 105, 106, 107, 108]],
    ["文教委員会", 4984, [109, 110]]
  ]) {
    for (const number of numbers) {
      const vote = number === 105 || number === 108 ? "単独採決" : "一括採決";
      civic.billDetails[`r01-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: november28R01Date, label: `追加日程第${number - 103}として本会議で上程`, url: november28R01Plenary },
          { stage: "委員会付託", date: november28R01Date, label: `${committee}へ付託`, url: november28R01Plenary },
          { stage: "審査", date: november28R01Date, label: `本会議の散会後に${committee}で審査・採決`, url: minutesUrl(documentId) },
          { stage: "表決", date: november29R01Date, label: `本会議で${vote}の結果、起立多数により原案可決`, url: november29R01Plenary }
        ]
      };
    }
  }
  for (let number = 90; number <= 103; number++) {
    const [committee, documentId] = number === 90 ? ["建設委員会", 4278] : ["総務委員会", 2152];
    civic.billDetails[`r01-4t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: november29R01Date, label: `日程第${number - 81}として本会議で上程`, url: november29R01Plenary },
        { stage: "委員会付託", date: november29R01Date, label: `${committee}へ付託`, url: november29R01Plenary },
        { stage: "審査", date: "2019-12-02", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
        { stage: "表決", date: "2019-12-12", label: "本会議で原案可決", url: minutesUrl(556) }
      ]
    };
  }

  const february21R02Date = "2020-02-21";
  const february21R02Plenary = minutesUrl(562);
  const march27R02Date = "2020-03-27";
  const march27R02Plenary = minutesUrl(566);
  const march27R02Decision = { stage: "表決", date: march27R02Date, label: "本会議で原案可決", url: march27R02Plenary };
  // 議案番号と日程番号の並びが異なるため、付託先ごとに対応を記録する。
  for (const [committee, documentId, agendaByBill] of [
    ["総務委員会", 2158, [[10, 2], [11, 3], [12, 4], [13, 5], [22, 14]]],
    ["厚生委員会", 3556, [[16, 8], [17, 9], [23, 15], [24, 16], [25, 17], [27, 1]]],
    ["建設委員会", 4284, [[18, 10], [19, 11], [26, 18]]],
    ["文教委員会", 4992, [[14, 6], [15, 7], [20, 12], [21, 13]]]
  ]) {
    for (const [number, dayOrder] of agendaByBill) {
      const agenda = `${number === 27 ? "追加日程" : "日程"}第${dayOrder}`;
      civic.billDetails[`r02-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: february21R02Date, label: `${agenda}として本会議で上程`, url: february21R02Plenary },
          { stage: "委員会付託", date: february21R02Date, label: `${committee}へ付託`, url: february21R02Plenary },
          { stage: "審査", date: "2020-02-25", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          march27R02Decision
        ]
      };
    }
  }

  const budget2020Reviews = [
    ["2020-03-04", 1110, [5]],
    ["2020-03-06", 1112, [5]],
    ["2020-03-09", 1114, [5, 6, 7, 8]],
    ["2020-03-10", 1116, [5]],
    ["2020-03-12", 1118, [5, 9]],
    ["2020-03-13", 1120, [5]]
  ];
  const budget2020Outcomes = {
    5: "一括採決の結果、起立多数により原案可決",
    6: "単独採決の結果、起立多数により原案可決",
    7: "一括採決の結果、起立多数により原案可決",
    8: "一括採決の結果、起立多数により原案可決",
    9: "異議なしにより原案可決"
  };
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2020-03-03", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1108) }]
      : budget2020Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => (
          { stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }
        ));
    if (!supplementary) {
      const result = number === 9 ? "全会一致" : "賛成多数";
      reviews.push({ stage: "審査", date: "2020-03-23", label: `予算特別委員会で${result}により原案を可決すべきものと決定`, url: minutesUrl(1122) });
    }
    const decision = supplementary
      ? { stage: "表決", date: "2020-03-06", label: "本会議で一括採決し、起立多数により原案可決", url: minutesUrl(564) }
      : { ...march27R02Decision, label: `本会議で${budget2020Outcomes[number]}` };
    civic.billDetails[`r02-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: february21R02Date, label: `日程第${number + 18}として本会議で上程`, url: february21R02Plenary },
        { stage: "委員会付託", date: february21R02Date, label: "予算特別委員会へ付託", url: february21R02Plenary },
        ...reviews,
        decision
      ]
    };
  }

  const may12R02Date = "2020-05-12";
  const may12R02Plenary = minutesUrl(760);
  const june26R02Date = "2020-06-26";
  const june26R02Plenary = minutesUrl(570);
  const june29R02Date = "2020-06-29";
  const june30R02Date = "2020-06-30";
  const july8R02Date = "2020-07-08";
  const july8R02Plenary = minutesUrl(574);
  const july8R02Decision = { stage: "表決", date: july8R02Date, label: "本会議で原案可決", url: july8R02Plenary };
  // 補正予算3件は、所管の常任委員会の審査後に総務委員会で総合審査を行った。
  for (const [id, agenda, introductionDate, introductionUrl, reviewDate, reviews, decisionDate, decisionUrl, generalReviewId] of [
    ["r02-1t:第28号議案", "追加日程第1", march27R02Date, march27R02Plenary, march27R02Date,
      [["区民委員会", 2862], ["厚生委員会", 3560], ["文教委員会", 4996]], march27R02Date, march27R02Plenary, 2162],
    ["r02-1r:第32号議案", "日程第6", may12R02Date, may12R02Plenary, may12R02Date,
      [["区民委員会", 2866], ["厚生委員会", 3564], ["文教委員会", 5000]], may12R02Date, may12R02Plenary, 2166],
    ["r02-2t:第39号議案", "日程第16", june26R02Date, june26R02Plenary, june29R02Date,
      [["区民委員会", 2872], ["厚生委員会", 3570], ["建設委員会", 4294], ["文教委員会", 5006]], june30R02Date, minutesUrl(572), 2174]
  ]) {
    const recess = introductionDate === reviewDate ? "本会議の休憩中に" : "";
    civic.billDetails[id] = {
      timeline: [
        { stage: "上程", date: introductionDate, label: `${agenda}として本会議で上程`, url: introductionUrl },
        { stage: "委員会付託", date: introductionDate, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: introductionUrl },
        ...reviews.map(([committee, documentId]) => (
          { stage: "審査", date: reviewDate, label: `${recess}${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
        { stage: "審査", date: decisionDate, label: `${recess}総務委員会で総合審査・採決`, url: minutesUrl(generalReviewId) },
        { stage: "表決", date: decisionDate, label: "本会議で原案可決", url: decisionUrl }
      ]
    };
  }

  for (const [number, committee, documentId] of [
    [33, "区民委員会", 2866],
    [34, "厚生委員会", 3564],
    [35, "厚生委員会", 3564],
    [36, "厚生委員会", 3564]
  ]) {
    civic.billDetails[`r02-1r:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: may12R02Date, label: `日程第${number - 31}として本会議で上程`, url: may12R02Plenary },
        { stage: "委員会付託", date: may12R02Date, label: `${committee}へ付託`, url: may12R02Plenary },
        { stage: "審査", date: may12R02Date, label: `本会議の休憩中に${committee}で審査・採決`, url: minutesUrl(documentId) },
        { stage: "表決", date: may12R02Date, label: number === 33 ? "本会議で原案可決" : "本会議で一括採決し専決処分を承認", url: may12R02Plenary }
      ]
    };
  }

  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2172, [40, 41, 46, 47, 48, 49, 50, 51, 52, 53]],
    ["区民委員会", 2872, [42]],
    ["厚生委員会", 3570, [45]],
    ["文教委員会", 5006, [43, 44]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r02-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: june26R02Date, label: `日程第${number - 38}として本会議で上程`, url: june26R02Plenary },
          { stage: "委員会付託", date: june26R02Date, label: `${committee}へ付託`, url: june26R02Plenary },
          { stage: "審査", date: june29R02Date, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july8R02Decision
        ]
      };
    }
  }

  const may27R02Date = "2020-05-27";
  const may27R02Plenary = minutesUrl(762);
  for (const [id, agenda, date, url, label] of [
    ["r02-1t:第29号議案", 2, march27R02Date, march27R02Plenary, "本会議で起立多数により原案に同意"],
    ["r02-1t:第30号議案", 3, march27R02Date, march27R02Plenary, "本会議で原案に同意"],
    ["r02-1t:第31号議案", 4, march27R02Date, march27R02Plenary, "本会議で区長推薦のとおり賛成と決定"],
    ["r02-2r:第37号議案", 1, may27R02Date, may27R02Plenary, "本会議で原案に同意"],
    ["r02-2r:第38号議案", 2, may27R02Date, may27R02Plenary, "本会議で起立多数により原案に同意"],
    ["r02-2t:第54号議案", 1, july8R02Date, july8R02Plenary, "本会議で原案に同意"],
    ["r02-2t:第55号議案", 2, july8R02Date, july8R02Plenary, "本会議で区長推薦のとおり賛成と決定"],
    ["r02-2t:議員提出第1号議案", 3, july8R02Date, july8R02Plenary, "本会議で討論を経て、起立多数により原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  const september18R02Date = "2020-09-18";
  const september18R02Plenary = minutesUrl(578);
  const october22R02Date = "2020-10-22";
  const october22R02Plenary = minutesUrl(582);
  const october22R02Decision = { stage: "表決", date: october22R02Date, label: "本会議で原案可決", url: october22R02Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2178, [62]],
    ["区民委員会", 2878, [57]],
    ["厚生委員会", 3576, [59]],
    ["建設委員会", 4300, [60]],
    ["文教委員会", 5012, [58, 61]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r02-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: september18R02Date, label: `日程第${number - 55}として本会議で上程`, url: september18R02Plenary },
          { stage: "委員会付託", date: september18R02Date, label: `${committee}へ付託`, url: september18R02Plenary },
          { stage: "審査", date: "2020-09-23", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          october22R02Decision
        ]
      };
    }
  }
  civic.billDetails["r02-3t:第56号議案"] = {
    timeline: [
      { stage: "上程", date: september18R02Date, label: "日程第8として本会議で上程", url: september18R02Plenary },
      { stage: "委員会付託", date: september18R02Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: september18R02Plenary },
      ...[["区民委員会", 2878], ["厚生委員会", 3576], ["建設委員会", 4300], ["文教委員会", 5012]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2020-09-23", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2020-09-24", label: "総務委員会で総合審査・採決", url: minutesUrl(2180) },
      { stage: "表決", date: "2020-09-24", label: "本会議で原案可決", url: minutesUrl(580) }
    ]
  };
  civic.billDetails["r02-3t:議員提出第2号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: october22R02Date, label: "追加日程第1として本会議で上程", url: october22R02Plenary },
      october22R02Decision
    ]
  };

  // 各日の審査対象は、9月18日の本会議で上程された日程番号に対応する。
  const settlement2019Reviews = [
    ["2020-10-02", 1484, [9]],
    ["2020-10-05", 1486, [9]],
    ["2020-10-06", 1488, [9, 10, 11, 12]],
    ["2020-10-09", 1490, [9]],
    ["2020-10-12", 1492, [9, 13]],
    ["2020-10-13", 1494, [9]]
  ];
  for (const [key, agenda, outcome] of [
    ["settlement-2019-general", 9, "一括採決の結果、起立多数により認定"],
    ["settlement-2019-national-health", 10, "単独採決の結果、起立多数により認定"],
    ["settlement-2019-late-elderly", 11, "一括採決の結果、起立多数により認定"],
    ["settlement-2019-nursing-care", 12, "一括採決の結果、起立多数により認定"],
    ["settlement-2019-disaster-recovery", 13, "異議なしにより認定"]
  ]) {
    const committeeResult = agenda === 13 ? "全会一致" : "賛成多数";
    civic.billDetails[`r02-3t:${key}`] = {
      timeline: [
        { stage: "上程", date: september18R02Date, label: `日程第${agenda}として本会議で上程`, url: september18R02Plenary },
        { stage: "委員会付託", date: september18R02Date, label: "決算特別委員会へ付託", url: september18R02Plenary },
        ...settlement2019Reviews.filter(([, , agendas]) => agendas.includes(agenda))
          .map(([date, documentId]) => (
            { stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) }
          )),
        { stage: "審査", date: "2020-10-16", label: `決算特別委員会で${committeeResult}により認定すべきものと決定`, url: minutesUrl(1496) },
        { stage: "表決", date: october22R02Date, label: `本会議で${outcome}`, url: october22R02Plenary }
      ]
    };
  }

  // 給与関係の追加議案6件は、11月30日に委員会と本会議で採決した。
  const november27R02Date = "2020-11-27";
  const november27R02Plenary = minutesUrl(586);
  const november30R02Date = "2020-11-30";
  const november30R02Decision = { stage: "表決", date: november30R02Date, label: "本会議で原案可決", url: minutesUrl(588) };
  const december10R02Decision = { stage: "表決", date: "2020-12-10", label: "本会議で原案可決", url: minutesUrl(590) };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2184, [68, 69, 70, 71, 72, 93, 94, 95, 96]],
    ["区民委員会", 2884, [64, 65, 73, 74]],
    ["厚生委員会", 3582, [67, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91]],
    ["建設委員会", 4306, [92]],
    ["文教委員会", 5018, [66, 75, 76, 97, 98]]
  ]) {
    for (const number of numbers) {
      const agenda = number >= 93 ? `追加日程第${number - 92}` : `日程第${number - 62}`;
      civic.billDetails[`r02-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: november27R02Date, label: `${agenda}として本会議で上程`, url: november27R02Plenary },
          { stage: "委員会付託", date: november27R02Date, label: `${committee}へ付託`, url: november27R02Plenary },
          { stage: "審査", date: november30R02Date, label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          number >= 93 ? november30R02Decision : december10R02Decision
        ]
      };
    }
  }
  civic.billDetails["r02-4t:第63号議案"] = {
    timeline: [
      { stage: "上程", date: november27R02Date, label: "日程第31として本会議で上程", url: november27R02Plenary },
      { stage: "委員会付託", date: november27R02Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: november27R02Plenary },
      ...[["区民委員会", 2884], ["厚生委員会", 3582], ["文教委員会", 5018]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: november30R02Date, label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2020-12-01", label: "総務委員会で総合審査・採決", url: minutesUrl(2186) },
      december10R02Decision
    ]
  };

  const december25R02Date = "2020-12-25";
  const december25R02Plenary = minutesUrl(766);
  civic.billDetails["r02-3r:第99号議案"] = {
    timeline: [
      { stage: "上程", date: "2020-12-23", label: "日程第2として本会議で上程", url: minutesUrl(764) },
      { stage: "意見陳述", date: december25R02Date, label: "本会議で条例制定請求代表者5人が意見陳述", url: december25R02Plenary },
      { stage: "委員会付託", date: december25R02Date, label: "建設委員会へ付託", url: december25R02Plenary },
      { stage: "審査", date: december25R02Date, label: "本会議の休憩中に建設委員会で審査し、修正案と修正部分を除く原案はいずれも賛成多数で可決すべきものと決定", url: minutesUrl(4310) },
      { stage: "修正案採決", date: december25R02Date, label: "本会議で起立少数により修正案を否決", url: december25R02Plenary },
      { stage: "表決", date: december25R02Date, label: "本会議で起立少数により原案を否決", url: december25R02Plenary }
    ]
  };

  // 令和3年第1回定例会は、児童相談所の新築契約3件と前年度の補正予算4件を3月5日に議決した。
  const february19R03Plenary = minutesUrl(596);
  const march23R03Plenary = minutesUrl(600);
  const march23R03Date = "2021-03-23";
  const march5R03Decision = { stage: "表決", date: "2021-03-05", label: "本会議で原案可決", url: minutesUrl(598) };
  const march23R03Decision = { stage: "表決", date: march23R03Date, label: "本会議で原案可決", url: march23R03Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2190, [10, 11, 12, 13, 26, 27, 28]],
    ["区民委員会", 2890, [14, 15]],
    ["厚生委員会", 3588, [16, 17, 18, 19, 20, 21, 22, 23, 29, 30]],
    ["建設委員会", 4314, [24]],
    ["文教委員会", 5024, [25]]
  ]) {
    for (const number of numbers) {
      const agenda = number === 30 ? "追加日程第1" : `日程第${number - 8}`;
      civic.billDetails[`r03-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2021-02-19", label: `${agenda}として本会議で上程`, url: february19R03Plenary },
          { stage: "委員会付託", date: "2021-02-19", label: `${committee}へ付託`, url: february19R03Plenary },
          { stage: "審査", date: "2021-02-22", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          number >= 26 && number <= 28 ? march5R03Decision : march23R03Decision
        ]
      };
    }
  }

  const budget2021Reviews = [
    ["2021-03-03", 1128, [5]],
    ["2021-03-05", 1130, [5]],
    ["2021-03-08", 1132, [5, 6, 7, 8]],
    ["2021-03-09", 1134, [5]],
    ["2021-03-11", 1136, [5, 9]],
    ["2021-03-12", 1138, [5]]
  ];
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2021-03-02", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1126) }]
      : budget2021Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => ({ stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }));
    if (!supplementary) {
      const result = number === 9 ? "全会一致" : "賛成多数";
      reviews.push({ stage: "審査", date: "2021-03-17", label: `予算特別委員会で${result}により原案を可決すべきものと決定`, url: minutesUrl(1140) });
    }
    civic.billDetails[`r03-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2021-02-19", label: `日程第${number + 21}として本会議で上程`, url: february19R03Plenary },
        { stage: "委員会付託", date: "2021-02-19", label: "予算特別委員会へ付託", url: february19R03Plenary },
        ...reviews,
        supplementary ? march5R03Decision : march23R03Decision
      ]
    };
  }

  const may27R03Plenary = minutesUrl(768);
  const may27R03Date = "2021-05-27";
  for (const [number, agenda, committee, documentId] of [
    [32, 1, "文教委員会", 5032],
    [33, 2, "総務委員会", 2198]
  ]) {
    civic.billDetails[`r03-1r:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: may27R03Date, label: `追加日程第${agenda}として本会議で上程`, url: may27R03Plenary },
        { stage: "委員会付託", date: may27R03Date, label: `${committee}へ付託`, url: may27R03Plenary },
        { stage: "審査", date: may27R03Date, label: `本会議の休憩中に${committee}で審査・採決`, url: minutesUrl(documentId) },
        { stage: "表決", date: may27R03Date, label: "本会議で専決処分を承認", url: may27R03Plenary }
      ]
    };
  }
  civic.billDetails["r03-1r:第31号議案"] = {
    timeline: [
      { stage: "上程", date: may27R03Date, label: "追加日程第3として本会議で上程", url: may27R03Plenary },
      { stage: "委員会付託", date: may27R03Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: may27R03Plenary },
      ...[["区民委員会", 2898], ["厚生委員会", 3596], ["文教委員会", 5032]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: may27R03Date, label: `本会議の休憩中に${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: may27R03Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2198) },
      { stage: "表決", date: may27R03Date, label: "本会議で原案可決", url: may27R03Plenary }
    ]
  };

  const june24R03Plenary = minutesUrl(604);
  const july14R03Plenary = minutesUrl(606);
  const july14R03Date = "2021-07-14";
  const july14R03Decision = { stage: "表決", date: july14R03Date, label: "本会議で原案可決", url: july14R03Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2202, [37, 38, 45, 46, 47, 48, 49, 50]],
    ["区民委員会", 2902, [39]],
    ["厚生委員会", 3600, [40, 41, 42]],
    ["建設委員会", 4324, [43]],
    ["文教委員会", 5036, [44]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r03-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2021-06-24", label: `日程第${number - 35}として本会議で上程`, url: june24R03Plenary },
          { stage: "委員会付託", date: "2021-06-24", label: `${committee}へ付託`, url: june24R03Plenary },
          { stage: "審査", date: "2021-07-06", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july14R03Decision
        ]
      };
    }
  }
  civic.billDetails["r03-2t:第36号議案"] = {
    timeline: [
      { stage: "上程", date: "2021-06-24", label: "日程第16として本会議で上程", url: june24R03Plenary },
      { stage: "委員会付託", date: "2021-06-24", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june24R03Plenary },
      ...[["厚生委員会", 3600], ["建設委員会", 4324], ["文教委員会", 5036]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2021-07-06", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2021-07-07", label: "総務委員会で総合審査・採決", url: minutesUrl(2204) },
      july14R03Decision
    ]
  };

  for (const [id, agenda, date, url, label] of [
    ["r03-1t:議員提出第1号議案", 1, march23R03Date, march23R03Plenary, "本会議で原案可決"],
    ["r03-1r:第34号議案", 8, may27R03Date, may27R03Plenary, "本会議で原案に同意"],
    ["r03-1r:第35号議案", 9, may27R03Date, may27R03Plenary, "本会議で起立多数により原案に同意"],
    ["r03-1r:議員提出第2号議案", 10, may27R03Date, may27R03Plenary, "本会議で起立多数により原案可決"],
    ["r03-2t:第51号議案", 1, july14R03Date, july14R03Plenary, "本会議で原案に同意"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  const september17R03Plenary = minutesUrl(610);
  const october20R03Plenary = minutesUrl(612);
  const october20R03Date = "2021-10-20";
  const october20R03Decision = { stage: "表決", date: october20R03Date, label: "本会議で原案可決", url: october20R03Plenary };
  for (const [committee, documentId, numbers] of [
    ["区民委員会", 2908, [52]],
    ["文教委員会", 5042, [53]],
    ["総務委員会", 2208, [54, 55, 56, 57, 58, 59, 60, 61]],
    ["厚生委員会", 3606, [62]],
    ["建設委員会", 4330, [63]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r03-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2021-09-17", label: `日程第${number - 50}として本会議で上程`, url: september17R03Plenary },
          { stage: "委員会付託", date: "2021-09-17", label: `${committee}へ付託`, url: september17R03Plenary },
          { stage: "審査", date: "2021-09-21", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          number === 62 ? { ...october20R03Decision, label: "本会議で専決処分を承認" } : october20R03Decision
        ]
      };
    }
  }
  civic.billDetails["r03-3t:議員提出第3号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: october20R03Date, label: "追加日程第1として本会議で上程", url: october20R03Plenary },
      october20R03Decision
    ]
  };

  // 令和2年度決算は、本会議の日程第14〜18で上程された。
  const settlement2020Reviews = [
    ["2021-09-30", 1500, [14]],
    ["2021-10-04", 1502, [14]],
    ["2021-10-05", 1504, [14, 15, 16, 17]],
    ["2021-10-06", 1506, [14]],
    ["2021-10-11", 1508, [14, 18]],
    ["2021-10-12", 1510, [14]]
  ];
  for (const [key, agenda, outcome] of [
    ["settlement-2020-general", 14, "一括採決の結果、起立多数により認定"],
    ["settlement-2020-national-health", 15, "単独採決の結果、起立多数により認定"],
    ["settlement-2020-late-elderly", 16, "一括採決の結果、起立多数により認定"],
    ["settlement-2020-nursing-care", 17, "一括採決の結果、起立多数により認定"],
    ["settlement-2020-disaster-recovery", 18, "異議なしにより認定"]
  ]) {
    const committeeResult = agenda === 18 ? "全会一致" : "賛成多数";
    civic.billDetails[`r03-3t:${key}`] = {
      timeline: [
        { stage: "上程", date: "2021-09-17", label: `日程第${agenda}として本会議で上程`, url: september17R03Plenary },
        { stage: "委員会付託", date: "2021-09-17", label: "決算特別委員会へ付託", url: september17R03Plenary },
        ...settlement2020Reviews.filter(([, , agendas]) => agendas.includes(agenda))
          .map(([date, documentId]) => (
            { stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) }
          )),
        { stage: "審査", date: "2021-10-15", label: `決算特別委員会で${committeeResult}により認定すべきものと決定`, url: minutesUrl(1512) },
        { stage: "表決", date: october20R03Date, label: `本会議で${outcome}`, url: october20R03Plenary }
      ]
    };
  }

  const november26R03Plenary = minutesUrl(616);
  const december9R03Plenary = minutesUrl(618);
  const december9R03Date = "2021-12-09";
  const december9R03Decision = { stage: "表決", date: december9R03Date, label: "本会議で原案可決", url: december9R03Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2214, [65, 71, 82, 83, 84, 85]],
    ["文教委員会", 5048, [66, 67, 86, 87]],
    ["厚生委員会", 3612, [68, 72, 73, 74, 75, 76, 77, 78]],
    ["建設委員会", 4336, [69, 70, 79, 80, 81]]
  ]) {
    for (const number of numbers) {
      const agenda = number >= 82 ? `追加日程第${number - 81}` : `日程第${number - 63}`;
      civic.billDetails[`r03-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2021-11-26", label: `${agenda}として本会議で上程`, url: november26R03Plenary },
          { stage: "委員会付託", date: "2021-11-26", label: `${committee}へ付託`, url: november26R03Plenary },
          { stage: "審査", date: "2021-11-29", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          december9R03Decision
        ]
      };
    }
  }
  civic.billDetails["r03-4t:第64号議案"] = {
    timeline: [
      { stage: "上程", date: "2021-11-26", label: "日程第19として本会議で上程", url: november26R03Plenary },
      { stage: "委員会付託", date: "2021-11-26", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: november26R03Plenary },
      { stage: "審査", date: "2021-11-29", label: "厚生委員会で所管分を審査・採決", url: minutesUrl(3612) },
      { stage: "審査", date: "2021-11-29", label: "文教委員会で所管分を審査・採決", url: minutesUrl(5048) },
      { stage: "審査", date: "2021-11-30", label: "総務委員会で総合審査・採決", url: minutesUrl(2216) },
      december9R03Decision
    ]
  };
  civic.billDetails["r03-4t:第88号議案"] = {
    timeline: [
      { stage: "上程", date: december9R03Date, label: "追加日程第1として本会議で上程", url: december9R03Plenary },
      { stage: "委員会付託", date: december9R03Date, label: "歳出予算の補正は文教委員会、総合審査は総務委員会へ付託", url: december9R03Plenary },
      { stage: "審査", date: december9R03Date, label: "本会議の休憩中に文教委員会で所管分を審査・採決", url: minutesUrl(5052) },
      { stage: "審査", date: december9R03Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2218) },
      december9R03Decision
    ]
  };

  const december23R03Plenary = minutesUrl(770);
  const december23R03Date = "2021-12-23";
  civic.billDetails["r03-2r:第89号議案"] = {
    timeline: [
      { stage: "上程", date: december23R03Date, label: "日程第2として本会議で上程", url: december23R03Plenary },
      { stage: "委員会付託", date: december23R03Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: december23R03Plenary },
      { stage: "審査", date: december23R03Date, label: "本会議の休憩中に厚生委員会で所管分を審査・採決", url: minutesUrl(3616) },
      { stage: "審査", date: december23R03Date, label: "本会議の休憩中に文教委員会で所管分を審査・採決", url: minutesUrl(5054) },
      { stage: "審査", date: december23R03Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2220) },
      { stage: "表決", date: december23R03Date, label: "本会議で原案可決", url: december23R03Plenary }
    ]
  };

  // 令和4年第1回定例会は、契約1件・補正予算5件・決議1件を3月7日に議決した。
  const february21R04Plenary = minutesUrl(624);
  const march7R04Plenary = minutesUrl(626);
  const march25R04Plenary = minutesUrl(628);
  const march7R04Decision = { stage: "表決", date: "2022-03-07", label: "本会議で原案可決", url: march7R04Plenary };
  const march25R04Decision = { stage: "表決", date: "2022-03-25", label: "本会議で原案可決", url: march25R04Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2224, [10, 11, 12, 13, 14, 15, 16, 31]],
    ["文教委員会", 5058, [17, 18, 19, 20, 29, 30]],
    ["厚生委員会", 3620, [21, 32, 34]],
    ["建設委員会", 4342, [22, 23, 24, 25, 26, 27, 28]]
  ]) {
    for (const number of numbers) {
      const agenda = number === 34 ? "追加日程第2" : `日程第${number - 8}`;
      civic.billDetails[`r04-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2022-02-21", label: `${agenda}として本会議で上程`, url: february21R04Plenary },
          { stage: "委員会付託", date: "2022-02-21", label: `${committee}へ付託`, url: february21R04Plenary },
          { stage: "審査", date: "2022-02-22", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          number === 31 ? march7R04Decision : march25R04Decision
        ]
      };
    }
  }

  const budget2022Reviews = [
    ["2022-03-03", 1146, [5]],
    ["2022-03-07", 1148, [5]],
    ["2022-03-08", 1150, [5, 6, 7, 8]],
    ["2022-03-10", 1152, [5]],
    ["2022-03-11", 1154, [5, 9]],
    ["2022-03-14", 1156, [5]]
  ];
  for (const number of [1, 2, 3, 4, 5, 6, 7, 8, 9, 33]) {
    const supplementary = number <= 4 || number === 33;
    const agenda = number === 33 ? "追加日程第1" : `日程第${number + 24}`;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2022-03-02", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1144) }]
      : budget2022Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => ({ stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }));
    if (!supplementary) {
      const result = number === 9 ? "全会一致" : "賛成多数";
      reviews.push({ stage: "審査", date: "2022-03-22", label: `予算特別委員会で${result}により原案を可決すべきものと決定`, url: minutesUrl(1158) });
    }
    civic.billDetails[`r04-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2022-02-21", label: `${agenda}として本会議で上程`, url: february21R04Plenary },
        { stage: "委員会付託", date: "2022-02-21", label: "予算特別委員会へ付託", url: february21R04Plenary },
        ...reviews,
        supplementary ? march7R04Decision : march25R04Decision
      ]
    };
  }

  for (const [number, agenda, date, url, label] of [
    ["議員提出第1号議案", 1, "2022-03-07", march7R04Plenary, "本会議で原案可決"],
    ["第35号議案", 1, "2022-03-25", march25R04Plenary, "本会議で原案に同意"],
    ...[36, 37, 38].map(number => [
      `第${number}号議案`, number - 34, "2022-03-25", march25R04Plenary,
      "本会議で一括採決し、区長推薦のとおり賛成と決定"
    ])
  ]) {
    civic.billDetails[`r04-1t:${number}`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  const may27R04Plenary = minutesUrl(772);
  const may27R04Date = "2022-05-27";
  civic.billDetails["r04-1r:第39号議案"] = {
    timeline: [
      { stage: "上程", date: may27R04Date, label: "追加日程第1として本会議で上程", url: may27R04Plenary },
      { stage: "委員会付託", date: may27R04Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: may27R04Plenary },
      ...[["区民委員会", 2928], ["厚生委員会", 3628], ["文教委員会", 5066]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: may27R04Date, label: `本会議の休憩中に${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: may27R04Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2232) },
      { stage: "表決", date: may27R04Date, label: "本会議で原案可決", url: may27R04Plenary }
    ]
  };

  const june24R04Plenary = minutesUrl(632);
  const july7R04Plenary = minutesUrl(634);
  const july7R04Date = "2022-07-07";
  const july7R04Decision = { stage: "表決", date: july7R04Date, label: "本会議で原案可決", url: july7R04Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2236, [43, 44, 45, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 63]],
    ["厚生委員会", 3632, [46, 47]],
    ["建設委員会", 4352, [48, 62]],
    ["文教委員会", 5070, [49, 50]]
  ]) {
    for (const number of numbers) {
      // 6月24日の日程では第63号が第21、第62号が第22に並ぶ。
      const agenda = number === 62 ? 22 : number === 63 ? 21 : number - 41;
      civic.billDetails[`r04-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2022-06-24", label: `日程第${agenda}として本会議で上程`, url: june24R04Plenary },
          { stage: "委員会付託", date: "2022-06-24", label: `${committee}へ付託`, url: june24R04Plenary },
          { stage: "審査", date: "2022-06-27", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july7R04Decision
        ]
      };
    }
  }
  civic.billDetails["r04-2t:第42号議案"] = {
    timeline: [
      { stage: "上程", date: "2022-06-24", label: "日程第23として本会議で上程", url: june24R04Plenary },
      { stage: "委員会付託", date: "2022-06-24", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june24R04Plenary },
      ...[["区民委員会", 2932], ["建設委員会", 4352], ["文教委員会", 5070]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2022-06-27", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2022-06-28", label: "総務委員会で総合審査・採決", url: minutesUrl(2238) },
      july7R04Decision
    ]
  };

  for (const [id, agenda, date, url, label] of [
    ["r04-1r:第40号議案", 2, may27R04Date, may27R04Plenary, "本会議で起立多数により原案に同意"],
    ["r04-1r:第41号議案", 3, may27R04Date, may27R04Plenary, "本会議で起立多数により原案に同意"],
    ...[64, 65, 66, 67, 68].map(number => [
      `r04-2t:第${number}号議案`, number - 63, july7R04Date, july7R04Plenary,
      "本会議で一括採決し、区長推薦のとおり賛成と決定"
    ]),
    ["r04-2t:議員提出第2号議案", 6, july7R04Date, july7R04Plenary, "本会議で原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  // 令和4年第3回定例会は、10月28日に推薦議案、11月2日に補正予算を議決した。
  const october28R04Plenary = minutesUrl(638);
  const november25R04Plenary = minutesUrl(642);
  const november25R04Decision = { stage: "表決", date: "2022-11-25", label: "本会議で原案可決", url: november25R04Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2246, [70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 92, 93, 94, 95, 96]],
    ["区民委員会", 2942, [81]],
    ["文教委員会", 5080, [82, 85, 86, 87, 88, 89, 90, 91]],
    ["厚生委員会", 3642, [83, 84]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r04-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2022-10-28", label: `日程第${number - 64}として本会議で上程`, url: october28R04Plenary },
          { stage: "委員会付託", date: "2022-10-28", label: `${committee}へ付託`, url: october28R04Plenary },
          { stage: "審査", date: "2022-10-31", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          november25R04Decision
        ]
      };
    }
  }
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2250, [97, 98]],
    ["文教委員会", 5084, [99, 100]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r04-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2022-11-25", label: `追加日程第${number - 96}として本会議で上程`, url: november25R04Plenary },
          { stage: "委員会付託", date: "2022-11-25", label: `${committee}へ付託`, url: november25R04Plenary },
          { stage: "審査", date: "2022-11-25", label: `本会議の休憩中に${committee}で審査・採決`, url: minutesUrl(documentId) },
          november25R04Decision
        ]
      };
    }
  }
  civic.billDetails["r04-3t:第69号議案"] = {
    timeline: [
      { stage: "上程", date: "2022-10-28", label: "日程第33として本会議で上程", url: october28R04Plenary },
      { stage: "委員会付託", date: "2022-10-28", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: october28R04Plenary },
      ...[["区民委員会", 2942], ["厚生委員会", 3642], ["文教委員会", 5080]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2022-10-31", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2022-11-01", label: "総務委員会で総合審査・採決", url: minutesUrl(2248) },
      { stage: "表決", date: "2022-11-02", label: "本会議で原案可決", url: minutesUrl(640) }
    ]
  };

  // 第3回定例会の日程第34〜38で上程された令和3年度決算。各会計の審査日だけを記録する。
  const settlement2021Reviews = [
    ["2022-11-08", 1516, [34]],
    ["2022-11-09", 1518, [34]],
    ["2022-11-11", 1520, [34, 35, 36, 37]],
    ["2022-11-14", 1522, [34]],
    ["2022-11-15", 1524, [34, 38]],
    ["2022-11-17", 1526, [34]]
  ];
  for (const [key, agenda, outcome] of [
    ["settlement-2021-general", 34, "一括採決の結果、起立多数により認定"],
    ["settlement-2021-national-health", 35, "単独採決の結果、起立多数により認定"],
    ["settlement-2021-late-elderly", 36, "一括採決の結果、起立多数により認定"],
    ["settlement-2021-nursing-care", 37, "一括採決の結果、起立多数により認定"],
    ["settlement-2021-disaster-recovery", 38, "異議なしにより認定"]
  ]) {
    const committeeResult = agenda === 38 ? "全会一致" : "賛成多数";
    civic.billDetails[`r04-3t:${key}`] = {
      timeline: [
        { stage: "上程", date: "2022-10-28", label: `日程第${agenda}として本会議で上程`, url: october28R04Plenary },
        { stage: "委員会付託", date: "2022-10-28", label: "決算特別委員会へ付託", url: october28R04Plenary },
        ...settlement2021Reviews.filter(([, , agendas]) => agendas.includes(agenda))
          .map(([date, documentId]) => (
            { stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) }
          )),
        { stage: "審査", date: "2022-11-22", label: `決算特別委員会で${committeeResult}により認定すべきものと決定`, url: minutesUrl(1528) },
        { stage: "表決", date: "2022-11-25", label: `本会議で${outcome}`, url: november25R04Plenary }
      ]
    };
  }

  // 第4回定例会の最終日は、翌年の1月12日。
  const december21R04Plenary = minutesUrl(646);
  const january12R04Plenary = minutesUrl(650);
  const january12R04Decision = { stage: "表決", date: "2023-01-12", label: "本会議で原案可決", url: january12R04Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2252, [102, 103, 104, 105, 106, 112, 113, 114]],
    ["区民委員会", 2946, [107, 115]],
    ["文教委員会", 5086, [108, 109, 117, 118]],
    ["建設委員会", 4366, [110, 111, 116]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r04-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2022-12-21", label: `日程第${number - 97}として本会議で上程`, url: december21R04Plenary },
          { stage: "委員会付託", date: "2022-12-21", label: `${committee}へ付託`, url: december21R04Plenary },
          { stage: "審査", date: "2022-12-22", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          january12R04Decision
        ]
      };
    }
  }
  civic.billDetails["r04-4t:第101号議案"] = {
    timeline: [
      { stage: "上程", date: "2022-12-21", label: "日程第22として本会議で上程", url: december21R04Plenary },
      { stage: "委員会付託", date: "2022-12-21", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: december21R04Plenary },
      ...[["区民委員会", 2946], ["厚生委員会", 3646], ["建設委員会", 4366], ["文教委員会", 5086]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2022-12-22", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2022-12-23", label: "総務委員会で総合審査・採決", url: minutesUrl(2254) },
      { stage: "表決", date: "2022-12-23", label: "本会議で原案可決", url: minutesUrl(648) }
    ]
  };
  civic.billDetails["r04-4t:議員提出第5号議案"] = {
    timeline: [
      { stage: "上程", date: "2022-12-21", label: "追加日程第1として本会議で上程", url: december21R04Plenary },
      { stage: "委員会付託", date: "2022-12-21", label: "議会運営委員会へ付託", url: december21R04Plenary },
      { stage: "審査", date: "2023-01-11", label: "議会運営委員会で審査・採決", url: minutesUrl(5492) },
      january12R04Decision
    ]
  };
  civic.billDetails["r04-4t:第120号議案"] = {
    timeline: [
      { stage: "上程", date: "2023-01-12", label: "追加日程第1として本会議で上程", url: january12R04Plenary },
      { stage: "委員会付託", date: "2023-01-12", label: "総務委員会へ付託", url: january12R04Plenary },
      { stage: "審査", date: "2023-01-12", label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(2256) },
      january12R04Decision
    ]
  };
  civic.billDetails["r04-4t:第119号議案"] = {
    timeline: [
      { stage: "上程", date: "2023-01-12", label: "追加日程第2として本会議で上程", url: january12R04Plenary },
      { stage: "委員会付託", date: "2023-01-12", label: "歳出予算の補正は厚生委員会、総合審査は総務委員会へ付託", url: january12R04Plenary },
      { stage: "審査", date: "2023-01-12", label: "本会議の休憩中に厚生委員会で所管分を審査・採決", url: minutesUrl(3650) },
      { stage: "審査", date: "2023-01-12", label: "総務委員会で総合審査・採決", url: minutesUrl(2256) },
      january12R04Decision
    ]
  };

  for (const [id, agenda, date, url, label] of [
    ["r04-3t:議員提出第3号議案", 1, "2022-10-28", october28R04Plenary, "本会議で起立多数により原案可決"],
    ["r04-3t:議員提出第4号議案", 5, "2022-11-25", november25R04Plenary, "本会議で原案可決"],
    ["r04-4t:第121号議案", 3, "2023-01-12", january12R04Plenary, "本会議で原案に同意"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  // 令和5年第1回定例会は、前年度の補正予算4議案を3月9日に先行議決した。
  const february24R05Plenary = minutesUrl(656);
  const march28R05Plenary = minutesUrl(660);
  const march9R05Decision = { stage: "表決", date: "2023-03-09", label: "本会議で原案可決", url: minutesUrl(658) };
  const march28R05Decision = { stage: "表決", date: "2023-03-28", label: "本会議で原案可決", url: march28R05Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2260, [10, 27]],
    ["区民委員会", 2952, [11]],
    ["文教委員会", 5092, [12, 13, 14, 15, 16, 26]],
    ["厚生委員会", 3654, [17, 18, 19, 20, 28]],
    ["建設委員会", 4372, [21, 22, 23, 24, 25]]
  ]) {
    for (const number of numbers) {
      const agenda = number === 28 ? "追加日程第1" : `日程第${number - 8}`;
      civic.billDetails[`r05-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2023-02-24", label: `${agenda}として本会議で上程`, url: february24R05Plenary },
          { stage: "委員会付託", date: "2023-02-24", label: `${committee}へ付託`, url: february24R05Plenary },
          { stage: "審査", date: "2023-02-27", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          march28R05Decision
        ]
      };
    }
  }

  const budget2023Reviews = [
    ["2023-03-07", 1164, [5]],
    ["2023-03-09", 1166, [5]],
    ["2023-03-10", 1168, [5, 6, 7, 8]],
    ["2023-03-13", 1170, [5]],
    ["2023-03-15", 1172, [5, 9]],
    ["2023-03-16", 1174, [5]]
  ];
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2023-03-06", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(1162) }]
      : budget2023Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => ({ stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }));
    if (!supplementary) {
      const result = number === 9 ? "全会一致" : "賛成多数";
      reviews.push({ stage: "審査", date: "2023-03-22", label: `予算特別委員会で${result}により原案を可決すべきものと決定`, url: minutesUrl(1176) });
    }
    civic.billDetails[`r05-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2023-02-24", label: `日程第${number + 19}として本会議で上程`, url: february24R05Plenary },
        { stage: "委員会付託", date: "2023-02-24", label: "予算特別委員会へ付託", url: february24R05Plenary },
        ...reviews,
        supplementary ? march9R05Decision : march28R05Decision
      ]
    };
  }

  const may26R05Plenary = minutesUrl(774);
  const may29R05Plenary = minutesUrl(776);
  const may26R05Date = "2023-05-26";
  const may29R05Date = "2023-05-29";
  for (const [id, agenda, date, url, label] of [
    ["r05-1t:第29号議案", 1, "2023-03-28", march28R05Plenary, "本会議で起立多数により原案に同意"],
    ["r05-1t:第30号議案", 2, "2023-03-28", march28R05Plenary, "本会議で区長推薦のとおり賛成と決定"],
    ["r05-1r:第33号議案", 1, may26R05Date, may26R05Plenary, "本会議で起立多数により原案に同意"],
    ["r05-1r:第34号議案", 2, may26R05Date, may26R05Plenary, "本会議で起立多数により原案に同意"],
    ["r05-1r:議員提出第1号議案", 3, may26R05Date, may26R05Plenary, "本会議で起立多数により原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  // 第1回臨時会は5月26日の散会後に所管別審査、5月29日に総合審査と本会議の採決を行った。
  civic.billDetails["r05-1r:第32号議案"] = {
    timeline: [
      { stage: "上程", date: may26R05Date, label: "追加日程第9として本会議で上程", url: may26R05Plenary },
      { stage: "委員会付託", date: may26R05Date, label: "文教委員会へ付託", url: may26R05Plenary },
      { stage: "審査", date: may26R05Date, label: "本会議の散会後に文教委員会で審査・採決", url: minutesUrl(5096) },
      { stage: "表決", date: may29R05Date, label: "本会議で専決処分を承認", url: may29R05Plenary }
    ]
  };
  civic.billDetails["r05-1r:第31号議案"] = {
    timeline: [
      { stage: "上程", date: may26R05Date, label: "追加日程第10として本会議で上程", url: may26R05Plenary },
      { stage: "委員会付託", date: may26R05Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: may26R05Plenary },
      ...[["区民委員会", 2956], ["厚生委員会", 3658], ["建設委員会", 4376], ["文教委員会", 5096]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: may26R05Date, label: `本会議の散会後に${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: may29R05Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2264) },
      { stage: "表決", date: may29R05Date, label: "本会議で原案可決", url: may29R05Plenary }
    ]
  };

  // 令和5年第2回定例会は、6月30日の日程第2〜29と追加日程を照合した。
  const june30R05Plenary = minutesUrl(664);
  const july11R05Plenary = minutesUrl(666);
  const july11R05Decision = { stage: "表決", date: "2023-07-11", label: "本会議で原案可決", url: july11R05Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2268, [36, 37, 38, 39, 40, 41, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 62]],
    ["区民委員会", 2960, [58, 59]],
    ["厚生委員会", 3662, [42, 60]],
    ["建設委員会", 4380, [43, 61]],
    ["文教委員会", 5100, [44, 45, 46, 47]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r05-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2023-06-30", label: `日程第${number - 34}として本会議で上程`, url: june30R05Plenary },
          { stage: "委員会付託", date: "2023-06-30", label: `${committee}へ付託`, url: june30R05Plenary },
          { stage: "審査", date: "2023-07-03", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july11R05Decision
        ]
      };
    }
  }
  civic.billDetails["r05-2t:第35号議案"] = {
    timeline: [
      { stage: "上程", date: "2023-06-30", label: "日程第29として本会議で上程", url: june30R05Plenary },
      { stage: "委員会付託", date: "2023-06-30", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june30R05Plenary },
      ...[["区民委員会", 2960], ["厚生委員会", 3662], ["建設委員会", 4380], ["文教委員会", 5100]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2023-07-03", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2023-07-04", label: "総務委員会で総合審査・採決", url: minutesUrl(2270) },
      july11R05Decision
    ]
  };
  for (const [number, agenda, date, url, label] of [
    ["第63号議案", 1, "2023-06-30", june30R05Plenary, "本会議で全会一致により原案に同意"],
    ["議員提出第2号議案", 2, "2023-06-30", june30R05Plenary, "本会議で原案可決"],
    ["第64号議案", 1, "2023-07-11", july11R05Plenary, "本会議で区長推薦のとおり賛成と決定"]
  ]) {
    civic.billDetails[`r05-2t:${number}`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  const december27R05Plenary = minutesUrl(778);
  const december27R05Date = "2023-12-27";
  civic.billDetails["r05-2r:第104号議案"] = {
    timeline: [
      { stage: "上程", date: december27R05Date, label: "日程第2として本会議で上程", url: december27R05Plenary },
      { stage: "委員会付託", date: december27R05Date, label: "厚生委員会へ付託", url: december27R05Plenary },
      { stage: "審査", date: december27R05Date, label: "本会議の休憩中に厚生委員会で審査・採決", url: minutesUrl(3680) },
      { stage: "表決", date: december27R05Date, label: "本会議で専決処分を承認", url: december27R05Plenary }
    ]
  };
  civic.billDetails["r05-2r:第103号議案"] = {
    timeline: [
      { stage: "上程", date: december27R05Date, label: "日程第3として本会議で上程", url: december27R05Plenary },
      { stage: "委員会付託", date: december27R05Date, label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: december27R05Plenary },
      ...[["区民委員会", 2978], ["厚生委員会", 3680], ["文教委員会", 5118]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: december27R05Date, label: `本会議の休憩中に${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: december27R05Date, label: "総務委員会で総合審査・採決", url: minutesUrl(2286) },
      { stage: "表決", date: december27R05Date, label: "本会議で原案可決", url: december27R05Plenary }
    ]
  };

  // 令和5年第3回定例会では、人事2件を9月22日に即決した。
  const september22R05Plenary = minutesUrl(670);
  const october24R05Plenary = minutesUrl(672);
  const october24R05Decision = { stage: "表決", date: "2023-10-24", label: "本会議で原案可決", url: october24R05Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2276, [69, 70, 75]],
    ["厚生委員会", 3670, [66, 71, 72]],
    ["文教委員会", 5108, [67, 68]]
  ]) {
    for (const number of numbers) {
      const agenda = number === 75 ? "追加日程第3" : `日程第${number - 64}`;
      civic.billDetails[`r05-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2023-09-22", label: `${agenda}として本会議で上程`, url: september22R05Plenary },
          { stage: "委員会付託", date: "2023-09-22", label: `${committee}へ付託`, url: september22R05Plenary },
          { stage: "審査", date: "2023-09-25", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          october24R05Decision
        ]
      };
    }
  }
  civic.billDetails["r05-3t:第65号議案"] = {
    timeline: [
      { stage: "上程", date: "2023-09-22", label: "日程第9として本会議で上程", url: september22R05Plenary },
      { stage: "委員会付託", date: "2023-09-22", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: september22R05Plenary },
      ...[["区民委員会", 2968], ["厚生委員会", 3670], ["建設委員会", 4388], ["文教委員会", 5108]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2023-09-25", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2023-09-26", label: "総務委員会で総合審査・採決", url: minutesUrl(2278) },
      october24R05Decision
    ]
  };

  // 日程第10〜14の決算認定5会計。会議録に議案番号の記載がないため、会計別の識別子を使う。
  const settlement2022Reviews = [
    ["2023-10-02", 1532, [10]],
    ["2023-10-03", 1534, [10]],
    ["2023-10-05", 1536, [10, 11, 12, 13]],
    ["2023-10-06", 1538, [10]],
    ["2023-10-10", 1540, [10, 14]],
    ["2023-10-16", 1542, [10]]
  ];
  for (const [key, agenda] of [
    ["settlement-2022-general", 10],
    ["settlement-2022-national-health", 11],
    ["settlement-2022-late-elderly", 12],
    ["settlement-2022-nursing-care", 13],
    ["settlement-2022-disaster-recovery", 14]
  ]) {
    const unanimous = agenda === 14;
    const committeeResult = unanimous ? "全会一致" : "賛成多数";
    civic.billDetails[`r05-3t:${key}`] = {
      timeline: [
        { stage: "上程", date: "2023-09-22", label: `日程第${agenda}として本会議で上程`, url: september22R05Plenary },
        { stage: "委員会付託", date: "2023-09-22", label: "決算特別委員会へ付託", url: september22R05Plenary },
        ...settlement2022Reviews.filter(([, , agendas]) => agendas.includes(agenda))
          .map(([date, documentId]) => (
            { stage: "審査", date, label: "決算特別委員会で審査", url: minutesUrl(documentId) }
          )),
        { stage: "審査", date: "2023-10-19", label: `決算特別委員会で${committeeResult}により認定すべきものと決定`, url: minutesUrl(1544) },
        { stage: "表決", date: "2023-10-24", label: unanimous ? "本会議で異議なしにより認定" : "本会議で一括採決の結果、起立多数により認定", url: october24R05Plenary }
      ]
    };
  }

  // 第4回定例会の給与・報酬関係8議案は、11月28日に上程と委員会審査、30日に採決。
  const november24R05Plenary = minutesUrl(676);
  const november28R05Plenary = minutesUrl(678);
  const december6R05Plenary = minutesUrl(682);
  const november30R05Decision = { stage: "表決", date: "2023-11-30", label: "本会議で原案可決", url: minutesUrl(680) };
  const december6R05Decision = { stage: "表決", date: "2023-12-06", label: "本会議で原案可決", url: december6R05Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2282, [77, 85, 92, 93]],
    ["区民委員会", 2974, [78, 79]],
    ["厚生委員会", 3676, [83, 87, 88, 89, 90, 91, 94]],
    ["文教委員会", 5114, [80, 81, 82, 84, 86]],
    ["総務委員会", 2284, [95, 96, 97, 98, 99, 100]],
    ["文教委員会", 5116, [101, 102]]
  ]) {
    for (const number of numbers) {
      const id = `r05-4t:第${number}号議案`;
      const earlyVote = number >= 95;
      const agenda = number === 94 ? "追加日程第1" : `日程第${number - (earlyVote ? 94 : 75)}`;
      const introductionDate = earlyVote ? "2023-11-28" : "2023-11-24";
      const introductionUrl = earlyVote ? november28R05Plenary : november24R05Plenary;
      const existing = civic.billDetails[id];
      civic.billDetails[id] = {
        ...existing,
        timeline: [
          ...(existing?.timeline || []),
          { stage: "上程", date: introductionDate, label: `${agenda}として本会議で上程`, url: introductionUrl },
          { stage: "委員会付託", date: introductionDate, label: `${committee}へ付託`, url: introductionUrl },
          { stage: "審査", date: earlyVote ? "2023-11-28" : "2023-11-27", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          earlyVote ? november30R05Decision : december6R05Decision
        ]
      };
    }
  }
  civic.billDetails["r05-4t:第76号議案"] = {
    timeline: [
      { stage: "上程", date: "2023-11-24", label: "日程第19として本会議で上程", url: november24R05Plenary },
      { stage: "委員会付託", date: "2023-11-24", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: november24R05Plenary },
      ...[["区民委員会", 2974], ["厚生委員会", 3676], ["建設委員会", 4394], ["文教委員会", 5114]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2023-11-27", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2023-11-28", label: "総務委員会で総合審査・採決", url: minutesUrl(2284) },
      december6R05Decision
    ]
  };

  for (const [id, agenda, date, url, label] of [
    ["r05-3t:第73号議案", 1, "2023-09-22", september22R05Plenary, "本会議で起立多数により原案に同意"],
    ["r05-3t:第74号議案", 2, "2023-09-22", september22R05Plenary, "本会議で原案に同意"],
    ["r05-3t:議員提出第3号議案", 1, "2023-10-24", october24R05Plenary, "本会議で原案可決"],
    ["r05-3t:議員提出第4号議案", 2, "2023-10-24", october24R05Plenary, "本会議で起立少数により否決"],
    ["r05-4t:議員提出第5号議案", 1, "2023-12-06", december6R05Plenary, "本会議で原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  const december25R07Plenary = minutesUrl(7247);
  const december25R07Date = "2025-12-25";
  civic.billDetails["r07-2r:第144号議案"] = {
    timeline: [
      { stage: "上程", date: december25R07Date, label: "日程第2として本会議で上程", url: december25R07Plenary },
      { stage: "委員会付託", date: december25R07Date, label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: december25R07Plenary },
      { stage: "審査", date: december25R07Date, label: "本会議の休憩中に区民委員会で所管分を審査・採決", url: minutesUrl(7287) },
      { stage: "審査", date: december25R07Date, label: "本会議の休憩中に文教委員会で所管分を審査・採決", url: minutesUrl(7281) },
      { stage: "審査", date: december25R07Date, label: "総務委員会で総合審査・採決", url: minutesUrl(7289) },
      { stage: "表決", date: december25R07Date, label: "本会議で原案可決", url: december25R07Plenary }
    ]
  };

  // 令和6年第1回定例会は、2月29日と3月7日に一部の議案を先行議決した。
  const february22Plenary = minutesUrl(688);
  const march7R06Plenary = minutesUrl(692);
  const march27R06Plenary = minutesUrl(694);
  const march27R06Decision = { stage: "表決", date: "2024-03-27", label: "本会議で原案可決", url: march27R06Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 2290, [10, 11, 12, 13, 14, 15, 16, 31, 32, 35]],
    ["区民委員会", 2982, [17]],
    ["文教委員会", 5122, [18, 19, 20, 30, 33]],
    ["厚生委員会", 3684, [21, 22, 23, 24, 25, 26, 27, 34, 36]],
    ["建設委員会", 4400, [28, 29]]
  ]) {
    for (const number of numbers) {
      const agenda = number >= 35 ? `追加日程第${number - 34}` : `日程第${number - 8}`;
      let decision = march27R06Decision;
      if (number === 17) {
        decision = { stage: "表決", date: "2024-02-29", label: "本会議で原案可決", url: minutesUrl(690) };
      }
      if (number === 35) {
        decision = { ...march27R06Decision, label: "本会議で特別多数議決により原案可決（賛成35票・反対5票）" };
      }
      civic.billDetails[`r06-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2024-02-22", label: `${agenda}として本会議で上程`, url: february22Plenary },
          { stage: "委員会付託", date: "2024-02-22", label: `${committee}へ付託`, url: february22Plenary },
          { stage: "審査", date: "2024-02-26", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          decision
        ]
      };
    }
  }

  const budget2024Reviews = [
    ["2024-03-05", 6687, [5]],
    ["2024-03-07", 6689, [5]],
    ["2024-03-08", 6691, [5, 6, 7, 8]],
    ["2024-03-11", 6693, [5]],
    ["2024-03-12", 6695, [5, 9]],
    ["2024-03-15", 6697, [5]]
  ];
  const march7R06Decision = { stage: "表決", date: "2024-03-07", label: "本会議で原案可決", url: march7R06Plenary };
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2024-03-04", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(6685) }]
      : budget2024Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => ({ stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }));
    if (!supplementary) {
      const label = number === 5 || number === 6
        ? "予算特別委員会で第5・6号の修正案を一括して否決し、原案を可決すべきものと決定"
        : "予算特別委員会で原案を可決すべきものと決定";
      reviews.push({ stage: "審査", date: "2024-03-21", label, url: minutesUrl(6699) });
    }
    civic.billDetails[`r06-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2024-02-22", label: `日程第${number + 26}として本会議で上程`, url: february22Plenary },
        { stage: "委員会付託", date: "2024-02-22", label: "予算特別委員会へ付託", url: february22Plenary },
        ...reviews,
        supplementary ? march7R06Decision : march27R06Decision
      ]
    };
  }

  const april23Plenary = minutesUrl(780);
  for (const [id, agenda, date, url, label] of [
    ["r06-1t:第37号議案", 1, "2024-03-07", march7R06Plenary, "本会議で起立多数により原案に同意"],
    ["r06-1t:第38号議案", 1, "2024-03-27", march27R06Plenary, "本会議で原案に同意"],
    ["r06-1t:第39号議案", 2, "2024-03-27", march27R06Plenary, "本会議で原案に同意"],
    ["r06-1t:第40号議案", 3, "2024-03-27", march27R06Plenary, "本会議で区長推薦のとおり賛成と決定"],
    ["r06-1t:議員提出第1号議案", 4, "2024-03-27", march27R06Plenary, "本会議で起立多数により原案可決"],
    ["r06-1r:議員提出第2号議案", 1, "2024-04-23", april23Plenary, "本会議で起立多数により原案可決"]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: `追加日程第${agenda}として本会議で上程`, url },
        { stage: "表決", date, label, url }
      ]
    };
  }

  // 第1回臨時会は、休憩中に付託議案2件を審査した。
  const april23Date = "2024-04-23";
  const april23GeneralCommittee = minutesUrl(6679);
  civic.billDetails["r06-1r:第42号議案"] = {
    timeline: [
      { stage: "上程", date: april23Date, label: "日程第2として本会議で上程", url: april23Plenary },
      { stage: "委員会付託", date: april23Date, label: "総務委員会へ付託", url: april23Plenary },
      { stage: "審査", date: april23Date, label: "本会議の休憩中に総務委員会で審査・採決", url: april23GeneralCommittee },
      { stage: "表決", date: april23Date, label: "本会議で専決処分を承認", url: april23Plenary }
    ]
  };
  civic.billDetails["r06-1r:第41号議案"] = {
    timeline: [
      { stage: "上程", date: april23Date, label: "日程第3として本会議で上程", url: april23Plenary },
      { stage: "委員会付託", date: april23Date, label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: april23Plenary },
      { stage: "審査", date: april23Date, label: "本会議の休憩中に厚生委員会で所管分を審査・採決", url: minutesUrl(6677) },
      { stage: "審査", date: april23Date, label: "本会議の休憩中に文教委員会で所管分を審査・採決", url: minutesUrl(6673) },
      { stage: "審査", date: april23Date, label: "総務委員会で総合審査・採決", url: april23GeneralCommittee },
      { stage: "表決", date: april23Date, label: "本会議で原案可決", url: april23Plenary }
    ]
  };

  // 令和6年第2回定例会は、6月28日に付託した29議案と7月10日に追加上程した2議案を議決した。
  const june28Plenary = minutesUrl(6739);
  const july10Plenary = minutesUrl(6741);
  const july10Decision = { stage: "表決", date: "2024-07-10", label: "本会議で原案可決", url: july10Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 6753, [46, 47, 48, 62, 63, 64, 65, 66, 67, 68, 72, 73]],
    ["文教委員会", 6745, [49, 50, 51, 52, 53, 54, 60, 61, 69]],
    ["厚生委員会", 6749, [55, 56, 57, 70, 71]],
    ["建設委員会", 6747, [58, 59]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r06-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2024-06-28", label: `日程第${number - 44}として本会議で上程`, url: june28Plenary },
          { stage: "委員会付託", date: "2024-06-28", label: `${committee}へ付託`, url: june28Plenary },
          { stage: "審査", date: "2024-07-01", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july10Decision
        ]
      };
    }
  }

  civic.billDetails["r06-2t:第45号議案"] = {
    timeline: [
      { stage: "上程", date: "2024-06-28", label: "日程第30として本会議で上程", url: june28Plenary },
      { stage: "委員会付託", date: "2024-06-28", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june28Plenary },
      ...[["区民委員会", 6751], ["厚生委員会", 6749], ["建設委員会", 6747], ["文教委員会", 6745]]
        .map(([committee, documentId]) => (
          { stage: "審査", date: "2024-07-01", label: `${committee}で所管分を審査・採決`, url: minutesUrl(documentId) }
        )),
      { stage: "審査", date: "2024-07-02", label: "総務委員会で総合審査・採決", url: minutesUrl(6763) },
      july10Decision
    ]
  };

  civic.billDetails["r06-2t:第74号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2024-07-10", label: "追加日程第1として本会議で上程", url: july10Plenary },
      { stage: "表決", date: "2024-07-10", label: "本会議で原案に同意", url: july10Plenary }
    ]
  };
  civic.billDetails["r06-2t:議員提出第3号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2024-07-10", label: "追加日程第2として本会議で上程", url: july10Plenary },
      july10Decision
    ]
  };

  // 令和6年第2回臨時会の監査委員選任2件は、5月27日の追加日程でそれぞれ即決した。
  const may27Plenary = minutesUrl(6651);
  for (const [number, agenda] of [[43, 1], [44, 2]]) {
    civic.billDetails[`r06-2r:第${number}号議案`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date: "2024-05-27", label: `追加日程第${agenda}として本会議で上程`, url: may27Plenary },
        { stage: "表決", date: "2024-05-27", label: "本会議で起立多数により原案に同意", url: may27Plenary }
      ]
    };
  }

  // 令和6年第3回定例会は、補正予算2件を10月10日に先行して議決した。
  const september2024Plenary = minutesUrl(6807);
  const october10Plenary = minutesUrl(6809);
  const october25Plenary = minutesUrl(6811);
  const october25Decision = { stage: "表決", date: "2024-10-25", label: "本会議で原案可決", url: october25Plenary };
  for (const [committee, documentId, numbers] of [
    ["総務委員会", 6823, [76, 80, 81, 82, 85]],
    ["厚生委員会", 6819, [77, 84]],
    ["建設委員会", 6817, [78]],
    ["文教委員会", 6815, [79, 83]]
  ]) {
    for (const number of numbers) {
      civic.billDetails[`r06-3t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2024-09-20", label: `日程第${number - 74}として本会議で上程`, url: september2024Plenary },
          { stage: "委員会付託", date: "2024-09-20", label: `${committee}へ付託`, url: september2024Plenary },
          { stage: "審査", date: "2024-09-24", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          october25Decision
        ]
      };
    }
  }

  const october10Decision = { stage: "表決", date: "2024-10-10", label: "本会議で原案可決", url: october10Plenary };
  civic.billDetails["r06-3t:第75号議案"] = {
    timeline: [
      { stage: "上程", date: "2024-09-20", label: "日程第12として本会議で上程", url: september2024Plenary },
      { stage: "委員会付託", date: "2024-09-20", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: september2024Plenary },
      ...[["区民委員会", 6821], ["厚生委員会", 6819], ["建設委員会", 6817], ["文教委員会", 6815]].map(([committee, id]) => ({
        stage: "審査", date: "2024-09-24", label: `${committee}で所管分を審査・採決`, url: minutesUrl(id)
      })),
      { stage: "審査", date: "2024-09-25", label: "総務委員会で総合審査・採決", url: minutesUrl(6833) },
      october10Decision
    ]
  };

  civic.billDetails["r06-3t:第86号議案"] = {
    timeline: [
      { stage: "上程", date: "2024-10-10", label: "日程第2として本会議で上程", url: october10Plenary },
      { stage: "委員会付託", date: "2024-10-10", label: "総務委員会へ付託", url: october10Plenary },
      { stage: "審査", date: "2024-10-10", label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(6843) },
      october10Decision
    ]
  };

  civic.billDetails["r06-3t:議員提出第4号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2024-10-25", label: "追加日程第1として本会議で上程", url: october25Plenary },
      october25Decision
    ]
  };

  const december25_2024Plenary = minutesUrl(6891);
  civic.billDetails["r06-3r:第108号議案"] = {
    timeline: [
      { stage: "上程", date: "2024-12-25", label: "日程第2として本会議で上程", url: december25_2024Plenary },
      { stage: "委員会付託", date: "2024-12-25", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: december25_2024Plenary },
      ...[["区民委員会", 6901], ["厚生委員会", 6899], ["文教委員会", 6893]].map(([committee, id]) => ({
        stage: "審査", date: "2024-12-25", label: `休憩中に${committee}で所管分を審査・採決`, url: minutesUrl(id)
      })),
      { stage: "審査", date: "2024-12-25", label: "休憩中に総務委員会で総合審査・採決", url: minutesUrl(6903) },
      { stage: "表決", date: "2024-12-25", label: "本会議で原案可決", url: december25_2024Plenary }
    ]
  };

  // 令和6年第4回定例会では、11月26日上程の議案を11月28日に先行して採決した。
  const november22_2024Plenary = minutesUrl(6883);
  const november26_2024Plenary = minutesUrl(6885);
  const december5_2024Plenary = minutesUrl(6889);
  const december5_2024Decision = { stage: "表決", date: "2024-12-05", label: "本会議で原案可決", url: december5_2024Plenary };
  const november2024Reviews = [
    ["区民委員会", 6911, [96], false],
    ["文教委員会", 6905, [89, 90, 91, 97], false],
    ["総務委員会", 6913, [88, 92, 93, 94, 95, 98, 99], false],
    ["総務委員会", 6923, [100, 101, 102, 103, 104, 105], true],
    ["文教委員会", 6915, [106, 107], true]
  ];
  for (const [committee, documentId, numbers, early] of november2024Reviews) {
    const date = early ? "2024-11-26" : "2024-11-22";
    const url = early ? november26_2024Plenary : november22_2024Plenary;
    for (const number of numbers) {
      civic.billDetails[`r06-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date, label: `日程第${early ? number - 99 : number - 86}として本会議で上程`, url },
          { stage: "委員会付託", date, label: `${committee}へ付託`, url },
          { stage: "審査", date: early ? "2024-11-26" : "2024-11-25", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          early ? { stage: "表決", date: "2024-11-28", label: "本会議で原案可決", url: minutesUrl(6887) } : december5_2024Decision
        ]
      };
    }
  }

  civic.billDetails["r06-4t:第87号議案"] = {
    timeline: [
      { stage: "上程", date: "2024-11-22", label: "日程第14として本会議で上程", url: november22_2024Plenary },
      { stage: "委員会付託", date: "2024-11-22", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: november22_2024Plenary },
      { stage: "審査", date: "2024-11-25", label: "建設委員会で所管分を審査・採決", url: minutesUrl(6907) },
      { stage: "審査", date: "2024-11-25", label: "文教委員会で所管分を審査・採決", url: minutesUrl(6905) },
      { stage: "審査", date: "2024-11-26", label: "総務委員会で総合審査・採決", url: minutesUrl(6923) },
      december5_2024Decision
    ]
  };

  // 令和7年2月21日の付託、3月7日と26日の議決を委員会会議録と照合した。
  const february2025Plenary = minutesUrl(6993);
  const march7Decision = { stage: "表決", date: "2025-03-07", label: "本会議で原案可決", url: minutesUrl(6995) };
  const march26Plenary = minutesUrl(6997);
  const march26Decision = { stage: "表決", date: "2025-03-26", label: "本会議で原案可決", url: march26Plenary };
  const february2025Reviews = [
    ["総務委員会", 6961, [10, 11, 12, 13, 14, 15, 16, 35, 36, 37, 38, 39, 40, 52, 53, 54, 55]],
    ["区民委員会", 6959, [17, 18]],
    ["文教委員会", 6953, [19, 20, 21, 34, 57, 58, 59, 60, 61]],
    ["厚生委員会", 6957, [22, 23, 24, 25, 26, 27, 28, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 56]],
    ["建設委員会", 6955, [29, 30, 31, 32, 33]]
  ];
  for (const [committee, documentId, numbers] of february2025Reviews) {
    for (const number of numbers) {
      const agenda = number >= 52 ? `追加日程第${number - 51}` : `日程第${number - 8}`;
      civic.billDetails[`r07-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2025-02-21", label: `${agenda}として本会議で上程`, url: february2025Plenary },
          { stage: "委員会付託", date: "2025-02-21", label: `${committee}へ付託`, url: february2025Plenary },
          { stage: "審査", date: "2025-02-25", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          march26Decision
        ]
      };
    }
  }

  const budget2025Reviews = [
    ["2025-03-05", 7003, [5]],
    ["2025-03-07", 7005, [5]],
    ["2025-03-10", 7007, [5, 6, 7, 8]],
    ["2025-03-11", 7009, [5]],
    ["2025-03-13", 7011, [5, 9]],
    ["2025-03-17", 7013, [5]]
  ];
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2025-03-04", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(7001) }]
      : budget2025Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => ({ stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }));
    if (!supplementary) {
      const label = number === 5 || number === 6
        ? "予算特別委員会で第5・6号の修正案を一括して否決し、原案を可決"
        : "予算特別委員会で原案を可決";
      reviews.push({ stage: "審査", date: "2025-03-21", label, url: minutesUrl(7015) });
    }
    civic.billDetails[`r07-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2025-02-21", label: `日程第${number + 43}として本会議で上程`, url: february2025Plenary },
        { stage: "委員会付託", date: "2025-02-21", label: "予算特別委員会へ付託", url: february2025Plenary },
        ...reviews,
        supplementary ? march7Decision : march26Decision
      ]
    };
  }

  for (const number of [62, 63]) {
    civic.billDetails[`r07-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2025-03-26", label: `追加日程第${number - 61}として本会議で上程`, url: march26Plenary },
        { stage: "委員会付託", date: "2025-03-26", label: "総務委員会へ付託", url: march26Plenary },
        { stage: "審査", date: "2025-03-26", label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(6983) },
        march26Decision
      ]
    };
  }

  for (const [number, agenda, decision] of [
    ["議員提出第1号議案", 11, { stage: "表決", date: "2025-02-21", label: "本会議で原案可決", url: february2025Plenary }],
    ["第64号議案", 3, { ...march26Decision, label: "本会議で区長推薦のとおり賛成と決定" }],
    ["第65号議案", 4, { ...march26Decision, label: "本会議で区長推薦のとおり賛成と決定" }],
    ["第66号議案", 5, { ...march26Decision, label: "本会議で区長推薦のとおり賛成と決定" }],
    ["議員提出第2号議案", 6, march26Decision],
    ["議員提出第3号議案", 7, march26Decision]
  ]) {
    civic.billDetails[`r07-1t:${number}`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date: decision.date, label: `追加日程第${agenda}として本会議で上程`, url: decision.url },
        decision
      ]
    };
  }

  // 令和7年第1回臨時会では、休憩中に付託議案を審査し、同日に議決した。
  const may2025Plenary = minutesUrl(7035);
  const may2025BudgetReviews = [
    ["区民委員会", 7063], ["厚生委員会", 7061], ["文教委員会", 7057]
  ];
  civic.billDetails["r07-1r:第67号議案"] = {
    timeline: [
      { stage: "上程", date: "2025-05-27", label: "追加日程第2として本会議で上程", url: may2025Plenary },
      { stage: "委員会付託", date: "2025-05-27", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: may2025Plenary },
      ...may2025BudgetReviews.map(([committee, id]) => ({
        stage: "審査", date: "2025-05-27", label: `休憩中に${committee}で所管分を審査・採決`, url: minutesUrl(id)
      })),
      { stage: "審査", date: "2025-05-27", label: "休憩中に総務委員会で総合審査・採決", url: minutesUrl(7065) },
      { stage: "表決", date: "2025-05-27", label: "本会議で原案可決", url: may2025Plenary }
    ]
  };

  civic.billDetails["r07-1r:第68号議案"] = {
    timeline: [
      { stage: "上程", date: "2025-05-27", label: "追加日程第1として本会議で上程", url: may2025Plenary },
      { stage: "委員会付託", date: "2025-05-27", label: "総務委員会へ付託", url: may2025Plenary },
      { stage: "審査", date: "2025-05-27", label: "休憩中に総務委員会で審査・採決", url: minutesUrl(7065) },
      { stage: "表決", date: "2025-05-27", label: "本会議で専決処分を承認", url: may2025Plenary }
    ]
  };

  for (const [number, agenda] of [[69, 5], [70, 6]]) {
    civic.billDetails[`r07-1r:第${number}号議案`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date: "2025-05-27", label: `追加日程第${agenda}として本会議で上程`, url: may2025Plenary },
        { stage: "表決", date: "2025-05-27", label: "候補者本人を除斥し、監査委員の選任に同意", url: may2025Plenary }
      ]
    };
  }

  // 第2回定例会の6月27日の日程第4〜29と、7月10日の議決を照合した。
  const june2025Plenary = minutesUrl(7069);
  const july2025Plenary = minutesUrl(7071);
  const july2025Decision = { stage: "表決", date: "2025-07-10", label: "本会議で原案可決", url: july2025Plenary };
  const june2025Reviews = [
    ["総務委員会", 7103, [72, 73, 74, 75, 88, 89, 90, 91, 92, 93, 94, 96]],
    ["区民委員会", 7101, [95]],
    ["厚生委員会", 7099, [83]],
    ["建設委員会", 7097, [84]],
    ["文教委員会", 7095, [76, 77, 78, 79, 80, 81, 82, 85, 86, 87]]
  ];
  for (const [committee, documentId, numbers] of june2025Reviews) {
    for (const number of numbers) {
      civic.billDetails[`r07-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2025-06-27", label: `日程第${number - 68}として本会議で上程`, url: june2025Plenary },
          { stage: "委員会付託", date: "2025-06-27", label: `${committee}へ付託`, url: june2025Plenary },
          { stage: "審査", date: "2025-06-30", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          number === 95 ? { ...july2025Decision, label: "本会議で専決処分を承認" } : july2025Decision
        ]
      };
    }
  }

  civic.billDetails["r07-2t:第71号議案"] = {
    timeline: [
      { stage: "上程", date: "2025-06-27", label: "日程第29として本会議で上程", url: june2025Plenary },
      { stage: "委員会付託", date: "2025-06-27", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: june2025Plenary },
      ...june2025Reviews.slice(1).map(([committee, id]) => ({
        stage: "審査", date: "2025-06-30", label: `${committee}で所管分を審査・採決`, url: minutesUrl(id)
      })),
      { stage: "審査", date: "2025-07-01", label: "総務委員会で総合審査・採決", url: minutesUrl(7111) },
      july2025Decision
    ]
  };

  for (const number of [97, 98, 99, 100]) {
    civic.billDetails[`r07-2t:第${number}号議案`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date: "2025-07-10", label: `追加日程第${number - 96}として本会議で上程`, url: july2025Plenary },
        { ...july2025Decision, label: number === 97 ? "本会議で教育委員の任命に同意" : "本会議で区長推薦のとおり賛成と決定" }
      ]
    };
  }

  // 令和7年第4回定例会では、11月26日上程の議案を翌日に先行して採決した。
  const november21Plenary = minutesUrl(7239);
  const november26Plenary = minutesUrl(7241);
  const december5Plenary = minutesUrl(7245);
  const december5Decision = { stage: "表決", date: "2025-12-05", label: "本会議で原案可決", url: december5Plenary };
  const november2025Reviews = [
    ["区民委員会", 7197, [122, 131, 132], false],
    ["文教委員会", 7221, [123, 124, 133], false],
    ["総務委員会", 7271, [125, 126, 127, 128, 129, 130], false],
    ["総務委員会", 7275, [134, 135, 136, 137, 138, 139, 140], true],
    ["文教委員会", 7225, [141, 142, 143], true]
  ];
  for (const [committee, documentId, numbers, early] of november2025Reviews) {
    const date = early ? "2025-11-26" : "2025-11-21";
    const url = early ? november26Plenary : november21Plenary;
    for (const number of numbers) {
      civic.billDetails[`r07-4t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date, label: `日程第${early ? number - 133 : number - 120}として本会議で上程`, url },
          { stage: "委員会付託", date, label: `${committee}へ付託`, url },
          { stage: "審査", date: early ? "2025-11-26" : "2025-11-25", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          early ? { stage: "表決", date: "2025-11-27", label: "本会議で原案可決", url: minutesUrl(7243) } : december5Decision
        ]
      };
    }
  }

  civic.billDetails["r07-4t:第121号議案"] = {
    timeline: [
      { stage: "上程", date: "2025-11-21", label: "日程第14として本会議で上程", url: november21Plenary },
      { stage: "委員会付託", date: "2025-11-21", label: "歳出予算等の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: november21Plenary },
      { stage: "審査", date: "2025-11-25", label: "厚生委員会で所管分を審査・採決", url: minutesUrl(7223) },
      { stage: "審査", date: "2025-11-25", label: "建設委員会で所管分を審査・採決", url: minutesUrl(7269) },
      { stage: "審査", date: "2025-11-25", label: "文教委員会で所管分を審査・採決", url: minutesUrl(7221) },
      { stage: "審査", date: "2025-11-26", label: "総務委員会で総合審査・採決", url: minutesUrl(7275) },
      december5Decision
    ]
  };

  civic.billDetails["r07-4t:議員提出第5号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2025-12-05", label: "追加日程第1として本会議で上程", url: december5Plenary },
      december5Decision
    ]
  };

  // 令和8年第1回臨時会では、休憩中の審査と本会議での即決を区別する。
  const may2026Plenary = minutesUrl(7395);
  civic.billDetails["r08-1r:第56号"] = {
    timeline: [
      { stage: "上程", date: "2026-05-27", label: "追加日程第2として本会議で上程", url: may2026Plenary },
      { stage: "委員会付託", date: "2026-05-27", label: "歳出予算の補正は所管の常任委員会、総合審査は総務委員会へ付託", url: may2026Plenary },
      { stage: "審査", date: "2026-05-27", label: "休憩中に区民委員会で所管分を審査・採決", url: minutesUrl(7423) },
      { stage: "審査", date: "2026-05-27", label: "休憩中に厚生委員会で所管分を審査・採決", url: minutesUrl(7421) },
      { stage: "審査", date: "2026-05-27", label: "休憩中に総務委員会で総合審査・採決", url: minutesUrl(7425) },
      { stage: "表決", date: "2026-05-27", label: "本会議で原案可決", url: may2026Plenary }
    ]
  };

  civic.billDetails["r08-1r:第57号"] = {
    timeline: [
      { stage: "上程", date: "2026-05-27", label: "追加日程第1として本会議で上程", url: may2026Plenary },
      { stage: "委員会付託", date: "2026-05-27", label: "総務委員会へ付託", url: may2026Plenary },
      { stage: "審査", date: "2026-05-27", label: "休憩中に総務委員会で審査・採決", url: minutesUrl(7425) },
      { stage: "表決", date: "2026-05-27", label: "本会議で専決処分を承認", url: may2026Plenary }
    ]
  };

  civic.billDetails["r08-1r:第58号"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2026-05-27", label: "追加日程第3として本会議で上程", url: may2026Plenary },
      { stage: "表決", date: "2026-05-27", label: "候補者本人を除斥し、監査委員の選任に同意", url: may2026Plenary }
    ]
  };

  // 令和8年2月20日の付託、3月6日と27日の議決を委員会会議録と照合した。
  const february2026Plenary = minutesUrl(7351);
  const march6Decision = { stage: "表決", date: "2026-03-06", label: "本会議で原案可決", url: minutesUrl(7353) };
  const march27Plenary = minutesUrl(7355);
  const march27Decision = { stage: "表決", date: "2026-03-27", label: "本会議で原案可決", url: march27Plenary };
  const february2026Reviews = [
    ["総務委員会", 7321, [10, 11, 12, 13, 14, 15, 16, 17, 39, 40, 41, 42, 43, 44, 45, 46, 47]],
    ["文教委員会", 7313, [18, 19, 20, 21, 22, 23, 36, 37, 38]],
    ["厚生委員会", 7317, [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 48, 49, 51]],
    ["建設委員会", 7315, [34, 35, 50]]
  ];
  for (const [committee, documentId, numbers] of february2026Reviews) {
    for (const number of numbers) {
      const agenda = number === 51 ? "追加日程第1" : `日程第${number - 8}`;
      civic.billDetails[`r08-1t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2026-02-20", label: `${agenda}として本会議で上程`, url: february2026Plenary },
          { stage: "委員会付託", date: "2026-02-20", label: `${committee}へ付託`, url: february2026Plenary },
          { stage: "審査", date: "2026-02-24", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          number === 44 ? march6Decision : march27Decision
        ]
      };
    }
  }

  const budget2026Reviews = [
    ["2026-03-04", 7381, [5]],
    ["2026-03-06", 7383, [5]],
    ["2026-03-09", 7385, [5, 6, 7, 8]],
    ["2026-03-10", 7387, [5]],
    ["2026-03-12", 7389, [5, 9]],
    ["2026-03-16", 7391, [5]]
  ];
  for (let number = 1; number <= 9; number++) {
    const supplementary = number <= 4;
    const reviews = supplementary
      ? [{ stage: "審査", date: "2026-03-03", label: "予算特別委員会で補正予算を審査・採決", url: minutesUrl(7379) }]
      : budget2026Reviews.filter(([, , numbers]) => numbers.includes(number))
        .map(([date, documentId]) => ({ stage: "審査", date, label: "予算特別委員会で当初予算を審査", url: minutesUrl(documentId) }));
    if (!supplementary) {
      const label = number === 5 || number === 6
        ? "予算特別委員会で第5・6号の修正案を一括して否決し、原案を可決"
        : "予算特別委員会で原案を可決";
      reviews.push({ stage: "審査", date: "2026-03-23", label, url: minutesUrl(7393) });
    }
    civic.billDetails[`r08-1t:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2026-02-20", label: `日程第${number + 42}として本会議で上程`, url: february2026Plenary },
        { stage: "委員会付託", date: "2026-02-20", label: "予算特別委員会へ付託", url: february2026Plenary },
        ...reviews,
        supplementary ? march6Decision : march27Decision
      ]
    };
  }

  civic.billDetails["r08-1t:第52号議案"] = {
    timeline: [
      { stage: "上程", date: "2026-03-27", label: "追加日程第1として本会議で上程", url: march27Plenary },
      { stage: "委員会付託", date: "2026-03-27", label: "総務委員会へ付託", url: march27Plenary },
      { stage: "審査", date: "2026-03-27", label: "本会議の休憩中に総務委員会で審査・採決", url: minutesUrl(7345) },
      march27Decision
    ]
  };

  for (const [number, agenda, outcome] of [
    ["第53号議案", 2, "本会議で教育長の任命に同意"],
    ["第54号議案", 3, "本会議で教育委員の任命に同意"],
    ["第55号議案", 4, "本会議で区長推薦のとおり賛成と決定"],
    ["議員提出第1号議案", 5, "本会議で原案可決"],
    ["議員提出第2号議案", 6, "本会議で原案否決"]
  ]) {
    civic.billDetails[`r08-1t:${number}`] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date: "2026-03-27", label: `追加日程第${agenda}として本会議で上程`, url: march27Plenary },
        { stage: "表決", date: "2026-03-27", label: outcome, url: march27Plenary }
      ]
    };
  }

  // 令和8年6月26日の日程第2〜25、7月9日の日程第1〜24・追加日程第1を照合した。
  const june2026Plenary = minutesUrl(7447);
  const july2026Plenary = minutesUrl(7449);
  const july2026Decision = { stage: "表決", date: "2026-07-09", label: "本会議で原案可決", url: july2026Plenary };
  const june2026Reviews = [
    ["総務委員会", 7461, [60, 61, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 81, 82]],
    ["厚生委員会", 7457, [64]],
    ["建設委員会", 7455, [65, 66]],
    ["文教委員会", 7453, [62, 63, 67, 68, 69, 80]]
  ];
  for (const [committee, documentId, numbers] of june2026Reviews) {
    for (const number of numbers) {
      civic.billDetails[`r08-2t:第${number}号議案`] = {
        timeline: [
          { stage: "上程", date: "2026-06-26", label: `日程第${number - 58}として本会議で上程`, url: june2026Plenary },
          { stage: "委員会付託", date: "2026-06-26", label: `${committee}へ付託`, url: june2026Plenary },
          { stage: "審査", date: "2026-06-29", label: `${committee}で審査・採決`, url: minutesUrl(documentId) },
          july2026Decision
        ]
      };
    }
  }

  civic.billDetails["r08-2t:第59号議案"] = {
    timeline: [
      { stage: "上程", date: "2026-06-26", label: "日程第25として本会議で上程", url: june2026Plenary },
      { stage: "委員会付託", date: "2026-06-26", label: "歳出予算の補正等は所管の常任委員会、総合審査は総務委員会へ付託", url: june2026Plenary },
      { stage: "審査", date: "2026-06-29", label: "厚生委員会で所管分を審査・採決", url: minutesUrl(7457) },
      { stage: "審査", date: "2026-06-29", label: "建設委員会で所管分を審査・採決", url: minutesUrl(7455) },
      { stage: "審査", date: "2026-06-29", label: "文教委員会で所管分を審査・採決", url: minutesUrl(7453) },
      { stage: "審査", date: "2026-06-30", label: "総務委員会で総合審査・採決", url: minutesUrl(7471) },
      july2026Decision
    ]
  };

  civic.billDetails["r08-2t:第83号議案"] = {
    referral: "本会議で直ちに採決",
    committeeResult: "上程後の委員会審査なし",
    timeline: [
      { stage: "上程", date: "2026-07-09", label: "追加日程第1として本会議で上程", url: july2026Plenary },
      { stage: "表決", date: "2026-07-09", label: "本会議で区長推薦のとおり賛成と決定", url: july2026Plenary }
    ]
  };

  // 平成26年第2回臨時会では、休憩中の委員会審査を経て同日に議決した。
  const salarySession = minutesUrl(744);
  for (const [number, agenda, committee] of [[79, 2, "総務委員会"], [80, 3, "文教委員会"], [81, 4, "文教委員会"]]) {
    civic.billDetails[`h26-2r:第${number}号議案`] = {
      timeline: [
        { stage: "上程", date: "2014-11-28", label: `日程第${agenda}として本会議で上程`, url: salarySession },
        { stage: "委員会付託", date: "2014-11-28", label: `${committee}へ付託`, url: salarySession },
        { stage: "審査", date: "2014-11-28", label: `本会議の休憩中に${committee}で審査・採決`, url: salarySession },
        { stage: "表決", date: "2014-11-28", label: "本会議で原案可決", url: salarySession }
      ]
    };
  }

  for (const [id, date, documentId] of [
    ["h26-1r:第34号議案", "2014-05-27", 742],
    ["h28-1r:第51号議案", "2016-05-26", 750]
  ]) {
    civic.billDetails[id] = {
      referral: "本会議で直ちに採決",
      committeeResult: "上程後の委員会審査なし",
      timeline: [
        { stage: "上程", date, label: "追加日程第1として本会議で上程", url: minutesUrl(documentId) },
        { stage: "表決", date, label: "候補者本人を除斥し、監査委員の選任に同意", url: minutesUrl(documentId) }
      ]
    };
  }

  // 旧詳細URLの議案IDに、修正案と修正部分を除く原案の議決を結び付ける。
  civic.billDetails["h27-4t:record-widfa2"] = {
    timeline: [
      { stage: "上程", date: "2015-11-27", label: "追加日程第4として本会議で上程", url: minutesUrl(432) },
      { stage: "委員会付託", date: "2015-11-27", label: "区民委員会へ付託", url: minutesUrl(432) },
      { stage: "審査", date: "2015-11-30", label: "区民委員会で原案と修正案を審査・採決", url: minutesUrl(2738) },
      { stage: "表決", date: "2015-12-09", label: "修正案を可決", url: minutesUrl(436) },
      { stage: "表決", date: "2015-12-09", label: "修正部分を除く原案を可決", url: minutesUrl(436) }
    ]
  };

  const taxPetitionOutcome = [{
    stage: "議会からの意見書", date: "2025-10-23",
    text: "品川区議会は東京都に対し、令和8年度以降も固定資産税・都市計画税の軽減措置を継続するよう求める意見書を議決した。",
    source: {
      label: "令和7年10月23日 固定資産税・都市計画税の軽減措置の継続を求める意見書",
      url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/r07_03t_04.pdf",
      locator: "本文・日付"
    },
    relation: {
      label: "令和7年10月22日 議会運営委員会会議録（請願第12号・第17号との対応）",
      url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2025.10.22gu.pdf"
    }
  }];
  for (const id of ["p-r07-s12", "p-r07-s17"]) civic.petitionFollowup[id] = taxPetitionOutcome;
  const taxOpinion2001 = [{
    stage: "議会からの意見書", date: "2001-12-07",
    text: "品川区議会は東京都に対し、小規模住宅用地の都市計画税の軽減措置を平成14年度以降も継続するよう求める意見書を議決した。",
    source: {
      label: "平成13年12月7日 本会議会議録（請願第10号・第11号との対応、意見書の議決）",
      url: "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one",
      locator: "追加日程第1 議員提出第8号議案の提案理由と採決"
    }
  }];
  for (const id of ["p-h13-s10", "p-h13-s11"]) civic.petitionFollowup[id] = taxOpinion2001;
  for (const [numbers, documentId, date, agenda, opinion, text] of [
    [[5], 34, "2002-07-12", "追加日程第1", 5, "区議会は国に対し、東京法務局品川出張所の移転計画の撤回を求める意見書を議決した。"],
    [[8], 34, "2002-07-12", "追加日程第2", 6, "区議会は都市計画道路補助第29号線の計画廃止を求める意見書を議決した。"],
    [[15], 42, "2002-10-17", "追加議事日程（2）日程第4", 12, "区議会は区内の都立定時制高校の存続に関する意見書を議決し、都に対して関係者の意見を反映するよう求めた。"],
    [[16, 17], 42, "2002-10-17", "追加議事日程（2）日程第3", 11, "区議会は東京都に対し、小規模住宅用地の都市計画税の軽減措置を平成15年度以降も続けるよう求める意見書を議決した。"],
    [[18, 19], 42, "2002-10-17", "追加議事日程（2）日程第2", 10, "区議会は東京都に対し、小規模非住宅用地の固定資産税・都市計画税の減免措置を平成15年度以降も続けるよう求める意見書を議決した。"]
  ]) {
    const outcome = [{
      stage: "議会からの意見書", date, text,
      source: {
        label: "平成14年第" + (documentId === 34 ? 2 : 3) + "回定例会 本会議会議録",
        url: minutesUrl(documentId),
        locator: `${agenda} 議員提出第${opinion}号議案の提案理由と採決`
      }
    }];
    for (const number of numbers) civic.petitionFollowup[`p-h14-s${number}`] = outcome;
  }
  const taxOpinion2026 = [{
    stage: "議会からの意見書", date: "2026-10-23",
    text: "品川区議会は東京都に対し、令和9年度以降も固定資産税・都市計画税の軽減措置を継続するよう求める意見書を議決した。",
    source: {
      label: "令和8年10月23日 固定資産税・都市計画税の軽減措置の継続を求める意見書",
      url: "https://gikai.city.shinagawa.tokyo.jp/pass/20941.html",
      locator: "本文・議決日"
    },
    relation: {
      label: "令和8年10月22日 議会運営委員会会議録（請願第6号・第8号との対応）",
      url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2026.10.22gu.pdf"
    }
  }];
  for (const id of ["p-r08-s6", "p-r08-s8"]) civic.petitionFollowup[id] = taxOpinion2026;
  const newsletter = {
    label: "品川区議会だより第292号",
    url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/292/292_p6-7.pdf",
    locator: "7頁 採択した請願・陳情に対する区の対応について"
  };
  civic.petitionFollowup["p-r03-s12"] = [
    { stage: "行政による対応", date: "2022-04-26", text: "区は、隣地に集合住宅を計画した事業者に現状変更届の提出を求めたと公表した。", source: newsletter },
    { stage: "継続的な課題", date: "2022-04-26", text: "教育委員会は、神社と事業者の見解が異なり、調整を続ける方針だと公表した。", source: newsletter }
  ];
  civic.petitionFollowup["p-r03-c56"] = [
    { stage: "行政による対応", date: "2022-04-26", text: "区は、大崎駅東口の閉鎖中の喫煙所を密閉型に改めて再開する計画と、事業所への助言・啓発を公表した。", source: newsletter },
    {
      stage: "事業実施", date: "2022-04-20",
      text: "区は大崎駅東口に区内初のコンテナ型喫煙所を開設した。",
      source: {
        label: "品川区の報道発表 大崎駅東口のコンテナ型喫煙所開設",
        url: "https://prtimes.jp/main/html/rd/p/000000046.000087362.html",
        locator: "開所日時と所在地"
      },
      relation: {
        label: "品川区議会だより第294号（区民委員会の現地視察）",
        url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/294/294.pdf"
      }
    }
  ];
  const taxOpinion2024 = [{
    stage: "議会からの意見書", date: "2024-10-25",
    text: "品川区議会は東京都に対し、令和7年度以降も固定資産税・都市計画税の軽減措置を継続するよう求める意見書を議決した。",
    source: {
      label: "令和6年10月25日 固定資産税・都市計画税の軽減措置の継続を求める意見書",
      url: "https://gikai.city.shinagawa.tokyo.jp/pass/18180.html",
      locator: "本文・議決日"
    },
    relation: {
      label: "令和7年2月26日 総務委員会会議録（請願第10号・第11号との対応）",
      url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/2025.02.26so.pdf"
    }
  }];
  for (const id of ["p-r06-s10", "p-r06-s11"]) civic.petitionFollowup[id] = taxOpinion2024;
  const taxOpinion2023 = [{
    stage: "議会からの意見書", date: "2023-10-24",
    text: "品川区議会は東京都に対し、令和6年度以降も固定資産税・都市計画税の軽減措置を継続するよう求める意見書を議決した。",
    source: {
      label: "令和5年10月24日 固定資産税・都市計画税の軽減措置の継続を求める意見書",
      url: "https://gikai.city.shinagawa.tokyo.jp/pass/16714.html",
      locator: "本文・議決日"
    },
    relation: {
      label: "令和5年第3回定例会 提出議案等（請願第11号・第14号と議員提出議案）",
      url: "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r05_03t/r05_03t1"
    }
  }];
  for (const id of ["p-r05-s11", "p-r05-s14"]) civic.petitionFollowup[id] = taxOpinion2023;
  civic.petitionFollowup["p-r06-s15"] = [{
    stage: "予算化", date: "2025-08-27",
    text: "区は令和7年度予算で、私立幼稚園の保護者補助の所得制限撤廃・増額・対象拡大と、私立幼稚園協会への補助拡充などを進めると公表した。",
    source: {
      label: "品川区議会だより第313号",
      url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/313/313_P6-7.pdf",
      locator: "7頁 採択した請願に対する区の対応について"
    }
  }];
  const newsletter2018 = {
    label: "品川区議会だより第267号",
    url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/tayori/267/267.pdf#page=21",
    locator: "21頁 採択し、区長に報告を求めた請願・陳情について"
  };
  civic.petitionFollowup["p-h29-c5"] = [{
    stage: "行政による対応", date: "2018-04-26",
    text: "区は、障害福祉の制度改定を窓口で説明できるよう職員を指導し、主な変更点の文書化と課内共有を進める方針を報告した。",
    source: newsletter2018
  }];
  civic.petitionFollowup["p-h29-s11"] = [{
    stage: "行政による対応", date: "2018-04-26",
    text: "区は、第5期障害福祉計画の策定に向け、請願を受けて障害者団体などへの聞き取りを追加したと報告した。",
    source: newsletter2018
  }];
  const deckResponse = [{
    stage: "行政による対応", date: "2018-04-26",
    text: "区は、目黒川デッキの早期接続に向け関係者との協議を続けるよう、市街地再開発組合に指導したと報告した。",
    source: newsletter2018
  }];
  for (const id of ["p-h29-c13", "p-h29-c14"]) civic.petitionFollowup[id] = deckResponse;
  civic.petitionFollowup["p-h29-s18"] = [{
    stage: "行政による対応", date: "2018-01-15",
    text: "区の障害者福祉課は視覚障害者福祉協会と意見交換を行い、関連部署を交えた検討の場を設ける方針を決めた。",
    source: newsletter2018
  }];
  civic.reviews[billId] = { ai: true };
  civic.reviewedSources = { [billId]: [ordinance, implementation] };
})();
