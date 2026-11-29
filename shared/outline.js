// The outline quizzes show a country's shape alone and ask for its name. They are the flag game
// (shared/flag-quiz.js) with an outline as the picture: outlineImage(d) turns a path from a
// <region>/outlines.js (drawn in a 300×300 box by tools/world-map.mjs) into an image url for
// QUIZ.flag. The fill is a mid green that reads on both the light and the dark page.
const outlineImage = (d) => "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">' +
  `<path d="${d}" fill="#6f9a78" stroke="#4b6b53" stroke-width="2" stroke-linejoin="round"/></svg>`);
