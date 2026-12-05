// The route game: get from one country to another over land. You start in the first one and may
// only name a country that borders it or one you've already named; any other is a wrong guess
// and nothing is marked. You're there once your route borders the second one.
// Travel is by the parts of countries (world/borders.js): an answer takes you into the parts of
// that country that touch your route, and only those are coloured. Name Russia from Poland and
// you're in Kaliningrad; once your route reaches the mainland (via Belarus, say), name Russia
// again to go on. That counts as another country.
// The best score names no more countries than the shortest route needs, with no wrong guesses.
// A neighbour that leads nowhere isn't wrong, it just costs a country.
// It's the map game in list mode (quiz-core.js + map-quiz.js) with its own goal. A page sets QUIZ
// (key, answers: every country, label, prompt, list: true, and `blank` to keep borders hidden) plus
//   route  { from, to }: country ids (BORDERS is world/borders.js, made by tools/world-map.mjs)
// then loads world/borders.js, this file, quiz-core.js and map-quiz.js. The two ends show from the
// start, and the map opens on them. Show answers fills in one shortest route.
// After a wrong guess, a hint (quiz-core's QUIZ.hint) gives the first letter, in the player's
// language, of the best next country from where the route is now, detours and all.

const ROUTE = QUIZ.route;
const countryOf = (part) => part.split("#")[0];
const partsOf = (id) => Object.keys(BORDERS).filter((p) => countryOf(p) === id);
// Every part's steps from the `starts` parts, over land, into parts that `ok` lets in (all if unset).
function steps(starts, ok) {
  const d = {}, queue = [...starts];
  for (const p of starts) d[p] = 0;
  while (queue.length) {
    const a = queue.shift();
    for (const b of BORDERS[a] || []) {
      if (b in d || (ok && !ok(b))) continue;
      d[b] = d[a] + 1;
      queue.push(b);
    }
  }
  return d;
}
// The parts your route has reached: the start's, then for each answer in turn, the parts of that
// country that touched the route at the time.
let reachedFor = null, reachedParts = [];
const reached = () => {
  const key = state.found.join();
  if (key === reachedFor) return reachedParts;
  const r = new Set(partsOf(ROUTE.from));
  for (const id of state.found) {
    const enter = partsOf(id).filter((p) => !r.has(p) && BORDERS[p].some((q) => r.has(q)));
    for (const p of enter) r.add(p);
  }
  reachedFor = key; reachedParts = [...r];
  return reachedParts;
};
// The parts of `id` an answer would take you into now (none for the two ends).
const enters = (id) => {
  if (id === ROUTE.from || id === ROUTE.to) return [];
  const r = reached();
  return partsOf(id).filter((p) => !r.includes(p) && BORDERS[p].some((q) => r.includes(q)));
};
const borders = (parts, id) => parts.some((p) => BORDERS[p].some((q) => countryOf(q) === id));

const FROM = steps(partsOf(ROUTE.from)), TO = steps(partsOf(ROUTE.to));
const D = Math.min(...partsOf(ROUTE.to).map((p) => FROM[p] ?? Infinity));
const MIN = D - 1; // countries between the two on the shortest route
// The parts on some shortest route, and one such route to show at the end.
const BEST_PARTS = Object.keys(FROM).filter((p) => FROM[p] + (TO[p] ?? Infinity) === D);
const BEST = [];
for (let p = BEST_PARTS.find((q) => FROM[q] === 0); FROM[p] < D - 1;) {
  p = BORDERS[p].find((q) => FROM[q] === FROM[p] + 1 && BEST_PARTS.includes(q));
  BEST.push(countryOf(p));
}

// The best country to name next: one taking you into a part nearest the goal. Of several, the one
// on Show answers' route if any, else the first by id, so a reload never changes the hint.
function bestNext() {
  let best = null, bestD = Infinity;
  for (const id of Object.keys(QUIZ.answers).sort()) {
    const d = Math.min(...enters(id).map((p) => TO[p] ?? Infinity));
    if (d < bestD || (d === bestD && BEST.includes(id) && !BEST.includes(best))) { best = id; bestD = d; }
  }
  return best;
}

const countries = (n) => n === 1 ? t("1 country", "1 land", "1个国家", "1か国", "دولة واحدة") : t(`${n} countries`, `${n} lande`, `${n}个国家`, `${n}か国`, `${n} دول`);

Object.assign(QUIZ, {
  given: [ROUTE.from, ROUTE.to],
  focus: [ROUTE.from, ROUTE.to],
  done: () => borders(reached(), ROUTE.to),
  // Only a country with a part next to your route that you aren't in yet; a country you've
  // named counts again when it takes you into a new part (mainland Russia after Kaliningrad).
  allowed: (id) => enters(id).length > 0,
  again: (id) => enters(id).length > 0,
  partOn: (part) => reached().includes(part),
  notAllowed: (id) => t(`${QUIZ.label(id)} doesn't border your route`, `${QUIZ.label(id)} grænser ikke op til din rute`,
    `${QUIZ.label(id)}与你的路线不接壤`, `${QUIZ.label(id)}はあなたのルートと接していません`, `${QUIZ.label(id)} لا تجاور طريقك`),
  // A country whose main part you haven't reached (Kaliningrad but not the rest of Russia) says so.
  // A far-off piece (French Guiana) doesn't matter.
  okText: (id) => {
    return !(id in BORDERS) || reached().includes(id) ? QUIZ.label(id)
      : t(`${QUIZ.label(id)}, only the part next to your route`, `${QUIZ.label(id)}, kun den del, der grænser op til din rute`,
        `${QUIZ.label(id)}，仅与你路线相邻的部分`, `${QUIZ.label(id)}（ルートに接する部分のみ）`, `${QUIZ.label(id)}، الجزء المجاور لطريقك فقط`);
  },
  counter: () => t(`${state.found.length} named`, `${state.found.length} nævnt`, `已说出${state.found.length}个`, `${state.found.length}か国`, `${state.found.length} مُسمّاة`),
  reveal: (id) => !QUIZ.done() && BEST.includes(id), // once you're there, your own route stands
  hint: () => {
    const id = bestNext(), letter = [...QUIZ.label(id).replace(/^ال(?=\S{2})/, "")][0].toUpperCase(); // Arabic: after "al-"
    return t(`Hint: a country starting with ${letter}`, `Hint: et land, der starter med ${letter}`,
      `提示：一个以“${letter}”开头的国家`, `ヒント：「${letter}」で始まる国`, `تلميح: دولة تبدأ بحرف ${letter}`);
  },
  result: () => {
    const won = QUIZ.done(), n = state.found.length, perfect = won && n === MIN && !state.wrong;
    return {
      won,
      title: perfect ? t("The shortest route, no mistakes!", "Den korteste rute, uden fejl!", "最短路线，零失误！", "最短ルート、ミスなし！", "أقصر طريق، بلا أخطاء!")
        : won && n <= MIN ? t("The shortest route!", "Den korteste rute!", "最短路线！", "最短ルート！", "أقصر طريق!")
        : won ? t("You got there!", "Du nåede frem!", "你到达了！", "到着しました！", "وصلت!")
        : t("You didn't get there", "Du nåede ikke frem", "你没有到达", "到着できませんでした", "لم تصل"),
      // The end screen: the route in a few words, then the time, and mistakes and hints if any
      // (a perfect title has said there were none).
      lines: [
        won && n <= MIN ? t(`${countries(n)}, the fewest possible`, `${countries(n)}, det færrest mulige`,
          `${countries(n)}，已是最少`, `${countries(n)}（最少）`, `${countries(n)}، أقل عدد ممكن`)
        : won ? t(`${countries(n)}, ${n - MIN} more than the shortest`, `${countries(n)}, ${n - MIN} flere end den korteste`,
          `${countries(n)}，比最短路线多${n - MIN}个`, `${countries(n)}、最短より${n - MIN}か国多い`, `${countries(n)}، بزيادة ${n - MIN} عن الأقصر`)
        : t(`${countries(n)} named, the shortest needs ${MIN}`, `${countries(n)} nævnt, den korteste kræver ${MIN}`,
          `说出了${countries(n)}，最短路线需要${MIN}个`, `${countries(n)}を回答、最短は${MIN}か国`, `سمّيت ${countries(n)}، والأقصر يحتاج ${MIN}`),
        state.wrong ? `${duration()} · ${mistakes()}` : duration(),
      ],
      // In words, one line for the route and one for the rest, e.g.
      //   ✅ 15 countries, 7 more than the shortest (8)
      //   ❌ 16 wrong · 💡 1 hint · ⏱ 4 min 20 s
      shareLines: [
        perfect ? "🏆 " + t(`Shortest route: ${countries(n)}, no mistakes`, `Korteste rute: ${countries(n)}, ingen fejl`,
          `最短路线：${countries(n)}，零失误`, `最短ルート：${countries(n)}、ミスなし`, `أقصر طريق: ${countries(n)}، بلا أخطاء`)
        : won && n <= MIN ? "✅ " + t(`Shortest route: ${countries(n)}`, `Korteste rute: ${countries(n)}`,
          `最短路线：${countries(n)}`, `最短ルート：${countries(n)}`, `أقصر طريق: ${countries(n)}`)
        : won ? "✅ " + t(`${countries(n)}, ${n - MIN} more than the shortest (${MIN})`, `${countries(n)}, ${n - MIN} flere end den korteste (${MIN})`,
          `${countries(n)}，比最短路线（${MIN}个）多${n - MIN}个`, `${countries(n)}、最短（${MIN}か国）より${n - MIN}か国多い`, `${countries(n)}، بزيادة ${n - MIN} عن الأقصر (${MIN})`)
        : "🛑 " + t(`Didn't get there: ${countries(n)} named, the shortest needs ${MIN}`,
          `Nåede ikke frem: ${countries(n)} nævnt, den korteste kræver ${MIN}`,
          `没有到达：说出了${countries(n)}，最短路线需要${MIN}个`, `到着できず：${countries(n)}を回答、最短は${MIN}か国`, `لم تصل: سمّيت ${countries(n)}، والأقصر يحتاج ${MIN}`),
        [`❌ ${t(`${state.wrong || 0} wrong`, `${state.wrong || 0} forkerte`, `错${state.wrong || 0}次`, `ミス${state.wrong || 0}回`, `${state.wrong || 0} خاطئة`)}`,
          ...(state.hints ? [`💡 ${state.hints === 1 ? t("1 hint", "1 hint", "提示1次", "ヒント1回", "تلميح واحد")
            : t(`${state.hints} hints`, `${state.hints} hints`, `提示${state.hints}次`, `ヒント${state.hints}回`, `${state.hints} تلميحات`)}`] : []),
          `⏱ ${duration()}`].join(" · "),
      ],
    };
  },
});
