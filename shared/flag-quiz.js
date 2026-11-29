// The flag game: a big flag to name, with every flag as a small tile below for an overview.
// Shared by every flag quiz on the site. The answer box, matching, progress and win screen come
// from quiz-core.js; this file only draws the flags.
// A page lives at <region>/<quiz>/index.html and loads: a <script> that sets `QUIZ` (see
// quiz-core.js) with one extra field, `flag: (id) => image url`, then shared/quiz-core.js and
// this file; plus quiz-core.css and flag-quiz.css. Its viewport meta tag carries
// `interactive-widget=resizes-content`, so Android shrinks the page (not just the view) for the keyboard.

document.body.insertAdjacentHTML("afterbegin", `
<div id="stage">
  <img id="flag" alt="">
  <div id="ask-slot"></div>
</div>
<div id="tiles"></div>`);

const tiles = {};
// Tiles in a random order, so where a flag sits gives nothing away.
const order = [...IDS].sort(() => Math.random() - 0.5);
for (const id of order) {
  const b = document.createElement("button");
  b.className = "tile"; b.dataset.id = id;
  b.innerHTML = `<img src="${QUIZ.flag(id)}" alt="" loading="lazy">`;
  b.onclick = () => (isFound(id) ? toast(QUIZ.label(id)) : select(id));
  $("tiles").append(b);
  tiles[id] = b;
}

function paint() {
  for (const id of IDS) {
    tiles[id].classList.toggle("found", isFound(id));
    tiles[id].classList.toggle("sel", id === selected);
    tiles[id].title = isFound(id) ? QUIZ.label(id) : "";
  }
  $("flag").hidden = !selected;
  if (selected) $("flag").src = QUIZ.flag(selected);
}

// Fit the page to the part of the screen the keyboard leaves free (see flag-quiz.css). Without
// this, a phone moves the whole page up to show the input, and the flag goes out of sight.
// Android (with the viewport meta tag) shrinks the page, which --vh follows. iPhone Safari keeps
// the page and slides the visible part down over it instead (visualViewport.offsetTop), so the
// page is moved down by the same amount (--vtop) to stay lined up with what's visible.
const vv = window.visualViewport;
function fitScreen() {
  const root = document.documentElement.style;
  root.setProperty("--vh", `${vv ? vv.height : innerHeight}px`);
  root.setProperty("--vtop", `${vv ? Math.max(0, vv.offsetTop) : 0}px`);
  if (scrollY) scrollTo(0, 0);
}
(vv || window).addEventListener("resize", fitScreen);
if (vv) vv.addEventListener("scroll", fitScreen);
fitScreen();

initQuiz({ paint, skip: true, askSlot: $("ask-slot") });
