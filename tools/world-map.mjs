// Makes the world maps from Natural Earth data. Run once, by hand, when the map should change.
// Needs the libraries in a throwaway folder outside the repo (the repo has no npm):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3
//   node tools/world-map.mjs <tmp>/node_modules world [<folder>]
// It writes the same countries three ways: world/map.js (Equal Earth), world/map-mercator.js and
// world/globe.js (unprojected, for the globe).
// With a third argument, a folder holding Natural Earth's 1:50m lakes and rivers
// (ne_50m_lakes.geojson and ne_50m_rivers_lake_centerlines.geojson, from
// github.com/nvkelso/natural-earth-vector), it also writes world/lakes.js and world/rivers.js: the
// LAKES and RIVERS below on the Equal Earth map, for world/lakes/ and world/rivers/, and
// world/mountains.js (the MOUNTAINS below, which need no data).
// Which source shape is which country, and which get a dot, is read from the region tools
// (tools/<region>-map.mjs: their SRC and DOTS), so a country is only ever named there.
import { createRequire } from 'module';
import { crimeaToUkraine } from './crimea.mjs';
import { readFileSync, writeFileSync } from 'fs';
import { splitMorocco } from './western-sahara.mjs';
const require = createRequire(process.argv[2] + '/');
const topo = require('world-atlas/countries-50m.json');
const { feature, merge } = require('topojson-client');
const d3 = require('d3-geo');
crimeaToUkraine(topo, d3, feature); // Crimea is Ukraine's, see tools/crimea.mjs

const REGIONS = ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'];
const SRC = {}, DOTS = new Set(), IDS_OF = {};
for (const r of REGIONS) {
  const src = readFileSync(new URL(`./${r}-map.mjs`, import.meta.url), 'utf8');
  const regionSrc = eval('(' + src.match(/const SRC = (\{[\s\S]*?\});/)[1] + ')');
  Object.assign(SRC, regionSrc);
  IDS_OF[r] = new Set(Object.values(regionSrc));
  for (const id of eval(src.match(/const DOTS = (\[[\s\S]*?\]);/)[1])) DOTS.add(id);
}
// Natural Earth 1:50m has no Tuvalu: draw it as a small disc around Funafuti (as in Oceania).
const MADE_UP = { tuvalu: d3.geoCircle().center([179.2, -8.5]).radius(0.15)() };
// Where a spread-out country's dot goes: its capital's island (as in Oceania).
const DOT_AT = { kiribati: [173.0, 1.4], marshall: [171.4, 7.1], micronesia: [158.2, 6.9] };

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
  ...splitMorocco(greaterMorocco), // Western Sahara whole, see tools/western-sahara.mjs
  ...MADE_UP,
};
// The largest lakes, by quiz id: their Natural Earth names. The Caspian Sea isn't among Natural
// Earth's lakes (the countries simply stop at its shore), so it is the hole the countries leave
// around 51E 42N.
const LAKES = {
  caspian: null, superior: 'Lake Superior', victoria: 'Lake Victoria', huron: 'Lake Huron',
  michigan: 'Lake Michigan', tanganyika: 'Lake Tanganyika', baikal: 'Lake Baikal',
  greatbear: 'Great Bear Lake', lakemalawi: 'Lake Malawi', greatslave: 'Great Slave Lake',
};
const lakeShapes = {};
// The longest rivers, by quiz id: the Natural Earth lines that make up each one's longest course
// (the Nile from the Kagera, the Mississippi with the Missouri, the Yenisey from the Selenge
// through Lake Baikal and the Angara, and so on).
const RIVERS = {
  nile: ['Nile', 'El Bahr el Abyad', 'Bahr el Jebel', 'Albert Nile', 'Victoria Nile', 'Kagera'],
  amazon: ['Amazonas', 'Ucayali'],
  yangtze: ['Yangtze', 'Chang Jiang', 'Jinsha', 'Tongtian'],
  mississippi: ['Mississippi', 'Missouri'],
  yenisey: ['Yenisey', 'Angara', 'Selenge (Selenga)'],
  yellow: ['Huang'],
  ob: ['Ob', 'Irtysh'],
  parana: ['Paraná', 'Paranaíba'],
  congoriver: ['Congo', 'Lualaba'],
  amur: ['Amur', 'Argun’'],
};
const riverShapes = {};
if (process.argv[4]) {
  const ne = JSON.parse(readFileSync(`${process.argv[4]}/ne_50m_rivers_lake_centerlines.geojson`, 'utf8'));
  for (const [id, names] of Object.entries(RIVERS)) {
    const lines = [];
    for (const name of names) {
      const fs = ne.features.filter((f) => f.properties.name === name);
      if (!fs.length) throw new Error('no river ' + name);
      for (const f of fs) lines.push(...(f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates));
    }
    riverShapes[id] = { type: 'MultiLineString', coordinates: lines };
  }
}
if (process.argv[4]) {
  const ne = JSON.parse(readFileSync(`${process.argv[4]}/ne_50m_lakes.geojson`, 'utf8'));
  for (const [id, name] of Object.entries(LAKES)) {
    if (!name) continue;
    const fs = ne.features.filter((f) => f.properties.name === name);
    if (!fs.length) throw new Error('no lake ' + name);
    lakeShapes[id] = { type: 'MultiPolygon', coordinates: fs.flatMap((f) =>
      f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) };
  }
  const land = merge(topo, geoms);
  for (const poly of land.coordinates) for (const ring of poly.slice(1)) {
    for (const r of [ring, [...ring].reverse()]) {
      const g = { type: 'Polygon', coordinates: [r] };
      if (d3.geoArea(g) < 2 * Math.PI && d3.geoContains(g, [51, 42])) lakeShapes.caspian = g;
    }
  }
  if (!lakeShapes.caspian) throw new Error('no Caspian Sea');
}

// The 14 mountains above 8000 m, by quiz id: their summits, [longitude, latitude]. Written to
// world/mountains.js with the Equal Earth map, for world/mountains/.
const MOUNTAINS = {
  everest: [86.925, 27.988], k2: [76.513, 35.881], kangchenjunga: [88.147, 27.703],
  lhotse: [86.933, 27.962], makalu: [87.089, 27.889], choyu: [86.661, 28.094],
  dhaulagiri: [83.487, 28.697], manaslu: [84.562, 28.550], nangaparbat: [74.589, 35.237],
  annapurna: [83.820, 28.596], gasherbrum1: [76.696, 35.724], broadpeak: [76.565, 35.811],
  gasherbrum2: [76.653, 35.758], shishapangma: [85.780, 28.352],
};

// Drop points that round to the same spot as the one before: at world scale most of them do.
const compact = (d) => d.replace(/L(-?[\d.]+),(-?[\d.]+)/g, (m, x, y, off, s) => {
  const prev = s.slice(0, off).match(/[ML](-?[\d.]+),(-?[\d.]+)$/);
  return prev && prev[1] === x && prev[2] === y ? '' : m;
});

// Projects every shape with `proj`, fitted to the countries so Antarctica (not a country) runs
// off the bottom, and writes the map to `file`. Height 0: as tall as the fitted map needs.
function build(proj, W, H, file, about, lakesFile) {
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
    // A country's cut-off parts (see the borders below), drawn on their own too, so the route game
    // can colour Kaliningrad apart from the rest of Russia.
    if (PART_SHAPES[id]) c.parts = Object.fromEntries(Object.entries(PART_SHAPES[id])
      .map(([n, polys]) => [n, compact(path({ type: 'MultiPolygon', coordinates: polys }) || '')]));
    out.countries[id] = c;
  }
  out.other = compact(path(merge(topo, other)) || '');
  out.equator = Math.round(proj([0, 0])[1] * 10) / 10; // the equator's y: a straight line on both maps
  const ids = new Set([...Object.values(SRC), ...Object.keys(MADE_UP)]);
  const missing = [...ids].filter((id) => !out.countries[id] || !out.countries[id].d);
  if (lakesFile) {
    // The quizzes add these to the map's countries, so an id a country has would replace it.
    for (const id of [...Object.keys(LAKES), ...Object.keys(RIVERS), ...Object.keys(MOUNTAINS)])
      if (id in out.countries) throw new Error(`${id} is a country's id too: give it another`);
    // The mountains need no data: each is a dot at its summit, with no shape.
    const peaks = Object.fromEntries(Object.entries(MOUNTAINS).map(([id, at]) => {
      const p = proj(at);
      return [id, { d: '', dot: [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10] }];
    }));
    const mountainsFile = lakesFile.replace(/lakes\.js$/, 'mountains.js');
    writeFileSync(mountainsFile,
      '// The summits of the 14 mountains above 8000 m, as dots on the Equal Earth map of world/map.js.\n' +
      '// Ids are the quiz ids. Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
      'const MOUNTAINS = ' + JSON.stringify(peaks) + ';\n');
    console.log(mountainsFile, Object.keys(peaks).length, 'mountains');
  }
  if (lakesFile && Object.keys(lakeShapes).length) {
    const lakes = Object.fromEntries(Object.entries(lakeShapes).map(([id, m]) => [id, { d: compact(path(m) || '') }]));
    writeFileSync(lakesFile,
      '// Natural Earth 1:50m lakes (public domain), on the Equal Earth map of world/map.js. Ids are the\n' +
      '// quiz ids. Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
      'const LAKES = ' + JSON.stringify(lakes) + ';\n');
    console.log(lakesFile, Object.keys(lakes).length, 'lakes');
    const rivers = Object.fromEntries(Object.entries(riverShapes).map(([id, m]) => [id, { d: compact(path(m) || '') }]));
    const riversFile = lakesFile.replace(/lakes\.js$/, 'rivers.js');
    writeFileSync(riversFile,
      '// Natural Earth 1:50m rivers (public domain), as lines on the Equal Earth map of world/map.js.\n' +
      '// Ids are the quiz ids. Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
      'const RIVERS = ' + JSON.stringify(rivers) + ';\n');
    console.log(riversFile, Object.keys(rivers).length, 'rivers');
  }
  const json = JSON.stringify(out);
  console.log(file, 'countries', Object.keys(out.countries).length, 'missing', missing, 'bytes', json.length);
  writeFileSync(file,
    '// Natural Earth 1:50m admin-0 countries (public domain), projected once offline\n' +
    `// (${about}). Ids are the quiz ids.\n` +
    '// Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
    'const MAP = ' + json + ';\n');
}

// Land borders, for the route quiz (shared/route-quiz.js), between the parts of countries: a part
// is a piece of a country you can cross over land without leaving it, so Kaliningrad is a part
// of Russia apart from the mainland. Two parts are neighbours when their shapes share a border
// line in the source data; sea crossings don't count. Islands with no land border are left out;
// of the parts left, a country's largest is named by its id, the others id#1, id#2, ... by size.
// Written to world/borders.js; the cut-off parts' shapes (all but a country's main part) go in
// PART_SHAPES, for the maps.
const PART_SHAPES = {}; // id -> { "russia#1": [polygon coordinates, ...] }
{
  const polys = []; // every polygon of a quiz country: its id, its border lines (arcs) and area
  for (const g of geoms) {
    const id = SRC[g.properties.name];
    if (!id) continue;
    const arcs = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
    const f = feature(topo, g).geometry;
    const coords = f.type === 'Polygon' ? [f.coordinates] : f.coordinates;
    arcs.forEach((p, k) => polys.push({
      id, arcs: new Set(p.flat().map((a) => (a < 0 ? ~a : a))), coords: coords[k],
      area: d3.geoArea({ type: 'Polygon', coordinates: coords[k] }),
    }));
  }
  const byArc = {};
  polys.forEach((p, i) => { for (const a of p.arcs) (byArc[a] ??= []).push(i); });
  // Polygons of one country that touch (Cyprus and Northern Cyprus) are one part.
  const root = polys.map((_, i) => i);
  const find = (i) => (root[i] === i ? i : (root[i] = find(root[i])));
  for (const owners of Object.values(byArc))
    for (const i of owners) for (const j of owners)
      if (polys[i].id === polys[j].id) root[find(i)] = find(j);
  const parts = {}; // root -> { id, area }
  polys.forEach((p, i) => { const r = find(i); (parts[r] ??= { id: p.id, area: 0 }).area += p.area; });
  // Islands (any part with no land border to another country) never matter on a route: leave them
  // out before naming, so the parts that are left are numbered 1, 2, ... among themselves.
  const bordered = new Set();
  for (const owners of Object.values(byArc))
    for (const i of owners) for (const j of owners)
      if (polys[i].id !== polys[j].id) bordered.add(find(i));
  // Parts joined by a road over the water, as if they were one: Turkey's two sides of the Bosporus.
  const JOINED = { 'turkey#1': 'turkey' };
  const name = {};
  const ids = [...new Set(Object.values(parts).map((p) => p.id))];
  for (const id of ids) {
    Object.keys(parts).filter((r) => parts[r].id === id && bordered.has(+r)).sort((a, b) => parts[b].area - parts[a].area)
      .forEach((r, k) => { const n = k ? `${id}#${k}` : id; name[r] = JOINED[n] ?? n; });
  }
  polys.forEach((p, i) => {
    const n = name[find(i)];
    if (n && n.includes('#')) ((PART_SHAPES[p.id] ??= {})[n] ??= []).push(p.coords);
  });
  const out = {};
  for (const owners of Object.values(byArc))
    for (const i of owners) for (const j of owners) {
      const a = name[find(i)], b = name[find(j)];
      if (polys[i].id !== polys[j].id) (out[a] ??= new Set()).add(b);
    }
  const sorted = Object.fromEntries(Object.keys(out).sort().map((id) => [id, [...out[id]].sort()]));
  writeFileSync(`${process.argv[3]}/borders.js`,
    [
      "// The neighbours over land of each part of a country (shared border lines in Natural Earth 1:50m,",
      "// public domain). A country's largest part is its id, the others id#1, id#2, ... by size.",
      '// Generated by tools/world-map.mjs: edit that and rerun it, not this file.',
      'const BORDERS = ' + JSON.stringify(sorted) + ';',
      '',
    ].join(String.fromCharCode(10)));
  console.log('borders', Object.keys(sorted).length, 'parts with land neighbours:',
    Object.keys(sorted).filter((p) => p.includes('#')).join(' '));
}

// Both maps have their edges at 169W, in the Bering Strait, so Russia and Alaska stay whole.
const dir = process.argv[3];
build(d3.geoEqualEarth().rotate([-11, 0]), 1000, 520, `${dir}/map.js`, 'Equal Earth, centred on 11E', `${dir}/lakes.js`);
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
  // Too small for the coarse level: no `c`, so the globe always draws it in detail. (Copying `d`
  // here would not do: it is in steps of FINE, and read as COARSE it covered the whole globe.)
  const coarse = encode(m, COARSE, COARSE_TOL);
  if (coarse.length) c.c = coarse;
}
globe.other.c = encode(otherLand, COARSE, COARSE_TOL);
const globeJson = JSON.stringify(globe);
console.log(`${dir}/globe.js`, 'countries', Object.keys(globe.countries).length, 'points', finePoints, '/', points,
  'bytes', globeJson.length);
writeFileSync(`${dir}/globe.js`,
  '// Natural Earth 1:50m admin-0 countries (public domain), unprojected, for the globe view.\n' +
  '// Ids are the quiz ids. Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
  'const GLOBE = ' + globeJson + ';\n');

// ---------- outlines: each country alone, for the outline quizzes ----------
// Written per region, as <region>/outlines.js (const <REGION>_OUTLINES = { id: path }); the world
// and middle-east quizzes merge them like names.js. Each country is drawn by itself in a 300×300
// box (shared/outline.js turns it into a picture), in an equal-area projection centred on it, so
// none is stretched. Parts far from the rest are left out (Alaska and Hawaii, French Guiana,
// Svalbard, the Canaries): starting from the biggest piece, a piece stays when it lies within
// GAP_KM of one that stays, so island countries like Indonesia and Japan stay whole. A country of
// only tiny islands spread far apart (Kiribati, the Maldives) would vanish to specks, so there
// each island too small to see is drawn as a dot instead.
IDS_OF.oceania.add('tuvalu'); // made up above
const BOX = 300, GAP_KM = 450;
const KEEP_ALL = new Set(['malaysia', 'kiribati', 'micronesia']); // apart by more than GAP_KM, but one country
// Islands that chain to the mainland within GAP_KM, but are not part of its familiar outline.
const DROP = { norway: ([, lat]) => lat > 73 }; // Bear Island, Svalbard
function outline(id, m) {
  let polys = m.type === 'Polygon' ? [m.coordinates] : m.coordinates;
  if (DROP[id]) polys = polys.filter((p) => !DROP[id](d3.geoCentroid({ type: 'Polygon', coordinates: p })));
  const area = (p) => d3.geoArea({ type: 'Polygon', coordinates: p });
  const big = polys.reduce((a, p) => (area(p) > area(a) ? p : a));
  const km = d3.geoAzimuthalEqualArea().scale(6371).translate([0, 0])
    .rotate(d3.geoCentroid({ type: 'Polygon', coordinates: big }).map((v) => -v));
  const boxes = polys.map((p) => d3.geoPath(km).bounds({ type: 'Polygon', coordinates: p }));
  const gap = (a, b) => Math.max(0, a[0][0] - b[1][0], b[0][0] - a[1][0], a[0][1] - b[1][1], b[0][1] - a[1][1]);
  const kept = new Set(KEEP_ALL.has(id) ? polys.keys() : [polys.indexOf(big)]);
  for (let grew = true; grew;) {
    grew = false;
    polys.forEach((p, i) => {
      if (!kept.has(i) && [...kept].some((k) => gap(boxes[i], boxes[k]) < GAP_KM)) { kept.add(i); grew = true; }
    });
  }
  const shape = { type: 'MultiPolygon', coordinates: polys.filter((_, i) => kept.has(i)) };
  const proj = d3.geoAzimuthalEqualArea().rotate(d3.geoCentroid(shape).map((v) => -v))
    .fitExtent([[8, 8], [BOX - 8, BOX - 8]], shape);
  const path = d3.geoPath(proj).digits(0);
  const parts = shape.coordinates.map((p) => ({ type: 'Polygon', coordinates: p }));
  const size = (p) => { const [[x0, y0], [x1, y1]] = path.bounds(p); return Math.max(x1 - x0, y1 - y0); };
  const specks = Math.max(...parts.map(size)) < 20; // even its biggest island is tiny
  const d = parts.map((p) => {
    if (!specks || size(p) >= 4) return path(p) || '';
    const [x, y] = path.centroid(p).map(Math.round);
    return `M${x - 4},${y}a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z`;
  }).join('');
  return { d: compact(d), dropped: polys.length - kept.size, specks };
}
const outlines = Object.fromEntries(Object.entries(shapes).map(([id, m]) => [id, outline(id, m)]));
console.log('outlines: parts left out', Object.entries(outlines).filter(([, o]) => o.dropped).map(([id, o]) => `${id} ${o.dropped}`).join(', '));
console.log('outlines drawn as dots:', Object.entries(outlines).filter(([, o]) => o.specks).map(([id]) => id).join(', '));
for (const r of REGIONS) {
  const name = r.toUpperCase().replace('-', '_') + '_OUTLINES';
  const json = JSON.stringify(Object.fromEntries([...IDS_OF[r]].sort().map((id) => [id, outlines[id].d])));
  console.log(`${r}/outlines.js`, IDS_OF[r].size, 'bytes', json.length);
  writeFileSync(`${r}/outlines.js`,
    '// Each country\'s outline alone, in a 300×300 box (see shared/outline.js), from Natural Earth\n' +
    '// 1:50m (public domain). Ids are the quiz ids.\n' +
    '// Generated by tools/world-map.mjs: edit that and rerun it, not this file.\n' +
    `const ${name} = ${json.replace(/","/g, '",\n"')};\n`);
}
