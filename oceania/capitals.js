// The capitals of the countries in oceania/names.js, by the same ids. Used by oceania/capitals/ and world/.
// First name is the one shown. All names are accepted. Nauru has no official capital; Yaren is
// where the government sits. Palau's capital Ngerulmud is in Melekeok state, which counts too.
const OCEANIA_CAPITALS = {
  australia: ["Canberra"], fiji: ["Suva"], kiribati: ["Tarawa", "South Tarawa"],
  marshall: ["Majuro"], micronesia: ["Palikir"], nauru: ["Yaren", "Yaren District"],
  newzealand: ["Wellington"], palau: ["Ngerulmud", "Melekeok"], png: ["Port Moresby"],
  samoa: ["Apia"], solomon: ["Honiara"], tonga: ["Nukuʻalofa", "Nukualofa", "Nuku'alofa"],
  tuvalu: ["Funafuti"], vanuatu: ["Port Vila", "Port-Vila"],
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(OCEANIA_CAPITALS, {
  australia: "堪培拉", fiji: "苏瓦", kiribati: ["塔拉瓦", "南塔拉瓦"], marshall: "马朱罗", micronesia: "帕利基尔",
  nauru: "亚伦", newzealand: "惠灵顿", palau: "恩吉鲁穆德", png: "莫尔兹比港", samoa: "阿皮亚", solomon: "霍尼亚拉",
  tonga: "努库阿洛法", tuvalu: "富纳富提", vanuatu: "维拉港",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(OCEANIA_CAPITALS, {
  australia: "キャンベラ", fiji: "スバ", kiribati: ["タラワ", "南タラワ"], marshall: "マジュロ",
  micronesia: "パリキール", nauru: "ヤレン", newzealand: "ウェリントン", palau: ["ガルルムド", "マルキョク"],
  png: "ポートモレスビー", samoa: "アピア", solomon: "ホニアラ", tonga: "ヌクアロファ", tuvalu: "フナフティ",
  vanuatu: "ポートビラ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' capitals' names are their own language's, so they count in every language.
addNames(OCEANIA_CAPITALS, {
  australia: "كانبرا", fiji: "سوفا", kiribati: "تاراوا", marshall: "ماجورو", micronesia: "باليكير",
  nauru: "يارين", newzealand: "ويلينغتون", palau: "نغيرولمود", png: "بورت مورسبي", samoa: "أبيا",
  solomon: "هونيارا", tonga: "نوكوألوفا", tuvalu: "فونافوتي", vanuatu: "بورت فيلا",
}, "ar");
