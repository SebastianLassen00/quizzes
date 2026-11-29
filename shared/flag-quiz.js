// The flag game: the answer box, a big flag to name, and every flag as a small tile below.
// The answer box sits at the top so no phone keyboard can cover it: the browser then has no
// reason to slide or resize anything when the keyboard opens, and this file never reacts to it.
// Shared by every flag quiz on the site. The answer box, matching, progress and win screen come
// from quiz-core.js; this file only draws the flags.
// A page lives at <region>/<quiz>/index.html and loads: a <script> that sets `QUIZ` (see
// quiz-core.js) with one extra field, `flag: (id) => image url`, then shared/quiz-core.js and
// this file; plus quiz-core.css and flag-quiz.css.

document.body.insertAdjacentHTML("afterbegin", `
<div id="stage">
  <div id="ask-slot"></div>
  <img id="flag" alt="">
</div>
<div id="tiles"></div>`);

const tiles = {};
// Tiles in a random order, so where a flag sits gives nothing away.
const order = [...IDS].sort(() => Math.random() - 0.5);
for (const id of order) {
  const b = document.createElement("button");
  b.className = "tile"; b.dataset.id = id;
  b.innerHTML = `<img src="${QUIZ.flag(id)}" alt="" loading="lazy">`;
  b.onclick = () => tap(id);
  $("tiles").append(b);
  tiles[id] = b;
}

function paint() {
  for (const id of IDS) {
    tiles[id].classList.toggle("found", isFound(id));
    tiles[id].classList.toggle("shown", isShown(id));
    tiles[id].classList.toggle("sel", id === selected);
    tiles[id].title = isFound(id) || isShown(id) ? QUIZ.label(id) : "";
  }
  $("flag").hidden = !selected;
  if (selected) $("flag").src = QUIZ.flag(selected);
}

initQuiz({ paint, skip: true, askSlot: $("ask-slot") });
