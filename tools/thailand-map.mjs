// Makes thailand/map.js (the 77 provinces, changwat, Bangkok included) from Natural Earth data
// (public domain). Run once, by hand, when the map should change. Needs the libraries in a
// throwaway folder outside the repo (the repo has no npm), and Natural Earth's 1:10m states and
// provinces as GeoJSON (ne_10m_admin_1_states_provinces.geojson, from github.com/nvkelso/natural-earth-vector):
//   npm install --prefix <tmp> world-atlas@2 d3-geo@3 topojson-client@3 topojson-server@3 topojson-simplify@3
//   node tools/thailand-map.mjs <tmp>/node_modules <path>/ne_10m_admin_1_states_provinces.geojson thailand/map.js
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

// ISO 3166-2 code (TH-nn) → quiz id. Natural Earth's spellings vary, the codes don't.
const IDS = {
  10: 'bangkok', 11: 'samut-prakan', 12: 'nonthaburi', 13: 'pathum-thani', 14: 'ayutthaya', 15: 'ang-thong',
  16: 'lopburi', 17: 'sing-buri', 18: 'chai-nat', 19: 'saraburi', 20: 'chonburi', 21: 'rayong', 22: 'chanthaburi',
  23: 'trat', 24: 'chachoengsao', 25: 'prachinburi', 26: 'nakhon-nayok', 27: 'sa-kaeo', 30: 'nakhon-ratchasima',
  31: 'buriram', 32: 'surin', 33: 'sisaket', 34: 'ubon-ratchathani', 35: 'yasothon', 36: 'chaiyaphum',
  37: 'amnat-charoen', 38: 'bueng-kan', 39: 'nong-bua-lamphu', 40: 'khon-kaen', 41: 'udon-thani', 42: 'loei',
  43: 'nong-khai', 44: 'maha-sarakham', 45: 'roi-et', 46: 'kalasin', 47: 'sakon-nakhon', 48: 'nakhon-phanom',
  49: 'mukdahan', 50: 'chiang-mai', 51: 'lamphun', 52: 'lampang', 53: 'uttaradit', 54: 'phrae', 55: 'nan',
  56: 'phayao', 57: 'chiang-rai', 58: 'mae-hong-son', 60: 'nakhon-sawan', 61: 'uthai-thani', 62: 'kamphaeng-phet',
  63: 'tak', 64: 'sukhothai', 65: 'phitsanulok', 66: 'phichit', 67: 'phetchabun', 70: 'ratchaburi',
  71: 'kanchanaburi', 72: 'suphanburi', 73: 'nakhon-pathom', 74: 'samut-sakhon', 75: 'samut-songkhram',
  76: 'phetchaburi', 77: 'prachuap-khiri-khan', 80: 'nakhon-si-thammarat', 81: 'krabi', 82: 'phang-nga',
  83: 'phuket', 84: 'surat-thani', 85: 'ranong', 86: 'chumphon', 90: 'songkhla', 91: 'satun', 92: 'trang',
  93: 'phatthalung', 94: 'pattani', 95: 'yala', 96: 'narathiwat',
};
const parts = {};
for (const f of admin1.features) {
  if (f.properties.adm0_a3 !== 'THA') continue;
  const id = IDS[f.properties.iso_3166_2.replace('TH-', '')];
  if (!id) throw new Error('unknown province ' + f.properties.iso_3166_2 + ' ' + f.properties.name);
  (parts[id] ||= []).push(f.geometry);
}
const missing = Object.values(IDS).filter((id) => !parts[id]);
if (missing.length) throw new Error('no shape for ' + missing.join(', '));

const neighbours = lib.merge(world, world.objects.countries.geometries.filter((g) => g.properties.name !== 'Thailand'));
const map = makeMap(lib, {
  parts, other: neighbours, proj: lib.d3.geoConicEqualArea().parallels([8, 18]).rotate([-101, 0]),
  W: 600, H: 0, minArea: 0.1, dotArea: 60,
});
writeMap(process.argv[4], map, [
  'Thailand\'s provinces from Natural Earth 1:10m states and provinces, neighbours from 1:50m',
  '(public domain), projected once offline (conic equal-area around 101E). Ids are the quiz ids.',
], 'tools/thailand-map.mjs');
