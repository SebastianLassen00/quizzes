// The ten largest cities of the USA, largest first. First name is the one shown; all are accepted.
// Population: US Census Bureau, city and town population estimates (Vintage 2025, sub-est2025),
// 1 July 2025, for the city itself within its limits, not its metro area.
const USA_CITIES = {
  new_york: ["New York City", "New York", "NYC"],
  los_angeles: ["Los Angeles", "LA"],
  chicago: ["Chicago"],
  houston: ["Houston"],
  phoenix: ["Phoenix"],
  philadelphia: ["Philadelphia", "Philly"],
  san_antonio: ["San Antonio"],
  san_diego: ["San Diego"],
  dallas: ["Dallas"],
  fort_worth: ["Fort Worth", "Ft Worth"],
};
const USA_CITY_POP = {
  new_york: 8584629, los_angeles: 3869089, chicago: 2731585, houston: 2397315, phoenix: 1665481,
  philadelphia: 1574281, san_antonio: 1548422, san_diego: 1406106, dallas: 1329491, fort_worth: 1028117,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(USA_CITIES, {
  new_york: "纽约", los_angeles: "洛杉矶", chicago: "芝加哥", houston: "休斯敦", phoenix: ["菲尼克斯", "凤凰城"],
  philadelphia: ["费城", "费拉德尔菲亚"], san_antonio: "圣安东尼奥", san_diego: ["圣迭戈", "圣地亚哥"], dallas: "达拉斯",
  fort_worth: "沃思堡",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(USA_CITIES, {
  new_york: "ニューヨーク", los_angeles: "ロサンゼルス", chicago: "シカゴ", houston: "ヒューストン",
  phoenix: "フェニックス", philadelphia: "フィラデルフィア", san_antonio: "サンアントニオ",
  san_diego: "サンディエゴ", dallas: "ダラス", fort_worth: "フォートワース",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(USA_CITIES, {
  new_york: ["نيويورك", "مدينة نيويورك"], los_angeles: "لوس أنجلوس", chicago: "شيكاغو",
  houston: "هيوستن", phoenix: "فينيكس", philadelphia: "فيلادلفيا", san_antonio: "سان أنطونيو",
  san_diego: "سان دييغو", dallas: "دالاس", fort_worth: "فورت وورث",
}, "ar");
