// Makes scandinavia/map.js: Denmark's 5 regions and Sweden's 21 län from Natural Earth (public
// domain), Norway's 15 fylker of 2024 from Kartverket (CC BY 4.0, see tools/norway-fylker.mjs).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector) and
// Kartverket's Fylker-L.geojson:
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/scandinavia-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson <path>/Fylker-L.geojson scandinavia/map.js
// The ids are those of denmark/names.js, sweden/names.js and norway/names.js.
import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { makeMap, writeMap } from './admin-map.mjs';
import { fylkerParts } from './norway-fylker.mjs';
const require = createRequire(process.argv[2] + '/');
const world = require('world-atlas/countries-50m.json');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};
const admin1 = JSON.parse(readFileSync(process.argv[3], 'utf8'));
const norway = fylkerParts(JSON.parse(readFileSync(process.argv[4], 'utf8')));
const parts = { ...norway };

// Denmark's regions by Natural Earth's name (which misspells Sjælland).
const DK = { Hovedstaden: 'hovedstaden', 'Sjaælland': 'sjaelland', Syddanmark: 'syddanmark', Midtjylland: 'midtjylland', Nordjylland: 'nordjylland' };
// Sweden's län: the Swedish name in plain lower-case letters, as tools/sweden-map.mjs.
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ /g, '-');
for (const f of admin1.features) {
  const a3 = f.properties.adm0_a3;
  if (a3 !== 'DNK' && a3 !== 'SWE') continue;
  const id = a3 === 'DNK' ? DK[f.properties.name] : slug(f.properties.name);
  if (!id) throw new Error('No id for ' + f.properties.name);
  if (parts[id]) throw new Error('Two places with id ' + id);
  parts[id] = [a3 === 'SWE' ? snapToNorway(f.geometry) : f.geometry];
}

// The two sources draw the Norway–Sweden border a little apart, which would leave thin gaps (or
// overlaps) between the län and the fylker. So each point of a län within snapKm of a fylke's
// line moves onto that line (2 km near the coast at Svinesund, 6 km on the land border further
// north, where Natural Earth is further off), and between two such points the län follows the fylke's own points:
// the border becomes the same line in both, which the topology then keeps as one.
function snapToNorway(g) {
  const snapKm = (lat) => lat < 60 ? 2 : 6, CELL = 0.05;
  const cell = (x, y) => Math.floor(x / CELL) + ',' + Math.floor(y / CELL);
  if (!snapToNorway.grid) {
    // Each segment of every fylke's rings, filed under each grid cell its box (plus 6 km) touches.
    const grid = snapToNorway.grid = new Map();
    for (const geoms of Object.values(norway)) for (const geom of geoms) for (const poly of geom.coordinates) for (const ring of poly) {
      for (let i = 0; i < ring.length - 1; i++) {
        const [[x1, y1], [x2, y2]] = [ring[i], ring[i + 1]];
        const mx = Math.ceil(6 / (111.32 * CELL * Math.cos(Math.max(y1, y2) * Math.PI / 180))), my = 2;
        for (let x = Math.floor(Math.min(x1, x2) / CELL) - mx; x <= Math.floor(Math.max(x1, x2) / CELL) + mx; x++) {
          for (let y = Math.floor(Math.min(y1, y2) / CELL) - my; y <= Math.floor(Math.max(y1, y2) / CELL) + my; y++) {
            const key = x + ',' + y;
            if (!grid.has(key)) grid.set(key, []);
            grid.get(key).push({ ring, i });
          }
        }
      }
    }
  }
  // The nearest point on a fylke's line, within snapKm: { p, ring, i } (on segment i), or null.
  const nearest = ([lon, lat]) => {
    let best = null, bestKm = snapKm(lat);
    const k = Math.cos(lat * Math.PI / 180);
    for (const { ring, i } of snapToNorway.grid.get(cell(lon, lat)) || []) {
      const [[x1, y1], [x2, y2]] = [ring[i], ring[i + 1]];
      const ax = (x2 - x1) * k, ay = y2 - y1, px = (lon - x1) * k, py = lat - y1;
      const t = Math.max(0, Math.min(1, (px * ax + py * ay) / (ax * ax + ay * ay || 1)));
      const km = Math.hypot(px - t * ax, py - t * ay) * 111.32;
      if (km < bestKm) {
        bestKm = km;
        best = { p: t === 0 ? ring[i] : t === 1 ? ring[i + 1] : [x1 + t * (x2 - x1), y1 + t * (y2 - y1)], ring, i };
      }
    }
    return best;
  };
  const snapRing = (ring) => {
    const snaps = ring.map(nearest), out = [];
    ring.forEach((p, j) => {
      const v = snaps[j], prev = snaps[j - 1], next = snaps[j + 1];
      if (v && prev && v.ring === prev.ring) {
        // Follow the fylke's points from the last snapped one, the shorter way round.
        const n = v.ring.length - 1, fwd = (v.i - prev.i + n) % n;
        if (fwd <= n - fwd) for (let s = 1; s <= fwd; s++) out.push(v.ring[(prev.i + s) % n]);
        else for (let s = 0; s < n - fwd; s++) out.push(v.ring[(prev.i - s + n) % n]);
        // Inside a run along one line only the fylke's points are needed.
        if (!(next && next.ring === v.ring)) out.push(v.p);
      } else out.push(v ? v.p : p);
    });
    const ok = out.filter((p, i) => i === 0 || p[0] !== out[i - 1][0] || p[1] !== out[i - 1][1]);
    const [a, b] = [ok[0], ok[ok.length - 1]];
    if (a[0] !== b[0] || a[1] !== b[1]) ok.push(a);
    return ok;
  };
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  return { type: 'MultiPolygon', coordinates: polys.map((poly) => poly.map(snapRing)) };
}

const SCANDINAVIA = ['Denmark', 'Sweden', 'Norway'];
const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => !SCANDINAVIA.includes(g.properties.name)));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([57, 67]).rotate([-15, 0]),
  W: 800, H: 0, minArea: 0.3, dotArea: 150,
});
writeMap(process.argv[5], map, [
  'Denmark\'s regions and Sweden\'s län from Natural Earth 1:10m states and provinces, Norway\'s',
  'fylker (2024) from Kartverket (CC BY 4.0, via github.com/robhop/fylker-og-kommuner), neighbours',
  'from Natural Earth 1:50m (public domain), projected once offline (conic equal-area around 15E).',
  'Ids are the quiz ids.',
], 'tools/scandinavia-map.mjs');
