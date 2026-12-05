// The 50 Asian countries every Asia quiz uses, keyed by the ids in map.js and flag-svg/.
// First name is the one shown; all are accepted as answers.
const ASIA = {
  afghanistan: ["Afghanistan"], armenia: ["Armenia"], azerbaijan: ["Azerbaijan"], bahrain: ["Bahrain"],
  bangladesh: ["Bangladesh"], bhutan: ["Bhutan"], brunei: ["Brunei", "Brunei Darussalam"],
  cambodia: ["Cambodia"], china: ["China", "PRC"], cyprus: ["Cyprus"], georgia: ["Georgia"],
  india: ["India"], indonesia: ["Indonesia"], iran: ["Iran", "Persia"], iraq: ["Iraq"],
  israel: ["Israel"], japan: ["Japan"], jordan: ["Jordan"], kazakhstan: ["Kazakhstan"],
  kuwait: ["Kuwait"], kyrgyzstan: ["Kyrgyzstan", "Kirghizia", "Kyrgyz Republic"], laos: ["Laos", "Lao"],
  lebanon: ["Lebanon"], malaysia: ["Malaysia"], maldives: ["Maldives"], mongolia: ["Mongolia"],
  myanmar: ["Myanmar", "Burma"], nepal: ["Nepal"], northkorea: ["North Korea", "DPRK"],
  oman: ["Oman"], pakistan: ["Pakistan"], palestine: ["Palestine", "State of Palestine"],
  philippines: ["Philippines"], qatar: ["Qatar"], russia: ["Russia", "Russian Federation"],
  saudiarabia: ["Saudi Arabia"],
  singapore: ["Singapore"], southkorea: ["South Korea", "Korea"], srilanka: ["Sri Lanka", "Ceylon"],
  syria: ["Syria"], taiwan: ["Taiwan"], tajikistan: ["Tajikistan"], thailand: ["Thailand", "Siam"],
  timorleste: ["Timor-Leste", "East Timor"], turkey: ["Turkey", "Türkiye"],
  turkmenistan: ["Turkmenistan"], uae: ["United Arab Emirates", "UAE", "Emirates"],
  uzbekistan: ["Uzbekistan"], vietnam: ["Vietnam", "Viet Nam"], yemen: ["Yemen"],
};
// The country's name inside a sentence: "the Philippines", "the United Arab Emirates".
const asiaName = (id) => (LANG === "en" && ["philippines", "maldives", "uae"].includes(id) ? "the " : "") + ASIA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(ASIA, {
  armenia: "Armenien", azerbaijan: ["Aserbajdsjan", "Azerbajdsjan"], cambodia: "Cambodja", china: "Kina",
  cyprus: "Cypern", georgia: "Georgien", india: "Indien", indonesia: "Indonesien", iraq: "Irak",
  kazakhstan: "Kasakhstan", kyrgyzstan: "Kirgisistan", lebanon: "Libanon", maldives: "Maldiverne",
  mongolia: "Mongoliet", northkorea: "Nordkorea", palestine: "Palæstina", philippines: "Filippinerne",
  russia: "Rusland", saudiarabia: "Saudi-Arabien", southkorea: "Sydkorea", syria: "Syrien",
  tajikistan: "Tadsjikistan", timorleste: "Østtimor", turkey: "Tyrkiet",
  uae: ["De Forenede Arabiske Emirater", "Forenede Arabiske Emirater"], uzbekistan: "Usbekistan",
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(ASIA, {
  afghanistan: "阿富汗", armenia: "亚美尼亚", azerbaijan: "阿塞拜疆", bahrain: "巴林",
  bangladesh: ["孟加拉国", "孟加拉"], bhutan: "不丹", brunei: "文莱", cambodia: "柬埔寨", china: "中国",
  cyprus: "塞浦路斯", georgia: "格鲁吉亚", india: "印度", indonesia: ["印度尼西亚", "印尼"], iran: "伊朗", iraq: "伊拉克",
  israel: "以色列", japan: "日本", jordan: "约旦", kazakhstan: "哈萨克斯坦", kuwait: "科威特",
  kyrgyzstan: "吉尔吉斯斯坦", laos: "老挝", lebanon: "黎巴嫩", malaysia: "马来西亚", maldives: "马尔代夫",
  mongolia: ["蒙古", "蒙古国"], myanmar: "缅甸", nepal: "尼泊尔", northkorea: "朝鲜", oman: "阿曼",
  pakistan: "巴基斯坦", palestine: "巴勒斯坦", philippines: "菲律宾", qatar: "卡塔尔", russia: "俄罗斯",
  saudiarabia: ["沙特阿拉伯", "沙特"], singapore: "新加坡", southkorea: "韩国", srilanka: "斯里兰卡", syria: "叙利亚",
  taiwan: ["台湾", "臺灣"], tajikistan: "塔吉克斯坦", thailand: "泰国", timorleste: "东帝汶", turkey: "土耳其",
  turkmenistan: "土库曼斯坦", uae: ["阿拉伯联合酋长国", "阿联酋"], uzbekistan: "乌兹别克斯坦", vietnam: "越南", yemen: "也门",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(ASIA, {
  afghanistan: "アフガニスタン", armenia: "アルメニア", azerbaijan: "アゼルバイジャン", bahrain: "バーレーン",
  bangladesh: "バングラデシュ", bhutan: "ブータン", brunei: "ブルネイ", cambodia: "カンボジア", china: "中国",
  cyprus: "キプロス", georgia: ["ジョージア", "グルジア"], india: "インド", indonesia: "インドネシア",
  iran: "イラン", iraq: "イラク", israel: "イスラエル", japan: ["日本", "にほん", "にっぽん"], jordan: "ヨルダン",
  kazakhstan: "カザフスタン", kuwait: "クウェート", kyrgyzstan: "キルギス", laos: "ラオス", lebanon: "レバノン",
  malaysia: "マレーシア", maldives: "モルディブ", mongolia: "モンゴル", myanmar: "ミャンマー", nepal: "ネパール",
  northkorea: "北朝鮮", oman: "オマーン", pakistan: "パキスタン", palestine: "パレスチナ",
  philippines: "フィリピン", qatar: "カタール", russia: "ロシア", saudiarabia: "サウジアラビア",
  singapore: "シンガポール", southkorea: "韓国", srilanka: "スリランカ", syria: "シリア", taiwan: "台湾",
  tajikistan: "タジキスタン", thailand: "タイ", timorleste: "東ティモール", turkey: "トルコ",
  turkmenistan: "トルクメニスタン", uae: "アラブ首長国連邦", uzbekistan: "ウズベキスタン", vietnam: "ベトナム",
  yemen: "イエメン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' names are their own language's, so they count in every language.
addNames(ASIA, {
  afghanistan: "أفغانستان", armenia: "أرمينيا", azerbaijan: "أذربيجان", bahrain: "البحرين",
  bangladesh: "بنغلاديش", bhutan: "بوتان", brunei: "بروناي", cambodia: "كمبوديا", china: "الصين",
  cyprus: "قبرص", georgia: "جورجيا", india: "الهند", indonesia: "إندونيسيا", iran: "إيران",
  iraq: "العراق", israel: "إسرائيل", japan: "اليابان", jordan: "الأردن", kazakhstan: "كازاخستان",
  kuwait: "الكويت", kyrgyzstan: ["قيرغيزستان", "قرغيزستان"], laos: "لاوس", lebanon: "لبنان",
  malaysia: "ماليزيا", maldives: "جزر المالديف", mongolia: "منغوليا", myanmar: ["ميانمار", "بورما"],
  nepal: "نيبال", northkorea: "كوريا الشمالية", oman: ["عُمان", "سلطنة عمان"], pakistan: "باكستان",
  palestine: "فلسطين", philippines: "الفلبين", qatar: "قطر", russia: "روسيا",
  saudiarabia: ["السعودية", "المملكة العربية السعودية"], singapore: "سنغافورة",
  southkorea: "كوريا الجنوبية", srilanka: "سريلانكا", syria: ["سوريا", "سورية"], taiwan: "تايوان",
  tajikistan: "طاجيكستان", thailand: "تايلاند", timorleste: "تيمور الشرقية", turkey: "تركيا",
  turkmenistan: "تركمانستان", uae: ["الإمارات", "الإمارات العربية المتحدة"], uzbekistan: "أوزبكستان",
  vietnam: "فيتنام", yemen: "اليمن",
}, "ar");
addNames(ASIA, {
  bahrain: "البحرين", iraq: "العراق", jordan: "الأردن", kuwait: "الكويت", lebanon: "لبنان",
  oman: ["عُمان", "سلطنة عمان"], palestine: "فلسطين", qatar: "قطر",
  saudiarabia: ["السعودية", "المملكة العربية السعودية"], syria: ["سوريا", "سورية"],
  uae: ["الإمارات", "الإمارات العربية المتحدة"], yemen: "اليمن",
}, "ar", true);
