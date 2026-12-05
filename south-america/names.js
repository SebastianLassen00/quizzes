// The 12 South American countries every South America quiz uses, keyed by the ids in map.js and
// flag-svg/. First name is the one shown; all are accepted as answers.
const SOUTH_AMERICA = {
  argentina: ["Argentina"], bolivia: ["Bolivia"], brazil: ["Brazil", "Brasil"], chile: ["Chile"],
  colombia: ["Colombia"], ecuador: ["Ecuador"], guyana: ["Guyana"], paraguay: ["Paraguay"],
  peru: ["Peru", "Perú"], suriname: ["Suriname", "Surinam"], uruguay: ["Uruguay"],
  venezuela: ["Venezuela"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(SOUTH_AMERICA, { brazil: "Brasilien" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(SOUTH_AMERICA, {
  argentina: "阿根廷", bolivia: "玻利维亚", brazil: "巴西", chile: "智利", colombia: "哥伦比亚", ecuador: "厄瓜多尔",
  guyana: "圭亚那", paraguay: "巴拉圭", peru: "秘鲁", suriname: "苏里南", uruguay: "乌拉圭", venezuela: "委内瑞拉",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(SOUTH_AMERICA, {
  argentina: "アルゼンチン", bolivia: "ボリビア", brazil: "ブラジル", chile: "チリ", colombia: "コロンビア",
  ecuador: "エクアドル", guyana: "ガイアナ", paraguay: "パラグアイ", peru: "ペルー", suriname: "スリナム",
  uruguay: "ウルグアイ", venezuela: "ベネズエラ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' names are their own language's, so they count in every language.
addNames(SOUTH_AMERICA, {
  argentina: "الأرجنتين", bolivia: "بوليفيا", brazil: "البرازيل", chile: "تشيلي",
  colombia: "كولومبيا", ecuador: "الإكوادور", guyana: "غيانا", paraguay: "باراغواي", peru: "بيرو",
  suriname: "سورينام", uruguay: "الأوروغواي", venezuela: "فنزويلا",
}, "ar");
