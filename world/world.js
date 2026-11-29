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

// The world map quizzes come in two projections: Equal Earth (map.js, true sizes) or Mercator
// (map-mercator.js, the familiar wall-map look). The choice is remembered for both quizzes.
// A page calls loadWorldMap() where it would load map.js, and puts WORLD_PROJECTION_TOOL in
// QUIZ.tools for the button that switches. Progress is kept either way.
const WORLD_MERCATOR = localStorage.getItem("world-projection") === "mercator";
function loadWorldMap() {
  document.write(`<script src="../map${WORLD_MERCATOR ? "-mercator" : ""}.js"><\/script>`);
}
const WORLD_PROJECTION_TOOL = {
  label: WORLD_MERCATOR ? "Equal Earth map" : "Mercator map",
  onClick: () => {
    localStorage.setItem("world-projection", WORLD_MERCATOR ? "equal-earth" : "mercator");
    location.reload();
  },
};
