// English or Danish, for every page. Load it first, in <head>, before any other script.
// The language is the one picked with the button (saved), else the browser's own: Danish when the
// browser prefers Danish over English, otherwise English. The button sits at the top right of
// every page; switching saves the choice and reloads, and quiz progress is kept.
//
//   LANG               "en" or "da"
//   t(en, da)          the text for the current language
//   addNames(obj, da)  a region's names.js/capitals.js adds its Danish names: { id: "Navn" or
//                      ["Navn", "other spelling"] }. In Danish they are shown first; in both
//                      languages every name of either language is accepted.
//   data-da="..."      on an element of a plain page (or <title>): its Danish text
//   langButton()       the switch button; quiz-core.js puts it next to the counter, other pages
//                      get it fixed at the top right by this file.

const LANG = (() => {
  const saved = localStorage.getItem("lang");
  if (saved === "en" || saved === "da") return saved;
  for (const l of navigator.languages || [navigator.language || ""]) {
    if (/^(da|en)\b/i.test(l)) return l.slice(0, 2).toLowerCase();
  }
  return "en";
})();
document.documentElement.lang = LANG;
const t = (en, da) => (LANG === "da" ? da : en);

function addNames(obj, da) {
  for (const [id, v] of Object.entries(da)) {
    const dan = [].concat(v), en = obj[id];
    obj[id] = LANG === "da" ? [...dan, ...en.filter((n) => !dan.includes(n))]
                            : [...en, ...dan.filter((n) => !en.includes(n))];
  }
}

function langButton() {
  const b = document.createElement("button");
  b.className = "lang-switch";
  b.textContent = t("DA", "EN");
  b.title = t("Dansk", "English");
  b.setAttribute("aria-label", b.title);
  b.onclick = () => { localStorage.setItem("lang", t("da", "en")); location.reload(); };
  return b;
}

if (LANG === "da") document.title = document.querySelector("title")?.dataset.da || document.title;
document.addEventListener("DOMContentLoaded", () => {
  if (LANG === "da") {
    for (const el of document.querySelectorAll("[data-da]")) el.textContent = el.dataset.da;
  }
  if (document.querySelector(".lang-switch")) return; // a quiz placed it already
  const b = langButton();
  b.style.cssText = "position:fixed;top:10px;right:12px;z-index:9;width:auto;margin:0;font:inherit;font-size:.95rem;" +
    "padding:4px 10px;border-radius:8px;border:1px solid #8888;background:Canvas;color:CanvasText;cursor:pointer";
  document.body.append(b);
});
