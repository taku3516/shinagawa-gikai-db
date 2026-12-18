import test from "node:test";
import assert from "node:assert/strict";
import "../kochizu-state.js";

const { readView, shareUrl, historical, photos, terrains, clip, townStem, rangeLabel, partsTag } = globalThis.KochizuState;
test("共有リンクを別端末で開いても位置と比較条件を復元する", () => {
  const state = { lat:35.615, lng:139.74, zoom:16, era:"meiji", base:"std", mode:"split",
    opacity:45, split:35, area:"oi", places:true, terrain:"swale", admin:"kokudo-20230101", towns:true };
  const url = new URL(shareUrl("file:///tmp/rekishi-kochizu.html", state));
  assert.equal(url.origin, "https://taku3516.github.io");
  assert.deepEqual(readView(url.search, ["meiji"], ["std"], ["oi"], ["kokudo-20230101"]), state);
});
test("不正な位置や選択値は初期値に戻る", () => {
  const parse = (q) => readView(q, ["ort_riku10"], ["pale"], []);
  assert.deepEqual(parse("?lat=&lng=999&zoom=99&era=invalid&split=-1"), parse(""));
});
test("今昔マップの地形図は明治から昭和40年代まで、南西原点のタイルで並ぶ", () => {
  const folders = historical.map((map) => map.url.match(/tokyo50\/([^/]+)\/\{z\}\/\{x\}\/\{-y\}\.png$/)?.[1]);
  assert.deepEqual(folders, ["2man", "00", "01", "02", "03"]);
});
test("資料の ID は地形図・空中写真を通して重ならず、どれも出典を示せる", () => {
  const all = [...historical, ...photos];
  assert.equal(new Set(all.map((x) => x.id)).size, all.length);
  for (const source of all) assert.ok(source.label && source.maxNativeZoom >= 16, source.id);
  for (const photo of photos) assert.match(photo.ext, /^(png|jpg)$/, photo.id);
});
test("地形の重ね合わせは地理院タイルだけで、既定は何も重ねない", () => {
  assert.deepEqual(terrains.map((x) => x.id), ["swale", "hillshademap"]);
  for (const layer of terrains) {
    assert.match(layer.url, /^https:\/\/cyberjapandata\.gsi\.go\.jp\/xyz\/[a-z]+\/\{z\}\/\{x\}\/\{y\}\.png$/);
    assert.ok(layer.opacity > 0 && layer.opacity <= 1);
  }
  assert.equal(readView("", ["meiji"], ["std"], []).terrain, "");
  assert.equal(readView("?terrain=swale", ["meiji"], ["std"], []).terrain, "swale");
  assert.equal(readView("?terrain=bogus", ["meiji"], ["std"], []).terrain, "");
});
test("パン後も地図の表示幅に対し指定の割合だけ左側を切り出す", () => {
  assert.equal(clip({x:-120,y:20},{x:800,y:400},25), "polygon(-120px 20px, 80px 20px, 80px 420px, -120px 420px)");
});

test("区域の変遷は、何も重ねない・町丁も重ねないが初期値で、知らない値も初期値に戻る", () => {
  const view = readView("", ["meiji"], ["std"], [], ["hensen-19321231"]);
  assert.equal(view.admin, "");
  assert.equal(view.towns, false);
  assert.equal(readView("?admin=hensen-19321231", ["meiji"], ["std"], [], ["hensen-19321231"]).admin, "hensen-19321231");
  assert.equal(readView("?admin=bogus", ["meiji"], ["std"], [], ["hensen-19321231"]).admin, "");
  // 境界データを読み込めていない（選択肢が空）ときは、リンクに値があっても選ばない
  assert.equal(readView("?admin=hensen-19321231", ["meiji"], ["std"], []).admin, "");
  assert.equal(readView("?towns=1", ["meiji"], ["std"], []).towns, true);
  assert.equal(readView("?towns=yes", ["meiji"], ["std"], []).towns, false);
});
test("町丁名から丁目を除くと、地名の由来の現町名と同じ形になる", () => {
  assert.equal(townStem("大井一丁目"), "大井");
  assert.equal(townStem("東五反田二丁目"), "東五反田");
  assert.equal(townStem("八潮五丁目"), "八潮");
  assert.equal(townStem("小山十二丁目"), "小山");
  assert.equal(townStem("勝島"), "勝島");
});
test("期間の表示は、同じ日なら1日だけ、続くなら始まりと終わりを並べる", () => {
  assert.equal(rangeLabel("1950-10-01", "1950-10-01"), "1950年10月1日");
  assert.equal(rangeLabel("1932-12-31", "1942-12-31"), "1932年12月31日〜1942年12月31日");
});
test("選択肢の末尾の目印は、品川区だけなら無く、荏原区が付けば並べ、町村なら「旧町村」", () => {
  assert.equal(partsTag(["品川区"]), "");
  assert.equal(partsTag(["品川区", "荏原区"]), "（品川区・荏原区）");
  assert.equal(partsTag(["品川町", "大井町", "大崎町", "平塚村"]), "（旧町村）");
});
