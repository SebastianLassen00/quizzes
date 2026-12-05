// The ten largest cities of Japan, largest first. First name is the one shown; all are accepted.
// Tokyo is its 23 special wards (特別区部) together, as Japan's statistics count it.
// Population: the 2025 census (国勢調査, 1 October 2025), legal population (法定人口), as listed on
// Japanese Wikipedia's 日本の市の人口順位.
const JAPAN_CITIES = {
  tokyo: ["Tokyo", "Tōkyō", "Tokio", "東京", "とうきょう", "東京23区", "特別区部"],
  yokohama: ["Yokohama", "横浜", "よこはま"],
  osaka: ["Osaka", "Ōsaka", "大阪", "おおさか"],
  nagoya: ["Nagoya", "名古屋", "なごや"],
  sapporo: ["Sapporo", "札幌", "さっぽろ"],
  fukuoka: ["Fukuoka", "福岡", "ふくおか"],
  kawasaki: ["Kawasaki", "川崎", "かわさき"],
  kobe: ["Kobe", "Kōbe", "神戸", "こうべ"],
  kyoto: ["Kyoto", "Kyōto", "Kioto", "京都", "きょうと"],
  saitama: ["Saitama", "さいたま"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const JAPAN_CITY_DETAIL = {
  tokyo: t("its 23 special wards together", "de 23 bydele samlet", "23个特别区合计", "23区の合計", "أحياؤها الخاصة الـ23 مجتمعة"),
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
// Japanese names, the places' own (see shared/lang.js): shown first in Japanese, accepted in every language.
// Kanji or hiragana; "市" (city) after a name is optional.
addNames(JAPAN_CITIES, {
  tokyo: ["東京", "とうきょう", "東京23区", "特別区部"], yokohama: ["横浜", "横浜市", "よこはま"],
  osaka: ["大阪", "大阪市", "おおさか"], nagoya: ["名古屋", "名古屋市", "なごや"],
  sapporo: ["札幌", "札幌市", "さっぽろ"], fukuoka: ["福岡", "福岡市", "ふくおか"],
  kawasaki: ["川崎", "川崎市", "かわさき"], kobe: ["神戸", "神戸市", "こうべ"],
  kyoto: ["京都", "京都市", "きょうと"], saitama: ["さいたま", "さいたま市"],
}, "ja", true);
longVowels(JAPAN_CITIES);
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(JAPAN_CITIES, {
  tokyo: "طوكيو", yokohama: "يوكوهاما", osaka: "أوساكا", nagoya: "ناغويا", sapporo: "سابورو",
  fukuoka: "فوكوكا", kawasaki: "كاواساكي", kobe: "كوبي", kyoto: "كيوتو", saitama: "سايتاما",
}, "ar");
