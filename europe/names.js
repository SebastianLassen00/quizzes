// The 50 European countries every Europe quiz uses, keyed by the ids in map.js and flags/.
// First name is the one shown; all are accepted as answers.
const EUROPE = {
  albania: ["Albania"], andorra: ["Andorra"], armenia: ["Armenia"], austria: ["Austria"],
  azerbaijan: ["Azerbaijan"], belarus: ["Belarus", "Belorussia"], belgium: ["Belgium"],
  bosnia: ["Bosnia and Herzegovina", "Bosnia", "Bosnia Herzegovina", "BiH"], bulgaria: ["Bulgaria"],
  croatia: ["Croatia"], cyprus: ["Cyprus"], czechia: ["Czechia", "Czech Republic", "Czech"],
  denmark: ["Denmark"], estonia: ["Estonia"], finland: ["Finland"], france: ["France"],
  georgia: ["Georgia"], germany: ["Germany"], greece: ["Greece"], hungary: ["Hungary"],
  iceland: ["Iceland"], ireland: ["Ireland", "Republic of Ireland", "Eire"], italy: ["Italy"],
  kosovo: ["Kosovo"], latvia: ["Latvia"], liechtenstein: ["Liechtenstein"], lithuania: ["Lithuania"],
  luxembourg: ["Luxembourg", "Luxemburg"], malta: ["Malta"], moldova: ["Moldova"], monaco: ["Monaco"],
  montenegro: ["Montenegro"], netherlands: ["Netherlands", "Holland"],
  macedonia: ["North Macedonia", "Macedonia"], norway: ["Norway"], poland: ["Poland"],
  portugal: ["Portugal"], romania: ["Romania", "Rumania"], russia: ["Russia", "Russian Federation"],
  sanmarino: ["San Marino"], serbia: ["Serbia"], slovakia: ["Slovakia"], slovenia: ["Slovenia"],
  spain: ["Spain"], sweden: ["Sweden"], switzerland: ["Switzerland"], turkey: ["Turkey", "Türkiye"],
  ukraine: ["Ukraine"], uk: ["United Kingdom", "UK", "Great Britain", "Britain"],
  vatican: ["Vatican City", "Vatican", "Holy See"],
};
// The country's name inside a sentence: "the Netherlands", "the United Kingdom".
const europeName = (id) => (LANG === "en" && (id === "netherlands" || id === "uk") ? "the " : "") + EUROPE[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(EUROPE, {
  albania: "Albanien", armenia: "Armenien", austria: "Østrig", azerbaijan: ["Aserbajdsjan", "Azerbajdsjan"],
  belarus: "Hviderusland", belgium: "Belgien", bosnia: ["Bosnien-Hercegovina", "Bosnien"],
  bulgaria: "Bulgarien", croatia: "Kroatien", cyprus: "Cypern", czechia: "Tjekkiet", denmark: "Danmark",
  estonia: "Estland", france: "Frankrig", georgia: "Georgien", germany: "Tyskland", greece: "Grækenland",
  hungary: "Ungarn", iceland: "Island", ireland: "Irland", italy: "Italien", latvia: "Letland",
  lithuania: "Litauen", moldova: ["Moldova", "Moldavien"], netherlands: ["Nederlandene", "Holland"],
  macedonia: ["Nordmakedonien", "Makedonien"], norway: "Norge", poland: "Polen", romania: "Rumænien",
  russia: "Rusland", serbia: "Serbien", slovakia: "Slovakiet", slovenia: "Slovenien", spain: "Spanien",
  sweden: "Sverige", switzerland: "Schweiz", turkey: "Tyrkiet",
  uk: ["Storbritannien", "Det Forenede Kongerige", "Forenede Kongerige"],
  vatican: ["Vatikanstaten", "Vatikanet"],
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(EUROPE, {
  albania: "阿尔巴尼亚", andorra: "安道尔", armenia: "亚美尼亚", austria: "奥地利", azerbaijan: "阿塞拜疆",
  belarus: "白俄罗斯", belgium: "比利时", bosnia: ["波斯尼亚和黑塞哥维那", "波黑"], bulgaria: "保加利亚", croatia: "克罗地亚",
  cyprus: "塞浦路斯", czechia: "捷克", denmark: "丹麦", estonia: "爱沙尼亚", finland: "芬兰", france: "法国",
  georgia: "格鲁吉亚", germany: "德国", greece: "希腊", hungary: "匈牙利", iceland: "冰岛", ireland: "爱尔兰",
  italy: "意大利", kosovo: "科索沃", latvia: "拉脱维亚", liechtenstein: "列支敦士登", lithuania: "立陶宛",
  luxembourg: "卢森堡", malta: "马耳他", moldova: "摩尔多瓦", monaco: "摩纳哥", montenegro: "黑山",
  netherlands: "荷兰", macedonia: ["北马其顿", "马其顿"], norway: "挪威", poland: "波兰", portugal: "葡萄牙",
  romania: "罗马尼亚", russia: "俄罗斯", sanmarino: "圣马力诺", serbia: "塞尔维亚", slovakia: "斯洛伐克",
  slovenia: "斯洛文尼亚", spain: "西班牙", sweden: "瑞典", switzerland: "瑞士", turkey: "土耳其", ukraine: "乌克兰",
  uk: ["英国", "联合王国"], vatican: ["梵蒂冈", "梵蒂冈城"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(EUROPE, {
  albania: "アルバニア", andorra: "アンドラ", armenia: "アルメニア", austria: "オーストリア",
  azerbaijan: "アゼルバイジャン", belarus: "ベラルーシ", belgium: "ベルギー",
  bosnia: ["ボスニア・ヘルツェゴビナ", "ボスニア", "ボスニアヘルツェゴビナ"], bulgaria: "ブルガリア", croatia: "クロアチア",
  cyprus: "キプロス", czechia: "チェコ", denmark: "デンマーク", estonia: "エストニア", finland: "フィンランド",
  france: "フランス", georgia: ["ジョージア", "グルジア"], germany: "ドイツ", greece: ["ギリシャ", "ギリシア"],
  hungary: "ハンガリー", iceland: "アイスランド", ireland: "アイルランド", italy: "イタリア", kosovo: "コソボ",
  latvia: "ラトビア", liechtenstein: "リヒテンシュタイン", lithuania: "リトアニア", luxembourg: "ルクセンブルク",
  malta: "マルタ", moldova: "モルドバ", monaco: "モナコ", montenegro: "モンテネグロ", netherlands: "オランダ",
  macedonia: ["北マケドニア", "マケドニア"], norway: "ノルウェー", poland: "ポーランド", portugal: "ポルトガル",
  romania: "ルーマニア", russia: "ロシア", sanmarino: "サンマリノ", serbia: "セルビア", slovakia: "スロバキア",
  slovenia: "スロベニア", spain: "スペイン", sweden: "スウェーデン", switzerland: "スイス", turkey: "トルコ",
  ukraine: "ウクライナ", uk: ["イギリス", "英国"], vatican: ["バチカン", "バチカン市国"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' names are their own language's, so they count in every language.
addNames(EUROPE, {
  albania: "ألبانيا", andorra: "أندورا", armenia: "أرمينيا", austria: "النمسا",
  azerbaijan: "أذربيجان", belarus: ["بيلاروسيا", "روسيا البيضاء"], belgium: "بلجيكا",
  bosnia: ["البوسنة والهرسك", "البوسنة"], bulgaria: "بلغاريا", croatia: "كرواتيا", cyprus: "قبرص",
  czechia: ["التشيك", "جمهورية التشيك"], denmark: "الدنمارك", estonia: "إستونيا", finland: "فنلندا",
  france: "فرنسا", georgia: "جورجيا", germany: "ألمانيا", greece: "اليونان", hungary: "المجر",
  iceland: "آيسلندا", ireland: ["أيرلندا", "إيرلندا"], italy: "إيطاليا", kosovo: "كوسوفو",
  latvia: "لاتفيا", liechtenstein: "ليختنشتاين", lithuania: "ليتوانيا", luxembourg: "لوكسمبورغ",
  malta: "مالطا", moldova: "مولدوفا", monaco: "موناكو", montenegro: "الجبل الأسود",
  netherlands: ["هولندا", "نذرلاند"], macedonia: ["مقدونيا الشمالية", "مقدونيا"], norway: "النرويج",
  poland: "بولندا", portugal: "البرتغال", romania: "رومانيا", russia: "روسيا",
  sanmarino: "سان مارينو", serbia: "صربيا", slovakia: "سلوفاكيا", slovenia: "سلوفينيا",
  spain: "إسبانيا", sweden: "السويد", switzerland: "سويسرا", turkey: "تركيا", ukraine: "أوكرانيا",
  uk: ["المملكة المتحدة", "بريطانيا"], vatican: ["الفاتيكان", "مدينة الفاتيكان"],
}, "ar");
