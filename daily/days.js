// The daily quizzes, by date: the player's own local date, so a new one starts at their midnight.
// Every player gets the same quiz that day and can play it once (QUIZ.once); a day with no entry
// shows "No quiz today". Used by daily/index.html and by the card on the root page.
//   name     [English, Danish]: what the quiz is
//   prompt   [English, Danish]: the line above the input
//   load     data scripts, from the site root, that define the answers (and the map for "map")
//   answers  the name of the answers object those scripts define, e.g. "EUROPE"
//   ids      optional: only these of them are asked for (the rest of the map stays plain land)
//   game     "map" (shared/map-quiz.js) or "list" (shared/list-quiz.js)
//   clock    { start, gain, loss } in seconds (see quiz-core.js)
//   blank    optional, map: no borders until a country is answered (see map-quiz.js)
//   lines    optional, map: lines to draw, e.g. ["equator"]
// The world's names come from every region: load them all, then world/world.js (WORLD_DATA).
const WORLD_DATA = ["europe", "asia", "africa", "north-america", "south-america", "oceania"]
  .flatMap((r) => [`${r}/names.js`, `${r}/capitals.js`]).concat("world/world.js");
const EUROPE_CLOCK = {
    name: ["Name the countries of Europe", "Nævn Europas lande"],
    prompt: ["Name a country in Europe, in any order.", "Nævn et land i Europa, i vilkårlig rækkefølge."],
    load: ["europe/names.js", "europe/map.js"],
    answers: "EUROPE",
    game: "map",
    clock: { start: 20, gain: 10, loss: 5 },
};
const DAILY = {
  "2026-11-30": EUROPE_CLOCK,
  "2026-12-01": {
    name: ["Name the countries on the equator", "Nævn landene på ækvator"],
    prompt: ["Name a country the equator runs through.", "Nævn et land, som ækvator går igennem."],
    load: [...WORLD_DATA, "world/map-mercator.js"],
    answers: "WORLD",
    // The 13 usually listed. In the Maldives and Kiribati it crosses only their waters.
    ids: ["ecuador", "colombia", "brazil", "saotome", "gabon", "congo", "drc", "uganda", "kenya",
          "somalia", "maldives", "indonesia", "kiribati"],
    game: "map",
    blank: true,
    lines: ["equator"],
    clock: { start: 20, gain: 5, loss: 5 },
  },
};
function dailyDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
