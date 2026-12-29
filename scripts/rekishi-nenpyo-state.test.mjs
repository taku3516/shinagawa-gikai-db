import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import "../rekishi-map-links.js";
import "../rekishi-nenpyo-state.js";

const { readFilters, filterSearch, isFiltering, openEraIds, defaultOpenEras } = globalThis.RekishiNenpyo;
const valid = { areas:["oi"], categories:["transport"], eras:["meiji", "kinsei"], certainties:["fact"] };
const none = { q:"", area:"", category:"", era:"", certainty:"" };

test("年表の絞り込み条件はURLに往復できる", () => {
  const filters = { q:"東海道", area:"oi", category:"transport", era:"meiji", certainty:"fact" };
  assert.deepEqual(readFilters(filterSearch(filters), valid), filters);
  assert.equal(filterSearch(none), "");
});

test("URLの知らない値は捨てて「すべて」に戻す", () => {
  assert.deepEqual(readFilters("?era=xxx&cert=yyy&area=zzz", valid), none);
});

test("どれか1つでも条件があれば絞り込み中とみなす", () => {
  assert.equal(isFiltering(none), false);
  assert.equal(isFiltering({ ...none, certainty:"fact" }), true);
});

test("絞り込み中は該当する時代をすべて開き、無ければ既定の時代だけを開く", () => {
  assert.deepEqual([...openEraIds(["kinsei", "meiji"], true)], ["kinsei", "meiji"]);
  assert.deepEqual([...openEraIds(["kinsei", "meiji"], false)], defaultOpenEras(["kinsei", "meiji"]));
});

test("地区別ページの「すべてを見る」は地区の絞り込みを引き継ぐ", async () => {
  const html = await readFile(new URL("../rekishi-chiiki.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /<p class="more"><a href="rekishi-(?:map|nenpyo)\.html">/);
});
