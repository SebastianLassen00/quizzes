// Makes japan/map.js (the 47 prefectures) from Natural Earth data (public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), and Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/japan-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson japan/map.js
import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { makeMap, writeMap } from './admin-map.mjs';
const require = createRequire(process.argv[2] + '/');
const world = require('world-atlas/countries-50m.json');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};
const admin1 = JSON.parse(readFileSync(process.argv[3], 'utf8'));

// Quiz id: the prefecture's name without long vowel marks, in lower case ("hokkaido", "kyoto").
// Tokyo's Ogasawara islands, 1000 km out in the Pacific, are left out so the map stays on Japan.
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const parts = {};
for (const f of admin1.features) {
  if (f.properties.adm0_a3 !== 'JPN') continue;
  const id = slug(f.properties.name);
  let g = f.geometry;
  if (id === 'tokyo' && g.type === 'MultiPolygon') {
    g = { type: 'MultiPolygon', coordinates: g.coordinates.filter((poly) => poly[0][0][1] > 32) };
  }
  parts[id] = [g];
}

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Japan'));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([30, 42]).rotate([-136, 0]),
  W: 1000, H: 0, minArea: 0.15, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Japan\'s prefectures from Natural Earth 1:10m states and provinces, neighbours from 1:50m',
  '(public domain), projected once offline (conic equal-area around 136E). Ids are the quiz ids.',
], 'tools/japan-map.mjs');
