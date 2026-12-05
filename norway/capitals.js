// The capitals (administrative centres, where the county council sits) of the fylker in
// norway/names.js, by the same ids. First name is the one shown; all are accepted as answers, the
// Norwegian and Sami ones always (Romsa). Akershus is run from Oslo, outside its own borders;
// Trøndelag from Steinkjer, not Trondheim.
const NORWAY_CAPITALS = {
  ostfold: ["Sarpsborg"], akershus: ["Oslo"], oslo: ["Oslo"], innlandet: ["Hamar"], buskerud: ["Drammen"],
  vestfold: ["Tønsberg"], telemark: ["Skien"], agder: ["Kristiansand"], rogaland: ["Stavanger"],
  vestland: ["Bergen"], "more-og-romsdal": ["Molde"], trondelag: ["Steinkjer"], nordland: ["Bodø"],
  troms: ["Tromsø", "Romsa"], finnmark: ["Vadsø", "Čáhcesuolu", "Vesisaari"],
};
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(NORWAY_CAPITALS, Object.fromEntries(Object.entries({
  ostfold: "萨尔普斯堡", akershus: "奥斯陆", oslo: "奥斯陆", innlandet: "哈马尔", buskerud: "德拉门",
  vestfold: "滕斯贝格", telemark: "希恩", agder: "克里斯蒂安桑", rogaland: "斯塔万格", vestland: "卑尔根",
  "more-og-romsdal": "莫尔德", trondelag: "斯泰恩谢尔", nordland: "博德", troms: "特罗姆瑟", finnmark: "瓦德瑟",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(NORWAY_CAPITALS, {
  ostfold: "サルプスボルグ", akershus: "オスロ", oslo: "オスロ", innlandet: "ハーマル", buskerud: "ドラメン",
  vestfold: "トンスベルグ", telemark: "シーエン", agder: "クリスチャンサン", rogaland: "スタヴァンゲル",
  vestland: "ベルゲン", "more-og-romsdal": "モルデ", trondelag: "スタインシャー", nordland: "ボードー",
  troms: "トロムソ", finnmark: "ヴァドソー",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(NORWAY_CAPITALS, {
  akershus: "أوسلو", oslo: "أوسلو", rogaland: "ستافانغر", vestland: "بيرغن",
}, "ar");
