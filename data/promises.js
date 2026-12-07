// 品川区議会DB データファイル（一般質問の「その後」：答弁で述べられた予定の追跡）
// 引用は本会議の会議録全文（data/minutes/）の答弁を一字一句そのまま載せる。要約は使わない。
// followup は区の公式資料で確かめられた根拠だけを入れる。無ければ空にして「未確認」と表示する。
// 初回調査の対象は令和5〜7年の一般質問・代表質問。候補は scripts/promise-candidates.mjs で拾い、人が選ぶ。
window.SHINAGAWA_PROMISES = {
 "updated": "2026-12-07",
 "scope": "令和5〜7年の一般質問・代表質問",
 "items": [
  {
   "id": "r06-20240220-v10",
   "title": "いじめ相談弁護士の配置",
   "kan": "教育費",
   "kind": "代表質問",
   "member": "高橋 伸明",
   "memberId": "nobuaki_takahashi",
   "sessionId": "r06-20240220-honkaigi",
   "dateIso": "2024-02-20",
   "meetingId": "r06-1t",
   "meetingName": "令和6年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=147"
    }
   ],
   "askedAt": 8,
   "voice": 10,
   "speaker": "伊崎教育長",
   "quote": "そこで、来年度、いじめ相談弁護士を週１回３時間程度教育総合支援センター内に配置し、指導主事や学校管理職が直接相談できる体制とし、さらに必要に応じて保護者などとの面談等に同席をしてもらう予定です。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=684#one",
   "due": {
    "basis": "relative",
    "end": "2025-03-31",
    "label": "令和6年度（「来年度」と答弁）"
   },
   "followup": []
  },
  {
   "id": "r06-20240220-v21",
   "title": "子ども家庭センターの開設",
   "kan": "民生費",
   "kind": "代表質問",
   "member": "若林 ひろき",
   "memberId": "hiroki_wakabayashi",
   "sessionId": "r06-20240220-honkaigi",
   "dateIso": "2024-02-20",
   "meetingId": "r06-1t",
   "meetingName": "令和6年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=147"
    }
   ],
   "askedAt": 16,
   "voice": 21,
   "speaker": "柏原子ども未来部長",
   "quote": "一体的な相談支援機関である子ども家庭センターの開設を令和７年度に予定しており、より一層の連携強化に取り組んでまいります。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=684#one",
   "due": {
    "basis": "stated",
    "stated": "令和７年度",
    "end": "2026-03-31",
    "label": "令和7年度"
   },
   "followup": [
    {
     "stage": "開設準備",
     "progress": "検討中",
     "text": "開設準備経費は令和6年度分で「完了・廃止する事業（事業の完了）」と評価されています。評価シートの記載は準備の段階までで、開設そのものはこのシートでは確認できません。",
     "source": {
      "label": "令和7年度事務事業評価シート（子ども未来部）",
      "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/173/20240222105532_41.pdf#page=20",
      "locator": "20頁"
     }
    }
   ]
  },
  {
   "id": "r06-20240220-v23",
   "title": "男性へのHPVワクチン無料接種",
   "kan": "衛生費",
   "kind": "代表質問",
   "member": "若林 ひろき",
   "memberId": "hiroki_wakabayashi",
   "sessionId": "r06-20240220-honkaigi",
   "dateIso": "2024-02-20",
   "meetingId": "r06-1t",
   "meetingName": "令和6年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=147"
    }
   ],
   "askedAt": 16,
   "voice": 23,
   "speaker": "阿部品川区保健所長",
   "quote": "東京都は、令和６年度予算に、現在は定期接種の対象外である男性に対するＨＰＶワクチン接種への補助金を計上しており、区はこの制度を活用し、男性への無料接種を実施する予定です。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=684#one",
   "due": {
    "basis": "stated",
    "stated": "令和６年度",
    "end": "2025-03-31",
    "label": "令和6年度"
   },
   "followup": []
  },
  {
   "id": "r06-20240220-v27",
   "title": "新庁舎の実施設計への着手",
   "kan": "総務費",
   "kind": "代表質問",
   "member": "若林 ひろき",
   "memberId": "hiroki_wakabayashi",
   "sessionId": "r06-20240220-honkaigi",
   "dateIso": "2024-02-20",
   "meetingId": "r06-1t",
   "meetingName": "令和6年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=147"
    }
   ],
   "askedAt": 16,
   "voice": 27,
   "speaker": "黒田新庁舎整備担当部長",
   "quote": "令和６年度は実施設計に着手し、基本設計を踏まえ、新庁舎の詳細な設計を進めてまいります。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=684#one",
   "due": {
    "basis": "stated",
    "stated": "令和６年度",
    "end": "2025-03-31",
    "label": "令和6年度"
   },
   "followup": [
    {
     "stage": "事業評価",
     "progress": "実施中",
     "text": "庁舎計画費の令和6年度の事業内容に「実施設計を進めていく」とあり、「継続する事業」と評価されています。",
     "source": {
      "label": "令和7年度事務事業評価シート（区長室）",
      "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/173/20240222105532_38.pdf#page=39",
      "locator": "39頁"
     }
    }
   ]
  },
  {
   "id": "r06-20240220-v33",
   "title": "メタバースを活用した不登校支援",
   "kan": "教育費",
   "kind": "代表質問",
   "member": "大倉 たかひろ",
   "memberId": "takahiro_okura",
   "sessionId": "r06-20240220-honkaigi",
   "dateIso": "2024-02-20",
   "meetingId": "r06-1t",
   "meetingName": "令和6年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=147"
    }
   ],
   "askedAt": 29,
   "voice": 33,
   "speaker": "久保田企画部長",
   "quote": "今後のＤＸ推進については、令和６年度予算において、メタバースを活用した不登校支援の導入を予定しております。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=684#one",
   "due": {
    "basis": "stated",
    "stated": "令和６年度",
    "end": "2025-03-31",
    "label": "令和6年度"
   },
   "followup": [
    {
     "stage": "事業評価",
     "progress": "実施中",
     "text": "不登校対策事業費の令和6年度の事業内容に「メタバースによる不登校支援の実施」とあり、「継続する事業」と評価されています。",
     "source": {
      "label": "令和7年度事務事業評価シート（教育委員会事務局）",
      "url": "https://www.city.shinagawa.tokyo.jp/_res/projects/default_project/_page_/001/005/173/20240222105532_47.pdf#page=62",
      "locator": "62頁"
     }
    }
   ]
  },
  {
   "id": "r06-20240222-v7",
   "title": "スマホ教室の拡充",
   "kan": "総務費",
   "kind": "一般質問",
   "member": "せりざわ裕次郎",
   "memberId": "x-serizawa-yujiro",
   "sessionId": "r06-20240222-honkaigi",
   "dateIso": "2024-02-22",
   "meetingId": "r06-1t",
   "meetingName": "令和6年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=147"
    }
   ],
   "askedAt": 4,
   "voice": 7,
   "speaker": "久保田企画部長",
   "quote": "まず、スマホ教室の拡充については、来年度「はじめてのスマホ体験教室・スマホよろず相談」において、基本操作などを学ぶ既存の講座を１か所増やすとともに、アプリを活用する講座を新たに取り入れる予定です。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=688#one",
   "due": {
    "basis": "relative",
    "end": "2025-03-31",
    "label": "令和6年度（「来年度」と答弁）"
   },
   "followup": []
  },
  {
   "id": "r06-20240628-v27",
   "title": "災害時ボランティアの受援体制",
   "kan": "土木費",
   "kind": "一般質問",
   "member": "塚本 よしひろ",
   "memberId": "yoshihiro_tsukamoto",
   "sessionId": "r06-20240628-honkaigi",
   "dateIso": "2024-06-28",
   "meetingId": "r06-2t",
   "meetingName": "令和6年第2回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_02t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=151"
    }
   ],
   "askedAt": 25,
   "voice": 27,
   "speaker": "滝澤災害対策担当部長",
   "quote": "次に、災害時ボランティア受援体制についてですが、令和６年秋頃に東京都社会福祉協議会から提供されるシステムを活用して、ボランティアの受付やマッチングの体制を整備する予定です。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6739#one",
   "due": {
    "basis": "stated",
    "stated": "令和６年秋頃",
    "end": "2024-12-31",
    "label": "令和6年秋頃"
   },
   "followup": []
  },
  {
   "id": "r06-20240919-v30",
   "title": "伊藤幼稚園の閉園",
   "kan": "教育費",
   "kind": "一般質問",
   "member": "藤原 正則",
   "memberId": "masanori_fujiwara",
   "sessionId": "r06-20240919-honkaigi",
   "dateIso": "2024-09-19",
   "meetingId": "r06-3t",
   "meetingName": "令和6年第3回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r06_03t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=152"
    }
   ],
   "askedAt": 27,
   "voice": 30,
   "speaker": "佐藤子ども未来部長",
   "quote": "施設の老朽化が進んでいる伊藤幼稚園につきましては、令和７年３月に閉園し、単独幼稚園の城南、浜川については、閉園の方針ですが、その時期については、園児の充足率や周辺の状況等を見ながら検討してまいります。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6805#one",
   "due": {
    "basis": "stated",
    "stated": "令和７年３月",
    "end": "2025-03-31",
    "label": "令和7年3月"
   },
   "followup": []
  },
  {
   "id": "r07-20250219-v14",
   "title": "間仕切り付き段ボールベッドの新規備蓄",
   "kan": "土木費",
   "kind": "代表質問",
   "member": "まつざわ 和昌",
   "memberId": "kazumasa_matsuzawa",
   "sessionId": "r07-20250219-honkaigi",
   "dateIso": "2025-02-19",
   "meetingId": "r07-1t",
   "meetingName": "令和7年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r07_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=156"
    }
   ],
   "askedAt": 8,
   "voice": 14,
   "speaker": "滝澤災害対策担当部長",
   "quote": "区では、これまでも間仕切りや簡易ベッドなどの備蓄により生活環境を改善してまいりましたが、国などの動向を踏まえ、避難所の生活空間のさらなる改善に向けて、令和７年度は間仕切り付き段ボールベッドの新規備蓄などを予定しております。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6989#one",
   "due": {
    "basis": "stated",
    "stated": "令和７年度",
    "end": "2026-03-31",
    "label": "令和7年度"
   },
   "followup": []
  },
  {
   "id": "r07-20250220-v30",
   "title": "地域子ども家庭支援センターの開設",
   "kan": "民生費",
   "kind": "一般質問",
   "member": "ひがし ゆき",
   "memberId": "x-higashi-yuki",
   "sessionId": "r07-20250220-honkaigi",
   "dateIso": "2025-02-20",
   "meetingId": "r07-1t",
   "meetingName": "令和7年第1回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r07_01t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=156"
    }
   ],
   "askedAt": 26,
   "voice": 30,
   "speaker": "佐藤子ども未来部長",
   "quote": "さらに、令和７年４月には、各保健センター内に地域子ども家庭支援センターを開設予定です。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=6991#one",
   "due": {
    "basis": "stated",
    "stated": "令和７年４月",
    "end": "2025-04-30",
    "label": "令和7年4月"
   },
   "followup": []
  },
  {
   "id": "r07-20250919-v16",
   "title": "「しながわ防災区民憲章」の公表",
   "kan": "土木費",
   "kind": "一般質問",
   "member": "田中 たけし",
   "memberId": "takeshi_tanaka",
   "sessionId": "r07-20250919-honkaigi",
   "dateIso": "2025-09-19",
   "meetingId": "r07-3t",
   "meetingName": "令和7年第3回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r07_03t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=160"
    }
   ],
   "askedAt": 13,
   "voice": 16,
   "speaker": "七嶋災害対策担当部長",
   "quote": "区民一人ひとりが防災への意識を持ち、自助・共助の重要性と次の世代へ引き継いでいくことへの取組として、東日本大震災から15年になる令和８年３月11日に「しながわ防災区民憲章」を公表し、防災を自分ごととして捉えて実際の行動につながるよう取り組んでまいります。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=7203#one",
   "due": {
    "basis": "stated",
    "stated": "令和８年３月11日",
    "end": "2026-03-11",
    "label": "令和8年3月11日"
   },
   "followup": []
  },
  {
   "id": "r07-20251120-v28",
   "title": "区立保育園5園の民設民営化",
   "kan": "民生費",
   "kind": "一般質問",
   "member": "藤原 正則",
   "memberId": "masanori_fujiwara",
   "sessionId": "r07-20251120-honkaigi",
   "dateIso": "2025-11-20",
   "meetingId": "r07-4t",
   "meetingName": "令和7年第4回定例会",
   "links": [
    {
     "type": "official",
     "label": "本会議資料を見る",
     "url": "https://gikai.city.shinagawa.tokyo.jp/katsudou/honkaigi-schedule/r07_04t"
    },
    {
     "type": "video",
     "label": "録画を見る",
     "url": "https://gikaichukei.city.shinagawa.tokyo.jp/?tpl=gikai_days_list&gikai_id=162"
    }
   ],
   "askedAt": 22,
   "voice": 28,
   "speaker": "佐藤子ども未来部長",
   "quote": "これらの５園につきましては、保護者や運営事業者等が参加する運営委員会による効果検証、施設や敷地の条件等を踏まえ、令和８年度より、児童福祉法に定める公私連携型保育所制度を活用し、順次民設民営化を行う予定です。",
   "sourceUrl": "https://kaigiroku.city.shinagawa.tokyo.jp/index.php/100000?Template=document&Id=7237#one",
   "due": {
    "basis": "stated",
    "stated": "令和８年度",
    "end": "2027-03-31",
    "label": "令和8年度"
   },
   "followup": []
  }
 ]
};
