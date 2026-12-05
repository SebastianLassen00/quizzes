// Denmark's ten largest towns (byer), largest first. First name is the one shown; all are accepted.
// Population: Statistics Denmark, table BY1, 1 January 2026, by urban area (byområde), so
// København is the whole Greater Copenhagen urban area (Hovedstadsområdet), not one kommune.
const DENMARK_CITIES = {
  copenhagen: ["Copenhagen", "København", "Kopenhagen", "Hovedstadsområdet", "Greater Copenhagen"],
  aarhus: ["Aarhus", "Århus"],
  odense: ["Odense"],
  aalborg: ["Aalborg", "Ålborg"],
  esbjerg: ["Esbjerg"],
  horsens: ["Horsens"],
  randers: ["Randers"],
  kolding: ["Kolding"],
  vejle: ["Vejle"],
  roskilde: ["Roskilde"],
};
// More about a town, shown when its row is tapped once it's found (never before: no spoilers).
const DENMARK_CITY_DETAIL = {
  copenhagen: t("the whole Greater Copenhagen urban area", "hele hovedstadsområdet", "整个大哥本哈根城区", "コペンハーゲン都市圏全体", "منطقة كوبنهاغن الكبرى الحضرية كلها"),
};
const DENMARK_CITY_POP = {
  copenhagen: 1408575, aarhus: 305227, odense: 187558, aalborg: 122550, esbjerg: 71371,
  horsens: 65037, randers: 64764, kolding: 63664, vejle: 62153, roskilde: 53897,
};
addNames(DENMARK_CITIES, { copenhagen: "København" }, "da", true);
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(DENMARK_CITIES, {
  copenhagen: "哥本哈根", aarhus: "奥胡斯", odense: "欧登塞", aalborg: "奥尔堡", esbjerg: "埃斯比约", horsens: "霍森斯",
  randers: "兰讷斯", kolding: "科灵", vejle: "瓦埃勒", roskilde: "罗斯基勒",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(DENMARK_CITIES, {
  copenhagen: "コペンハーゲン", aarhus: "オーフス", odense: "オーデンセ", aalborg: "オールボー",
  esbjerg: "エスビャウ", horsens: "ホーセンス", randers: "ラナス", kolding: "コリング", vejle: "ヴァイレ",
  roskilde: "ロスキレ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(DENMARK_CITIES, {
  copenhagen: "كوبنهاغن", aarhus: "آرهوس", odense: "أودنسه", aalborg: "آلبورغ",
}, "ar");
