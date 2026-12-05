// The ten largest cities of Germany, largest first. First name is the one shown; all are
// accepted, the German ones always (München, Köln). A city is the municipality (Gemeinde).
// Population: 31 December 2025, the statistical offices' update of the 2022 census (Fortschreibung
// auf Basis des Zensus 2022, main residences), as listed on German Wikipedia's Liste der
// Großstädte in Deutschland.
const GERMANY_CITIES = {
  berlin: ["Berlin"],
  hamburg: ["Hamburg"],
  munich: ["Munich", "München", "Muenchen"],
  cologne: ["Cologne", "Köln", "Koeln"],
  frankfurt: ["Frankfurt", "Frankfurt am Main"],
  dusseldorf: ["Düsseldorf", "Dusseldorf", "Duesseldorf"],
  leipzig: ["Leipzig"],
  stuttgart: ["Stuttgart"],
  dortmund: ["Dortmund"],
  bremen: ["Bremen"],
};
const GERMANY_CITY_POP = {
  berlin: 3700577, hamburg: 1869473, munich: 1505036, cologne: 1025523, frankfurt: 760656,
  dusseldorf: 619444, leipzig: 615932, stuttgart: 609365, dortmund: 600880, bremen: 588413,
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(GERMANY_CITIES, { hamburg: ["Hamborg", "Hamburg"], munich: "München", cologne: "Köln" });
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(GERMANY_CITIES, Object.fromEntries(Object.entries({
  berlin: "柏林", hamburg: "汉堡", munich: "慕尼黑", cologne: "科隆", frankfurt: "法兰克福",
  dusseldorf: "杜塞尔多夫", leipzig: "莱比锡", stuttgart: "斯图加特", dortmund: "多特蒙德", bremen: "不来梅",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(GERMANY_CITIES, {
  berlin: "ベルリン", hamburg: "ハンブルク", munich: "ミュンヘン", cologne: "ケルン",
  frankfurt: ["フランクフルト", "フランクフルト・アム・マイン"], dusseldorf: "デュッセルドルフ", leipzig: "ライプツィヒ",
  stuttgart: "シュトゥットガルト", dortmund: "ドルトムント", bremen: "ブレーメン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(GERMANY_CITIES, {
  berlin: "برلين", hamburg: "هامبورغ", munich: ["ميونخ", "ميونيخ"], cologne: "كولونيا",
  frankfurt: "فرانكفورت", dusseldorf: "دوسلدورف", leipzig: "لايبزيغ", stuttgart: "شتوتغارت",
  dortmund: "دورتموند", bremen: "بريمن",
}, "ar");
