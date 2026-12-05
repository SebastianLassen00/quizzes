// Canada's 10 provinces and 3 territories every Canada quiz uses, keyed by the ids in map.js. First
// name is the one shown; all are accepted as answers, the French ones too (Canada's other language).
const CANADA = {
  "british-columbia": ["British Columbia", "Colombie-Britannique", "BC"],
  alberta: ["Alberta"],
  saskatchewan: ["Saskatchewan"],
  manitoba: ["Manitoba"],
  ontario: ["Ontario"],
  quebec: ["Quebec", "Québec"],
  "new-brunswick": ["New Brunswick", "Nouveau-Brunswick"],
  "nova-scotia": ["Nova Scotia", "Nouvelle-Écosse"],
  "prince-edward-island": ["Prince Edward Island", "Île-du-Prince-Édouard", "PEI"],
  "newfoundland-and-labrador": ["Newfoundland and Labrador", "Terre-Neuve-et-Labrador", "Newfoundland"],
  yukon: ["Yukon"],
  "northwest-territories": ["Northwest Territories", "Territoires du Nord-Ouest", "NWT"],
  nunavut: ["Nunavut", "ᓄᓇᕗᑦ"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(CANADA, {
  "newfoundland-and-labrador": "Newfoundland og Labrador",
  "northwest-territories": ["Nordvestterritorierne", "Northwest-territorierne"],
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
// "省" (province) or "地区" (territory) after a name is optional.
addNames(CANADA, {
  "british-columbia": ["不列颠哥伦比亚", "不列颠哥伦比亚省", "卑诗省", "卑诗"],
  alberta: ["艾伯塔", "艾伯塔省", "阿尔伯塔", "阿尔伯塔省"],
  saskatchewan: ["萨斯喀彻温", "萨斯喀彻温省"],
  manitoba: ["马尼托巴", "马尼托巴省", "曼尼托巴", "曼尼托巴省"],
  ontario: ["安大略", "安大略省"],
  quebec: ["魁北克", "魁北克省"],
  "new-brunswick": ["新不伦瑞克", "新不伦瑞克省"],
  "nova-scotia": ["新斯科舍", "新斯科舍省"],
  "prince-edward-island": ["爱德华王子岛", "爱德华王子岛省"],
  "newfoundland-and-labrador": ["纽芬兰与拉布拉多", "纽芬兰与拉布拉多省", "纽芬兰和拉布拉多", "纽芬兰"],
  yukon: ["育空", "育空地区"],
  "northwest-territories": ["西北地区"],
  nunavut: ["努纳武特", "努纳武特地区", "努纳武特区"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
// "州" (province) or "準州" (territory) after a name is optional.
addNames(CANADA, {
  "british-columbia": ["ブリティッシュコロンビア", "ブリティッシュコロンビア州", "ブリティッシュ・コロンビア州"],
  alberta: ["アルバータ", "アルバータ州"],
  saskatchewan: ["サスカチュワン", "サスカチュワン州"],
  manitoba: ["マニトバ", "マニトバ州"],
  ontario: ["オンタリオ", "オンタリオ州"],
  quebec: ["ケベック", "ケベック州"],
  "new-brunswick": ["ニューブランズウィック", "ニューブランズウィック州"],
  "nova-scotia": ["ノバスコシア", "ノバスコシア州", "ノヴァスコシア"],
  "prince-edward-island": ["プリンスエドワードアイランド", "プリンスエドワードアイランド州", "プリンス・エドワード・アイランド州"],
  "newfoundland-and-labrador": ["ニューファンドランド・ラブラドール", "ニューファンドランド・ラブラドール州", "ニューファンドランド"],
  yukon: ["ユーコン", "ユーコン準州"],
  "northwest-territories": ["ノースウエスト準州", "ノースウエスト", "ノースウェスト準州"],
  nunavut: ["ヌナブト", "ヌナブト準州", "ヌナヴト"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(CANADA, {
  "british-columbia": "كولومبيا البريطانية", alberta: "ألبرتا", saskatchewan: "ساسكاتشوان",
  manitoba: "مانيتوبا", ontario: "أونتاريو", quebec: "كيبك", "new-brunswick": "نيو برونزويك",
  "nova-scotia": "نوفا سكوشا", "prince-edward-island": "جزيرة الأمير إدوارد",
  "newfoundland-and-labrador": "نيوفاوندلاند واللابرادور", yukon: "يوكون",
  "northwest-territories": "الأقاليم الشمالية الغربية", nunavut: "نونافوت",
}, "ar");
