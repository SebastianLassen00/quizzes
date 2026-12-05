// The capitals of the countries in south-america/names.js, by the same ids. Used by south-america/capitals/ and world/.
// First name is the one shown. All names are accepted. Bolivia: Sucre is the constitutional
// capital, La Paz the seat of government; either counts.
const SOUTH_AMERICA_CAPITALS = {
  argentina: ["Buenos Aires"], bolivia: ["Sucre", "La Paz"], brazil: ["Brasília", "Brasilia"],
  chile: ["Santiago", "Santiago de Chile"], colombia: ["Bogotá", "Bogota"], ecuador: ["Quito"],
  guyana: ["Georgetown"], paraguay: ["Asunción", "Asuncion"], peru: ["Lima"],
  suriname: ["Paramaribo"], uruguay: ["Montevideo"], venezuela: ["Caracas"],
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(SOUTH_AMERICA_CAPITALS, {
  argentina: "布宜诺斯艾利斯", bolivia: "苏克雷", brazil: "巴西利亚", chile: "圣地亚哥", colombia: "波哥大",
  ecuador: "基多", guyana: "乔治敦", paraguay: "亚松森", peru: "利马", suriname: "帕拉马里博", uruguay: "蒙得维的亚",
  venezuela: "加拉加斯",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(SOUTH_AMERICA_CAPITALS, {
  argentina: "ブエノスアイレス", bolivia: "スクレ", brazil: "ブラジリア", chile: "サンティアゴ",
  colombia: "ボゴタ", ecuador: "キト", guyana: "ジョージタウン", paraguay: "アスンシオン", peru: "リマ",
  suriname: "パラマリボ", uruguay: "モンテビデオ", venezuela: "カラカス",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' capitals' names are their own language's, so they count in every language.
addNames(SOUTH_AMERICA_CAPITALS, {
  argentina: "بوينس آيرس", bolivia: "سوكري", brazil: "برازيليا", chile: "سانتياغو",
  colombia: "بوغوتا", ecuador: "كيتو", guyana: "جورجتاون", paraguay: "أسونسيون", peru: "ليما",
  suriname: "باراماريبو", uruguay: "مونتيفيديو", venezuela: "كاراكاس",
}, "ar");
