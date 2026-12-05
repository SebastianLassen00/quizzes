// The ten largest cities of Oceania, largest first. First name is the one shown; all are accepted.
// Population: urban areas, each country's latest official figure, as listed on Wikipedia's "List
// of cities in Oceania by population": Australia's Significant Urban Areas (ABS, June 2025), New
// Zealand's urban areas (Stats NZ, June 2025) and Port Moresby (PNG census, 2024). The UN count
// used by the other regions splits these cities into suburbs ("Point Cook", "Glenfield"), so it
// isn't used here.
const OCEANIA_CITIES = {
  melbourne: ["Melbourne"],
  sydney: ["Sydney"],
  brisbane: ["Brisbane"],
  perth: ["Perth"],
  auckland: ["Auckland", "Tāmaki Makaurau"],
  adelaide: ["Adelaide"],
  gold_coast: ["Gold Coast", "Gold Coast–Tweed Heads", "Gold Coast-Tweed Heads"],
  port_moresby: ["Port Moresby"],
  newcastle: ["Newcastle", "Newcastle–Maitland", "Newcastle-Maitland"],
  canberra: ["Canberra", "Canberra–Queanbeyan", "Canberra-Queanbeyan"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const OCEANIA_CITY_DETAIL = {
  gold_coast: t("with Tweed Heads, across the state border", "med Tweed Heads, på den anden side af delstatsgrænsen", "含州界另一侧的特威德黑兹", "州境の向こうのツイードヘッズを含む", "مع تويد هيدز، عبر حدود الولاية"),
  port_moresby: t("the 2024 census", "folketællingen 2024", "2024年人口普查", "2024年国勢調査", "تعداد 2024"),
  newcastle: t("with Maitland", "med Maitland", "含梅特兰", "メイトランドを含む", "مع ميتلاند"),
  canberra: t("with Queanbeyan, just across the border in New South Wales", "med Queanbeyan, lige over grænsen i New South Wales", "含新南威尔士州边界另一侧的昆比恩", "境界のすぐ向こう、ニューサウスウェールズ州のクイーンビヤンを含む", "مع كوينبيان، عبر الحدود مباشرة في نيو ساوث ويلز"),
};
const OCEANIA_CITY_POP = {
  melbourne: 5328274,
  sydney: 5219675,
  brisbane: 2745086,
  perth: 2430757,
  auckland: 1547200,
  adelaide: 1470938,
  gold_coast: 761634,
  port_moresby: 756754,
  newcastle: 541634,
  canberra: 521049,
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(OCEANIA_CITIES, {
  melbourne: "墨尔本", sydney: "悉尼", brisbane: "布里斯班", perth: "珀斯", auckland: "奥克兰", adelaide: "阿德莱德",
  gold_coast: "黄金海岸", port_moresby: "莫尔兹比港", newcastle: "纽卡斯尔", canberra: "堪培拉",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(OCEANIA_CITIES, {
  melbourne: "メルボルン", sydney: "シドニー", brisbane: "ブリスベン", perth: "パース", auckland: "オークランド",
  adelaide: "アデレード", gold_coast: "ゴールドコースト", port_moresby: "ポートモレスビー",
  newcastle: "ニューカッスル", canberra: "キャンベラ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(OCEANIA_CITIES, {
  melbourne: "ملبورن", sydney: "سيدني", brisbane: "بريزبن", perth: "بيرث", auckland: "أوكلاند",
  adelaide: "أديلايد", gold_coast: "غولد كوست", port_moresby: "بورت مورسبي", newcastle: "نيوكاسل",
  canberra: "كانبرا",
}, "ar");
