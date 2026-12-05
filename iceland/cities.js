// The ten largest towns of Iceland, largest first. First name is the one shown; all are accepted,
// the Icelandic ones always (ð and þ may be typed as d and th). A town is Statistics Iceland's
// locality (þéttbýlisstaður), so Greater Reykjavík is the whole capital area as one town, and
// Iceland's municipalities, which often join several towns and the farms around them, are not used.
// Population: Statistics Iceland, 1 January 2026, table MAN030102.
const ICELAND_CITIES = {
  reykjavik: ["Greater Reykjavík", "Reykjavík", "Höfuðborgarsvæðið"],
  keflavik: ["Keflavík and Njarðvík", "Keflavík og Njarðvík", "Keflavík", "Njarðvík", "Reykjanesbær"],
  akureyri: ["Akureyri"],
  selfoss: ["Selfoss", "Árborg"],
  akranes: ["Akranes"],
  vestmannaeyjar: ["Vestmannaeyjar", "Westman Islands", "Heimaey"],
  hveragerdi: ["Hveragerði"],
  alftanes: ["Álftanes"],
  isafjordur: ["Ísafjörður"],
  egilsstadir: ["Egilsstaðir"],
};
const ICELAND_CITY_POP = {
  reykjavik: 247162, keflavik: 22572, akureyri: 20467, selfoss: 11066, akranes: 8607,
  vestmannaeyjar: 4518, hveragerdi: 3353, alftanes: 2916, isafjordur: 2807, egilsstadir: 2719,
};
// More about a town, shown when its row is tapped once it's found (never before: no spoilers).
const ICELAND_CITY_DETAIL = {
  reykjavik: t("Reykjavík with Kópavogur, Hafnarfjörður, Garðabær, Mosfellsbær and Seltjarnarnes",
    "Reykjavík med Kópavogur, Hafnarfjörður, Garðabær, Mosfellsbær og Seltjarnarnes",
    "雷克雅未克及首都地区的其他城镇", "レイキャヴィークと首都地方のほかの町", "ريكيافيك مع كوبافوغور وهافنارفيوردور وغاردابير وموسفيلسبير وسلتيارنارنس"),
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(ICELAND_CITIES, { keflavik: "Keflavík og Njarðvík", vestmannaeyjar: "Vestmannaøerne" });
// Chinese names: shown first in Chinese, accepted only in Chinese.
addNames(ICELAND_CITIES, {
  reykjavik: ["大雷克雅未克", "雷克雅未克"], keflavik: ["凯夫拉维克和尼亚兹维克", "凯夫拉维克"], akureyri: "阿克雷里",
  selfoss: "塞尔福斯", akranes: "阿克拉内斯", vestmannaeyjar: ["韦斯特曼纳群岛", "韦斯特曼群岛"], hveragerdi: "赫韦拉格尔济",
  alftanes: "阿尔夫塔内斯", isafjordur: "伊萨菲厄泽", egilsstadir: "埃伊尔斯塔济",
}, "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(ICELAND_CITIES, {
  reykjavik: ["レイキャヴィーク都市圏", "レイキャヴィーク", "レイキャビク"], keflavik: ["ケプラヴィークとニャルズヴィーク", "ケプラヴィーク", "ケフラヴィーク"],
  akureyri: "アークレイリ", selfoss: "セルフォス", akranes: "アクラネス", vestmannaeyjar: ["ヴェストマン諸島", "ヴェストマンナエイヤル"],
  hveragerdi: "フヴェラゲルジ", alftanes: "アウルフタネス", isafjordur: "イーサフィヨルズル", egilsstadir: "エイイルススタジル",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(ICELAND_CITIES, {
  reykjavik: "ريكيافيك", akureyri: "أكوريري",
}, "ar");
