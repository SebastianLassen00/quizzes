// The capitals of Denmark's 5 regions in denmark/names.js (where the regional council sits), by
// the same ids. First name is the one shown; all are accepted as answers. Used by scandinavia/.
const DK_REGION_CAPITALS = {
  hovedstaden: ["Hillerød"], sjaelland: ["Sorø"], syddanmark: ["Vejle"], midtjylland: ["Viborg"],
  nordjylland: ["Aalborg", "Ålborg"],
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese. 市 (city)
// is optional.
addNames(DK_REGION_CAPITALS, Object.fromEntries(Object.entries({
  hovedstaden: "希勒罗德", sjaelland: "索勒", syddanmark: "瓦埃勒", midtjylland: "维堡", nordjylland: "奥尔堡",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(DK_REGION_CAPITALS, {
  hovedstaden: ["ヒレレズ", "ヒレロズ"], sjaelland: ["ソーレ", "ソレー"], syddanmark: "ヴァイレ",
  midtjylland: "ヴィボー", nordjylland: "オールボー",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(DK_REGION_CAPITALS, {
  nordjylland: "آلبورغ",
}, "ar");
