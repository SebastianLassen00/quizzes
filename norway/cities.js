// The ten largest cities of Norway, largest first. First name is the one shown; all are accepted,
// either name of a joined pair too (Sandnes for Stavanger/Sandnes). A city is Statistics Norway's
// urban settlement (tettsted), so Oslo is the whole built-up area around it: Norway's municipalities
// count suburbs such as Bærum as places of their own.
// Population: Statistics Norway (SSB), 1 January 2026, table 04859.
const NORWAY_CITIES = {
  oslo: ["Oslo"],
  bergen: ["Bergen"],
  stavanger: ["Stavanger/Sandnes", "Stavanger", "Sandnes"],
  trondheim: ["Trondheim"],
  drammen: ["Drammen"],
  fredrikstad: ["Fredrikstad/Sarpsborg", "Fredrikstad", "Sarpsborg"],
  skien: ["Porsgrunn/Skien", "Skien", "Porsgrunn"],
  kristiansand: ["Kristiansand"],
  tonsberg: ["Tønsberg"],
  alesund: ["Ålesund", "Aalesund"],
};
const NORWAY_CITY_POP = {
  oslo: 1119478, bergen: 274589, stavanger: 244378, trondheim: 202397, drammen: 126230,
  fredrikstad: 123608, skien: 97240, kristiansand: 68300, tonsberg: 57011, alesund: 56763,
};
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(NORWAY_CITIES, Object.fromEntries(Object.entries({
  oslo: ["奥斯陆"], bergen: ["卑尔根"], stavanger: ["斯塔万格/桑内斯", "斯塔万格", "桑内斯"],
  trondheim: ["特隆赫姆"], drammen: ["德拉门"], fredrikstad: ["腓特烈斯塔/萨尔普斯堡", "腓特烈斯塔", "萨尔普斯堡"],
  skien: ["波什格伦/希恩", "希恩", "波什格伦"], kristiansand: ["克里斯蒂安桑"], tonsberg: ["滕斯贝格"],
  alesund: ["奥勒松"],
}).map(([id, ns]) => [id, [...ns, ...ns.filter((n) => !n.includes("/")).map((n) => n + "市")]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(NORWAY_CITIES, {
  oslo: "オスロ", bergen: "ベルゲン", stavanger: ["スタヴァンゲル/サンネス", "スタヴァンゲル", "サンネス"],
  trondheim: "トロンハイム", drammen: "ドラメン",
  fredrikstad: ["フレドリクスタ/サルプスボルグ", "フレドリクスタ", "サルプスボルグ"],
  skien: ["ポルスグルン/シーエン", "シーエン", "ポルスグルン"], kristiansand: "クリスチャンサン",
  tonsberg: "トンスベルグ", alesund: "オーレスン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(NORWAY_CITIES, {
  oslo: "أوسلو", bergen: "بيرغن", stavanger: "ستافانغر", trondheim: "تروندهايم",
}, "ar");
