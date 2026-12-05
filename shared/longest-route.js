// The longest-route game: get from one country to another over land by the LONGEST route you can.
// You stand in one country at a time (a marker shows which) and may only name a country that
// borders it; you can't go back to a country you've been to. Name the goal when you're next to it
// to finish. You lose when you're stuck: when the goal can't be reached any more without going
// back (that includes having no way on at all).
// Travel is by the parts of countries (world/borders.js), as in shared/route-quiz.js: name Russia
// from Poland and you're in Kaliningrad; mainland Russia is another part you may still visit.
// It's the map game in list mode (quiz-core.js + map-quiz.js) with its own goal, played as a daily
// quiz (daily/days.js, `longest`). A page sets QUIZ (key, answers: every country, label, prompt,
// list: true) plus
//   longest  { from, to, best: [parts], proven }: country ids, the longest route known between
//            them (the parts in between), shown by Show answers, and whether a full search proved
//            that none is longer (if not, the texts say "the longest we know of", and a player
//            who beats it is told so)
// then loads world/borders.js, this file, quiz-core.js and map-quiz.js, plus longest-route.css.
// Finding `best`: a search over world/borders.js for the longest simple path, which only goes into
// the parts on the way to the goal (the biconnected blocks between, as usable() below does).

const LONG = QUIZ.longest;
const countryOf = (part) => part.split("#")[0];
const partsOf = (id) => Object.keys(BORDERS).filter((p) => countryOf(p) === id);
const GOAL = new Set(partsOf(LONG.to));
const BEST_IDS = new Set(LONG.best.map(countryOf));

// The route so far as parts, from the start: each answer takes you into the part of that country
// next to where you stand (the first such, if a country had two).
let walkFor = null, walkParts = [];
function walk() {
  const key = state.found.join();
  if (key === walkFor) return walkParts;
  const parts = [LONG.from];
  for (const id of state.found) {
    const cur = parts[parts.length - 1];
    const next = partsOf(id).find((p) => !parts.includes(p) && BORDERS[cur].includes(p));
    if (next) parts.push(next);
  }
  walkFor = key; walkParts = parts;
  return parts;
}
const here = () => walk()[walk().length - 1];
const arrived = () => GOAL.has(here());
// The part of `id` you'd go into from where you stand, if you may.
const into = (id) => {
  const parts = walk(), cur = parts[parts.length - 1];
  return partsOf(id).find((p) => !parts.includes(p) && BORDERS[cur].includes(p));
};
// Whether the goal can still be reached from where you stand without going back.
function canReach() {
  const parts = walk(), seen = new Set(parts), queue = [parts[parts.length - 1]];
  while (queue.length) {
    for (const p of BORDERS[queue.shift()] || []) {
      if (GOAL.has(p)) return true;
      if (!seen.has(p)) { seen.add(p); queue.push(p); }
    }
  }
  return false;
}
const stuck = () => !arrived() && !canReach();
// Countries named on the way, the goal not counted.
const named = () => walk().length - 1 - (arrived() ? 1 : 0);
// Arabic counts: 1 and 2 have their own forms, 3 to 10 take the plural, 11 and up the singular.
const countries = (n) => n === 1 ? t("1 country", "1 land", "1个国家", "1か国", "دولة واحدة")
  : t(`${n} countries`, `${n} lande`, `${n}个国家`, `${n}か国`, n === 2 ? "دولتان" : n <= 10 ? `${n} دول` : `${n} دولة`);
const BEST = LONG.best.length;

// The marker on the country you stand in: a dot on its largest piece of land (a country's shape
// holds all its islands, however far: the Netherlands' reach the Caribbean), at the point inside
// it nearest the middle of that piece's box, and never in a hole (Lesotho in South Africa). The
// same size on screen at any zoom.
const markerAt = {};
// A ring's area, from the numbers of its path ("M x,y L x,y ... Z", as the map tools write them).
function ringArea(d) {
  const n = d.match(/-?[\d.]+/g).map(Number);
  let a = 0;
  for (let i = 0; i + 3 < n.length; i += 2) a += n[i] * n[i + 3] - n[i + 2] * n[i + 1];
  return Math.abs(a + n[n.length - 2] * n[1] - n[0] * n[n.length - 1]) / 2;
}
function markerPoint(part) {
  if (markerAt[part]) return markerAt[part];
  const el = (partShapes[part] && partShapes[part].el) || document.querySelector(`#countries path.c[data-id="${countryOf(part)}"]:not(.part)`);
  const rings = el.getAttribute("d").split(/(?=M)/);
  const main = rings.reduce((x, y) => (ringArea(y) > ringArea(x) ? y : x));
  const land = document.createElementNS("http://www.w3.org/2000/svg", "path");
  land.setAttribute("d", main); land.setAttribute("visibility", "hidden");
  $("dots").append(land);
  const b = land.getBBox();
  const x0 = Math.max(b.x, 0), x1 = Math.min(b.x + b.width, MAP.w), y0 = Math.max(b.y, 0), y1 = Math.min(b.y + b.height, MAP.h);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, N = 32;
  let best = null, bestD = Infinity;
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const pt = new DOMPoint(x0 + (x1 - x0) * i / N, y0 + (y1 - y0) * j / N);
    if (!land.isPointInFill(pt) || !el.isPointInFill(pt)) continue;
    const d = Math.hypot(pt.x - cx, pt.y - cy);
    if (d < bestD) { bestD = d; best = [pt.x, pt.y]; }
  }
  land.remove();
  return (markerAt[part] = best || main.match(/-?[\d.]+/g).slice(0, 2).map(Number)); // a sliver: its first point
}
let marker = null, markerPart = null;
function placeMarker() {
  if (!marker) {
    marker = document.createElementNS("http://www.w3.org/2000/svg", "g");
    marker.id = "marker";
    marker.innerHTML = `<circle class="ring"></circle><circle class="pin"></circle>`;
    $("dots").append(marker);
    // Keep its size on screen while the map zooms (map-quiz.js sizes its dots the same way).
    const size = () => {
      const k = 1 / svg.getScreenCTM().a;
      marker.querySelector(".pin").setAttribute("r", 7 * k);
      marker.querySelector(".ring").setAttribute("r", 14 * k);
      requestAnimationFrame(size);
    };
    size();
  }
  const part = here();
  const [x, y] = markerPoint(part);
  for (const c of marker.children) { c.setAttribute("cx", x); c.setAttribute("cy", y); }
  // A step: glide the marker into view, keeping the zoom (map-quiz.js's centerOn, aimed at the
  // marker: for Kaliningrad that's Kaliningrad, not the middle of Russia).
  if (markerPart && markerPart !== part) { centres[countryOf(part)] = [x, y]; centerOn(countryOf(part)); }
  markerPart = part;
}
let markerQueued = false;

// ---------- hints ----------
// After a wrong guess (quiz-core's QUIZ.hint), the first letter of a good next country: while
// your route is still the start of the longest one known, its next country; else the first step
// of the longest route a short search finds from where you stand. That search only goes where
// the goal can still be reached, so a hint never leads into a dead end, and it counts steps, not
// time, so the hint is the same on every device and after a reload.
const GOAL_NODE = "@goal";
const ADJ = {};
for (const [a, bs] of Object.entries(BORDERS)) {
  const A = GOAL.has(a) ? GOAL_NODE : a;
  ADJ[A] ??= new Set();
  for (const b of bs) {
    const B = GOAL.has(b) ? GOAL_NODE : b;
    if (A !== B) { ADJ[A].add(B); (ADJ[B] ??= new Set()).add(A); }
  }
}
for (const a in ADJ) ADJ[a] = [...ADJ[a]].sort();
// The parts a route from `a` to the goal can still use, `visited` aside, or null if there's none:
// only those in the biconnected blocks on the way from `a` to the goal (any other part is a dead
// end you'd have to come back out of).
function usable(a, visited) {
  const ok = (x) => x === a || !visited.has(x);
  const disc = new Map([[a, 0]]), low = new Map([[a, 0]]), parent = new Map(), edges = [], blocks = [];
  let time = 1;
  const stack = [[a, ADJ[a].filter(ok), 0]];
  while (stack.length) {
    const top = stack[stack.length - 1], [u, nbrs] = top;
    if (top[2] < nbrs.length) {
      const v = nbrs[top[2]++];
      if (!disc.has(v)) {
        parent.set(v, u); disc.set(v, time); low.set(v, time); time++;
        edges.push([u, v]);
        stack.push([v, ADJ[v].filter(ok), 0]);
      } else if (v !== parent.get(u) && disc.get(v) < disc.get(u)) {
        low.set(u, Math.min(low.get(u), disc.get(v)));
        edges.push([u, v]);
      }
    } else {
      stack.pop();
      const p = parent.get(u);
      if (p === undefined) continue;
      low.set(p, Math.min(low.get(p), low.get(u)));
      if (low.get(u) >= disc.get(p)) {
        const block = new Set();
        for (;;) { const [x, y] = edges.pop(); block.add(x); block.add(y); if (x === p && y === u) break; }
        blocks.push(block);
      }
    }
  }
  if (!disc.has(GOAL_NODE)) return null;
  const blocksOf = new Map();
  blocks.forEach((b, i) => { for (const x of b) { if (!blocksOf.has(x)) blocksOf.set(x, []); blocksOf.get(x).push(i); } });
  const prev = new Map(), queue = [];
  for (const i of blocksOf.get(a) || []) { prev.set(i, -1); queue.push(i); }
  let end = -1;
  while (queue.length) {
    const i = queue.shift();
    if (blocks[i].has(GOAL_NODE)) { end = i; break; }
    for (const x of blocks[i]) for (const j of blocksOf.get(x)) if (!prev.has(j)) { prev.set(j, i); queue.push(j); }
  }
  const use = new Set();
  for (let i = end; i !== -1; i = prev.get(i)) for (const x of blocks[i]) use.add(x);
  return use;
}
// The longest route from where you stand to the goal that `steps` steps of searching find.
function longestFromHere(steps) {
  const parts = walk(), visited = new Set(parts), path = [];
  let best = null, left = steps;
  const dfs = (a, root) => {
    if (left-- <= 0) return;
    if (ADJ[a].includes(GOAL_NODE) && (!best || path.length > best.length)) best = [...path];
    const use = usable(a, visited);
    if (!use || (best && path.length + use.size - 2 <= best.length)) return;
    let next = ADJ[a].filter((y) => y !== GOAL_NODE && !visited.has(y) && use.has(y));
    // From where you stand, try the steps that leave the most room first.
    if (root) {
      const room = (y) => { visited.add(y); const u = usable(y, visited); visited.delete(y); return u ? u.size : -1; };
      const r = Object.fromEntries(next.map((y) => [y, room(y)]));
      next = next.filter((y) => r[y] >= 0).sort((x, y) => r[y] - r[x] || (x < y ? -1 : 1));
    }
    for (const y of next) {
      visited.add(y); path.push(y);
      dfs(y, false);
      path.pop(); visited.delete(y);
    }
  };
  dfs(parts[parts.length - 1], true);
  return best;
}
let hintFor = null, hintId = null;
function hintCountry() {
  const key = state.found.join();
  if (key === hintFor) return hintId;
  const done = walk().slice(1);
  if (done.every((p, i) => p === LONG.best[i])) hintId = done.length < BEST ? countryOf(LONG.best[done.length]) : LONG.to;
  else {
    const route = longestFromHere(8000);
    hintId = route && route.length ? countryOf(route[0]) : LONG.to;
  }
  hintFor = key;
  return hintId;
}

Object.assign(QUIZ, {
  given: [LONG.from, LONG.to],
  focus: [LONG.from, LONG.to],
  done: () => arrived() || stuck(),
  // Any country may be typed (one you've been to too, to say why it doesn't count).
  again: () => true,
  allowed: (id) => !!into(id) && (id !== LONG.from),
  partOn: (part) => {
    // Called for every part on each repaint: move the marker once the repaint is over.
    if (!markerQueued) { markerQueued = true; queueMicrotask(() => { markerQueued = false; placeMarker(); }); }
    return walk().includes(part) && part !== LONG.from && !GOAL.has(part);
  },
  notAllowed: (id) => {
    const cur = here(), next = partsOf(id).filter((p) => BORDERS[cur].includes(p));
    return next.length
      ? t(`No going back: you've been to ${QUIZ.label(id)}`, `Ingen vej tilbage: du har været i ${QUIZ.label(id)}`,
        `不能回头：你已经去过${QUIZ.label(id)}`, `後戻りはできません：${QUIZ.label(id)}には行きました`, `لا عودة: لقد زرت ${QUIZ.label(id)}`)
      : t(`${QUIZ.label(id)} doesn't border ${QUIZ.label(countryOf(cur))}`, `${QUIZ.label(id)} grænser ikke op til ${QUIZ.label(countryOf(cur))}`,
        `${QUIZ.label(id)}与${QUIZ.label(countryOf(cur))}不接壤`, `${QUIZ.label(id)}は${QUIZ.label(countryOf(cur))}と接していません`, `${QUIZ.label(id)} لا تجاور ${QUIZ.label(countryOf(cur))}`);
  },
  okText: (id) => id === LONG.to ? QUIZ.label(id) : t(`${QUIZ.label(id)}: you're here now`, `${QUIZ.label(id)}: her er du nu`,
    `${QUIZ.label(id)}：你现在在这里`, `${QUIZ.label(id)}：現在地`, `${QUIZ.label(id)}: أنت هنا الآن`),
  counter: () => countries(named()),
  hint: () => {
    const letter = [...QUIZ.label(hintCountry()).replace(/^ال(?=\S{2})/, "")][0].toUpperCase(); // Arabic: after "al-"
    return t(`Hint: a country starting with ${letter}`, `Hint: et land, der starter med ${letter}`,
      `提示：一个以“${letter}”开头的国家`, `ヒント：「${letter}」で始まる国`, `تلميح: دولة تبدأ بحرف ${letter}`);
  },
  reveal: (id) => BEST_IDS.has(id),
  result: () => {
    const won = arrived(), n = named(), beat = won && n > BEST, equal = won && n === BEST;
    return {
      won,
      title: beat ? t("Longer than our longest!", "Længere end vores længste!", "比我们知道的最长路线还长！", "既知の最長ルートより長い！", "أطول من أطول طريق نعرفه!")
        : equal && LONG.proven ? t("The longest route there is!", "Den længste rute, der findes!", "最长的路线！", "最長ルート！", "أطول طريق ممكن!")
        : equal ? t("As long as our longest!", "Lige så lang som vores længste!", "和我们知道的最长路线一样长！", "既知の最長ルートと同じ長さ！", "بطول أطول طريق نعرفه!")
        : won ? t("You got there!", "Du nåede frem!", "你到达了！", "到着しました！", "وصلت!")
        : t("Stuck!", "Kørt fast!", "走投无路！", "行き詰まり！", "طريق مسدود!"),
      lines: [
        beat ? t(`${countries(n)}, ${n - BEST} more than the longest we knew (${BEST})`, `${countries(n)}, ${n - BEST} flere end den længste, vi kendte (${BEST})`,
          `${countries(n)}，比已知最长路线（${BEST}个）多${n - BEST}个`, `${countries(n)}、既知の最長（${BEST}か国）より${n - BEST}か国多い`, `${countries(n)}، بزيادة ${n - BEST} عن أطول طريق كنا نعرفه (${BEST})`)
        : equal && LONG.proven ? t(`${countries(n)}, the most possible`, `${countries(n)}, det flest mulige`, `${countries(n)}，已是最多`, `${countries(n)}（最多）`, `${countries(n)}، أكبر عدد ممكن`)
        : equal ? t(`${countries(n)}, as many as the longest we know of`, `${countries(n)}, lige så mange som den længste, vi kender`,
          `${countries(n)}，与已知最长路线一样多`, `${countries(n)}、既知の最長ルートと同じ`, `${countries(n)}، بقدر أطول طريق نعرفه`)
        : won ? t(`${countries(n)}, the longest ${LONG.proven ? "route has" : "we know of has"} ${BEST}`,
          `${countries(n)}, den længste ${LONG.proven ? "rute" : "vi kender"} har ${BEST}`,
          `${countries(n)}，${LONG.proven ? "最长路线" : "已知最长路线"}有${BEST}个`, `${countries(n)}、${LONG.proven ? "最長ルート" : "既知の最長ルート"}は${BEST}か国`,
          `${countries(n)}، و${LONG.proven ? "أطول طريق" : "أطول طريق نعرفه"} فيه ${BEST}`)
        : t(`${countries(n)}, then no way on to ${QUIZ.label(LONG.to)} without going back`,
          `${countries(n)}, så ingen vej videre til ${QUIZ.label(LONG.to)} uden at gå tilbage`,
          `${countries(n)}，之后不回头就无法到达${QUIZ.label(LONG.to)}`, `${countries(n)}、その先は戻らずに${QUIZ.label(LONG.to)}へ行けません`,
          `${countries(n)}، ثم لا طريق إلى ${QUIZ.label(LONG.to)} دون العودة`),
        state.wrong ? `${duration()} · ${mistakes()}` : duration(),
      ],
      shareLines: [
        won ? `${beat || equal ? "🏆" : "✅"} ` + t(`${countries(n)} (longest${LONG.proven ? "" : " known"}: ${BEST})`,
          `${countries(n)} (længste${LONG.proven ? "" : " kendte"}: ${BEST})`,
          `${countries(n)}（${LONG.proven ? "最长" : "已知最长"}：${BEST}）`, `${countries(n)}（${LONG.proven ? "最長" : "既知の最長"}：${BEST}）`,
          `${countries(n)} (${LONG.proven ? "الأطول" : "الأطول المعروف"}: ${BEST})`)
        : "🧱 " + t(`Stuck after ${countries(n)}`, `Kørt fast efter ${countries(n)}`, `${countries(n)}后走投无路`, `${countries(n)}で行き詰まり`, `طريق مسدود بعد ${countries(n)}`),
        [`❌ ${t(`${state.wrong || 0} wrong`, `${state.wrong || 0} forkerte`, `错${state.wrong || 0}次`, `ミス${state.wrong || 0}回`, `${state.wrong || 0} خاطئة`)}`, `⏱ ${duration()}`].join(" · "),
      ],
    };
  },
});
