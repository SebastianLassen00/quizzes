// Makes oman/map.js (the 11 governorates, muhafazat) from Natural Earth data (public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), and Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/oman-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson oman/map.js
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

// Natural Earth's name → quiz id.
const IDS = {
  'Muscat': 'muscat', 'Dhofar': 'dhofar', 'Musandam': 'musandam', 'Al Buraymi': 'buraimi',
  'Ad Dakhliyah': 'dakhiliyah', 'Al Batnah North': 'north-batinah', 'Al Batnah South': 'south-batinah',
  'Ash Sharqiyah North': 'north-sharqiyah', 'Ash Sharqiyah South': 'south-sharqiyah',
  'Al Dhahira': 'dhahirah', 'Al Wusta': 'wusta',
};
const parts = {};
for (const f of admin1.features) {
  if (f.properties.adm0_a3 !== 'OMN') continue;
  const id = IDS[f.properties.name];
  if (!id) throw new Error('unknown governorate ' + f.properties.name);
  parts[id] = [f.geometry];
}

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Oman'));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([18, 24]).rotate([-56, 0]),
  W: 800, H: 0, minArea: 0.15, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Oman\'s governorates from Natural Earth 1:10m states and provinces, neighbours from 1:50m',
  '(public domain), projected once offline (conic equal-area around 56E). Ids are the quiz ids.',
], 'tools/oman-map.mjs');
