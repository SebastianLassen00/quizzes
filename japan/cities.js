// The ten largest cities of Japan, largest first. First name is the one shown; all are accepted,
// Japanese ones too. Tokyo is its 23 special wards (特別区部) together, as Japan's statistics count it.
// Population: the 2025 census (国勢調査, 1 October 2025), legal population (法定人口), as listed on
// Japanese Wikipedia's 日本の市の人口順位.
const JAPAN_CITIES = {
  tokyo: ["Tokyo", "Tokio", "東京", "とうきょう", "東京23区", "特別区部"],
  yokohama: ["Yokohama", "横浜", "よこはま"],
  osaka: ["Osaka", "大阪", "おおさか"],
  nagoya: ["Nagoya", "名古屋", "なごや"],
  sapporo: ["Sapporo", "札幌", "さっぽろ"],
  fukuoka: ["Fukuoka", "福岡", "ふくおか"],
  kawasaki: ["Kawasaki", "川崎", "かわさき"],
  kobe: ["Kobe", "神戸", "こうべ"],
  kyoto: ["Kyoto", "Kioto", "京都", "きょうと"],
  saitama: ["Saitama", "さいたま"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const JAPAN_CITY_DETAIL = {
  tokyo: t("its 23 special wards together", "de 23 bydele samlet"),
};
const JAPAN_CITY_POP = {
  tokyo: 9944109, yokohama: 3750952, osaka: 2805371, nagoya: 2345186, sapporo: 1961996,
  fukuoka: 1662793, kawasaki: 1559571, kobe: 1494997, kyoto: 1430062, saitama: 1344865,
};
