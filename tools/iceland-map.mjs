// Makes iceland/map.js (the 8 regions, landshlutar) from Natural Earth data (public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), and Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/iceland-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson iceland/map.js
import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { makeMap, writeMap } from './admin-map.mjs';
import { neParts } from './nordic-parts.mjs';
const require = createRequire(process.argv[2] + '/');
const world = require('world-atlas/countries-50m.json');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};
const admin1 = JSON.parse(readFileSync(process.argv[3], 'utf8'));

// Natural Earth has Reykjavík apart from the rest of the capital region; neParts joins them.
const parts = neParts(admin1, ['ISL']);

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Iceland'));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([63.5, 66]).rotate([19, 0]),
  W: 800, H: 0, minArea: 0.15, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Iceland\'s regions from Natural Earth 1:10m states and provinces, neighbours from 1:50m',
  '(public domain), projected once offline (conic equal-area around 19W). Ids are the quiz ids.',
], 'tools/iceland-map.mjs');
