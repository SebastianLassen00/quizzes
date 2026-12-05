// The capitals of the provinces and territories in canada/names.js, by the same ids. First name is
// the one shown; all are accepted as answers.
const CANADA_CAPITALS = {
  "british-columbia": ["Victoria"],
  alberta: ["Edmonton"],
  saskatchewan: ["Regina"],
  manitoba: ["Winnipeg"],
  ontario: ["Toronto"],
  quebec: ["Quebec City", "Québec City", "Québec", "Quebec", "Ville de Québec"],
  "new-brunswick": ["Fredericton"],
  "nova-scotia": ["Halifax"],
  "prince-edward-island": ["Charlottetown"],
  "newfoundland-and-labrador": ["St. John's", "St John's", "Saint John's"],
  yukon: ["Whitehorse"],
  "northwest-territories": ["Yellowknife"],
  nunavut: ["Iqaluit", "ᐃᖃᓗᐃᑦ"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(CANADA_CAPITALS, { quebec: ["Québec", "Quebec City"] });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(CANADA_CAPITALS, {
  "british-columbia": ["维多利亚", "维多利亚市"], alberta: "埃德蒙顿", saskatchewan: "里贾纳",
  manitoba: "温尼伯", ontario: "多伦多", quebec: ["魁北克市", "魁北克城", "魁北克"],
  "new-brunswick": "弗雷德里克顿", "nova-scotia": "哈利法克斯", "prince-edward-island": "夏洛特敦",
  "newfoundland-and-labrador": "圣约翰斯", yukon: "怀特霍斯", "northwest-territories": "耶洛奈夫",
  nunavut: "伊卡卢伊特",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(CANADA_CAPITALS, {
  "british-columbia": ["ビクトリア", "ヴィクトリア"], alberta: "エドモントン", saskatchewan: "レジャイナ",
  manitoba: "ウィニペグ", ontario: "トロント", quebec: ["ケベック・シティー", "ケベックシティー", "ケベックシティ", "ケベック"],
  "new-brunswick": "フレデリクトン", "nova-scotia": "ハリファックス", "prince-edward-island": "シャーロットタウン",
  "newfoundland-and-labrador": "セントジョンズ", yukon: "ホワイトホース", "northwest-territories": "イエローナイフ",
  nunavut: "イカルイト",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(CANADA_CAPITALS, {
  "british-columbia": "فيكتوريا", alberta: "إدمونتون", manitoba: "وينيبيغ", ontario: "تورنتو",
  quebec: ["مدينة كيبك", "كيبك"], "nova-scotia": "هاليفاكس",
}, "ar");
