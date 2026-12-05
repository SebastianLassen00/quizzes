// The globe game: the map quiz on a ball you turn and zoom. The counterpart of map-quiz.js for a
// globe: same clicks and dots, but the shapes are projected live (orthographic) as the globe
// turns, so it needs d3-geo and unprojected data. The answer box, matching, progress and win
// screen come from quiz-core.js.
// A page loads, in order: a <script> that sets `QUIZ` (see quiz-core.js), the globe data (sets
// `GLOBE`), shared/vendor/d3-array.min.js, shared/vendor/d3-geo.min.js, shared/quiz-core.js, then
// this file; plus quiz-core.css, map-quiz.css and globe-quiz.css.
// GLOBE = { fine, coarse, countries: { id: { d, c?, dot?: [lon, lat] } }, other: { d, c } }
//   `d` is the detailed shape (drawn when the globe is still), `c` the coarse one (while it moves;
//   none for a country too small for it); both encoded as tools/world-map.mjs describes. `other`
//   is land drawn grey and not clickable.
// Every id in QUIZ.answers must be a country in GLOBE.

document.body.insertAdjacentHTML("afterbegin", `
<svg id="map" xmlns="http://www.w3.org/2000/svg">
  <circle id="sphere"></circle>
  <path id="graticule"></path>
  <path id="other"></path>
  <g id="countries"></g>
  <g id="dots"></g>
</svg>`);

// ---------- data ----------
function decode(polys, step) {
  return { type: "MultiPolygon", coordinates: polys.map((rings) => rings.map((r) => {
    const pts = [];
    let x = 0, y = 0;
    for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; pts.push([x * step, y * step]); }
    const [a, b] = [pts[0], pts[pts.length - 1]];
    if (a[0] !== b[0] || a[1] !== b[1]) pts.push(a); // d3 wants closed rings
    return pts;
  })) };
}
const level = (s) => {
  const fine = decode(s.d, GLOBE.fine);
  return { fine, coarse: s.c ? decode(s.c, GLOBE.coarse) : fine };
};
const geo = Object.fromEntries(IDS.map((id) => [id, level(GLOBE.countries[id])]));
const otherGeo = level(GLOBE.other);
// Each country's middle and how far (in radians) its farthest point is from it, to skip countries
// that are out of sight without projecting them.
const reach = Object.fromEntries(IDS.map((id) => {
  const mid = d3.geoCentroid(geo[id].coarse);
  let r = 0;
  for (const poly of geo[id].coarse.coordinates) for (const p of poly[0]) r = Math.max(r, d3.geoDistance(mid, p));
  return [id, { mid, r }];
}));
const graticule = d3.geoGraticule10();

// ---------- drawing ----------
const NS = "http://www.w3.org/2000/svg";
const svg = $("map");
const shapes = {}; // id -> elements to colour
const dots = []; // [id, [lon, lat], dot, hit]
for (const id of IDS) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("class", "c"); p.dataset.id = id;
  $("countries").append(p);
  shapes[id] = [p];
  const at = GLOBE.countries[id].dot;
  if (at) {
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("class", "dot"); dot.setAttribute("r", 5); dot.dataset.id = id;
    const hit = document.createElementNS(NS, "circle");
    hit.setAttribute("class", "hit"); hit.setAttribute("r", 16); hit.dataset.id = id;
    $("dots").append(dot, hit);
    shapes[id].push(dot);
    dots.push([id, at, dot, hit]);
  }
}

function paint() {
  for (const id of IDS) for (const el of shapes[id]) {
    el.classList.toggle("found", isFound(id));
    el.classList.toggle("shown", isShown(id));
    el.classList.toggle("sel", isSel(id));
  }
}

// ---------- view: which way the globe faces and how big it is ----------
const HOME = { rot: [-15, -20], zoom: 1 }; // Europe and Africa facing you
let rot = [...HOME.rot], zoom = HOME.zoom, baseR = 1, w = 1, h = 1;
const proj = d3.geoOrthographic().clipAngle(90).precision(0); // the data is dense enough to skip resampling
const path = d3.geoPath(proj).digits(1);

function render(fine) {
  proj.rotate(rot).scale(baseR * zoom).translate([w / 2, h / 2]).clipExtent([[0, 0], [w, h]]);
  const lvl = fine ? "fine" : "coarse";
  $("sphere").setAttribute("cx", w / 2); $("sphere").setAttribute("cy", h / 2);
  $("sphere").setAttribute("r", baseR * zoom);
  $("graticule").setAttribute("d", path(graticule) || "");
  $("other").setAttribute("d", path(otherGeo[lvl]) || "");
  // What can be seen: the near half of the globe, or less of it when zoomed in past the screen.
  const facing = [-rot[0], -rot[1]];
  const sight = Math.asin(Math.min(1, Math.hypot(w, h) / 2 / (baseR * zoom)));
  for (const id of IDS) {
    const { mid, r } = reach[id];
    const seen = d3.geoDistance(mid, facing) - r < sight;
    shapes[id][0].setAttribute("d", seen ? path(geo[id][lvl]) || "" : "");
  }
  for (const [, at, dot, hit] of dots) {
    const [x, y] = proj(at);
    const show = d3.geoDistance(at, facing) < Math.PI / 2;
    for (const el of [dot, hit]) {
      el.setAttribute("cx", x); el.setAttribute("cy", y);
      el.style.display = show ? "" : "none";
    }
  }
}
// While the globe moves, draw the coarse shapes each frame; the detailed ones once it rests.
let frame = 0, rest = 0;
function moved() {
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; render(false); });
  clearTimeout(rest);
  rest = setTimeout(() => { cancelAnimationFrame(frame); frame = 0; render(true); }, 200);
}
function fit() {
  const r = svg.getBoundingClientRect();
  w = r.width; h = r.height;
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  baseR = Math.min(w, h) / 2 - 12;
  render(true);
}

const clampLat = (v) => Math.max(-90, Math.min(90, v));
function turnBy(dxPx, dyPx) {
  const k = 180 / Math.PI / (baseR * zoom); // degrees per pixel at the globe's centre
  rot = [rot[0] + dxPx * k, clampLat(rot[1] - dyPx * k)];
  moved();
}
// Zoom so the place under (x, y) stays under it.
function zoomAt(x, y, f) {
  const before = proj.invert([x, y]);
  zoom = Math.max(0.8, Math.min(60, zoom * f));
  proj.scale(baseR * zoom);
  if (before && isFinite(before[0])) {
    for (let i = 0; i < 3; i++) {
      proj.rotate(rot);
      const now = proj.invert([x, y]);
      if (!now || !isFinite(now[0])) break;
      rot = [rot[0] + now[0] - before[0], clampLat(rot[1] + now[1] - before[1])];
    }
  }
  moved();
}

// Turn the globe so a country faces you, keeping the player's zoom. It lands at focusY below the
// question box (higher up on a touch device): the globe faces a point that much south of it.
let glide = 0;
const centres = {};
const centre = (id) => centres[id] || (centres[id] = GLOBE.countries[id].dot || d3.geoCentroid(geo[id].coarse));
const distance = (a, b) => d3.geoDistance(centre(a), centre(b));
function centerOn(id) {
  const [lon, lat] = centre(id);
  const r = svg.getBoundingClientRect();
  const top = $("ask").hidden ? r.top : $("ask").getBoundingClientRect().bottom;
  const above = h / 2 - (focusY(top, r.bottom) - r.top); // pixels above the globe's centre
  const tilt = Math.asin(Math.max(-1, Math.min(1, above / (baseR * zoom)))) * 180 / Math.PI;
  const along = d3.geoInterpolate([-rot[0], -rot[1]], [lon, clampLat(lat - tilt)]);
  const t0 = performance.now(), ms = 600;
  cancelAnimationFrame(glide);
  const step = (now) => {
    const t = Math.min(1, (now - t0) / ms), e = 1 - (1 - t) ** 3;
    const [lon, lat] = along(e);
    rot = [-lon, -lat];
    if (t < 1) { render(false); glide = requestAnimationFrame(step); } else render(true);
  };
  glide = requestAnimationFrame(step);
}
svg.addEventListener("wheel", (e) => {
  e.preventDefault(); cancelAnimationFrame(glide);
  zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0015));
}, { passive: false });

// ---------- pointer: drag turns, pinch zooms, tap picks ----------
const pointers = new Map();
let downTarget = null, dragged = 0, pinchDist = 0;
const mid = () => { const [a, b] = [...pointers.values()]; return [(a.x + b.x) / 2, (a.y + b.y) / 2]; };
const spread = () => { const [a, b] = [...pointers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

svg.addEventListener("pointerdown", (e) => {
  cancelAnimationFrame(glide); // the player takes over the view
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  svg.setPointerCapture(e.pointerId);
  if (pointers.size === 1) { downTarget = e.target; dragged = 0; }
  else { downTarget = null; pinchDist = spread(); }
});
svg.addEventListener("pointermove", (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  if (pointers.size === 1) {
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    dragged += Math.hypot(dx, dy);
    if (dragged > 6) { svg.classList.add("dragging"); turnBy(dx, dy); }
    p.x = e.clientX; p.y = e.clientY;
  } else if (pointers.size === 2) {
    const [mx, my] = mid();
    p.x = e.clientX; p.y = e.clientY;
    const [nx, ny] = mid();
    const d = spread();
    turnBy(nx - mx, ny - my);
    if (pinchDist) zoomAt(nx, ny, d / pinchDist);
    pinchDist = d;
  }
});
function pointerEnd(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  svg.classList.remove("dragging");
  if (pointers.size === 0 && downTarget && dragged <= 6 && e.type === "pointerup") {
    const id = downTarget.dataset && downTarget.dataset.id;
    if (id) tap(id); else if (!FIND) closeAsk();
  }
  if (pointers.size < 2) pinchDist = 0;
  if (pointers.size === 1) downTarget = null; // a pinch that ends with one finger is not a click
}
svg.addEventListener("pointerup", pointerEnd);
svg.addEventListener("pointercancel", pointerEnd);

const resetView = () => { cancelAnimationFrame(glide); rot = [...HOME.rot]; zoom = HOME.zoom; render(true); };
initQuiz({ paint, picked: centerOn, distance, restarted: resetView, tools: [{ label: t("Reset view", "Nulstil", "重置视图", "表示をリセット", "إعادة ضبط العرض"), onClick: resetView }] });
addEventListener("resize", fit);
fit();
