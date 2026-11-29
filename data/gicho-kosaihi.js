// 品川区議会議長交際費の支出状況（表示は gicho-kosaihi.html と kosaihi-page.js）
// 書式は data/kucho-kosaihi.js と共通。docs/data-schema.md の「交際費」を参照。
window.SHINAGAWA_KOSAIHI = window.SHINAGAWA_KOSAIHI || {};
window.SHINAGAWA_KOSAIHI.gicho = {
  id: "gicho",
  title: "議長交際費",
  holder: "品川区議会議長",
  description: "議長が議会を代表して外部と交際するために支出する経費です。品川区議会は3か月ごとに、支出項目別の件数・金額と内容（備考）を公開しています。",
  officialUrl: "https://gikai.city.shinagawa.tokyo.jp/about/role/spending",
  officialLabel: "品川区議会の議長交際費ページ",
  standards: {
    label: "品川区議会議長交際費支出基準（PDF）",
    url: "https://gikai.city.shinagawa.tokyo.jp/wp-content/themes/shinagawakugikai/pdf/spending.pdf"
  },
  // 公式の公開単位。month = 月ごと、quarter = 3か月ごと
  periodUnit: "quarter",
  // 公式の表の「支出項目」。breakdown の category はこの中から選ぶ
  categories: ["接遇", "儀礼", "会費", "その他"],
  checkedAt: null,
  // 新しい年度から並べる。過去年度の公式ページは .../spending/r7 のように年号数字で引ける。
  // 例:
  // {
  //   id: "r08", label: "令和8年度", complete: false,
  //   sourceUrl: "https://gikai.city.shinagawa.tokyo.jp/about/role/spending",
  //   periods: [
  //     { id: "r08-q1", label: "4月〜6月", count: 10, amount: 120800,
  //       document: { label: "公式の表", url: "https://gikai.city.shinagawa.tokyo.jp/about/role/spending" },
  //       breakdown: [
  //         { category: "儀礼", count: 1, amount: 10000, notes: ["（備考の1項目ずつ）"] }
  //       ] }
  //   ]
  // }
  fiscalYears: []
};
