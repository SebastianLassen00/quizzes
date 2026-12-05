// The ten largest cities of the Middle East (the 17 countries of MIDDLE_EAST_CORE), largest first.
// First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const MIDDLE_EAST_CORE_CITIES = {
  cairo: ["Cairo", "Kairo", "Al-Qahirah", "القاهرة"],
  istanbul: ["Istanbul", "İstanbul"],
  tehran: ["Tehran", "Teheran", "تهران"],
  alexandria: ["Alexandria", "Alexandrien", "Iskandariya", "الإسكندرية"],
  riyadh: ["Riyadh", "Riyad", "Ar-Riyad", "الرياض"],
  amman: ["Amman", "عمان"],
  baghdad: ["Baghdad", "Bagdad", "بغداد"],
  mashhad: ["Mashhad", "Mashad", "Meshed", "مشهد"],
  dubai: ["Dubai", "Dubayy", "دبي"],
  damascus: ["Damascus", "Damaskus", "Dimashq", "دمشق"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const MIDDLE_EAST_CORE_CITY_DETAIL = {
};
const MIDDLE_EAST_CORE_CITY_POP = {
  cairo: 25566102,
  istanbul: 15014763,
  tehran: 9174964,
  alexandria: 7266957,
  riyadh: 6916417,
  amman: 6403666,
  baghdad: 6390735,
  mashhad: 5398248,
  dubai: 5283789,
  damascus: 4287746,
};
addNames(MIDDLE_EAST_CORE_CITIES, { cairo: "Kairo", tehran: "Teheran", baghdad: "Bagdad", damascus: "Damaskus" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(MIDDLE_EAST_CORE_CITIES, {
  cairo: "开罗", istanbul: "伊斯坦布尔", tehran: "德黑兰", alexandria: ["亚历山大", "亚历山大港"],
  riyadh: "利雅得", amman: "安曼", baghdad: "巴格达", mashhad: "马什哈德", dubai: "迪拜", damascus: "大马士革",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(MIDDLE_EAST_CORE_CITIES, {
  cairo: "カイロ", istanbul: "イスタンブール", tehran: "テヘラン", alexandria: "アレクサンドリア",
  riyadh: "リヤド", amman: "アンマン", baghdad: "バグダッド", mashhad: "マシュハド", dubai: "ドバイ",
  damascus: "ダマスカス",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(MIDDLE_EAST_CORE_CITIES, {
  cairo: "القاهرة", istanbul: "إسطنبول", tehran: "طهران", alexandria: ["الإسكندرية", "اسكندرية"],
  riyadh: "الرياض", amman: "عمّان", baghdad: "بغداد", mashhad: "مشهد", dubai: "دبي",
  damascus: "دمشق",
}, "ar");
