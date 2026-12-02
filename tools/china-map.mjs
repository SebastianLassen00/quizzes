// Makes china/map.js (the 34 provincial-level divisions) from Natural Earth data (public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), and Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/china-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson china/map.js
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

// Quiz id: the English name in lower case without spaces ("innermongolia", "tibet").
// Natural Earth has Hong Kong, Macau and Taiwan as countries of their own, split into districts
// and counties: each is joined into one place here. The Paracel Islands, far out in the South
// China Sea, are left out so the map stays on the mainland.
const whole = { HKG: 'hongkong', MAC: 'macau', TWN: 'taiwan' };
const parts = {};
for (const f of admin1.features) {
  const p = f.properties;
  let id;
  if (whole[p.adm0_a3]) id = whole[p.adm0_a3];
  else if (p.adm0_a3 === 'CHN' && p.name_en !== 'Paracel Islands') id = p.name_en.toLowerCase().replace(/ /g, '');
  else continue;
  (parts[id] ||= []).push(f.geometry);
}

// The neighbours cover a huge area (most of Asia), so they are simplified first (weights in square
// degrees): they are only grey.
const coarse = lib.simplify(lib.presimplify(world), 0.01);
const neighbours = lib.merge(coarse, coarse.objects.countries.geometries.filter(
  (g) => !['China', 'Taiwan'].includes(g.properties.name)));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([25, 47]).rotate([-105, 0]),
  W: 1000, H: 0, minArea: 1, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'China\'s provincial-level divisions (with Hong Kong, Macau and Taiwan) from Natural Earth 1:10m',
  'states and provinces, neighbours from 1:50m (public domain), projected once offline (conic',
  'equal-area around 105E). Ids are the quiz ids.',
], 'tools/china-map.mjs');
