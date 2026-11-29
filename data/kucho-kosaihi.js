// 品川区長交際費の支出状況（表示は kucho-kosaihi.html と kosaihi-page.js）
// 書式は data/gicho-kosaihi.js と共通。docs/data-schema.md の「交際費」を参照。
window.SHINAGAWA_KOSAIHI = window.SHINAGAWA_KOSAIHI || {};
window.SHINAGAWA_KOSAIHI.kucho = {
  id: "kucho",
  title: "区長交際費",
  holder: "品川区長",
  description: "区長が区を代表して外部と交際するために支出する経費です。品川区は月ごとの件数・金額と、月別の明細PDFを公開しています。",
  officialUrl: "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1008976.html",
  officialLabel: "品川区の区長交際費ページ",
  // 支出基準の公開ページは未確認
  standards: null,
  // 公式の公開単位。month = 月ごと、quarter = 3か月ごと
  periodUnit: "month",
  // 明細PDFの区分名は未確認。確かめてから入れる
  categories: [],
  checkedAt: null,
  // 新しい年度から並べる。complete は年度末まで公開済みなら true。
  // 例:
  // {
  //   id: "r08", label: "令和8年度", complete: false,
  //   sourceUrl: "https://www.city.shinagawa.tokyo.jp/kucho/kosaihi/1008976.html",
  //   periods: [
  //     { id: "r08-04", label: "4月", count: 3, amount: 20000,
  //       document: { label: "4月分の明細（PDF）", url: "https://..." },
  //       breakdown: [] }
  //   ]
  // }
  fiscalYears: []
};
