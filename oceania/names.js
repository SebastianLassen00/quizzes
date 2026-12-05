// The 14 Oceanian countries every Oceania quiz uses, keyed by the ids in map.js and flag-svg/.
// First name is the one shown; all are accepted as answers.
const OCEANIA = {
  australia: ["Australia"], fiji: ["Fiji"], kiribati: ["Kiribati"],
  marshall: ["Marshall Islands", "Marshall Is", "Marshalls"],
  micronesia: ["Micronesia", "Federated States of Micronesia", "FSM"], nauru: ["Nauru"],
  newzealand: ["New Zealand", "NZ", "Aotearoa"], palau: ["Palau", "Belau"],
  png: ["Papua New Guinea", "PNG"], samoa: ["Samoa"],
  solomon: ["Solomon Islands", "Solomon Is", "Solomons"], tonga: ["Tonga"], tuvalu: ["Tuvalu"],
  vanuatu: ["Vanuatu"],
};
// The country's name inside a sentence: "the Marshall Islands", "the Solomon Islands".
const oceaniaName = (id) => (LANG === "en" && ["marshall", "solomon"].includes(id) ? "the " : "") + OCEANIA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(OCEANIA, {
  australia: "Australien", marshall: "Marshalløerne", micronesia: "Mikronesien",
  png: ["Papua Ny Guinea", "Papua Ny-Guinea"], solomon: "Salomonøerne",
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(OCEANIA, {
  australia: ["澳大利亚", "澳洲"], fiji: "斐济", kiribati: "基里巴斯", marshall: "马绍尔群岛",
  micronesia: ["密克罗尼西亚联邦", "密克罗尼西亚"], nauru: "瑙鲁", newzealand: "新西兰", palau: "帕劳", png: "巴布亚新几内亚",
  samoa: "萨摩亚", solomon: "所罗门群岛", tonga: "汤加", tuvalu: "图瓦卢", vanuatu: "瓦努阿图",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(OCEANIA, {
  australia: ["オーストラリア", "豪州"], fiji: "フィジー", kiribati: "キリバス", marshall: "マーシャル諸島",
  micronesia: ["ミクロネシア連邦", "ミクロネシア"], nauru: "ナウル", newzealand: "ニュージーランド", palau: "パラオ",
  png: "パプアニューギニア", samoa: "サモア", solomon: "ソロモン諸島", tonga: "トンガ", tuvalu: "ツバル",
  vanuatu: "バヌアツ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' names are their own language's, so they count in every language.
addNames(OCEANIA, {
  australia: "أستراليا", fiji: "فيجي", kiribati: "كيريباتي", marshall: "جزر مارشال",
  micronesia: "ميكرونيزيا", nauru: "ناورو", newzealand: "نيوزيلندا", palau: "بالاو",
  png: "بابوا غينيا الجديدة", samoa: "ساموا", solomon: "جزر سليمان", tonga: "تونغا",
  tuvalu: "توفالو", vanuatu: "فانواتو",
}, "ar");
