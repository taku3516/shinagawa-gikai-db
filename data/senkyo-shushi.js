// 選挙運動費用収支報告書の案内データ
// reports の想定項目:
// id, personId, candidateName, electionId, electionName, electionType, electionDate,
// reportKind, status, summaryUrl, fullReportUrl, sourceLabel, sourceUrl, verifiedAt, note,
// dataSourceId（sources の id）, figures（収支の集計値・円）
// figures: income（収入計）= donations（寄附）+ otherIncome（その他の収入）
//          expenseTotal（支出計）= expenseNonPublic（公費負担以外の支出）+ publicFunding（公費負担額）
//          expenses（費目別。合計は expenseTotal と一致する）: personnel 人件費, officeRent 家屋費（選挙事務所費）,
//          venueRent 家屋費（集合会場費）, transport 交通費, communication 通信費, printing 印刷費,
//          advertising 広告費, stationery 文房具費, food 食料費, misc 雑費
// 検査: node scripts/check_senkyo_shushi.js
window.SHINAGAWA_SENKYO_SHUSHI = {
  title: "選挙運動費用収支報告書",
  checkedAt: "2026-11-30",
  note: "候補者別の資料は、公式の公表ページと資料名を確認したものから追加します。報告書全文ではなく要旨のみが公表されている場合は、要旨として区別して掲載します。",
  sources: [
    {
      label: "品川区 公費負担・収支報告など",
      url: "https://www.city.shinagawa.tokyo.jp/kusei/senkyo/1009265/1009267.html",
      role: "品川区選挙管理委員会の制度案内"
    },
    {
      label: "品川区 過去の選挙結果",
      url: "https://www.city.shinagawa.tokyo.jp/kusei/senkyo/1010843/1010763.html",
      role: "選挙名・候補者・執行日の確認"
    },
    {
      id: "provided-table-tokyo-assembly",
      label: "提供された集計表「都議選 全候補者 収支」（一次資料は未確認）",
      role: "2024年都議補選・2025年都議選の収支の数字"
    },
    {
      label: "東京都選挙管理委員会",
      url: "https://www.senkyo.metro.tokyo.lg.jp/",
      role: "都議選・国政選挙などの確認"
    }
  ],
  electionTypes: [
    { id: "ward-assembly", label: "品川区議会議員選挙" },
    { id: "ward-assembly-by", label: "品川区議会議員補欠選挙" },
    { id: "ward-mayor", label: "品川区長選挙" },
    { id: "tokyo-assembly", label: "東京都議会議員選挙" },
    { id: "tokyo-assembly-by", label: "東京都議会議員補欠選挙" },
    { id: "house", label: "衆議院議員選挙" }
  ],
  statuses: [
    { id: "published", label: "公式資料掲載済み" },
    { id: "summary-only", label: "要旨のみ掲載" },
    { id: "provided-table", label: "集計表の数字（一次資料未確認）" },
    { id: "checking", label: "公式資料確認中" }
  ],
  reports: [
    {
      "id": "go2-25897-t-shinohara-rika",
      "personId": "t-shinohara-rika",
      "candidateName": "しのはら りか",
      "electionId": "go2-25897",
      "electionName": "東京都議会議員補欠選挙（品川区選挙区）",
      "electionType": "tokyo-assembly-by",
      "electionDate": "2024-07-07",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 570000,
        "donations": 20000,
        "otherIncome": 550000,
        "expenseNonPublic": 540238,
        "publicFunding": 627530,
        "expenseTotal": 1167768,
        "expenses": {
          "personnel": 0,
          "officeRent": 41761,
          "venueRent": 5000,
          "transport": 0,
          "communication": 0,
          "printing": 864030,
          "advertising": 256977,
          "stationery": 0,
          "food": 0,
          "misc": 0
        }
      }
    },
    {
      "id": "go2-25897-x-serizawa-yujiro",
      "personId": "x-serizawa-yujiro",
      "candidateName": "せりざわ 裕次郎",
      "electionId": "go2-25897",
      "electionName": "東京都議会議員補欠選挙（品川区選挙区）",
      "electionType": "tokyo-assembly-by",
      "electionDate": "2024-07-07",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 3233974,
        "donations": 1000000,
        "otherIncome": 2233974,
        "expenseNonPublic": 2099290,
        "publicFunding": 1133576,
        "expenseTotal": 3232866,
        "expenses": {
          "personnel": 270000,
          "officeRent": 998780,
          "venueRent": 0,
          "transport": 46700,
          "communication": 22265,
          "printing": 1315400,
          "advertising": 99110,
          "stationery": 1540,
          "food": 239762,
          "misc": 239309
        }
      }
    },
    {
      "id": "go2-23023-t-shinohara-rika",
      "personId": "t-shinohara-rika",
      "candidateName": "しのはら りか",
      "electionId": "go2-23023",
      "electionName": "東京都議会議員選挙（品川区選挙区）",
      "electionType": "tokyo-assembly",
      "electionDate": "2025-06-22",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 540000,
        "donations": 240000,
        "otherIncome": 300000,
        "expenseNonPublic": 526234,
        "publicFunding": 636780,
        "expenseTotal": 1163014,
        "expenses": {
          "personnel": 22000,
          "officeRent": 33000,
          "venueRent": 12312,
          "transport": 32180,
          "communication": 4140,
          "printing": 817180,
          "advertising": 235202,
          "stationery": 0,
          "food": 0,
          "misc": 7000
        }
      }
    },
    {
      "id": "go2-23023-t-ito-koichi",
      "personId": "t-ito-koichi",
      "candidateName": "伊藤 こういち",
      "electionId": "go2-23023",
      "electionName": "東京都議会議員選挙（品川区選挙区）",
      "electionType": "tokyo-assembly",
      "electionDate": "2025-06-22",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 3365116,
        "donations": 2545116,
        "otherIncome": 820000,
        "expenseNonPublic": 3365116,
        "publicFunding": 654688,
        "expenseTotal": 4019804,
        "expenses": {
          "personnel": 270000,
          "officeRent": 313332,
          "venueRent": 0,
          "transport": 44174,
          "communication": 0,
          "printing": 1263270,
          "advertising": 1318311,
          "stationery": 5510,
          "food": 407047,
          "misc": 398160
        }
      }
    },
    {
      "id": "go2-23023-x-serizawa-yujiro",
      "personId": "x-serizawa-yujiro",
      "candidateName": "せりざわ 裕次郎",
      "electionId": "go2-23023",
      "electionName": "東京都議会議員選挙（品川区選挙区）",
      "electionType": "tokyo-assembly",
      "electionDate": "2025-06-22",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 1270000,
        "donations": 1270000,
        "otherIncome": 0,
        "expenseNonPublic": 1056367,
        "publicFunding": 1021280,
        "expenseTotal": 2077647,
        "expenses": {
          "personnel": 237500,
          "officeRent": 100000,
          "venueRent": 47600,
          "transport": 0,
          "communication": 47990,
          "printing": 1152100,
          "advertising": 172788,
          "stationery": 1990,
          "food": 219016,
          "misc": 98663
        }
      }
    },
    {
      "id": "go2-23023-x-higashi-yuki",
      "personId": "x-higashi-yuki",
      "candidateName": "ひがし ゆき",
      "electionId": "go2-23023",
      "electionName": "東京都議会議員選挙（品川区選挙区）",
      "electionType": "tokyo-assembly",
      "electionDate": "2025-06-22",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 1863716,
        "donations": 1782000,
        "otherIncome": 81716,
        "expenseNonPublic": 1670664,
        "publicFunding": 854580,
        "expenseTotal": 2525244,
        "expenses": {
          "personnel": 457000,
          "officeRent": 268070,
          "venueRent": 0,
          "transport": 0,
          "communication": 81716,
          "printing": 933186,
          "advertising": 496700,
          "stationery": 3200,
          "food": 102114,
          "misc": 183258
        }
      }
    },
    {
      "id": "go2-23023-x-ishida-shingo",
      "personId": "x-ishida-shingo",
      "candidateName": "石田 しんご",
      "electionId": "go2-23023",
      "electionName": "東京都議会議員選挙（品川区選挙区）",
      "electionType": "tokyo-assembly",
      "electionDate": "2025-06-22",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 1105000,
        "donations": 1105000,
        "otherIncome": 0,
        "expenseNonPublic": 545942,
        "publicFunding": 766700,
        "expenseTotal": 1312642,
        "expenses": {
          "personnel": 0,
          "officeRent": 50000,
          "venueRent": 0,
          "transport": 20000,
          "communication": 0,
          "printing": 796400,
          "advertising": 357866,
          "stationery": 0,
          "food": 43562,
          "misc": 44814
        }
      }
    },
    {
      "id": "go2-23023-t-shiraishi-tamio",
      "personId": "t-shiraishi-tamio",
      "candidateName": "白石 たみお",
      "electionId": "go2-23023",
      "electionName": "東京都議会議員選挙（品川区選挙区）",
      "electionType": "tokyo-assembly",
      "electionDate": "2025-06-22",
      "reportKind": "収支の集計値",
      "status": "provided-table",
      "dataSourceId": "provided-table-tokyo-assembly",
      "figures": {
        "income": 478940,
        "donations": 478940,
        "otherIncome": 0,
        "expenseNonPublic": 478940,
        "publicFunding": 843580,
        "expenseTotal": 1322520,
        "expenses": {
          "personnel": 0,
          "officeRent": 0,
          "venueRent": 0,
          "transport": 0,
          "communication": 0,
          "printing": 1075845,
          "advertising": 246675,
          "stationery": 0,
          "food": 0,
          "misc": 0
        }
      }
    }
  ]
};
