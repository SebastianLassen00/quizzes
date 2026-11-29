// The world quizzes reuse every region's data: load each <region>/names.js and capitals.js first
// (see world/<quiz>/index.html), then this file. Countries in two regions (Russia, Turkey, Cyprus,
// and the Caucasus, in Europe and Asia) have the same id in both, so they count once.
const REGIONS = [
  { dir: "europe", names: EUROPE, capitals: EUROPE_CAPITALS, name: europeName },
  { dir: "asia", names: ASIA, capitals: ASIA_CAPITALS, name: asiaName },
  { dir: "africa", names: AFRICA, capitals: AFRICA_CAPITALS, name: africaName },
  { dir: "north-america", names: NORTH_AMERICA, capitals: NORTH_AMERICA_CAPITALS, name: northAmericaName },
  { dir: "south-america", names: SOUTH_AMERICA, capitals: SOUTH_AMERICA_CAPITALS, name: (id) => SOUTH_AMERICA[id][0] },
  { dir: "oceania", names: OCEANIA, capitals: OCEANIA_CAPITALS, name: oceaniaName },
];
const regionOf = (id) => REGIONS.find((r) => id in r.names);
const WORLD = Object.assign({}, ...REGIONS.map((r) => r.names));
const WORLD_CAPITALS = Object.assign({}, ...REGIONS.map((r) => r.capitals));
// The country's name inside a sentence: "the Netherlands", "the Bahamas".
const worldName = (id) => regionOf(id).name(id);
// Path to the country's flag from a world/<quiz>/ page.
const worldFlag = (id) => `../../${regionOf(id).dir}/flag-svg/${id}.svg`;
