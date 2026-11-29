// Natural Earth draws Morocco with the Moroccan-held part of Western Sahara, and "W. Sahara" as
// only the strip east of the berm. splitMorocco takes the two joined (topojson merge of both) and
// cuts them at the real border, 27°40'N: { morocco, westernsahara }, lon/lat MultiPolygons.
// Used by tools/africa-map.mjs, middle-east-map.mjs and world-map.mjs.
const SAHARA_BORDER = 27 + 40 / 60;
function clipRing(ring, keep) { // Sutherland-Hodgman against one parallel, in lon/lat
  const res = [];
  const pts = ring.slice(0, -1);
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const ina = keep(a[1]), inb = keep(b[1]);
    if (ina) res.push(a);
    if (ina !== inb) {
      const t = (SAHARA_BORDER - a[1]) / (b[1] - a[1]);
      res.push([a[0] + t * (b[0] - a[0]), SAHARA_BORDER]);
    }
  }
  return res.length >= 3 ? [...res, res[0]] : null;
}
function clipAtBorder(geo, north) {
  const keep = north ? (lat) => lat >= SAHARA_BORDER : (lat) => lat < SAHARA_BORDER;
  const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.coordinates;
  const coordinates = [];
  for (const poly of polys) {
    const [outer, ...holes] = poly.map((r) => clipRing(r, keep));
    if (outer) coordinates.push([outer, ...holes.filter(Boolean)]);
  }
  return { type: 'MultiPolygon', coordinates };
}
export function splitMorocco(greaterMorocco) {
  return { morocco: clipAtBorder(greaterMorocco, true), westernsahara: clipAtBorder(greaterMorocco, false) };
}
