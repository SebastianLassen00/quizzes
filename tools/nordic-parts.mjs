// Shared by the Nordic map tools (sweden-map.mjs, finland-map.mjs, iceland-map.mjs, nordic-map.mjs;
// Norway's fylker are in norway-fylker.mjs): each country's first-level parts as
// { id: [lon/lat geometry] }, keyed by the quiz ids of <country>/names.js.
import { dropIslets } from './admin-map.mjs';

// Natural Earth's Danish regions (it misspells Sjælland) and Icelandic regions (it has Reykjavík
// apart from the rest of the capital region, joined to it here). Sweden's län are keyed by their
// Swedish name in plain lower-case letters ("vastra-gotaland", "orebro").
const NE_IDS = {
  DNK: { Hovedstaden: 'hovedstaden', 'Sjaælland': 'sjaelland', Syddanmark: 'syddanmark', Midtjylland: 'midtjylland', Nordjylland: 'nordjylland' },
  ISL: {
    'Reykjavík': 'capital-region', 'Höfuðborgarsvæði': 'capital-region', 'Suðurnes': 'southern-peninsula',
    Vesturland: 'western-region', 'Vestfirðir': 'westfjords', 'Norðurland vestra': 'northwestern-region',
    'Norðurland eystra': 'northeastern-region', Austurland: 'eastern-region', 'Suðurland': 'southern-region',
  },
};
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ /g, '-');

// Denmark's, Sweden's and Iceland's parts (countries: some of 'DNK', 'SWE', 'ISL') from Natural
// Earth's 1:10m states and provinces, in the file's order.
export function neParts(admin1, countries) {
  const parts = {};
  for (const f of admin1.features) {
    const a3 = f.properties.adm0_a3;
    if (!countries.includes(a3)) continue;
    const id = a3 === 'SWE' ? slug(f.properties.name) : NE_IDS[a3][f.properties.name];
    if (!id) throw new Error('No id for ' + f.properties.name);
    (parts[id] ||= []).push(f.geometry);
  }
  return parts;
}

// Finland's 19 regions from Statistics Finland's borders (see tools/finland-map.mjs for where to get
// them), without islands smaller than 2 km²: the archipelagos have tens of thousands.
const FI_IDS = {
  '01': 'uusimaa', '02': 'southwest-finland', '04': 'satakunta', '05': 'kanta-hame', '06': 'pirkanmaa',
  '07': 'paijat-hame', '08': 'kymenlaakso', '09': 'south-karelia', 10: 'south-savo', 11: 'north-savo',
  12: 'north-karelia', 13: 'central-finland', 14: 'south-ostrobothnia', 15: 'ostrobothnia',
  16: 'central-ostrobothnia', 17: 'north-ostrobothnia', 18: 'kainuu', 19: 'lapland', 21: 'aland',
};
export function finlandParts(regions) {
  const parts = {};
  for (const f of regions.features) {
    const id = FI_IDS[f.properties.maakunta];
    if (!id) throw new Error('No id for ' + f.properties.maakunta + ' ' + f.properties.name);
    (parts[id] ||= []).push(dropIslets(f.geometry, 2));
  }
  const missing = Object.values(FI_IDS).filter((id) => !parts[id]);
  if (missing.length) throw new Error('Not in the data: ' + missing.join(', '));
  return parts;
}
