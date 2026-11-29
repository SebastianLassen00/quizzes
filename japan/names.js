// Japan's 47 prefectures, keyed by the ids in map.js. First name is the one shown; all are
// accepted as answers (long vowel marks are optional anyway: "Kyōto" and "Kyoto" both count).
const JAPAN = {
  aichi: ["Aichi"], akita: ["Akita"], aomori: ["Aomori"], chiba: ["Chiba"], ehime: ["Ehime"],
  fukui: ["Fukui"], fukuoka: ["Fukuoka"], fukushima: ["Fukushima"], gifu: ["Gifu"], gunma: ["Gunma"],
  hiroshima: ["Hiroshima"], hokkaido: ["Hokkaido"], hyogo: ["Hyōgo", "Hyogo"], ibaraki: ["Ibaraki"],
  ishikawa: ["Ishikawa"], iwate: ["Iwate"], kagawa: ["Kagawa"], kagoshima: ["Kagoshima"],
  kanagawa: ["Kanagawa"], kochi: ["Kōchi", "Kochi"], kumamoto: ["Kumamoto"], kyoto: ["Kyoto"],
  mie: ["Mie"], miyagi: ["Miyagi"], miyazaki: ["Miyazaki"], nagano: ["Nagano"],
  nagasaki: ["Nagasaki"], nara: ["Nara"], niigata: ["Niigata"], oita: ["Ōita", "Oita"],
  okayama: ["Okayama"], okinawa: ["Okinawa"], osaka: ["Osaka"], saga: ["Saga"],
  saitama: ["Saitama"], shiga: ["Shiga"], shimane: ["Shimane"], shizuoka: ["Shizuoka"],
  tochigi: ["Tochigi"], tokushima: ["Tokushima"], tokyo: ["Tokyo"], tottori: ["Tottori"],
  toyama: ["Toyama"], wakayama: ["Wakayama"], yamagata: ["Yamagata"], yamaguchi: ["Yamaguchi"],
  yamanashi: ["Yamanashi"],
};
// Japanese names: accepted as answers, never shown. Each is "kanji hiragana", plus the kanji
// with its suffix (県, or 都, 府, 道 for Tokyo, Kyoto/Osaka, Hokkaido), which is optional.
// capitals.js uses addJapanese too, with 市 (city) as the suffix.
function addJapanese(obj, ja, suffix) {
  for (const [id, names] of Object.entries(ja)) {
    const [kanji, kana] = names.split(" ");
    const s = suffix(id);
    for (const n of [kanji, kana, ...(s && !kanji.endsWith(s) ? [kanji + s] : [])]) {
      if (!obj[id].includes(n)) obj[id].push(n);
    }
  }
}
addJapanese(JAPAN, {
  aichi: "愛知 あいち", akita: "秋田 あきた", aomori: "青森 あおもり", chiba: "千葉 ちば",
  ehime: "愛媛 えひめ", fukui: "福井 ふくい", fukuoka: "福岡 ふくおか", fukushima: "福島 ふくしま",
  gifu: "岐阜 ぎふ", gunma: "群馬 ぐんま", hiroshima: "広島 ひろしま", hokkaido: "北海道 ほっかいどう",
  hyogo: "兵庫 ひょうご", ibaraki: "茨城 いばらき", ishikawa: "石川 いしかわ", iwate: "岩手 いわて",
  kagawa: "香川 かがわ", kagoshima: "鹿児島 かごしま", kanagawa: "神奈川 かながわ", kochi: "高知 こうち",
  kumamoto: "熊本 くまもと", kyoto: "京都 きょうと", mie: "三重 みえ", miyagi: "宮城 みやぎ",
  miyazaki: "宮崎 みやざき", nagano: "長野 ながの", nagasaki: "長崎 ながさき", nara: "奈良 なら",
  niigata: "新潟 にいがた", oita: "大分 おおいた", okayama: "岡山 おかやま", okinawa: "沖縄 おきなわ",
  osaka: "大阪 おおさか", saga: "佐賀 さが", saitama: "埼玉 さいたま", shiga: "滋賀 しが",
  shimane: "島根 しまね", shizuoka: "静岡 しずおか", tochigi: "栃木 とちぎ", tokushima: "徳島 とくしま",
  tokyo: "東京 とうきょう", tottori: "鳥取 とっとり", toyama: "富山 とやま", wakayama: "和歌山 わかやま",
  yamagata: "山形 やまがた", yamaguchi: "山口 やまぐち", yamanashi: "山梨 やまなし",
}, (id) => ({ hokkaido: "", tokyo: "都", kyoto: "府", osaka: "府" })[id] ?? "県");
