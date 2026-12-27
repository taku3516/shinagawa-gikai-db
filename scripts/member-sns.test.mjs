// 現職区議のSNSリンク（data/members.js の sns）の形式を検査する。
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const context = { window: {} };
vm.runInNewContext(readFileSync(new URL("../data/members.js", import.meta.url), "utf8"), context);
const members = context.window.SHINAGAWA_DB.membersData.members;

// ボタンの並び順と、ラベルごとに許すホスト
const PLATFORMS = [
  ["X", ["x.com", "twitter.com"]],
  ["Instagram", ["www.instagram.com"]],
  ["Facebook", ["www.facebook.com"]],
  ["YouTube", ["www.youtube.com"]],
  ["LINE", ["lin.ee"]],
  ["TikTok", ["www.tiktok.com"]],
];
const ORDER = PLATFORMS.map(([label]) => label);

// 本人のものではないアカウント（選挙情報サイト・会派の共用アカウント）
const NOT_PERSONAL = /thesenkyo|UCpdtHm6VFP_Qc-IDIsyLh1A|jcp_sngwkugidan/;

test("SNSのリンクはラベルとホストが一致するhttpsのURLである", () => {
  for (const member of members) {
    for (const { label, url } of member.sns || []) {
      const hosts = new Map(PLATFORMS).get(label);
      assert.ok(hosts, `${member.name}: 未知のラベル ${label}`);
      const parsed = new URL(url);
      assert.equal(parsed.protocol, "https:", `${member.name}: ${url}`);
      assert.ok(hosts.includes(parsed.host), `${member.name}: ${label} なのに ${url}`);
      // 投稿や動画ではなく、アカウントそのものを指す
      assert.doesNotMatch(url, /\/(p|reel|status)\/(?![^/]*%)|\/watch\?|\/video\//, `${member.name}: ${url}`);
      assert.doesNotMatch(url, NOT_PERSONAL, `${member.name}: ${url}`);
    }
  }
});

test("SNSのボタンは全議員で同じ順に並び、URLが重複しない", () => {
  for (const member of members) {
    const labels = (member.sns || []).map((item) => item.label);
    const sorted = [...labels].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
    assert.deepEqual([...labels], [...sorted], `${member.name}: 並び順`);
  }
  const urls = members.flatMap((member) => (member.sns || []).map((item) => item.url.toLowerCase()));
  assert.equal(new Set(urls).size, urls.length);
});

test("議員ホームページは空欄か、サイト外を指す絶対URLである", () => {
  for (const member of members) {
    if (!member.websiteUrl) continue;
    assert.match(member.websiteUrl, /^https?:\/\//, `${member.name}: ${member.websiteUrl}`);
    assert.doesNotMatch(member.websiteUrl, /\/profile\/jump/, member.name);
  }
});
