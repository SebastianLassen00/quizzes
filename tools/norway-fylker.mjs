// Shared by tools/norway-map.mjs and nordic-map.mjs: Norway's 15 fylker of 2024 from
// Kartverket's county borders (CC BY 4.0), as GeoJSON clipped to the coast at
// github.com/robhop/fylker-og-kommuner (Fylker-L.geojson). Natural Earth still has the 19 fylker of
// before 2020. Islands smaller than MIN_KM2 are left out: the coast has tens of thousands of skerries.
import { dropIslets } from './admin-map.mjs';
const MIN_KM2 = 2;

// Quiz id by fylkesnummer.
const IDS = {
  31: 'ostfold', 32: 'akershus', '03': 'oslo', 34: 'innlandet', 33: 'buskerud', 39: 'vestfold',
  40: 'telemark', 42: 'agder', 11: 'rogaland', 46: 'vestland', 15: 'more-og-romsdal', 50: 'trondelag',
  18: 'nordland', 55: 'troms', 56: 'finnmark',
};
// { id: [lon/lat geometry] } for makeMap's `parts`, from the parsed Fylker-L.geojson.
export function fylkerParts(fylker) {
  const parts = {};
  for (const f of fylker.features) {
    const id = IDS[f.properties.fylkesnummer];
    if (!id) throw new Error('No id for ' + f.properties.fylkesnummer + ' ' + f.properties.name);
    (parts[id] ||= []).push(dropIslets(f.geometry, MIN_KM2));
  }
  const missing = Object.values(IDS).filter((id) => !parts[id]);
  if (missing.length) throw new Error('Not in the data: ' + missing.join(', '));
  return parts;
}
