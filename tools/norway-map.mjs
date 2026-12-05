// Makes norway/map.js (the 15 fylker of 2024) from Kartverket's county borders (CC BY 4.0); see
// tools/norway-fylker.mjs for where to get them. Run once, by hand, when the map should change.
// Needs the libraries in a throwaway folder outside the repo (the repo has no npm):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/norway-map.mjs <tmp>/node_modules <path>/Fylker-L.geojson norway/map.js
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
const parts = fylkerParts(JSON.parse(readFileSync(process.argv[3], 'utf8')));

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Norway'));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([60, 68]).rotate([-15, 0]),
  W: 800, H: 0, minArea: 0.15, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Norway\'s fylker (2024) from Kartverket (CC BY 4.0, via github.com/robhop/fylker-og-kommuner),',
  'neighbours from Natural Earth 1:50m (public domain), projected once offline (conic equal-area',
  'around 15E). Ids are the quiz ids.',
], 'tools/norway-map.mjs');
