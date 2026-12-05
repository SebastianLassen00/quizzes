// The 55 African countries every Africa quiz uses (the 54 UN members and Western Sahara), keyed
// by the ids in map.js and flag-svg/. First name is the one shown; all are accepted as answers.
const AFRICA = {
  algeria: ["Algeria"], angola: ["Angola"], benin: ["Benin"], botswana: ["Botswana"],
  burkinafaso: ["Burkina Faso"], burundi: ["Burundi"], capeverde: ["Cape Verde", "Cabo Verde"],
  cameroon: ["Cameroon"], car: ["Central African Republic", "CAR"], chad: ["Chad"],
  comoros: ["Comoros"], congo: ["Republic of the Congo", "Congo", "Congo-Brazzaville"],
  drc: ["DR Congo", "Democratic Republic of the Congo", "DRC", "Congo-Kinshasa", "Zaire"],
  ivorycoast: ["Ivory Coast", "Côte d'Ivoire"], djibouti: ["Djibouti"], egypt: ["Egypt"],
  eqguinea: ["Equatorial Guinea"], eritrea: ["Eritrea"], eswatini: ["Eswatini", "Swaziland"],
  ethiopia: ["Ethiopia"], gabon: ["Gabon"], gambia: ["Gambia"], ghana: ["Ghana"],
  guinea: ["Guinea"], guineabissau: ["Guinea-Bissau"], kenya: ["Kenya"], lesotho: ["Lesotho"],
  liberia: ["Liberia"], libya: ["Libya"], madagascar: ["Madagascar"], malawi: ["Malawi"],
  mali: ["Mali"], mauritania: ["Mauritania"], mauritius: ["Mauritius"], morocco: ["Morocco"],
  mozambique: ["Mozambique"], namibia: ["Namibia"], niger: ["Niger"], nigeria: ["Nigeria"],
  rwanda: ["Rwanda"], saotome: ["São Tomé and Príncipe", "São Tomé", "Sao Tome and Principe"],
  senegal: ["Senegal"], seychelles: ["Seychelles"], sierraleone: ["Sierra Leone"],
  somalia: ["Somalia"], southafrica: ["South Africa", "RSA"], southsudan: ["South Sudan"],
  sudan: ["Sudan"], tanzania: ["Tanzania"], togo: ["Togo"], tunisia: ["Tunisia"],
  uganda: ["Uganda"], westernsahara: ["Western Sahara", "Sahrawi Republic", "SADR"],
  zambia: ["Zambia"], zimbabwe: ["Zimbabwe"],
};
// The country's name inside a sentence: "the Gambia", "the Central African Republic".
const africaName = (id) => (LANG === "en" && ["gambia", "car", "congo"].includes(id) ? "the " : "") + AFRICA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(AFRICA, {
  algeria: "Algeriet", capeverde: "Kap Verde", cameroon: "Cameroun",
  car: ["Den Centralafrikanske Republik", "Centralafrikanske Republik"], chad: "Tchad",
  comoros: "Comorerne", congo: "Republikken Congo",
  drc: ["DR Congo", "Den Demokratiske Republik Congo", "Demokratiske Republik Congo"],
  ivorycoast: "Elfenbenskysten", egypt: "Egypten", eqguinea: "Ækvatorialguinea", ethiopia: "Etiopien",
  libya: "Libyen", mauritania: "Mauretanien", morocco: "Marokko", saotome: "São Tomé og Príncipe",
  seychelles: "Seychellerne", southafrica: "Sydafrika", southsudan: "Sydsudan", tunisia: "Tunesien",
  westernsahara: "Vestsahara",
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(AFRICA, {
  algeria: "阿尔及利亚", angola: "安哥拉", benin: "贝宁", botswana: "博茨瓦纳", burkinafaso: "布基纳法索",
  burundi: "布隆迪", capeverde: "佛得角", cameroon: "喀麦隆", car: ["中非共和国", "中非"], chad: "乍得",
  comoros: "科摩罗", congo: ["刚果共和国", "刚果布", "刚果"], drc: ["刚果民主共和国", "刚果金", "民主刚果"],
  ivorycoast: "科特迪瓦", djibouti: "吉布提", egypt: "埃及", eqguinea: "赤道几内亚", eritrea: "厄立特里亚",
  eswatini: ["埃斯瓦蒂尼", "斯威士兰"], ethiopia: "埃塞俄比亚", gabon: "加蓬", gambia: "冈比亚", ghana: "加纳",
  guinea: "几内亚", guineabissau: "几内亚比绍", kenya: "肯尼亚", lesotho: "莱索托", liberia: "利比里亚", libya: "利比亚",
  madagascar: "马达加斯加", malawi: "马拉维", mali: "马里", mauritania: "毛里塔尼亚", mauritius: "毛里求斯",
  morocco: "摩洛哥", mozambique: "莫桑比克", namibia: "纳米比亚", niger: "尼日尔", nigeria: "尼日利亚", rwanda: "卢旺达",
  saotome: "圣多美和普林西比", senegal: "塞内加尔", seychelles: "塞舌尔", sierraleone: "塞拉利昂", somalia: "索马里",
  southafrica: "南非", southsudan: "南苏丹", sudan: "苏丹", tanzania: "坦桑尼亚", togo: "多哥", tunisia: "突尼斯",
  uganda: "乌干达", westernsahara: "西撒哈拉", zambia: "赞比亚", zimbabwe: "津巴布韦",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(AFRICA, {
  algeria: "アルジェリア", angola: "アンゴラ", benin: "ベナン", botswana: "ボツワナ",
  burkinafaso: "ブルキナファソ", burundi: "ブルンジ", capeverde: "カーボベルデ", cameroon: "カメルーン",
  car: ["中央アフリカ共和国", "中央アフリカ"], chad: "チャド", comoros: "コモロ", congo: ["コンゴ共和国", "コンゴ"],
  drc: "コンゴ民主共和国", ivorycoast: "コートジボワール", djibouti: "ジブチ", egypt: "エジプト",
  eqguinea: "赤道ギニア", eritrea: "エリトリア", eswatini: ["エスワティニ", "スワジランド"], ethiopia: "エチオピア",
  gabon: "ガボン", gambia: "ガンビア", ghana: "ガーナ", guinea: "ギニア", guineabissau: "ギニアビサウ",
  kenya: "ケニア", lesotho: "レソト", liberia: "リベリア", libya: "リビア", madagascar: "マダガスカル",
  malawi: "マラウイ", mali: "マリ", mauritania: "モーリタニア", mauritius: "モーリシャス", morocco: "モロッコ",
  mozambique: "モザンビーク", namibia: "ナミビア", niger: "ニジェール", nigeria: "ナイジェリア",
  rwanda: "ルワンダ", saotome: ["サントメ・プリンシペ", "サントメプリンシペ"], senegal: "セネガル",
  seychelles: "セーシェル", sierraleone: "シエラレオネ", somalia: "ソマリア",
  southafrica: ["南アフリカ", "南アフリカ共和国"], southsudan: "南スーダン", sudan: "スーダン",
  tanzania: "タンザニア", togo: "トーゴ", tunisia: "チュニジア", uganda: "ウガンダ", westernsahara: "西サハラ",
  zambia: "ザンビア", zimbabwe: "ジンバブエ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' names are their own language's, so they count in every language.
addNames(AFRICA, {
  algeria: "الجزائر", angola: "أنغولا", benin: "بنين", botswana: "بوتسوانا",
  burkinafaso: "بوركينا فاسو", burundi: "بوروندي", capeverde: ["الرأس الأخضر", "كاب فيردي"],
  cameroon: "الكاميرون", car: "جمهورية أفريقيا الوسطى", chad: "تشاد",
  comoros: ["جزر القمر", "القمر"], congo: ["جمهورية الكونغو", "الكونغو برازافيل", "الكونغو"],
  drc: ["جمهورية الكونغو الديمقراطية", "الكونغو الديمقراطية"],
  ivorycoast: ["ساحل العاج", "كوت ديفوار"], djibouti: "جيبوتي", egypt: "مصر",
  eqguinea: "غينيا الاستوائية", eritrea: "إريتريا", eswatini: ["إسواتيني", "سوازيلاند"],
  ethiopia: "إثيوبيا", gabon: "الغابون", gambia: "غامبيا", ghana: "غانا", guinea: "غينيا",
  guineabissau: "غينيا بيساو", kenya: "كينيا", lesotho: "ليسوتو", liberia: "ليبيريا", libya: "ليبيا",
  madagascar: "مدغشقر", malawi: "مالاوي", mali: "مالي", mauritania: "موريتانيا",
  mauritius: "موريشيوس", morocco: "المغرب", mozambique: "موزمبيق", namibia: "ناميبيا",
  niger: "النيجر", nigeria: "نيجيريا", rwanda: "رواندا", saotome: "ساو تومي وبرينسيب",
  senegal: "السنغال", seychelles: "سيشل", sierraleone: "سيراليون", somalia: "الصومال",
  southafrica: ["جنوب أفريقيا", "جنوب إفريقيا"], southsudan: "جنوب السودان", sudan: "السودان",
  tanzania: "تنزانيا", togo: "توغو", tunisia: "تونس", uganda: "أوغندا",
  westernsahara: "الصحراء الغربية", zambia: "زامبيا", zimbabwe: "زيمبابوي",
}, "ar");
addNames(AFRICA, {
  algeria: "الجزائر", chad: "تشاد", comoros: ["جزر القمر", "القمر"], djibouti: "جيبوتي",
  egypt: "مصر", libya: "ليبيا", mauritania: "موريتانيا", morocco: "المغرب", somalia: "الصومال",
  sudan: "السودان", tunisia: "تونس", westernsahara: "الصحراء الغربية",
}, "ar", true);
