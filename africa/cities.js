// The ten largest cities of Africa, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say.
const AFRICA_CITIES = {
  cairo: ["Cairo", "Kairo", "Al-Qahirah", "القاهرة"],
  lagos: ["Lagos"],
  luanda: ["Luanda"],
  kinshasa: ["Kinshasa"],
  dar_es_salaam: ["Dar es Salaam", "Dar"],
  alexandria: ["Alexandria", "Alexandrien", "Iskandariya", "الإسكندرية"],
  johannesburg: ["Johannesburg", "Joburg", "Jo'burg", "Jozi"],
  khartoum: ["Khartoum", "Khartum", "الخرطوم"],
  addis_ababa: ["Addis Ababa", "Addis Abeba", "Addis"],
  abidjan: ["Abidjan"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const AFRICA_CITY_DETAIL = {
};
const AFRICA_CITY_POP = {
  cairo: 25566102,
  lagos: 12791699,
  luanda: 11370127,
  kinshasa: 10943641,
  dar_es_salaam: 7795114,
  alexandria: 7266957,
  johannesburg: 7077175,
  khartoum: 6809355,
  addis_ababa: 6705705,
  abidjan: 6621711,
};
addNames(AFRICA_CITIES, { cairo: "Kairo", addis_ababa: "Addis Abeba" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(AFRICA_CITIES, {
  cairo: "开罗", lagos: "拉各斯", luanda: "罗安达", kinshasa: "金沙萨", dar_es_salaam: "达累斯萨拉姆",
  alexandria: ["亚历山大", "亚历山大港"], johannesburg: "约翰内斯堡", khartoum: "喀土穆", addis_ababa: "亚的斯亚贝巴",
  abidjan: "阿比让",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(AFRICA_CITIES, {
  cairo: "カイロ", lagos: "ラゴス", luanda: "ルアンダ", kinshasa: "キンシャサ",
  dar_es_salaam: "ダルエスサラーム", alexandria: "アレクサンドリア", johannesburg: "ヨハネスブルグ",
  khartoum: "ハルツーム", addis_ababa: "アディスアベバ", abidjan: "アビジャン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(AFRICA_CITIES, {
  cairo: "القاهرة", lagos: "لاغوس", luanda: "لواندا", kinshasa: "كينشاسا",
  dar_es_salaam: "دار السلام", alexandria: ["الإسكندرية", "اسكندرية"], johannesburg: "جوهانسبرغ",
  khartoum: "الخرطوم", addis_ababa: "أديس أبابا", abidjan: "أبيدجان",
}, "ar");
