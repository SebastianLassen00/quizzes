// The capitals of the prefectures in japan/names.js, by the same ids. First name is the one
// shown; all are accepted as answers. Many share their prefecture's name. Tokyo's government
// sits in Shinjuku, which counts too.
const JAPAN_CAPITALS = {
  aichi: ["Nagoya"], akita: ["Akita"], aomori: ["Aomori"], chiba: ["Chiba"], ehime: ["Matsuyama"],
  fukui: ["Fukui"], fukuoka: ["Fukuoka"], fukushima: ["Fukushima"], gifu: ["Gifu"],
  gunma: ["Maebashi"], hiroshima: ["Hiroshima"], hokkaido: ["Sapporo"], hyogo: ["Kobe", "Kōbe"],
  ibaraki: ["Mito"], ishikawa: ["Kanazawa"], iwate: ["Morioka"], kagawa: ["Takamatsu"],
  kagoshima: ["Kagoshima"], kanagawa: ["Yokohama"], kochi: ["Kōchi", "Kochi"],
  kumamoto: ["Kumamoto"], kyoto: ["Kyoto"], mie: ["Tsu"], miyagi: ["Sendai"],
  miyazaki: ["Miyazaki"], nagano: ["Nagano"], nagasaki: ["Nagasaki"], nara: ["Nara"],
  niigata: ["Niigata"], oita: ["Ōita", "Oita"], okayama: ["Okayama"], okinawa: ["Naha"],
  osaka: ["Osaka"], saga: ["Saga"], saitama: ["Saitama"], shiga: ["Ōtsu", "Otsu"],
  shimane: ["Matsue"], shizuoka: ["Shizuoka"], tochigi: ["Utsunomiya"], tokushima: ["Tokushima"],
  tokyo: ["Tokyo", "Shinjuku"], tottori: ["Tottori"], toyama: ["Toyama"], wakayama: ["Wakayama"],
  yamagata: ["Yamagata"], yamaguchi: ["Yamaguchi"], yamanashi: ["Kōfu", "Kofu"],
};
// Japanese names (see addJapanese in names.js): accepted, never shown. Saitama city is written
// in hiragana, さいたま; Tokyo's government sits in 新宿区 (Shinjuku ward).
addJapanese(JAPAN_CAPITALS, {
  aichi: "名古屋 なごや", akita: "秋田 あきた", aomori: "青森 あおもり", chiba: "千葉 ちば",
  ehime: "松山 まつやま", fukui: "福井 ふくい", fukuoka: "福岡 ふくおか", fukushima: "福島 ふくしま",
  gifu: "岐阜 ぎふ", gunma: "前橋 まえばし", hiroshima: "広島 ひろしま", hokkaido: "札幌 さっぽろ",
  hyogo: "神戸 こうべ", ibaraki: "水戸 みと", ishikawa: "金沢 かなざわ", iwate: "盛岡 もりおか",
  kagawa: "高松 たかまつ", kagoshima: "鹿児島 かごしま", kanagawa: "横浜 よこはま", kochi: "高知 こうち",
  kumamoto: "熊本 くまもと", kyoto: "京都 きょうと", mie: "津 つ", miyagi: "仙台 せんだい",
  miyazaki: "宮崎 みやざき", nagano: "長野 ながの", nagasaki: "長崎 ながさき", nara: "奈良 なら",
  niigata: "新潟 にいがた", oita: "大分 おおいた", okayama: "岡山 おかやま", okinawa: "那覇 なは",
  osaka: "大阪 おおさか", saga: "佐賀 さが", saitama: "さいたま さいたま", shiga: "大津 おおつ",
  shimane: "松江 まつえ", shizuoka: "静岡 しずおか", tochigi: "宇都宮 うつのみや",
  tokushima: "徳島 とくしま", tokyo: "東京 とうきょう", tottori: "鳥取 とっとり", toyama: "富山 とやま",
  wakayama: "和歌山 わかやま", yamagata: "山形 やまがた", yamaguchi: "山口 やまぐち", yamanashi: "甲府 こうふ",
}, (id) => (id === "tokyo" ? "都" : "市"));
JAPAN_CAPITALS.tokyo.push("新宿", "新宿区", "しんじゅく");
