// 品川区議会議長交際費の支出状況（表示は gicho-kosaihi.html と kosaihi-page.js）
// scripts/prepare_gicho_kosaihi.py が公式ページから作る。手で直さないこと。
// 書式は data/kucho-kosaihi.js と共通。docs/data-schema.md の「交際費」を参照。
window.SHINAGAWA_KOSAIHI = window.SHINAGAWA_KOSAIHI || {};
window.SHINAGAWA_KOSAIHI.gicho = {
  "id": "gicho",
  "title": "議長交際費",
  "holder": "品川区議会議長",
  "description": "議長が議会を代表して外部と交際するために支出する経費です。品川区議会は3か月ごとに、支出項目別の件数・金額と内容（備考）を公開しています。区分の呼び方は時期によって違い、公式の表記のまま載せています。",
  "officialUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending",
  "officialLabel": "品川区議会の議長交際費ページ",
  "standards": {
    "label": "品川区議会議長交際費支出基準（PDF）",
    "url": "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/spending.pdf",
    "title": "品川区議会議長交際費支出基準",
    "decided": "2024-06-17",
    "decidedLabel": "令和6年6月17日議長決定",
    "applied": "2024-06-17",
    "appliedLabel": "令和6年6月17日適用",
    "articles": [
      {
        "number": 1,
        "heading": "目的",
        "text": "この基準は、品川区議会議長交際費（以下「交際費」という。）の適正かつ公平な執行を図るために必要な事項を定めることを目的とする。"
      },
      {
        "number": 2,
        "heading": "交際費",
        "text": "交際費は次の各号に掲げる経費を言う。",
        "items": [
          "品川区議会議長（以下「議長」という。）またはその代理者が品川区議会（以下「区議会」という）を代表して、外部の関係機関その他区議会と関わりのあるものと交際するにあたり、議会運営上特に必要があり、かつ社会通念上妥当であると認められる経費。",
          "副議長が議長とともにそれぞれの役職をもって出席する会議等にかかる経費。",
          "その他、議長が特に必要と認める経費。"
        ]
      },
      {
        "number": 3,
        "heading": "支出の相手方",
        "text": "支出の相手方は、区議会および区政運営に深い関係を有する個人または団体とする。"
      },
      {
        "number": 4,
        "heading": "支出項目",
        "text": "交際費の内容は別表に定めるとおりとし、支出は予算の範囲内で、かつ必要最小限でなければならない。"
      },
      {
        "number": 5,
        "heading": "交際費の公表",
        "text": "交際費の公正と透明性を高めるため、支出状況を区議会のホームページで公表する。"
      },
      {
        "number": 6,
        "heading": "その他",
        "text": "支出基準については、社会経済情勢の変化等に十分考慮し、適正な執行を図るため、適宜見直しを行う。"
      }
    ],
    "table": [
      {
        "category": "接遇",
        "content": "国、他の地方公共団体、各種関係団体、議長表敬者等との接遇・折衝等の経費"
      },
      {
        "category": "儀礼",
        "content": "慶事、弔事、餞別、見舞等に要する経費"
      },
      {
        "category": "会費",
        "content": "関係団体等が主催する行事の会費又は会費相当の経費"
      },
      {
        "category": "その他",
        "content": "議会運営上、特に議長が重要であると判断し必要であると認める経費"
      }
    ]
  },
  "periodUnit": "quarter",
  "categories": [
    "接遇",
    "儀礼",
    "会費",
    "その他",
    "儀礼(お祝い)",
    "儀礼(香典等)",
    "接遇経費",
    "儀礼(儀礼)"
  ],
  "checkedAt": "2026-12-04",
  "fiscalYears": [
    {
      "id": "r08",
      "label": "令和8年度",
      "complete": false,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending",
      "periods": [
        {
          "id": "r08-q1",
          "label": "4月〜6月",
          "count": 10,
          "amount": 120800,
          "breakdown": [
            {
              "category": "接遇",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼",
              "count": 3,
              "amount": 59800,
              "notes": [
                "元区議会議員死亡香典",
                "元区議会議員死亡香典",
                "元区議会議員供花代"
              ]
            },
            {
              "category": "会費",
              "count": 7,
              "amount": 61000,
              "notes": [
                "特別区議会議長会意見交換会",
                "特別区議会議長会意見交換会",
                "旧東海道品川宿周辺まちづくり協議会総会・懇親会",
                "品川区商店街連合会総会・懇親会",
                "品川区新聞販売同業組合・㈱品川デリバリーサービス懇親会",
                "品川食品衛生協会懇親会",
                "品川産業協会定期総会報告会"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r08-q2",
          "label": "7月〜9月",
          "count": 6,
          "amount": 77309,
          "breakdown": [
            {
              "category": "接遇",
              "count": 2,
              "amount": 14409,
              "notes": [
                "議員研修会講師謝礼品",
                "子ども議会出演者謝礼品"
              ]
            },
            {
              "category": "儀礼",
              "count": 2,
              "amount": 47900,
              "notes": [
                "台東区議会議長死亡香典",
                "台東区議会議長死亡生花代"
              ]
            },
            {
              "category": "会費",
              "count": 2,
              "amount": 15000,
              "notes": [
                "品川区重症心身障害児（者）を守る会 創立六十周年感謝の集い",
                "しながわシティバスケットボールクラブ 2026-27シーズンティップオフパーティー"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "r07",
      "label": "令和7年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r7",
      "periods": [
        {
          "id": "r07-q1",
          "label": "4月〜6月",
          "count": 10,
          "amount": 96000,
          "breakdown": [
            {
              "category": "接遇",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼",
              "count": 2,
              "amount": 15000,
              "notes": [
                "能登半島地震等に係る石川県議会支援金（特別区議長会）",
                "区職員死亡香典"
              ]
            },
            {
              "category": "会費",
              "count": 8,
              "amount": 81000,
              "notes": [
                "品川区ひとり親家庭福祉協議会新入学お祝い会",
                "特別区議会議長会意見交換会",
                "しながわシティフットサルクラブ2025/2026シーズンキックオフパーティ",
                "品川区新聞販売同業組合・㈱品川デリバリーサービス懇親会",
                "足立区議会議長就任を祝う会",
                "品川区商店街連合会通常総会",
                "しながわ観光協会通常総会",
                "品川産業協会総会・懇親会"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r07-q2",
          "label": "7月〜9月",
          "count": 6,
          "amount": 78472,
          "breakdown": [
            {
              "category": "接遇",
              "count": 2,
              "amount": 14792,
              "notes": [
                "議員研修会講師謝礼品",
                "議員研修会講師打合せ経費"
              ]
            },
            {
              "category": "儀礼",
              "count": 3,
              "amount": 51680,
              "notes": [
                "区議会議員ご母堂死亡香典",
                "青少年対策地区委員会連合会会長死亡生花代",
                "区議会議員ご母堂死亡生花代"
              ]
            },
            {
              "category": "会費",
              "count": 1,
              "amount": 12000,
              "notes": [
                "目黒区議会議長就任祝賀会"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r07-q3",
          "label": "10月〜12月",
          "count": 14,
          "amount": 213300,
          "breakdown": [
            {
              "category": "接遇",
              "count": 5,
              "amount": 88500,
              "notes": [
                "常任委員会行政視察土産"
              ]
            },
            {
              "category": "儀礼",
              "count": 1,
              "amount": 19800,
              "notes": [
                "区政協力委員死亡生花代"
              ]
            },
            {
              "category": "会費",
              "count": 8,
              "amount": 105000,
              "notes": [
                "大井蔵王権現神社遷座百周年を祝う会",
                "第四日野小学校開校百周年を祝う会",
                "大井第一小学校開校百五十周年記念祝賀会",
                "品川区聴覚障害者協会創立五十周年記念大会祝賀会",
                "第三ブロック区議会連絡協議会",
                "特別区議会議長会意見交換会",
                "東京商工会議所品川支部新年賀詞交歓会",
                "品川宅建運営協議会賀詞交歓会"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r07-q4",
          "label": "1月〜3月",
          "count": 27,
          "amount": 324840,
          "breakdown": [
            {
              "category": "会費",
              "count": 26,
              "amount": 309000,
              "notes": [
                "品川歯科医師会・荏原歯科医師会合同新年会",
                "東京都宅地建物取引業協会第五ブロック賀詞交歓会",
                "部落解放同盟東京都連合会品川支部新春旗開き",
                "品川区柔道整復師会新年会",
                "大井消防協働団体新年交歓会",
                "品川区商連・区振連新年賀詞交歓会",
                "品川区シルバー人材センター新年賀詞交歓会",
                "荏原消防協働団体新年交歓会",
                "東京都行政書士会品川支部・東京行政書士政治連盟品川支部新年賀詞交歓会",
                "民団品川支部新年会",
                "品川区三師会「新年の集い」",
                "品川区公衆浴場協同組合新年会",
                "品川区職員労働組合新春旗開き",
                "品川消防協働団体新年賀詞交歓会",
                "ボーイスカウト東京連盟つばさ地区新年会",
                "品川区ひとり親家庭福祉協議会二分の一成人式",
                "品川区少年野球連盟新年会",
                "品川産業協会新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "旧東海道品川宿周辺まちづくり協議会賀詞交歓会",
                "品川食品衛生協会新年賀詞交歓会",
                "品川区環境衛生協会賀詞交歓会",
                "東京青年会議所品川区委員会新年賀詞交歓会",
                "私立幼稚園協会新春幼児教育懇談会",
                "東京文化交流親善コミュニティー新春ふれあい交流会",
                "西五反田ふれあい会等新年賀詞交歓会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 15840,
              "notes": [
                "区政協力委員死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "r06",
      "label": "令和6年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r6",
      "periods": [
        {
          "id": "r06-q1",
          "label": "4月〜6月",
          "count": 9,
          "amount": 67000,
          "breakdown": [
            {
              "category": "接遇",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "会費",
              "count": 9,
              "amount": 67000,
              "notes": [
                "品川区ひとり親家庭福祉協議会新入学お祝い会",
                "品川区新聞販売同業組合・㈱品川デリバリーサービス懇親会",
                "旧東海道品川宿周辺まちづくり協議会通常総会・懇親会",
                "品川区商店街連合会第73回通常総会・親睦会",
                "品川区聴覚者協会「ヒゲの校長」上映会",
                "しながわシティフットサルクラブ2024/2025シーズン キックオフパーティー",
                "しながわ観光協会通常総会・懇親会",
                "品川産業協会定期総会報告会",
                "東京都品川歯科医師会創立百周年記念式典"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r06-q2",
          "label": "7月〜9月",
          "count": 7,
          "amount": 130840,
          "breakdown": [
            {
              "category": "接遇",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼",
              "count": 5,
              "amount": 70840,
              "notes": [
                "元副区長死亡香典",
                "元副区長生花代",
                "区職員死亡香典",
                "文京区議会議長ご母堂死亡香典",
                "区議会議員ご尊父死亡香典"
              ]
            },
            {
              "category": "会費",
              "count": 2,
              "amount": 60000,
              "notes": [
                "東京青年会議所品川区委員会50周年記念式典会費",
                "しながわシティバスケットボールクラブ2024/2025シーズン TIPOFFパーティー会費"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r06-q3",
          "label": "10月〜12月",
          "count": 14,
          "amount": 237300,
          "breakdown": [
            {
              "category": "接遇",
              "count": 5,
              "amount": 83500,
              "notes": [
                "5常任委員会行政視察謝礼品"
              ]
            },
            {
              "category": "儀礼",
              "count": 3,
              "amount": 54800,
              "notes": [
                "元町会長死亡生花代",
                "区議会議員ご令室死亡香典",
                "区職員死亡香典"
              ]
            },
            {
              "category": "会費",
              "count": 6,
              "amount": 99000,
              "notes": [
                "品川区ホッケー国際交流事業歓送会会費",
                "戸越小学校開校90周年記念祝賀会費",
                "第三ブロック区議会連絡協議会会費【正副議長】",
                "特別区議会議長会意見交換会会費",
                "東京都宅地建物取引業協会賀詞交歓会会費",
                "品川区歯科医師会・荏原歯科医師会合同新年会会費【正副議長】"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r06-q4",
          "label": "1月〜3月",
          "count": 33,
          "amount": 421140,
          "breakdown": [
            {
              "category": "接遇",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼",
              "count": 4,
              "amount": 72140,
              "notes": [
                "元区議会議員死亡香典",
                "元区議会議員死亡生花代",
                "町会長死亡生花代",
                "区議会議員ご令室生花代"
              ]
            },
            {
              "category": "会費",
              "count": 29,
              "amount": 349000,
              "notes": [
                "品川警察署外郭団体新年会",
                "部落解放同盟東京都連合会品川支部新春旗開き ※正副議長",
                "品川区聴覚障害者協会新年会・講演会",
                "大井消防協働団体新年交歓会",
                "品川区商連・区振連新年賀詞交歓会",
                "品川区シルバー人材センター新年賀詞交歓会",
                "荏原消防協働団体合同新年交歓会",
                "品川宅建運営協議会賀詞交歓会",
                "民団品川支部新年会 ※正副議長",
                "品川区三師会「新年の集い」 ※正副議長",
                "ひとり親家庭福祉協議会20歳のお祝い会",
                "品川区公衆浴場協同組合新年会",
                "品川産業協会創立10周年記念祝賀会",
                "東京都行政書士会品川支部新年賀詞交歓会 ※正副議長",
                "平野哲男氏叙勲受賞祝賀会",
                "品川消防協働団体新年賀詞交歓会",
                "品川区職員労働組合新春旗開き",
                "品川区柔道整復師会新年会",
                "品川区少年野球連盟新年会",
                "ボーイスカウト東京連盟つばさ地区新年会",
                "東京青年会議所品川区委員会新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会 ※正副議長",
                "旧東海道品川宿周辺まちづくり協議会賀詞交歓会",
                "品川区環境衛生協会賀詞交歓会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川食品衛生協会新年賀詞交歓会",
                "城南小学校開校百五十周年記念式典・祝賀会 ※正副議長",
                "西五反田ふれあい会等新年賀詞交歓会",
                "私立幼稚園協会新春幼児教育懇談会 ※正副議長"
              ]
            },
            {
              "category": "その他",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "r05",
      "label": "令和5年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r5",
      "periods": [
        {
          "id": "r05-q1",
          "label": "4月〜6月",
          "count": 3,
          "amount": 22000,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 22000,
              "notes": [
                "しながわシティフットサルクラブ 2023/2024シーズンキックオフパーティ",
                "しながわ観光協会通常総会",
                "品川食品衛生協会定期総会懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r05-q2",
          "label": "7月〜9月",
          "count": 3,
          "amount": 31900,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 10000,
              "notes": [
                "しながわシティバスケットボール 2023/2024シーズンティップオフパーティ"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 15840,
              "notes": [
                "区政協力委員死亡 生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 6060,
              "notes": [
                "議員研修会講師謝礼品"
              ]
            }
          ]
        },
        {
          "id": "r05-q3",
          "label": "10月〜12月",
          "count": 10,
          "amount": 138300,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 42500,
              "notes": [
                "青少年委員制度七十周年記念式典",
                "第51回東京都消防操法大会優勝祝賀会",
                "第三ブロック区議会連絡協議会意見交換会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 39800,
              "notes": [
                "民生委員死亡 生花代",
                "区議会議員ご母堂死亡 香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 56000,
              "notes": [
                "5常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "r05-q4",
          "label": "1月〜3月",
          "count": 26,
          "amount": 252840,
          "breakdown": [
            {
              "category": "会費",
              "count": 25,
              "amount": 237000,
              "notes": [
                "荏原・品川歯科医師会新年会",
                "東京都宅地建物取引業協会令和6年新年賀詞交歓会",
                "品川区商連・区振連賀詞交歓会",
                "部落解放同盟品川支部結成50周年記念2024年新春旗開き会",
                "品川区手をつなぐ育成会新年会",
                "品川産業協会新年賀詞交歓会",
                "大井消防協働団体新年交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川区三師会新年の集い",
                "品川区ひとり親家庭福祉協議会20歳のお祝い会",
                "民団品川支部新年会",
                "品川区浴場組合・新年会",
                "荏原消防協働団体合同新年交歓会",
                "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
                "東京商工会議所品川支部2024年新年賀詞交歓会",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "品川区少年野球連盟新年会",
                "品川建設防災協議会新年賀詞交歓会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川区環境衛生協会賀詞交歓会",
                "品川食品衛生協会創立二十周年記念式典（新年賀詞交歓会）",
                "西五反田ふれあい会等新年賀詞交歓会",
                "新春幼児教育懇談会",
                "日本ホッケー協会創立100周年記念式典",
                "品川区スポーツ協会設立30周年記念イベント"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 15840,
              "notes": [
                "元区議会議員 ご令室死亡 生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "r04",
      "label": "令和4年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r4",
      "periods": [
        {
          "id": "r04-q1",
          "label": "4月〜6月",
          "count": 6,
          "amount": 70200,
          "breakdown": [
            {
              "category": "会費",
              "count": 2,
              "amount": 15000,
              "notes": [
                "品川区ひとり親家庭福祉協議会新入学お祝い会",
                "品川食品衛生協会懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 4,
              "amount": 55200,
              "notes": [
                "区議会議員死亡生花代",
                "区議会議員ご尊父死亡香典、生花代",
                "区職員死亡香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r04-q2",
          "label": "7月〜9月",
          "count": 4,
          "amount": 18360,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 4,
              "amount": 18360,
              "notes": [
                "４常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "r04-q3",
          "label": "10月〜12月",
          "count": 4,
          "amount": 23200,
          "breakdown": [
            {
              "category": "会費",
              "count": 2,
              "amount": 5000,
              "notes": [
                "三木小学校開校100周年を祝う会",
                "品川区視覚障害者福祉協会創立50周年記念式典"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 18200,
              "notes": [
                "区政協力委員死亡生花代",
                "区職員死亡香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r04-q4",
          "label": "1月〜3月",
          "count": 17,
          "amount": 170460,
          "breakdown": [
            {
              "category": "会費",
              "count": 16,
              "amount": 165000,
              "notes": [
                "東京都品川・荏原歯科医師会新年会",
                "品川区商店街連合会・品川区商店街振興組合連合会新年賀詞交歓会",
                "東京都行政書士会品川支部・東京行政書士政治連盟品川支部新年賀詞交歓会",
                "東京都中華料理生活衛生同業組合新年賀詞交歓会",
                "品川産業協会新年賀詞交歓会",
                "東京商工会議所品川支部新年賀詞交歓会",
                "品川区ひとり親家庭福祉協議会20歳のお祝い会",
                "品川建設防災協議会新年賀詞交歓会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "東京南部建設技能組合第77回定期大会",
                "品川区環境衛生協会賀詞交歓会",
                "品川食品衛生協会新年賀詞交歓会",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "築館武雄氏旭日双光章祝賀会",
                "在日本大韓民国民団品川支部新年会",
                "松澤利行氏叙勲祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 5460,
              "notes": [
                "議員研修会講師謝礼品"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "r03",
      "label": "令和3年度",
      "complete": true,
      "sourceUrl": "https://web.archive.org/web/20260123/https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r3",
      "periods": [
        {
          "id": "r03-q1",
          "label": "4月〜6月",
          "count": 0,
          "amount": 0,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r03-q2",
          "label": "7月〜9月",
          "count": 0,
          "amount": 0,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r03-q3",
          "label": "10月〜12月",
          "count": 5,
          "amount": 86500,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 10000,
              "notes": [
                "神奈川県議会議長就任報告会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 4,
              "amount": 76500,
              "notes": [
                "元区議会議長死亡香典",
                "区議会議員ご母堂死亡香典、生花代",
                "区議会議員ご尊父死亡香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r03-q4",
          "label": "1月〜3月",
          "count": 3,
          "amount": 19200,
          "breakdown": [
            {
              "category": "会費",
              "count": 2,
              "amount": 6000,
              "notes": [
                "品川区精神保健福祉家族会創立40周年記念祝賀会",
                "品川区ひとり親家庭福祉協議会新成人お祝い会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 13200,
              "notes": [
                "区議会議員ご尊父死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ],
      "archive": {
        "original": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/r3",
        "capturedAt": "2026-01-23"
      }
    },
    {
      "id": "r02",
      "label": "令和2年度",
      "complete": true,
      "sourceUrl": "https://warp.ndl.go.jp/web/20210808213732/https://gikai.city.shinagawa.tokyo.jp/spending/r2",
      "periods": [
        {
          "id": "r02-q1",
          "label": "4月〜6月",
          "count": 0,
          "amount": 0,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r02-q2",
          "label": "7月〜9月",
          "count": 2,
          "amount": 33200,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 33200,
              "notes": [
                "区議会議員 ご尊父死亡香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r02-q3",
          "label": "10月〜12月",
          "count": 3,
          "amount": 47000,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 3,
              "amount": 47000,
              "notes": [
                "区職員死亡香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r02-q4",
          "label": "1月〜3月",
          "count": 0,
          "amount": 0,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ],
      "archive": {
        "original": "https://gikai.city.shinagawa.tokyo.jp/spending/r2",
        "capturedAt": "2021-08-08",
        "service": "warp",
        "snapshot": "20210808213732"
      }
    },
    {
      "id": "r01",
      "label": "令和元年度",
      "complete": true,
      "sourceUrl": "https://warp.ndl.go.jp/web/20210808213742/https://gikai.city.shinagawa.tokyo.jp/spending/r1",
      "periods": [
        {
          "id": "r01-q1",
          "label": "4月〜6月",
          "count": 5,
          "amount": 34000,
          "breakdown": [
            {
              "category": "会費",
              "count": 5,
              "amount": 34000,
              "notes": [
                "品川区ひとり親家庭福祉協議会新入学お祝い会",
                "しながわ観光協会第22期通常総会・懇親会",
                "品川食品衛生協会令和元年定期総会・懇親会",
                "品川産業協会定期総会・懇親会",
                "品川区水泳連盟創立五十周年記念式典・祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r01-q2",
          "label": "7月〜9月",
          "count": 0,
          "amount": 0,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "r01-q3",
          "label": "10月〜12月",
          "count": 13,
          "amount": 136160,
          "breakdown": [
            {
              "category": "会費",
              "count": 6,
              "amount": 43000,
              "notes": [
                "第三ブロック保護司組織運営連絡協議会懇親会",
                "品川区立戸越台中学校開校60周年を祝う会",
                "ひとり親家庭バーベキュー懇親会",
                "井口邦彦氏叙勲祝賀会",
                "品川区新聞販売同業組合忘年会",
                "荏原・品川歯科医師会新年賀詞交歓会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 7,
              "amount": 93160,
              "notes": [
                "５常任委員会行政視察謝礼品",
                "視察謝礼品",
                "オリパラ三競技選手等謝礼品"
              ]
            }
          ]
        },
        {
          "id": "r01-q4",
          "label": "1月〜3月",
          "count": 33,
          "amount": 270200,
          "breakdown": [
            {
              "category": "会費",
              "count": 31,
              "amount": 247000,
              "notes": [
                "大井警察署武道始式・懇親会",
                "品川区商店街連合会・品川区商店街振興組合連合会新年賀詞交歓会",
                "部落解放同盟東京都連合会品川支部2020年新春旗開き",
                "品川区手をつなぐ育成会新年会",
                "八潮新年会",
                "品川区職員労働組合２０２０年新春旗開き",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会令和元年度新年教育懇談会",
                "品川区公衆浴場商業協同組合新年会",
                "在日大韓民国民団東京品川支部新年会",
                "荏原平塚学園開校十周年を祝う会",
                "少年野球連盟新年会",
                "品川区聴覚障害者協会新年会",
                "荏原消防協働団体新年交歓会",
                "大井消防協働団体新年交歓会",
                "品川区シルバー人材センター新年会",
                "品川消防協働団体新年賀詞交歓会",
                "品川区保護司会新年懇談会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "品川区三師会「新年の集い」",
                "東京商工会議所品川支部２０２０年新年賀詞交歓会",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川建設防災協議会新年賀詞交歓会",
                "品川産業協会新年賀詞交歓会",
                "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "東京青年会議所品川区委員会新年賀詞交歓会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川区環境衛生協会新年賀詞交歓会",
                "品川食品衛生協会新年賀詞交歓会",
                "品川区私立幼稚園協会新年幼児教育懇談会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 23200,
              "notes": [
                "元区議会議員ご令室死亡香典・生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ],
      "archive": {
        "original": "https://gikai.city.shinagawa.tokyo.jp/spending/r1",
        "capturedAt": "2021-08-08",
        "service": "warp",
        "snapshot": "20210808213742"
      }
    },
    {
      "id": "h30",
      "label": "平成30年度",
      "complete": true,
      "sourceUrl": "https://warp.ndl.go.jp/web/20210808213752/https://gikai.city.shinagawa.tokyo.jp/spending/h30",
      "periods": [
        {
          "id": "h30-q1",
          "label": "4月〜6月",
          "count": 13,
          "amount": 128880,
          "breakdown": [
            {
              "category": "会費",
              "count": 8,
              "amount": 50000,
              "notes": [
                "荏原消防団長歓送迎会",
                "品川区更生保護女性会創立60周年記念式典・祝賀会",
                "品川区商店街連合会第67回通常総会・懇親会",
                "品川区保護司会定期総会・懇親会",
                "小学校ＰＴＡ連合会歓送迎会",
                "しながわ観光協会第21期通常総会・懇親会",
                "品川食品衛生協会平成30年定期総会・懇親会",
                "品川産業協会定期総会・懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 5,
              "amount": 78880,
              "notes": [
                "区議会議員ご尊父死亡香典・生花代",
                "民生委員地区会長死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h30-q2",
          "label": "7月〜9月",
          "count": 10,
          "amount": 111960,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 25000,
              "notes": [
                "品川区民友会四十周年記念式典",
                "品川消防団長歓送迎会",
                "大井消防団長歓送迎会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 32960,
              "notes": [
                "区議会議員ご尊父死亡香典・生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 54000,
              "notes": [
                "5常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h30-q3",
          "label": "10月〜12月",
          "count": 2,
          "amount": 22960,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 10000,
              "notes": [
                "杉並区議会議長就任祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 12960,
              "notes": [
                "区議会議員ご尊父死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h30-q4",
          "label": "1月〜3月",
          "count": 30,
          "amount": 261960,
          "breakdown": [
            {
              "category": "会費",
              "count": 29,
              "amount": 249000,
              "notes": [
                "東京都品川・荏原歯科医師会新年会",
                "品川区商店街連合会・品川区商店街振興組合連合会 平成３１年新年賀詞交歓会",
                "部落解放同盟東京都連合会品川支部 2019年新春旗開き",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "在日大韓民国民団東京品川支部新年会",
                "品川区知的障害者育成会新年会",
                "八潮新年会",
                "品川区浴場組合新年会",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会 平成３０年度新年教育懇談会",
                "品川区シルバー人材センター新年会",
                "東京商工会議所品川支部２０１９年新年賀詞交歓会",
                "品川区職員労働組合２０１９年新春旗開き",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川区保護司会新年懇親会",
                "品川産業協会新年賀詞交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "品川区三師会「新年の集い」",
                "大井警察署武道始式・懇親会",
                "大井消防協働団体新年交歓会",
                "荏原消防協働団体新年交歓会",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "品川区立芳水小学校開校百周年を祝う会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川区環境衛生協会平成３１年賀詞交換会",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "品川食品衛生協会新年賀詞交歓会",
                "品川防犯協会会長褒章受章祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 12960,
              "notes": [
                "区政協力委員死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ],
      "archive": {
        "original": "https://gikai.city.shinagawa.tokyo.jp/spending/h30",
        "capturedAt": "2021-08-08",
        "service": "warp",
        "snapshot": "20210808213752"
      }
    },
    {
      "id": "h29",
      "label": "平成29年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h29",
      "periods": [
        {
          "id": "h29-q1",
          "label": "4月〜6月",
          "count": 9,
          "amount": 51000,
          "breakdown": [
            {
              "category": "会費",
              "count": 7,
              "amount": 41000,
              "notes": [
                "東京中小企業家同友会品川支部総会・懇談会",
                "品川区保護司会定期総会・懇親会",
                "品川区商店街連合会第66回通常総会・懇親会",
                "区立小学校ＰＴＡ連合会歓送迎会",
                "しながわ観光協会第20期通常総会・懇親会",
                "品川産業協会定期総会・懇親会",
                "品川食品衛生協会平成29年定期総会・懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 10000,
              "notes": [
                "区職員死亡香典代",
                "区職員ご令室死亡香典代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h29-q2",
          "label": "7月〜9月",
          "count": 7,
          "amount": 60920,
          "breakdown": [
            {
              "category": "会費",
              "count": 2,
              "amount": 12000,
              "notes": [
                "しながわ夢さん橋３０回記念の集い",
                "しながわ美術家協会創立３０周年記念式典"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 5,
              "amount": 50920,
              "notes": [
                "品川区名誉区民死亡香典",
                "品川区名誉区民死亡生花代",
                "区職員ご令室死亡香典 ２件",
                "区職員ご令室死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ],
          "discrepancy": {
            "breakdownAmount": 62920,
            "note": "公式の表では、区分の金額の和と合計行が合いません（会費12,000円と儀礼(香典等)50,920円の和が、合計行より2,000円多い）。どちらが正しいか確かめられる資料が無いため、公式の表のまま載せています。"
          }
        },
        {
          "id": "h29-q3",
          "label": "10月〜12月",
          "count": 9,
          "amount": 85000,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 32000,
              "notes": [
                "目黒区議長就任祝賀会",
                "東京都荏原歯科医師会創立七十周年祝賀会",
                "しながわ観光協会設立二十周年記念式典宴会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 5000,
              "notes": [
                "区職員死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 48000,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h29-q4",
          "label": "1月〜3月",
          "count": 30,
          "amount": 259920,
          "breakdown": [
            {
              "category": "会費",
              "count": 28,
              "amount": 234000,
              "notes": [
                "東京都品川歯科医師会新年会",
                "東京都荏原歯科医師会新年賀詞交歓会",
                "品川区商店街連合会・品川区商店街振興組合連合会平成３０年新年賀詞交歓会",
                "部落解放同盟東京都連合会品川支部 2018年新春旗開き",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "在日大韓民国民団東京品川支部新年会",
                "品川区知的障害者育成会新年会",
                "八潮新年会",
                "品川区公衆浴場商業協同組合新年会",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会平成２９年度新年教育懇談会",
                "品川区シルバー人材センター新年会",
                "東京商工会議所品川支部平成３０年新年賀詞交歓会",
                "品川区職員労働組合２０１８年新春旗開き",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川区保護司会新年懇親会",
                "品川産業協会新年賀詞交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "品川区三師会「新年の集い」",
                "大井消防協働団体新年交歓会",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "品川区立八潮学園開校十周年記念式典・祝賀会",
                "五反田料飲組合連合会創立七十周年記念式典",
                "品川区環境衛生協会平成３０年賀詞交換会",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "品川食品衛生協会新年賀詞交歓会",
                "品川明るい社会づくりの会新春のつどい"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 25920,
              "notes": [
                "区政協力委員、民生委員協議会会長、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "h28",
      "label": "平成28年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h28",
      "periods": [
        {
          "id": "h28-q1",
          "label": "4月〜6月",
          "count": 15,
          "amount": 142120,
          "breakdown": [
            {
              "category": "会費",
              "count": 9,
              "amount": 55000,
              "notes": [
                "ひとり親家庭福祉協会新入学お祝い会",
                "品川区商店街連合会第65回通常総会・懇親会",
                "品川区保護司会定期総会・懇親会",
                "しながわ観光協会第19期通常総会・懇親会",
                "品川区重症心身障害児（者）を守る会",
                "「創立五十周年感謝の集い」",
                "品川産業協会定期総会・懇親会",
                "伊藤学園開校十周年記念式典・祝賀会",
                "品川区トリム体操連盟創立四十周年記念祝賀会",
                "品川食品衛生協会平成28年定期総会・懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 6,
              "amount": 87120,
              "notes": [
                "元区議会議員死亡生花代",
                "区議会議員ご母堂死亡香典・生花代",
                "元区議会議員死亡香典・生花代",
                "区職員死亡香典代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h28-q2",
          "label": "7月〜9月",
          "count": 2,
          "amount": 20000,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 10000,
              "notes": [
                "品川消防団長歓送迎会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 10000,
              "notes": [
                "区職員死亡香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h28-q3",
          "label": "10月〜12月",
          "count": 12,
          "amount": 119920,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 15000,
              "notes": [
                "品川区立城南幼稚園開園五十周年記念式典・祝賀会",
                "品川区立山中小学校開校百周年記念式典・祝賀会",
                "品川区青少年対策地区委員会発足六十周年記念式典・祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 4,
              "amount": 50920,
              "notes": [
                "区職員死亡香典・生花代",
                "議員ご母堂死亡香典・生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 54000,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h28-q4",
          "label": "1月〜3月",
          "count": 32,
          "amount": 273000,
          "breakdown": [
            {
              "category": "会費",
              "count": 30,
              "amount": 239000,
              "notes": [
                "東京都品川歯科医師会新年会",
                "東京都荏原歯科医師会新年賀詞交歓会",
                "部落解放同盟東京都連合会品川支部 ２０１７年新春旗開き",
                "八潮新年会",
                "品川区商店街連合会・品川区商店街振興組合連合会平成２９年新年賀詞交歓会",
                "東京都宅地建物取引業協会品川区支部 平成２９年賀詞交歓会",
                "東京商工会議所品川支部平成２９年新年賀詞交歓会",
                "品川区シルバー人材センター新年会",
                "品川区職員労働組合２０１７年新春旗開き",
                "品川区保護司会新年懇親会",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会平成２８年度新年教育懇談会",
                "品川区公衆浴場商業協同組合新年会",
                "大井消防協働団体新年交歓会",
                "品川産業協会新年賀詞交歓会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "品川区立伊藤小学校開校八十周年記念式典・祝賀会",
                "品川区三師会「新年の集い」",
                "品川区少年野球連盟新年会",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "品川消防協働団体新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "荏原薬剤師会平成２９年新年会",
                "品川区環境衛生協会平成２９年新年親睦会",
                "品川区知的障害者育成会新年会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "荏原地区少年野球連盟五十周年記念式典・祝賀会",
                "品川食品衛生協会新年賀詞交歓会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 34000,
              "notes": [
                "区議会議員 ご母堂死亡香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "h27",
      "label": "平成27年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h27",
      "periods": [
        {
          "id": "h27-q1",
          "label": "4月〜6月",
          "count": 12,
          "amount": 97200,
          "breakdown": [
            {
              "category": "会費",
              "count": 9,
              "amount": 61000,
              "notes": [
                "原雅美氏叙勲受章祝賀会",
                "東京中小企業家同友会品川支部総会・懇親会",
                "東京都宅地建物取引業協会品川区支部第四回通常総会",
                "品川区保護司会定期総会・懇親会",
                "品川区商店街連合会第64回通常総会・懇親会",
                "平成２７年度品川区立小学校ＰＴＡ連合会歓送迎会",
                "品川食品衛生協会平成２７年定期総会・懇親会",
                "しながわ観光協会第18期通常総会・懇親会",
                "品川産業協会定期総会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 1,
              "amount": 3240,
              "notes": [
                "永年在職２０年議員表彰状授与式"
              ]
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 32960,
              "notes": [
                "区議会議員ご尊父死亡香典・生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h27-q2",
          "label": "7月〜9月",
          "count": 2,
          "amount": 32960,
          "breakdown": [
            {
              "category": "会費",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 32960,
              "notes": [
                "区立小学校校長死亡香典・生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h27-q3",
          "label": "10月〜12月",
          "count": 13,
          "amount": 139880,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 23000,
              "notes": [
                "品川区環境衛生協会 新旧会長歓送迎会",
                "品川区立御殿山小学校落成を祝う会",
                "品川消防団第４５回東京都消防操法大会第３位入賞祝賀会"
              ]
            },
            {
              "category": "儀礼(儀礼)",
              "count": 5,
              "amount": 48000,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            },
            {
              "category": "儀礼(香典等)",
              "count": 5,
              "amount": 68880,
              "notes": [
                "（社福）品川区社会福祉協議会会長死亡香典・生花代",
                "元区議会議員死亡香典・生花代",
                "区政協力員死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h27-q4",
          "label": "1月〜3月",
          "count": 30,
          "amount": 246000,
          "breakdown": [
            {
              "category": "会費",
              "count": 29,
              "amount": 241000,
              "notes": [
                "東京都品川歯科医師会新年会",
                "東京都荏原歯科医師会新年賀詞交歓会",
                "大井警察署協力三団体懇親会",
                "大井地区少年野球連盟結成40周年 記念祝賀会",
                "部落解放同盟東京都連合会品川支部 2016年新春旗開き",
                "八潮新年会",
                "東京都宅地建物取引業協会品川区支部 平成２８年賀詞交歓会",
                "東京商工会議所品川支部平成２８年新年賀詞交歓会",
                "品川区シルバー人材センター新年会",
                "品川区職員労働組合２０１６年新春旗開き",
                "品川区保護司会新年懇親会",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会平成２７年度新年教育懇談会",
                "品川区公衆浴場商業協同組合新年会",
                "大井消防協働団体新年交歓会",
                "品川産業協会新年賀詞交歓会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "品川区三師会「新年の集い」",
                "品川区少年野球連盟新年会",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "品川消防協働団体新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "荏原薬剤師会平成２８年新年会",
                "品川区環境衛生協会平成２８年新年親睦会",
                "品川区知的障害者育成会新年会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "品川区社会福祉協議会前会長を偲ぶ会",
                "東京商工会議所品川支部会長の叙勲祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 5000,
              "notes": [
                "学校教諭死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "h26",
      "label": "平成26年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h26",
      "periods": [
        {
          "id": "h26-q1",
          "label": "4月〜6月",
          "count": 13,
          "amount": 106240,
          "breakdown": [
            {
              "category": "会費",
              "count": 11,
              "amount": 76000,
              "notes": [
                "東京中小企業家同友会品川支部総会・懇親会",
                "豊葉の杜学園、二葉すこやか園落成を祝う会",
                "大井消防団消防庁長官表彰旗受章祝賀会・大井消防団長歓送迎会",
                "品川区立中学校ＰＴＡ連合会歓送迎会",
                "品川新聞販売同業組合平成26年度総会・懇親会",
                "特別区議会議長会意見交換会",
                "品川区立小学校ＰＴＡ連合会歓送迎会",
                "品川区保護司会定期総会・懇親会",
                "品川区商店街連合会通常総会・懇親会",
                "平成25年度東京都特別区・市・町村議会議長会友好代表団団員による訪中事業報告会",
                "しながわ観光協会通常総会・懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 1,
              "amount": 12960,
              "notes": [
                "区政協力委員死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 17280,
              "notes": [
                "ポートランド市姉妹都市30周年公式訪問団記念品代"
              ]
            }
          ]
        },
        {
          "id": "h26-q2",
          "label": "7月〜9月",
          "count": 9,
          "amount": 86000,
          "breakdown": [
            {
              "category": "会費",
              "count": 3,
              "amount": 27000,
              "notes": [
                "品川産業協会総会定期総会・懇親会",
                "品川消防団長歓送迎会",
                "東京都品川歯科医師会創立９０周年記念式典・祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 5000,
              "notes": [
                "区職員配偶者死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 54000,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h26-q3",
          "label": "10月〜12月",
          "count": 11,
          "amount": 98920,
          "breakdown": [
            {
              "category": "会費",
              "count": 7,
              "amount": 33000,
              "notes": [
                "品川区立旗台小学校開校８０周年記念式典・祝賀会",
                "品川区少年野球大会閉会式・打上式",
                "品川区立中延小学校開校８０周年記念式典・祝賀会",
                "品川区立浜川小学校開校８０周年記念式典・祝賀会",
                "しながわ宿場まつり打ち上げの集い",
                "品川区立戸越小学校開校８０周年記念式典・祝う会",
                "品川区立城南小学校開校１４０周年記念式典・祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 4,
              "amount": 65920,
              "notes": [
                "区議会議員 ご母堂死亡香典、生花代",
                "元区議会議員 死亡香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h26-q4",
          "label": "1月〜3月",
          "count": 40,
          "amount": 325000,
          "breakdown": [
            {
              "category": "会費",
              "count": 40,
              "amount": 325000,
              "notes": [
                "東京都品川歯科医師会新年会",
                "東京都荏原歯科医師会新年賀詞交歓会",
                "大井警察署協力三団体懇親会",
                "品川青色申告会新年賀詞交歓会",
                "品川区商連・区振連新年賀詞交歓会",
                "部落解放同盟東京都連合会品川支部２０１５年新春旗開き",
                "在日本大韓民国民団東京品川支部新年会",
                "八潮新年会",
                "東京都宅地建物取引業協会品川区支部平成２７年賀詞交歓会",
                "東京商工会議所品川支部平成２７年新年賀詞交歓会",
                "品川区シルバー人材センター新年会",
                "品川区職員労働組合２０１５年新春旗開き",
                "品川区保護司会新年懇親会",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会平成２６年度新年教育懇談会",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "品川薬剤師会平成２６年度新年会",
                "平成２７年品川区鍼灸師会新年会",
                "品川区聴覚障害者協会新年会",
                "東京都クリーニング生活衛生同業組合荏原支部新年会",
                "品川区公衆浴場商業協同組合新年会",
                "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
                "大井消防協働団体合同新年交歓会",
                "品川産業協会新年賀詞交歓会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "品川区少年野球連盟新年会",
                "品川区三師会「新年の集い」",
                "ＢＡ東京品川支部新年会",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "東京都中華料理生活衛生同業組合新年賀詞交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "荏原薬剤師会平成２７年新年会",
                "品川区環境衛生協会平成２７年新年親睦会",
                "保護司吉田英一氏叙勲受章祝賀会",
                "五反田料飲組合連合会新年賀詞交歓会",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "品川明るい社会づくりの会新春の集い",
                "山野茂様の叙勲を祝う会",
                "品川区スポーツ協会設立２０周年記念祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ]
    },
    {
      "id": "h25",
      "label": "平成25年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h25",
      "periods": [
        {
          "id": "h25-q1",
          "label": "4月〜6月",
          "count": 18,
          "amount": 137200,
          "breakdown": [
            {
              "category": "会費",
              "count": 13,
              "amount": 77000,
              "notes": [
                "東京中小企業家同友会品川支部総会",
                "（社福）品川総合福祉センター「開設30周年を祝う集い」記念式典・祝賀会",
                "品川区立中学校ＰＴＡ連合会歓送迎会",
                "特別区議会議長会意見交換会",
                "品川区環境衛生協会定時総会",
                "品川区商店街連合会通常総会懇親会",
                "旧東海道品川宿周辺まちづくり協議会通常総会・懇親会",
                "品川消防団消防庁長官表彰旗受賞祝賀会",
                "品川区保護司会設立60周年記念式典・祝賀会",
                "品川区立小学校ＰＴＡ連合会歓送迎会",
                "しながわ観光協会通常総会懇親会",
                "品川区肢体不自由児者父母の会総会",
                "品川食品衛生協会定期総会懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 5,
              "amount": 60200,
              "notes": [
                "議員実母等死亡生花代",
                "議員実母・職員の配偶者等死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h25-q2",
          "label": "7月〜9月",
          "count": 4,
          "amount": 34600,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 7000,
              "notes": [
                "品川区工場協会連合会定期総会・懇親会"
              ]
            },
            {
              "category": "儀礼(香典等)",
              "count": 3,
              "amount": 27600,
              "notes": [
                "区職員死亡生花代",
                "区職員死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h25-q3",
          "label": "10月〜12月",
          "count": 19,
          "amount": 191450,
          "breakdown": [
            {
              "category": "会費",
              "count": 7,
              "amount": 50000,
              "notes": [
                "鮫洲運転免許験場新庁舎落成祝賀会",
                "大井消防署開暑・大井消防団創立５０周年開所祝賀会",
                "部落解放同盟東京都連合会品川支部結成４０周年記念パーティー",
                "八潮パークタウン30周年記念式典・祝賀会",
                "品川区青少年委員制度60周年記念式典・祝賀会",
                "第30回東京23区少年軟式野球大会優勝祝勝会",
                "第30回東京23区少年軟式野球大会優勝祝勝会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 7,
              "amount": 96450,
              "notes": [
                "元区議会議員死亡生花代",
                "元区議会議員死亡に伴う香典",
                "区政協力委員死亡生花代",
                "区職員死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 45000,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h25-q4",
          "label": "1月〜3月",
          "count": 44,
          "amount": 371175,
          "breakdown": [
            {
              "category": "会費",
              "count": 41,
              "amount": 316000,
              "notes": [
                "東京都品川歯科医師会新年会",
                "東京都荏原歯科医師会新年賀詞交歓会",
                "大井警察署 武道始式・小宴",
                "荏原警察署 武道始式・賀詞交歓会",
                "品川青色申告会新年初顔合わせ会",
                "品川区商連・区振連新年賀詞交歓会",
                "部落解放同盟東京都連合会品川支部２０１４年新春旗開き",
                "在日本大韓民国民団東京品川支部新年会",
                "八潮新年会",
                "品川区知的障害者育成会新年会",
                "東京都母子寡婦福祉協議会創立６５周年記念新春祝賀会",
                "東京都宅地建物取引業協会品川区支部平成２６年賀詞交歓会",
                "品川区シルバー人材センター新年会",
                "東京商工会議所品川支部設立４０周年記念式典・祝賀パーティー",
                "品川区職員労働組合２０１４年新春旗開き",
                "品川区保護司会新年懇親会",
                "品川区立中学校ＰＴＡ連合会・同小学校ＰＴＡ連合会平成２５年度新年教育懇談会",
                "東京都行政書士会品川支部新年賀詞交歓会",
                "品川区公衆浴場商業協同組合新年会",
                "品川薬業三団体合同 ２０１４年新年会",
                "荏原薬剤師会平成２６年新年会",
                "品川区鍼灸師会新年会",
                "品川区少年野球連盟新年会",
                "東京都中華料理生活衛生同業組合新年賀詞交歓会",
                "四協会合同新年賀詞交歓会",
                "民生委員・児童委員表彰受賞者祝賀会",
                "品川区三師会「新年の集い」",
                "品川建設防災協議会新年賀詞交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川区新聞販売同業組合新年会",
                "ＢＡ東京品川支部新年会",
                "品川区高齢者クラブ連合会「新年交礼会」",
                "品川区議会議員ＯＢ会「新年懇談会」",
                "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
                "品川区肢体不自由児者父母の会新年会",
                "品川区環境衛生協会「新年親睦会」",
                "五反田料飲組合連合会新年賀詞交歓会",
                "大井消防関係団体新春懇談会",
                "品川食品衛生協会創立１０周年記念式典（新年賀詞交歓会）",
                "品川区私立幼稚園協会新年幼児教育懇談会",
                "品川区少年野球連盟総会・懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 34175,
              "notes": [
                "区議会議員実父死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 21000,
              "notes": [
                "都立小山台高等学校選抜野球大会出場報告表敬訪問記念品代"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "h24",
      "label": "平成24年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h24",
      "periods": [
        {
          "id": "h24-q1",
          "label": "4月〜6月",
          "count": 17,
          "amount": 105050,
          "breakdown": [
            {
              "category": "会費",
              "count": 14,
              "amount": 78000,
              "notes": [
                "東京中小企業家同友会品川支部総会",
                "品川区保護司会定期総会懇親会",
                "品川区立中学校ＰＴＡ連合会歓送迎会",
                "品川区環境衛生協会定時総会",
                "特別区議会議長会意見交換会",
                "品川区商店街連合会通常総会懇親会",
                "品川青色申告会定時総会",
                "品川区立小学校ＰＴＡ連合会歓送迎会",
                "しながわ観光協会通常総会懇親会",
                "品川食品衛生協会定期総会懇親会",
                "等区内団体会合費"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 1,
              "amount": 9450,
              "notes": [
                "品川区議会永年在職議員表彰授与式"
              ]
            },
            {
              "category": "儀礼(香典等)",
              "count": 2,
              "amount": 17600,
              "notes": [
                "区政協力委員死亡に伴う生花代",
                "職員の配偶者死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h24-q2",
          "label": "7月〜9月",
          "count": 2,
          "amount": 27000,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 7000,
              "notes": [
                "品川区工場協会連合会総会懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 20000,
              "notes": [
                "元議会議員死亡に伴う香典"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h24-q3",
          "label": "10月〜12月",
          "count": 13,
          "amount": 138872,
          "breakdown": [
            {
              "category": "会費",
              "count": 7,
              "amount": 46000,
              "notes": [
                "江戸消防記念会第７區総代就任御祝会",
                "八潮会社団法人解散・学校法人設立記念式典",
                "納税表彰式祝賀会",
                "（社福）三徳会創立三十周年記念感謝の会",
                "しながわ宿場まつり打ち上げの集い",
                "身体障害者友和会年末交流会",
                "特別区議会議長会意見交換会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 1,
              "amount": 32600,
              "notes": [
                "元議員死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 60272,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h24-q4",
          "label": "1月〜3月",
          "count": 41,
          "amount": 302050,
          "breakdown": [
            {
              "category": "会費",
              "count": 35,
              "amount": 250800,
              "notes": [
                "品川歯科医師会新年会",
                "荏原歯科医師会新年会",
                "品川青色申告会新年初顔合せ会",
                "品川区商連・区振連新年賀詞交歓会",
                "品川シルバー人材センター新年会",
                "東京商工会議所品川支部新年賀詞交歓会",
                "品川区職員労働組合新年旗開き",
                "品川区保護司会新年懇親会",
                "品川区納税貯蓄組合連合会新年賀詞交歓会",
                "品川薬業３団体合同新年会",
                "品川消防協働団体新年賀詞交歓会",
                "品川区高齢者クラブ「新年交礼会」",
                "品川区工場協会連合会新年賀詞交歓会",
                "品川区少年野球連盟新年会",
                "品川区環境衛生協会新年会",
                "等区内団体会合費"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 5,
              "amount": 46250,
              "notes": [
                "区政協力委員、職員および職員配偶者死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 5000,
              "notes": [
                "議員研修会講師謝礼品"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "h23",
      "label": "平成23年度",
      "complete": true,
      "sourceUrl": "https://gikai.city.shinagawa.tokyo.jp/about/role/spending/h23",
      "periods": [
        {
          "id": "h23-q1",
          "label": "4月〜6月",
          "count": 13,
          "amount": 143800,
          "breakdown": [
            {
              "category": "会費",
              "count": 7,
              "amount": 46000,
              "notes": [
                "小学校ＰＴＡ連合会歓送迎会",
                "視覚障害者福祉協会創立40周年式典",
                "社会保険労務士会総会",
                "しながわ観光協会通常総会懇親会",
                "ＮＰＯ子育て会議",
                "体育指導員50周年記念式典",
                "食品衛生協会定期総会懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 6,
              "amount": 97800,
              "notes": [
                "議員実父母・元議員死亡に伴う香典、生花代",
                "区政協力委員死亡に伴う生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h23-q2",
          "label": "7月〜9月",
          "count": 7,
          "amount": 70200,
          "breakdown": [
            {
              "category": "会費",
              "count": 1,
              "amount": 5000,
              "notes": [
                "第三日野小学校落成祝賀会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 6,
              "amount": 65200,
              "notes": [
                "議員実母・職員および職員の配偶者死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        },
        {
          "id": "h23-q3",
          "label": "10月〜12月",
          "count": 15,
          "amount": 145850,
          "breakdown": [
            {
              "category": "会費",
              "count": 6,
              "amount": 40000,
              "notes": [
                "叙勲祝賀会",
                "しながわ宿場まつり打上げの集会",
                "納税者表彰式祝賀会",
                "品川警察署員を励ます会懇談会",
                "品川少年野球連盟品川ブルーレーシング創部三十周年祝賀会",
                "身体障害者友和会年末交流会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 4,
              "amount": 50200,
              "notes": [
                "元議員、職員、民生委員死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 55650,
              "notes": [
                "５常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h23-q4",
          "label": "1月〜3月",
          "count": 43,
          "amount": 332350,
          "breakdown": [
            {
              "category": "会費",
              "count": 39,
              "amount": 289500,
              "notes": [
                "品川歯科医師会新年会",
                "荏原歯科医師会新年会",
                "品川青色申告会新年初顔合せ会",
                "東京商工会議所品川支部新年賀詞交歓会",
                "品川区職員労働組合新年旗開き",
                "小・中ＰＴＡ連合新年教育懇談会",
                "品川区商連・区振連新年賀詞交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川シルバー人材センター新年会",
                "品川区保護司会新年会",
                "品川区高齢者クラブ「新年交礼会」",
                "四協会合同新春賀詞交歓会",
                "品川建設防災協議会新年賀詞交歓会",
                "品川区環境衛生協会新年会",
                "品川区納税貯蓄組合連合会新年賀詞交歓会",
                "等区内団体会合費"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 3,
              "amount": 37600,
              "notes": [
                "保育園長、小学校長死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 5250,
              "notes": [
                "議員研修会講師謝礼品"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "h22",
      "label": "平成22年度",
      "complete": true,
      "sourceUrl": "https://warp.ndl.go.jp/web/20160212164208/https://gikai.city.shinagawa.tokyo.jp/spending/h22",
      "periods": [
        {
          "id": "h22-q1",
          "label": "4月〜6月",
          "count": 23,
          "amount": 210750,
          "breakdown": [
            {
              "category": "会費",
              "count": 16,
              "amount": 93500,
              "notes": [
                "品川区母子寡婦連合会新入学お祝い会",
                "東京中小企業家同友会品川支部懇親会",
                "区立中学校ＰＴＡ連合会歓送迎会",
                "品川区保護司会定期総会・懇親会",
                "品川区環境衛生協会定時総会",
                "特別区議会議長会意見交換会",
                "品川区更正保護女性会懇親会",
                "品川区商店連合会懇親会",
                "区立小学校ＰＴＡ連合会歓送別会",
                "品川区食品衛生協会懇親会",
                "ＮＰＯ子育てシンポジウム懇親会 等区内団体会合会費"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 6,
              "amount": 73850,
              "notes": [
                "元議員、区職員死亡に伴う香典",
                "区政協力委員等死亡生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 43400,
              "notes": [
                "ポートランド市公式訪問団関係者記念品代"
              ]
            }
          ]
        },
        {
          "id": "h22-q2",
          "label": "7月〜9月",
          "count": 18,
          "amount": 170600,
          "breakdown": [
            {
              "category": "会費",
              "count": 8,
              "amount": 62000,
              "notes": [
                "端宝双光章受賞記念祝賀会",
                "品川区知的障害者育成会50周年記念式典",
                "品川区社会を明るくする運動中央大会",
                "品川区工場協会連合会懇親会",
                "高齢者クラブ連合会創立50周年記念大会",
                "しながわ観光協会懇親会",
                "五反田文化センター利用者団体協議会懇親会",
                "品川区聴覚障害者協会創立35周年記念大会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 5,
              "amount": 52600,
              "notes": [
                "職員ならびに関係者死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 5,
              "amount": 56000,
              "notes": [
                "常任委員会行政視察謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h22-q3",
          "label": "10月〜12月",
          "count": 10,
          "amount": 65500,
          "breakdown": [
            {
              "category": "会費",
              "count": 9,
              "amount": 55000,
              "notes": [
                "品川区少年野球大会閉会式懇親会",
                "荏原平塚学園新校舎落成祝賀会",
                "江戸伝統芸能まつり",
                "品川青色申告会創立60周年記念祝賀会",
                "第一日野小学校落成記念祝賀会",
                "品川区長杯争奪麻雀大会",
                "特別区議会議長会と都議会議員との意見交換会",
                "品川区身体障害者育成会交流会",
                "中華料理環境衛生同業組合五反田支部年末懇親会"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "接遇経費",
              "count": 1,
              "amount": 10500,
              "notes": [
                "議員研修会講師謝礼品"
              ]
            }
          ]
        },
        {
          "id": "h22-q4",
          "label": "1月〜3月",
          "count": 38,
          "amount": 335800,
          "breakdown": [
            {
              "category": "会費",
              "count": 32,
              "amount": 253000,
              "notes": [
                "品川歯科医師会新年会",
                "東京商工会議所品川支部新年賀詞交歓会",
                "大井警察署協力３団体賀詞交歓会",
                "小・中学校ＰＴＡ連合会新年教育懇談会",
                "部落解放同盟品川支部新春旗開き",
                "品川区商連・区振連新年賀詞交歓会",
                "品川区浴場組合新年会",
                "行政書士品川支部新年賀詞交歓会",
                "品川消防協働団体新年賀詞交歓会",
                "品川区シルバー人材センター新年会",
                "品川区保護司会新年懇親会",
                "品川区高齢者クラブ連合会新年交礼会",
                "品川区工場協会連合会新春懇親会",
                "品川区手をつなぐ親の会新年会",
                "品川区少年野球連盟新年会",
                "品川区三師会新年の集い 等区内団体会合費"
              ]
            },
            {
              "category": "儀礼(お祝い)",
              "count": 0,
              "amount": 0,
              "notes": []
            },
            {
              "category": "儀礼(香典等)",
              "count": 6,
              "amount": 82800,
              "notes": [
                "元議員、職員死亡に伴う香典、生花代"
              ]
            },
            {
              "category": "接遇経費",
              "count": 0,
              "amount": 0,
              "notes": []
            }
          ]
        }
      ],
      "archive": {
        "original": "https://gikai.city.shinagawa.tokyo.jp/spending/h22",
        "capturedAt": "2016-02-12",
        "service": "warp",
        "snapshot": "20160212164208"
      }
    }
  ]
};
