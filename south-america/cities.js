// The ten largest cities of South America, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const SOUTH_AMERICA_CITIES = {
  sao_paulo: ["São Paulo", "Sampa"],
  buenos_aires: ["Buenos Aires"],
  bogota: ["Bogotá"],
  lima: ["Lima"],
  rio: ["Rio de Janeiro", "Rio"],
  santiago: ["Santiago", "Santiago de Chile"],
  belo_horizonte: ["Belo Horizonte", "BH"],
  recife: ["Recife"],
  medellin: ["Medellín"],
  fortaleza: ["Fortaleza"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const SOUTH_AMERICA_CITY_DETAIL = {
};
const SOUTH_AMERICA_CITY_POP = {
  sao_paulo: 18949790,
  buenos_aires: 14017736,
  bogota: 10624315,
  lima: 10580241,
  rio: 9500336,
  santiago: 6726045,
  belo_horizonte: 4162814,
  recife: 3691196,
  medellin: 3350384,
  fortaleza: 3244260,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(SOUTH_AMERICA_CITIES, {
  sao_paulo: "圣保罗", buenos_aires: "布宜诺斯艾利斯", bogota: "波哥大", lima: "利马", rio: ["里约热内卢", "里约"],
  santiago: "圣地亚哥", belo_horizonte: "贝洛奥里藏特", recife: "累西腓", medellin: "麦德林", fortaleza: "福塔莱萨",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(SOUTH_AMERICA_CITIES, {
  sao_paulo: "サンパウロ", buenos_aires: "ブエノスアイレス", bogota: "ボゴタ", lima: "リマ",
  rio: ["リオデジャネイロ", "リオ"], santiago: "サンティアゴ", belo_horizonte: "ベロオリゾンテ", recife: "レシフェ",
  medellin: "メデジン", fortaleza: "フォルタレザ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(SOUTH_AMERICA_CITIES, {
  sao_paulo: "ساو باولو", buenos_aires: "بوينس آيرس", bogota: "بوغوتا", lima: "ليما",
  rio: "ريو دي جانيرو", santiago: "سانتياغو", belo_horizonte: "بيلو هوريزونتي", recife: "ريسيفي",
  medellin: "ميديلين", fortaleza: "فورتاليزا",
}, "ar");
