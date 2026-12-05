// Europe's ten largest cities, largest first, counting the countries of this region (Russia,
// Turkey and the Caucasus too). First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids, as in the other regions' quizzes.
// Naples (2,767,923) is just out.
const EUROPE_CITIES = {
  istanbul: ["Istanbul", "İstanbul"],
  moscow: ["Moscow", "Moskva", "Moskau", "Москва"],
  london: ["London"],
  paris: ["Paris"],
  madrid: ["Madrid"],
  st_petersburg: ["Saint Petersburg", "St Petersburg", "St. Petersburg", "Sankt Petersborg", "Sankt Peterburg", "Petersburg"],
  barcelona: ["Barcelona", "Barça"],
  ankara: ["Ankara"],
  berlin: ["Berlin"],
  athens: ["Athens", "Athen", "Athina", "Athína", "Αθήνα"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const EUROPE_CITY_DETAIL = {
  istanbul: t("both sides of the Bosporus", "begge sider af Bosporus", "博斯普鲁斯海峡两岸", "ボスポラス海峡の両岸", "على ضفتي البوسفور"),
  paris: t("with all its suburbs", "med alle forstæderne", "含所有郊区", "郊外をすべて含む", "مع كل ضواحيها"),
};
const EUROPE_CITY_POP = {
  istanbul: 15014763, moscow: 14524753, london: 10416420, paris: 9381921, madrid: 5583601,
  st_petersburg: 4736499, barcelona: 3982704, ankara: 3612251, berlin: 3560908, athens: 3101979,
};
addNames(EUROPE_CITIES, { moscow: "Moskva", st_petersburg: "Sankt Petersborg", athens: "Athen" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(EUROPE_CITIES, {
  istanbul: "伊斯坦布尔", moscow: "莫斯科", london: "伦敦", paris: "巴黎", madrid: "马德里", st_petersburg: "圣彼得堡",
  barcelona: "巴塞罗那", ankara: "安卡拉", berlin: "柏林", athens: "雅典",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(EUROPE_CITIES, {
  istanbul: "イスタンブール", moscow: "モスクワ", london: "ロンドン", paris: "パリ", madrid: "マドリード",
  st_petersburg: "サンクトペテルブルク", barcelona: "バルセロナ", ankara: "アンカラ", berlin: "ベルリン",
  athens: "アテネ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(EUROPE_CITIES, {
  istanbul: "إسطنبول", moscow: "موسكو", london: "لندن", paris: "باريس", madrid: "مدريد",
  st_petersburg: "سانت بطرسبرغ", barcelona: "برشلونة", ankara: "أنقرة", berlin: "برلين",
  athens: "أثينا",
}, "ar");
