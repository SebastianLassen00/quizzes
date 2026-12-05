// Iceland's 8 regions (landshlutar), keyed by the ids in map.js. First name is the one shown; all
// are accepted as answers, the Icelandic ones always (Suðurland, Vestfirðir; ð and þ may be typed
// as d and th).
const ICELAND = {
  "capital-region": ["Capital Region", "Höfuðborgarsvæðið", "Höfuðborgarsvæði", "Greater Reykjavík", "Reykjavík"],
  "southern-peninsula": ["Southern Peninsula", "Suðurnes", "Reykjanes", "Reykjanes Peninsula"],
  "western-region": ["Western Region", "Vesturland", "West"],
  westfjords: ["Westfjords", "Vestfirðir", "West Fjords"],
  "northwestern-region": ["Northwestern Region", "Norðurland vestra", "Northwest"],
  "northeastern-region": ["Northeastern Region", "Norðurland eystra", "Northeast"],
  "eastern-region": ["Eastern Region", "Austurland", "East"],
  "southern-region": ["Southern Region", "Suðurland", "South"],
};
// Danish names (see shared/lang.js): Danish uses the Icelandic ones, so they are shown first.
addNames(ICELAND, Object.fromEntries(Object.entries(ICELAND).map(([id, n]) => [id, n[1]])));
// Chinese names: shown first in Chinese, accepted only in Chinese. 地区 (region) is optional.
addNames(ICELAND, Object.fromEntries(Object.entries({
  "capital-region": ["首都"], "southern-peninsula": ["南半岛"], "western-region": ["西部"], westfjords: ["西峡湾"],
  "northwestern-region": ["西北"], "northeastern-region": ["东北"], "eastern-region": ["东部"], "southern-region": ["南部"],
}).map(([id, ns]) => [id, [ns[0] + "地区", ns[0] + "区", ...ns]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese. 地方 (region) is optional.
addNames(ICELAND, Object.fromEntries(Object.entries({
  "capital-region": ["首都", "ホフズボルガルスヴァイジ"], "southern-peninsula": ["南半島", "スズルネス"],
  "western-region": ["西部", "ヴェストゥルランド"], westfjords: ["西部フィヨルド", "ヴェストフィルジル"],
  "northwestern-region": ["北西", "ノルズルランド・ヴェストラ"], "northeastern-region": ["北東", "ノルズルランド・エイストラ"],
  "eastern-region": ["東部", "アイストゥルランド"], "southern-region": ["南部", "スズルランド"],
}).map(([id, ns]) => [id, [ns[0] + "地方", ...ns, ...ns.slice(1).map((n) => n + "地方")]])), "ja");
