// The ten largest cities of Japan, largest first. First name is the one shown; all are accepted.
// Tokyo is its 23 special wards (特別区部) together, as Japan's statistics count it.
// Population: the 2025 census (国勢調査, 1 October 2025), legal population (法定人口), as listed on
// Japanese Wikipedia's 日本の市の人口順位.
const JAPAN_CITIES = {
  tokyo: ["Tokyo", "Tokio"],
  yokohama: ["Yokohama"],
  osaka: ["Osaka"],
  nagoya: ["Nagoya"],
  sapporo: ["Sapporo"],
  fukuoka: ["Fukuoka"],
  kawasaki: ["Kawasaki"],
  kobe: ["Kobe"],
  kyoto: ["Kyoto", "Kioto"],
  saitama: ["Saitama"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const JAPAN_CITY_DETAIL = {
  tokyo: t("its 23 special wards together", "de 23 bydele samlet", "23个特别区合计"),
};
const JAPAN_CITY_POP = {
  tokyo: 9944109, yokohama: 3750952, osaka: 2805371, nagoya: 2345186, sapporo: 1961996,
  fukuoka: 1662793, kawasaki: 1559571, kobe: 1494997, kyoto: 1430062, saitama: 1344865,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
// "市" (city) after a name is optional.
addNames(JAPAN_CITIES, {
  tokyo: ["东京", "东京23区", "东京市"], yokohama: ["横滨", "横滨市"], osaka: ["大阪", "大阪市"],
  nagoya: ["名古屋", "名古屋市"], sapporo: ["札幌", "札幌市"], fukuoka: ["福冈", "福冈市"], kawasaki: ["川崎", "川崎市"],
  kobe: ["神户", "神户市"], kyoto: ["京都", "京都市"], saitama: ["埼玉", "埼玉市"],
}, "zh");
