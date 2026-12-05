// The capitals (regional centres) of the regions in finland/names.js, by the same ids. First name
// is the one shown; all are accepted as answers, the Finnish and Swedish ones always (Åbo,
// Maarianhamina). Kymenlaakso has two: Kotka is the official regional centre, Kouvola runs it.
const FINLAND_CAPITALS = {
  uusimaa: ["Helsinki", "Helsingfors"], "southwest-finland": ["Turku", "Åbo"], satakunta: ["Pori", "Björneborg"],
  "kanta-hame": ["Hämeenlinna", "Tavastehus"], pirkanmaa: ["Tampere", "Tammerfors"], "paijat-hame": ["Lahti", "Lahtis"],
  kymenlaakso: ["Kotka", "Kouvola"], "south-karelia": ["Lappeenranta", "Villmanstrand"],
  "south-savo": ["Mikkeli", "S:t Michel", "Sankt Michel"], "north-savo": ["Kuopio"], "north-karelia": ["Joensuu"],
  "central-finland": ["Jyväskylä"], "south-ostrobothnia": ["Seinäjoki"], ostrobothnia: ["Vaasa", "Vasa"],
  "central-ostrobothnia": ["Kokkola", "Karleby"], "north-ostrobothnia": ["Oulu", "Uleåborg"],
  kainuu: ["Kajaani", "Kajana"], lapland: ["Rovaniemi"], aland: ["Mariehamn", "Maarianhamina"],
};
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(FINLAND_CAPITALS, Object.fromEntries(Object.entries({
  uusimaa: ["赫尔辛基"], "southwest-finland": ["图尔库"], satakunta: ["波里"], "kanta-hame": ["海门林纳"],
  pirkanmaa: ["坦佩雷"], "paijat-hame": ["拉赫蒂"], kymenlaakso: ["科特卡", "科沃拉"], "south-karelia": ["拉彭兰塔"],
  "south-savo": ["米凯利"], "north-savo": ["库奥皮奥"], "north-karelia": ["约恩苏"], "central-finland": ["于韦斯屈莱"],
  "south-ostrobothnia": ["塞伊奈约基"], ostrobothnia: ["瓦萨"], "central-ostrobothnia": ["科科拉"],
  "north-ostrobothnia": ["奥卢"], kainuu: ["卡亚尼"], lapland: ["罗瓦涅米"], aland: ["玛丽港", "玛丽港市"],
}).map(([id, ns]) => [id, [...ns, ...ns.filter((n) => !n.endsWith("市")).map((n) => n + "市")]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(FINLAND_CAPITALS, {
  uusimaa: "ヘルシンキ", "southwest-finland": "トゥルク", satakunta: "ポリ", "kanta-hame": "ハメーンリンナ",
  pirkanmaa: "タンペレ", "paijat-hame": "ラハティ", kymenlaakso: ["コトカ", "コウヴォラ"], "south-karelia": "ラッペーンランタ",
  "south-savo": "ミッケリ", "north-savo": "クオピオ", "north-karelia": "ヨエンスー", "central-finland": "ユヴァスキュラ",
  "south-ostrobothnia": "セイナヨキ", ostrobothnia: "ヴァーサ", "central-ostrobothnia": "コッコラ",
  "north-ostrobothnia": "オウル", kainuu: "カヤーニ", lapland: "ロヴァニエミ", aland: "マリエハムン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(FINLAND_CAPITALS, {
  uusimaa: "هلسنكي", "southwest-finland": "توركو", pirkanmaa: "تامبيري",
  "north-ostrobothnia": "أولو",
}, "ar");
