// What every "name it" quiz shares, whatever it shows (a map, flags, ...): typo-tolerant answer
// matching, saved progress, the question box, the counter, Restart/Back, the ✓ message, picking the
// next one at random, Finish (end early), and the end screen with Share and Show answers. A game
// file (map-quiz.js, flag-quiz.js) draws its own view and calls initQuiz(hooks) once its markup
// is on the page. It sends a click or tap on a place to tap(id): that asks for it, or tells its
// name when it's answered or shown.
//
// The page sets `QUIZ` first:
//   key      localStorage key for progress
//   answers  { id: ["Shown answer", "other accepted spelling", ...] }, one entry per thing to name
//   prompt   (id) => question shown in the box
//   label    (id) => text in the "✓ …" message after a correct answer
//   winText  (total) => heading on the win screen
//   (shared/lang.js must load first: t() gives a text in the current language.)
//   tools    optional buttons of the page's own, in a bar at the bottom left (the top bar has no
//            room on a phone): [{ label, onClick }]
//
// hooks (all optional):
//   paint()          redraw found/selected/shown state (read `selected`, isFound(id) and
//                    isShown(id): a missed one whose answer is shown after the game ended)
//   picked(id)       the quiz moved on to id by itself, e.g. to scroll or centre on it
//   distance(a, b)   how far apart two places are: after a correct answer the quiz then moves on
//                    to one of the few open places nearest it, not a random one (never in find
//                    mode, where that would hint at where the next flag's country is)
//   restarted()      progress was cleared
//   tools            extra toolbar buttons: [{ label, onClick }]
//   skip             true: the box has Skip (another random one) instead of ✕ (close)
//   askSlot          element to put the question box in; default: floating over the page
//
// Find mode (QUIZ.find = true, with QUIZ.flag: (id) => image url): the box shows a flag and Skip,
// no text input; the player answers by tapping the place itself. A game then never shows which
// place is asked for: use isSel(id) (always false in find mode) to mark the selected one. Tapping
// a found or shown place shows its flag with its name (Show answers says so).
// QUIZ.emblem = true: the pictures are shields (coats of arms), not flags, so the flag and find
// games draw them without a frame or rounded corners (the "emblem" class on <body>).
//
// List mode (QUIZ.list = true): nothing is asked for in turn. The box stays open with the prompt
// and the input, and any open answer typed counts (one already found just says so).
//
// Against the clock (QUIZ.clock = { start, gain, loss, max? } in seconds, with list mode): a Start
// box first, then the clock runs from `start`; each right answer adds `gain` (but never past `max`
// left), each wrong one takes `loss`. The deadline is saved with the progress, so a reload or a
// closed page never stops the clock. At 0 the game ends; the end screen says how long you lasted.
// Once only (QUIZ.once = true): no Restart or Play again. Show answers is still there once it's over.
// The daily quiz uses both, with a key per day, and QUIZ.shareTitle: the first line of Share
// when the page's title shouldn't give the quiz away. The Start box hides the game behind it.
//
// A game with its own goal (shared/route-quiz.js) sets these in QUIZ, all optional:
//   given     ids that count as found from the start, and aren't counted
//   allowed(id) whether a typed answer may count now; if not, it's a wrong guess and the
//             toast says why (notAllowed(id))
//   okText(id) the text in the ✓ message after it's found (default: label(id))
//   again(id) whether a found one may be answered again, and count again (default: never)
//   done()    true when the game is won (default: everything found)
//   counter() the counter's text (default: "found / total")
//   reveal(id) whether Show answers fills in this open one (default: all of them)
//   result()  { won, title, line, share: [score, squares] } for the end screen and Share; or
//             lines: [summary, stats] instead of line (the end screen then shows them as they are,
//             no time or mistakes added), and shareLines: [lines] instead of share, when the game
//             says it all in words (route)
//   hint()    list mode: the hint's text for where the game is now. A 💡 Hint button appears
//             after a wrong guess; tapping it puts the hint in place of the prompt until the
//             next right answer. Hints used are saved and counted (end screen, Share).

const ANSWERS = QUIZ.answers;
const IDS = Object.keys(ANSWERS);
const TOTAL = IDS.length;
const $ = (id) => document.getElementById(id);

// Where (screen y) a game should put the place it moves on to, given the free space from `top`
// (below the question box) to `bottom`. On a touch device the on-screen keyboard can cover the
// lower half of the screen, so the place goes halfway between the box and the screen's middle.
// This is fixed per device: nothing watches the keyboard, and the page looks the same with it up.
const TOUCH = matchMedia("(pointer: coarse)").matches;
const focusY = (top, bottom) => (TOUCH ? (top + bottom / 2) / 2 : (top + bottom) / 2);

// ---------- answer matching ----------
const norm = (s) => s.toLowerCase().replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ß/g, "ss")
  .replace(/ð/g, "d").replace(/þ/g, "th")
  .normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/&/g, " and ").replace(/[.\-'’,،]/g, " ").replace(/\s+/g, " ").trim().replace(/^the /, "")
  // Arabic: no vowel marks or tatweel, one alif, ة as ه, ى as ي, and no leading "al-" (ال)
  .replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه")
  .replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/^ال(?=\S{2})/, "");

// Optimal string alignment distance: a swapped pair of letters counts as one mistake.
function dist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
// Names of 4 letters or fewer must be exact, 5-8 letters allow one mistake, longer ones two.
const allowance = (name) => { const n = name.replace(/ /g, "").length; return n <= 4 ? 0 : n <= 8 ? 1 : 2; };
const NORMED = Object.fromEntries(IDS.map((id) => [id, ANSWERS[id].map(norm)]));

// Returns "exact", "typo" or null. A typo never counts when it's closer to another answer, or
// just as close to one that would itself accept it ("Ireland" is never Iceland, "Berln" is Berlin).
function check(input, id) {
  const a = norm(input);
  if (!a) return null;
  let best = Infinity, bestName = "";
  for (const n of NORMED[id]) { const k = dist(a, n); if (k < best) { best = k; bestName = n; } }
  if (best === 0) return "exact";
  if (best > allowance(bestName)) return null;
  for (const other of IDS) {
    if (other === id) continue;
    for (const n of NORMED[other]) {
      const k = dist(a, n);
      if (k < best || (k === best && k <= allowance(n))) return null;
    }
  }
  return "typo";
}

// ---------- progress ----------
// state: { found: [ids], start, end? (when the game ended: all found or Finish), shown? (the
// missed answers are filled in), wrong? (wrong guesses: a typed answer or tapped place that was
// wrong; empty input and Skip don't count), and with QUIZ.hint: missAt? (state.found.length at the
// last wrong guess: the Hint button shows while it's still that), hints? (how many were used),
// hintAt? (state.found.length when the last one was: it shows while it's still that) }
const CLOCK = QUIZ.clock || null;
const ONCE = !!QUIZ.once;
// state.start: when the game began (against the clock: when Start was pressed; unset before);
// state.last: the time of the last answer, and state.deadline: when the time runs out (against the clock).
let state = JSON.parse(localStorage.getItem(QUIZ.key) || "null") || (CLOCK ? { found: [] } : { found: [], start: Date.now() });
const save = () => localStorage.setItem(QUIZ.key, JSON.stringify(state));
const GIVEN = QUIZ.given || [];
const isFound = (id) => GIVEN.includes(id) || state.found.includes(id);
const isShown = (id) => !!state.shown && !isFound(id) && (!QUIZ.reveal || QUIZ.reveal(id));
const isDone = () => (QUIZ.done ? QUIZ.done() : state.found.length === TOTAL);
const isOver = () => !!state.end;
let selected = null;
const FIND = !!QUIZ.find;
if (QUIZ.emblem) document.body.classList.add("emblem");
const LIST = !!QUIZ.list;
const HINT = LIST && QUIZ.hint ? QUIZ.hint : null;
const isSel = (id) => !FIND && id === selected;
let hooks = {};

// A random one that's still open, other than `except` when there's a choice.
function randomOpen(except) {
  const open = IDS.filter((id) => !isFound(id));
  const pool = open.length > 1 ? open.filter((id) => id !== except) : open;
  return pool[Math.floor(Math.random() * pool.length)];
}
// One of the 3 open places nearest `from`, so the map moves on a little way rather than across it.
function nearOpen(from) {
  if (FIND || !hooks.distance) return randomOpen(from);
  const open = IDS.filter((id) => !isFound(id) && id !== from);
  if (!open.length) return randomOpen(from);
  const d = Object.fromEntries(open.map((id) => [id, hooks.distance(from, id)]));
  const near = open.sort((a, b) => d[a] - d[b]).slice(0, 3);
  return near[Math.floor(Math.random() * near.length)];
}

// ---------- the question box ----------
function select(id) {
  if (isOver()) return;
  selected = id;
  $("prompt").textContent = QUIZ.prompt(id);
  $("ask").hidden = false;
  if (FIND) { $("askflag").src = QUIZ.flag(id); repaint(); return; }
  $("answer").value = ""; $("answer").classList.remove("wrong");
  repaint();
  $("answer").focus({ preventScroll: true }); // the box is always in view; never move the page
}
function closeAsk() { selected = null; if (!LIST) $("ask").hidden = true; repaint(); }
function next(id) { select(id); if (!FIND) hooks.picked && hooks.picked(id); } // find mode: don't give it away
function tap(id) {
  if (isFound(id) || isShown(id)) toast(QUIZ.label(id), false, FIND && QUIZ.flag(id)); // find mode: with its flag
  else if (LIST) return; // nothing is asked for: tapping an open place mustn't name it
  else if (!FIND) select(id);
  else if (!selected || isOver()) return;
  else if (id === selected) correct("exact");
  else { toast(`✗ ${QUIZ.label(id)}`, true); miss(); }
}
// A wrong guess: counted (saved with the progress, shown on the end screen and in Share) and shaken.
function miss() {
  if (CLOCK) addTime(-CLOCK.loss); // first: an older save works the deadline out from the counts
  state.wrong = (state.wrong || 0) + 1;
  if (HINT) state.missAt = state.found.length;
  save(); shake(); showHint();
  if (CLOCK) tick();
}
function shake() { const ask = $("ask"); ask.classList.remove("shake"); void ask.offsetWidth; ask.classList.add("shake"); }
function correct(result, id = selected) {
  if (CLOCK) addTime(CLOCK.gain); // first: an older save works the deadline out from the counts
  state.found.push(id);
  const label = QUIZ.okText ? QUIZ.okText(id) : QUIZ.label(id);
  save();
  tick(); // show the new time at once
  toast(result === "exact" ? `✓ ${label}` : `✓ ${t("Accepted", "Godkendt", "接受", "正解", "مقبول")}: ${label}`);
  if (LIST) { $("answer").value = ""; $("answer").classList.remove("wrong"); }
  if (isDone()) { end(); return; }
  if (LIST) { repaint(); return; }
  next(nearOpen(id)); // keep going without clicking
}
// List mode: which answer the input names, the open ones first, an exact match before a typo.
function matchAny(input) {
  let typo = null;
  for (const id of [...IDS.filter((i) => !isFound(i)), ...IDS.filter(isFound)]) { // found: given ones too
    const r = check(input, id);
    if (r === "exact") return [id, r];
    if (r && !typo) typo = [id, r];
  }
  return typo;
}
function repaint() {
  showHint();
  $("counter").textContent = QUIZ.counter ? QUIZ.counter() : `${state.found.length} / ${TOTAL}`;
  hooks.paint && hooks.paint();
}

// ---------- the clock ----------
// When the time runs out. (Progress saved before the deadline was: the start, plus every gain,
// minus every loss.)
const deadline = () => state.deadline ??
  state.start + 1000 * (CLOCK.start + CLOCK.gain * state.found.length - CLOCK.loss * (state.wrong || 0));
// Move the deadline by `seconds` (never past `max` from now) and flash what it really moved.
function addTime(seconds) {
  const was = deadline(), now = Date.now();
  state.deadline = Math.min(was + seconds * 1000, CLOCK.max ? now + CLOCK.max * 1000 : Infinity);
  state.last = now;
  flash(Math.round((state.deadline - was) / 1000));
}
const clockText = (ms) => { const s = Math.ceil(Math.max(0, ms) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
function tick() {
  if (!CLOCK) return;
  if (!state.start) { $("clock").textContent = clockText(CLOCK.start * 1000); return; }
  const left = isOver() ? 0 : deadline() - Date.now();
  $("clock").textContent = clockText(left);
  $("clock").classList.toggle("low", !isOver() && left < 10000);
  if (!isOver() && left <= 0) {
    // It ran out at the deadline, or at the wrong answer that took the last seconds.
    state.end = Math.max(deadline(), state.last || state.start); save();
    end();
  }
}
let flashTimer;
function flash(seconds) {
  const d = $("delta");
  d.textContent = seconds >= 0 ? `+${seconds}` : `−${-seconds}`;
  d.className = seconds >= 0 ? "on gain" : "on loss";
  clearTimeout(flashTimer); flashTimer = setTimeout(() => (d.className = ""), 900);
}
function begin() {
  const now = Date.now();
  state = { found: [], wrong: 0, start: now, deadline: now + CLOCK.start * 1000 }; save();
  $("startbox").remove();
  $("answer").disabled = false;
  $("answer").focus({ preventScroll: true });
  setEndButton(); tick();
}

let toastTimer;
// With `flag` (an image url), the flag is shown above the text, and a little longer.
function toast(text, bad = false, flag = null) {
  $("toast").textContent = text; $("toast").classList.add("on"); $("toast").classList.toggle("bad", bad);
  if (flag) { const img = document.createElement("img"); img.src = flag; img.alt = ""; $("toast").prepend(img); }
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("on"), flag ? 2600 : 1800);
}

// ---------- the end: all found, or Finish ----------
function mistakes() {
  const k = state.wrong || 0, h = state.hints || 0;
  return (k === 1 ? t("1 mistake", "1 fejl", "错1次", "ミス1回", "خطأ واحد") : t(`${k} mistakes`, `${k} fejl`, `错${k}次`, `ミス${k}回`, `${k} أخطاء`)) +
    (!h ? "" : " · " + (h === 1 ? t("1 hint", "1 hint", "提示1次", "ヒント1回", "تلميح واحد") : t(`${h} hints`, `${h} hints`, `提示${h}次`, `ヒント${h}回`, `${h} تلميحات`)));
}

// ---------- hints (QUIZ.hint, list mode) ----------
const hintShown = () => !isOver() && state.hintAt === state.found.length;
// The Hint button after a wrong guess here, or the hint itself once used here; else the prompt.
function showHint() {
  if (!HINT || !$("hint")) return;
  const b = $("hint"), was = b.hidden;
  b.hidden = isOver() || hintShown() || state.missAt !== state.found.length;
  if (was && !b.hidden) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); }
  $("prompt").textContent = hintShown() ? `💡 ${HINT()}` : QUIZ.prompt();
  $("prompt").classList.toggle("hinted", hintShown());
}
function useHint() {
  state.hints = (state.hints || 0) + 1;
  state.hintAt = state.found.length;
  save(); showHint();
  $("answer").focus({ preventScroll: true });
}
function duration() {
  const s = Math.round(((state.end || Date.now()) - state.start) / 1000);
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
  return (h ? `${h} ${t("h", "t", "小时", "時間", "س")} ` : "") + (h || m ? `${m} min ` : "") + `${sec} s`;
}
function end() {
  if (!state.end) { state.end = Date.now(); save(); }
  closeAsk(); setEndButton(); showEnd();
}
function showEnd() {
  const n = state.found.length, r = QUIZ.result && QUIZ.result(), all = r ? r.won : n === TOTAL;
  $("wintitle").textContent = r ? r.title : all ? QUIZ.winText(TOTAL) : t(`You named ${n} of ${TOTAL}`, `Du nævnte ${n} af ${TOTAL}`, `你答出了${TOTAL}个中的${n}个`, `${TOTAL}個中${n}個正解`, `سمّيت ${n} من ${TOTAL}`);
  $("wintime").textContent = r && r.lines ? r.lines[0]
    : (r ? r.line + " · " : "") + (CLOCK ? t("You lasted ", "Du holdt ", "你坚持了", "記録：", "صمدت ") : t("Time: ", "Tid: ", "用时：", "タイム：", "الوقت: ")) + duration() + " · " + mistakes();
  $("winstats").textContent = r && r.lines ? r.lines.slice(1).join(" · ") : "";
  $("winstats").hidden = !$("winstats").textContent;
  $("reveal").textContent = all || state.shown ? t("Close", "Luk", "关闭", "閉じる", "إغلاق") : t("Show answers", "Vis svarene", "显示答案", "答えを見る", "عرض الإجابات");
  $("win").hidden = false;
}
function setEndButton() {
  $("finish").textContent = isOver() ? t("Results", "Resultat", "结果", "結果", "النتائج") : t("Finish", "Afslut", "结束", "終了", "إنهاء");
  $("finish").hidden = CLOCK && !state.start; // nothing to finish before Start
}

// A short result to paste into a chat, Wordle style: the quiz, score, wrong guesses, time, a bar of ten squares
// (all green only when everything was found) and the link.
function shareText() {
  const r = QUIZ.result && QUIZ.result();
  if (r && r.shareLines) return [QUIZ.shareTitle || document.title, ...r.shareLines, location.origin + location.pathname].join("\n");
  const n = state.found.length, all = n === TOTAL;
  const greens = all ? 10 : Math.min(9, Math.round((n / TOTAL) * 10));
  const [score, squares] = r ? r.share
    : [`${all ? "🏆" : "✅"} ${n}/${TOTAL}`, "🟩".repeat(greens) + "⬜".repeat(10 - greens)];
  return [
    QUIZ.shareTitle || document.title,
    `${score} · ❌ ${state.wrong || 0}${state.hints ? ` · 💡 ${state.hints}` : ""} · ⏱ ${duration()}`,
    squares,
    location.origin + location.pathname,
  ].join("\n");
}
async function share() {
  const text = shareText();
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
    document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
  }
  toast(t("Copied: paste it anywhere", "Kopieret: sæt det ind hvor du vil", "已复制：可粘贴到任何地方", "コピーしました：どこにでも貼り付けられます", "نُسخ: الصقه في أي مكان"));
}

function restart() {
  state = { found: [], start: Date.now() }; save();
  if (LIST) $("answer").value = "";
  $("win").hidden = true; closeAsk(); setEndButton();
  hooks.restarted && hooks.restarted();
  if (hooks.skip) next(randomOpen());
}

function initQuiz(h = {}) {
  if (FIND) h = { ...h, skip: true };
  hooks = h;
  document.body.insertAdjacentHTML("beforeend", `
<div class="bar" id="tools">
  <button id="home" title="${t("Back", "Tilbage", "返回", "戻る", "رجوع")}" aria-label="${t("Back", "Tilbage", "返回", "戻る", "رجوع")}">${t("←", "←", "←", "←", "→")}</button>
  <button id="restart">${t("Restart", "Forfra", "重新开始", "やり直す", "إعادة البدء")}</button>
</div>
<div class="bar" id="status"><span id="counter">0 / 0</span></div>
<div id="toast"></div>
<div id="win" hidden><div>
  <h2 id="wintitle"></h2>
  <p id="wintime"></p>
  <p id="winstats" hidden></p>
  <p class="row"><button id="share">${t("Share", "Del", "分享", "シェア", "مشاركة")}</button><button id="reveal"></button></p>
  ${ONCE ? "" : `<button id="again">${t("Play again", "Spil igen", "再玩一次", "もう一度", "العب مجددًا")}</button>`}
</div></div>
${CLOCK && !state.start ? `<div id="startbox"><div>
  <h2>${document.title}</h2>
  <p>${QUIZ.rules || t(`You start with ${CLOCK.start} seconds. A right answer gives ${CLOCK.gain} more, a wrong one takes ${CLOCK.loss}.`,
    `Du starter med ${CLOCK.start} sekunder. Et rigtigt svar giver ${CLOCK.gain} mere, et forkert tager ${CLOCK.loss}.`, `开始时有${CLOCK.start}秒。答对加${CLOCK.gain}秒，答错减${CLOCK.loss}秒。`, `持ち時間は${CLOCK.start}秒。正解で${CLOCK.gain}秒増え、不正解で${CLOCK.loss}秒減ります。`, `تبدأ بـ${CLOCK.start} ثانية. الإجابة الصحيحة تضيف ${CLOCK.gain}، والخاطئة تنقص ${CLOCK.loss}.`)}</p>
  ${ONCE ? `<p>${t("You can play it once.", "Du kan spille den én gang.", "只能玩一次。", "プレイできるのは1回だけです。", "يمكنك لعبه مرة واحدة.")}</p>` : ""}
  <button id="go">${t("Start", "Start", "开始", "スタート", "ابدأ")}</button>
</div></div>` : ""}
<div class="bar" id="endtools"><button id="finish"></button></div>`);
  const ask = document.createElement("div");
  ask.id = "ask"; ask.hidden = !LIST;
  if (!h.askSlot) ask.className = "floating";
  ask.innerHTML = FIND ? `
  <div class="findrow"><p id="prompt"></p><button type="button" id="skip">${t("Skip", "Spring over", "跳过", "スキップ", "تخطَّ")}</button></div>
  <img id="askflag" alt="">` : `
  ${CLOCK ? `<div class="cluerow"><p id="prompt"></p><span id="delta"></span><span id="clock"></span></div>` : `<p id="prompt"></p>`}
  <form id="form" autocomplete="off">
    <input id="answer" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done">
    <button type="submit">OK</button>
    ${HINT ? `<button type="button" id="hint" hidden>💡 ${t("Hint", "Hint", "提示", "ヒント", "تلميح")}</button>` : ""}
    ${LIST ? "" : h.skip ? `<button type="button" id="skip">${t("Skip", "Spring over", "跳过", "スキップ", "تخطَّ")}</button>` : `<button type="button" id="close" aria-label="${t("Close", "Luk", "关闭", "閉じる", "إغلاق")}">✕</button>`}
  </form>`;
  (h.askSlot || document.body).append(ask);
  for (const b of document.querySelectorAll(".lang-switch")) b.remove(); // lang.js's own, on a page that loads this late
  $("status").prepend(langButton());
  for (const t of h.tools || []) {
    const b = document.createElement("button");
    b.textContent = t.label; b.onclick = t.onClick;
    $("tools").insertBefore(b, $("restart"));
  }
  if (QUIZ.tools) {
    const bar = document.createElement("div");
    bar.className = "bar"; bar.id = "pagetools";
    for (const t of QUIZ.tools) {
      const b = document.createElement("button");
      b.textContent = t.label; b.onclick = t.onClick;
      bar.append(b);
    }
    document.body.append(bar);
  }

  const input = $("answer");
  if (!FIND) $("form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    if (CLOCK) { tick(); if (isOver()) return; } // the time may have run out since the last tick
    if (LIST) {
      if (isOver()) return;
      const m = matchAny(input.value);
      if (m && isFound(m[0]) && !(QUIZ.again && QUIZ.again(m[0]))) { toast(t(`Already found: ${QUIZ.label(m[0])}`, `Allerede fundet: ${QUIZ.label(m[0])}`, `已经答过：${QUIZ.label(m[0])}`, `回答済み：${QUIZ.label(m[0])}`, `وُجدت من قبل: ${QUIZ.label(m[0])}`)); input.value = ""; return; }
      if (m && QUIZ.allowed && !QUIZ.allowed(m[0])) {
        input.classList.add("wrong"); miss(); input.select();
        toast(`✗ ${QUIZ.notAllowed(m[0])}`, true);
        return;
      }
      if (m) { correct(m[1], m[0]); return; }
    }
    else if (!selected) return;
    const result = !LIST && check(input.value, selected);
    if (!result) {
      input.classList.add("wrong");
      miss();
      input.select();
      return;
    }
    correct(result);
  });
  if (!FIND) input.addEventListener("input", () => input.classList.remove("wrong"));
  if (LIST) $("prompt").textContent = QUIZ.prompt();
  else if (h.skip) $("skip").onclick = () => next(randomOpen(selected));
  else {
    $("close").onclick = closeAsk;
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAsk(); });
  }
  if (HINT) $("hint").onclick = useHint;
  if (ONCE) $("restart").remove(); else $("again").onclick = restart;
  $("share").onclick = share;
  // Show answers, or just Close when there's nothing left to show (everything found, or won).
  $("reveal").onclick = () => {
    const r = QUIZ.result && QUIZ.result();
    const reveal = !(r ? r.won : state.found.length === TOTAL);
    if (reveal) { state.shown = true; save(); }
    $("win").hidden = true; repaint();
    // Find mode: the answers are places, so say how to see which flag is whose.
    if (FIND) toast(t("Tap a country to see its flag", "Tryk på et land for at se dets flag", "点击国家查看其国旗", "国をタップすると国旗が見られます", "انقر على دولة لترى علمها"));
  };
  if (CLOCK) {
    if (!state.start) { input.disabled = true; $("go").onclick = begin; }
    setInterval(tick, 200);
  }
  $("finish").onclick = () => {
    if (isOver()) showEnd();
    else if (confirm(ONCE ? t("End the game now? You can't play it again.", "Afslut spillet nu? Du kan ikke spille den igen.", "现在结束游戏？之后不能再玩。", "ゲームを終了しますか？もう一度プレイすることはできません。", "إنهاء اللعبة الآن؟ لن تستطيع لعبها مجددًا.")
      : t("End the game now? You can then see the answers you missed.", "Afslut spillet nu? Bagefter kan du se de svar, du manglede.", "现在结束游戏？之后可以查看你漏掉的答案。", "ゲームを終了しますか？答えられなかったものを確認できます。", "إنهاء اللعبة الآن؟ ستتمكن بعدها من رؤية الإجابات التي فاتتك."))) end();
  };
  if (!ONCE) $("restart").onclick = () => { if (confirm(t("Start over? Your progress is cleared.", "Start forfra? Dine fremskridt bliver slettet.", "重新开始？你的进度将被清除。", "最初からやり直しますか？進行状況は消去されます。", "البدء من جديد؟ سيُمسح تقدّمك."))) restart(); };
  $("home").onclick = () => { location.href = "../"; };

  if (isDone() && !state.end) { state.end = Date.now(); save(); } // saved before Finish existed
  setEndButton(); repaint(); tick();
  if (isOver()) { if (!state.shown) showEnd(); }
  else if (h.skip) next(randomOpen());
}
