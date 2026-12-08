// 区長交際費・議長交際費ページ（kucho-kosaihi.html / gicho-kosaihi.html）の検査
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/** データと表示用関数を読み込んだ window を返す */
function loadKosaihi() {
  const context = createContext({ window: {} });
  for (const path of ["data/site.js", "data/kucho-kosaihi.js", "data/gicho-kosaihi.js", "kosaihi-page.js"]) {
    runInContext(read(path), context, { filename: path });
  }
  return context.window;
}

const PAGES = [["kucho", "kucho-kosaihi.html", "区長交際費"], ["gicho", "gicho-kosaihi.html", "議長交際費"]];

test("交際費の2ページは「議員・選挙」の政治資金の隣に並ぶ（データ側と控えの両方）", () => {
  const { SHINAGAWA_DB: db } = loadKosaihi();
  const members = db.site.navGroups.find(group => group.id === "members");
  const urls = Array.from(members.items, item => item.url);
  const at = urls.indexOf("seijishikin.html");
  assert.deepEqual(urls.slice(at, at + 3), ["seijishikin.html", "kucho-kosaihi.html", "gicho-kosaihi.html"]);
  const fallback = read("site-nav.js");
  assert.match(fallback, /\{ label: "政治資金", url: "seijishikin\.html" \},\s*\{ label: "区長交際費", url: "kucho-kosaihi\.html" \},\s*\{ label: "議長交際費", url: "gicho-kosaihi\.html" \}/);
});

test("交際費のデータは同じ書式で、公式ページと単位を持つ", () => {
  const { SHINAGAWA_KOSAIHI: data } = loadKosaihi();
  for (const [id, , title] of PAGES) {
    const dataset = data[id];
    assert.equal(dataset.id, id);
    assert.equal(dataset.title, title);
    assert.match(dataset.officialUrl, /^https:\/\//);
    assert.ok(["month", "quarter"].includes(dataset.periodUnit), id);
    assert.ok(Array.isArray(dataset.categories));
    assert.ok(Array.isArray(dataset.fiscalYears));
    for (const year of dataset.fiscalYears) {
      for (const period of year.periods) {
        // 公式の表の誤りを裏付けのある値に直した期間（区長交際費の平成31年1月）は、表の値を残す
        if (period.discrepancy?.tableAmount !== undefined) {
          assert.notEqual(period.discrepancy.tableAmount, period.amount, period.id);
          assert.ok(period.discrepancy.note, period.id);
        }
        // 1件ずつの明細（区長交際費）がある期間は、明細の件数・合計が期間の件数・金額と一致する
        if (period.items) {
          assert.equal(period.items.length, period.count, period.id);
          assert.equal(period.items.reduce((sum, item) => sum + item.amount, 0), period.amount, period.id);
        }
        // 区分別の内訳がある期間は、内訳の合計が期間の件数・金額と一致する
        if (!period.breakdown?.length) continue;
        // 区分名は公式の表記のまま持ち、使う名前はすべて categories に載せる
        for (const row of period.breakdown) assert.ok(dataset.categories.includes(row.category), `${period.id} ${row.category}`);
        assert.equal(period.breakdown.reduce((sum, row) => sum + row.count, 0), period.count, period.id);
        // 公式の表そのものが合わない期間（平成29年度7〜9月）は、合計行を period.amount に、区分の和を discrepancy に持つ
        const breakdownAmount = period.breakdown.reduce((sum, row) => sum + row.amount, 0);
        if (period.discrepancy?.breakdownAmount !== undefined) {
          assert.equal(breakdownAmount, period.discrepancy.breakdownAmount, period.id);
          assert.notEqual(breakdownAmount, period.amount, period.id);
          assert.ok(period.discrepancy.note, period.id);
        } else {
          assert.equal(breakdownAmount, period.amount, period.id);
        }
      }
    }
  }
  assert.equal(data.gicho.periodUnit, "quarter");
  assert.equal(data.kucho.periodUnit, "month");
});

test("議長交際費は平成22〜令和8年度を新しい順に持つ（平成30〜令和2年度・平成22年度は WARP の保存版）", () => {
  const { SHINAGAWA_KOSAIHI: data } = loadKosaihi();
  const years = data.gicho.fiscalYears;
  // 平成30年度〜令和2年度と平成22年度は区議会サイトから消え、国立国会図書館の WARP の保存版から読む。平成21年度以前は見つかっていない
  assert.deepEqual(Array.from(years, year => year.id), ["r08", "r07", "r06", "r05", "r04", "r03", "r02", "r01", "h30", "h29", "h28", "h27", "h26", "h25", "h24", "h23", "h22"]);
  // 年度末（1〜3月）まで公開済みの年度だけが complete
  for (const year of years) {
    assert.equal(year.complete, year.periods.some(period => period.id.endsWith("-q4")), year.id);
    // 区議会サイトから消えた年度は保存版へ案内し、元のURLを archive に残す。WARP の元のURLは当時の構成（/spending/h30）
    const official = year.archive ? year.archive.original : year.sourceUrl;
    if (year.archive?.service === "warp") {
      assert.match(official, /^https:\/\/gikai\.city\.shinagawa\.tokyo\.jp\/spending\/(r2|r1|h30|h22)$/);
      assert.match(year.archive.snapshot, /^\d{14}$/);
      assert.equal(year.archive.snapshot.slice(0, 8), year.archive.capturedAt.replaceAll("-", ""));
      assert.equal(year.sourceUrl, `https://warp.ndl.go.jp/web/${year.archive.snapshot}/${year.archive.original}`);
    } else {
      assert.match(official, /^https:\/\/gikai\.city\.shinagawa\.tokyo\.jp\/about\/role\/spending/);
      if (year.archive) assert.equal(year.sourceUrl, `https://web.archive.org/web/${year.archive.capturedAt.replaceAll("-", "")}/${year.archive.original}`);
    }
    // 期間は4〜6月から順に並べる
    const order = Array.from(year.periods, period => period.id.slice(-2));
    assert.deepEqual(order, [...order].sort(), year.id);
  }
  assert.equal(years[0].complete, false);
  // 令和8年度4〜6月は公式の合計行で10件・120,800円
  const r08q1 = years[0].periods.find(period => period.id === "r08-q1");
  assert.deepEqual([r08q1.count, r08q1.amount], [10, 120800]);
  // 区分の呼び方は時期で違う（旧: 儀礼(お祝い)・儀礼(香典等) ／ 新: 接遇・儀礼・会費・その他）
  for (const name of ["接遇", "儀礼", "会費", "その他", "儀礼(お祝い)", "儀礼(香典等)", "接遇経費"]) {
    assert.ok(data.gicho.categories.includes(name), name);
  }
});

test("年度の集計は期間の件数・金額を足し、未公開の月があれば途中と分かる", () => {
  const { SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const year = {
    id: "r08", label: "令和8年度", complete: false,
    periods: [{ id: "r08-04", count: 3, amount: 20000 }, { id: "r08-05", count: 0, amount: 0 }]
  };
  assert.deepEqual({ ...view.summarizeYear(year) }, { count: 3, amount: 20000, periodCount: 2, complete: false });
  assert.equal(view.summarizeYear({ ...year, complete: true }).complete, true);
});

test("データが未登録でも、公式ページへの案内と準備中の表示を出す", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderYears({ ...data.gicho, fiscalYears: [] });
  assert.match(html, /準備中/);
  assert.ok(html.includes(data.gicho.officialUrl));
});

test("期間ごとの表には区分別の内訳と原資料へのリンクを出す", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderYears({
    ...data.gicho,
    fiscalYears: [{
      id: "r08", label: "令和8年度", complete: false, sourceUrl: "https://example.test/r8",
      periods: [{
        id: "r08-q1", label: "4月〜6月", count: 2, amount: 15000,
        document: { label: "公式の表", url: "https://example.test/r8#q1" },
        breakdown: [
          { category: "儀礼", count: 1, amount: 10000, notes: ["<香典>"] },
          { category: "会費", count: 1, amount: 5000, notes: [] }
        ]
      }]
    }]
  });
  assert.match(html, /15,000円/);
  assert.match(html, /儀礼/);
  assert.ok(html.includes("&lt;香典&gt;"), "備考はエスケープする");
  assert.ok(html.includes("https://example.test/r8#q1"));
  assert.match(html, /途中/);
});

test("区議会サイトから消えた年度は保存版と保存日を示し、公式の表の食い違いは書き添える", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderYears({
    ...data.gicho,
    fiscalYears: [{
      id: "r03", label: "令和3年度", complete: false,
      sourceUrl: "https://web.archive.org/web/20260123041556/https://example.test/r3",
      archive: { original: "https://example.test/r3", capturedAt: "2026-01-23" },
      periods: [{
        id: "r03-q2", label: "7月〜9月", count: 2, amount: 15000,
        discrepancy: { breakdownAmount: 17000, note: "公式の表では区分の金額の和と合計行が合いません。" },
        breakdown: [{ category: "会費", count: 2, amount: 17000, notes: [] }]
      }]
    }]
  });
  assert.match(html, /公式の年度ページ（保存版）/);
  assert.match(html, /2026年1月23日/);
  assert.match(html, /区分の和は17,000円/);
  assert.match(html, /合計行は15,000円/);
  // 期間・年度の合計は公式の合計行のまま
  assert.match(html, /2件／15,000円/);
});

test("収録していない年度があれば、その年度を書き添える", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const year = (id, label) => ({ id, label, complete: true, periods: [] });
  const html = view.renderYears({ ...data.gicho, fiscalYears: [year("r04", "令和4年度"), year("r03", "令和3年度"), year("h29", "平成29年度"), year("h28", "平成28年度")] });
  assert.match(html, /平成30年度・令和元年度・令和2年度は収録していません（公式サイトにも、Web Archive や国立国会図書館（WARP）の保存版にも、年度全体を確かめられるページが見つかっていません）/);
  assert.doesNotMatch(view.renderYears({ ...data.gicho, fiscalYears: [year("r04", "令和4年度"), year("r03", "令和3年度")] }), /収録していません/);
});

test("区長交際費は平成29〜令和8年度を月ごとに持ち、月ごとの明細へ案内する（令和4年度は WARP の保存版）", () => {
  const { SHINAGAWA_KOSAIHI: data } = loadKosaihi();
  const years = data.kucho.fiscalYears;
  // 令和5〜8年度は区サイト、平成29年度〜令和3年度は旧区サイトの Web Archive の保存版。
  // 令和4年度は Web Archive の保存が年度の途中（令和4年7月）だけなので、年度終了後に保存された WARP の保存版から読む
  assert.deepEqual(Array.from(years, year => year.id), ["r08", "r07", "r06", "r05", "r04", "r03", "r02", "r01", "h30", "h29"]);
  // 明細PDFに区分の欄は無い。区分は作らない
  assert.equal(data.kucho.categories.length, 0);
  for (const year of years) {
    // 4月から翌3月の順に並べる
    const months = Array.from(year.periods, period => Number(period.id.slice(-2)));
    const order = months.map(month => (month + 8) % 12);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), year.id);
    assert.equal(year.complete, months.includes(3), year.id);
    for (const period of year.periods) {
      // 支出のある月だけ明細がある。区サイトの年度は明細PDF、旧区サイトの年度は明細PDFか月ごとのページの保存版
      assert.equal(Boolean(period.document), period.count > 0, period.id);
      if (period.document && !year.archive) assert.match(period.document.url, /^https:\/\/www\.city\.shinagawa\.tokyo\.jp\/_res\/.+\.pdf$/);
      if (period.document && year.archive?.service === "warp") {
        // WARP の保存版は再生用のURL（日付/世界時14桁/元のURL）で明細PDFを直接引く
        assert.match(period.document.url, /^https:\/\/warp\.ndl\.go\.jp\/\d{8}\/\d{14}\/https:\/\/www\.city\.shinagawa\.tokyo\.jp\/ct\/pdf\/.+\.pdf$/);
        assert.match(period.document.label, /保存版/);
      } else if (period.document && year.archive) {
        assert.match(period.document.url, /^https:\/\/web\.archive\.org\/web\/\d{14}\/https:\/\/www\.city\.shinagawa\.tokyo\.jp\/(ct\/pdf\/.+\.pdf|PC\/.+\/hpg\d+\.html)$/);
        assert.match(period.document.label, /保存版/);
      }
    }
  }
  // 令和8年1月は公式の月別表で53件・488,500円
  const january = years.find(year => year.id === "r07").periods.find(period => period.id === "r07-01");
  assert.deepEqual([january.count, january.amount], [53, 488500]);
  // 令和4年度は WARP の保存版で、月別表（11月2件・1月10件・2月9件・3月2件）と明細の和・合計行が一致する。年度合計は23件・200,000円
  const r04 = years.find(year => year.id === "r04");
  const withItems = Array.from(r04.periods).filter(period => period.count > 0);
  assert.deepEqual(Array.from(withItems, period => [period.id, period.count, period.amount]),
    [["r04-11", 2, 5000], ["r04-01", 10, 101000], ["r04-02", 9, 74000], ["r04-03", 2, 20000]]);
  assert.equal(r04.complete, true);
  assert.equal(r04.periods.reduce((sum, period) => sum + period.count, 0), 23);
  assert.equal(r04.periods.reduce((sum, period) => sum + period.amount, 0), 200000);
});

test("明細のある期間は日・件名・金額の表を出す", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderYears({
    ...data.kucho,
    fiscalYears: [{
      id: "r08", label: "令和8年度", complete: false, sourceUrl: "https://example.test/r8",
      periods: [{
        id: "r08-09", label: "9月", count: 1, amount: 10000,
        document: { label: "9月分の明細（PDF）", url: "https://example.test/9.pdf" },
        items: [{ day: 8, title: "<理事長>香典", amount: 10000 }]
      }]
    }]
  });
  assert.match(html, /<th scope="col">日<\/th>/);
  assert.match(html, /<td class="num">8日<\/td>/);
  assert.ok(html.includes("&lt;理事長&gt;香典"), "件名はエスケープする");
  assert.ok(html.includes("https://example.test/9.pdf"));
});

test("議長交際費の支出基準は、決定日・別表・条文と原資料へのリンクを出す", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderStandards(data.gicho);
  assert.match(html, /令和6年6月17日/);
  for (const row of data.gicho.standards.table) {
    assert.ok(html.includes(`<th scope="row">${row.category}</th>`), row.category);
  }
  // 条文は折りたたみで全6条
  assert.match(html, /<details/);
  assert.equal((html.match(/class="article-heading"/g) || []).length, 6);
  assert.ok(html.includes(data.gicho.standards.url));
  // 別表と違う区分名で載っている期間を、データから数えて示す（全期間が旧区分の年度は年度名だけ）
  assert.match(html, /別表と違う区分名/);
  assert.match(html, /令和4年度、令和5年度、令和7年度 1月〜3月/);
  // 条文が無いデータ（区長交際費）では何も出さない
  assert.equal(view.renderStandards(data.kucho), "");
  // 文字はエスケープする
  const escaped = view.renderStandards({ standards: { ...data.gicho.standards, table: [{ category: "<x>", content: "a&b" }] } });
  assert.ok(escaped.includes("&lt;x&gt;") && escaped.includes("a&amp;b"));
});

test("区長交際費の見方は、説明の項目と、1月に集中していることをデータから数えて出す", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderGuide(data.kucho);
  for (const entry of data.kucho.guide) assert.ok(html.includes(entry.heading), entry.heading);
  assert.ok(html.includes('href="gicho-kosaihi.html#standards-root"'));
  // 最新の完結した年度（令和7年度）で数える。103件中53件・488,500円が1月、うち52件が新年・賀詞・新春の会合
  assert.match(html, /令和7年度は103件中53件（488,500円）が1月/);
  assert.match(html, /53件中52件/);
  // 説明の無いデータでは何も出さない
  assert.equal(view.renderGuide({ fiscalYears: [] }), "");
  // 文字はエスケープする
  assert.ok(view.renderGuide({ fiscalYears: [], guide: [{ heading: "<h>", text: "a&b" }] }).includes("&lt;h&gt;"));
});

test("2つのページは同じ表示スクリプトを使い、どちらのデータかを属性で示す", () => {
  for (const [id, path, title] of PAGES) {
    const html = read(path);
    assert.match(html, new RegExp(`<title>${title} \\| 品川区議会DB</title>`));
    assert.match(html, new RegExp(`data-kosaihi="${id}"`));
    assert.match(html, new RegExp(`<script src="data/${id}-kosaihi\\.js"></script>`));
    assert.match(html, /<script src="kosaihi-page\.js"><\/script>/);
    assert.match(html, /<nav data-site-nav><\/nav>/);
  }
});

test("区分別の内訳表は、とても狭い画面で内容を下の段に回しても表として読める", () => {
  const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_KOSAIHI_VIEW: view } = loadKosaihi();
  const html = view.renderYears(data.gicho);
  assert.match(html, /<table class="kosaihi-table breakdown-table" role="table"/);
  // CSSで表示形式を変えると表の意味が落ちるブラウザがあるので、役割を明示する
  for (const role of ["row", "columnheader", "rowheader", "cell"]) {
    assert.ok(html.includes(`role="${role}"`), role);
  }
  const css = read("kosaihi.css");
  const narrow = css.slice(css.indexOf("@media (max-width: 374px)"));
  assert.ok(css.includes("@media (max-width: 374px)"), "狭い画面の指定がある");
  assert.match(narrow, /\.breakdown-table tr \{[^}]*display: grid/);
  assert.match(narrow, /\.breakdown-table td:last-child \{[^}]*grid-column: 1 \/ -1/);
  assert.ok(html.includes('<td role="cell" class="no-notes">—</td>'), "内容の無い行を区別する");
  assert.match(narrow, /td\.no-notes \{[^}]*clip-path/);
  // 明細の表と支出基準の別表は変えない
  assert.doesNotMatch(view.renderStandards(data.gicho), /breakdown-table/);
});
