// Shared by tools/norway-map.mjs and scandinavia-map.mjs: Norway's 15 fylker of 2024 from
// Kartverket's county borders (CC BY 4.0), as GeoJSON clipped to the coast at
// github.com/robhop/fylker-og-kommuner (Fylker-L.geojson). Natural Earth still has the 19 fylker of
// before 2020. Islands smaller than MIN_KM2 are left out: the coast has tens of thousands of skerries.
const MIN_KM2 = 2;

// Quiz id by fylkesnummer.
const IDS = {
  31: 'ostfold', 32: 'akershus', '03': 'oslo', 34: 'innlandet', 33: 'buskerud', 39: 'vestfold',
  40: 'telemark', 42: 'agder', 11: 'rogaland', 46: 'vestland', 15: 'more-og-romsdal', 50: 'trondelag',
  18: 'nordland', 55: 'troms', 56: 'finnmark',
};
// A ring's area in km², near enough (lon/lat as a flat plane, scaled by the latitude).
const km2 = (ring) => {
  let a = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x1, y1] = ring[j], [x2, y2] = ring[i];
    a += (x1 * Math.cos(y1 * Math.PI / 180) + x2 * Math.cos(y2 * Math.PI / 180)) / 2 * (y2 - y1);
  }
  return Math.abs(a) * 111.32 * 111.32;
};

// { id: [lon/lat geometry] } for makeMap's `parts`, from the parsed Fylker-L.geojson.
export function fylkerParts(fylker) {
  const parts = {};
  for (const f of fylker.features) {
    const id = IDS[f.properties.fylkesnummer];
    if (!id) throw new Error('No id for ' + f.properties.fylkesnummer + ' ' + f.properties.name);
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const kept = polys.filter((p) => km2(p[0]) >= MIN_KM2).map((p) => [p[0], ...p.slice(1).filter((r) => km2(r) >= MIN_KM2)]);
    (parts[id] ||= []).push({ type: 'MultiPolygon', coordinates: kept });
  }
  const missing = Object.values(IDS).filter((id) => !parts[id]);
  if (missing.length) throw new Error('Not in the data: ' + missing.join(', '));
  return parts;
}
