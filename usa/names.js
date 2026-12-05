// The 50 US states every USA quiz uses, keyed by the ids in map.js. First name is the one shown;
// all are accepted as answers.
const USA = {
  alabama: ["Alabama"], alaska: ["Alaska"], arizona: ["Arizona"], arkansas: ["Arkansas"],
  california: ["California"], colorado: ["Colorado"], connecticut: ["Connecticut"],
  delaware: ["Delaware"], florida: ["Florida"], georgia: ["Georgia"], hawaii: ["Hawaii", "Hawaiʻi"],
  idaho: ["Idaho"], illinois: ["Illinois"], indiana: ["Indiana"], iowa: ["Iowa"], kansas: ["Kansas"],
  kentucky: ["Kentucky"], louisiana: ["Louisiana"], maine: ["Maine"], maryland: ["Maryland"],
  massachusetts: ["Massachusetts"], michigan: ["Michigan"], minnesota: ["Minnesota"],
  mississippi: ["Mississippi"], missouri: ["Missouri"], montana: ["Montana"], nebraska: ["Nebraska"],
  nevada: ["Nevada"], newhampshire: ["New Hampshire"], newjersey: ["New Jersey"],
  newmexico: ["New Mexico"], newyork: ["New York"], northcarolina: ["North Carolina"],
  northdakota: ["North Dakota"], ohio: ["Ohio"], oklahoma: ["Oklahoma"], oregon: ["Oregon"],
  pennsylvania: ["Pennsylvania"], rhodeisland: ["Rhode Island"], southcarolina: ["South Carolina"],
  southdakota: ["South Dakota"], tennessee: ["Tennessee"], texas: ["Texas"], utah: ["Utah"],
  vermont: ["Vermont"], virginia: ["Virginia"], washington: ["Washington"],
  westvirginia: ["West Virginia"], wisconsin: ["Wisconsin"], wyoming: ["Wyoming"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(USA, { california: "Californien", pennsylvania: "Pennsylvanien" });
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
// "州" (state) after a name is optional.
addNames(USA, {
  alabama: ["亚拉巴马", "阿拉巴马", "亚拉巴马州", "阿拉巴马州"], alaska: ["阿拉斯加", "阿拉斯加州"],
  arizona: ["亚利桑那", "亚利桑那州"], arkansas: ["阿肯色", "阿肯色州"], california: ["加利福尼亚", "加州", "加利福尼亚州"],
  colorado: ["科罗拉多", "科罗拉多州"], connecticut: ["康涅狄格", "康涅狄格州"], delaware: ["特拉华", "特拉华州"],
  florida: ["佛罗里达", "佛罗里达州"], georgia: ["佐治亚", "佐治亚州"], hawaii: ["夏威夷", "夏威夷州"],
  idaho: ["爱达荷", "爱达荷州"], illinois: ["伊利诺伊", "伊利诺伊州"], indiana: ["印第安纳", "印第安纳州"],
  iowa: ["艾奥瓦", "爱荷华", "艾奥瓦州", "爱荷华州"], kansas: ["堪萨斯", "堪萨斯州"], kentucky: ["肯塔基", "肯塔基州"],
  louisiana: ["路易斯安那", "路易斯安那州"], maine: ["缅因", "缅因州"], maryland: ["马里兰", "马里兰州"],
  massachusetts: ["马萨诸塞", "麻省", "马萨诸塞州", "麻省州"], michigan: ["密歇根", "密歇根州"],
  minnesota: ["明尼苏达", "明尼苏达州"], mississippi: ["密西西比", "密西西比州"], missouri: ["密苏里", "密苏里州"],
  montana: ["蒙大拿", "蒙大拿州"], nebraska: ["内布拉斯加", "内布拉斯加州"], nevada: ["内华达", "内华达州"],
  newhampshire: ["新罕布什尔", "新罕布什尔州"], newjersey: ["新泽西", "新泽西州"], newmexico: ["新墨西哥", "新墨西哥州"],
  newyork: ["纽约", "纽约州"], northcarolina: ["北卡罗来纳", "北卡", "北卡罗来纳州", "北卡州"],
  northdakota: ["北达科他", "北达科他州"], ohio: ["俄亥俄", "俄亥俄州"], oklahoma: ["俄克拉何马", "俄克拉何马州"],
  oregon: ["俄勒冈", "俄勒冈州"], pennsylvania: ["宾夕法尼亚", "宾州", "宾夕法尼亚州"], rhodeisland: ["罗得岛", "罗得岛州"],
  southcarolina: ["南卡罗来纳", "南卡", "南卡罗来纳州", "南卡州"], southdakota: ["南达科他", "南达科他州"],
  tennessee: ["田纳西", "田纳西州"], texas: ["得克萨斯", "德州", "得克萨斯州"], utah: ["犹他", "犹他州"],
  vermont: ["佛蒙特", "佛蒙特州"], virginia: ["弗吉尼亚", "弗吉尼亚州"], washington: ["华盛顿", "华盛顿州"],
  westvirginia: ["西弗吉尼亚", "西弗吉尼亚州"], wisconsin: ["威斯康星", "威斯康星州"], wyoming: ["怀俄明", "怀俄明州"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
// "州" (state) after a name is optional.
addNames(USA, {
  alabama: ["アラバマ", "アラバマ州"], alaska: ["アラスカ", "アラスカ州"], arizona: ["アリゾナ", "アリゾナ州"],
  arkansas: ["アーカンソー", "アーカンソー州"], california: ["カリフォルニア", "カリフォルニア州"],
  colorado: ["コロラド", "コロラド州"], connecticut: ["コネチカット", "コネチカット州"],
  delaware: ["デラウェア", "デラウェア州"], florida: ["フロリダ", "フロリダ州"], georgia: ["ジョージア", "ジョージア州"],
  hawaii: ["ハワイ", "ハワイ州"], idaho: ["アイダホ", "アイダホ州"], illinois: ["イリノイ", "イリノイ州"],
  indiana: ["インディアナ", "インディアナ州"], iowa: ["アイオワ", "アイオワ州"], kansas: ["カンザス", "カンザス州"],
  kentucky: ["ケンタッキー", "ケンタッキー州"], louisiana: ["ルイジアナ", "ルイジアナ州"], maine: ["メイン", "メイン州"],
  maryland: ["メリーランド", "メリーランド州"], massachusetts: ["マサチューセッツ", "マサチューセッツ州"],
  michigan: ["ミシガン", "ミシガン州"], minnesota: ["ミネソタ", "ミネソタ州"],
  mississippi: ["ミシシッピ", "ミシシッピ州"], missouri: ["ミズーリ", "ミズーリ州"],
  montana: ["モンタナ", "モンタナ州"], nebraska: ["ネブラスカ", "ネブラスカ州"], nevada: ["ネバダ", "ネバダ州"],
  newhampshire: ["ニューハンプシャー", "ニューハンプシャー州"], newjersey: ["ニュージャージー", "ニュージャージー州"],
  newmexico: ["ニューメキシコ", "ニューメキシコ州"], newyork: ["ニューヨーク", "ニューヨーク州"],
  northcarolina: ["ノースカロライナ", "ノースカロライナ州"], northdakota: ["ノースダコタ", "ノースダコタ州"],
  ohio: ["オハイオ", "オハイオ州"], oklahoma: ["オクラホマ", "オクラホマ州"], oregon: ["オレゴン", "オレゴン州"],
  pennsylvania: ["ペンシルベニア", "ペンシルベニア州"], rhodeisland: ["ロードアイランド", "ロードアイランド州"],
  southcarolina: ["サウスカロライナ", "サウスカロライナ州"], southdakota: ["サウスダコタ", "サウスダコタ州"],
  tennessee: ["テネシー", "テネシー州"], texas: ["テキサス", "テキサス州"], utah: ["ユタ", "ユタ州"],
  vermont: ["バーモント", "バーモント州"], virginia: ["バージニア", "バージニア州"],
  washington: ["ワシントン", "ワシントン州"], westvirginia: ["ウェストバージニア", "ウェストバージニア州"],
  wisconsin: ["ウィスコンシン", "ウィスコンシン州"], wyoming: ["ワイオミング", "ワイオミング州"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(USA, {
  alabama: "ألاباما", alaska: "ألاسكا", arizona: "أريزونا", arkansas: "أركنساس",
  california: "كاليفورنيا", colorado: "كولورادو", connecticut: "كونيتيكت", delaware: "ديلاوير",
  florida: "فلوريدا", georgia: "جورجيا", hawaii: "هاواي", idaho: "أيداهو", illinois: "إلينوي",
  indiana: "إنديانا", iowa: "آيوا", kansas: "كانساس", kentucky: "كنتاكي", louisiana: "لويزيانا",
  maine: "مين", maryland: "ماريلاند", massachusetts: "ماساتشوستس", michigan: "ميشيغان",
  minnesota: "مينيسوتا", mississippi: "ميسيسيبي", missouri: "ميزوري", montana: "مونتانا",
  nebraska: "نبراسكا", nevada: "نيفادا", newhampshire: "نيوهامبشير", newjersey: "نيوجيرسي",
  newmexico: "نيومكسيكو", newyork: "نيويورك", northcarolina: "كارولاينا الشمالية",
  northdakota: "داكوتا الشمالية", ohio: "أوهايو", oklahoma: "أوكلاهوما", oregon: "أوريغون",
  pennsylvania: "بنسلفانيا", rhodeisland: "رود آيلاند", southcarolina: "كارولاينا الجنوبية",
  southdakota: "داكوتا الجنوبية", tennessee: "تينيسي", texas: "تكساس", utah: "يوتا",
  vermont: "فيرمونت", virginia: "فيرجينيا", washington: "واشنطن", westvirginia: "فيرجينيا الغربية",
  wisconsin: "ويسكونسن", wyoming: "وايومنغ",
}, "ar");
