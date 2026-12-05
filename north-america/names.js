// The 23 North American countries every North America quiz uses (Central America and the
// Caribbean included), keyed by the ids in map.js and flag-svg/. First name is the one shown;
// all are accepted as answers.
const NORTH_AMERICA = {
  antigua: ["Antigua and Barbuda", "Antigua"], bahamas: ["Bahamas"], barbados: ["Barbados"],
  belize: ["Belize"], canada: ["Canada"], costarica: ["Costa Rica"], cuba: ["Cuba"],
  dominica: ["Dominica"], dominicanrep: ["Dominican Republic", "Dominican Rep", "DR"],
  elsalvador: ["El Salvador", "Salvador"], grenada: ["Grenada"], guatemala: ["Guatemala"],
  haiti: ["Haiti"], honduras: ["Honduras"], jamaica: ["Jamaica"], mexico: ["Mexico", "México"],
  nicaragua: ["Nicaragua"], panama: ["Panama", "Panamá"],
  stkitts: ["Saint Kitts and Nevis", "St Kitts and Nevis", "Saint Kitts", "St Kitts"],
  stlucia: ["Saint Lucia", "St Lucia"],
  stvincent: ["Saint Vincent and the Grenadines", "St Vincent and the Grenadines", "Saint Vincent", "St Vincent"],
  trinidad: ["Trinidad and Tobago", "Trinidad"],
  usa: ["United States", "USA", "US", "United States of America", "America"],
};
// The country's name inside a sentence: "the Bahamas", "the United States".
const northAmericaName = (id) =>
  (LANG === "en" && ["bahamas", "dominicanrep", "usa"].includes(id) ? "the " : "") + NORTH_AMERICA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(NORTH_AMERICA, {
  antigua: "Antigua og Barbuda", dominicanrep: ["Den Dominikanske Republik", "Dominikanske Republik"],
  stkitts: ["Saint Kitts og Nevis", "St. Kitts og Nevis"],
  stvincent: ["Saint Vincent og Grenadinerne", "St. Vincent og Grenadinerne"],
  trinidad: "Trinidad og Tobago", usa: ["USA", "De Forenede Stater", "Forenede Stater"],
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(NORTH_AMERICA, {
  antigua: "安提瓜和巴布达", bahamas: "巴哈马", barbados: "巴巴多斯", belize: "伯利兹", canada: "加拿大",
  costarica: "哥斯达黎加", cuba: "古巴", dominica: "多米尼克", dominicanrep: ["多米尼加", "多米尼加共和国"],
  elsalvador: "萨尔瓦多", grenada: "格林纳达", guatemala: "危地马拉", haiti: "海地", honduras: "洪都拉斯",
  jamaica: "牙买加", mexico: "墨西哥", nicaragua: "尼加拉瓜", panama: "巴拿马", stkitts: "圣基茨和尼维斯",
  stlucia: "圣卢西亚", stvincent: "圣文森特和格林纳丁斯", trinidad: "特立尼达和多巴哥", usa: ["美国", "美利坚合众国"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(NORTH_AMERICA, {
  antigua: ["アンティグア・バーブーダ", "アンティグアバーブーダ"], bahamas: "バハマ", barbados: "バルバドス",
  belize: "ベリーズ", canada: "カナダ", costarica: "コスタリカ", cuba: "キューバ", dominica: "ドミニカ国",
  dominicanrep: "ドミニカ共和国", elsalvador: "エルサルバドル", grenada: "グレナダ", guatemala: "グアテマラ",
  haiti: "ハイチ", honduras: "ホンジュラス", jamaica: "ジャマイカ", mexico: "メキシコ", nicaragua: "ニカラグア",
  panama: "パナマ", stkitts: ["セントクリストファー・ネービス", "セントクリストファーネービス"], stlucia: "セントルシア",
  stvincent: ["セントビンセント・グレナディーン", "セントビンセントグレナディーン"],
  trinidad: ["トリニダード・トバゴ", "トリニダードトバゴ"], usa: ["アメリカ", "アメリカ合衆国", "米国"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' names are their own language's, so they count in every language.
addNames(NORTH_AMERICA, {
  antigua: "أنتيغوا وباربودا", bahamas: "جزر البهاما", barbados: "باربادوس", belize: "بليز",
  canada: "كندا", costarica: "كوستاريكا", cuba: "كوبا", dominica: "دومينيكا",
  dominicanrep: "جمهورية الدومينيكان", elsalvador: "السلفادور", grenada: "غرينادا",
  guatemala: "غواتيمالا", haiti: "هايتي", honduras: "هندوراس", jamaica: "جامايكا", mexico: "المكسيك",
  nicaragua: "نيكاراغوا", panama: "بنما", stkitts: "سانت كيتس ونيفيس", stlucia: "سانت لوسيا",
  stvincent: "سانت فينسنت والغرينادين", trinidad: "ترينيداد وتوباغو",
  usa: ["الولايات المتحدة", "أمريكا", "الولايات المتحدة الأمريكية"],
}, "ar");
