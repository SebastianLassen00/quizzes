// The ten largest cities of the world, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const WORLD_CITIES = {
  jakarta: ["Jakarta"],
  dhaka: ["Dhaka", "Dacca"],
  tokyo: ["Tokyo", "Tokio"],
  delhi: ["Delhi", "New Delhi", "Dilli"],
  shanghai: ["Shanghai"],
  guangzhou: ["Guangzhou", "Canton", "Kanton"],
  cairo: ["Cairo", "Kairo", "Al-Qahirah"],
  manila: ["Manila", "Metro Manila"],
  kolkata: ["Kolkata", "Calcutta", "Kalkutta"],
  seoul: ["Seoul"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const WORLD_CITY_DETAIL = {
  delhi: t("with New Delhi, which the UN names it after", "med New Delhi, som FN kalder den", "含新德里，联合国以其命名"),
  manila: t("all of Metro Manila", "hele Metro Manila", "整个马尼拉大都会"),
};
const WORLD_CITY_POP = {
  jakarta: 41913860,
  dhaka: 36585479,
  tokyo: 33412512,
  delhi: 30222405,
  shanghai: 29558908,
  guangzhou: 27563372,
  cairo: 25566102,
  manila: 24735305,
  kolkata: 22549738,
  seoul: 22490482,
};
addNames(WORLD_CITIES, { cairo: "Kairo" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(WORLD_CITIES, {
  jakarta: "雅加达", dhaka: "达卡", tokyo: "东京", delhi: ["德里", "新德里"], shanghai: "上海", guangzhou: "广州",
  cairo: "开罗", manila: "马尼拉", kolkata: "加尔各答", seoul: "首尔",
}, "zh");
