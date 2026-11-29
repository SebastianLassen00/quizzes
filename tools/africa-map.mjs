// Makes africa/map.js from Natural Earth data. Run once, by hand, when the map should change.
// Needs the libraries in a throwaway folder outside the repo (the repo has no npm):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3
//   node tools/africa-map.mjs <tmp>/node_modules africa/map.js
// Copied from tools/europe-map.mjs; see there for how to make another region.
import { createRequire } from 'module';
import { writeFileSync } from 'fs';
const require = createRequire(process.argv[2] + '/');
const topo = require('world-atlas/countries-50m.json');
const { feature, merge } = require('topojson-client');
const d3 = require('d3-geo');

// source name -> quiz id
const SRC = {
  'Algeria':'algeria','Angola':'angola','Benin':'benin','Botswana':'botswana','Burkina Faso':'burkinafaso',
  'Burundi':'burundi','Cabo Verde':'capeverde','Cameroon':'cameroon','Central African Rep.':'car','Chad':'chad',
  'Comoros':'comoros','Congo':'congo','Dem. Rep. Congo':'drc',"Côte d'Ivoire":'ivorycoast','Djibouti':'djibouti',
  'Egypt':'egypt','Eq. Guinea':'eqguinea','Eritrea':'eritrea','eSwatini':'eswatini','Ethiopia':'ethiopia',
  'Gabon':'gabon','Gambia':'gambia','Ghana':'ghana','Guinea':'guinea','Guinea-Bissau':'guineabissau',
  'Kenya':'kenya','Lesotho':'lesotho','Liberia':'liberia','Libya':'libya','Madagascar':'madagascar',
  'Malawi':'malawi','Mali':'mali','Mauritania':'mauritania','Mauritius':'mauritius','Morocco':'morocco',
  'Mozambique':'mozambique','Namibia':'namibia','Niger':'niger','Nigeria':'nigeria','Rwanda':'rwanda',
  'São Tomé and Principe':'saotome','Senegal':'senegal','Seychelles':'seychelles','Sierra Leone':'sierraleone',
  'Somalia':'somalia','Somaliland':'somalia','South Africa':'southafrica','S. Sudan':'southsudan',
  'Sudan':'sudan','Tanzania':'tanzania','Togo':'togo','Tunisia':'tunisia','Uganda':'uganda',
  'W. Sahara':'westernsahara','Zambia':'zambia','Zimbabwe':'zimbabwe',
};
const DOTS = ['capeverde','comoros','mauritius','saotome','seychelles'];
// Far-off islands (South Africa's Prince Edward Islands) are left out so each country's shape
// stays on the map: only parts inside this lon/lat box are kept.
const KEEP = [-30, -40, 65, 40];

const W = 900, H = 1000;
const frame = { type:'MultiPoint', coordinates: [] };
for (let lon=-26; lon<=58; lon+=3) for (let lat=-36; lat<=38; lat+=3) frame.coordinates.push([lon,lat]);
const proj = d3.geoAzimuthalEqualArea().rotate([-17,0]).fitExtent([[10,10],[W-10,H-10]], frame);
proj.clipExtent([[-700,-500],[W+700,H+500]]);
const path = d3.geoPath(proj).digits(1);

function dropFarIslands(geo) {
  if (geo.type !== 'MultiPolygon') return geo;
  const inside = ([lon, lat]) => lon > KEEP[0] && lat > KEEP[1] && lon < KEEP[2] && lat < KEEP[3];
  return { type: 'MultiPolygon',
    coordinates: geo.coordinates.filter(poly => inside(d3.geoCentroid({ type: 'Polygon', coordinates: poly }))) };
}

const geoms = topo.objects.countries.geometries;
const byId = {};
const other = [];
for (const g of geoms) {
  const id = SRC[g.properties.name];
  if (id) (byId[id] ??= []).push(g); else other.push(g);
}
// Natural Earth draws Morocco with the Moroccan-held part of Western Sahara, and "W. Sahara" as
// only the strip east of the berm. Join the two, then cut at the real border, 27°40'N.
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
const greaterMorocco = merge(topo, [...byId.morocco, ...byId.westernsahara]);
const SPLIT = { morocco: clipAtBorder(greaterMorocco, true), westernsahara: clipAtBorder(greaterMorocco, false) };

const out = { w: W, h: H, countries: {}, other: '' };
for (const [id, gs] of Object.entries(byId)) {
  const m = SPLIT[id] || dropFarIslands(merge(topo, gs));
  const d = path(m) || '';
  const c = { d };
  if (DOTS.includes(id)) { const p = proj(d3.geoCentroid(m)); c.dot = [Math.round(p[0]*10)/10, Math.round(p[1]*10)/10]; }
  out.countries[id] = c;
}
out.other = d3.geoPath(proj).digits(0)(merge(topo, other)) || '';
const missing = [...new Set(Object.values(SRC))].filter(id => !out.countries[id] || !out.countries[id].d);
console.log('countries', Object.keys(out.countries).length, 'missing', missing);
const json = JSON.stringify(out);
console.log('bytes', json.length);
writeFileSync(process.argv[3],
  '// Natural Earth 1:50m admin-0 countries (public domain), projected once offline\n' +
  '// (Lambert azimuthal equal-area around 17E 0N). Ids are the quiz ids.\n' +
  '// Generated by tools/africa-map.mjs: edit that and rerun it, not this file.\n' +
  'const MAP = ' + json + ';\n');
