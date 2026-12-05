// English, Danish, Chinese (Mandarin, simplified characters), Japanese or Arabic, for every page. Load it
// first, in <head>, before any other script. The language is the one picked with the flag button
// (saved), else the first of these the browser prefers, else English. The button sits at the top
// right of every page and shows the current language's flag; tapping it lists them all by flag.
// Picking one saves it and reloads; quiz progress is kept.
//
//   LANG                    "en", "da", "zh", "ja" or "ar" (Arabic pages are right to left)
//   t(en, da, zh, ja, ar)   the text for the current language (zh, ja or ar left out: English)
//   addNames(obj, names, lang = "da", native = false)
//                           a region's names.js/capitals.js/cities.js adds its names in another
//                           language: { id: "Name" or ["Name", "other spelling"] }. Answers count
//                           in the current language or English, plus the place's own language:
//                           names in the current language are added and shown first; names marked
//                           `native` (the places' own language: Chinese for China's provinces,
//                           Japanese for Japan's, Danish for Denmark's) are accepted in every
//                           language; the others are ignored. The names in `obj` itself always
//                           count: the English ones, and local spellings such as Wien or 東京.
//   data-da="..." data-zh="..." data-ja="..." data-ar="..."
//                           on an element of a plain page (or <title>): its text in that language
//   langButton()            the flag button; quiz-core.js puts it next to the counter, other pages
//                           get it fixed at the top right by this file.
// It also registers the service worker (sw.js), as every page loads this file.

const LANG_ROOT = document.currentScript.src.replace(/shared\/lang\.js.*$/, "");
const LANGS = [
  { id: "en", name: "English", flag: "europe/flag-svg/uk.svg" },
  { id: "da", name: "Dansk", flag: "europe/flag-svg/denmark.svg" },
  { id: "zh", name: "中文", flag: "asia/flag-svg/china.svg" },
  { id: "ja", name: "日本語", flag: "asia/flag-svg/japan.svg" },
  { id: "ar", name: "العربية", flag: "asia/flag-svg/saudiarabia.svg" },
];
const LANG = (() => {
  const ok = (l) => LANGS.some((x) => x.id === l);
  const saved = localStorage.getItem("lang");
  if (ok(saved)) return saved;
  for (const l of navigator.languages || [navigator.language || ""]) {
    const id = l.slice(0, 2).toLowerCase();
    if (ok(id)) return id;
  }
  return "en";
})();
document.documentElement.lang = LANG === "zh" ? "zh-Hans" : LANG;
if (LANG === "ar") document.documentElement.dir = "rtl";
const t = (en, da, zh = en, ja = en, ar = en) => ({ da, zh, ja, ar })[LANG] ?? en;

function addNames(obj, names, lang = "da", native = false) {
  if (lang !== LANG && !native) return;
  for (const [id, v] of Object.entries(names)) {
    const own = [].concat(v);
    obj[id] = lang === LANG ? [...own, ...obj[id].filter((n) => !own.includes(n))]
                            : [...obj[id], ...own.filter((n) => !obj[id].includes(n))];
  }
}

function langButton() {
  const wrap = document.createElement("span");
  wrap.className = "lang-switch";
  const flag = (l) => `<img src="${LANG_ROOT}${l.flag}" alt="">`;
  const cur = LANGS.find((l) => l.id === LANG);
  wrap.innerHTML = `<button type="button" class="lang-cur" aria-haspopup="true" aria-expanded="false"
    title="${cur.name}" aria-label="${cur.name}">${flag(cur)}</button>
    <span class="lang-menu" hidden>${LANGS.map((l) =>
      `<button type="button" data-lang="${l.id}"${l.id === LANG ? ' aria-current="true"' : ""}>${flag(l)}<span>${l.name}</span></button>`).join("")}</span>`;
  const btn = wrap.querySelector(".lang-cur"), menu = wrap.querySelector(".lang-menu");
  const show = (on) => { menu.hidden = !on; btn.setAttribute("aria-expanded", on); };
  btn.onclick = (e) => { e.stopPropagation(); show(menu.hidden); };
  menu.onclick = (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    if (b.dataset.lang === LANG) { show(false); return; }
    localStorage.setItem("lang", b.dataset.lang);
    location.reload();
  };
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) show(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") show(false); });
  return wrap;
}

document.head.insertAdjacentHTML("beforeend", `<style>
.lang-switch { position: relative; display: inline-block; }
.lang-switch button { font: inherit; cursor: pointer; color: inherit; margin: 0; width: auto; }
.lang-switch .lang-cur { display: flex; align-items: center; padding: 5px 7px; border-radius: 8px;
  border: 1px solid #8888; background: Canvas; }
.lang-switch img { display: block; width: 26px; height: 18px; object-fit: cover; border-radius: 2px;
  box-shadow: 0 0 0 1px #0003; }
.lang-switch .lang-menu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 50;
  display: flex; flex-direction: column; gap: 2px; padding: 4px; border-radius: 10px;
  border: 1px solid #8888; background: Canvas; color: CanvasText; box-shadow: 0 4px 16px #0004; }
.lang-switch .lang-menu[hidden] { display: none; }
.lang-switch .lang-menu button { display: flex; align-items: center; gap: 8px; padding: 6px 10px;
  border: 0; border-radius: 6px; background: none; white-space: nowrap; font-size: .95rem; }
.lang-switch .lang-menu button:hover, .lang-switch .lang-menu [aria-current] { background: #8883; }
</style>`);
if (LANG !== "en") document.title = document.querySelector("title")?.dataset[LANG] || document.title;
document.addEventListener("DOMContentLoaded", () => {
  if (LANG !== "en") {
    for (const el of document.querySelectorAll(`[data-${LANG}]`)) el.textContent = el.dataset[LANG];
  }
  if (document.querySelector(".lang-switch")) return; // a quiz placed it already
  const b = langButton();
  b.style.cssText = "position:fixed;top:10px;right:12px;z-index:9";
  document.body.append(b);
});
// The service worker (sw.js at the site root): every page fresh after a deploy, and offline play.
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  addEventListener("load", () => navigator.serviceWorker.register(LANG_ROOT + "sw.js").catch(() => {}));
}
