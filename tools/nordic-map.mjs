// Makes scandinavia/map.js (Denmark's 5 regions, Sweden's 21 län and Norway's 15 fylker) or
// nordic/map.js (those, Finland's 19 regions and Iceland's 8): Denmark, Sweden and Iceland from
// Natural Earth (public domain), Norway's fylker of 2024 from Kartverket (CC BY 4.0, see
// tools/norway-fylker.mjs), Finland's regions of 2026 from Statistics Finland (CC BY 4.0, see
// tools/finland-map.mjs). Run once, by hand, when a map should change. Needs the libraries in a
// throwaway folder outside the repo (the repo has no npm) and the three sources as GeoJSON:
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/nordic-map.mjs <tmp>/node_modules <ne_10m_admin_1_states_provinces.geojson> <Fylker-L.geojson> <maakunta.json> scandinavia scandinavia/map.js
//   node tools/nordic-map.mjs <tmp>/node_modules <ne_10m_admin_1_states_provinces.geojson> <Fylker-L.geojson> <maakunta.json> nordic nordic/map.js
// The ids are those of the countries' names.js.
// Where two sources meet, the borders are made one line (tools/snap.mjs): Finland's onto Norway's,
// Sweden's onto both. 2 km is close enough near the coasts where those borders reach the sea
// (Svinesund at 59N, Tornio at 66N), 6 km on the land borders, where Natural Earth is further off.
import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { makeMap, writeMap } from './admin-map.mjs';
import { fylkerParts } from './norway-fylker.mjs';
import { neParts, finlandParts } from './nordic-parts.mjs';
import { snapper } from './snap.mjs';
const require = createRequire(process.argv[2] + '/');
const world = require('world-atlas/countries-50m.json');
const lib = {
  d3: require('d3-geo'), topology: require('topojson-server').topology,
  presimplify: require('topojson-simplify').presimplify, simplify: require('topojson-simplify').simplify,
  merge: require('topojson-client').merge,
};
const [, , , nePath, fylkerPath, finlandPath, which, out] = process.argv;
const nordic = which === 'nordic';
if (!nordic && which !== 'scandinavia') throw new Error('Say scandinavia or nordic, not ' + which);

const norway = fylkerParts(JSON.parse(readFileSync(fylkerPath, 'utf8')));
const finland = {};
if (nordic) {
  const snapToNorway = snapper([[norway, () => 6]]);
  for (const [id, gs] of Object.entries(finlandParts(JSON.parse(readFileSync(finlandPath, 'utf8'))))) {
    finland[id] = gs.map(snapToNorway);
  }
}
const snapSweden = snapper([[norway, (lat) => lat < 60 ? 2 : 6], [finland, (lat) => lat < 66 ? 2 : 6]]);
const admin1 = JSON.parse(readFileSync(nePath, 'utf8'));
const swedish = new Set(Object.keys(neParts(admin1, ['SWE'])));
const parts = { ...norway };
// Natural Earth's places in its own order (the order changes the file, not the map).
for (const [id, gs] of Object.entries(neParts(admin1, nordic ? ['DNK', 'SWE', 'ISL'] : ['DNK', 'SWE']))) {
  if (parts[id]) throw new Error('Two places with id ' + id);
  parts[id] = swedish.has(id) ? gs.map(snapSweden) : gs;
}
for (const [id, gs] of Object.entries(finland)) {
  if (parts[id]) throw new Error('Two places with id ' + id);
  parts[id] = gs;
}

const COUNTRIES = nordic ? ['Denmark', 'Sweden', 'Norway', 'Finland', 'Åland', 'Iceland'] : ['Denmark', 'Sweden', 'Norway'];
const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => !COUNTRIES.includes(g.properties.name)));
const map = makeMap(lib, {
  parts, other: neighbours,
  proj: nordic ? lib.d3.geoConicEqualArea().parallels([58, 68]).rotate([-4, 0]) : lib.d3.geoConicEqualArea().parallels([57, 67]).rotate([-15, 0]),
  W: nordic ? 1000 : 800, H: 0, minArea: 0.3, dotArea: 150,
});
writeMap(out, map, nordic ? [
  'Denmark\'s regions, Sweden\'s län and Iceland\'s regions from Natural Earth 1:10m states and',
  'provinces, Norway\'s fylker (2024) from Kartverket (CC BY 4.0, via github.com/robhop/fylker-og-kommuner),',
  'Finland\'s regions (2026) from Statistics Finland (CC BY 4.0), neighbours from Natural Earth 1:50m',
  '(public domain), projected once offline (conic equal-area around 4E). Ids are the quiz ids.',
] : [
  'Denmark\'s regions and Sweden\'s län from Natural Earth 1:10m states and provinces, Norway\'s',
  'fylker (2024) from Kartverket (CC BY 4.0, via github.com/robhop/fylker-og-kommuner), neighbours',
  'from Natural Earth 1:50m (public domain), projected once offline (conic equal-area around 15E).',
  'Ids are the quiz ids.',
], 'tools/nordic-map.mjs');
