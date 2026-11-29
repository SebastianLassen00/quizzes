// The list game: a ranked list (a country's ten largest cities) with every row blank. Type any of
// them, in any order; a correct one fills in its row with its number (the population). Shared by
// every list quiz on the site. The answer box, matching, progress and win screen come from
// quiz-core.js in list mode; this file only draws the list.
// A page lives at <region>/<quiz>/index.html and loads: a <script> that sets `QUIZ` (see
// quiz-core.js) with `list: true`, its answers in rank order, and:
//   value  (id) => the number shown in the row once it's found, e.g. the population
//   note   optional line under the list, e.g. what is counted and where the numbers come from
// then shared/quiz-core.js and this file; plus quiz-core.css and list-quiz.css.

document.body.insertAdjacentHTML("afterbegin", `
<div id="stage"><div id="ask-slot"></div></div>
<div id="listwrap"><ol id="list"></ol><p id="note"></p></div>`);

const fmt = new Intl.NumberFormat(LANG === "da" ? "da-DK" : "en-US");
const rows = {};
for (const id of IDS) {
  const li = document.createElement("li");
  li.innerHTML = `<span class="name"></span><span class="value"></span>`;
  li.onclick = () => (isFound(id) || isShown(id)) && toast(QUIZ.label(id));
  $("list").append(li);
  rows[id] = li;
}
$("note").textContent = QUIZ.note || "";

function paint() {
  for (const id of IDS) {
    const open = isFound(id) || isShown(id);
    rows[id].classList.toggle("found", isFound(id));
    rows[id].classList.toggle("shown", isShown(id));
    rows[id].querySelector(".name").textContent = open ? QUIZ.label(id) : "";
    rows[id].querySelector(".value").textContent = open ? fmt.format(QUIZ.value(id)) : "";
  }
}

initQuiz({ paint, askSlot: $("ask-slot") });
