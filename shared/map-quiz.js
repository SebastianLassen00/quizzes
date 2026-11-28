// The map quiz game, shared by every map quiz on the site (Europe or any other map).
// A page lives at <region>/<quiz>/index.html and loads, in order:
//   a <script> that sets `QUIZ`, the region's map data (<region>/map.js, which sets `MAP`),
//   then this file and shared/map-quiz.css.
// MAP = { w, h, other: "<path d>", countries: { id: { d: "<path d>", dot?: [x, y] } } }
//   `other` is land drawn grey and not clickable. `dot` marks a place too small to click.
// QUIZ:
//   key      localStorage key for progress
//   answers  { countryId: ["Shown answer", "other accepted spelling", ...] } for every country
//   prompt   (id) => question shown when a country is selected
//   label    (id) => text in the "✓ …" message after a correct answer
//   winText  (total) => heading on the win screen
// Every id in `answers` must be a country in MAP.

document.body.insertAdjacentHTML("afterbegin", `
<svg id="map" xmlns="http://www.w3.org/2000/svg">
  <path id="other"></path>
  <g id="countries"></g>
  <g id="dots"></g>
</svg>
<div class="bar" id="tools">
  <button id="home" title="Back" aria-label="Back">←</button>
  <button id="reset">Reset view</button>
  <button id="restart">Restart</button>
</div>
<div class="bar" id="counter">0 / 0</div>
<div id="ask" hidden>
  <p id="prompt"></p>
  <form id="form" autocomplete="off">
    <input id="answer" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done">
    <button type="submit">OK</button>
    <button type="button" id="close" aria-label="Close">✕</button>
  </form>
</div>
<div id="toast"></div>
<div id="win" hidden><div>
  <h2 id="wintitle"></h2>
  <p id="wintime"></p>
  <button id="again">Play again</button>
</div></div>`);

const ANSWERS = QUIZ.answers;
const IDS = Object.keys(ANSWERS);
const TOTAL = IDS.length;

// ---------- answer matching ----------
const norm = (s) => s.toLowerCase().replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ß/g, "ss")
  .normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/&/g, " and ").replace(/[.\-'’,]/g, " ").replace(/\s+/g, " ").trim().replace(/^the /, "");

// Optimal string alignment distance: a swapped pair of letters counts as one mistake.
function dist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
// Names of 4 letters or fewer must be exact, 5-8 letters allow one mistake, longer ones two.
const allowance = (name) => { const n = name.replace(/ /g, "").length; return n <= 4 ? 0 : n <= 8 ? 1 : 2; };
const NORMED = Object.fromEntries(IDS.map((id) => [id, ANSWERS[id].map(norm)]));

// Returns "exact", "typo" or null. A typo never counts when it's closer to another answer, or
// just as close to one that would itself accept it ("Ireland" is never Iceland, "Berln" is Berlin).
function check(input, id) {
  const a = norm(input);
  if (!a) return null;
  let best = Infinity, bestName = "";
  for (const n of NORMED[id]) { const k = dist(a, n); if (k < best) { best = k; bestName = n; } }
  if (best === 0) return "exact";
  if (best > allowance(bestName)) return null;
  for (const other of IDS) {
    if (other === id) continue;
    for (const n of NORMED[other]) {
      const k = dist(a, n);
      if (k < best || (k === best && k <= allowance(n))) return null;
    }
  }
  return "typo";
}

// ---------- state ----------
let state = JSON.parse(localStorage.getItem(QUIZ.key) || "null") || { found: [], start: Date.now() };
const save = () => localStorage.setItem(QUIZ.key, JSON.stringify(state));
const isFound = (id) => state.found.includes(id);
let selected = null;

// ---------- drawing ----------
const NS = "http://www.w3.org/2000/svg";
const svg = document.getElementById("map");
const $ = (id) => document.getElementById(id);
$("other").setAttribute("d", MAP.other);
const shapes = {}; // id -> elements to colour
for (const id of IDS) {
  const c = MAP.countries[id];
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", c.d); p.setAttribute("class", "c"); p.dataset.id = id;
  $("countries").append(p);
  shapes[id] = [p];
  if (c.dot) {
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", c.dot[0]); dot.setAttribute("cy", c.dot[1]);
    dot.setAttribute("class", "dot"); dot.dataset.id = id;
    const hit = document.createElementNS(NS, "circle");
    hit.setAttribute("cx", c.dot[0]); hit.setAttribute("cy", c.dot[1]);
    hit.setAttribute("class", "hit"); hit.dataset.id = id;
    $("dots").append(dot, hit);
    shapes[id].push(dot);
  }
}

function paint() {
  for (const id of IDS) for (const el of shapes[id]) {
    el.classList.toggle("found", isFound(id));
    el.classList.toggle("sel", id === selected);
  }
  $("counter").textContent = `${state.found.length} / ${TOTAL}`;
}

// ---------- view (zoom and pan through the viewBox) ----------
const HOME = { x: 0, y: 0, w: MAP.w, h: MAP.h };
let vb = { ...HOME };
function applyView() {
  svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  // Keep the microstate dots the same size on screen at any zoom.
  const unitsPerPx = 1 / svg.getScreenCTM().a;
  for (const el of document.querySelectorAll(".dot")) el.setAttribute("r", 5 * unitsPerPx);
  for (const el of document.querySelectorAll(".hit")) el.setAttribute("r", 16 * unitsPerPx);
}
function toSvg(cx, cy) {
  const p = new DOMPoint(cx, cy).matrixTransform(svg.getScreenCTM().inverse());
  return [p.x, p.y];
}
function zoomAt(cx, cy, f) {
  const nw = Math.min(MAP.w * 1.5, Math.max(MAP.w / 40, vb.w / f));
  f = vb.w / nw;
  const [px, py] = toSvg(cx, cy);
  vb = { x: px - (px - vb.x) / f, y: py - (py - vb.y) / f, w: vb.w / f, h: vb.h / f };
  applyView();
}
function panBy(dxPx, dyPx) {
  const k = 1 / svg.getScreenCTM().a;
  vb.x -= dxPx * k; vb.y -= dyPx * k;
  applyView();
}
// Glide the view so a country sits in the middle of the free space below the question box,
// keeping the player's zoom. Big countries that run off the map (Russia) aim at the part on it.
let glide = 0;
function centerOn(id) {
  const b = shapes[id][0].getBBox();
  const x0 = Math.max(b.x, HOME.x), x1 = Math.min(b.x + b.width, HOME.x + HOME.w);
  const y0 = Math.max(b.y, HOME.y), y1 = Math.min(b.y + b.height, HOME.y + HOME.h);
  const cx = x0 < x1 ? (x0 + x1) / 2 : b.x + b.width / 2;
  const cy = y0 < y1 ? (y0 + y1) / 2 : b.y + b.height / 2;
  const r = svg.getBoundingClientRect();
  const top = $("ask").hidden ? r.top : $("ask").getBoundingClientRect().bottom;
  const [px, py] = toSvg(r.left + r.width / 2, (top + r.bottom) / 2);
  const from = { x: vb.x, y: vb.y }, to = { x: vb.x + cx - px, y: vb.y + cy - py };
  const t0 = performance.now(), ms = 350;
  cancelAnimationFrame(glide);
  const step = (now) => {
    const t = Math.min(1, (now - t0) / ms), e = 1 - (1 - t) ** 3;
    vb.x = from.x + (to.x - from.x) * e; vb.y = from.y + (to.y - from.y) * e;
    applyView();
    if (t < 1) glide = requestAnimationFrame(step);
  };
  glide = requestAnimationFrame(step);
}
svg.addEventListener("wheel", (e) => { e.preventDefault(); cancelAnimationFrame(glide); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0015)); }, { passive: false });

const pointers = new Map();
let downTarget = null, moved = 0, pinchDist = 0;
const mid = () => { const [a, b] = [...pointers.values()]; return [(a.x + b.x) / 2, (a.y + b.y) / 2]; };
const spread = () => { const [a, b] = [...pointers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

svg.addEventListener("pointerdown", (e) => {
  cancelAnimationFrame(glide); // the player takes over the view
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  svg.setPointerCapture(e.pointerId);
  if (pointers.size === 1) { downTarget = e.target; moved = 0; }
  else { downTarget = null; pinchDist = spread(); }
});
svg.addEventListener("pointermove", (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  if (pointers.size === 1) {
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    moved += Math.hypot(dx, dy);
    if (moved > 6) { svg.classList.add("dragging"); panBy(dx, dy); }
    p.x = e.clientX; p.y = e.clientY;
  } else if (pointers.size === 2) {
    const [mx, my] = mid();
    p.x = e.clientX; p.y = e.clientY;
    const [nx, ny] = mid();
    const d = spread();
    panBy(nx - mx, ny - my);
    if (pinchDist) zoomAt(nx, ny, d / pinchDist);
    pinchDist = d;
  }
});
function pointerEnd(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  svg.classList.remove("dragging");
  if (pointers.size === 0 && downTarget && moved <= 6 && e.type === "pointerup") {
    const id = downTarget.dataset && downTarget.dataset.id;
    if (id && !isFound(id)) select(id); else if (!id) closeAsk();
  }
  if (pointers.size < 2) pinchDist = 0;
  if (pointers.size === 1) downTarget = null; // a pinch that ends with one finger is not a click
}
svg.addEventListener("pointerup", pointerEnd);
svg.addEventListener("pointercancel", pointerEnd);

// ---------- asking ----------
const input = $("answer");
function select(id) {
  selected = id;
  $("prompt").textContent = QUIZ.prompt(id);
  $("ask").hidden = false;
  input.value = ""; input.classList.remove("wrong");
  paint();
  input.focus();
}
function closeAsk() { selected = null; $("ask").hidden = true; paint(); }

let toastTimer;
function toast(text) {
  $("toast").textContent = text; $("toast").classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("on"), 1800);
}

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selected) return;
  const result = check(input.value, selected);
  if (!result) {
    input.classList.add("wrong");
    $("ask").classList.remove("shake"); void $("ask").offsetWidth; $("ask").classList.add("shake");
    input.select();
    return;
  }
  const label = QUIZ.label(selected);
  state.found.push(selected); save();
  toast(result === "exact" ? `✓ ${label}` : `✓ Accepted: ${label}`);
  if (state.found.length === TOTAL) { closeAsk(); win(); return; }
  // Keep going without clicking: ask about a random country that's still open.
  const open = IDS.filter((id) => !isFound(id));
  const next = open[Math.floor(Math.random() * open.length)];
  select(next);
  centerOn(next);
});
input.addEventListener("input", () => input.classList.remove("wrong"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAsk(); });
$("close").onclick = closeAsk;

function win() {
  const s = Math.round((Date.now() - state.start) / 1000);
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
  $("wintitle").textContent = QUIZ.winText(TOTAL);
  $("wintime").textContent = "Time: " + (h ? `${h} h ` : "") + `${m} min ${sec} s`;
  $("win").hidden = false;
}
function restart() {
  state = { found: [], start: Date.now() }; save();
  $("win").hidden = true; closeAsk(); vb = { ...HOME }; applyView();
}
$("again").onclick = restart;
$("restart").onclick = () => { if (confirm("Start over? Your progress is cleared.")) restart(); };
$("reset").onclick = () => { vb = { ...HOME }; applyView(); };
$("home").onclick = () => { location.href = "../"; };
addEventListener("resize", applyView);

applyView();
paint();
if (state.found.length === TOTAL) win();
