// The ten largest cities of Asia, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const ASIA_CITIES = {
  jakarta: ["Jakarta"],
  dhaka: ["Dhaka", "Dacca"],
  tokyo: ["Tokyo", "Tokio", "東京", "とうきょう"],
  delhi: ["Delhi", "New Delhi", "Dilli", "दिल्ली"],
  shanghai: ["Shanghai", "上海"],
  guangzhou: ["Guangzhou", "Canton", "Kanton", "广州"],
  manila: ["Manila", "Metro Manila"],
  kolkata: ["Kolkata", "Calcutta", "Kalkutta"],
  seoul: ["Seoul", "서울"],
  karachi: ["Karachi"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const ASIA_CITY_DETAIL = {
  delhi: t("with New Delhi, which the UN names it after", "med New Delhi, som FN kalder den", "含新德里，联合国以其命名", "国連の名称のもとになったニューデリーを含む", "مع نيودلهي التي تسمّيها الأمم المتحدة باسمها"),
  manila: t("all of Metro Manila", "hele Metro Manila", "整个马尼拉大都会", "マニラ首都圏全体", "مانيلا الكبرى كلها"),
};
const ASIA_CITY_POP = {
  jakarta: 41913860,
  dhaka: 36585479,
  tokyo: 33412512,
  delhi: 30222405,
  shanghai: 29558908,
  guangzhou: 27563372,
  manila: 24735305,
  kolkata: 22549738,
  seoul: 22490482,
  karachi: 21422590,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(ASIA_CITIES, {
  jakarta: "雅加达", dhaka: "达卡", tokyo: "东京", delhi: ["德里", "新德里"], shanghai: "上海", guangzhou: "广州",
  manila: "马尼拉", kolkata: "加尔各答", seoul: "首尔", karachi: "卡拉奇",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(ASIA_CITIES, {
  jakarta: "ジャカルタ", dhaka: "ダッカ", tokyo: "東京", delhi: ["デリー", "ニューデリー"],
  shanghai: ["上海", "シャンハイ"], guangzhou: ["広州", "コワンチョウ"], manila: "マニラ",
  kolkata: ["コルカタ", "カルカッタ"], seoul: "ソウル", karachi: "カラチ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(ASIA_CITIES, {
  jakarta: "جاكرتا", dhaka: "دكا", tokyo: "طوكيو", delhi: "دلهي", shanghai: "شانغهاي",
  guangzhou: "قوانغتشو", manila: "مانيلا", kolkata: "كولكاتا", seoul: "سول", karachi: "كراتشي",
}, "ar");
