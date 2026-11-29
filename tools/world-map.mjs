// Makes the world maps from Natural Earth data. Run once, by hand, when the map should change.
// Needs the libraries in a throwaway folder outside the repo (the repo has no npm):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3
//   node tools/world-map.mjs <tmp>/node_modules world
// It writes the same countries three ways: world/map.js (Equal Earth), world/map-mercator.js and
// world/globe.js (unprojected, for the globe).
// Which source shape is which country, and which get a dot, is read from the region tools
// (tools/<region>-map.mjs: their SRC and DOTS), so a country is only ever named there.
import { createRequire } from 'module';
import { crimeaToUkraine } from './crimea.mjs';
import { readFileSync, writeFileSync } from 'fs';
const require = createRequire(process.argv[2] + '/');
const topo = require('world-atlas/countries-50m.json');
const { feature, merge } = require('topojson-client');
const d3 = require('d3-geo');
crimeaToUkraine(topo, d3, feature); // Crimea is Ukraine's, see tools/crimea.mjs

const REGIONS = ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'];
const SRC = {}, DOTS = new Set();
for (const r of REGIONS) {
  const src = readFileSync(new URL(`./${r}-map.mjs`, import.meta.url), 'utf8');
  Object.assign(SRC, eval('(' + src.match(/const SRC = (\{[\s\S]*?\});/)[1] + ')'));
  for (const id of eval(src.match(/const DOTS = (\[[\s\S]*?\]);/)[1])) DOTS.add(id);
}
// Natural Earth 1:50m has no Tuvalu: draw it as a small disc around Funafuti (as in Oceania).
const MADE_UP = { tuvalu: d3.geoCircle().center([179.2, -8.5]).radius(0.15)() };
// Where a spread-out country's dot goes: its capital's island (as in Oceania).
const DOT_AT = { kiribati: [173.0, 1.4], marshall: [171.4, 7.1], micronesia: [158.2, 6.9] };

// Natural Earth draws Morocco with the Moroccan-held part of Western Sahara, and "W. Sahara" as
// only the strip east of the berm. Join the two, then cut at the real border, 27°40'N
// (as in tools/africa-map.mjs).
const SAHARA_BORDER = 27 + 40 / 60;
function clipRing(ring, keep) { // Sutherland-Hodgman against one parallel, in lon/lat
  const res = [];
  const pts = ring.slice(0, -1);
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const ina = keep(a[1]), inb = keep(b[1]);
    if (ina) res.push(a);
    if (ina !== inb) {
      const t = (SAHARA_BORDER - a[1]) / (b[1] - a[1]);
      res.push([a[0] + t * (b[0] - a[0]), SAHARA_BORDER]);
    }
  }
  return res.length >= 3 ? [...res, res[0]] : null;
}
function clipAtBorder(geo, north) {
  const keep = north ? (lat) => lat >= SAHARA_BORDER : (lat) => lat < SAHARA_BORDER;
  const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.coordinates;
  const coordinates = [];
  for (const poly of polys) {
    const [outer, ...holes] = poly.map((r) => clipRing(r, keep));
    if (outer) coordinates.push([outer, ...holes.filter(Boolean)]);
  }
  return { type: 'MultiPolygon', coordinates };
}

const geoms = topo.objects.countries.geometries;
const byId = {};
const other = [];
for (const g of geoms) {
  const id = SRC[g.properties.name];
  if (id) (byId[id] ??= []).push(g); else other.push(g);
}
const greaterMorocco = merge(topo, [...byId.morocco, ...byId.westernsahara]);
const shapes = {
  ...Object.fromEntries(Object.entries(byId).map(([id, gs]) => [id, merge(topo, gs)])),
  morocco: clipAtBorder(greaterMorocco, true),
  westernsahara: clipAtBorder(greaterMorocco, false),
  ...MADE_UP,
};
// Drop points that round to the same spot as the one before: at world scale most of them do.
const compact = (d) => d.replace(/L(-?[\d.]+),(-?[\d.]+)/g, (m, x, y, off, s) => {
  const prev = s.slice(0, off).match(/[ML](-?[\d.]+),(-?[\d.]+)$/);
  return prev && prev[1] === x && prev[2] === y ? '' : m;
});

// Projects every shape with `proj`, fitted to the countries so Antarctica (not a country) runs
// off the bottom, and writes the map to `file`. Height 0: as tall as the fitted map needs.
function build(proj, W, H, file, about) {
  const frame = { type: 'GeometryCollection', geometries: Object.values(shapes) };
  if (!H) {
    const b = d3.geoPath(proj.fitSize([W, W], frame)).bounds(frame);
    H = Math.round(W * (b[1][1] - b[0][1]) / (b[1][0] - b[0][0]));
  }
  proj.fitExtent([[10, 10], [W - 10, H - 10]], frame);
  proj.clipExtent([[-700, -500], [W + 700, H + 500]]);
  const path = d3.geoPath(proj).digits(1);
  const out = { w: W, h: H, countries: {}, other: '' };
  for (const [id, m] of Object.entries(shapes)) {
    const c = { d: compact(path(m) || '') };
    if (DOTS.has(id)) {
      const p = proj(DOT_AT[id] || d3.geoCentroid(m));
      c.dot = [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
    }
    out.countries[id] = c;
  }
  out.other = compact(path(merge(topo, other)) || '');
  const ids = new Set([...Object.values(SRC), ...Object.keys(MADE_UP)]);
  const missing = [...ids].filter((id) => !out.countries[id] || !out.countries[id].d);
  const json = JSON.stringify(out);
  console.log(file, 'countries', Object.keys(out.countries).length, 'missing', missing, 'bytes', json.length);
  writeFileSync(file,
    '// Natural Earth 1:50m admin-0 countries (public domain), projected once offline\n' +
    `// (${about}). Ids are the quiz ids.\n` +
    '// Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
    'const MAP = ' + json + ';\n');
}

// Both maps have their edges at 169W, in the Bering Strait, so Russia and Alaska stay whole.
const dir = process.argv[3];
build(d3.geoEqualEarth().rotate([-11, 0]), 1000, 520, `${dir}/map.js`, 'Equal Earth, centred on 11E');
build(d3.geoMercator().rotate([-11, 0]), 1000, 0, `${dir}/map-mercator.js`, 'Mercator, centred on 11E');

// The globe (shared/globe-quiz.js) projects in the browser, so it gets the shapes unprojected, in
// two levels of detail: `d` to show when still (within 0.015°, under 2 km) and `c` while the globe moves
// (outlines simplified to within 0.2°, so it can be redrawn every frame on a phone). Each ring is
// a flat list of whole numbers: the first point in steps of the level's size, then each point as
// the change from the one before. globe-quiz.js decodes it.

// Douglas-Peucker: drop points that lie within `tol` degrees of the line their neighbours make.
function simplify(ring, tol) {
  if (!tol || ring.length < 5) return ring;
  const keep = new Uint8Array(ring.length);
  keep[0] = keep[ring.length - 1] = 1;
  const far = Math.floor(ring.length / 2); // a closed ring: split it in two at a middle point
  keep[far] = 1;
  const stack = [[0, far], [far, ring.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = ring[a], [bx, by] = ring[b];
    const len = Math.hypot(bx - ax, by - ay);
    let best = -1, bestD = tol;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = ring[i];
      const d = len ? Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / len : Math.hypot(px - ax, py - ay);
      if (d > bestD) { bestD = d; best = i; }
    }
    if (best >= 0) { keep[best] = 1; stack.push([a, best], [best, b]); }
  }
  return ring.filter((_, i) => keep[i]);
}
let points = 0;
function encode(geo, step, tol = 0) {
  const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.type === 'MultiPolygon' ? geo.coordinates : [];
  const out = [];
  for (const poly of polys) {
    const rings = [];
    for (const ring of poly) {
      const pts = [];
      for (const [lon, lat] of simplify(ring, tol)) {
        const p = [Math.round(lon / step), Math.round(lat / step)];
        const q = pts[pts.length - 1];
        if (!q || q[0] !== p[0] || q[1] !== p[1]) pts.push(p);
      }
      if (pts.length >= 4) rings.push(pts);
    }
    if (!rings.length) continue;
    // Rounding can turn a tiny ring inside out, and d3 would then fill the rest of the world.
    const back = { type: 'Polygon', coordinates: rings.map((r) => r.map(([x, y]) => [x * step, y * step])) };
    if (d3.geoArea(back) > 2 * Math.PI) continue;
    points += rings.reduce((s, r) => s + r.length, 0);
    out.push(rings.map((r) => r.flatMap((p, i) => i ? [p[0] - r[i - 1][0], p[1] - r[i - 1][1]] : p)));
  }
  return out;
}
const FINE = 0.01, FINE_TOL = 0.015, COARSE = 0.05, COARSE_TOL = 0.2;
const globe = { fine: FINE, coarse: COARSE, countries: {}, other: {} };
const otherLand = merge(topo, other);
for (const [id, m] of Object.entries(shapes)) {
  const c = { d: encode(m, FINE, FINE_TOL) };
  if (DOTS.has(id)) c.dot = (DOT_AT[id] || d3.geoCentroid(m)).map((v) => Math.round(v * 100) / 100);
  globe.countries[id] = c;
}
globe.other = { d: encode(otherLand, FINE, FINE_TOL) };
const finePoints = points;
points = 0;
for (const [id, m] of Object.entries(shapes)) {
  const c = globe.countries[id];
  c.c = encode(m, COARSE, COARSE_TOL);
  if (!c.c.length) c.c = c.d; // too small for the coarse level: always draw it in detail
}
globe.other.c = encode(otherLand, COARSE, COARSE_TOL);
const globeJson = JSON.stringify(globe);
console.log(`${dir}/globe.js`, 'countries', Object.keys(globe.countries).length, 'points', finePoints, '/', points,
  'bytes', globeJson.length);
writeFileSync(`${dir}/globe.js`,
  '// Natural Earth 1:50m admin-0 countries (public domain), unprojected, for the globe view.\n' +
  '// Ids are the quiz ids. Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
  'const GLOBE = ' + globeJson + ';\n');
