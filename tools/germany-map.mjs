// Makes germany/map.js (the 16 Länder) from Natural Earth data (public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), and Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/germany-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson germany/map.js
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

// Quiz id by Natural Earth's (German) name.
const IDS = {
  'Baden-Württemberg': 'baden-wurttemberg', Bayern: 'bavaria', Berlin: 'berlin', Brandenburg: 'brandenburg',
  Bremen: 'bremen', Hamburg: 'hamburg', Hessen: 'hesse', 'Mecklenburg-Vorpommern': 'mecklenburg-vorpommern',
  Niedersachsen: 'lower-saxony', 'Nordrhein-Westfalen': 'north-rhine-westphalia',
  'Rheinland-Pfalz': 'rhineland-palatinate', Saarland: 'saarland', Sachsen: 'saxony',
  'Sachsen-Anhalt': 'saxony-anhalt', 'Schleswig-Holstein': 'schleswig-holstein', Thüringen: 'thuringia',
};
const parts = {};
for (const f of admin1.features) {
  if (f.properties.adm0_a3 !== 'DEU') continue;
  const id = IDS[f.properties.name];
  if (!id) throw new Error('No id for ' + f.properties.name);
  (parts[id] ||= []).push(f.geometry);
}

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Germany'));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([48, 54]).rotate([-10.5, 0]),
  W: 800, H: 0, minArea: 0.15, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Germany\'s Länder from Natural Earth 1:10m states and provinces, neighbours from 1:50m',
  '(public domain), projected once offline (conic equal-area around 10.5E). Ids are the quiz ids.',
], 'tools/germany-map.mjs');
