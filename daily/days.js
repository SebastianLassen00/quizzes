// The daily quizzes, by date: the player's own local date, so a new one starts at their midnight.
// Every player gets the same quiz that day and can play it once (QUIZ.once); a day with no entry
// shows "No quiz today". Used by daily/index.html and by the card on the root page.
//   name     [English, Danish]: what the quiz is
//   prompt   [English, Danish]: the line above the input
//   load     data scripts, from the site root, that define the answers (and the map for "map")
//   answers  the name of the answers object those scripts define, e.g. "EUROPE"
//   game     "map" (shared/map-quiz.js) or "list" (shared/list-quiz.js)
//   clock    { start, gain, loss } in seconds (see quiz-core.js)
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
  "2026-12-01": EUROPE_CLOCK, // the same again, to try it out
};
function dailyDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
