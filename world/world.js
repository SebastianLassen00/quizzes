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

// The world map quizzes come in three views: an Equal Earth map (true sizes), a Mercator map (the
// familiar wall-map look) and a globe (shared/globe-quiz.js). The choice is remembered for both
// quizzes and progress is kept either way. A page calls loadWorldGame() where it would load its
// map data, quiz-core.js and game file, and puts WORLD_VIEW_TOOL in QUIZ.tools: the button that
// switches to the next view.
const CORE = "../../shared/quiz-core.js";
const WORLD_VIEWS = [
  { id: "equal-earth", label: t("Equal Earth map", "Equal Earth-kort", "等面积地图", "イコールアース図法", "خريطة Equal Earth"), scripts: ["../map.js", CORE, "../../shared/map-quiz.js"] },
  { id: "mercator", label: t("Mercator map", "Mercator-kort", "墨卡托地图", "メルカトル図法", "خريطة مركاتور"), scripts: ["../map-mercator.js", CORE, "../../shared/map-quiz.js"] },
  { id: "globe", label: t("Globe", "Globus", "地球仪", "地球儀", "الكرة الأرضية"), css: "../../shared/globe-quiz.css",
    scripts: ["../globe.js", "../../shared/vendor/d3-array.min.js", "../../shared/vendor/d3-geo.min.js",
              CORE, "../../shared/globe-quiz.js"] },
];
const WORLD_VIEW = WORLD_VIEWS.find((v) => v.id === localStorage.getItem("world-projection")) || WORLD_VIEWS[0];
function loadWorldGame() {
  if (WORLD_VIEW.css) document.write(`<link rel="stylesheet" href="${WORLD_VIEW.css}">`);
  for (const src of WORLD_VIEW.scripts) document.write(`<script src="${src}"><\/script>`);
}
const NEXT_VIEW = WORLD_VIEWS[(WORLD_VIEWS.indexOf(WORLD_VIEW) + 1) % WORLD_VIEWS.length];
const WORLD_VIEW_TOOL = {
  label: NEXT_VIEW.label,
  onClick: () => { localStorage.setItem("world-projection", NEXT_VIEW.id); location.reload(); },
};
