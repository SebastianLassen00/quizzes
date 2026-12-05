// The capitals of the countries in north-america/names.js, by the same ids. Used by north-america/capitals/ and world/.
// First name is the one shown. All names are accepted, including local spellings.
const NORTH_AMERICA_CAPITALS = {
  antigua: ["St. John's", "Saint John's", "St Johns"], bahamas: ["Nassau"], barbados: ["Bridgetown"],
  belize: ["Belmopan"], canada: ["Ottawa"], costarica: ["San José", "San Jose"],
  cuba: ["Havana", "La Habana"], dominica: ["Roseau"], dominicanrep: ["Santo Domingo"],
  elsalvador: ["San Salvador"], grenada: ["St. George's", "Saint George's", "St Georges"],
  guatemala: ["Guatemala City", "Guatemala", "Ciudad de Guatemala"], haiti: ["Port-au-Prince"],
  honduras: ["Tegucigalpa"], jamaica: ["Kingston"],
  mexico: ["Mexico City", "Ciudad de México", "CDMX"], nicaragua: ["Managua"],
  panama: ["Panama City", "Panamá", "Panama"], stkitts: ["Basseterre"], stlucia: ["Castries"],
  stvincent: ["Kingstown"], trinidad: ["Port of Spain"],
  usa: ["Washington, D.C.", "Washington", "Washington DC"],
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(NORTH_AMERICA_CAPITALS, {
  antigua: "圣约翰", bahamas: "拿骚", barbados: "布里奇敦", belize: "贝尔莫潘", canada: "渥太华", costarica: "圣何塞",
  cuba: "哈瓦那", dominica: "罗索", dominicanrep: "圣多明各", elsalvador: "圣萨尔瓦多", grenada: "圣乔治",
  guatemala: "危地马拉城", haiti: "太子港", honduras: "特古西加尔巴", jamaica: "金斯敦", mexico: "墨西哥城",
  nicaragua: "马那瓜", panama: "巴拿马城", stkitts: "巴斯特尔", stlucia: "卡斯特里", stvincent: "金斯敦",
  trinidad: "西班牙港", usa: ["华盛顿", "华盛顿特区"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(NORTH_AMERICA_CAPITALS, {
  antigua: "セントジョンズ", bahamas: "ナッソー", barbados: "ブリッジタウン", belize: "ベルモパン",
  canada: "オタワ", costarica: "サンホセ", cuba: "ハバナ", dominica: "ロゾー", dominicanrep: "サントドミンゴ",
  elsalvador: "サンサルバドル", grenada: "セントジョージズ", guatemala: "グアテマラシティ", haiti: "ポルトープランス",
  honduras: "テグシガルパ", jamaica: "キングストン", mexico: "メキシコシティ", nicaragua: "マナグア",
  panama: "パナマシティ", stkitts: "バセテール", stlucia: "カストリーズ", stvincent: "キングスタウン",
  trinidad: "ポートオブスペイン", usa: ["ワシントンD.C.", "ワシントン"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' capitals' names are their own language's, so they count in every language.
addNames(NORTH_AMERICA_CAPITALS, {
  antigua: "سانت جونز", bahamas: "ناساو", barbados: "بريدجتاون", belize: "بلموبان", canada: "أوتاوا",
  costarica: "سان خوسيه", cuba: "هافانا", dominica: "روسو", dominicanrep: "سانتو دومينغو",
  elsalvador: "سان سلفادور", grenada: "سانت جورجز", guatemala: "مدينة غواتيمالا",
  haiti: "بورت أو برنس", honduras: "تيغوسيغالبا", jamaica: "كينغستون", mexico: "مكسيكو سيتي",
  nicaragua: "ماناغوا", panama: "مدينة بنما", stkitts: "باستير", stlucia: "كاستريز",
  stvincent: "كينغستاون", trinidad: "بورت أوف سبين", usa: "واشنطن",
}, "ar");
