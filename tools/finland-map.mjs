// Makes finland/map.js (the 19 regions, maakunnat) from Statistics Finland's region borders for
// 2026 (CC BY 4.0), which have the moves of 2021 (Iitti to Päijät-Häme, Kuhmoinen to Pirkanmaa)
// that Natural Earth lacks. Run once, by hand, when the map should change. Needs the libraries in a
// throwaway folder outside the repo (the repo has no npm), and the borders as GeoJSON:
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   curl -o <path>/maakunta.json "https://geo.stat.fi/geoserver/tilastointialueet/wfs?service=WFS&version=2.0.0&request=GetFeature&typeName=tilastointialueet:maakunta1000k_2026&outputFormat=json&srsName=EPSG:4326"
//   node tools/finland-map.mjs <tmp>/node_modules <path>/maakunta.json finland/map.js
import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { makeMap, writeMap } from './admin-map.mjs';
import { finlandParts } from './nordic-parts.mjs';
const require = createRequire(process.argv[2] + '/');
const world = require('world-atlas/countries-50m.json');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};
const regions = JSON.parse(readFileSync(process.argv[3], 'utf8'));

const parts = finlandParts(regions);

// Natural Earth 1:50m has Åland apart from Finland.
const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => !['Finland', 'Åland'].includes(g.properties.name)));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([61, 68]).rotate([-26, 0]),
  W: 800, H: 0, minArea: 0.15, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Finland\'s regions (2026) from Statistics Finland (CC BY 4.0), neighbours from Natural Earth',
  '1:50m (public domain), projected once offline (conic equal-area around 26E). Ids are the quiz ids.',
], 'tools/finland-map.mjs');
