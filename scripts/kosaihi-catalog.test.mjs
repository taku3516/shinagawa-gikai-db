import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import test from "node:test";

// CSV・JSONダウンロード（civic-catalog.js）とデータ収録状況（civic-services.js）の交際費。
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const run = (context, path) => runInContext(read(path), context, { filename: path });
// vm の中で作った値は別の realm なので、比べる前に JSON で通常の値へ直す
const plain = value => JSON.parse(JSON.stringify(value));

const context = createContext({ window: {} });
for (const path of ["data/kucho-kosaihi.js", "data/gicho-kosaihi.js", "civic-catalog.js"]) run(context, path);
const { SHINAGAWA_KOSAIHI: data, SHINAGAWA_CATALOG: catalog } = context.window;

test("区長交際費のダウンロードは明細1件1行で、支出日と円額を持つ", () => {
  const dataset = catalog.datasets.kuchoKosaihi;
  assert.equal(dataset.label, "区長交際費");
  assert.deepEqual(plain(dataset.sources), ["kucho-kosaihi"]);
  const rows = plain(dataset.rows());
  const items = data.kucho.fiscalYears.flatMap(year => year.periods.flatMap(period => period.items || []));
  assert.equal(rows.length, items.length);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  const january = data.kucho.fiscalYears.find(year => year.id === "r07").periods.find(period => period.id === "r07-01");
  const row = rows.find(entry => entry.id === "kucho-r07-01-1");
  assert.equal(row.title, january.items[0].title);
  assert.equal(row.period, "令和7年度 1月");
  // 令和7年度の1月は2026年1月
  assert.equal(row.date, `2026-01-${String(january.items[0].day).padStart(2, "0")}`);
  assert.equal(row.amountYen, january.items[0].amount);
  assert.equal(row.url, "kucho-kosaihi.html#kosaihi-r07-01");
  assert.equal(row.source, january.document.url);
  // 年度ごとの合計が公式の月別表と合う
  for (const year of data.kucho.fiscalYears) {
    const sum = rows.filter(entry => entry.id.startsWith(`kucho-${year.id}-`)).reduce((total, entry) => total + entry.amountYen, 0);
    assert.equal(sum, year.periods.reduce((total, period) => total + period.amount, 0), year.id);
  }
});

test("議長交際費のダウンロードは公式の表の区分1行ずつで、件数・円額・備考を持つ", () => {
  const dataset = catalog.datasets.gichoKosaihi;
  assert.equal(dataset.label, "議長交際費");
  assert.deepEqual(plain(dataset.sources), ["gicho-kosaihi"]);
  const rows = plain(dataset.rows());
  const breakdown = data.gicho.fiscalYears.flatMap(year => year.periods.flatMap(period => period.breakdown));
  assert.equal(rows.length, breakdown.length);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  const row = rows.find(entry => entry.id === "gicho-r08-q2-儀礼");
  assert.equal(row.title, "儀礼");
  assert.equal(row.period, "令和8年度 7月〜9月");
  assert.equal(row.category, "儀礼");
  assert.equal(row.count, 2);
  assert.equal(row.amountYen, 47900);
  assert.equal(row.notes, "台東区議会議長死亡香典／台東区議会議長死亡生花代");
  assert.equal(row.url, "gicho-kosaihi.html#kosaihi-r08-q2");
  assert.match(row.source, /^https:\/\/gikai\.city\.shinagawa\.tokyo\.jp\/about\/role\/spending/);
  // 備考の無い区分は空欄（null）
  assert.equal(rows.find(entry => entry.id === "gicho-r08-q2-その他").notes, null);
});

/** 収録状況ページを最小の台帳で描画し、カードごとのHTMLを返す */
async function statusCards(kosaihi) {
  const civic = { loadYears: async () => {}, bills: () => [], loadScript: async () => {} };
  const requested = [];
  const page = createContext({
    URLSearchParams, location: { search: "", hostname: "localhost" },
    window: {
      SHINAGAWA_DB: { site: { years: [] }, years: {}, membersData: { members: [], updatedAt: null }, fiscalData: { fiscalYears: [], updatedAt: null } },
      SHINAGAWA_CIVIC: civic, SHINAGAWA_CIVIC_SOURCES: {},
      SHINAGAWA_CATALOG: { datasets: {}, dataset: () => null, load: async files => { requested.push(...files); } },
      SHINAGAWA_NEWS: { items: [], reports: [] }, SHINAGAWA_PETITIONS: { items: [] }, SHINAGAWA_GYOSEI: { fiscalYears: [] },
      SHINAGAWA_SEIMU: { fiscalYears: [] }, SHINAGAWA_SEIJISHIKIN: { organizations: [] }, SHINAGAWA_EVENTS: { events: [] },
      SHINAGAWA_PUBLIC_COMMENTS: { items: [{ fiscalYear: 2026 }], fetchedAt: null },
      SHINAGAWA_SHINATALK: { fetchedAt: null, items: [] },
      SHINAGAWA_KOSAIHI: kosaihi
    }
  });
  for (const path of ["civic-content.js", "civic-ui.js", "civic-services.js"]) run(page, path);
  const root = { innerHTML: "" };
  await page.window.SHINAGAWA_SERVICES.statusPage(root);
  return { requested, cards: root.innerHTML.split('<article class="civic-card">').slice(1) };
}

test("データ収録状況に、区長交際費と議長交際費を支出件数・対象年度・確認日つきで出す", async () => {
  const { requested, cards } = await statusCards(data);
  assert.ok(requested.includes("kucho-kosaihi") && requested.includes("gicho-kosaihi"), "交際費のデータを読み込む");
  const kucho = cards.find(card => card.includes("区長交際費"));
  const gicho = cards.find(card => card.includes("議長交際費"));
  const total = dataset => dataset.fiscalYears.flatMap(year => year.periods).reduce((sum, period) => sum + period.count, 0);
  assert.match(kucho, /<a href="kucho-kosaihi\.html">区長交際費<\/a>/);
  assert.ok(kucho.includes(`収録数 ${total(data.kucho).toLocaleString("ja-JP")}<`));
  assert.match(kucho, /支出件数（平成29〜令和8年度）/);
  assert.ok(kucho.includes(data.kucho.checkedAt));
  assert.match(gicho, /<a href="gicho-kosaihi\.html">議長交際費<\/a>/);
  assert.ok(gicho.includes(`収録数 ${total(data.gicho).toLocaleString("ja-JP")}<`));
  // 元号をまたぐときは両端に元号を書く（平成30年度〜令和2年度は未収録）
  assert.match(gicho, /支出件数（平成23〜令和8年度）/);
});

test("交際費のデータが空でも収録状況ページは描画できる", async () => {
  const empty = { fiscalYears: [], checkedAt: null };
  const { cards } = await statusCards({ kucho: empty, gicho: empty });
  assert.match(cards.find(card => card.includes("区長交際費")), /収録数 0</);
});
