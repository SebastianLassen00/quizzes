// The capitals of the countries in asia/names.js, by the same ids. Used by asia/capitals/ and world/.
// First name is the one shown. All names are accepted. Where the capital is disputed or split
// (Israel, Palestine, Sri Lanka), the common alternatives count too.
const ASIA_CAPITALS = {
  afghanistan: ["Kabul"], armenia: ["Yerevan", "Erevan"], azerbaijan: ["Baku"], bahrain: ["Manama"],
  bangladesh: ["Dhaka", "Dacca"], bhutan: ["Thimphu"], brunei: ["Bandar Seri Begawan"],
  cambodia: ["Phnom Penh"], china: ["Beijing", "Peking"], cyprus: ["Nicosia", "Lefkosia"],
  georgia: ["Tbilisi"], india: ["New Delhi", "Delhi"], indonesia: ["Jakarta", "Djakarta"],
  iran: ["Tehran", "Teheran"], iraq: ["Baghdad", "Bagdad"], israel: ["Jerusalem", "Tel Aviv"],
  japan: ["Tokyo"], jordan: ["Amman"], kazakhstan: ["Astana", "Nur-Sultan"],
  kuwait: ["Kuwait City", "Kuwait"], kyrgyzstan: ["Bishkek"], laos: ["Vientiane"],
  lebanon: ["Beirut", "Beyrouth"], malaysia: ["Kuala Lumpur", "KL"], maldives: ["Malé", "Male"],
  mongolia: ["Ulaanbaatar", "Ulan Bator", "Ulaanbator"],
  myanmar: ["Naypyidaw", "Nay Pyi Taw", "Naypyitaw"], nepal: ["Kathmandu"],
  northkorea: ["Pyongyang"], oman: ["Muscat"], pakistan: ["Islamabad"],
  palestine: ["Ramallah", "East Jerusalem", "Jerusalem"], philippines: ["Manila"], qatar: ["Doha"],
  russia: ["Moscow", "Moskva"],
  saudiarabia: ["Riyadh"], singapore: ["Singapore"], southkorea: ["Seoul"],
  srilanka: ["Sri Jayawardenepura Kotte", "Kotte", "Colombo"], syria: ["Damascus"],
  taiwan: ["Taipei"], tajikistan: ["Dushanbe"], thailand: ["Bangkok"], timorleste: ["Dili"],
  turkey: ["Ankara"], turkmenistan: ["Ashgabat", "Ashkhabad"], uae: ["Abu Dhabi"],
  uzbekistan: ["Tashkent", "Toshkent"], vietnam: ["Hanoi", "Ha Noi"], yemen: ["Sanaa", "Sana'a"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(ASIA_CAPITALS, {
  armenia: "Jerevan", iran: "Teheran", iraq: "Bagdad", kuwait: "Kuwait City", mongolia: "Ulan Bator",
  russia: "Moskva", syria: "Damaskus", turkmenistan: "Asjkhabad", uzbekistan: "Tasjkent",
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(ASIA_CAPITALS, {
  afghanistan: "喀布尔", armenia: "埃里温", azerbaijan: "巴库", bahrain: "麦纳麦", bangladesh: "达卡",
  bhutan: "廷布", brunei: ["斯里巴加湾市", "斯里巴加湾"], cambodia: "金边", china: "北京", cyprus: "尼科西亚",
  georgia: "第比利斯", india: "新德里", indonesia: "雅加达", iran: "德黑兰", iraq: "巴格达", israel: "耶路撒冷",
  japan: "东京", jordan: "安曼", kazakhstan: "阿斯塔纳", kuwait: "科威特城", kyrgyzstan: "比什凯克", laos: "万象",
  lebanon: "贝鲁特", malaysia: "吉隆坡", maldives: "马累", mongolia: "乌兰巴托", myanmar: "内比都", nepal: "加德满都",
  northkorea: "平壤", oman: "马斯喀特", pakistan: "伊斯兰堡", palestine: "拉姆安拉", philippines: "马尼拉",
  qatar: "多哈", russia: "莫斯科", saudiarabia: "利雅得", singapore: "新加坡", southkorea: "首尔",
  srilanka: ["斯里贾亚瓦德纳普拉科特", "科特"], syria: "大马士革", taiwan: ["台北", "臺北"], tajikistan: "杜尚别",
  thailand: "曼谷", timorleste: "帝力", turkey: "安卡拉", turkmenistan: "阿什哈巴德", uae: "阿布扎比",
  uzbekistan: "塔什干", vietnam: "河内", yemen: "萨那",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(ASIA_CAPITALS, {
  afghanistan: "カブール", armenia: "エレバン", azerbaijan: "バクー", bahrain: "マナーマ",
  bangladesh: "ダッカ", bhutan: "ティンプー", brunei: "バンダルスリブガワン", cambodia: "プノンペン",
  china: ["北京", "ペキン"], cyprus: "ニコシア", georgia: "トビリシ", india: "ニューデリー",
  indonesia: "ジャカルタ", iran: "テヘラン", iraq: "バグダッド", israel: "エルサレム",
  japan: ["東京", "とうきょう"], jordan: "アンマン", kazakhstan: "アスタナ", kuwait: ["クウェート市", "クウェート"],
  kyrgyzstan: "ビシュケク", laos: "ビエンチャン", lebanon: "ベイルート", malaysia: "クアラルンプール",
  maldives: "マレ", mongolia: "ウランバートル", myanmar: "ネピドー", nepal: "カトマンズ",
  northkorea: ["平壌", "ピョンヤン"], oman: "マスカット", pakistan: "イスラマバード", palestine: "ラマッラ",
  philippines: "マニラ", qatar: "ドーハ", russia: "モスクワ", saudiarabia: "リヤド",
  singapore: "シンガポール", southkorea: "ソウル", srilanka: ["スリジャヤワルダナプラコッテ", "コッテ"],
  syria: "ダマスカス", taiwan: ["台北", "タイペイ"], tajikistan: "ドゥシャンベ", thailand: "バンコク",
  timorleste: "ディリ", turkey: "アンカラ", turkmenistan: "アシガバート", uae: "アブダビ",
  uzbekistan: "タシケント", vietnam: "ハノイ", yemen: "サヌア",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' capitals' names are their own language's, so they count in every language.
addNames(ASIA_CAPITALS, {
  afghanistan: "كابل", armenia: "يريفان", azerbaijan: "باكو", bahrain: "المنامة", bangladesh: "دكا",
  bhutan: "تيمفو", brunei: "بندر سري بكاوان", cambodia: "بنوم بنه", china: "بكين", cyprus: "نيقوسيا",
  georgia: "تبليسي", india: "نيودلهي", indonesia: "جاكرتا", iran: "طهران", iraq: "بغداد",
  israel: "القدس", japan: "طوكيو", jordan: "عمّان", kazakhstan: "أستانا",
  kuwait: ["مدينة الكويت", "الكويت"], kyrgyzstan: "بيشكيك", laos: "فيينتيان", lebanon: "بيروت",
  malaysia: "كوالالمبور", maldives: "ماليه", mongolia: "أولان باتور", myanmar: "نايبيداو",
  nepal: "كاتماندو", northkorea: "بيونغ يانغ", oman: "مسقط", pakistan: "إسلام آباد",
  palestine: "رام الله", philippines: "مانيلا", qatar: "الدوحة", russia: "موسكو",
  saudiarabia: "الرياض", singapore: "سنغافورة", southkorea: "سول",
  srilanka: "سري جاياواردنابورا كوتي", syria: "دمشق", taiwan: "تايبيه", tajikistan: "دوشنبه",
  thailand: "بانكوك", timorleste: "ديلي", turkey: "أنقرة", turkmenistan: "عشق آباد", uae: "أبوظبي",
  uzbekistan: "طشقند", vietnam: "هانوي", yemen: "صنعاء",
}, "ar");
addNames(ASIA_CAPITALS, {
  bahrain: "المنامة", iraq: "بغداد", jordan: "عمّان", kuwait: ["مدينة الكويت", "الكويت"],
  lebanon: "بيروت", oman: "مسقط", palestine: "رام الله", qatar: "الدوحة", saudiarabia: "الرياض",
  syria: "دمشق", uae: "أبوظبي", yemen: "صنعاء",
}, "ar", true);
