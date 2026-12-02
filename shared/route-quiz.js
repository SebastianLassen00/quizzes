// The route game: get from one country to another over land. You start in the first one and may
// only name a country that borders it or one you've already named; any other is a wrong guess
// and nothing is marked. You're there once a country you've named borders the second one.
// The best score names no more countries than the shortest route needs, with no wrong guesses.
// A neighbour that leads nowhere isn't wrong, it just costs a country.
// It's the map game in list mode (quiz-core.js + map-quiz.js) with its own goal. A page sets QUIZ
// (key, answers: every country, label, prompt, list: true, and `blank` to keep borders hidden) plus
//   route  { from, to }: ids in BORDERS (world/borders.js, made by tools/world-map.mjs)
// then loads world/borders.js, this file, quiz-core.js and map-quiz.js. The two ends show from the
// start, and the map opens on them. Show answers fills in one shortest route.

const ROUTE = QUIZ.route;
// Every country's steps from `start`, over land, through `allowed` ones only (all of them if unset).
function steps(start, allowed) {
  const d = { [start]: 0 }, queue = [start];
  while (queue.length) {
    const a = queue.shift();
    for (const b of BORDERS[a] || []) {
      if (b in d || (allowed && !allowed.has(b))) continue;
      d[b] = d[a] + 1;
      queue.push(b);
    }
  }
  return d;
}
const FROM = steps(ROUTE.from), TO = steps(ROUTE.to);
const MIN = FROM[ROUTE.to] - 1; // countries between the two on the shortest route
// The countries on some shortest route, and one such route to show at the end.
const ON_BEST = new Set(Object.keys(FROM).filter((id) => FROM[id] + (TO[id] ?? Infinity) === MIN + 1));
const BEST = [];
for (let id = ROUTE.from; id !== ROUTE.to;) {
  id = BORDERS[id].find((b) => ON_BEST.has(b) && FROM[b] === FROM[id] + 1);
  if (id !== ROUTE.to) BEST.push(id);
}

Object.assign(QUIZ, {
  given: [ROUTE.from, ROUTE.to],
  focus: [ROUTE.from, ROUTE.to],
  done: () => ROUTE.to in steps(ROUTE.from, new Set([ROUTE.from, ROUTE.to, ...state.found])),
  // Only a neighbour of the route so far (the start and every country named).
  allowed: (id) => [ROUTE.from, ...state.found].some((c) => (BORDERS[c] || []).includes(id)),
  notAllowed: (id) => t(`${QUIZ.label(id)} doesn't border your route`, `${QUIZ.label(id)} grænser ikke op til din rute`,
    `${QUIZ.label(id)}与你的路线不接壤`, `${QUIZ.label(id)}はあなたのルートと接していません`),
  counter: () => t(`${state.found.length} named`, `${state.found.length} nævnt`, `已说出${state.found.length}个`, `${state.found.length}か国`),
  reveal: (id) => BEST.includes(id),
  result: () => {
    const won = QUIZ.done(), n = state.found.length, perfect = won && n === MIN && !state.wrong;
    return {
      won,
      title: perfect ? t("The shortest route, no mistakes!", "Den korteste rute, uden fejl!", "最短路线，零失误！", "最短ルート、ミスなし！")
        : won ? t("You got there!", "Du nåede frem!", "你到达了！", "到着しました！")
        : t("You didn't get there", "Du nåede ikke frem", "你没有到达", "到着できませんでした"),
      line: n === 1 ? t(`1 country named, the shortest route needs ${MIN}`, `1 land nævnt, den korteste rute kræver ${MIN}`,
        `说出了1个国家，最短路线需要${MIN}个`, `1か国を回答、最短ルートは${MIN}か国`)
        : t(`${n} countries named, the shortest route needs ${MIN}`, `${n} lande nævnt, den korteste rute kræver ${MIN}`,
        `说出了${n}个国家，最短路线需要${MIN}个`, `${n}か国を回答、最短ルートは${MIN}か国`),
      share: [
        `${perfect ? "🏆" : won ? "✅" : "🛑"} ${n} (${t("shortest", "korteste", "最短", "最短")} ${MIN})`,
        // One square per country named, in order: on a shortest route or not.
        state.found.map((id) => (ON_BEST.has(id) ? "🟩" : "🟧")).join("") || "⬜",
      ],
    };
  },
});
