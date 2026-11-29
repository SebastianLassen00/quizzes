// Makes usa/map.js (the 50 states) from us-atlas (US Census boundaries, public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm):
//   npm install --prefix <tmp> us-atlas@3 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/usa-map.mjs <tmp>/node_modules usa/map.js
// Alaska and Hawaii are drawn as insets (d3's Albers USA), like on most maps of the US.
import { createRequire } from 'module';
import { makeMap, writeMap } from './admin-map.mjs';
const require = createRequire(process.argv[2] + '/');
const us = require('us-atlas/states-10m.json');
const { feature } = require('topojson-client');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};

// Quiz id: the state's name in lower case without spaces ("newyork"). DC and the territories
// are not states, so they are left out.
const parts = {};
for (const f of feature(us, us.objects.states).features) {
  if (+f.id > 56 || f.id === '11') continue;
  parts[f.properties.name.toLowerCase().replace(/ /g, '')] = [f.geometry];
}

const map = makeMap(lib, {
  parts, other: null, proj: lib.d3.geoAlbersUsa(), W: 1000, H: 0, minArea: 0.15, dotArea: 400,
});
writeMap(process.argv[3], map, [
  'US states from us-atlas (US Census Bureau boundaries, public domain), projected once offline',
  '(Albers USA, with Alaska and Hawaii as insets). Ids are the quiz ids.',
], 'tools/usa-map.mjs');
