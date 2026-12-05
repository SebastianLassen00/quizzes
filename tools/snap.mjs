// Shared by tools/nordic-map.mjs: when a map joins places from two sources, they draw a shared
// border a little apart, which would leave thin gaps (or overlaps) between them. snapper() moves
// each point of a shape within snapKm of a target's line onto that line, and between two such
// points the shape follows the target's own points: the border becomes the same line in both,
// which the topology (tools/admin-map.mjs) then keeps as one.
//
// targets: [[parts, snapKm], ...]: { id: [lon/lat geometry] } to snap onto, and (lat) => how close
// (km) a point at that latitude must be to move (small near a coast, so a shore across a narrow
// sound stays put; never over MAX_KM). Returns (geometry) => the snapped geometry, a MultiPolygon.
const MAX_KM = 6, CELL = 0.05;

export function snapper(targets) {
  // Each segment of every target ring, filed under each grid cell its box (plus MAX_KM) touches.
  const grid = new Map();
  for (const [parts, snapKm] of targets) {
    for (const geoms of Object.values(parts)) for (const geom of geoms) {
      const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
      for (const poly of polys) for (const ring of poly) {
        for (let i = 0; i < ring.length - 1; i++) {
          const [[x1, y1], [x2, y2]] = [ring[i], ring[i + 1]];
          const mx = Math.ceil(MAX_KM / (111.32 * CELL * Math.cos(Math.max(y1, y2) * Math.PI / 180))), my = 2;
          for (let x = Math.floor(Math.min(x1, x2) / CELL) - mx; x <= Math.floor(Math.max(x1, x2) / CELL) + mx; x++) {
            for (let y = Math.floor(Math.min(y1, y2) / CELL) - my; y <= Math.floor(Math.max(y1, y2) / CELL) + my; y++) {
              const key = x + ',' + y;
              if (!grid.has(key)) grid.set(key, []);
              grid.get(key).push({ ring, i, snapKm });
            }
          }
        }
      }
    }
  }
  // The nearest point on a target's line close enough to move to: { p, ring, i } (on segment i).
  const nearest = ([lon, lat]) => {
    let best = null, bestKm = Infinity;
    const k = Math.cos(lat * Math.PI / 180);
    for (const { ring, i, snapKm } of grid.get(Math.floor(lon / CELL) + ',' + Math.floor(lat / CELL)) || []) {
      const [[x1, y1], [x2, y2]] = [ring[i], ring[i + 1]];
      const ax = (x2 - x1) * k, ay = y2 - y1, px = (lon - x1) * k, py = lat - y1;
      const t = Math.max(0, Math.min(1, (px * ax + py * ay) / (ax * ax + ay * ay || 1)));
      const km = Math.hypot(px - t * ax, py - t * ay) * 111.32;
      if (km < Math.min(bestKm, snapKm(lat), MAX_KM)) {
        bestKm = km;
        best = { p: t === 0 ? ring[i] : t === 1 ? ring[i + 1] : [x1 + t * (x2 - x1), y1 + t * (y2 - y1)], ring, i };
      }
    }
    return best;
  };
  const snapRing = (ring) => {
    const snaps = ring.map(nearest), out = [];
    ring.forEach((p, j) => {
      const v = snaps[j], prev = snaps[j - 1], next = snaps[j + 1];
      if (v && prev && v.ring === prev.ring) {
        // Follow the target's points from the last snapped one, the shorter way round.
        const n = v.ring.length - 1, fwd = (v.i - prev.i + n) % n;
        if (fwd <= n - fwd) for (let s = 1; s <= fwd; s++) out.push(v.ring[(prev.i + s) % n]);
        else for (let s = 0; s < n - fwd; s++) out.push(v.ring[(prev.i - s + n) % n]);
        // Inside a run along one line only the target's points are needed.
        if (!(next && next.ring === v.ring)) out.push(v.p);
      } else out.push(v ? v.p : p);
    });
    const ok = out.filter((p, i) => i === 0 || p[0] !== out[i - 1][0] || p[1] !== out[i - 1][1]);
    const [a, b] = [ok[0], ok[ok.length - 1]];
    if (a[0] !== b[0] || a[1] !== b[1]) ok.push(a);
    return ok;
  };
  return (g) => {
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    return { type: 'MultiPolygon', coordinates: polys.map((poly) => poly.map(snapRing)) };
  };
}
