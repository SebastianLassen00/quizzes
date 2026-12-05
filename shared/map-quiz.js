// The map game: click a place on a map and name it. Shared by every map quiz on the site
// (Europe or any other map). The answer box, matching, progress and win screen come from
// quiz-core.js; this file draws the map, zooms and pans, and centres on the next place.
// A page lives at <region>/<quiz>/index.html and loads, in order:
//   a <script> that sets `QUIZ` (see quiz-core.js), the region's map data (<region>/map.js,
//   which sets `MAP`), shared/quiz-core.js, then this file; plus quiz-core.css and map-quiz.css.
// MAP = { w, h, other: "<path d>", countries: { id: { d: "<path d>", dot?: [x, y] } } }
//   `other` is land drawn grey and not clickable. `dot` marks a place too small to click.
// Every id in QUIZ.answers must be a country in MAP. Countries in MAP that aren't answers are drawn
// as plain land, like `other`, so a quiz can ask for a few countries of a bigger map.
// Options in QUIZ:
//   blank   true: no borders until a country is answered. All land is one plain colour, nothing
//           can be hovered or tapped, and a small place's dot shows only once it's answered.
//   lines   lines to draw across the map, e.g. ["equator"] (needs MAP.equator, the y it runs at)
//   focus   ids to open the map on (and go back to with Reset view), instead of the whole map
//   outlined ids of countries that aren't answers but are drawn with their borders and marked
//           (also with `blank`), e.g. China in a quiz about its neighbours
//   partOn  (part) => whether to colour a part of a country as answered, for a game that counts
//           the parts on their own (shared/route-quiz.js): a country's main part is its id, its
//           cut-off parts are in MAP.countries[id].parts ("russia#1": Kaliningrad). Default: the
//           whole country is answered or not.
// Places in QUIZ.given (see quiz-core.js) are coloured apart from the ones you answered.

document.body.insertAdjacentHTML("afterbegin", `
<svg id="map" xmlns="http://www.w3.org/2000/svg">
  <path id="other"></path>
  <g id="rest"></g>
  <g id="countries"></g>
  <g id="lines"></g>
  <g id="dots"></g>
</svg>`);

// ---------- drawing ----------
const NS = "http://www.w3.org/2000/svg";
const svg = $("map");
$("other").setAttribute("d", MAP.other);
if (QUIZ.blank) document.body.classList.add("blank");
const restShapes = {};
for (const [id, c] of Object.entries(MAP.countries)) {
  if (id in ANSWERS) continue;
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", c.d);
  if ((QUIZ.outlined || []).includes(id)) p.setAttribute("class", "outlined");
  $("rest").append(p);
  restShapes[id] = p;
}
for (const name of QUIZ.lines || []) {
  const y = MAP[name], l = document.createElementNS(NS, "line");
  l.setAttribute("x1", -MAP.w); l.setAttribute("x2", 2 * MAP.w);
  l.setAttribute("y1", y); l.setAttribute("y2", y);
  l.setAttribute("class", "line " + name);
  $("lines").append(l);
}
const shapes = {}; // id -> elements to colour
const partShapes = {}; // cut-off part -> { el, id }, drawn over the country
for (const id of IDS) {
  const c = MAP.countries[id];
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", c.d); p.setAttribute("class", "c"); p.dataset.id = id;
  $("countries").append(p);
  shapes[id] = [p];
  for (const [part, d] of Object.entries(c.parts || {})) {
    const el = document.createElementNS(NS, "path");
    el.setAttribute("d", d); el.setAttribute("class", "c part"); el.dataset.id = id;
    $("countries").append(el);
    partShapes[part] = { el, id };
  }
  if (c.dot) {
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", c.dot[0]); dot.setAttribute("cy", c.dot[1]);
    dot.setAttribute("class", "dot"); dot.dataset.id = id;
    const hit = document.createElementNS(NS, "circle");
    hit.setAttribute("cx", c.dot[0]); hit.setAttribute("cy", c.dot[1]);
    hit.setAttribute("class", "hit"); hit.dataset.id = id;
    $("dots").append(dot, hit);
    shapes[id].push(dot, hit);
  }
}

function paintEl(el, id, on) {
  el.classList.toggle("found", on);
  el.classList.toggle("given", GIVEN.includes(id));
  el.classList.toggle("shown", isShown(id));
  el.classList.toggle("sel", isSel(id));
}
function paint() {
  const on = QUIZ.partOn || ((part) => isFound(part.split("#")[0]));
  for (const id of IDS) for (const el of shapes[id]) paintEl(el, id, on(id));
  for (const [part, { el, id }] of Object.entries(partShapes)) paintEl(el, id, on(part));
}

// ---------- view (zoom and pan through the viewBox) ----------
const HOME = { x: 0, y: 0, w: MAP.w, h: MAP.h };
// Where the map opens: QUIZ.focus's places with room around them (the part on the map of each),
// or the whole map.
const START = (() => {
  if (!QUIZ.focus) return HOME;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const id of QUIZ.focus) {
    const b = (shapes[id] ? shapes[id][0] : restShapes[id]).getBBox();
    x0 = Math.min(x0, Math.max(b.x, HOME.x)); x1 = Math.max(x1, Math.min(b.x + b.width, HOME.x + HOME.w));
    y0 = Math.min(y0, Math.max(b.y, HOME.y)); y1 = Math.max(y1, Math.min(b.y + b.height, HOME.y + HOME.h));
  }
  const w = Math.max(x1 - x0, MAP.w / 10), h = Math.max(y1 - y0, MAP.h / 10);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return { x: cx - w * 0.7, y: cy - h * 0.7, w: w * 1.4, h: h * 1.4 };
})();
let vb = { ...START };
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
// Glide the view so a country sits in the free space below the question box (at focusY: the
// middle, or higher up on a touch device), keeping the player's zoom. Big countries that run off the map (Russia) aim at the part on it.
let glide = 0;
const centres = {};
function centre(id) {
  if (centres[id]) return centres[id];
  const b = shapes[id][0].getBBox();
  const x0 = Math.max(b.x, HOME.x), x1 = Math.min(b.x + b.width, HOME.x + HOME.w);
  const y0 = Math.max(b.y, HOME.y), y1 = Math.min(b.y + b.height, HOME.y + HOME.h);
  return (centres[id] = [x0 < x1 ? (x0 + x1) / 2 : b.x + b.width / 2, y0 < y1 ? (y0 + y1) / 2 : b.y + b.height / 2]);
}
const distance = (a, b) => Math.hypot(centre(a)[0] - centre(b)[0], centre(a)[1] - centre(b)[1]);
function centerOn(id) {
  const [cx, cy] = centre(id);
  const r = svg.getBoundingClientRect();
  const top = $("ask").hidden ? r.top : $("ask").getBoundingClientRect().bottom;
  const [px, py] = toSvg(r.left + r.width / 2, focusY(top, r.bottom));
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
    if (id) tap(id); else if (!FIND) closeAsk();
  }
  if (pointers.size < 2) pinchDist = 0;
  if (pointers.size === 1) downTarget = null; // a pinch that ends with one finger is not a click
}
svg.addEventListener("pointerup", pointerEnd);
svg.addEventListener("pointercancel", pointerEnd);

const resetView = () => { cancelAnimationFrame(glide); vb = { ...START }; applyView(); };
initQuiz({ paint, picked: centerOn, distance, restarted: resetView, tools: [{ label: t("Reset view", "Nulstil", "重置视图", "表示をリセット", "إعادة ضبط العرض"), onClick: resetView }] });
addEventListener("resize", applyView);
applyView();
