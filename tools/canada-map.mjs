// Makes canada/map.js (the 10 provinces and 3 territories) from Natural Earth data (public domain).
// Run once, by hand, when the map should change. Needs the libraries in a throwaway folder outside
// the repo (the repo has no npm), and Natural Earth's 1:10m states and provinces as GeoJSON
// (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/canada-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson canada/map.js
// The Arctic islands are thousands of skerries the map can't show: islands under 500 km² are left out.
import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { makeMap, writeMap, dropIslets } from './admin-map.mjs';
const require = createRequire(process.argv[2] + '/');
const world = require('world-atlas/countries-50m.json');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};
const admin1 = JSON.parse(readFileSync(process.argv[3], 'utf8'));

// ISO 3166-2 code (CA-xx) → quiz id.
const IDS = {
  BC: 'british-columbia', AB: 'alberta', SK: 'saskatchewan', MB: 'manitoba', ON: 'ontario', QC: 'quebec',
  NB: 'new-brunswick', NS: 'nova-scotia', PE: 'prince-edward-island', NL: 'newfoundland-and-labrador',
  YT: 'yukon', NT: 'northwest-territories', NU: 'nunavut',
};
const parts = {};
for (const f of admin1.features) {
  if (f.properties.adm0_a3 !== 'CAN') continue;
  const id = IDS[f.properties.iso_3166_2.replace('CA-', '')];
  if (!id) throw new Error('unknown province ' + f.properties.iso_3166_2 + ' ' + f.properties.name);
  (parts[id] ||= []).push(dropIslets(f.geometry, 500));
}
const missing = Object.values(IDS).filter((id) => !parts[id]);
if (missing.length) throw new Error('no shape for ' + missing.join(', '));

// Only the countries near enough to show: the rest of the world would cost bytes for nothing.
const NEAR = ['United States of America', 'Greenland', 'Russia', 'Iceland', 'Mexico', 'Cuba', 'Bahamas'];
const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => NEAR.includes(g.properties.name)));
const map = makeMap(lib, {
  // Statistics Canada's Lambert conformal conic: standard parallels 49N and 77N, centred on 91.87W.
  parts, other: neighbours, proj: lib.d3.geoConicConformal().parallels([49, 77]).rotate([91.87, 0]),
  W: 1000, H: 0, minArea: 1, dotArea: 150,
});
writeMap(process.argv[4], map, [
  'Canada\'s provinces and territories from Natural Earth 1:10m states and provinces, neighbours from',
  '1:50m (public domain), projected once offline (Statistics Canada Lambert). Ids are the quiz ids.',
], 'tools/canada-map.mjs');
