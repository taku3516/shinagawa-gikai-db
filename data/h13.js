// 品川区議会DB データファイル（平成13年・会議録本文からの抽出）
window.SHINAGAWA_DB = window.SHINAGAWA_DB || { site: null, years: {} };
window.SHINAGAWA_DB.years["h13"] = {
  "id": "h13",
  "label": "平成13年",
  "updatedAt": "2026-11-29",
  "yearSummary": {
    "title": "平成13年（2001年）の本会議",
    "text": "会議録検索システムの収録は平成13年5月以降で、第1回臨時会と第2〜4回定例会を掲載しています。この年は公式サイトに質問者ページが無いため、正式会議録の本文から質問者と発言項目を機械抽出しています。正確な内容は各リンク先の会議録原文を確認してください。"
  },
  "meetings": [
    {
      "id": "h13-1r",
      "monthLabel": "5月",
      "name": "平成13年第1回臨時会",
      "type": "臨時会",
      "summary": "5月25日に開かれた臨時会の議案2件を掲載しています。",
      "detailTitle": "平成13年第1回臨時会の詳細",
      "detailLead": "5月25日の正式会議録から、議案2件の上程と採決を確認できます。",
      "links": [
        {
          "type": "minutes",
          "label": "公式の本会議会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=696#one"
        }
      ],
      "events": [
        {
          "date": "5月25日",
          "title": "本会議",
          "description": "会期を1日とし、議案を上程・採決しました。",
          "links": [
            {
              "type": "minutes",
              "label": "公式の本会議会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=696#one"
            }
          ]
        }
      ],
      "billsSection": {
        "lead": "正式会議録から議案2件を収録しています。"
      }
    },
    {
      "id": "h13-2t",
      "monthLabel": "6月〜7月",
      "name": "平成13年第2回定例会",
      "type": "定例会",
      "summary": "代表質問・一般質問9名、全38項目の質問・答弁要約を掲載しています。",
      "stats": [
        {
          "value": "9名",
          "label": "代表・一般質問者"
        },
        {
          "value": "38項目",
          "label": "質問項目"
        }
      ],
      "detailTitle": "平成13年第2回定例会の詳細",
      "detailLead": "公式の質問者ページが無い年のため、正式会議録の本文から質問者・発言項目を抽出しています。",
      "events": [
        {
          "date": "6月28日",
          "title": "一般質問",
          "description": "質問者: 嶋邦子、鈴木ひろ子、本多健信、本田義一",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2#one"
            }
          ]
        },
        {
          "date": "6月29日",
          "title": "一般質問",
          "description": "質問者: 高星正利、鈴木真澄、藤田二郎、宮崎克俊、築舘武雄",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
            }
          ]
        }
      ],
      "questionsSection": {
        "title": "代表質問・一般質問（会議録から抽出）",
        "lead": "会議録から抽出した9名・38項目です。正確な内容は各リンク先の会議録原文を確認してください。"
      }
    },
    {
      "id": "h13-3t",
      "monthLabel": "9月〜10月",
      "name": "平成13年第3回定例会",
      "type": "定例会",
      "summary": "代表質問・一般質問10名、全20項目の質問・答弁要約を掲載しています。",
      "stats": [
        {
          "value": "10名",
          "label": "代表・一般質問者"
        },
        {
          "value": "20項目",
          "label": "質問項目"
        }
      ],
      "detailTitle": "平成13年第3回定例会の詳細",
      "detailLead": "公式の質問者ページが無い年のため、正式会議録の本文から質問者・発言項目を抽出しています。",
      "billsSection": {
        "lead": "正式会議録から、議案17件と平成12年度の決算認定5件を収録しています。"
      },
      "events": [
        {
          "date": "9月20日",
          "title": "一般質問",
          "description": "質問者: 南恵子、須藤安通、北野富江、高木明、中島美恵",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=8#one"
            }
          ]
        },
        {
          "date": "9月21日",
          "title": "一般質問",
          "description": "質問者: 塚本利光、上山弘文、田中豪、菅家秀夫、辻幸雄",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
            }
          ]
        },
        {
          "date": "10月19日",
          "title": "議案・決算の採決",
          "description": "補正予算、条例、契約、決算認定などを採決しました。",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
            }
          ]
        }
      ],
      "questionsSection": {
        "title": "代表質問・一般質問（会議録から抽出）",
        "lead": "会議録から抽出した10名・20項目です。正確な内容は各リンク先の会議録原文を確認してください。"
      }
    },
    {
      "id": "h13-4t",
      "monthLabel": "11月〜12月",
      "name": "平成13年第4回定例会",
      "type": "定例会",
      "summary": "代表質問・一般質問10名、全18項目の質問・答弁要約を掲載しています。",
      "stats": [
        {
          "value": "10名",
          "label": "代表・一般質問者"
        },
        {
          "value": "18項目",
          "label": "質問項目"
        }
      ],
      "detailTitle": "平成13年第4回定例会の詳細",
      "detailLead": "公式の質問者ページが無い年のため、正式会議録の本文から質問者・発言項目を抽出しています。",
      "billsSection": {
        "lead": "正式会議録から、条例案2件、意見書2件、決議案1件を収録しています。"
      },
      "events": [
        {
          "date": "11月21日",
          "title": "一般質問",
          "description": "質問者: 松澤利行、船波恵子、嶋邦子、飯沼雅子",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=14#one"
            }
          ]
        },
        {
          "date": "11月22日",
          "title": "一般質問",
          "description": "質問者: 原雅美、原雅美、金高政男、林和也、鶴尚、桜井恵子",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
            }
          ]
        },
        {
          "date": "12月7日",
          "title": "議案の上程・採決",
          "description": "職員給与の改正条例案2件は休憩中の委員会審査を経て本会議で採決しました。意見書・決議案3件は本会議で即決しました。",
          "links": [
            {
              "type": "minutes",
              "label": "公式会議録を読む",
              "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
            }
          ]
        }
      ],
      "questionsSection": {
        "title": "代表質問・一般質問（会議録から抽出）",
        "lead": "会議録から抽出した10名・18項目です。正確な内容は各リンク先の会議録原文を確認してください。"
      }
    }
  ],
  "bills": [
    {
      "meetingId": "h13-1r",
      "number": "第59号議案",
      "proposer": "区長提出",
      "title": "監査委員の選任同意について",
      "summary": "監査委員の辞職に伴い、原雅美議員を後任に選任することについて議会の同意を求める。",
      "tags": [
        "人事"
      ],
      "result": "同意",
      "introducedOn": "2001-05-25",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-05-25",
      "links": [
        {
          "type": "minutes",
          "label": "5月25日の本会議会議録（追加日程第5）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=696#one"
        }
      ]
    },
    {
      "meetingId": "h13-1r",
      "number": "第60号議案",
      "proposer": "区長提出",
      "title": "監査委員の選任同意について",
      "summary": "監査委員の辞職に伴い、高星正利議員を後任に選任することについて議会の同意を求める。",
      "tags": [
        "人事"
      ],
      "result": "同意",
      "introducedOn": "2001-05-25",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-05-25",
      "links": [
        {
          "type": "minutes",
          "label": "5月25日の本会議会議録（追加日程第6）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=696#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第61号議案",
      "proposer": "区長提出",
      "title": "品川区特別区税条例の一部を改正する条例",
      "summary": "土地等の長期譲渡所得に関する課税の特例を延長し、商品先物取引の所得に関する特例を設ける。所得控除の規定も改める。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "区民委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第62号議案",
      "proposer": "区長提出",
      "title": "品川区手数料条例の一部を改正する条例",
      "summary": "入院施設のある診療所や助産所の設備を軽微に変更する場合に、書類審査とその手数料を設ける。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "厚生委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第63号議案",
      "proposer": "区長提出",
      "title": "品川区保健所運営協議会条例を廃止する条例",
      "summary": "地域保健法の改正に伴い、保健所運営協議会を廃止する。",
      "tags": [
        "条例（廃止）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "厚生委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第64号議案",
      "proposer": "区長提出",
      "title": "品川区興行場に関する条例の一部を改正する条例",
      "summary": "会社分割で興行場の営業を引き継ぐ場合に、届出で営業を継続できるようにする。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "厚生委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第65号議案",
      "proposer": "区長提出",
      "title": "総合庁舎受変電設備改修工事請負契約",
      "summary": "老朽化した総合庁舎の受変電設備を改修する工事の請負契約を結ぶ。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "総務委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第66号議案",
      "proposer": "区長提出",
      "title": "臨海副都心線天王洲アイル駅自転車駐車場設置工事委託契約",
      "summary": "天王洲アイル駅に300台分の自転車駐車場を設置する工事を委託する。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "総務委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第67号議案",
      "proposer": "区長提出",
      "title": "中継作業用コンテナの買入れについて",
      "summary": "東品川清掃作業所で不燃ごみを船舶に積み替える作業に使うコンテナ50台を購入する。",
      "tags": [
        "財産取得"
      ],
      "result": "原案可決",
      "introducedOn": "2001-06-29",
      "referral": "総務委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "議員提出第5号議案",
      "proposer": "議員提出",
      "title": "品川区乳幼児の医療費の助成に関する条例の一部を改正する条例",
      "summary": "就学前の乳幼児の医療費助成について、所得制限を撤廃する案。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案否決",
      "introducedOn": "2001-06-29",
      "referral": "厚生委員会",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "6月29日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        },
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第68号議案",
      "proposer": "区長提出",
      "title": "教育委員会委員の任命同意について",
      "summary": "任期満了となる教育委員会委員の再任に議会の同意を求める。",
      "tags": [
        "人事"
      ],
      "result": "同意",
      "introducedOn": "2001-07-13",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（上程・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "第69号議案",
      "proposer": "区長提出",
      "title": "人権擁護委員の推薦につき意見を求めることについて",
      "summary": "任期満了となる人権擁護委員を引き続き推薦することについて、議会の意見を求める。",
      "tags": [
        "人事"
      ],
      "result": "推薦に賛成",
      "introducedOn": "2001-07-13",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-07-13",
      "links": [
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（上程・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-3t",
      "number": "第70号議案",
      "proposer": "区長提出",
      "title": "平成13年度品川区一般会計補正予算",
      "summary": "児童手当の対象拡大や区民住宅の整備などを受け、一般会計の歳入・歳出をそれぞれ45億820万6千円増額する。大崎駅の東西自由通路の延伸に伴う債務負担行為も設定する。",
      "tags": [
        "補正予算"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "歳出は所管の常任委員会、総合審査は総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に区民・厚生・建設・文教の各委員会が所管分を、総務委員会が全体を審査。いずれも全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第71号議案",
      "proposer": "区長提出",
      "title": "品川区の条例を左横書きに改める条例",
      "summary": "行政文書の電子化に合わせて、区の条例を縦書きから左横書きに改め、数字の表記などを整える。",
      "tags": [
        "条例（新規）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第72号議案",
      "proposer": "区長提出",
      "title": "品川区奨学金貸付条例の一部を改正する条例",
      "summary": "より多くの希望者に奨学金を貸し付けられるよう、返還期間を20年から15年に短縮する。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "区民委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、賛成多数で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第73号議案",
      "proposer": "区長提出",
      "title": "品川区生活安全条例",
      "summary": "区、区民、関係団体の防犯に関する役割を定め、生活安全協議会を設ける。",
      "tags": [
        "条例（新規）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "区民委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、賛成多数で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第74号議案",
      "proposer": "区長提出",
      "title": "品川区特別区税条例の一部を改正する条例",
      "summary": "一定の条件を満たす上場株式などの譲渡所得について、申告分離課税を選択した場合に100万円を控除する特例を設ける。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "区民委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第75号議案",
      "proposer": "区長提出",
      "title": "品川区再開発地区計画の区域内における建築物の制限に関する条例の一部を改正する条例",
      "summary": "品川駅東口地区の再開発地区計画の変更に合わせ、北品川一丁目を含む計画区域で建築物の用途、壁面の位置、柵などに制限を設ける。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "街づくり特別委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月27日に審査し、賛成多数で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第76号議案",
      "proposer": "区長提出",
      "title": "仮称母子生活支援施設等複合施設新築工事請負契約",
      "summary": "旧ひまわり荘跡地に、母子家庭の生活支援、子育て支援、障害者の自立支援を行う複合施設を新築する。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第77号議案",
      "proposer": "区長提出",
      "title": "仮称西五反田高齢者等複合施設新築工事請負契約",
      "summary": "仮称西五反田高齢者等複合施設を新築する主体工事の請負契約を結ぶ。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第78号議案",
      "proposer": "区長提出",
      "title": "仮称西五反田高齢者等複合施設新築給排水衛生設備工事請負契約",
      "summary": "仮称西五反田高齢者等複合施設の給排水衛生設備工事の請負契約を結ぶ。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第79号議案",
      "proposer": "区長提出",
      "title": "仮称西五反田高齢者等複合施設新築空調設備工事請負契約",
      "summary": "仮称西五反田高齢者等複合施設の空調設備工事の請負契約を結ぶ。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第80号議案",
      "proposer": "区長提出",
      "title": "仮称西五反田高齢者等複合施設新築電気設備工事請負契約",
      "summary": "仮称西五反田高齢者等複合施設の電気設備工事の請負契約を結ぶ。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第81号議案",
      "proposer": "区長提出",
      "title": "大崎駅東西自由通路延伸部分および乗換えこ線橋整備工事委託契約",
      "summary": "大崎駅の自由通路を西口まで延ばし、臨海副都心線のホームから南口改札や山手線のホームへ渡るこ線橋の整備を委託する。",
      "tags": [
        "契約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第82号議案",
      "proposer": "区長提出",
      "title": "特別区人事・厚生事務組合の共同処理する事務の変更および特別区人事及び厚生事務組合規約の変更について",
      "summary": "路上生活者の一時保護や自立支援に関する事務の一部を組合で共同処理する。交通事故の災害共済に関する共同処理は廃止する。",
      "tags": [
        "規約"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "総務委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第83号議案",
      "proposer": "区長提出",
      "title": "東品川四丁目地内特別区道路線の認定について",
      "summary": "東品川四丁目の延長152.06メートル、幅員15メートルの路線を特別区道に認定する。",
      "tags": [
        "道路"
      ],
      "result": "原案可決",
      "introducedOn": "2001-09-21",
      "referral": "建設委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "9月25日に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "",
      "proposer": "区長提出",
      "title": "平成12年度品川区一般会計歳入歳出決算",
      "summary": "平成12年度の一般会計の歳入・歳出決算について認定を求める。",
      "tags": [
        "決算"
      ],
      "result": "認定",
      "introducedOn": "2001-09-21",
      "referral": "決算特別委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "10月2日から延べ7日間審査し、賛成多数で認定すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "",
      "proposer": "区長提出",
      "title": "平成12年度品川区国民健康保険事業会計歳入歳出決算",
      "summary": "平成12年度の国民健康保険事業会計の歳入・歳出決算について認定を求める。",
      "tags": [
        "決算"
      ],
      "result": "認定",
      "introducedOn": "2001-09-21",
      "referral": "決算特別委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "10月2日から延べ7日間審査し、賛成多数で認定すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "",
      "proposer": "区長提出",
      "title": "平成12年度品川区老人保健医療特別会計歳入歳出決算",
      "summary": "平成12年度の老人保健医療特別会計の歳入・歳出決算について認定を求める。",
      "tags": [
        "決算"
      ],
      "result": "認定",
      "introducedOn": "2001-09-21",
      "referral": "決算特別委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "10月2日から延べ7日間審査し、賛成多数で認定すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "",
      "proposer": "区長提出",
      "title": "平成12年度品川区介護保険特別会計歳入歳出決算",
      "summary": "平成12年度の介護保険特別会計の歳入・歳出決算について認定を求める。",
      "tags": [
        "決算"
      ],
      "result": "認定",
      "introducedOn": "2001-09-21",
      "referral": "決算特別委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "10月2日から延べ7日間審査し、賛成多数で認定すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "",
      "proposer": "区長提出",
      "title": "平成12年度品川区用地特別会計歳入歳出決算",
      "summary": "平成12年度の用地特別会計の歳入・歳出決算について認定を求める。",
      "tags": [
        "決算"
      ],
      "result": "認定",
      "introducedOn": "2001-09-21",
      "referral": "決算特別委員会",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "9月21日の本会議会議録（上程・付託）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        },
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（委員長報告・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ],
      "committeeResult": "10月2日から延べ7日間審査し、全会一致で認定すべきと決定"
    },
    {
      "meetingId": "h13-3t",
      "number": "第84号議案",
      "proposer": "区長提出",
      "title": "人権擁護委員の推薦につき意見を求めることについて",
      "summary": "任期満了となる人権擁護委員を引き続き推薦することについて、議会の意見を求める。",
      "tags": [
        "人事"
      ],
      "result": "推薦に賛成",
      "introducedOn": "2001-10-19",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（上程・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ]
    },
    {
      "meetingId": "h13-3t",
      "number": "議員提出第6号議案",
      "proposer": "議員提出",
      "title": "品川区議会会議規則を左横書きに改める規則",
      "summary": "品川区議会会議規則の表記を左横書きに改める。",
      "tags": [
        "規則"
      ],
      "result": "原案可決",
      "introducedOn": "2001-10-19",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（上程・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ]
    },
    {
      "meetingId": "h13-3t",
      "number": "議員提出第7号議案",
      "proposer": "議員提出",
      "title": "アメリカ合衆国における同時多発テロに関する決議",
      "summary": "アメリカ合衆国で発生した同時多発テロに関する決議。",
      "tags": [
        "決議"
      ],
      "result": "原案可決",
      "introducedOn": "2001-10-19",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-10-19",
      "links": [
        {
          "type": "minutes",
          "label": "10月19日の本会議会議録（上程・採決）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=12#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "第85号議案",
      "proposer": "区長提出",
      "title": "職員の給与に関する条例の一部を改正する条例",
      "summary": "特別区人事委員会の勧告を受け、区職員の昇給停止年齢を58歳から55歳へ引き下げる。期末手当の支給月数も引き下げ、給与月額の公民格差を調整する特例一時金を設ける。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-12-07",
      "referral": "総務委員会",
      "voteDate": "2001-12-07",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ],
      "committeeResult": "12月7日の本会議休憩中に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-4t",
      "number": "第86号議案",
      "proposer": "区長提出",
      "title": "幼稚園教育職員の給与に関する条例の一部を改正する条例",
      "summary": "特別区人事委員会の勧告を受け、幼稚園教育職員の昇給停止年齢を58歳から55歳へ引き下げる。期末手当の支給月数も引き下げ、給与月額の公民格差を調整する特例一時金を設ける。",
      "tags": [
        "条例（一部改正）"
      ],
      "result": "原案可決",
      "introducedOn": "2001-12-07",
      "referral": "文教委員会",
      "voteDate": "2001-12-07",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ],
      "committeeResult": "12月7日の本会議休憩中に審査し、全会一致で原案を可決すべきと決定"
    },
    {
      "meetingId": "h13-4t",
      "number": "議員提出第8号議案",
      "proposer": "議員提出",
      "title": "都市計画税の軽減措置の継続を求める意見書",
      "summary": "小規模住宅用地の都市計画税の軽減措置について、平成14年度以降も継続するよう東京都に求める。11月6日に区民委員会が平成13年請願第10号・第11号を採択すべきと決定し、11月26日に意見書案を審議した。",
      "tags": [
        "意見書"
      ],
      "result": "原案可決",
      "introducedOn": "2001-12-07",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-12-07",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "議員提出第9号議案",
      "proposer": "議員提出",
      "title": "薬害ヤコブ病問題の早期解決を求める意見書",
      "summary": "薬害ヤコブ病問題の早期解決を国に求める。",
      "tags": [
        "意見書"
      ],
      "result": "原案可決",
      "introducedOn": "2001-12-07",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-12-07",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "議員提出第10号議案",
      "proposer": "議員提出",
      "title": "首都移転反対に関する決議",
      "summary": "首都移転に反対する意思を示す決議。",
      "tags": [
        "決議"
      ],
      "result": "原案可決",
      "introducedOn": "2001-12-07",
      "referral": "本会議で直ちに採決",
      "voteDate": "2001-12-07",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ]
    }
  ],
  "petitions": [
    {
      "meetingId": "h13-2t",
      "number": "平成12年 請願第8号",
      "title": "中延二丁目十七の三旧栄湯跡地八階建てマンションの新築工事に関する請願",
      "result": "取り下げ承認",
      "links": [
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（日程第11）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "平成12年 請願第14号",
      "title": "隣接地仮称グランヴァン荏原に関する請願",
      "result": "取り下げ承認",
      "links": [
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（日程第11）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "平成13年 陳情第14号",
      "title": "仮称リシェ大井アネックス建築に関する陳情",
      "result": "取り下げ承認",
      "links": [
        {
          "type": "minutes",
          "label": "7月13日の本会議会議録（日程第11）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "平成13年 請願第10号",
      "title": "都市計画税の軽減措置の継続を求める請願",
      "result": "採択",
      "note": "平成13年11月6日の区民委員会は、全会一致で採択すべきものと決定しました。平成13年12月7日の本会議は、各所管の委員長からの審査結果報告書のとおり決定しました（会議録で確認）。委員会の結論のとおり採択として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録（追加日程第1）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "平成13年 請願第11号",
      "title": "都市計画税の軽減措置を求める請願",
      "result": "採択",
      "note": "平成13年11月6日の区民委員会は、全会一致で採択すべきものと決定しました。平成13年12月7日の本会議は、各所管の委員長からの審査結果報告書のとおり決定しました（会議録で確認）。委員会の結論のとおり採択として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "12月7日の本会議会議録（追加日程第1）",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=18#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "平成13年 請願第7号",
      "title": "乳幼児医療費助成制度の所得制限の撤廃を求める請願",
      "result": "不採択",
      "note": "2001年7月2日の厚生委員会で不採択と決定しました（会議録で確認）。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年7月2日の厚生委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2990#one"
        }
      ]
    },
    {
      "meetingId": "h13-3t",
      "number": "平成13年 請願第8号",
      "title": "品川区私立幼稚園児保護者負担教育費軽減の為の請願",
      "result": "趣旨採択",
      "note": "2001年9月25日の総務委員会で趣旨採択と決定しました（会議録で確認）。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年9月25日の総務委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=1558#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "平成13年 請願第16号",
      "title": "精神障害者の社会復帰支援に関する請願",
      "result": "採択",
      "note": "2001年11月27日の厚生委員会で採択と決定しました（会議録で確認）。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年11月27日の厚生委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3006#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "平成13年 請願第17号",
      "title": "こどもたちひとりひとりの発達を保障するために保育施策の改善を求める請願",
      "result": "不採択",
      "note": "2001年11月26日の厚生委員会で不採択と決定しました（会議録で確認）。趣旨採択を諮りましたが賛成者が少数だったため、不採択と決定しました。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年11月26日の厚生委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=3004#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "平成13年 請願第4号",
      "title": "大崎ゲートシティのタワーから発生する、有害で高い音圧の目に見えない耳に聴こえない低周波音の防止に関する請願",
      "result": "不採択",
      "note": "2001年7月2日の区民委員会で不採択と決定しました（会議録で確認）。賛成少数による決定です。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年7月2日の区民委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2298#one"
        }
      ]
    },
    {
      "meetingId": "h13-3t",
      "number": "平成13年 請願第9号",
      "title": "「抜本的な地球温暖化防止政策の推進と京都議定書の早期批准・発効を求める意見書」を国に提出することを求める請願",
      "result": "趣旨採択",
      "note": "2001年9月25日の区民委員会で趣旨採択と決定しました（会議録で確認）。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年9月25日の区民委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2306#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "平成13年 請願第15号",
      "title": "品川の子どもたちにゆきとどいた教育をすすめるための請願",
      "result": "不採択",
      "note": "2001年11月26日の文教委員会で不採択と決定しました（会議録で確認）。賛成者少数による決定です。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年11月26日の文教委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4422#one"
        }
      ]
    },
    {
      "meetingId": "h13-2t",
      "number": "平成13年 陳情第12号",
      "title": "安全で住みよい品川区づくりに関する条例制定の陳情",
      "result": "趣旨採択",
      "note": "2001年7月2日の区民委員会で趣旨採択と決定しました（会議録で確認）。改選前の委員会で継続していた陳情です。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年7月2日の区民委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2298#one"
        }
      ]
    },
    {
      "meetingId": "h13-4t",
      "number": "平成13年 陳情第24号",
      "title": "2002年度教育予算編成に関する陳情",
      "result": "不採択",
      "note": "2001年11月6日の文教委員会で不採択と決定しました（会議録で確認）。趣旨採択に賛成する者が少数だったため、不採択と決定しました。本会議の議決は、審査結果報告書の別紙が会議録に載らないため個別には確認できず、委員会の結論を結果として記録しています。",
      "links": [
        {
          "type": "minutes",
          "label": "2001年11月6日の文教委員会の会議録",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4420#one"
        }
      ]
    }
  ],
  "questions": [
    {
      "meetingId": "h13-2t",
      "member": "嶋邦子",
      "party": "公明",
      "kind": "一般質問",
      "date": "6月28日",
      "topics": [
        "学校等の安全対策の強化",
        "喫煙防止教育の推進など思春期の健康づくり",
        "ショートステイの利用方法の改善",
        "障害者福祉",
        "出産育児一時金の無利子貸付制度における所得制限の撤廃等"
      ],
      "qaSummaries": [
        {
          "title": "学校等の安全対策の強化",
          "question": "大阪教育大学附属池田小学校で、去る六月八日午前に起きた児童殺傷事件は大きな衝撃と深い悲しみを国民に与えました。",
          "answer": "区側は、幼児、児童生徒の安全確保についてでございますが、このたびの事件は大変痛ましく、決して許されない出来事であります。"
        },
        {
          "title": "喫煙防止教育の推進など思春期の健康づくり",
          "question": "毎年五月三十一日は世界保健機構（ＷＨＯ）が定めた世界禁煙デーですが、今年の標語は「他人の煙が命を削る・受動喫煙をなくそう」となっており、受動喫煙とは、たばこを吸う人が吐き出す余分な主流煙とたばこの先端の点火部分から立ちのぼる副流煙が混じり合った混合物が生活空間を汚染している環境たばこ煙を、たばこを吸。",
          "answer": "区側は、喫煙防止教育の推進は今日的な大変重要な課題であり、早い時期からの指導が大切であると認識をしております。"
        },
        {
          "title": "ショートステイの利用方法の改善",
          "question": "ショートステイの利用方法の改善についてお伺いいたします。",
          "answer": "区側は、ショートステイの利用形態が特別養護老人ホームという施設の中でホームの入所者と一緒に生活するものであることを踏まえ、安心してお過ごしいただくため、これまでホーム入所の場合と同様の診断書の提出をお願いしてまいりました。"
        },
        {
          "title": "障害者福祉",
          "question": "障害者福祉についてお伺いいたします。",
          "answer": "区側は、予定をしておりますファミリーサポートセンターは、育児の援助をする提供会員と援助を受けた依頼会員とからなる会員組織でございまして、援助活動の調整を行うものでございます。"
        },
        {
          "title": "出産育児一時金の無利子貸付制度における所得制限の撤廃等",
          "question": "出産育児一時金の無利子貸付制度における所得制限の撤廃等についてお伺いいたします。",
          "answer": "区側は、出産育児一時金の無利子貸付制度の所得制限の撤廃についてでございますが、国民健康保険の被保険者の出産にかかわる費用の貸付制度の導入につきましては、既に国民健康保険や他の健康保険の被保険者が高額の医療費等を要する場合には、品川区高額療養費等支払い費用貸付制度がございましたので、この制度を一本化いたしまして、被保険者の利便性を図るとともに事務の。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2#one"
        }
      ],
      "memberId": "x-shima-kuniko"
    },
    {
      "meetingId": "h13-2t",
      "member": "鈴木ひろ子",
      "party": "共産",
      "kind": "一般質問",
      "date": "6月28日",
      "topics": [
        "特別養護老人ホームの増設問題",
        "学童保育クラブの増設と障害児に常勤の指導員の配置を求める",
        "学童の専用室",
        "侵略戦争を美化する新しい歴史教科書をつくる会の教科書の見解を問う",
        "一九一〇年の韓国併合"
      ],
      "qaSummaries": [
        {
          "title": "特別養護老人ホームの増設問題",
          "question": "特別養護老人ホームの増設は区民の願い、の２点について質問します。",
          "answer": "区側は、特別養護老人ホームに関するご質問でございますが、まず在宅サービスの利用料の負担軽減についてでございますが、制度導入前の平成十一年度の利用実績に比較しますと、ホームヘルプは時間にして一・六六倍、デイサービスは延べ利用者数で一・二二倍、ショートステイも利用日数に一・二三倍、訪問入浴は利用者数が一・三五倍と訪問介護を除き、各サービスとも利用人数。"
        },
        {
          "title": "学童保育クラブの増設と障害児に常勤の指導員の配置を求める",
          "question": "学童保育クラブの増設と障害児に常勤の指導員の配置を求めるについて質問します。",
          "answer": "区側は、学童保育クラブの増設についてのお尋ねですが、現行の入会システムは定員を超える入会申請があった場合には保護者の希望に沿いながら、かつ児童の健全育成を損なわない範囲で定員の枠を超えて受け入れる弾力的な対応をしております。"
        },
        {
          "title": "学童の専用室",
          "question": "学童の専用室についてですが、厚生労働省は今年三月の課長会で、子ども一人当たり畳一枚、一・六五平方メートルが横になって休んだりするのに必要な広さと基本的な考えを示しています。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "侵略戦争を美化する新しい歴史教科書をつくる会の教科書の見解を問う",
          "question": "侵略戦争を美化する新しい歴史教科書をつくる会の教科書の見解を問うについて質問いたします。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "一九一〇年の韓国併合",
          "question": "一九一〇年の韓国併合についてです。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2#one"
        }
      ],
      "memberId": "hiroko_suzuki"
    },
    {
      "meetingId": "h13-2t",
      "member": "本多健信",
      "party": "民主",
      "kind": "一般質問",
      "date": "6月28日",
      "topics": [
        "ケーブルテレビ事業",
        "プラン21",
        "学校児童数の適正規模と学校校舎の整備",
        "教科書採択事務",
        "品川シルバー大学",
        "臨海副都心線第二期事業および埼京線の大崎延伸",
        "大崎駅東西自由通路および大崎駅橋上駅舎"
      ],
      "qaSummaries": [
        {
          "title": "ケーブルテレビ事業",
          "question": "ケーブルテレビ事業、インターネット品川ホームページ、パブリシティ、ポスター、「グラフしながわ」「しながわガイド」それぞれの取り組みにレベルアップが感じられます。",
          "answer": "区側は、ケーブルテレビやインターネットの特性を活用し、区民の参加も取り入れるなど親しまれる情報の発信にも力を入れてきております。"
        },
        {
          "title": "プラン21",
          "question": "プラン21の地域に開かれた学校づくりの後退はあってはならないことであり、その点につきましてお伺いさせていただきます。",
          "answer": "区側は、プラン21に少しの後退や停滞が生じないよう努力をしてまいる所存でございます。"
        },
        {
          "title": "学校児童数の適正規模と学校校舎の整備",
          "question": "学校児童数の適正規模と学校校舎の整備についてお伺いいたします。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "教科書採択事務",
          "question": "教科書採択事務についてお伺いいたします。",
          "answer": "区側は、教科書採択に伴う教育現場の現状についてでございますが、本区は昨年度に引き続き、文部科学省の教科書採択モデル地区として指定をされており、教育委員会による公正で透明度の高い採択ができるシステムを取り入れております。"
        },
        {
          "title": "品川シルバー大学",
          "question": "品川シルバー大学についてお伺いいたします。",
          "answer": "区側は、シルバー大学は高齢者の方に、将来にわたってさまざまな分野の学習をすることにより、地域の中で健康で生きがいのある生活を送っていただこうと、平成五年度より実施をしているものでございます。"
        },
        {
          "title": "臨海副都心線第二期事業および埼京線の大崎延伸",
          "question": "臨海副都心線第二期事業および埼京線の大崎延伸についてお伺いいたします。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "大崎駅東西自由通路および大崎駅橋上駅舎",
          "question": "大崎駅東西自由通路および大崎駅橋上駅舎についてお伺いいたします。",
          "answer": "区側は、大崎駅東西自由通路および橋上駅舎についてでございますが、大崎駅東西自由通路につきましては、これまで東側部分を平成十四年十二月のりんかい線開通時までに整備をし、西側部分は西口の四街区の再開発時に駅前広場の整備等に合わせまして、一体的に整備をする計画でございました。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2#one"
        }
      ],
      "memberId": "x-honda-takenobu"
    },
    {
      "meetingId": "h13-2t",
      "member": "本田義一",
      "party": "―",
      "kind": "一般質問",
      "date": "6月28日",
      "topics": [
        "第三次品川区長期基本計画と第一次品川区総合実施計画",
        "生活習慣病を予防する環境づくり",
        "鉄道騒音公害の対策",
        "品川版ブックスタートの実施および子どもの読書向上"
      ],
      "qaSummaries": [
        {
          "title": "第三次品川区長期基本計画と第一次品川区総合実施計画",
          "question": "二十一世紀を迎え、政治、経済、社会が共通して改革を大きなテーマにしていますが、東京都の内部団体から基礎的自治体として自立した品川区が、みずからの責任と自主財源の拡充によって、主体的に施策を展開する地方主権の仕組みを構築して、区民と一体となって新しい区政をつくっていくときに、その羅針盤というべき第三次。",
          "answer": "区側は、財政計画についてでございますが、第三次長期基本計画および総合実施計画の財政計画は、計画策定時の政府経済見通しや税財政制度の動向を基礎に、これまで培ってまいりました当局の財政力を勘案してつくり上げたものでございます。"
        },
        {
          "title": "生活習慣病を予防する環境づくり",
          "question": "既に品川区は本年度の新規事業として、健康日本21プランに基づく品川区健康づくりプラン21の策定に取り組まれていますが、区が行っている健康づくり諸事業を教訓にしながら、深刻な社会問題になっている生活習慣病から区民を守る処方せんと具体的な実践方策を推進されることをまず強調するものであります。",
          "answer": "区側は、我が国の疾病構造が感染症から生活習慣病へと変化しており、品川区におきましても、区民が高齢期においても健やかで心豊かな生活が送れるよう、健康寿命の延長のため、生活習慣病の克服が大きな課題となっております。"
        },
        {
          "title": "鉄道騒音公害の対策",
          "question": "私はことしの予算特別委員会で、区内を通過する東海道本線の列車騒音について指摘し、沿線住民が長年にわたって騒音被害で悩んでいることを訴え、品川区当局としても実態を調査把握して鉄道事業者に改善を要請すべきことを質問いたしました。",
          "answer": "区側は、議員ご指摘のとおり、鉄道騒音につきましては、新幹線は環境基準が設定されておりますが、在来線につきましては新設または大規模改良に関してのみ指針が設定されてございまして、鉄道事業者に在来線に関しては、これも努力義務という形で課されているだけであると。"
        },
        {
          "title": "品川版ブックスタートの実施および子どもの読書向上",
          "question": "品川のすべてのお子さんの健やかな成長を願って本質問を行いますが、大阪の小学校の殺傷事件は何とも言いがたい悲しみとショックを受けました。",
          "answer": "区側は、ブックスタート制度の実施についてでございますけれども、昨年の子ども読書年を契機にいたしまして、赤ちゃんの定期健康診断時に絵本をプレゼントいたしますブックスタート制度が幾つかの自治体で始まりましたことは私どもも承知してございます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=2#one"
        }
      ],
      "memberId": "x-honda-giichi"
    },
    {
      "meetingId": "h13-2t",
      "member": "高星正利",
      "party": "民主",
      "kind": "一般質問",
      "date": "6月29日",
      "topics": [
        "地域との共生のあり方",
        "二点目の東京ベイエリア21の諸課題",
        "ＩＳＯ環境負荷の問題",
        "プレーパーク"
      ],
      "qaSummaries": [
        {
          "title": "地域との共生のあり方",
          "question": "開かれた特色ある学校を目指すため、地域との共生を目指すのは当然であります。",
          "answer": "区側は、地域との関係、それから特に物によってはやはり危険が伴うというか、木に登ったり、木の上につくった小屋に子どもたちが自由に登りおりできると。"
        },
        {
          "title": "二点目の東京ベイエリア21の諸課題",
          "question": "二点目の東京ベイエリア21の諸課題についてでございます。",
          "answer": "区側は、東京ベイエリア21の内容でございますが、総合的・長期的な視点から東京臨海地域の役割や目指すべき方向を示すとともに、土地利用や基盤整備など都市づくりの指針、東京港などの物流機能や臨海副都心を初めとする拠点整備の今後のあり方を示したものでございます。"
        },
        {
          "title": "ＩＳＯ環境負荷の問題",
          "question": "品川区には、公設、民間を問わず多くのプールがあります。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "プレーパーク",
          "question": "まずプレーパーク、似たようなところで学校のビオトープについてお聞かせいただきたいと思うんですが、これも本会議等で議論になった経過があるわけでありますけれども、大井第一小学校にビオトープがあるとお聞きしましたので、早速見学をしてきました。",
          "answer": "区側は、議員ご指摘のように、昨今の多発する少年犯罪と子どもたちの遊び場環境の変化との関連について、専門家が指摘していることは承知しております。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        }
      ],
      "memberId": "x-takahoshi-masatoshi"
    },
    {
      "meetingId": "h13-2t",
      "member": "鈴木真澄",
      "party": "自民",
      "kind": "一般質問",
      "date": "6月29日",
      "topics": [
        "品川区としての中小企業支援策",
        "清掃事業とリサイクル",
        "ペイオフ対策"
      ],
      "qaSummaries": [
        {
          "title": "品川区としての中小企業支援策",
          "question": "品川区としての中小企業支援策について質問をいたします。",
          "answer": "区側は、品川区としての先進事例としてすばらしい施設にしていただきまして、今後、品川区の施設整備の中心になっていくような対応をしていただきたいと思いますので、よろしくお願いします。"
        },
        {
          "title": "清掃事業とリサイクル",
          "question": "清掃事業とリサイクルについてお伺いをいたします。",
          "answer": "区側は、リサイクルの推進、災害に強いまちづくり、地域産業の創業支援や臨海副都心線の整備促進などでございます。"
        },
        {
          "title": "ペイオフ対策",
          "question": "ペイオフ対策について質問をさせていただきます。",
          "answer": "区側は、国や都の状況でございますが、それぞれ研究会で検討をしてございますが、国がこの一月に中間報告を出して以降、具体的な対応指針はまだ出されてございません。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        }
      ],
      "memberId": "x-suzuki-masumi"
    },
    {
      "meetingId": "h13-2t",
      "member": "藤田二郎",
      "party": "公明",
      "kind": "一般質問",
      "date": "6月29日",
      "topics": [
        "環境に優しい品川の街づくり",
        "区所有のディーゼル車",
        "屋上緑化",
        "高齢者施策の拡充",
        "介護者休養事業の拡大",
        "ひとり暮らし高齢者をサポートするペットロボットの導入",
        "音楽活動"
      ],
      "qaSummaries": [
        {
          "title": "環境に優しい品川の街づくり",
          "question": "環境に優しい品川の街づくり」についてお伺いいたします。",
          "answer": "区側は、環境に優しい品川の街づくりについて」七点のご質問がございました、このうち五点についてご説明をさせていただきます。"
        },
        {
          "title": "区所有のディーゼル車",
          "question": "区所有のディーゼル車についてであります。",
          "answer": "区側は、ディーゼル車に関してでございますが、平成十三年六月現在の区有車百八十四台のうち、ディーゼル車は三十台でございます。"
        },
        {
          "title": "屋上緑化",
          "question": "著しい都市化の進展で気温が郊外より高くなるヒートアイランド現象が問題視され、都市部の乾燥化や大気汚染、そして夏の集中豪雨など、さまざまな現象が指摘されています。",
          "answer": "区側は、屋上緑化についてでございますが、当区におきましては、平成六年にみどりの条例を制定して以来、着実に緑化を推進してまいりました。"
        },
        {
          "title": "高齢者施策の拡充",
          "question": "高齢者施策の拡充についてお伺いいたします。",
          "answer": "区側は、特別養護老人ホームの個室化について区の基本的な考え方でございますが、区では、これまで長期にわたりまして計画的に特別養護老人ホームを建設し、量的整備を図ってまいりました。"
        },
        {
          "title": "介護者休養事業の拡大",
          "question": "介護者休養事業の拡大についてお伺いいたします。",
          "answer": "区側は、介護者休養事業の拡大についてでございますが、区では、在宅高齢者を介護している方々を対象に、激励の集いや宿泊研修等を実施してきております。"
        },
        {
          "title": "ひとり暮らし高齢者をサポートするペットロボットの導入",
          "question": "ひとり暮らし高齢者をサポートするペットロボットの導入についてお伺いいたします。",
          "answer": "区側は、ひとり暮らしの高齢者の生活に潤いを与えることなどが期待をできるものと聞いております。"
        },
        {
          "title": "音楽活動",
          "question": "音楽活動についてお伺いいたします。",
          "answer": "区側は、音楽活動についてでございますが、心身障害者福祉会館を初めとする各施設におきまして、現在さまざまな形態で音楽活動が取り入れられております。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        }
      ],
      "memberId": "x-fujita-jiro"
    },
    {
      "meetingId": "h13-2t",
      "member": "宮崎克俊",
      "party": "共産",
      "kind": "一般質問",
      "date": "6月29日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "36:◯宮崎克俊君日本共産党を代表して、一般質問を行います。初めは、区内中小企業を倒産に追い込む小泉内閣の「不良債権の最終処理」を問う、の質問です。小泉内閣は二十六日、構造改革の基本方針、いわゆる「骨太方針」を決定しました。基本方針が最優先で掲げるのが「不良債権の早期最終処理」です。これは三月の日米。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        }
      ],
      "memberId": "x-miyazaki-katsutoshi"
    },
    {
      "meetingId": "h13-2t",
      "member": "築舘武雄",
      "party": "民主",
      "kind": "一般質問",
      "date": "6月29日",
      "topics": [
        "生涯学習",
        "在宅介護サービス"
      ],
      "qaSummaries": [
        {
          "title": "生涯学習",
          "question": "生涯学習について質問いたします。",
          "answer": "区側は、少子化や、家庭、地域での教育力の低下といった、保護者や幼児を取り巻く環境変化の中で保育ニーズは多様化しており、私立幼稚園の果たす役割はますます大きくなっております。"
        },
        {
          "title": "在宅介護サービス",
          "question": "在宅介護サービスについて質問いたします。",
          "answer": "区側は、高齢者に対する生きがい対策についてのお尋ねでございますが、従来、高齢者といえば「社会的弱者」としてとらえられがちでありましたが、今日「前向きに積極的に生きる高齢者」の増加を含め、高齢者像は変化してきております。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=4#one"
        }
      ],
      "memberId": "x-tsukidate-takeo"
    },
    {
      "meetingId": "h13-3t",
      "member": "南恵子",
      "party": "共産",
      "kind": "一般質問",
      "date": "9月20日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "6:◯南恵子君日本共産党を代表し、以下三点にわたり一般質問を行います。まず質問に先立って、九月十一日に米国で起きた同時多発テロについて述べさせていただきます。初めに、無謀なテロのため亡くなられた方々に心から哀悼の意を表します。今回の同時多発テロは、多数の市民の命を無差別に奪う史上例を見ない蛮行で、絶。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=8#one"
        }
      ],
      "memberId": "x-minami-keiko"
    },
    {
      "meetingId": "h13-3t",
      "member": "須藤安通",
      "party": "民主",
      "kind": "一般質問",
      "date": "9月20日",
      "topics": [
        "心の健康づくり"
      ],
      "qaSummaries": [
        {
          "title": "心の健康づくり",
          "question": "心の健康づくりにつきましては、長計でもその情報の収集・発信などに努めるというふうに触れております。",
          "answer": "区側は、一点目の、まず幼保一元化の問題でございますが、少子化時代におきます働く女性がふえている中、区立幼稚園でも三歳児保育や預かり保育など、子育て支援策の拡充が必要であることは十分に認識をしてございます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=8#one"
        }
      ],
      "memberId": "x-suto-yasumichi"
    },
    {
      "meetingId": "h13-3t",
      "member": "北野富江",
      "party": "―",
      "kind": "一般質問",
      "date": "9月20日",
      "topics": [
        "男女共同参画社会を目指す第三次行動計画品川プラン",
        "品川区介護サービス向上委員会答申",
        "障害者ケアマネジメント"
      ],
      "qaSummaries": [
        {
          "title": "男女共同参画社会を目指す第三次行動計画品川プラン",
          "question": "一九九九年六月、男女共同参画社会基本法が制定・施行されました。",
          "answer": "区側は、計画の推進に当たりまして区の基本姿勢についてでございますが、区は、これまで昭和五十六年、平成三年と二度も行動計画を策定いたしまして、その実現に積極的に取り組んでまいりました。"
        },
        {
          "title": "品川区介護サービス向上委員会答申",
          "question": "答申書を受けて、各事業者に評価結果と改善項目を示し、改善計画を求めています。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "障害者ケアマネジメント",
          "question": "身体・知的・精神の三障害のケアマネジメントを一本化した養成研修は九七年度から実施され、受講者は年々ふえています。",
          "answer": "区側は、障害者ケアマネジメント体制についてですけれども、これは措置から契約という形で、介護保険制度はケアマネージャーが制度内にあるわけで、プランを立てながらサービス提供をしていくわけです。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=8#one"
        }
      ],
      "memberId": "x-kitano-tomie"
    },
    {
      "meetingId": "h13-3t",
      "member": "高木明",
      "party": "民主",
      "kind": "一般質問",
      "date": "9月20日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "37:◯高木明君民主党区民連合を代表して、一般質問をさせていただきます。最初に、過般のマンハッタン貿易センタービルの世界を震撼びっくりさせたテロリストの爆殺事件に関しましては、史上まれに見る多大の犠牲者が出ましたこと、心から哀悼の意を表してまいりたいと思います。このことの全貌の解明には不透明なところ。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=8#one"
        }
      ],
      "memberId": "x-takagi-akira"
    },
    {
      "meetingId": "h13-3t",
      "member": "中島美恵",
      "party": "公明",
      "kind": "一般質問",
      "date": "9月20日",
      "topics": [
        "公園ボランティア制度の創設と花づくりボランティア",
        "子育て支援策の充実",
        "出産育児一時金委任払い制度"
      ],
      "qaSummaries": [
        {
          "title": "公園ボランティア制度の創設と花づくりボランティア",
          "question": "花や緑は人々に潤いと安らぎを与えてくれます。",
          "answer": "区側は、公園ボランティア制度でございますが、身近なところにある公園の管理を地域にお住まいの方々にゆだねるもので、このことは公園への愛着を高めるのに役立つばかりでなく、コミュニティの醸成にもつながるものと考えております。"
        },
        {
          "title": "子育て支援策の充実",
          "question": "今日における少子化の最大の原因と言える晩婚化の問題は、出産や子育てに伴う負担感が強く意識されているからであると考えられています。",
          "answer": "区側は、新生児や妊産婦に対する支援でございますが、現在、保健所、保健センターなどで、生後二十八日以内の新生児の方々を対象に訪問指導員が家庭訪問しまして、心と体の健康、あるいは発育・発達、母乳栄養等について適切な指導を行いまして、必要に応じて保健所等の保健婦が二回目以降の訪問も実施しているところでございます。"
        },
        {
          "title": "出産育児一時金委任払い制度",
          "question": "出産育児一時金委任払い制度」についてお伺いいたします。",
          "answer": "区側は、出産育児一時金委任払い制度についてですが、区から医療機関へ直接出産育児一時金を支払うことによりまして、被保険者の利便性が図られることとなり、被保険者の負担も軽減されるものと思われます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=8#one"
        }
      ],
      "memberId": "x-nakajima-mie"
    },
    {
      "meetingId": "h13-3t",
      "member": "塚本利光",
      "party": "民主",
      "kind": "一般質問",
      "date": "9月21日",
      "topics": [
        "コミュニティの活性策",
        "人事厚生制度の改革"
      ],
      "qaSummaries": [
        {
          "title": "コミュニティの活性策",
          "question": "私は、今住んでいるところに生を受け五十と有余年、議員という職責を与えられて自治体の経営のチェックと地域社会の福祉の増進を図ることが役目であると考えていますが、地域共同体の変化、消長には大きなものがあると言わざるを得ません。",
          "answer": "区側は、コミュニティとは、個人あるいは家族のみでは解決できない問題を自発的に近隣、あるいは地域で共同して解決していく地域社会が形成されていることと受けとめておりますが、現状を見ますと、議員ご指摘の現象が進行し、隣人や地域への関心が薄れがちな傾向が指摘されてございます。"
        },
        {
          "title": "人事厚生制度の改革",
          "question": "昨年四月に都区制度が改正され、二十三区は東京都の内部団体から基礎的自治体となり、その自主性が一歩前進いたしましたが、一般市と比較して、いわゆる調整三税が都に属し、また人事権も特人厚、特別区人事厚生組合に留保されています。",
          "answer": "区側は、本区は、東京二十三区清掃一部事務組合の設立に当たりまして、規約の附則に共同処理廃止に関する規定を設けるなど特別区の主体性、自律性を確保するため、主導的な役割を担ってきたと思っております。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        }
      ],
      "memberId": "x-tsukamoto-toshimitsu"
    },
    {
      "meetingId": "h13-3t",
      "member": "上山弘文",
      "party": "共産",
      "kind": "一般質問",
      "date": "9月21日",
      "topics": [
        "震災に備え災害に強いまちづくり",
        "この視察"
      ],
      "qaSummaries": [
        {
          "title": "震災に備え災害に強いまちづくり",
          "question": "震災に備え災害に強いまちづくりについての質問を行います。",
          "answer": "区側は、まちづくりニュース、懇談会、建てかえアドバイスなどによりまして、一層の促進を図ってまいります。"
        },
        {
          "title": "この視察",
          "question": "この視察について述べたいと思います。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        }
      ],
      "memberId": "x-ueyama-hirofumi"
    },
    {
      "meetingId": "h13-3t",
      "member": "田中豪",
      "party": "―",
      "kind": "一般質問",
      "date": "9月21日",
      "topics": [
        "乳児医療支援の充実",
        "目黒川の水質浄化",
        "商店街支援の充実",
        "新たなる商店街支援"
      ],
      "qaSummaries": [
        {
          "title": "乳児医療支援の充実",
          "question": "乳児医療支援の充実についてお伺いします。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        },
        {
          "title": "目黒川の水質浄化",
          "question": "目黒川の水質浄化についてお伺いいたします。",
          "answer": "区側は、現在の目黒川の水質についてでございますが、平成十二年度の公共用水域調査結果によりますと、代表的な水質指標であるＢＯＤで見た目黒川の居木橋での水質は、年間六回の平均値で四ｐｐｍとなっております。"
        },
        {
          "title": "商店街支援の充実",
          "question": "商店街支援の充実についてお伺いいたします。",
          "answer": "区側は、商店街支援に関するご質問でございますが、五反田駅、目黒駅周辺の商店街は、交通拠点という立地環境のもとで、いわゆるターミナル型商店街としての特徴を持っております。"
        },
        {
          "title": "新たなる商店街支援",
          "question": "新たなる商店街支援についてお伺いいたします。",
          "answer": "区側は、商店街支援に関するご質問でございますが、五反田駅、目黒駅周辺の商店街は、交通拠点という立地環境のもとで、いわゆるターミナル型商店街としての特徴を持っております。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        }
      ],
      "memberId": "takeshi_tanaka"
    },
    {
      "meetingId": "h13-3t",
      "member": "菅家秀夫",
      "party": "民主",
      "kind": "一般質問",
      "date": "9月21日",
      "topics": [
        "住宅の管理運営"
      ],
      "qaSummaries": [
        {
          "title": "住宅の管理運営",
          "question": "入居事務から転居、家賃の収滞納処理、小破修理、保全や清掃等を考えますと、現在の都市整備公社の持つ能力では大変不安であります。",
          "answer": "区側は、住宅の管理のご質問でございますが、区民住宅の管理は現在四百戸であることから、募集や入居者管理は区が行い、建設型と一部借り上げ住宅の建物維持管理は品川都市整備公社が分担をしております。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        }
      ],
      "memberId": "x-kanke-hideo"
    },
    {
      "meetingId": "h13-3t",
      "member": "辻幸雄",
      "party": "公明",
      "kind": "一般質問",
      "date": "9月21日",
      "topics": [
        "防災対策",
        "高齢者居住安定確保法の施行と高齢者住宅政策"
      ],
      "qaSummaries": [
        {
          "title": "防災対策",
          "question": "防災対策についてお伺いいたします。",
          "answer": "区側は、議員ご指摘の、本年七月十七日に実施されました都の図上訓練には当区も情報伝達訓練実施機関として参加をいたしました。"
        },
        {
          "title": "高齢者居住安定確保法の施行と高齢者住宅政策",
          "question": "高齢者居住安定確保法の施行と高齢者住宅政策についてお伺いいたします。",
          "answer": "区側は、高齢者の居住の安定確保に関する法律では、高齢者が円滑に入居し、安心して生活できる賃貸住宅市場の整備を大きな柱の一つとし、高齢者の入居を拒まない賃貸住宅の登録・閲覧制度と、登録住宅を対象に滞納家賃の債務保証制度が十月から施行されます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=10#one"
        }
      ],
      "memberId": "x-tsuji-yukio"
    },
    {
      "meetingId": "h13-4t",
      "member": "松澤利行",
      "party": "民主",
      "kind": "一般質問",
      "date": "11月21日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "6:◯松澤利行君私は、自由民主党品川区議団を代表して一般質問を行います。区民の皆様の意見や要望を代弁してまいります。質問の第１点目は、品川における教育の諸問題についてお伺いをいたします。近年、テレビや新聞等のマスコミから「学級崩壊」というニュースや記事が流されています。品川区議会でもここ三、四年、各。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=14#one"
        }
      ],
      "memberId": "x-matsuzawa-toshiyuki"
    },
    {
      "meetingId": "h13-4t",
      "member": "船波恵子",
      "party": "ネット",
      "kind": "一般質問",
      "date": "11月21日",
      "topics": [
        "雇用対策",
        "保育園非常勤職員の活用"
      ],
      "qaSummaries": [
        {
          "title": "雇用対策",
          "question": "雇用対策についてお伺いいたします。",
          "answer": "区側は、今国会の補正予算に盛り込まれまして、去る11月16日に成立しました新たな緊急地域雇用創出特別交付金の詳しい内容につきましては、いまだ国より説明を受けてございませんけれども、都を通しました情報によりますと、１つには、前回の平成11年度からの実施期間を継続する形で、新たに平成16年度まで３カ年実施すること。"
        },
        {
          "title": "保育園非常勤職員の活用",
          "question": "保育園非常勤職員の活用についてお伺いいたします。",
          "answer": "区側は、非常勤職員対象の研修についてでございますが、現在、採用が決まりました後に保育課で採用条件等の説明を行いまして、その後、勤務する保育園に配置し、園長が、本人の職歴あるいは家庭での子育ての経験等から適材適所により配置部署を決めまして、マニュアルに基づいて職務内容を説明する、こういうような流れになってございます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=14#one"
        }
      ],
      "memberId": "x-funanami-keiko"
    },
    {
      "meetingId": "h13-4t",
      "member": "嶋邦子",
      "party": "公明",
      "kind": "一般質問",
      "date": "11月21日",
      "topics": [
        "ドメスティック・バイオレンスに対する課題",
        "区民健康診査の拡充",
        "胃がん検診に血清ペプシノゲン検査を取り入れること",
        "品川区におけるたばこ対策",
        "読書がはぐくむ子供の心"
      ],
      "qaSummaries": [
        {
          "title": "ドメスティック・バイオレンスに対する課題",
          "question": "ドメスティック・バイオレンスに対する課題についてお伺いいたします。",
          "answer": "区側は、ドメスティック・バイオレンス防止のための取り組みについてでございますが、従来は夫婦間の暴力は家庭内の問題として見過ごされてまいりましたが、近年は女性の人権侵害として認識されるようになり、その防止が大きな課題となってきております。"
        },
        {
          "title": "区民健康診査の拡充",
          "question": "区民健康診査の拡充についてお伺いいたします。",
          "answer": "区側は、区民健康診査の中でＣ型肝炎ウイルス抗体検査を実施するための体制準備等についてでありますが、国におけるＣ型肝炎緊急総合対策の動向に合わせ、区民健康診査へのＣ型肝炎ウイルス検査の導入に向けまして、医師会等関係機関との調整も含め検討を進めております。"
        },
        {
          "title": "胃がん検診に血清ペプシノゲン検査を取り入れること",
          "question": "胃がん検診に血清ペプシノゲン検査を取り入れることについてであります。",
          "answer": "区側は、胃がん検診時におけるペプシノゲン検査は、簡便性、有効性については一定の評価がされておりますが、一方、早期胃がんの発見にはすぐれているものの、進行がんを見落としてしまう可能性があることや、現在推奨されている基準を用いますと、検査を受けた方々の３割から４割程度の方が精密検診の対象となるなど、問題点も有していると認識しております。"
        },
        {
          "title": "品川区におけるたばこ対策",
          "question": "私は、６月の第２回定例本会議の一般質問で、品川区の喫煙防止教育の推進など、思春期の健康づくり等を質問させていただき、教育現場では積極的に努力して分煙対策を推進していただいている現状をお知らせいただきました。",
          "answer": "区側は、区のたばこ対策推進の現状等についてでありますが、区では平成12年度より、保健所および保健センターの事業として、「たばこ・さよなら教室」を年２コース、「禁煙指導者研修会」を年１回、それぞれ開催しております。"
        },
        {
          "title": "読書がはぐくむ子供の心",
          "question": "読書がはぐくむ子供の心についてお伺いいたします。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=14#one"
        }
      ],
      "memberId": "x-shima-kuniko"
    },
    {
      "meetingId": "h13-4t",
      "member": "飯沼雅子",
      "party": "共産",
      "kind": "一般質問",
      "date": "11月21日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "34:◯飯沼雅子君日本共産党品川区議団を代表して、質問をいたします。初めに、高齢者・障害者にとって「やさしいまち」をめざし総点検を、について質問いたします。「障害者の社会参加と平等の実現」をテーマにした国際障害者年から20年がたちました。この間、障害者施策は大きく前進したと言われていますが、障害者の。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=14#one"
        }
      ],
      "memberId": "x-iinuma-masako"
    },
    {
      "meetingId": "h13-4t",
      "member": "原雅美",
      "party": "民主",
      "kind": "一般質問",
      "date": "11月22日",
      "topics": [
        "事務事業の業務の外部委託",
        "区内小中学校における環境教育",
        "都市計画道路補助163号線にかかわる一本橋商店街対策"
      ],
      "qaSummaries": [
        {
          "title": "事務事業の業務の外部委託",
          "question": "事務事業の業務の外部委託についてお伺いいたします。",
          "answer": "区側は、事務事業評価など新たな手法も積極的に取り入れながら、引き続き堅実な財政運営に徹し、健全財政を維持してまいりたいと考えているところでございます。"
        },
        {
          "title": "区内小中学校における環境教育",
          "question": "区内小中学校における環境教育についてお伺いいたします。",
          "answer": "区側は、環境問題につきましては、子供のころから環境に対する基礎的な知識を身につけるとともに、環境に関するさまざまな体験を積み、積極的に環境を守り育てる態度を養っていくことが大切であると考えております。"
        },
        {
          "title": "都市計画道路補助163号線にかかわる一本橋商店街対策",
          "question": "都市計画道路補助163号線にかかわる一本橋商店街対策についてお伺いいたします。",
          "answer": "区側は、都市計画道路の事業化に当たりましては、去る８月30日に全体説明会を行い、事業の必要性や整備効果につきまして幅広く区民の皆様にお示しし、理解とご協力をお願いしてまいりました。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
        }
      ],
      "memberId": "x-hara-masami"
    },
    {
      "meetingId": "h13-4t",
      "member": "原雅美",
      "party": "―",
      "kind": "一般質問",
      "date": "11月22日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "11:◯原雅美君自席から再質問させていただきます。大変前向きなお答えも含まれておりまして、ありがとうございました。幾つかの再質問と要望をさせていただきたいと思います。区財政の運営と進め方につきましては、区長さんの方からお答えありましたけれども、品川方式と申しますか、事業部での予算編成に対する姿勢、あ。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
        }
      ],
      "memberId": "x-hara-masami"
    },
    {
      "meetingId": "h13-4t",
      "member": "金高政男",
      "party": "民主",
      "kind": "一般質問",
      "date": "11月22日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "15:◯金高政男君私は、民主党区民連合を代表いたしまして、ただいまより一般質問を行います。まず初めに防災都市、すなわち災害に強いまちづくりについてであります。私たちの周りには、さまざまな危険や不安が存在しています。特に地震、火災、水害などに対しては常日ごろからの十分な対策を欠かすことができません。去。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
        }
      ],
      "memberId": "x-kanetaka-masao"
    },
    {
      "meetingId": "h13-4t",
      "member": "林和也",
      "party": "民主",
      "kind": "一般質問",
      "date": "11月22日",
      "topics": [
        "防災対策"
      ],
      "qaSummaries": [
        {
          "title": "防災対策",
          "question": "阪神・淡路大震災から６年が過ぎ、７年目を迎えようとしています。",
          "answer": "区側は、リヤカー、チェーンソー等の地域配備についてでございますが、現在、区では全ての防災区民組織に応急対策のため、防災資器材を配備してございます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
        }
      ],
      "memberId": "x-hayashi-kazuya"
    },
    {
      "meetingId": "h13-4t",
      "member": "鶴尚",
      "party": "公明",
      "kind": "一般質問",
      "date": "11月22日",
      "topics": [
        "区民と行政との協働およびパートナーシップの形成",
        "岩手県宮古市および徳島県神山町との都市提携"
      ],
      "qaSummaries": [
        {
          "title": "区民と行政との協働およびパートナーシップの形成",
          "question": "ここで使う「協働」という言葉は、同じ目的のために協力して働くという意味の協働であります。",
          "answer": "区側は、本年１１月宮崎市で開催されました全国都市問題会議に出席した感想をとのことでございますが、ボランティアとまちづくりを基本テーマに、「市民と行政との協働と市民自治の新展開」が報告されました。"
        },
        {
          "title": "岩手県宮古市および徳島県神山町との都市提携",
          "question": "私たち区議会厚生委員会の一行は、先月30日、前日の秋田県鷹巣町に引き続き、本州最東端の街、岩手県宮古市を訪問し、知的障害者デイサービス事業、健康づくり生き生き健康都市宣言、老人保健福祉計画・介護保険事業計画などの調査活動を行いました。",
          "answer": "区側は、品川区、宮古市、神山町の三者による災害時協定と都市提携のご提案でございますが、水と緑の市町村交流につきましては、昭和61年に基本構想を策定し、神奈川県山北町とは昭和63年から、山梨県早川町とは平成２年から、ぞれぞれ交流協定を締結いたしまして、交流の拡充を図ってきたものでございます。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
        }
      ],
      "memberId": "x-tsuru-hisashi"
    },
    {
      "meetingId": "h13-4t",
      "member": "桜井恵子",
      "party": "共産",
      "kind": "一般質問",
      "date": "11月22日",
      "topics": [
        "（発言項目は会議録参照）"
      ],
      "qaSummaries": [
        {
          "title": "質問の概要",
          "question": "41:◯桜井恵子君日本共産党を代表して一般質問を行います。最初に、横暴なリストラに反対し、暮らし、地域産業を守る取り組みについて質問します。不況の進行と大規模なリストラによって９月の完全失業率は5.3％となり、完全失業者数は357万人潜在失業者800万人、10人に１人という史上最悪の事態にあります。。",
          "answer": "この発言に対する答弁を会議録から特定できませんでした。会議録の全文をご確認ください。"
        }
      ],
      "links": [
        {
          "type": "minutes",
          "label": "公式会議録を読む",
          "url": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=16#one"
        }
      ],
      "memberId": "x-sakurai-keiko"
    }
  ]
};
