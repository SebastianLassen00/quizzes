// The capitals of the countries in africa/names.js, by the same ids. Used by africa/capitals/ and world/.
// First name is the one shown. All names are accepted. Where the capital is split or recently
// moved (Benin, Burundi, Côte d'Ivoire, Eswatini, South Africa, Tanzania), the other city counts too.
// Western Sahara: Laayoune is the claimed capital (held by Morocco); the Sahrawi Republic governs
// from Tifariti (earlier Bir Lehlou). All three count.
const AFRICA_CAPITALS = {
  algeria: ["Algiers", "Alger"], angola: ["Luanda"], benin: ["Porto-Novo", "Cotonou"],
  botswana: ["Gaborone"], burkinafaso: ["Ouagadougou"], burundi: ["Gitega", "Bujumbura"],
  capeverde: ["Praia"], cameroon: ["Yaoundé", "Yaounde"], car: ["Bangui"],
  chad: ["N'Djamena", "Ndjamena"], comoros: ["Moroni"], congo: ["Brazzaville"],
  drc: ["Kinshasa"], ivorycoast: ["Yamoussoukro", "Abidjan"],
  djibouti: ["Djibouti", "Djibouti City"], egypt: ["Cairo"], eqguinea: ["Malabo"],
  eritrea: ["Asmara"], eswatini: ["Mbabane", "Lobamba"], ethiopia: ["Addis Ababa"],
  gabon: ["Libreville"], gambia: ["Banjul"], ghana: ["Accra"], guinea: ["Conakry"],
  guineabissau: ["Bissau"], kenya: ["Nairobi"], lesotho: ["Maseru"], liberia: ["Monrovia"],
  libya: ["Tripoli"], madagascar: ["Antananarivo", "Tana"], malawi: ["Lilongwe"],
  mali: ["Bamako"], mauritania: ["Nouakchott"], mauritius: ["Port Louis"], morocco: ["Rabat"],
  mozambique: ["Maputo"], namibia: ["Windhoek"], niger: ["Niamey"], nigeria: ["Abuja"],
  rwanda: ["Kigali"], saotome: ["São Tomé", "Sao Tome"], senegal: ["Dakar"],
  seychelles: ["Victoria"], sierraleone: ["Freetown"], somalia: ["Mogadishu"],
  southafrica: ["Pretoria", "Cape Town", "Bloemfontein"], southsudan: ["Juba"],
  sudan: ["Khartoum"], tanzania: ["Dodoma", "Dar es Salaam"], togo: ["Lomé", "Lome"],
  tunisia: ["Tunis"], uganda: ["Kampala"],
  westernsahara: ["Laayoune", "El Aaiún", "El Aaiun", "Tifariti", "Bir Lehlou"],
  zambia: ["Lusaka"], zimbabwe: ["Harare"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(AFRICA_CAPITALS, {
  algeria: "Algier", egypt: "Kairo", ethiopia: "Addis Abeba", southafrica: ["Pretoria", "Kapstaden"],
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(AFRICA_CAPITALS, {
  algeria: "阿尔及尔", angola: "罗安达", benin: "波多诺伏", botswana: "哈博罗内", burkinafaso: "瓦加杜古",
  burundi: "基特加", capeverde: "普拉亚", cameroon: "雅温得", car: "班吉", chad: "恩贾梅纳", comoros: "莫罗尼",
  congo: "布拉柴维尔", drc: "金沙萨", ivorycoast: "亚穆苏克罗", djibouti: ["吉布提", "吉布提市"], egypt: "开罗",
  eqguinea: "马拉博", eritrea: "阿斯马拉", eswatini: "姆巴巴内", ethiopia: "亚的斯亚贝巴", gabon: "利伯维尔",
  gambia: "班珠尔", ghana: "阿克拉", guinea: "科纳克里", guineabissau: "比绍", kenya: "内罗毕", lesotho: "马塞卢",
  liberia: "蒙罗维亚", libya: "的黎波里", madagascar: "塔那那利佛", malawi: "利隆圭", mali: "巴马科",
  mauritania: "努瓦克肖特", mauritius: "路易港", morocco: "拉巴特", mozambique: "马普托", namibia: "温得和克",
  niger: "尼亚美", nigeria: "阿布贾", rwanda: "基加利", saotome: "圣多美", senegal: "达喀尔", seychelles: "维多利亚",
  sierraleone: "弗里敦", somalia: "摩加迪沙", southafrica: "比勒陀利亚", southsudan: "朱巴", sudan: "喀土穆",
  tanzania: "多多马", togo: "洛美", tunisia: ["突尼斯", "突尼斯市"], uganda: "坎帕拉", westernsahara: "阿尤恩",
  zambia: "卢萨卡", zimbabwe: "哈拉雷",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(AFRICA_CAPITALS, {
  algeria: "アルジェ", angola: "ルアンダ", benin: "ポルトノボ", botswana: "ハボローネ",
  burkinafaso: "ワガドゥグー", burundi: "ギテガ", capeverde: "プライア", cameroon: "ヤウンデ", car: "バンギ",
  chad: "ンジャメナ", comoros: "モロニ", congo: "ブラザビル", drc: "キンシャサ", ivorycoast: "ヤムスクロ",
  djibouti: "ジブチ", egypt: "カイロ", eqguinea: "マラボ", eritrea: "アスマラ", eswatini: "ムババーネ",
  ethiopia: "アディスアベバ", gabon: "リーブルビル", gambia: "バンジュール", ghana: "アクラ", guinea: "コナクリ",
  guineabissau: "ビサウ", kenya: "ナイロビ", lesotho: "マセル", liberia: "モンロビア", libya: "トリポリ",
  madagascar: "アンタナナリボ", malawi: "リロングウェ", mali: "バマコ", mauritania: "ヌアクショット",
  mauritius: "ポートルイス", morocco: "ラバト", mozambique: "マプト", namibia: "ウィントフック",
  niger: "ニアメ", nigeria: "アブジャ", rwanda: "キガリ", saotome: "サントメ", senegal: "ダカール",
  seychelles: "ビクトリア", sierraleone: "フリータウン", somalia: "モガディシュ", southafrica: "プレトリア",
  southsudan: "ジュバ", sudan: "ハルツーム", tanzania: "ドドマ", togo: "ロメ", tunisia: "チュニス",
  uganda: "カンパラ", westernsahara: ["ラユーン", "アイウン"], zambia: "ルサカ", zimbabwe: "ハラレ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' capitals' names are their own language's, so they count in every language.
addNames(AFRICA_CAPITALS, {
  algeria: "الجزائر", angola: "لواندا", benin: "بورتو نوفو", botswana: "غابورون",
  burkinafaso: "واغادوغو", burundi: "جيتيغا", capeverde: "برايا", cameroon: "ياوندي", car: "بانغي",
  chad: "انجامينا", comoros: "موروني", congo: "برازافيل", drc: "كينشاسا", ivorycoast: "ياموسوكرو",
  djibouti: "جيبوتي", egypt: "القاهرة", eqguinea: "مالابو", eritrea: "أسمرة", eswatini: "مباباني",
  ethiopia: "أديس أبابا", gabon: "ليبرفيل", gambia: "بانجول", ghana: "أكرا", guinea: "كوناكري",
  guineabissau: "بيساو", kenya: "نيروبي", lesotho: "ماسيرو", liberia: "مونروفيا", libya: "طرابلس",
  madagascar: "أنتاناناريفو", malawi: "ليلونغوي", mali: "باماكو", mauritania: "نواكشوط",
  mauritius: "بورت لويس", morocco: "الرباط", mozambique: "مابوتو", namibia: "ويندهوك",
  niger: "نيامي", nigeria: "أبوجا", rwanda: "كيغالي", saotome: "ساو تومي", senegal: "داكار",
  seychelles: "فيكتوريا", sierraleone: "فريتاون", somalia: "مقديشو", southafrica: "بريتوريا",
  southsudan: "جوبا", sudan: "الخرطوم", tanzania: "دودوما", togo: "لومي", tunisia: "تونس",
  uganda: "كمبالا", westernsahara: "العيون", zambia: "لوساكا", zimbabwe: "هراري",
}, "ar");
addNames(AFRICA_CAPITALS, {
  algeria: "الجزائر", chad: "انجامينا", comoros: "موروني", djibouti: "جيبوتي", egypt: "القاهرة",
  libya: "طرابلس", mauritania: "نواكشوط", morocco: "الرباط", somalia: "مقديشو", sudan: "الخرطوم",
  tunisia: "تونس", westernsahara: "العيون",
}, "ar", true);
