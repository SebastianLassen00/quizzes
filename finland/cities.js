// The ten largest cities of Finland, largest first. First name is the one shown; all are accepted,
// the Finnish and Swedish ones always (Helsingfors, Åbo). A city is the municipality (kunta), as
// Finland counts its cities, so Espoo and Vantaa are cities of their own beside Helsinki.
// Population: Statistics Finland, 31 December 2025, table 11ra.
const FINLAND_CITIES = {
  helsinki: ["Helsinki", "Helsingfors"],
  espoo: ["Espoo", "Esbo"],
  tampere: ["Tampere", "Tammerfors"],
  vantaa: ["Vantaa", "Vanda"],
  oulu: ["Oulu", "Uleåborg"],
  turku: ["Turku", "Åbo"],
  jyvaskyla: ["Jyväskylä"],
  kuopio: ["Kuopio"],
  lahti: ["Lahti", "Lahtis"],
  pori: ["Pori", "Björneborg"],
};
const FINLAND_CITY_POP = {
  helsinki: 694392, espoo: 325716, tampere: 263337, vantaa: 252956, oulu: 217469,
  turku: 209633, jyvaskyla: 149895, kuopio: 126572, lahti: 121832, pori: 83010,
};
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(FINLAND_CITIES, Object.fromEntries(Object.entries({
  helsinki: "赫尔辛基", espoo: "埃斯波", tampere: "坦佩雷", vantaa: "万塔", oulu: "奥卢", turku: "图尔库",
  jyvaskyla: "于韦斯屈莱", kuopio: "库奥皮奥", lahti: "拉赫蒂", pori: "波里",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(FINLAND_CITIES, {
  helsinki: "ヘルシンキ", espoo: "エスポー", tampere: "タンペレ", vantaa: "ヴァンター", oulu: "オウル",
  turku: "トゥルク", jyvaskyla: "ユヴァスキュラ", kuopio: "クオピオ", lahti: "ラハティ", pori: "ポリ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(FINLAND_CITIES, {
  helsinki: "هلسنكي", espoo: "إسبو", tampere: "تامبيري", vantaa: "فانتا", oulu: "أولو",
  turku: "توركو",
}, "ar");
