// Makes world/map.js from Natural Earth data. Run once, by hand, when the map should change.
// Needs the libraries in a throwaway folder outside the repo (the repo has no npm):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3
//   node tools/world-map.mjs <tmp>/node_modules world
// It writes two maps of the same countries: world/map.js (Equal Earth) and world/map-mercator.js.
// Which source shape is which country, and which get a dot, is read from the region tools
// (tools/<region>-map.mjs: their SRC and DOTS), so a country is only ever named there.
import { createRequire } from 'module';
import { readFileSync, writeFileSync } from 'fs';
const require = createRequire(process.argv[2] + '/');
const topo = require('world-atlas/countries-50m.json');
const { merge } = require('topojson-client');
const d3 = require('d3-geo');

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
