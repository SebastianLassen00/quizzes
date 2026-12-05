// The ten largest cities of Canada, largest first. First name is the one shown; all are accepted.
// Population: Statistics Canada, 2021 Census of Population, 11 May 2021, for the city itself (its
// census subdivision), not its metro area (CMA). So Mississauga and Brampton count on their own.
const CANADA_CITIES = {
  toronto: ["Toronto"],
  montreal: ["Montreal", "Montréal"],
  calgary: ["Calgary"],
  ottawa: ["Ottawa"],
  edmonton: ["Edmonton"],
  winnipeg: ["Winnipeg"],
  mississauga: ["Mississauga"],
  vancouver: ["Vancouver"],
  brampton: ["Brampton"],
  hamilton: ["Hamilton"],
};
const CANADA_CITY_POP = {
  toronto: 2794356, montreal: 1762949, calgary: 1306784, ottawa: 1017449, edmonton: 1010899,
  winnipeg: 749607, mississauga: 717961, vancouver: 662248, brampton: 656480, hamilton: 569353,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(CANADA_CITIES, {
  toronto: "多伦多", montreal: ["蒙特利尔", "满地可"], calgary: ["卡尔加里", "卡加利"], ottawa: ["渥太华"],
  edmonton: "埃德蒙顿", winnipeg: "温尼伯", mississauga: ["密西沙加", "米西索加"], vancouver: ["温哥华"],
  brampton: ["布兰普顿", "宾顿"], hamilton: ["汉密尔顿", "咸美顿"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(CANADA_CITIES, {
  toronto: "トロント", montreal: ["モントリオール", "モンレアル"], calgary: "カルガリー", ottawa: "オタワ",
  edmonton: "エドモントン", winnipeg: "ウィニペグ", mississauga: "ミシサガ", vancouver: "バンクーバー",
  brampton: "ブランプトン", hamilton: "ハミルトン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(CANADA_CITIES, {
  toronto: "تورنتو", montreal: "مونتريال", calgary: "كالغاري", ottawa: "أوتاوا", edmonton: "إدمونتون",
  winnipeg: "وينيبيغ", mississauga: "ميسيساغا", vancouver: "فانكوفر", brampton: "برامبتون", hamilton: "هاملتون",
}, "ar");
