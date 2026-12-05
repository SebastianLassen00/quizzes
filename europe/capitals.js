// The capitals of the countries in europe/names.js, by the same ids. Used by europe/capitals/ and world/.
// First name is the one shown. All names are accepted, including local spellings.
const EUROPE_CAPITALS = {
  albania: ["Tirana", "Tirane"], andorra: ["Andorra la Vella"], armenia: ["Yerevan", "Erevan"],
  austria: ["Vienna", "Wien"], azerbaijan: ["Baku"], belarus: ["Minsk"],
  belgium: ["Brussels", "Bruxelles", "Brussel"], bosnia: ["Sarajevo"], bulgaria: ["Sofia"],
  croatia: ["Zagreb"], cyprus: ["Nicosia", "Lefkosia"], czechia: ["Prague", "Praha"],
  denmark: ["Copenhagen", "København"], estonia: ["Tallinn"], finland: ["Helsinki"],
  france: ["Paris"], georgia: ["Tbilisi"], germany: ["Berlin"], greece: ["Athens", "Athina"],
  hungary: ["Budapest"], iceland: ["Reykjavík", "Reykjavik"], ireland: ["Dublin"],
  italy: ["Rome", "Roma"], kosovo: ["Pristina", "Prishtina", "Priština"], latvia: ["Riga"],
  liechtenstein: ["Vaduz"], lithuania: ["Vilnius"],
  luxembourg: ["Luxembourg", "Luxembourg City", "Luxemburg"], malta: ["Valletta"],
  moldova: ["Chișinău", "Chisinau", "Kishinev"], monaco: ["Monaco", "Monaco-Ville"],
  montenegro: ["Podgorica"], netherlands: ["Amsterdam"], macedonia: ["Skopje"], norway: ["Oslo"],
  poland: ["Warsaw", "Warszawa"], portugal: ["Lisbon", "Lisboa"],
  romania: ["Bucharest", "Bucuresti", "București"], russia: ["Moscow", "Moskva"],
  sanmarino: ["San Marino", "City of San Marino"], serbia: ["Belgrade", "Beograd"],
  slovakia: ["Bratislava"], slovenia: ["Ljubljana"], spain: ["Madrid"], sweden: ["Stockholm"],
  switzerland: ["Bern", "Berne"], turkey: ["Ankara"], ukraine: ["Kyiv", "Kiev"], uk: ["London"],
  vatican: ["Vatican City", "Vatican"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(EUROPE_CAPITALS, {
  armenia: "Jerevan", belgium: "Bruxelles", czechia: "Prag", denmark: "København", greece: "Athen",
  italy: "Rom", portugal: "Lissabon", poland: "Warszawa", romania: "Bukarest", russia: "Moskva",
  serbia: "Beograd", vatican: ["Vatikanstaten", "Vatikanet"],
});
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(EUROPE_CAPITALS, {
  albania: "地拉那", andorra: "安道尔城", armenia: "埃里温", austria: "维也纳", azerbaijan: "巴库", belarus: "明斯克",
  belgium: "布鲁塞尔", bosnia: "萨拉热窝", bulgaria: "索非亚", croatia: "萨格勒布", cyprus: "尼科西亚", czechia: "布拉格",
  denmark: "哥本哈根", estonia: "塔林", finland: "赫尔辛基", france: "巴黎", georgia: "第比利斯", germany: "柏林",
  greece: "雅典", hungary: "布达佩斯", iceland: "雷克雅未克", ireland: "都柏林", italy: "罗马", kosovo: "普里什蒂纳",
  latvia: "里加", liechtenstein: "瓦杜兹", lithuania: "维尔纽斯", luxembourg: "卢森堡", malta: "瓦莱塔",
  moldova: "基希讷乌", monaco: "摩纳哥", montenegro: "波德戈里察", netherlands: "阿姆斯特丹", macedonia: "斯科普里",
  norway: "奥斯陆", poland: "华沙", portugal: "里斯本", romania: "布加勒斯特", russia: "莫斯科", sanmarino: "圣马力诺",
  serbia: "贝尔格莱德", slovakia: "布拉迪斯拉发", slovenia: "卢布尔雅那", spain: "马德里", sweden: "斯德哥尔摩",
  switzerland: "伯尔尼", turkey: "安卡拉", ukraine: "基辅", uk: "伦敦", vatican: ["梵蒂冈城", "梵蒂冈"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(EUROPE_CAPITALS, {
  albania: "ティラナ", andorra: ["アンドラ・ラ・ベリャ", "アンドララベリャ"], armenia: "エレバン", austria: "ウィーン",
  azerbaijan: "バクー", belarus: "ミンスク", belgium: "ブリュッセル", bosnia: "サラエボ", bulgaria: "ソフィア",
  croatia: "ザグレブ", cyprus: "ニコシア", czechia: "プラハ", denmark: "コペンハーゲン", estonia: "タリン",
  finland: "ヘルシンキ", france: "パリ", georgia: "トビリシ", germany: "ベルリン", greece: "アテネ",
  hungary: "ブダペスト", iceland: "レイキャビク", ireland: "ダブリン", italy: "ローマ", kosovo: "プリシュティナ",
  latvia: "リガ", liechtenstein: "ファドゥーツ", lithuania: ["ビリニュス", "ヴィリニュス"],
  luxembourg: "ルクセンブルク", malta: "バレッタ", moldova: "キシナウ", monaco: "モナコ",
  montenegro: "ポドゴリツァ", netherlands: "アムステルダム", macedonia: "スコピエ", norway: "オスロ",
  poland: "ワルシャワ", portugal: "リスボン", romania: "ブカレスト", russia: "モスクワ", sanmarino: "サンマリノ",
  serbia: "ベオグラード", slovakia: "ブラチスラバ", slovenia: "リュブリャナ", spain: "マドリード",
  sweden: "ストックホルム", switzerland: "ベルン", turkey: "アンカラ", ukraine: ["キーウ", "キエフ"],
  uk: "ロンドン", vatican: ["バチカン", "バチカン市国"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic; the
// Arab countries' capitals' names are their own language's, so they count in every language.
addNames(EUROPE_CAPITALS, {
  albania: "تيرانا", andorra: "أندورا لا فيلا", armenia: "يريفان", austria: "فيينا",
  azerbaijan: "باكو", belarus: "مينسك", belgium: "بروكسل", bosnia: "سراييفو", bulgaria: "صوفيا",
  croatia: "زغرب", cyprus: "نيقوسيا", czechia: "براغ", denmark: "كوبنهاغن", estonia: "تالين",
  finland: "هلسنكي", france: "باريس", georgia: "تبليسي", germany: "برلين", greece: "أثينا",
  hungary: "بودابست", iceland: "ريكيافيك", ireland: "دبلن", italy: "روما", kosovo: "بريشتينا",
  latvia: "ريغا", liechtenstein: "فادوز", lithuania: "فيلنيوس", luxembourg: "لوكسمبورغ",
  malta: "فاليتا", moldova: "كيشيناو", monaco: "موناكو", montenegro: "بودغوريتسا",
  netherlands: "أمستردام", macedonia: "سكوبيه", norway: "أوسلو", poland: "وارسو", portugal: "لشبونة",
  romania: "بوخارست", russia: "موسكو", sanmarino: "سان مارينو", serbia: "بلغراد",
  slovakia: "براتيسلافا", slovenia: "ليوبليانا", spain: "مدريد", sweden: "ستوكهولم",
  switzerland: "برن", turkey: "أنقرة", ukraine: "كييف", uk: "لندن",
  vatican: ["مدينة الفاتيكان", "الفاتيكان"],
}, "ar");
