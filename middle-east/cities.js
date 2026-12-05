// The ten largest cities of the Greater Middle East, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const MIDDLE_EAST_CITIES = {
  cairo: ["Cairo", "Kairo", "Al-Qahirah", "القاهرة"],
  karachi: ["Karachi"],
  lahore: ["Lahore"],
  istanbul: ["Istanbul", "İstanbul"],
  tehran: ["Tehran", "Teheran", "تهران"],
  alexandria: ["Alexandria", "Alexandrien", "Iskandariya", "الإسكندرية"],
  riyadh: ["Riyadh", "Riyad", "Ar-Riyad", "الرياض"],
  khartoum: ["Khartoum", "Khartum", "الخرطوم"],
  amman: ["Amman", "عمان"],
  baghdad: ["Baghdad", "Bagdad", "بغداد"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const MIDDLE_EAST_CITY_DETAIL = {
};
const MIDDLE_EAST_CITY_POP = {
  cairo: 25566102,
  karachi: 21422590,
  lahore: 15156430,
  istanbul: 15014763,
  tehran: 9174964,
  alexandria: 7266957,
  riyadh: 6916417,
  khartoum: 6809355,
  amman: 6403666,
  baghdad: 6390735,
};
addNames(MIDDLE_EAST_CITIES, { cairo: "Kairo", tehran: "Teheran", baghdad: "Bagdad" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(MIDDLE_EAST_CITIES, {
  cairo: "开罗", karachi: "卡拉奇", lahore: "拉合尔", istanbul: "伊斯坦布尔", tehran: "德黑兰",
  alexandria: ["亚历山大", "亚历山大港"], riyadh: "利雅得", khartoum: "喀土穆", amman: "安曼", baghdad: "巴格达",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(MIDDLE_EAST_CITIES, {
  cairo: "カイロ", karachi: "カラチ", lahore: "ラホール", istanbul: "イスタンブール", tehran: "テヘラン",
  alexandria: "アレクサンドリア", riyadh: "リヤド", khartoum: "ハルツーム", amman: "アンマン",
  baghdad: "バグダッド",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(MIDDLE_EAST_CITIES, {
  cairo: "القاهرة", karachi: "كراتشي", lahore: "لاهور", istanbul: "إسطنبول", tehran: "طهران",
  alexandria: ["الإسكندرية", "اسكندرية"], riyadh: "الرياض", khartoum: "الخرطوم", amman: "عمّان",
  baghdad: "بغداد",
}, "ar");
