(() => {
  "use strict";
  const db = window.SHINAGAWA_DB;
  const civic = window.SHINAGAWA_CIVIC;
  const { esc, link, list, sources, terms, select, input, filters, matches, review, showError } = window.SHINAGAWA_CIVIC_UI;
  const query = new URLSearchParams(location.search);

  /** @param {object[]} people @returns {Map<string,string>} */
  function nameIndex(people) {
    const names = new Map();
    const conflicts = new Set();
    for (const person of people) {
      for (const name of [person.name, ...(person.aliases || [])]) {
        const key = civic.normalize(name);
        if (names.has(key) && names.get(key) !== person.id) conflicts.add(key);
        names.set(key, person.id);
      }
    }
    conflicts.forEach(key => names.delete(key));
    return names;
  }

  /** 政治資金の欄。名簿の資料、無ければ生成した資料。どちらも無ければ、載せない理由を添える。
   * @param {object} member @param {{reports: Object<string, Array>, unfilled: Object<string, string>}} generated @returns {string} */
  function fundSection(member, generated) {
    const links = member.fundReports?.length ? member.fundReports : generated.reports[member.id] || [];
    if (links.length) return sources(links);
    const reason = generated.unfilled[member.id];
    return reason ? `<p>${esc(reason)}</p><p>${link("政治資金収支報告書の案内", "seijishikin.html")}</p>` : sources([]);
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function members(root) {
    // votes は会派別・議員別の表決（公式PDFから生成した data/votes.js）
    await Promise.all(["members", "former-members", "people", "speaker-members", "votes"].map(name => civic.loadScript("data/" + name + ".js")));
    // 現職の選挙・得票の履歴と、名簿に無い政治資金の資料（どちらも生成データ）。読めなくても議員ページは出す
    await Promise.all(["member-election-history", "member-fund-reports"].map(name => civic.loadScript("data/" + name + ".js").catch(console.warn)));
    const generatedHistory = db.memberElectionHistory || {};
    const generatedFunds = window.SHINAGAWA_MEMBER_FUND_REPORTS || { reports: {}, unfilled: {} };
    const roster = [...db.membersData.members, ...db.formerMembersData.members];
    const names = nameIndex(db.peopleData.people);
    const years = db.site.years.filter(year => year.available);
    const requestedMember = query.get("id");
    const requestedYear = query.get("year");
    const active = roster.find(member => member.id === requestedMember);
    const selectedYear = requestedYear === "all" || years.some(year => year.id === requestedYear)
      ? requestedYear : years[0].id;
    if (requestedMember && !active) {
      root.innerHTML = `<p>指定された議員は未収録です。</p><p>${link("議員の一覧", "giin-katsudo.html")}</p>`;
      return;
    }
    root.innerHTML = `<form class="civic-controls">${select("id", "議員", [["", "全員を比較"], ...roster.map(item => [item.id, item.name])], active?.id)}
      ${select("year", "暦年", [["all", "全収録年"], ...years.map(item => [item.id, item.label])], selectedYear)}<button>表示する</button></form>
      <p>代表・一般質問は、年別データに収録された質問者ごとの登壇記録を1件として数えます。委員会質疑は、既存の発言者別索引の件数です。</p>
      <div data-activity role="region" aria-label="活動と比較"></div>`;
    const form = root.querySelector("form");
    const content = root.querySelector("[data-activity]");
    let request = 0;
    const render = async () => {
      const current = ++request;
      const settings = filters(form);
      const member = roster.find(item => item.id === settings.get("id"));
      const year = settings.get("year");
      content.innerHTML = '<p role="status">質問履歴を読み込んでいます。</p>';
      try {
        await civic.loadYears(year === "all" ? undefined : [year]);
        if (current !== request) return;
        const rows = Object.values(db.years).filter(item => year === "all" || item.id === year)
          .sort((a, b) => years.findIndex(meta => meta.id === a.id) - years.findIndex(meta => meta.id === b.id))
          .flatMap(item => (item.questions || []).map(question => ({
            ...question, year: item.label, yearId: item.id, person: question.memberId || names.get(civic.normalize(question.member))
          })));
        const committees = person => Object.entries(db.memberQuestionIndex[person.id] || {}).filter(([id]) => year === "all" || id === year);
        if (!member) {
          const entries = roster.map(person => {
            const plenary = rows.filter(item => item.person === person.id).length;
            const committee = committees(person);
            const count = committee.reduce((sum, [, value]) => sum + value, 0);
            return `<tr><th scope="row">${link(person.name, "giin-katsudo.html?" + new URLSearchParams({ id: person.id, year }))}</th>
              <td>${plenary || "収録記録なし"}</td><td>${committee.length ? count : "収録記録なし"}</td></tr>`;
          }).join("");
          content.innerHTML = `<h2 id="member-comparison">収録された活動の比較</h2>
            <table class="civic-table" aria-labelledby="member-comparison">
              <thead><tr><th scope="col">議員</th><th scope="col">代表・一般質問</th><th scope="col">委員会質疑</th></tr></thead>
              <tbody>${entries}</tbody>
            </table>`;
          return;
        }
        const activities = rows.filter(item => item.person === member.id);
        const votes = window.SHINAGAWA_CIVIC_SOURCES;
        // 会期ごとに列順が違うので、表決1件ずつその会期の並び順で引く。表に載っていない会期は出さない
        const voteHistory = civic.bills()
          .filter(item => votes.votes[item.id] && (year === "all" || item.yearId === year))
          .map(item => ({ item, vote: votes.votes[item.id], code: civic.memberVote(votes.votes[item.id], member.id) }))
          .filter(entry => entry.code !== null);
        const voteNames = window.SHINAGAWA_LEGISLATION.voteNames;
        // 修正案と原案のように2回以上採決した議案は「修正案 反対・原案 反対」と段階ごとに並べる
        const voteRows = voteHistory.map(({ item, vote, code }) => link(item.title, civic.billUrl(item)) + "　" + (vote.stages
          ? vote.stages.map(stage => `${stage.stage} ${voteNames[civic.memberVote(stage, member.id)] || "不明"}`).join("・")
          : voteNames[code] || "不明"));
        const voteSourceList = [...new Set(voteHistory.map(entry => entry.vote.session))]
          .map(id => votes.voteSessions[id].source);
        const parties = [...new Set(activities.map(item => [item.year, item.party].filter(Boolean).join(" ")))];
        const rosterUrl = (db.formerMembersData.members.includes(member) ? "giin.html?view=former-ward" : "giin.html") + "#member-" + member.id;
        const lookup = "kensaku.html?" + new URLSearchParams({ q: member.name });
        content.innerHTML = `<article><h2>${esc(member.name)}</h2>
          ${terms([["名簿記載の会派", esc(member.party)], ["常任委員会", esc(member.standingCommittee)],
            ["特別委員会", esc(member.specialCommittee)], ["当選回数", esc(member.elections)]])}
          <p>${link("政治家名簿の詳細", rosterUrl)} ／ ${link("この議員をフォロー", "follow.html?" + new URLSearchParams({ kind: "議員", value: member.name }))}
          ${member.party ? " ／ " + link("会派をフォロー", "follow.html?" + new URLSearchParams({ kind: "会派", value: member.party.replace(/[（(].*$/, "") })) : ""}</p>
          <h3>選挙・得票</h3>${list((member.electionHistory || generatedHistory[member.id] || []).map(esc))}
          <p>${link("選挙アーカイブの得票履歴", "senkyo.html?" + new URLSearchParams({ person: member.id, q: member.name }))}</p>
          <h3>登壇時の資料にある会派表記</h3>${list(parties.map(esc))}
          <h3>代表・一般質問の履歴（収録 ${activities.length}件）</h3>
          ${list(activities.map(item => `${esc([item.year, item.date, item.party, item.kind].filter(Boolean).join(" ／ "))} ${link("会議の質問一覧", "kaigi.html?" + new URLSearchParams({ year: item.yearId, meeting: item.meetingId }) + "#questions-" + item.meetingId)}<br>${esc((item.topics || []).join("／"))}${sources(item.links)}`))}
          <h3>委員会質疑・暦年別</h3>
          ${list(committees(member).sort().reverse().map(([id, count]) => link(`${years.find(item => item.id === id)?.label || id}（${count}件）`, "kaigiroku.html?" + new URLSearchParams({ member: member.id, year: id }))))}
          <h3>政務活動費</h3>${sources(member.activityExpenses)}
          <h3>政治資金</h3>${fundSection(member, generatedFunds)}
          <h3>表決の履歴</h3>${list(voteRows)}
          ${voteRows.length ? sources(voteSourceList) : ""}
          <h3>請願・関連ニュース</h3><p>確認済みの関連データは未収録です。</p><p>${link("氏名で横断検索", lookup)}</p>
          ${review()}</article>`;
      } catch (error) {
        if (current === request) showError(content, error);
      }
    };
    form.addEventListener("submit", event => {
      event.preventDefault();
      const url = new URL(location.href);
      url.search = filters(form).toString();
      history.replaceState(null, "", url);
      render();
    });
    await render();
  }

  /** @param {HTMLElement} root @returns {Promise<void>} */
  async function areas(root) {
    await Promise.all(["chokai", "rekishi", "rekishi-places", "rekishi-areas", "news-items", "events"].map(name => civic.loadScript("data/" + name + ".js")));
    const regions = db.chokai.regions;
    const districts = db.rekishiAreas.items.map(item => [item.id.replace(/^ar-/, ""), item.name.replace(/地区$/, "")]);
    const selected = districts.some(([id]) => id === query.get("area")) ? query.get("area") : districts[0][0];
    root.innerHTML = `<form class="civic-controls">${select("area", "地区", districts, selected)}
      ${select("town", "町丁目", [["", "すべての町丁目"]])}<button>表示する</button></form><div data-area></div>`;
    const form = root.querySelector("form");
    const content = root.querySelector("[data-area]");
    // URLの町丁目は最初の表示にだけ使う（以後は「すべての町丁目」を選べるように）
    let initialTown = query.get("town");
    const render = () => {
      const id = form.elements.area.value;
      const district = districts.find(([entry]) => entry === id)[1];
      const areaRegions = regions.filter(region => region.name.startsWith(district));
      // 地区をまたぐ町丁目は主な地区にだけ通常表示し、ほかの地区では「一部」として分けて示す
      const { towns, partial } = civic.districtTowns(regions, district, window.SHINAGAWA_CIVIC_SOURCES?.areas?.townDistricts || {});
      const previous = initialTown ?? form.elements.town.value;
      initialTown = null;
      form.elements.town.replaceWith(Object.assign(document.createElement("select"), { name: "town" }));
      const townSelect = form.elements.town;
      for (const town of ["", ...towns]) townSelect.append(new Option(town || "すべての町丁目", town));
      if (partial.length) {
        const group = Object.assign(document.createElement("optgroup"), { label: "一部の番地だけこの地区" });
        for (const entry of partial) group.append(new Option(entry.town + "（一部）", entry.town));
        townSelect.append(group);
      }
      townSelect.value = [...towns, ...partial.map(entry => entry.town)].includes(previous) ? previous : "";
      const town = townSelect.value;
      const part = partial.find(entry => entry.town === town);
      const splitNote = part ? `<p class="civic-note">${esc(town)}の大部分は${esc(part.primary)}地区です。${esc(district)}地区に入るのは、町会の区域でいう ${esc(part.ranges.join("、"))} です。
        ${link(part.primary + "地区の" + town + "を見る", "watashi-no-chiiki.html?" + new URLSearchParams({ area: districts.find(([, name]) => name === part.primary)[0], town }))}</p>` : "";
      const keyword = town || district;
      const townName = town.replace(/[0-9０-９]+丁目$/, "");
      const historical = db.rekishiPlaces.items.filter(item => item.areas.includes(id) && (!town || civic.normalize(item.address).includes(civic.normalize(townName + town.match(/[0-9０-９]+/)?.[0]))));
      const articles = window.SHINAGAWA_NEWS.items.filter(item => town
        ? matches([item.locations], town) : item.locations?.some(location => towns.some(name => civic.normalize(name).startsWith(civic.normalize(location)) && civic.normalize(location).length > 1)));
      const upcoming = window.SHINAGAWA_EVENTS.events.filter(item => item.endDate >= civic.today()
        && (town ? matches([item.place, item.title], town) : towns.some(name => matches([item.place, item.title], name.replace(/[0-9０-９]+丁目$/, "")))));
      const textSearch = category => "kensaku.html?" + new URLSearchParams({ q: keyword, category });
      content.innerHTML = `<h2>${esc(town ? town + (part ? "（一部）" : "") : district + "地区")}</h2>${splitNote}<p>${link("地域をフォロー", "follow.html?" + new URLSearchParams({ kind: "地域", value: keyword }))}
        ／ ${link("町会区域マップ", "chokai-map.html")} ／ ${link("地区の歴史", "rekishi-chiiki.html#ar-" + id)}</p>
        <div class="civic-grid"><section class="civic-card"><h3>地域センター・町会</h3>
        ${areaRegions.map(region => [region, region.associations.filter(association => !town || association.areas.some(area => area.town === town))])
          .filter(([, associations]) => !town || associations.length)
          .map(([region, associations]) => `<p class="label-heading">${link(region.name, region.sourceUrl)}</p>${list(associations.map(association => esc(association.name)))}`).join("")}</section>
        <section class="civic-card"><h3>史跡・文化財</h3>${list(historical.map(item => esc(item.name) + (item.address ? "（" + esc(item.address) + "）" : "")))}<p>${link("歴史マップで探す", "rekishi-map.html")}</p></section>
        <section class="civic-card"><h3>地域ニュース（収録地名で照合）</h3>${list(articles.slice(0, 15).map(item => link(item.title, item.url)), "該当する収録ニュースはありません。")}<p>${link("区のニュース一覧", "https://shinagawakugiakidb.firebaseapp.com/news.html")}</p></section>
        <section class="civic-card"><h3>催し（件名・会場の地名による候補）</h3>${list(upcoming.slice(0, 15).map(item => link(item.title, item.url)), "該当する収録イベントはありません。")}<p>${link("カレンダーで探す", "events.html")}</p></section>
        <section class="civic-card"><h3>議会の議題・質疑</h3><p>${link("地名で議案・会議録を検索", textSearch("council"))} ／ ${link("地名で請願・陳情を検索", "seigan.html?" + new URLSearchParams({ q: keyword }))}</p></section></div>`;
    };
    form.addEventListener("submit", event => { event.preventDefault(); render(); });
    form.addEventListener("change", render);
    render();
  }

  window.SHINAGAWA_COMMUNITY = { members, areas };
})();
