// Natural Earth draws borders as they are on the ground, so its Russia includes Crimea. Crimea is
// internationally recognized as part of Ukraine, so every map that draws Russia or Ukraine moves
// it over first: the Crimea polygon goes from Russia's shape to Ukraine's, in the topology, so the
// border between them disappears when Ukraine's shape is merged. Used by tools/europe-map.mjs,
// asia-map.mjs and world-map.mjs on world-atlas's countries-50m.json.
export function crimeaToUkraine(topo, d3, feature) {
  const geoms = topo.objects.countries.geometries;
  const russia = geoms.find((g) => g.properties.name === 'Russia');
  const ukraine = geoms.find((g) => g.properties.name === 'Ukraine');
  const polys = feature(topo, russia).geometry.coordinates; // in the same order as russia.arcs
  const i = polys.findIndex((p) => {
    const [lon, lat] = d3.geoCentroid({ type: 'Polygon', coordinates: p });
    return lon > 32 && lon < 37 && lat > 44 && lat < 46.3;
  });
  if (i < 0) throw new Error('No Crimea in Russia: has the data changed?');
  const [crimea] = russia.arcs.splice(i, 1);
  if (ukraine.type === 'Polygon') { ukraine.type = 'MultiPolygon'; ukraine.arcs = [ukraine.arcs]; }
  ukraine.arcs.push(crimea);
}
