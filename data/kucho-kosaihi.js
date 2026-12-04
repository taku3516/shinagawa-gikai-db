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
  "checkedAt": "2026-12-04",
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
      "text": "品川区の区長交際費のページには、支出の基準は掲載されていません（令和8年12月4日確認）。議長交際費は、議長が決定した支出基準が公開されています。",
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
      "heading": "過去の年度",
      "text": "平成29年度〜令和3年度は、2026年10月のリニューアルで消えた旧区サイトの年度ページと明細PDFを、Web Archive の保存版から載せています。明細PDFの保存版が無い月は、旧区サイトの月ごとのページの保存版から載せ、どちらも件数・金額が年度ページの月別表と一致することを確かめています。令和4年度は、年度ページの保存版が年度の途中のものしか無いため載せていません。"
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
    },
    {
      "id": "r04",
      "label": "令和4年度",
      "complete": true,
      "sourceUrl": "https://warp.ndl.go.jp/web/20260207010251/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa4.html",
      "archive": {
        "original": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa4.html",
        "capturedAt": "2026-02-07",
        "service": "warp",
        "snapshot": "20260207010251"
      },
      "periods": [
        {
          "id": "r04-04",
          "label": "4月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-05",
          "label": "5月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-06",
          "label": "6月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-07",
          "label": "7月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-08",
          "label": "8月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-09",
          "label": "9月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-10",
          "label": "10月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-11",
          "label": "11月",
          "count": 2,
          "amount": 5000,
          "document": {
            "label": "11月分の明細（PDF・保存版）",
            "url": "https://warp.ndl.go.jp/20260207/20260206160251/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_1.pdf"
          },
          "items": [
            {
              "day": 19,
              "title": "三木小学校開校100周年を祝う会",
              "amount": 2000
            },
            {
              "day": 27,
              "title": "視覚障害者福祉協会創立50周年記念式典",
              "amount": 3000
            }
          ]
        },
        {
          "id": "r04-12",
          "label": "12月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r04-01",
          "label": "1月",
          "count": 10,
          "amount": 101000,
          "document": {
            "label": "1月分の明細（PDF・保存版）",
            "url": "https://warp.ndl.go.jp/20260207/20260206160251/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_2.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "品川歯科医師会・荏原歯科医師会新年会",
              "amount": 15000
            },
            {
              "day": 10,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 17,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "品川納税貯蓄組合連合会新年意見交換会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 15000
            },
            {
              "day": 25,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "東京商工会議所品川支部新年賀詞交歓会",
              "amount": 13000
            },
            {
              "day": 28,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "日本ボーイスカウト東京連盟つばさ地区協議会新年会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r04-02",
          "label": "2月",
          "count": 9,
          "amount": 74000,
          "document": {
            "label": "2月分の明細（PDF・保存版）",
            "url": "https://warp.ndl.go.jp/20260207/20260206160251/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_3.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 2,
              "title": "東京青年会議所品川区委員会新年賀詞交歓会",
              "amount": 13000
            },
            {
              "day": 3,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 1000
            },
            {
              "day": 5,
              "title": "五反田料飲組合連合会新年賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 6,
              "title": "環境衛生協会賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 8,
              "title": "品川食品衛生協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "私立幼稚園協会新年幼児教育懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "トリム体操連盟会長会",
              "amount": 2000
            },
            {
              "day": 16,
              "title": "豊島区長香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r04-03",
          "label": "3月",
          "count": 2,
          "amount": 20000,
          "document": {
            "label": "3月分の明細（PDF・保存版）",
            "url": "https://warp.ndl.go.jp/20260207/20260206160251/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa4_4.pdf"
          },
          "items": [
            {
              "day": 16,
              "title": "元区議会議員叙勲受章祝賀会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "東京商工会議所品川支部懇談会",
              "amount": 10000
            }
          ]
        }
      ]
    },
    {
      "id": "r03",
      "label": "令和3年度",
      "complete": true,
      "sourceUrl": "https://web.archive.org/web/20220707085153/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa3.html",
      "archive": {
        "original": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa3.html",
        "capturedAt": "2022-07-07"
      },
      "periods": [
        {
          "id": "r03-04",
          "label": "4月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-05",
          "label": "5月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-06",
          "label": "6月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "6月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220708051918/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa3_1.pdf"
          },
          "items": [
            {
              "day": 10,
              "title": "元区政協力員会協議会会長香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r03-07",
          "label": "7月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-08",
          "label": "8月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-09",
          "label": "9月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-10",
          "label": "10月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-11",
          "label": "11月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-12",
          "label": "12月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-01",
          "label": "1月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-02",
          "label": "2月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r03-03",
          "label": "3月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "3月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707112045/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa3_2.pdf"
          },
          "items": [
            {
              "day": 31,
              "title": "紺綬褒章候補者香典",
              "amount": 10000
            }
          ]
        }
      ]
    },
    {
      "id": "r02",
      "label": "令和2年度",
      "complete": true,
      "sourceUrl": "https://web.archive.org/web/20220707144802/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa2.html",
      "archive": {
        "original": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa2.html",
        "capturedAt": "2022-07-07"
      },
      "periods": [
        {
          "id": "r02-04",
          "label": "4月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-05",
          "label": "5月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-06",
          "label": "6月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-07",
          "label": "7月",
          "count": 2,
          "amount": 20000,
          "document": {
            "label": "7月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126052242/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000033227202007.html"
          },
          "items": [
            {
              "day": 6,
              "title": "大井一丁目鎧町会会長親族香典",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "前大崎本町三丁目町会会長香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r02-08",
          "label": "8月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-09",
          "label": "9月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "9月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707170752/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa2_2.pdf"
          },
          "items": [
            {
              "day": 15,
              "title": "山北町長親族香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r02-10",
          "label": "10月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-11",
          "label": "11月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-12",
          "label": "12月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-01",
          "label": "1月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "r02-02",
          "label": "2月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "2月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220708235215/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa2_3.pdf"
          },
          "items": [
            {
              "day": 22,
              "title": "品川第二地区東親会会長親族香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r02-03",
          "label": "3月",
          "count": 0,
          "amount": 0
        }
      ]
    },
    {
      "id": "r01",
      "label": "令和元年度",
      "complete": true,
      "sourceUrl": "https://web.archive.org/web/20220707100344/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa1.html",
      "archive": {
        "original": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/reiwa1.html",
        "capturedAt": "2022-07-07"
      },
      "periods": [
        {
          "id": "r01-04",
          "label": "4月",
          "count": 7,
          "amount": 44000,
          "document": {
            "label": "4月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220708082452/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_1.pdf"
          },
          "items": [
            {
              "day": 8,
              "title": "元品川第二地区区政協力委員会会長香典",
              "amount": 10000
            },
            {
              "day": 14,
              "title": "東京宮古同郷会総会懇談会",
              "amount": 8000
            },
            {
              "day": 17,
              "title": "荏原南公園桜まつり反省会",
              "amount": 6000
            },
            {
              "day": 22,
              "title": "東品川一郵便局長就任懇談会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "東京都社会保険労務士会臨海統括支部懇談会",
              "amount": 3000
            },
            {
              "day": 25,
              "title": "東京都宅地建物取引業協会品川区支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "星薬科大学学長就任懇談会",
              "amount": 7000
            }
          ]
        },
        {
          "id": "r01-05",
          "label": "5月",
          "count": 19,
          "amount": 134500,
          "document": {
            "label": "5月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707114623/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_2.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "西五反田五丁目西三町会会長親族香典",
              "amount": 10000
            },
            {
              "day": 8,
              "title": "品川防犯協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 15,
              "title": "更生保護女性会総会懇談会",
              "amount": 4500
            },
            {
              "day": 16,
              "title": "品川防火防災協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "平塚の碑保存会懇談会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "第一師団創立57周年・練馬駐屯地創立68周年記念祝賀会",
              "amount": 4000
            },
            {
              "day": 20,
              "title": "大田たばこ商業協同組合総会懇談会",
              "amount": 5000
            },
            {
              "day": 21,
              "title": "商店街連合会総会懇談会",
              "amount": 6000
            },
            {
              "day": 22,
              "title": "品川納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 22,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "東京都トラック協会品川支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "保護司会総会懇談会",
              "amount": 6000
            },
            {
              "day": 23,
              "title": "品川労働基準協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "中原共和町会会長親族香典",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "荏原防火防災協会総会懇談会",
              "amount": 5000
            },
            {
              "day": 28,
              "title": "大井交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "品川建設防災協議会総会懇談会",
              "amount": 5000
            },
            {
              "day": 29,
              "title": "旧東海道品川宿周辺まちづくり協議会総会懇談会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "品川間税会総会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r01-06",
          "label": "6月",
          "count": 18,
          "amount": 116000,
          "document": {
            "label": "6月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707101455/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_3.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "陸上自衛隊第一普通科連隊創隊68周年記念祝賀会",
              "amount": 4000
            },
            {
              "day": 3,
              "title": "第二方面交通安全協会連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 3,
              "title": "荏原納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 4,
              "title": "しながわ観光協会総会懇談会",
              "amount": 2000
            },
            {
              "day": 4,
              "title": "大井防火防災協会総会懇談会",
              "amount": 8000
            },
            {
              "day": 6,
              "title": "荏原法人会総会懇談会",
              "amount": 5000
            },
            {
              "day": 12,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "東京南地区郵便局長会懇談会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "東京税理士会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "品川青色申告会総会懇談会",
              "amount": 3000
            },
            {
              "day": 14,
              "title": "東京税理士会荏原支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 15,
              "title": "スポーツ推進委員会優良団体表彰受賞祝賀会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同総会懇談会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "元平塚二丁目町会会長親族香典",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "品川産業協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "品川法人会総会懇談会",
              "amount": 3000
            },
            {
              "day": 22,
              "title": "水泳連盟創立50周年記念祝賀会",
              "amount": 7000
            },
            {
              "day": 24,
              "title": "元監査委員香典",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r01-07",
          "label": "7月",
          "count": 2,
          "amount": 50200,
          "document": {
            "label": "7月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707152244/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_4.pdf"
          },
          "items": [
            {
              "day": 14,
              "title": "早川町長親族香典・生花",
              "amount": 24000
            },
            {
              "day": 30,
              "title": "部落解放同盟東京都連合会品川支部長香典・生花",
              "amount": 26200
            }
          ]
        },
        {
          "id": "r01-08",
          "label": "8月",
          "count": 6,
          "amount": 64960,
          "document": {
            "label": "8月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707111341/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_5.pdf"
          },
          "items": [
            {
              "day": 6,
              "title": "連合東京懇談会",
              "amount": 10000
            },
            {
              "day": 7,
              "title": "品川区・荏原医師会懇談会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "港区長親族香典・生花",
              "amount": 22960
            },
            {
              "day": 23,
              "title": "東京青年会議所品川区委員会45周年記念式典",
              "amount": 7000
            },
            {
              "day": 27,
              "title": "産業問題懇談会",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "青少年対策地区委員会連合会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r01-09",
          "label": "9月",
          "count": 1,
          "amount": 6000,
          "document": {
            "label": "9月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707111217/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_6.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "社会を明るくする運動反省会",
              "amount": 6000
            }
          ]
        },
        {
          "id": "r01-10",
          "label": "10月",
          "count": 3,
          "amount": 35000,
          "document": {
            "label": "10月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220708065805/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_7.pdf"
          },
          "items": [
            {
              "day": 26,
              "title": "元荏原医師会会長叙勲受章祝賀会",
              "amount": 20000
            },
            {
              "day": 28,
              "title": "第3ブロック保護司組織運営連絡協議会懇談会",
              "amount": 5000
            },
            {
              "day": 29,
              "title": "社会福祉五法人理事長懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r01-11",
          "label": "11月",
          "count": 7,
          "amount": 55500,
          "document": {
            "label": "11月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707110828/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_8.pdf"
          },
          "items": [
            {
              "day": 9,
              "title": "品川龍馬会設立10周年記念式典懇談会",
              "amount": 5000
            },
            {
              "day": 15,
              "title": "NITTAIDAI自治体フォーラム",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "東京都特別区消防団長会意見交歓会",
              "amount": 8000
            },
            {
              "day": 20,
              "title": "同友会町会会長親族香典",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "しながわ宿場まつり感謝の集い",
              "amount": 7500
            },
            {
              "day": 29,
              "title": "不動産取引相談関係者連絡会",
              "amount": 5000
            },
            {
              "day": 29,
              "title": "前品川消防団長叙勲受章祝賀会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r01-12",
          "label": "12月",
          "count": 7,
          "amount": 57000,
          "document": {
            "label": "12月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707173402/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_9.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "町会自治会連合会常任理事会（研修会）会費",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "社会福祉協議会理事懇談会",
              "amount": 7000
            },
            {
              "day": 14,
              "title": "東京品川中央ロータリークラブ懇談会",
              "amount": 15000
            },
            {
              "day": 17,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "高齢者クラブ連合会交流懇談会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "社会福祉法人三徳会懇談会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "身体障害者友和会交流会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "r01-01",
          "label": "1月",
          "count": 85,
          "amount": 646000,
          "document": {
            "label": "1月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707100907/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_10.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "品川・荏原両歯科医師会合同新年会",
              "amount": 15000
            },
            {
              "day": 6,
              "title": "五反田駅前商店会・五反田一丁目町会新年会",
              "amount": 10000
            },
            {
              "day": 6,
              "title": "大井警察署協力三団体懇談会",
              "amount": 6000
            },
            {
              "day": 7,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 7,
              "title": "青少年対策品川第一地区委員会新年会",
              "amount": 6000
            },
            {
              "day": 8,
              "title": "青少年対策大井第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 8,
              "title": "青少年対策荏原第三地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "高齢者クラブ連合会荏原東地区会新年会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "武蔵小山一番通り商栄会新年会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "ＴＯＣビル新春賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "部落解放同盟東京都連合会品川支部新春旗開き",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "荏原青色申告会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "品川警察署外郭協力団体合同新年会",
              "amount": 11000
            },
            {
              "day": 10,
              "title": "青少年対策荏原第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 11,
              "title": "手をつなぐ育成会新年会",
              "amount": 5000
            },
            {
              "day": 11,
              "title": "東京都柔道整復師会品川支部新年会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "八潮新年会",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "大崎三・五町会新年会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "品川栄養士会新年会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "東京税理士会荏原支部新春賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 14,
              "title": "品川青色申告会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 14,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 10000
            },
            {
              "day": 14,
              "title": "大井第一町会連合会新年会",
              "amount": 8000
            },
            {
              "day": 16,
              "title": "東京都宅地建物取引業協会品川区支部賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "大井防犯協会新年会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "中学校・小学校PTA連合会合同新年教育懇談会",
              "amount": 6000
            },
            {
              "day": 17,
              "title": "公衆浴場商業協同組合新年会",
              "amount": 8000
            },
            {
              "day": 17,
              "title": "品川法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "青少年対策品川第二地区委員会新年会",
              "amount": 6000
            },
            {
              "day": 17,
              "title": "青少年対策荏原第四地区委員会新年会",
              "amount": 3000
            },
            {
              "day": 18,
              "title": "在日本大韓民国民団東京品川支部新年会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "青少年対策大井第一地区委員会新年会",
              "amount": 8500
            },
            {
              "day": 18,
              "title": "青少年対策八潮地区委員会新年会",
              "amount": 8500
            },
            {
              "day": 18,
              "title": "少年野球連盟新年会",
              "amount": 6000
            },
            {
              "day": 18,
              "title": "鍼灸師会新年会",
              "amount": 7000
            },
            {
              "day": 18,
              "title": "昭和通り商店会新年会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "聴覚障害者協会新年会",
              "amount": 3500
            },
            {
              "day": 19,
              "title": "首都圏建設産業ユニオン城南支部新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "荏原消防協働団体合同新年交歓会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "大井消防協働団体新年交歓会",
              "amount": 8000
            },
            {
              "day": 20,
              "title": "東京税理士会品川支部新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "東京都印刷工業組合城南支部新年会",
              "amount": 11000
            },
            {
              "day": 20,
              "title": "東京都社会保険労務士会臨海統括支部賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 21,
              "title": "シルバー人材センター新年会",
              "amount": 2500
            },
            {
              "day": 21,
              "title": "東京都トラック協会品川支部新年懇談会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "大井銀座商店街振興組合新年懇談会",
              "amount": 4500
            },
            {
              "day": 21,
              "title": "品川消防協働団体新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "大崎第一地区区政協力委員会・青少年対策地区委員会合同新年懇談会",
              "amount": 8000
            },
            {
              "day": 22,
              "title": "保護司会新年懇談会",
              "amount": 7000
            },
            {
              "day": 22,
              "title": "青少年対策大井第三地区委員会新年会",
              "amount": 5500
            },
            {
              "day": 22,
              "title": "青少年対策荏原第五地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "品川労働基準協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "品川納税貯蓄組合連合会新年意見交換会",
              "amount": 6000
            },
            {
              "day": 23,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 24,
              "title": "東京都建設組合新年会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "品川間税会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "民生委員・児童委員表彰受賞者祝賀会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "青少年対策大崎第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "青少年対策荏原第一地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "東京都中小企業診断士協会城南支部新年祝賀会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "江戸消防記念会第二区七番組懇談会",
              "amount": 15000
            },
            {
              "day": 25,
              "title": "前荏原町町会会長香典",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "日本ボーイスカウト東京連盟つばさ地区協議会新年会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "三師会新年の集い",
              "amount": 20000
            },
            {
              "day": 26,
              "title": "肢体不自由児者父母の会新年会",
              "amount": 2000
            },
            {
              "day": 26,
              "title": "柔道会新年会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "華道茶道文化協会新年会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 12000
            },
            {
              "day": 27,
              "title": "東京商工会議所品川支部新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 27,
              "title": "青少年対策地区委員会連合会新年会",
              "amount": 5000
            },
            {
              "day": 28,
              "title": "高齢者クラブ連合会新年交礼会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 28,
              "title": "品川産業協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "戸越銀座商店街連合会賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 28,
              "title": "東京都美容生活衛生同業組合荏原支部新年会",
              "amount": 13000
            },
            {
              "day": 28,
              "title": "小山26号線通り振興会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "東京都建築士事務所協会品川支部新春初顔合わせ",
              "amount": 5000
            },
            {
              "day": 28,
              "title": "連合東京品川地区協議会新春のつどい",
              "amount": 5000
            },
            {
              "day": 28,
              "title": "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
              "amount": 9000
            },
            {
              "day": 29,
              "title": "荏原納税貯蓄組合連合会新年賀詞交換会",
              "amount": 4000
            },
            {
              "day": 29,
              "title": "中延商店街振興組合新年懇談会",
              "amount": 5000
            },
            {
              "day": 31,
              "title": "東京青年会議所品川区委員会新年賀詞交歓会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "r01-02",
          "label": "2月",
          "count": 16,
          "amount": 140000,
          "document": {
            "label": "2月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126042808/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000033227202002.html"
          },
          "items": [
            {
              "day": 1,
              "title": "荏原薬剤師会新年会",
              "amount": 10000
            },
            {
              "day": 2,
              "title": "五反田料飲組合連合会新年賀詞交歓会",
              "amount": 15000
            },
            {
              "day": 2,
              "title": "大井サンピア商店街・大井一丁目権現町会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 3,
              "title": "元大崎第二地区区政協力委員会会長香典",
              "amount": 10000
            },
            {
              "day": 3,
              "title": "高齢者クラブ荏原南地区会新年交礼会",
              "amount": 5000
            },
            {
              "day": 3,
              "title": "環境衛生協会賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 4,
              "title": "大崎防犯協会・交通安全協会共催新年会",
              "amount": 10000
            },
            {
              "day": 4,
              "title": "城南朝・日友好親善新春の集い",
              "amount": 9000
            },
            {
              "day": 9,
              "title": "トリム体操連盟会長会",
              "amount": 2000
            },
            {
              "day": 12,
              "title": "品川食品衛生協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "たばこ税増収対策懇談会",
              "amount": 6000
            },
            {
              "day": 14,
              "title": "伝統工芸保存会新年会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "新年幼児教育懇談会",
              "amount": 10000
            },
            {
              "day": 15,
              "title": "品川地区少年野球連盟創立50周年記念祝賀会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "二葉町商店会連合会総会懇談会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "荏原料理飲食業組合連合会新年祝賀会",
              "amount": 8000
            }
          ]
        },
        {
          "id": "r01-03",
          "label": "3月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "3月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707110432/https://www.city.shinagawa.tokyo.jp/ct/pdf/reiwa1_12.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "元監査委員親族香典",
              "amount": 10000
            }
          ]
        }
      ]
    },
    {
      "id": "h30",
      "label": "平成30年度",
      "complete": true,
      "sourceUrl": "https://web.archive.org/web/20220709073625/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/heisei30.html",
      "archive": {
        "original": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/heisei30.html",
        "capturedAt": "2022-07-09"
      },
      "periods": [
        {
          "id": "h30-04",
          "label": "4月",
          "count": 6,
          "amount": 32000,
          "document": {
            "label": "4月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073822/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_1.pdf"
          },
          "items": [
            {
              "day": 8,
              "title": "第一師団創立56周年・練馬駐屯地創立67周年記念祝賀会",
              "amount": 3000
            },
            {
              "day": 8,
              "title": "東京宮古同郷会総会懇談会",
              "amount": 8000
            },
            {
              "day": 18,
              "title": "荏原南公園桜まつり反省会",
              "amount": 6000
            },
            {
              "day": 25,
              "title": "東京都宅地建物取引業協会品川区支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "東京都社会保険労務士会臨海統括支部懇談会",
              "amount": 3000
            },
            {
              "day": 26,
              "title": "荏原消防団長懇談会",
              "amount": 7000
            }
          ]
        },
        {
          "id": "h30-05",
          "label": "5月",
          "count": 23,
          "amount": 161960,
          "document": {
            "label": "5月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073846/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_2.pdf"
          },
          "items": [
            {
              "day": 9,
              "title": "前世田谷区長生花",
              "amount": 12960
            },
            {
              "day": 9,
              "title": "品川防犯協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "品川防火防災協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "日本体育大学平昌オリンピック・パラリンピック結果報告・祝賀会",
              "amount": 10000
            },
            {
              "day": 11,
              "title": "荏原納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 15,
              "title": "新聞販売同業組合総会懇談会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "更生保護女性会総会・創立六十周年記念式典及び祝賀会",
              "amount": 6000
            },
            {
              "day": 17,
              "title": "品川労働基準協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "大井地区町会連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "平塚の碑保存会懇談会",
              "amount": 5000
            },
            {
              "day": 21,
              "title": "大田たばこ商業協同組合総会懇談会",
              "amount": 5000
            },
            {
              "day": 21,
              "title": "東京都トラック協会品川支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "品川納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 22,
              "title": "商店街連合会総会懇談会",
              "amount": 6000
            },
            {
              "day": 23,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "保護司会総会懇談会",
              "amount": 6000
            },
            {
              "day": 25,
              "title": "小学校PTA連合会懇談会",
              "amount": 6000
            },
            {
              "day": 26,
              "title": "民踊連盟創立六十周年記念式典祝賀会",
              "amount": 7000
            },
            {
              "day": 29,
              "title": "大井交通安全協会総会懇談会",
              "amount": 7000
            },
            {
              "day": 29,
              "title": "旧東海道品川宿周辺まちづくり協議会総会懇談会",
              "amount": 5000
            },
            {
              "day": 29,
              "title": "荏原防火防災協会総会懇談会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "大井防火防災協会総会懇談会",
              "amount": 8000
            },
            {
              "day": 31,
              "title": "品川間税会総会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "h30-06",
          "label": "6月",
          "count": 16,
          "amount": 110000,
          "document": {
            "label": "6月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073829/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_3.pdf"
          },
          "items": [
            {
              "day": 3,
              "title": "陸上自衛隊第一普通科連隊創立67周年記念祝賀会",
              "amount": 4000
            },
            {
              "day": 3,
              "title": "北浜川西町会会長親族香典",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "しながわ観光協会総会懇談会",
              "amount": 2000
            },
            {
              "day": 5,
              "title": "第二方面交通安全協会連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 5,
              "title": "区関係者お見舞い",
              "amount": 10000
            },
            {
              "day": 6,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 6,
              "title": "荏原法人会総会懇談会",
              "amount": 4000
            },
            {
              "day": 13,
              "title": "東京税理士会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "品川産業協会総会懇談会",
              "amount": 7000
            },
            {
              "day": 15,
              "title": "品川法人会総会懇談会",
              "amount": 3000
            },
            {
              "day": 16,
              "title": "保護司会会長叙勲受章祝賀会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "柔道会創立70周年記念祝賀会",
              "amount": 12000
            },
            {
              "day": 18,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "品川青色申告会総会懇談会",
              "amount": 3000
            },
            {
              "day": 20,
              "title": "東京湾岸警察署開署10周年記念式典",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "東京税理士会荏原支部総会懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h30-07",
          "label": "7月",
          "count": 7,
          "amount": 79000,
          "document": {
            "label": "7月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073824/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_4.pdf"
          },
          "items": [
            {
              "day": 13,
              "title": "民友会創設40周年記念祝賀会",
              "amount": 5000
            },
            {
              "day": 15,
              "title": "山北町長親族香典・生花",
              "amount": 24000
            },
            {
              "day": 18,
              "title": "品川消防団長懇談会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "荏原町町会長親族香典",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "五反田駅前商店会・五反田一丁目町会発足70周年記念祝賀会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "元中延二丁目町会長香典",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "大井消防団長懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h30-08",
          "label": "8月",
          "count": 6,
          "amount": 42500,
          "document": {
            "label": "8月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073841/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_5.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "品川区・荏原医師会懇談会",
              "amount": 10000
            },
            {
              "day": 2,
              "title": "産業問題懇談会",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "身体障害者友和会創立40周年を祝う会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "荏原第三地区青少年対策地区委員会会長親族香典",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "青少年対策地区委員会連合会懇談会",
              "amount": 2500
            },
            {
              "day": 30,
              "title": "社会を明るくする運動反省会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "h30-09",
          "label": "9月",
          "count": 0,
          "amount": 0
        },
        {
          "id": "h30-10",
          "label": "10月",
          "count": 2,
          "amount": 20000,
          "document": {
            "label": "10月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073848/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_6.pdf"
          },
          "items": [
            {
              "day": 24,
              "title": "区関係者お見舞い",
              "amount": 10000
            },
            {
              "day": 31,
              "title": "区関係者お見舞い",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h30-11",
          "label": "11月",
          "count": 9,
          "amount": 79500,
          "document": {
            "label": "11月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073829/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_7.pdf"
          },
          "items": [
            {
              "day": 10,
              "title": "区関係者お見舞い",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "しながわ宿場まつり感謝の集い",
              "amount": 7500
            },
            {
              "day": 14,
              "title": "荏原税務連絡協議会納税表彰記念祝賀会",
              "amount": 4000
            },
            {
              "day": 20,
              "title": "東京都特別区消防団長会意見交歓会",
              "amount": 8000
            },
            {
              "day": 21,
              "title": "不動産取引相談関係者連絡会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "NITTAIDAI自治体フォーラム",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "江戸消防記念会誕生300周年記念祝賀会",
              "amount": 20000
            },
            {
              "day": 28,
              "title": "前大崎交通安全協会会長親族香典",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "品川・荏原歯科医師会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "h30-12",
          "label": "12月",
          "count": 8,
          "amount": 59000,
          "document": {
            "label": "12月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073910/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_8.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "町会連合会常任理事会(研修会)会費",
              "amount": 5000
            },
            {
              "day": 3,
              "title": "南大井第四町会顧問防犯栄誉金賞受賞祝賀会",
              "amount": 10000
            },
            {
              "day": 7,
              "title": "新聞販売同業組合懇談会",
              "amount": 5000
            },
            {
              "day": 7,
              "title": "社会福祉協議会理事懇談会",
              "amount": 7000
            },
            {
              "day": 15,
              "title": "東京品川中央ロータリークラブ懇談会",
              "amount": 12000
            },
            {
              "day": 16,
              "title": "身体障害者友和会交流会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "高齢者クラブ連合会交流懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h30-01",
          "label": "1月",
          "count": 86,
          "amount": 671000,
          "discrepancy": {
            "tableAmount": 971000,
            "note": "年度ページの月別表は971,000円としていますが、明細PDF（明細の和と合計行）と旧区サイトの月ごとのページはどちらも671,000円です。671,000円で載せています。"
          },
          "document": {
            "label": "1月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073833/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_9.pdf"
          },
          "items": [
            {
              "day": 5,
              "title": "前大崎第二地区区政協力委員会会長香典",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "品川・荏原両歯科医師会合同新年会",
              "amount": 15000
            },
            {
              "day": 6,
              "title": "手をつなぐ育成会新年会",
              "amount": 5000
            },
            {
              "day": 6,
              "title": "五反田一丁目町会・五反田駅前商店会新年会",
              "amount": 10000
            },
            {
              "day": 7,
              "title": "品川青色申告会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 7,
              "title": "品川栄養士会新年会",
              "amount": 5000
            },
            {
              "day": 7,
              "title": "青少年対策品川第一地区委員会新年会",
              "amount": 6000
            },
            {
              "day": 8,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 8,
              "title": "大井第一町会連合会新年会",
              "amount": 7000
            },
            {
              "day": 9,
              "title": "ＴＯＣビル新春賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "青少年対策荏原第三地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "青少年対策大井第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "中学校・小学校PTA連合会合同新年教育懇談会",
              "amount": 6000
            },
            {
              "day": 10,
              "title": "高齢者クラブ連合会荏原東地区会新年会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "武蔵小山一番通り商栄会新年会",
              "amount": 10000
            },
            {
              "day": 11,
              "title": "大崎警察協力三団体共催武道始式祝賀会",
              "amount": 10000
            },
            {
              "day": 11,
              "title": "荏原青色申告会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 11,
              "title": "部落解放同盟東京都連合会品川支部新春旗開き",
              "amount": 10000
            },
            {
              "day": 11,
              "title": "青少年対策荏原第二地区委員会新年会",
              "amount": 4500
            },
            {
              "day": 12,
              "title": "東京都柔道整復師会品川支部新年会",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "八潮新年会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "大崎三・五町会新年会",
              "amount": 5000
            },
            {
              "day": 15,
              "title": "東京税理士会荏原支部新春賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 15,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 10000
            },
            {
              "day": 15,
              "title": "大井銀座商店街振興組合新年懇談会",
              "amount": 4500
            },
            {
              "day": 15,
              "title": "東京都宅地建物取引業協会品川区支部賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "東京税理士会品川支部新年賀詞交換会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "東京都社会保険労務士会臨海統括支部賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 16,
              "title": "青少年対策荏原第五地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "品川法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "大井防犯協会新年会",
              "amount": 8000
            },
            {
              "day": 17,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "公衆浴場商業協同組合新年会",
              "amount": 8000
            },
            {
              "day": 18,
              "title": "シルバー人材センター新年会",
              "amount": 2000
            },
            {
              "day": 18,
              "title": "青少年対策品川第二地区委員会新年会",
              "amount": 5500
            },
            {
              "day": 18,
              "title": "青少年対策荏原第四地区委員会新年会",
              "amount": 3000
            },
            {
              "day": 19,
              "title": "在日本大韓民国民団東京品川支部新年会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "鍼灸師会新年会",
              "amount": 7000
            },
            {
              "day": 19,
              "title": "青少年対策大井第一地区委員会新年会",
              "amount": 8500
            },
            {
              "day": 19,
              "title": "青少年対策八潮地区委員会新年会",
              "amount": 8000
            },
            {
              "day": 19,
              "title": "昭和通り商店会新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "聴覚障害者協会新年会",
              "amount": 3500
            },
            {
              "day": 20,
              "title": "首都圏建設産業ユニオン城南支部新年会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "元荏原第一地区区政協力委員会会長香典",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "東京都印刷工業組合城南支部新年会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "青少年対策地区委員会連合会新年会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "高齢者クラブ連合会新年交礼会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 22,
              "title": "荏原消防協働団体合同新年交歓会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "品川労働基準協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "東京都建設組合新年会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "東京都トラック協会品川支部新年懇談会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "東京都美容生活衛生同業組合荏原支部新年会",
              "amount": 13000
            },
            {
              "day": 22,
              "title": "大崎第一地区区政協力委員会・青少年対策地区委員会合同新年懇談会",
              "amount": 8000
            },
            {
              "day": 23,
              "title": "東京商工会議所品川支部新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 23,
              "title": "保護司会新年懇談会",
              "amount": 7000
            },
            {
              "day": 23,
              "title": "荏原納税貯蓄組合連合会新年賀詞交歓会",
              "amount": 4000
            },
            {
              "day": 23,
              "title": "青少年対策大井第三地区委員会新年会",
              "amount": 5500
            },
            {
              "day": 23,
              "title": "前西五反田五丁目西三町会会長香典",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "品川納税貯蓄組合連合会新年意見交換会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "小山26号線通り振興会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "品川消防協働団体新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "品川間税会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "東京都中小企業診断士協会城南支部新年祝賀会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "民生委員・児童委員表彰受賞者祝賀会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "青少年対策大崎第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "青少年対策荏原第一地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "肢体不自由児者父母の会新年会",
              "amount": 2000
            },
            {
              "day": 26,
              "title": "日本ボーイスカウト東京連盟つばさ地区協議会新年会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "三師会新年の集い",
              "amount": 20000
            },
            {
              "day": 26,
              "title": "江戸消防記念会第二区七番組懇談会",
              "amount": 15000
            },
            {
              "day": 27,
              "title": "五反田料飲組合連合会新年賀詞交歓会",
              "amount": 20000
            },
            {
              "day": 27,
              "title": "品川防犯協会会長褒章受章祝賀会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "柔道会新年会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "華道茶道文化協会新年会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 29,
              "title": "東京都美容生活衛生同業組合品川支部新年会",
              "amount": 13000
            },
            {
              "day": 29,
              "title": "大井第二地区活動会議新年懇談会",
              "amount": 3000
            },
            {
              "day": 29,
              "title": "品川産業協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "大井消防協働団体新年交歓会",
              "amount": 8000
            },
            {
              "day": 30,
              "title": "中延商店街振興組合新年懇談会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 30,
              "title": "荏原料理飲食業組合連合会新年祝賀会",
              "amount": 8000
            }
          ]
        },
        {
          "id": "h30-02",
          "label": "2月",
          "count": 22,
          "amount": 176500,
          "document": {
            "label": "2月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073839/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_10.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "東京都建築士事務所協会品川支部新春初顔合わせ",
              "amount": 5000
            },
            {
              "day": 1,
              "title": "高齢者クラブ荏原南地区会新年交礼会",
              "amount": 5000
            },
            {
              "day": 2,
              "title": "荏原薬剤師会新年会",
              "amount": 10000
            },
            {
              "day": 3,
              "title": "トリム体操連盟会長会",
              "amount": 2000
            },
            {
              "day": 4,
              "title": "環境衛生協会賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "大崎防犯協会・交通安全協会共催新年会",
              "amount": 10000
            },
            {
              "day": 6,
              "title": "連合東京品川地区協議会新春の集い",
              "amount": 5000
            },
            {
              "day": 6,
              "title": "城南朝・日友好親善新春の集い",
              "amount": 9000
            },
            {
              "day": 8,
              "title": "区関係者お見舞い",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "少年野球連盟創立40周年記念祝賀会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "東京南地区郵便局長会総会意見交換会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "東京文化交流親善コミュニティー新年ふれあい交流会",
              "amount": 6000
            },
            {
              "day": 10,
              "title": "大井サンピア商店街・大井一丁目権現町会新年会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "二葉町商店会連合会総会懇談会",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "品川食品衛生協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 13,
              "title": "たばこ税増収対策懇談会",
              "amount": 6500
            },
            {
              "day": 14,
              "title": "私立幼稚園協会相談役香典",
              "amount": 10000
            },
            {
              "day": 15,
              "title": "私立幼稚園協会新年幼児教育懇談会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "品川明るい社会づくりの会新春の集い",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "戸越銀座商店街連合会賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 22,
              "title": "伝統工芸保存会新年会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "五反田睦町会新年賀詞交歓会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h30-03",
          "label": "3月",
          "count": 4,
          "amount": 31000,
          "document": {
            "label": "3月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220709073822/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei30_11.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "芳水小学校開校100周年を祝う会",
              "amount": 6000
            },
            {
              "day": 13,
              "title": "前八潮40号棟自治会会長香典",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "サッカー協会創立50周年記念祝賀会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "元戸越一丁目町会会長香典",
              "amount": 10000
            }
          ]
        }
      ]
    },
    {
      "id": "h29",
      "label": "平成29年度",
      "complete": true,
      "sourceUrl": "https://web.archive.org/web/20220707133813/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/heisei29.html",
      "archive": {
        "original": "https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/sisyutuzyoukyou/heisei29.html",
        "capturedAt": "2022-07-07"
      },
      "periods": [
        {
          "id": "h29-04",
          "label": "4月",
          "count": 10,
          "amount": 65000,
          "document": {
            "label": "4月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126044527/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000031114.html"
          },
          "items": [
            {
              "day": 4,
              "title": "東京五反田ライオンズクラブ50周年記念式典",
              "amount": 15000
            },
            {
              "day": 9,
              "title": "第一師団創立55周年・練馬駐屯地創立66周年記念祝賀会",
              "amount": 3000
            },
            {
              "day": 9,
              "title": "東京宮古同郷会総会懇談会",
              "amount": 8000
            },
            {
              "day": 16,
              "title": "身体障害者友和会総会懇談会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "大崎居木橋町会前会長香典",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "荏原南公園桜まつり反省会",
              "amount": 6000
            },
            {
              "day": 23,
              "title": "宮城県人会創立80周年記念祝賀会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "東京都宅地建物取引業協会品川区支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "東京都社会保険労務士会臨海統括支部懇談会",
              "amount": 3000
            },
            {
              "day": 27,
              "title": "荏原警察署協力三団体懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "h29-05",
          "label": "5月",
          "count": 20,
          "amount": 139000,
          "document": {
            "label": "5月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220710030522/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_2.pdf"
          },
          "items": [
            {
              "day": 12,
              "title": "品川防犯協会総会懇談会",
              "amount": 9000
            },
            {
              "day": 13,
              "title": "品川区新聞販売同業組合総会懇談会",
              "amount": 10000
            },
            {
              "day": 14,
              "title": "平塚の碑保存会懇談会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "荏原納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 16,
              "title": "大崎三五町会前会長香典",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "大井地区町会連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "品川防火防災協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "品川労働基準協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "東京都トラック協会品川支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "品川間税会総会懇談会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "保護司会総会懇談会",
              "amount": 6000
            },
            {
              "day": 22,
              "title": "旧東海道品川宿周辺まちづくり協議会総会懇談会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "荏原青色申告会総会懇談会",
              "amount": 1000
            },
            {
              "day": 23,
              "title": "商店街連合会総会懇談会",
              "amount": 6000
            },
            {
              "day": 23,
              "title": "品川納税貯蓄組合連合会総会懇談会",
              "amount": 4000
            },
            {
              "day": 23,
              "title": "品川交通安全協会総会懇談会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "区関係者お見舞い",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "第二方面交通安全協会連合会総会懇談会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "小学校PTA連合会懇談会",
              "amount": 6000
            },
            {
              "day": 29,
              "title": "大井防火防災協会総会懇談会",
              "amount": 8000
            }
          ]
        },
        {
          "id": "h29-06",
          "label": "6月",
          "count": 18,
          "amount": 115000,
          "document": {
            "label": "6月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707191642/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_3.pdf"
          },
          "items": [
            {
              "day": 4,
              "title": "陸上自衛隊第一普通科連隊創立66周年記念祝賀会",
              "amount": 2000
            },
            {
              "day": 5,
              "title": "大井交通安全協会総会懇談会",
              "amount": 5000
            },
            {
              "day": 6,
              "title": "荏原防火防災協会懇談会",
              "amount": 5000
            },
            {
              "day": 7,
              "title": "荏原法人会総会懇談会",
              "amount": 4000
            },
            {
              "day": 7,
              "title": "しながわ観光協会総会懇談会",
              "amount": 1000
            },
            {
              "day": 8,
              "title": "東京南地区郵便局長会懇談会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "品川法人会総会懇談会",
              "amount": 3000
            },
            {
              "day": 10,
              "title": "東京都退職校長会品川支部総会懇談会",
              "amount": 5000
            },
            {
              "day": 12,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル株式会社合同懇談会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "連合東京懇談会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "京陽会総会懇談会",
              "amount": 5000
            },
            {
              "day": 17,
              "title": "テニス連盟30周年記念祝賀会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "品川産業協会総会懇談会",
              "amount": 7000
            },
            {
              "day": 19,
              "title": "荏原区民センター開館30周年を祝う会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "東京税理士会荏原支部総会懇談会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "品川青色申告会総会懇談会",
              "amount": 3000
            },
            {
              "day": 24,
              "title": "日本書鏡院新会長就任祝賀会",
              "amount": 20000
            },
            {
              "day": 28,
              "title": "品川食品衛生協会総会懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h29-07",
          "label": "7月",
          "count": 1,
          "amount": 1000,
          "document": {
            "label": "7月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126060031/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000031764.html"
          },
          "items": [
            {
              "day": 20,
              "title": "下町サミット in 品川",
              "amount": 1000
            }
          ]
        },
        {
          "id": "h29-08",
          "label": "8月",
          "count": 4,
          "amount": 30000,
          "document": {
            "label": "8月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707180323/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_5.pdf"
          },
          "items": [
            {
              "day": 22,
              "title": "品川区・荏原医師会懇談会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "産業問題懇談会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "青少年対策地区委員会連合会懇談会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "品川・荏原歯科医師会懇談会",
              "amount": 5000
            }
          ]
        },
        {
          "id": "h29-09",
          "label": "9月",
          "count": 4,
          "amount": 27000,
          "document": {
            "label": "9月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126052509/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000032117.html"
          },
          "items": [
            {
              "day": 1,
              "title": "社会を明るくする運動反省会",
              "amount": 5000
            },
            {
              "day": 2,
              "title": "しながわ夢さん橋30回記念の集い",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "東京都トラック協会副会長黄綬褒章受章祝賀会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "しながわ美術家協会創立30周年記念式典",
              "amount": 7000
            }
          ]
        },
        {
          "id": "h29-10",
          "label": "10月",
          "count": 3,
          "amount": 22000,
          "document": {
            "label": "10月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126050215/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000032374.html"
          },
          "items": [
            {
              "day": 20,
              "title": "東京青年会議所品川区委員会OB会懇談会",
              "amount": 2000
            },
            {
              "day": 21,
              "title": "全日本柔道普及会理事長受章祝賀会",
              "amount": 13000
            },
            {
              "day": 25,
              "title": "しながわ宿場まつり反省会",
              "amount": 7000
            }
          ]
        },
        {
          "id": "h29-11",
          "label": "11月",
          "count": 9,
          "amount": 74000,
          "document": {
            "label": "11月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707143808/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_8.pdf"
          },
          "items": [
            {
              "day": 1,
              "title": "平塚二丁目町会前町会長香典",
              "amount": 10000
            },
            {
              "day": 7,
              "title": "テーオーシー設立50周年記念祝賀会",
              "amount": 3000
            },
            {
              "day": 14,
              "title": "大井交通安全協会懇談会",
              "amount": 6000
            },
            {
              "day": 15,
              "title": "NITTAIDAI自治体フォーラム2017",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "荏原歯科医師会70周年記念式典祝賀会",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "区議会議長就任祝賀会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "しながわ観光協会20周年記念式典祝賀会",
              "amount": 12000
            },
            {
              "day": 24,
              "title": "不動産取引相談関係者連絡会",
              "amount": 5000
            },
            {
              "day": 30,
              "title": "東京都特別区消防団長会意見交歓会",
              "amount": 8000
            }
          ]
        },
        {
          "id": "h29-12",
          "label": "12月",
          "count": 12,
          "amount": 97000,
          "document": {
            "label": "12月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707155310/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_9.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "社会福祉法人三徳会懇談会",
              "amount": 10000
            },
            {
              "day": 3,
              "title": "町会連合会常任理事会（研修会）会費",
              "amount": 5000
            },
            {
              "day": 4,
              "title": "新聞販売同業組合懇談会",
              "amount": 5000
            },
            {
              "day": 8,
              "title": "社会福祉協議会理事懇談会",
              "amount": 7000
            },
            {
              "day": 8,
              "title": "日本体育大学国際大会・国内大会競技結果報告祝賀会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "明るい選挙推進協議会創立60周年祝賀会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "身体障害者友和会交流会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "東京荏原ライオンズクラブ結成45周年記念懇談会",
              "amount": 15000
            },
            {
              "day": 14,
              "title": "品川青年会50周年記念式典・祝賀会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "東京都消防操法大会準優勝祝賀会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "大崎ニューシティ管理組合・大崎再開発ビル合同懇談会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "高齢者クラブ連合会交流懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h29-01",
          "label": "1月",
          "count": 91,
          "amount": 692000,
          "document": {
            "label": "1月分の明細（旧区サイトのページ・保存版）",
            "url": "https://web.archive.org/web/20220126051321/https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/hpg000033050.html"
          },
          "items": [
            {
              "day": 5,
              "title": "東京都品川歯科医師会新年会",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "東京都荏原歯科医師会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 5,
              "title": "青少年対策品川第一地区委員会新年会",
              "amount": 6000
            },
            {
              "day": 6,
              "title": "五反田一丁目町会・五反田駅前商店会新年会",
              "amount": 10000
            },
            {
              "day": 8,
              "title": "大崎三・五町会新年会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "品川栄養士会新年会",
              "amount": 5000
            },
            {
              "day": 9,
              "title": "商店街連合会・商店街振興組合連合会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 9,
              "title": "大井第一町会連合会新年会",
              "amount": 7000
            },
            {
              "day": 9,
              "title": "武蔵小山商店街振興組合新年祝賀会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "日本体育大学「獅子の会」新年会および平昌オリンピック・パラリンピック壮行会",
              "amount": 10000
            },
            {
              "day": 10,
              "title": "TOCビル新春賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "品川青色申告会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 10,
              "title": "青少年対策荏原第三地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "青少年対策大井第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 10,
              "title": "高齢者クラブ連合会荏原東地区会新年会",
              "amount": 5000
            },
            {
              "day": 11,
              "title": "東京商工会議所新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 11,
              "title": "武蔵小山一番通り商栄会新年会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "品川警察署協力外部団体合同新年会",
              "amount": 11000
            },
            {
              "day": 12,
              "title": "東京都行政書士会品川支部新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "部落解放同盟東京都連合会品川支部新春旗開き",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "青少年対策荏原第二地区委員会新年会",
              "amount": 4500
            },
            {
              "day": 12,
              "title": "荏原青色申告会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 13,
              "title": "在日本大韓民国民団東京品川支部新年会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "知的障害者育成会新年会",
              "amount": 5000
            },
            {
              "day": 14,
              "title": "八潮新年会",
              "amount": 5000
            },
            {
              "day": 15,
              "title": "公衆浴場商業協同組合新年会",
              "amount": 8000
            },
            {
              "day": 15,
              "title": "品川法人会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 15,
              "title": "東京税理士会荏原支部新春賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 16,
              "title": "荏原警察署協力三団体賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 16,
              "title": "中学校・小学校PTA連合会合同新年教育懇談会",
              "amount": 6000
            },
            {
              "day": 16,
              "title": "大崎第一区政協力委員会・青少年対策地区委員会合同新年会",
              "amount": 8000
            },
            {
              "day": 16,
              "title": "荏原町商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 16,
              "title": "大井銀座商店街振興組合新年懇談会",
              "amount": 4500
            },
            {
              "day": 17,
              "title": "シルバー人材センター新年会",
              "amount": 2000
            },
            {
              "day": 17,
              "title": "東京都建設組合新年会",
              "amount": 10000
            },
            {
              "day": 17,
              "title": "青少年対策荏原第五地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 18,
              "title": "東京商工会議所品川支部新年賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 18,
              "title": "東京都宅地建物取引業協会品川区支部賀詞交歓会",
              "amount": 12000
            },
            {
              "day": 18,
              "title": "青少年対策大井第三地区委員会新年会",
              "amount": 5500
            },
            {
              "day": 18,
              "title": "東京都社会保険労務士会臨海統括支部新春賀詞交歓会",
              "amount": 6000
            },
            {
              "day": 19,
              "title": "昭和通り商店会新年会",
              "amount": 10000
            },
            {
              "day": 19,
              "title": "東京税理士会品川支部新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 19,
              "title": "青少年対策品川第二地区委員会新年会",
              "amount": 5500
            },
            {
              "day": 19,
              "title": "青少年対策荏原第四地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 20,
              "title": "聴覚障害者協会新年会",
              "amount": 3000
            },
            {
              "day": 20,
              "title": "五反田商店街振興組合新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "青少年対策大井第一地区委員会新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "少年野球連盟新年会",
              "amount": 6000
            },
            {
              "day": 20,
              "title": "荏原薬剤師会新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "青少年対策八潮地区委員会新年会",
              "amount": 6000
            },
            {
              "day": 20,
              "title": "東京都柔道整復師会品川支部新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "東京都米穀小売商業組合品川支部新年会",
              "amount": 10000
            },
            {
              "day": 20,
              "title": "鍼灸師会新年会",
              "amount": 7000
            },
            {
              "day": 21,
              "title": "首都圏建設産業ユニオン城南支部新年会",
              "amount": 10000
            },
            {
              "day": 22,
              "title": "荏原消防協働団体合同新年交歓会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "連合東京品川地区協議会新春の集い",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "青少年対策地区委員会連合会新年会",
              "amount": 5000
            },
            {
              "day": 22,
              "title": "東京都印刷工業組合城南支部新年会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "高齢者クラブ連合会新年交礼会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "東京都トラック協会品川支部新年懇談会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "東京都美容生活衛生同業組合荏原支部新年会",
              "amount": 13000
            },
            {
              "day": 23,
              "title": "荏原法人会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 23,
              "title": "旧東海道品川宿周辺まちづくり協議会新年賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 23,
              "title": "東京都建築士事務所協会品川支部新年会",
              "amount": 5000
            },
            {
              "day": 23,
              "title": "品川納税貯蓄組合連合会新年意見交換会",
              "amount": 6000
            },
            {
              "day": 24,
              "title": "品川産業協会新年賀詞交歓会",
              "amount": 7000
            },
            {
              "day": 24,
              "title": "保護司会新年懇談会",
              "amount": 7000
            },
            {
              "day": 24,
              "title": "品川労働基準協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "品川消防協働団体新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 24,
              "title": "中延商店街振興組合新年懇談会",
              "amount": 5000
            },
            {
              "day": 25,
              "title": "品川建設防災協議会新年賀詞交歓会",
              "amount": 3000
            },
            {
              "day": 25,
              "title": "荏原納税貯蓄組合連合会新年賀詞交歓会",
              "amount": 4000
            },
            {
              "day": 25,
              "title": "小山26号線通り振興会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 25,
              "title": "五反田リハビリテーション病院新年会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "品川間税会新年賀詞交歓会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "民生委員・児童委員表彰受賞者祝賀会",
              "amount": 10000
            },
            {
              "day": 26,
              "title": "大井防犯協会新年会",
              "amount": 8000
            },
            {
              "day": 26,
              "title": "青少年対策荏原第一地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "東京都中小企業診断士協会城南支部新年祝賀会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "青少年対策大崎第二地区委員会新年会",
              "amount": 5000
            },
            {
              "day": 26,
              "title": "全国重症心身障害児者を守る会会長親族香典",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "肢体不自由児者父母の会新年会",
              "amount": 2000
            },
            {
              "day": 27,
              "title": "江戸消防記念会第二区七番組懇談会",
              "amount": 15000
            },
            {
              "day": 27,
              "title": "三師会新年の集い",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "華道茶道文化協会創立70周年記念祝賀会",
              "amount": 10000
            },
            {
              "day": 28,
              "title": "柔道会新年会",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "東京都理容生活衛生同業組合品川支部新年会",
              "amount": 10000
            },
            {
              "day": 29,
              "title": "大井消防協働団体新年交歓会",
              "amount": 8000
            },
            {
              "day": 30,
              "title": "東京都美容生活衛生同業組合品川支部新年会(BA東京)",
              "amount": 12000
            },
            {
              "day": 30,
              "title": "大井第二地区拡大地区活動会議・防災協議会合同新年懇談会",
              "amount": 3000
            },
            {
              "day": 30,
              "title": "東京青年会議所品川区委員会新年賀詞交歓会",
              "amount": 15000
            }
          ]
        },
        {
          "id": "h29-02",
          "label": "2月",
          "count": 19,
          "amount": 164000,
          "document": {
            "label": "2月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707144454/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_11.pdf"
          },
          "items": [
            {
              "day": 2,
              "title": "大崎交通安全協会・防犯協会共催新年会",
              "amount": 10000
            },
            {
              "day": 2,
              "title": "高齢者クラブ荏原南地区会新年会",
              "amount": 5000
            },
            {
              "day": 4,
              "title": "五反田料飲組合連合会創立七十周年記念式典及び新年賀詞交歓会",
              "amount": 20000
            },
            {
              "day": 4,
              "title": "大井一丁目権現町会・大井サンピア商店街振興組合合同新年会",
              "amount": 10000
            },
            {
              "day": 4,
              "title": "トリム体操連盟会長会",
              "amount": 2000
            },
            {
              "day": 5,
              "title": "環境衛生協会新年懇談会",
              "amount": 10000
            },
            {
              "day": 6,
              "title": "城南朝・日友好親善新春の集い",
              "amount": 9000
            },
            {
              "day": 9,
              "title": "私立幼稚園協会新年幼児教育懇談会",
              "amount": 10000
            },
            {
              "day": 9,
              "title": "たばこ税増収対策懇談会",
              "amount": 6000
            },
            {
              "day": 10,
              "title": "東京南地区郵便局長会総会意見交換会",
              "amount": 10000
            },
            {
              "day": 12,
              "title": "東京文化交流親善コミュニティー新年ふれあい交流会",
              "amount": 6000
            },
            {
              "day": 13,
              "title": "戸越銀座商店街連合会賀詞交歓会",
              "amount": 8000
            },
            {
              "day": 14,
              "title": "品川食品衛生協会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 18,
              "title": "品川明るい社会づくりの会新春の集い",
              "amount": 5000
            },
            {
              "day": 21,
              "title": "前二葉中央町会会長香典",
              "amount": 10000
            },
            {
              "day": 21,
              "title": "荏原料理飲食業組合連合会新年祝賀会",
              "amount": 8000
            },
            {
              "day": 23,
              "title": "伝統工芸保存会新年会",
              "amount": 5000
            },
            {
              "day": 24,
              "title": "五反田睦町会新年賀詞交歓会",
              "amount": 10000
            },
            {
              "day": 27,
              "title": "二葉町商店会連合会総会懇談会",
              "amount": 10000
            }
          ]
        },
        {
          "id": "h29-03",
          "label": "3月",
          "count": 1,
          "amount": 10000,
          "document": {
            "label": "3月分の明細（PDF・保存版）",
            "url": "https://web.archive.org/web/20220707195403/https://www.city.shinagawa.tokyo.jp/ct/pdf/heisei29_12.pdf"
          },
          "items": [
            {
              "day": 31,
              "title": "小山五丁目町会会長親族香典",
              "amount": 10000
            }
          ]
        }
      ]
    }
  ]
};
