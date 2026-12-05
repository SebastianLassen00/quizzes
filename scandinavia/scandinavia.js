// The Scandinavia quizzes reuse the three countries' data: load denmark/, sweden/ and norway/
// names.js and capitals.js first (see scandinavia/<quiz>/index.html), then this file. Their ids
// never clash (tools/nordic-map.mjs checks).
const SCANDINAVIA = { ...DK_REGIONS, ...SWEDEN, ...NORWAY };
const SCANDINAVIA_CAPITALS = { ...DK_REGION_CAPITALS, ...SWEDEN_CAPITALS, ...NORWAY_CAPITALS };
// The place's country, for the end screen's list.
const scandinaviaCountry = (id) => id in DK_REGIONS ? t("Denmark", "Danmark", "丹麦", "デンマーク", "الدنمارك")
  : id in SWEDEN ? t("Sweden", "Sverige", "瑞典", "スウェーデン", "السويد") : t("Norway", "Norge", "挪威", "ノルウェー", "النرويج");
