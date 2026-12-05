// The ten largest cities of North America, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const NORTH_AMERICA_CITIES = {
  mexico_city: ["Mexico City", "Ciudad de México", "CDMX", "Mexico"],
  new_york: ["New York City", "New York", "NYC"],
  los_angeles: ["Los Angeles", "LA"],
  toronto: ["Toronto"],
  santo_domingo: ["Santo Domingo"],
  guadalajara: ["Guadalajara"],
  houston: ["Houston"],
  monterrey: ["Monterrey"],
  chicago: ["Chicago"],
  washington: ["Washington, D.C.", "Washington", "Washington DC", "DC"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const NORTH_AMERICA_CITY_DETAIL = {
};
const NORTH_AMERICA_CITY_POP = {
  mexico_city: 17734212,
  new_york: 13920148,
  los_angeles: 12740420,
  toronto: 5494431,
  santo_domingo: 4600064,
  guadalajara: 4135440,
  houston: 3955046,
  monterrey: 3938015,
  chicago: 3683385,
  washington: 3270018,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(NORTH_AMERICA_CITIES, {
  mexico_city: "墨西哥城", new_york: "纽约", los_angeles: "洛杉矶", toronto: "多伦多", santo_domingo: "圣多明各",
  guadalajara: "瓜达拉哈拉", houston: "休斯敦", monterrey: "蒙特雷", chicago: "芝加哥", washington: "华盛顿",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(NORTH_AMERICA_CITIES, {
  mexico_city: "メキシコシティ", new_york: "ニューヨーク", los_angeles: "ロサンゼルス", toronto: "トロント",
  santo_domingo: "サントドミンゴ", guadalajara: "グアダラハラ", houston: "ヒューストン", monterrey: "モンテレイ",
  chicago: "シカゴ", washington: ["ワシントンD.C.", "ワシントン"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(NORTH_AMERICA_CITIES, {
  mexico_city: "مكسيكو سيتي", new_york: ["نيويورك", "مدينة نيويورك"], los_angeles: "لوس أنجلوس",
  toronto: "تورنتو", santo_domingo: "سانتو دومينغو", guadalajara: "غوادالاخارا", houston: "هيوستن",
  monterrey: "مونتيري", chicago: "شيكاغو", washington: "واشنطن",
}, "ar");
