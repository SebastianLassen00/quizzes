// Makes denmark/map-kommuner.js (the 98 kommuner) and denmark/map-regions.js (the 5 regions,
// each joined from its kommuner) from geoBoundaries' Denmark ADM2 (public domain, from Wikimedia
// Commons' Map_DK.svg). Run once, by hand, when the map should change. Needs the libraries in a
// throwaway folder outside the repo (the repo has no npm), and the boundaries as GeoJSON
// (geoBoundaries-DNK-ADM2.geojson, via geoboundaries.org/api/current/gbOpen/DNK/ADM2/):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/denmark-map.mjs <tmp>/node_modules <path>/geoBoundaries-DNK-ADM2.geojson denmark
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
const adm2 = JSON.parse(readFileSync(process.argv[3], 'utf8'));

// Quiz id: the kommune's Danish name in plain lower-case letters ("hojetaastrup", "aero").
const slug = (s) => s.toLowerCase().replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/å/g, 'aa').replace(/[^a-z]/g, '');
const ALIAS = { copenhagen: 'kobenhavn' };
// Which region each kommune belongs to (by quiz id).
const REGIONS = {
  hovedstaden: 'albertslund allerod ballerup bornholm brondby dragor egedal fredensborg frederiksberg ' +
    'frederikssund fureso gentofte gladsaxe glostrup gribskov halsnaes helsingor herlev hillerod hvidovre ' +
    'hojetaastrup horsholm ishoj kobenhavn lyngbytaarbaek rudersdal rodovre taarnby vallensbaek',
  sjaelland: 'faxe greve guldborgsund holbaek kalundborg koge lejre lolland naestved odsherred ringsted ' +
    'roskilde slagelse solrod soro stevns vordingborg',
  syddanmark: 'aabenraa assens billund esbjerg fano fredericia faaborgmidtfyn haderslev kerteminde kolding ' +
    'langeland middelfart nordfyn nyborg odense svendborg sonderborg tonder varde vejen vejle aero',
  midtjylland: 'favrskov hedensted herning holstebro horsens ikastbrande lemvig norddjurs odder randers ' +
    'ringkobingskjern samso silkeborg skanderborg skive struer syddjurs viborg aarhus',
  nordjylland: 'bronderslev frederikshavn hjorring jammerbugt laeso mariagerfjord morso rebild thisted ' +
    'vesthimmerland aalborg',
};
const regionOf = {};
for (const [r, ks] of Object.entries(REGIONS)) for (const k of ks.split(' ')) regionOf[k] = r;

const kommuner = {}, regions = {};
for (const f of adm2.features) {
  const id = ALIAS[slug(f.properties.shapeName)] || slug(f.properties.shapeName);
  if (!regionOf[id]) throw new Error('No region for ' + f.properties.shapeName + ' (' + id + ')');
  kommuner[id] = [f.geometry];
  (regions[regionOf[id]] ??= []).push(f.geometry);
}
const missing = Object.keys(regionOf).filter((id) => !kommuner[id]);
if (missing.length) throw new Error('Not in the data: ' + missing.join(', '));

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Denmark'));
const proj = () => lib.d3.geoConicEqualArea().parallels([55, 57]).rotate([-11, 0]);
const about = (what) => [
  `Denmark's ${what} from geoBoundaries DNK ADM2 (public domain, from Wikimedia Commons' Map_DK.svg),`,
  'neighbours from Natural Earth 1:50m (public domain), projected once offline (conic equal-area',
  'around 11E). Ids are the quiz ids.',
];
const dir = process.argv[4];
writeMap(`${dir}/map-kommuner.js`, makeMap(lib, {
  parts: kommuner, other: neighbours, proj: proj(), W: 1000, H: 0, minArea: 0.05, dotArea: 100,
}), about('kommuner'), 'tools/denmark-map.mjs');
writeMap(`${dir}/map-regions.js`, makeMap(lib, {
  parts: regions, other: neighbours, proj: proj(), W: 1000, H: 0, minArea: 0.05, dotArea: 100,
}), about('regions, each joined from its kommuner'), 'tools/denmark-map.mjs');
