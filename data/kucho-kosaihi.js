// 品川区長交際費の支出状況（表示は kucho-kosaihi.html と kosaihi-page.js）
// scripts/prepare_kucho_kosaihi.py が公式ページと明細PDFから作る。手で直さないこと。
// 書式は data/gicho-kosaihi.js と共通。docs/data-schema.md の「交際費」を参照。
window.SHINAGAWA_KOSAIHI = window.SHINAGAWA_KOSAIHI || {};
window.SHINAGAWA_KOSAIHI.kucho = {
  "id": "kucho",
  "title": "区長交際費",
  "holder": "品川区長",
  "description": "区長が区を代表して外部と交際するために支出する経費です。品川区は月ごとの件数・金額と、日・件名・金額を並べた月ごとの明細PDFを公開しています。明細に区分の欄はありません。",
  "officialUrl": "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/index.html",
  "officialLabel": "品川区の区長交際費ページ",
  "standards": null,
  "periodUnit": "month",
  "categories": [],
  "checkedAt": "2026-11-30",
  "guide": [
    {
      "heading": "公開のしかた",
      "text": "品川区は、月ごとの件数・金額の表と、月ごとの明細PDF（日・件名・金額）を公開しています。件数が0の月には明細PDFがありません。"
    },
    {
      "heading": "区分",
      "text": "明細PDFに区分（会費・香典などの種類）の欄はありません。このページでも区分では分けていません。"
    },
    {
      "heading": "支出の基準",
      "text": "品川区の区長交際費のページには、支出の基準は掲載されていません（令和8年11月30日確認）。議長交際費は、議長が決定した支出基準が公開されています。",
      "link": {
        "label": "議長交際費の支出基準を見る",
        "url": "gicho-kosaihi.html#standards-root"
      }
    },
    {
      "heading": "書き写した月",
      "text": "令和5年4月分・令和8年9月分の明細PDFは文字を取り出せないため、PDFを画像として見て書き写しました。件数・金額が公式の月別表と一致することを確かめています。"
    },
    {
      "heading": "問い合わせ先",
      "text": "品川区 総務課 秘書担当（品川区の区長交際費のページに記載）"
    }
  ],
  "fiscalYears": [
    {
      "id": "r08",
      "label": "令和8年度",
      "complete": false,
      "sourceUrl": "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1008976.html",
      "periods": [
        {
          "id": "r08-04",
          "label": "4月",
          "count": 3,
          "amount": 20000,
          "document": {
            "label": "4月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/008/976/20260525163258_2.pdf"
          },
          "items": [
            {
              "day": 12,
              "title": "陸上自衛隊第一師団創立64周年・練馬駐屯地創設75周年記念式典",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "東京青年会議所品川区委員会OB・OG会春季例会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "東京都市区長会意見交換会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r08-05",
          "label": "5月",
          "count": 14,
          "amount": 97004,
          "document": {
            "label": "5月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/008/976/reiwa8_1.pdf"
          },
          "items": [
            {
              "day": 11,
              "title": "品川防犯協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "大井交通安全協会総会懇談会",
              "amount": 13000
            },
            {
              "day": 22,
              "title": "品川建設防災協議会総会懇談会",
              "amount": 2000
            },
            {
              "day": 22,
              "title": "旧東海道品川宿周辺まちづくり協議会総会懇談会",
              "amount": 6000
            },
            {
              "day": 22,
              "title": "盛岡市訪問に伴うお土産代",
              "amount": 5004
            },
            {
              "day": 25,
              "title": "保護司会総会懇談会",
              "amount": 8000
            },
            {
              "day": 25,
              "title": "トラック協会品川支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "しながわ観光協会総会懇談会",
              "amount": 2000
            },
            {
              "day": 26,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "商店街連合会総会懇談会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "荏原青色申告会総会懇談会",
              "amount": 1000
            },
            {
              "day": 26,
              "title": "品川納税貯蓄組合連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 27,
              "title": "荏原納税貯蓄組合連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 27,
              "title": "品川区新聞販売同業組合他総会懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r08-06",
          "label": "6月",
          "count": 11,
          "amount": 74000,
          "document": {
            "label": "6月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/008/976/reiwa8_2.pdf"
          },
          "items": [
            {
              "day": 3,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 8,
              "title": "品川間税会総会懇談会",
              "amount": 6000
            },
            {
              "day": 9,
              "title": "荏原法人会総会感謝状贈呈式・懇談会",
              "amount": 6000
            },
            {
              "day": 11,
              "title": "東京税理士会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "トリム体操連盟50周年式典",
              "amount": 6000
            },
            {
              "day": 16,
              "title": "東京税理士会荏原支部総会表彰式・懇談会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "第二方面交通安全協会連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "品川青色申告会総会懇談会",
              "amount": 4000
            },
            {
              "day": 19,
              "title": "品川法人会総会懇談会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "品川産業協会総会報告会・懇談会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "区立学校長会歓送迎会",
              "amount": 7000
            }
          ]
        },
        {
          "id": "r08-07",
          "label": "7月",
          "count": 6,
          "amount": 68780,
          "document": {
            "label": "7月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/008/976/reiwa8_3.pdf"
          },
          "items": [
            {
              "day": 9,
              "title": "前早川町長生花",
              "amount": 16500
            },
            {
              "day": 16,
              "title": "連合東京特別区長との懇談会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "元戸越六丁目町会長香典",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "東京商工会議所夏季会員交流大会",
              "amount": 6600
            },
            {
              "day": 23,
              "title": "品川区重症心身障害児（者）を守る会創立六十周年感謝の集い",
              "amount": 5000
            },
            {
              "day": 27,
              "title": "元荒川区長生花",
              "amount": 20680
            }
          ]
        },
        {
          "id": "r08-08",
          "label": "8月",
          "count": 2,
          "amount": 15700,
          "document": {
            "label": "8月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/008/976/reiwa8_4.pdf"
          },
          "items": [
            {
              "day": 25,
              "title": "輪島市訪問に伴うお土産代",
              "amount": 9700
            },
            {
              "day": 28,
              "title": "地区委員会連合会夏季懇談会",
              "amount": 6000
            }
          ]
        },
        {
          "id": "r08-09",
          "label": "9月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "9月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/008/976/reiwa9.pdf"
          },
          "items": [
            {
              "day": 8,
              "title": "昭和医科大学理事長香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r08-10",
          "label": "10月",
          "count": 0,
          "amount": 0
        }
      ]
    },
    {
      "id": "r07",
      "label": "令和7年度",
      "complete": true,
      "sourceUrl": "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1005166.html",
      "periods": [
        {
          "id": "r07-04",
          "label": "4月",
          "count": 3,
          "amount": 32000,
          "document": {
            "label": "4月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_2.pdf"
          },
          "items": [
            {
              "day": 13,
              "title": "陸上自衛隊第一師団創立63周年・練馬駐屯地創設74年記念式典",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "豊島区長親族生花",
              "amount": 22000
            },
            {
              "day": 25,
              "title": "東京都市区長会意見交換会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r07-05",
          "label": "5月",
          "count": 9,
          "amount": 71240,
          "document": {
            "label": "5月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_3.pdf"
          },
          "items": [
            {
              "day": 12,
              "title": "品川防犯協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "品川建設防災協議会総会懇談会",
              "amount": 2000
            },
            {
              "day": 19,
              "title": "小田原市訪問に伴うお土産代",
              "amount": 12840
            },
            {
              "day": 20,
              "title": "トラック協会品川支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "坂井市訪問に伴うお土産代",
              "amount": 15400
            },
            {
              "day": 27,
              "title": "品川納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 27,
              "title": "荏原青色申告会総会懇談会",
              "amount": 1000
            },
            {
              "day": 27,
              "title": "商店街連合会総会懇談会",
              "amount": 8000
            },
            {
              "day": 28,
              "title": "保護司会総会懇談会",
              "amount": 8000
            }
          ]
        },
        {
          "id": "r07-06",
          "label": "6月",
          "count": 12,
          "amount": 84700,
          "document": {
            "label": "6月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_4.pdf"
          },
          "items": [
            {
              "day": 3,
              "title": "しながわ観光協会総会懇談会",
              "amount": 2000
            },
            {
              "day": 5,
              "title": "宮古市訪問に伴うお土産代",
              "amount": 10700
            },
            {
              "day": 9,
              "title": "荏原法人会総会感謝状贈呈式",
              "amount": 6000
            },
            {
              "day": 9,
              "title": "品川間税会総会懇談会",
              "amount": 6000
            },
            {
              "day": 11,
              "title": "品川産業協会総会報告会・懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "東京税理士会荏原支部創立六十周年記念式典・懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "東京税理士会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "品川青色申告会総会懇談会",
              "amount": 4000
            },
            {
              "day": 18,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "品川法人会総会懇談会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "区立学校長会歓送迎会",
              "amount": 6000
            }
          ]
        },
        {
          "id": "r07-07",
          "label": "7月",
          "count": 2,
          "amount": 7700,
          "document": {
            "label": "7月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_5.pdf"
          },
          "items": [
            {
              "day": 4,
              "title": "茨城町訪問に伴うお土産代",
              "amount": 2700
            },
            {
              "day": 31,
              "title": "第二方面交通安全協会連合会（二交会）総会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r07-08",
          "label": "8月",
          "count": 2,
          "amount": 16000,
          "document": {
            "label": "8月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_6.pdf"
          },
          "items": [
            {
              "day": 3,
              "title": "元商工相談員中西様感謝の集い",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "地区委員会連合会夏季懇談会",
              "amount": 6000
            }
          ]
        },
        {
          "id": "r07-09",
          "label": "9月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "9月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_7.pdf"
          },
          "items": [
            {
              "day": 4,
              "title": "産業問題懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r07-10",
          "label": "10月",
          "count": 3,
          "amount": 43000,
          "document": {
            "label": "10月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_8.pdf"
          },
          "items": [
            {
              "day": 8,
              "title": "大崎警察署創立100周年記念式典",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "品川警察署創立150周年記念式典",
              "amount": 20000
            },
            {
              "day": 29,
              "title": "南品川二郵便局長就任懇談会",
              "amount": 13000
            }
          ]
        },
        {
          "id": "r07-11",
          "label": "11月",
          "count": 4,
          "amount": 19500,
          "document": {
            "label": "11月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_9.pdf"
          },
          "items": [
            {
              "day": 12,
              "title": "荏原税務署納税表彰式祝賀会",
              "amount": 4000
            },
            {
              "day": 13,
              "title": "品川税務署納税表彰式祝賀会",
              "amount": 4000
            },
            {
              "day": 18,
              "title": "町会自治会連合会研修会・懇談会",
              "amount": 5500
            },
            {
              "day": 29,
              "title": "大井第一小学校開校150周年記念同窓会",
              "amount": 6000
            }
          ]
        },
        {
          "id": "r07-12",
          "label": "12月",
          "count": 4,
          "amount": 34471,
          "document": {
            "label": "12月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_10.pdf"
          },
          "items": [
            {
              "day": 4,
              "title": "都市公園コンクール受賞祝賀会",
              "amount": 6500
            },
            {
              "day": 5,
              "title": "社会福祉協議会理事懇談会",
              "amount": 6000
            },
            {
              "day": 16,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "高知県訪問に伴うお土産代",
              "amount": 16971
            }
          ]
        },
        {
          "id": "r07-01",
          "label": "1月",
          "count": 53,
          "amount": 488500,
          "document": {
            "label": "1月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_11.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "品川歯科医師会・荏原歯科医師会新年会",
              "amount": 15000
            },
            {
              "day": 6,
              "title": "東京都宅地建物取引業協会第五ブロック賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 7,
              "title": "品川青色申告会新年賀詞交歓会",
              "amount": 4000
            },
            {
              "day": 8,
              "title": "荏原青色申告会新年賀詞交歓会・結成60周年記念式典",
              "amount": 6000
            },
            {
              "day": 8,
              "title": "武蔵小山一番通り商栄会新年会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "東京税理士会品川支部新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 9,
              "title": "部落解放同盟東京都連合会品川支部新春旗開き",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "柔道整復師会新年会",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 12000
            },
            {
              "day": 13,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "東京都美容生活衛生同業組合荏原支部新年会",
              "amount": 15000
            },
            {
              "day": 14,
              "title": "東京税理士会荏原支部新春賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 15,
              "title": "中学校・小学校PTA連合会合同新年教育懇談会",
              "amount": 6000
            },
            {
              "day": 15,
              "title": "荏原消防協働団体合同新年交歓会",
              "amount": 10000
            },
            {
              "day": 15,
              "title": "シルバー人材センター新年会",
              "amount": 4000
            },
            {
              "day": 16,
              "title": "品川宅建運営協議会賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "保護司会新年懇談会",
              "amount": 8000
            },
            {
              "day": 16,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "三師会新年の集い",
              "amount": 20000
            },
            {
              "day": 17,
              "title": "鍼灸師会新年祝賀会",
              "amount": 8000
            },
            {
              "day": 17,
              "title": "在日本大韓民国民団東京品川支部新年会",
              "amount": 6000
            },
            {
              "day": 19,
              "title": "栄養士会新年会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "公衆浴場商業協同組合新年会",
              "amount": 8000
            },
            {
              "day": 19,
              "title": "華道茶道文化協会新年会",
              "amount": 9000
            },
            {
              "day": 19,
              "title": "品川納税貯蓄組合連合会新年意見交歓会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 20,
              "title": "品川区職員労働組合新春旗開き",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "東京都トラック協会品川支部新年懇談会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "品川間税会新年賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 21,
              "title": "荏原納税貯蓄組合連合会新年賀詞交歓会",
              "amount": 4000
            },
            {
              "day": 22,
              "title": "品川法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "東京商工会議所品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "東京都中小企業診断士協会城南支部新年祝賀会",
              "amount": 6000
            },
            {
              "day": 23,
              "title": "品川消防協働団体新年賀詞交歓会",
              "amount": 13000
            },
            {
              "day": 24,
              "title": "日本ボーイスカウト東京連盟つばさ地区協議会新年会",
              "amount": 6000
            },
            {
              "day": 25,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 25,
              "title": "首都圏建設産業ユニオン城南支部新年会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "大井一丁目権現町会・大井サンピア商店街振興組合合同新年会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 20000
            },
            {
              "day": 27,
              "title": "高齢者クラブ連合会新年交礼会",
              "amount": 6000
            },
            {
              "day": 27,
              "title": "大井銀座商店街振興組合新年懇談会",
              "amount": 4000
            },
            {
              "day": 27,
              "title": "品川労働基準協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "東京都美容生活衛生同業組合品川支部新年懇談会",
              "amount": 17000
            },
            {
              "day": 27,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "小山26号線通り振興会新年賀詞交歓会",
              "amount": 11000
            },
            {
              "day": 28,
              "title": "東京青年会議所品川区委員会新年賀詞交歓会",
              "amount": 16000
            },
            {
              "day": 28,
              "title": "品川産業協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "東京都建築士事務所協会品川支部新春顔合わせ",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "青少年対策地区委員会連合会新年会",
              "amount": 6500
            },
            {
              "day": 29,
              "title": "大井消防協働団体新年交歓会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "荏原第一連合町会70周年記念式典・祝賀会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
              "amount": 13000
            },
            {
              "day": 30,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r07-02",
          "label": "2月",
          "count": 9,
          "amount": 76000,
          "document": {
            "label": "2月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_12.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "五反田料飲組合連合会新年賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 4,
              "title": "品川食品衛生協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 7,
              "title": "肢体不自由児者父母の会新年会",
              "amount": 2000
            },
            {
              "day": 8,
              "title": "大井地区少年野球連盟創立50周年記念祝賀会",
              "amount": 8000
            },
            {
              "day": 9,
              "title": "環境衛生協会賀詞交歓会",
              "amount": 11000
            },
            {
              "day": 20,
              "title": "私立幼稚園協会新年幼児教育懇談会",
              "amount": 12000
            },
            {
              "day": 23,
              "title": "トリム体操連盟会長会",
              "amount": 3000
            },
            {
              "day": 23,
              "title": "東京文化交流親善コミュニティー新年ふれあい交流会",
              "amount": 6000
            },
            {
              "day": 26,
              "title": "法律相談員懇談会",
              "amount": 9000
            }
          ]
        },
        {
          "id": "r07-03",
          "label": "3月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "3月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/166/reiwa7_13.pdf"
          },
          "items": [
            {
              "day": 18,
              "title": "二葉町商店会連合会総会懇談会",
              "amount": 10000
            }
          ]
        }
      ]
    },
    {
      "id": "r06",
      "label": "令和6年度",
      "complete": true,
      "sourceUrl": "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1005167.html",
      "periods": [
        {
          "id": "r06-04",
          "label": "4月",
          "count": 1,
          "amount": 5000,
          "document": {
            "label": "4月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa5_12.pdf"
          },
          "items": [
            {
              "day": 7,
              "title": "陸上自衛隊第一師団創立62周年・練馬駐屯地創設73年記念式典",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r06-05",
          "label": "5月",
          "count": 7,
          "amount": 49000,
          "document": {
            "label": "5月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_1.pdf"
          },
          "items": [
            {
              "day": 14,
              "title": "品川建設防災協議会総会懇談会",
              "amount": 2000
            },
            {
              "day": 14,
              "title": "品川防犯協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "品川区新聞販売同業組合総会懇談会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "東京都トラック協会品川支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "保護司会総会懇談会",
              "amount": 8000
            },
            {
              "day": 28,
              "title": "商店街連合会総会懇談会",
              "amount": 8000
            },
            {
              "day": 28,
              "title": "荏原青色申告会総会懇談会",
              "amount": 1000
            }
          ]
        },
        {
          "id": "r06-06",
          "label": "6月",
          "count": 9,
          "amount": 62000,
          "document": {
            "label": "6月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_2.pdf"
          },
          "items": [
            {
              "day": 4,
              "title": "しながわ観光協会総会懇談会",
              "amount": 2000
            },
            {
              "day": 5,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "品川産業協会総会報告会・懇談会",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "東京税理士会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "大井交通安全協会総会懇談会",
              "amount": 12000
            },
            {
              "day": 18,
              "title": "戸越五丁目19番地区市街地再開発事業竣工祝賀会",
              "amount": 3000
            },
            {
              "day": 21,
              "title": "品川法人会総会懇談会",
              "amount": 5000
            },
            {
              "day": 29,
              "title": "品川歯科医師会創立100周年記念式典祝賀会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r06-07",
          "label": "7月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r06-08",
          "label": "8月",
          "count": 4,
          "amount": 42500,
          "document": {
            "label": "8月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_3.pdf"
          },
          "items": [
            {
              "day": 6,
              "title": "連合東京特別区長との懇談会",
              "amount": 7000
            },
            {
              "day": 21,
              "title": "東京青年会議所品川区委員会50周年記念式典",
              "amount": 20000
            },
            {
              "day": 27,
              "title": "産業問題懇談会",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "青少年対策地区委員会連合会夏季懇談会",
              "amount": 5500
            }
          ]
        },
        {
          "id": "r06-09",
          "label": "9月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r06-10",
          "label": "10月",
          "count": 3,
          "amount": 38820,
          "document": {
            "label": "10月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_4.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "墨田区長親族生花",
              "amount": 11000
            },
            {
              "day": 2,
              "title": "品川区国際友好協会元理事長藤岡様香典",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "前中央区長矢田様生花",
              "amount": 17820
            }
          ]
        },
        {
          "id": "r06-11",
          "label": "11月",
          "count": 2,
          "amount": 20000,
          "document": {
            "label": "11月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_5.pdf"
          },
          "items": [
            {
              "day": 19,
              "title": "東京都特別区消防団長会意見交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "戸越公園駅周辺まちづくり協議会会長親族香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r06-12",
          "label": "12月",
          "count": 2,
          "amount": 12500,
          "document": {
            "label": "12月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_6.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "町会自治会連合会研修会・懇談会",
              "amount": 7500
            },
            {
              "day": 18,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r06-01",
          "label": "1月",
          "count": 49,
          "amount": 433000,
          "document": {
            "label": "1月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_7.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "品川歯科医師会・荏原歯科医師会新年会",
              "amount": 15000
            },
            {
              "day": 7,
              "title": "東京都宅地建物取引業協会第五ブロック賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 9,
              "title": "品川青色申告会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 9,
              "title": "大井防犯協会新年懇談会",
              "amount": 6000
            },
            {
              "day": 9,
              "title": "武蔵小山一番通り商栄会新年会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "荏原青色申告会新年賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 10,
              "title": "部落解放同盟東京都連合会品川支部新春旗開き",
              "amount": 10000
            },
            {
              "day": 11,
              "title": "聴覚障害者協会新年会",
              "amount": 1000
            },
            {
              "day": 14,
              "title": "東京税理士会荏原支部新春賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "東京都美容生活衛生同業組合荏原支部新年会",
              "amount": 15000
            },
            {
              "day": 14,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 14,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "シルバー人材センター新年会",
              "amount": 4000
            },
            {
              "day": 16,
              "title": "荏原消防協働団体合同新年交歓会",
              "amount": 6000
            },
            {
              "day": 17,
              "title": "品川宅建運営協議会賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "東京税理士会品川支部新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "在日本大韓民国民団東京品川支部新年会",
              "amount": 6000
            },
            {
              "day": 18,
              "title": "三師会新年の集い",
              "amount": 20000
            },
            {
              "day": 18,
              "title": "鍼灸師会新年祝賀会",
              "amount": 8000
            },
            {
              "day": 19,
              "title": "首都圏建設産業ユニオン城南支部新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "品川産業協会創立10周年記念祝賀会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "高齢者クラブ連合会新年交礼会",
              "amount": 6000
            },
            {
              "day": 21,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 21,
              "title": "東京都トラック協会品川支部新年懇談会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "大井銀座商店街振興組合新年懇談会",
              "amount": 4000
            },
            {
              "day": 22,
              "title": "品川法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "東京商工会議所品川支部設立50周年記念式典・新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "大井消防協働団体新年交歓会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "元品川消防団長叙勲受賞祝賀会",
              "amount": 15000
            },
            {
              "day": 24,
              "title": "品川消防協働団体新年賀詞交歓会",
              "amount": 13000
            },
            {
              "day": 24,
              "title": "保護司会新年懇談会",
              "amount": 8000
            },
            {
              "day": 24,
              "title": "区職員労働組合新春旗開き",
              "amount": 3000
            },
            {
              "day": 24,
              "title": "小山26号線通り振興会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "柔道整復師会新年会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "日本ボーイスカウト東京連盟つばさ地区協議会新年会",
              "amount": 6000
            },
            {
              "day": 25,
              "title": "少年野球連盟新年会",
              "amount": 7000
            },
            {
              "day": 26,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 27,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 20000
            },
            {
              "day": 27,
              "title": "華道茶道文化協会新年会",
              "amount": 9000
            },
            {
              "day": 27,
              "title": "東京都中小企業診断士協会城南支部創立65周年記念祝賀会",
              "amount": 5000
            },
            {
              "day": 27,
              "title": "青少年対策地区委員会連合会新年会",
              "amount": 6000
            },
            {
              "day": 28,
              "title": "品川労働基準協会新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 28,
              "title": "大崎交通安全協会・防犯協会共催新年会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "品川納税貯蓄組合連合会新年意見交換会",
              "amount": 5000
            },
            {
              "day": 29,
              "title": "東京青年会議所品川区委員会新年賀詞交歓会",
              "amount": 16000
            },
            {
              "day": 30,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
              "amount": 12000
            }
          ]
        },
        {
          "id": "r06-02",
          "label": "2月",
          "count": 12,
          "amount": 108000,
          "document": {
            "label": "2月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_8.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "肢体不自由児者父母の会新年会",
              "amount": 2000
            },
            {
              "day": 2,
              "title": "五反田料飲組合連合会新年賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 3,
              "title": "環境衛生協会賀詞交歓会",
              "amount": 11000
            },
            {
              "day": 4,
              "title": "東京都美容生活衛生同業組合品川支部新年懇談会",
              "amount": 15000
            },
            {
              "day": 5,
              "title": "在日本朝鮮人総連合会東京都城南支部他「城南朝・日友好親善新春の集い」",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "品川食品衛生協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "大井一丁目権現町会・大井サンピア商店街振興組合合同新年会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "東京文化交流親善コミュニティー新春ふれあい交流会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "トリム体操連盟会長会",
              "amount": 3000
            },
            {
              "day": 15,
              "title": "東京南地区郵便局長会総会意見交換会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "連合品川新春の集い",
              "amount": 5000
            },
            {
              "day": 21,
              "title": "私立幼稚園協会新年幼児教育懇談会",
              "amount": 12000
            }
          ]
        },
        {
          "id": "r06-03",
          "label": "3月",
          "count": 2,
          "amount": 15000,
          "document": {
            "label": "3月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/167/reiwa6_9.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "少年サッカー連盟納会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "二葉町商店会連合会総会懇談会",
              "amount": 10000
            }
          ]
        }
      ]
    },
    {
      "id": "r05",
      "label": "令和5年度",
      "complete": true,
      "sourceUrl": "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1005168.html",
      "periods": [
        {
          "id": "r05-04",
          "label": "4月",
          "count": 4,
          "amount": 34000,
          "document": {
            "label": "4月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_1.pdf"
          },
          "items": [
            {
              "day": 9,
              "title": "陸上自衛隊第一師団創立六十一周年・練馬駐屯地創設七十二周年記念式典",
              "amount": 4000
            },
            {
              "day": 12,
              "title": "東京青年会議所品川区委員会OB・OG会春季例会",
              "amount": 12000
            },
            {
              "day": 16,
              "title": "東京宮古同郷会総会懇談会",
              "amount": 8000
            },
            {
              "day": 27,
              "title": "江東区長香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r05-05",
          "label": "5月",
          "count": 8,
          "amount": 54000,
          "document": {
            "label": "5月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_2.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "前江東区長生花",
              "amount": 22000
            },
            {
              "day": 9,
              "title": "更生保護女性会総会懇談会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "品川建設防災協議会総会懇談会",
              "amount": 2000
            },
            {
              "day": 18,
              "title": "品川納税貯蓄組合連合会総会懇談会",
              "amount": 3000
            },
            {
              "day": 23,
              "title": "商店街連合会総会懇談会",
              "amount": 8000
            },
            {
              "day": 23,
              "title": "荏原青色申告会総会懇談会",
              "amount": 1000
            },
            {
              "day": 24,
              "title": "保護司会創立七十周年記念祝賀会",
              "amount": 8000
            },
            {
              "day": 29,
              "title": "品川間税会総会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r05-06",
          "label": "6月",
          "count": 10,
          "amount": 56000,
          "document": {
            "label": "6月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_3.pdf"
          },
          "items": [
            {
              "day": 6,
              "title": "しながわ観光協会総会懇談会",
              "amount": 2000
            },
            {
              "day": 6,
              "title": "荏原法人会総会懇談会",
              "amount": 3000
            },
            {
              "day": 7,
              "title": "荏原納税貯蓄組合連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "東京税理士会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "東京税理士会荏原支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 14,
              "title": "大崎ニュー・シティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "品川青色申告会総会懇談会",
              "amount": 3000
            },
            {
              "day": 23,
              "title": "品川法人会総会懇談会",
              "amount": 3000
            },
            {
              "day": 26,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r05-07",
          "label": "7月",
          "count": 1,
          "amount": 5000,
          "document": {
            "label": "7月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_4.pdf"
          },
          "items": [
            {
              "day": 21,
              "title": "荏原第一地区区民まつり反省会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r05-08",
          "label": "8月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r05-09",
          "label": "9月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r05-10",
          "label": "10月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r05-11",
          "label": "11月",
          "count": 2,
          "amount": 17000,
          "document": {
            "label": "11月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_5.pdf"
          },
          "items": [
            {
              "day": 26,
              "title": "青少年委員制度70周年記念式典",
              "amount": 7000
            },
            {
              "day": 30,
              "title": "しながわ宿場まつり感謝の集い",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r05-12",
          "label": "12月",
          "count": 3,
          "amount": 32000,
          "document": {
            "label": "12月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_6.pdf"
          },
          "items": [
            {
              "day": 8,
              "title": "社会福祉協議会理事懇談会",
              "amount": 7000
            },
            {
              "day": 9,
              "title": "大井消防団祝賀会",
              "amount": 20000
            },
            {
              "day": 19,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r05-01",
          "label": "1月",
          "count": 45,
          "amount": 387500,
          "document": {
            "label": "1月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_7.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "品川歯科医師会・荏原歯科医師会新年会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "品川青色申告会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 9,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 9,
              "title": "東京都宅地建物取引業協会第五ブロック賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 11,
              "title": "武蔵小山一番通り商栄会新年会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "荏原青色申告会新年賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 12,
              "title": "部落解放同盟東京都連合会品川支部新春旗開き",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "手をつなぐ育成会新年会",
              "amount": 2000
            },
            {
              "day": 15,
              "title": "栄養士会新年会",
              "amount": 5000
            },
            {
              "day": 15,
              "title": "東京税理士会品川支部新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "品川産業協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "東京税理士会荏原支部賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 16,
              "title": "大井消防協働団体新年交歓会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "品川法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "品川消防協働団体新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "品川納税貯蓄組合連合会新年意見交換会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "保護司会新年懇談会",
              "amount": 8000
            },
            {
              "day": 20,
              "title": "日本ボーイスカウト東京連盟つばさ地区協議会新年会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "柔道整復師会新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "三師会新年の集い",
              "amount": 20000
            },
            {
              "day": 21,
              "title": "首都圏建設産業ユニオン城南支部新年会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "在日本大韓民国民団東京品川支部新年会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "東京都トラック協会品川支部新年懇談会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "荏原消防協働団体新年交歓会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "高齢者クラブ連合会新年交礼会",
              "amount": 6000
            },
            {
              "day": 25,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "東京商工会議所品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "東京都社会保険労務士会臨海統括支部賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 26,
              "title": "東京都中小企業診断士協会城南支部新年祝賀会",
              "amount": 5000
            },
            {
              "day": 27,
              "title": "少年野球連盟新年会",
              "amount": 4000
            },
            {
              "day": 27,
              "title": "柔道会新年会",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 18000
            },
            {
              "day": 29,
              "title": "青少年対策地区委員会連合会新年会",
              "amount": 5500
            },
            {
              "day": 29,
              "title": "東京青年会議所品川区委員会新年賀詞交歓会",
              "amount": 17000
            },
            {
              "day": 30,
              "title": "東京都建築士事務所協会品川支部新春初顔合わせ",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "品川労働基準協会新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 30,
              "title": "小山26号線通り振興会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "東京都美容生活衛生同業組合品川支部新年懇談会",
              "amount": 18000
            },
            {
              "day": 30,
              "title": "東京都美容生活衛生同業組合荏原支部新年会",
              "amount": 15000
            },
            {
              "day": 30,
              "title": "品川間税会新年賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 30,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 31,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r05-02",
          "label": "2月",
          "count": 14,
          "amount": 133000,
          "document": {
            "label": "2月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_8.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "シルバー人材センター新年会",
              "amount": 4000
            },
            {
              "day": 2,
              "title": "大崎防犯協会・交通安全協会共催新年会",
              "amount": 12000
            },
            {
              "day": 4,
              "title": "五反田料飲組合連合会新年賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 4,
              "title": "トリム体操連盟会長会",
              "amount": 3000
            },
            {
              "day": 5,
              "title": "環境衛生協会賀詞交歓会",
              "amount": 11000
            },
            {
              "day": 7,
              "title": "品川食品衛生協会新年賀詞交歓会・品川食品衛生協会創立20周年記念式典",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "連合東京品川地区協議会新春の集い",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "品川区商店街連合会会長親族香典",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 18,
              "title": "東京文化交流親善コミュニティー新年ふれあい交流会",
              "amount": 6000
            },
            {
              "day": 19,
              "title": "日本ホッケー協会創立100周年記念式典",
              "amount": 20000
            },
            {
              "day": 20,
              "title": "大井防犯協会新年会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "私立幼稚園協会新年幼児教育懇談会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "東京南地区郵便局長会総会意見交換会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r05-03",
          "label": "3月",
          "count": 2,
          "amount": 9000,
          "document": {
            "label": "3月分の明細（PDF）",
            "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/168/reiwa5_9.pdf"
          },
          "items": [
            {
              "day": 9,
              "title": "少年サッカー連盟納会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "スポーツ協会設立30周年記念式典",
              "amount": 4000
            }
          ]
        }
      ]
    }
  ]
};
