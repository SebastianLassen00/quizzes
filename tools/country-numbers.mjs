// Makes world/numbers.js: every country's population and area, for the "most people" and
// "largest" quizzes. Run by hand when the numbers should change, with the World Bank's indicators
// (CC BY 4.0) saved as JSON:
//   for i in SP.POP.TOTL AG.SRF.TOTL.K2; do curl -o <dir>/$i.json "https://api.worldbank.org/v2/country/all/indicator/$i?format=json&mrnev=1&per_page=400"; done
//   node tools/country-numbers.mjs <dir> world/numbers.js
// Area is the World Bank's surface area: land and inland water. The World Bank has no figures for
// Taiwan, Vatican City or Western Sahara, nor Kosovo's area; those are in EXTRA below, with sources.
import { readFileSync, writeFileSync } from 'fs';

// Quiz id → ISO 3166 alpha-3 (the World Bank's code; XKX for Kosovo).
const ISO = {
  taiwan: 'TWN', vatican: 'VAT', westernsahara: 'ESH',
  albania: 'ALB', andorra: 'AND', armenia: 'ARM', austria: 'AUT', azerbaijan: 'AZE', belarus: 'BLR', belgium: 'BEL',
  bosnia: 'BIH', bulgaria: 'BGR', croatia: 'HRV', cyprus: 'CYP', czechia: 'CZE', denmark: 'DNK', estonia: 'EST',
  finland: 'FIN', france: 'FRA', georgia: 'GEO', germany: 'DEU', greece: 'GRC', hungary: 'HUN', iceland: 'ISL',
  ireland: 'IRL', italy: 'ITA', kosovo: 'XKX', latvia: 'LVA', liechtenstein: 'LIE', lithuania: 'LTU', luxembourg: 'LUX',
  malta: 'MLT', moldova: 'MDA', monaco: 'MCO', montenegro: 'MNE', netherlands: 'NLD', macedonia: 'MKD', norway: 'NOR',
  poland: 'POL', portugal: 'PRT', romania: 'ROU', russia: 'RUS', sanmarino: 'SMR', serbia: 'SRB', slovakia: 'SVK',
  slovenia: 'SVN', spain: 'ESP', sweden: 'SWE', switzerland: 'CHE', turkey: 'TUR', ukraine: 'UKR', uk: 'GBR',
  afghanistan: 'AFG', bahrain: 'BHR', bangladesh: 'BGD', bhutan: 'BTN', brunei: 'BRN', cambodia: 'KHM', china: 'CHN',
  india: 'IND', indonesia: 'IDN', iran: 'IRN', iraq: 'IRQ', israel: 'ISR', japan: 'JPN', jordan: 'JOR',
  kazakhstan: 'KAZ', kuwait: 'KWT', kyrgyzstan: 'KGZ', laos: 'LAO', lebanon: 'LBN', malaysia: 'MYS', maldives: 'MDV',
  mongolia: 'MNG', myanmar: 'MMR', nepal: 'NPL', northkorea: 'PRK', oman: 'OMN', pakistan: 'PAK', palestine: 'PSE',
  philippines: 'PHL', qatar: 'QAT', saudiarabia: 'SAU', singapore: 'SGP', southkorea: 'KOR', srilanka: 'LKA',
  syria: 'SYR', tajikistan: 'TJK', thailand: 'THA', timorleste: 'TLS', turkmenistan: 'TKM', uae: 'ARE',
  uzbekistan: 'UZB', vietnam: 'VNM', yemen: 'YEM', algeria: 'DZA', angola: 'AGO', benin: 'BEN', botswana: 'BWA',
  burkinafaso: 'BFA', burundi: 'BDI', capeverde: 'CPV', cameroon: 'CMR', car: 'CAF', chad: 'TCD', comoros: 'COM',
  congo: 'COG', drc: 'COD', ivorycoast: 'CIV', djibouti: 'DJI', egypt: 'EGY', eqguinea: 'GNQ', eritrea: 'ERI',
  eswatini: 'SWZ', ethiopia: 'ETH', gabon: 'GAB', gambia: 'GMB', ghana: 'GHA', guinea: 'GIN', guineabissau: 'GNB',
  kenya: 'KEN', lesotho: 'LSO', liberia: 'LBR', libya: 'LBY', madagascar: 'MDG', malawi: 'MWI', mali: 'MLI',
  mauritania: 'MRT', mauritius: 'MUS', morocco: 'MAR', mozambique: 'MOZ', namibia: 'NAM', niger: 'NER',
  nigeria: 'NGA', rwanda: 'RWA', saotome: 'STP', senegal: 'SEN', seychelles: 'SYC', sierraleone: 'SLE',
  somalia: 'SOM', southafrica: 'ZAF', southsudan: 'SSD', sudan: 'SDN', tanzania: 'TZA', togo: 'TGO', tunisia: 'TUN',
  uganda: 'UGA', zambia: 'ZMB', zimbabwe: 'ZWE', antigua: 'ATG', bahamas: 'BHS', barbados: 'BRB', belize: 'BLZ',
  canada: 'CAN', costarica: 'CRI', cuba: 'CUB', dominica: 'DMA', dominicanrep: 'DOM', elsalvador: 'SLV',
  grenada: 'GRD', guatemala: 'GTM', haiti: 'HTI', honduras: 'HND', jamaica: 'JAM', mexico: 'MEX', nicaragua: 'NIC',
  panama: 'PAN', stkitts: 'KNA', stlucia: 'LCA', stvincent: 'VCT', trinidad: 'TTO', usa: 'USA', argentina: 'ARG',
  bolivia: 'BOL', brazil: 'BRA', chile: 'CHL', colombia: 'COL', ecuador: 'ECU', guyana: 'GUY', paraguay: 'PRY',
  peru: 'PER', suriname: 'SUR', uruguay: 'URY', venezuela: 'VEN', australia: 'AUS', fiji: 'FJI', kiribati: 'KIR',
  marshall: 'MHL', micronesia: 'FSM', nauru: 'NRU', newzealand: 'NZL', palau: 'PLW', png: 'PNG', samoa: 'WSM',
  solomon: 'SLB', tonga: 'TON', tuvalu: 'TUV', vanuatu: 'VUT',
};
// Not in the World Bank's data. Rounded; none of them is near any quiz's top ten.
const EXTRA = {
  taiwan: { pop: 23_300_000 },                 // Taiwan's Ministry of the Interior, 2025
  vatican: { pop: 500 },                       // UN World Population Prospects
  westernsahara: { pop: 600_000, area: 266_000 }, // UN World Population Prospects; CIA World Factbook
};

const read = (i) => Object.fromEntries(JSON.parse(readFileSync(`${process.argv[2]}/${i}.json`, 'utf8'))[1]
  .filter((x) => x.value != null).map((x) => [x.countryiso3code, x]));
const pop = read('SP.POP.TOTL');
// The list's rows: "{{flag|Name}} || {{km2 mi2|total}} || ...", first row of a name wins.
const wikiArea = {};
for (const row of readFileSync(`${process.argv[2]}/area.wiki`, 'utf8').split('\n|-')) {
  const m = row.replace(/\n/g, ' ').match(/(?:\{\{flag\|([^}|]+)[^}]*\}\}|\[\[([^\]|]+)[^\]]*\]\])[^|]*\|\|\s*(?:\{\{right\}\})?\s*\{\{km2 mi2\|([\d.]+)/);
  if (m) wikiArea[(m[1] || m[2]).trim()] ??= +m[3];
}
// Every region's English names (the first lines of each names.js object, before any addNames).
const NAMES = {};
for (const r of ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania']) {
  const src = readFileSync(`${r}/names.js`, 'utf8');
  Object.assign(NAMES, new Function('addNames', 't', src.replace(/^const (\w+) = \{/m, 'var $1 = {') + `;return ${src.match(/^const (\w+) = \{/m)[1]}`)(() => {}, (e) => e));
}
const POP = {}, AREA = {}, years = new Set();
for (const [id, iso] of Object.entries(ISO)) {
  if (pop[iso]) { POP[id] = pop[iso].value; years.add(pop[iso].date); }
  const name = NAMES[id].flatMap((n) => [n, 'The ' + n]).find((n) => n in wikiArea);
  if (name) AREA[id] = Math.round(wikiArea[name] * 100) / 100;
}
for (const [id, e] of Object.entries(EXTRA)) { POP[id] ??= e.pop; AREA[id] ??= e.area; }
const missing = Object.keys(ISO).filter((id) => POP[id] == null || AREA[id] == null);
if (missing.length) throw new Error('no data for ' + missing);
const js = (o) => JSON.stringify(o).replace(/,"/g, ', "').replace(/"(\w+)":/g, '$1:');
writeFileSync(process.argv[3], `// Every country's population and area (km², land and inland water), by quiz id. Population: the
// World Bank (CC BY 4.0), ${[...years].join(', ')}. Area: Wikipedia's list of countries by area (UN
// Statistics Division, CIA World Factbook); the few missing from either: see the tool.
// Generated by tools/country-numbers.mjs: edit that and rerun it, not this file.
const COUNTRY_POP = ${js(POP)};
const COUNTRY_AREA = ${js(AREA)};
// The ten countries of a names object with the most of values (COUNTRY_POP or COUNTRY_AREA), most
// first: the answers of a list quiz.
const topTen = (names, values) => Object.fromEntries(Object.keys(names)
  .sort((a, b) => values[b] - values[a]).slice(0, 10).map((id) => [id, names[id]]));
`);
console.log('countries', Object.keys(POP).length, [...years]);
