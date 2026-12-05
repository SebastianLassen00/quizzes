// The Nordic quizzes reuse the five countries' data: load denmark/, sweden/, norway/, finland/ and
// iceland/ names.js, and the first four's capitals.js, first (see nordic/<quiz>/index.html), then
// this file. Their ids never clash (tools/nordic-map.mjs checks). Iceland's regions have no
// capitals, so the capitals quiz leaves them out (drawn as plain land).
const NORDIC = { ...DK_REGIONS, ...SWEDEN, ...NORWAY, ...FINLAND, ...ICELAND };
const NORDIC_CAPITALS = { ...DK_REGION_CAPITALS, ...SWEDEN_CAPITALS, ...NORWAY_CAPITALS, ...FINLAND_CAPITALS };
// The place's country, for the end screen's list.
const nordicCountry = (id) => id in DK_REGIONS ? t("Denmark", "Danmark", "丹麦", "デンマーク", "الدنمارك")
  : id in SWEDEN ? t("Sweden", "Sverige", "瑞典", "スウェーデン", "السويد")
  : id in NORWAY ? t("Norway", "Norge", "挪威", "ノルウェー", "النرويج")
  : id in FINLAND ? t("Finland", "Finland", "芬兰", "フィンランド", "فنلندا") : t("Iceland", "Island", "冰岛", "アイスランド", "آيسلندا");
