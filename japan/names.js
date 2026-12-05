// Japan's 47 prefectures, keyed by the ids in map.js. First name is the one shown; all are
// accepted as answers (long vowels may be marked or spelled out: Kyōto, Kyoto, Kyouto all count; see romaji.js).
const JAPAN = {
  aichi: ["Aichi"], akita: ["Akita"], aomori: ["Aomori"], chiba: ["Chiba"], ehime: ["Ehime"],
  fukui: ["Fukui"], fukuoka: ["Fukuoka"], fukushima: ["Fukushima"], gifu: ["Gifu"], gunma: ["Gunma"],
  hiroshima: ["Hiroshima"], hokkaido: ["Hokkaido", "Hokkaidō"], hyogo: ["Hyōgo", "Hyogo"], ibaraki: ["Ibaraki"],
  ishikawa: ["Ishikawa"], iwate: ["Iwate"], kagawa: ["Kagawa"], kagoshima: ["Kagoshima"],
  kanagawa: ["Kanagawa"], kochi: ["Kōchi", "Kochi"], kumamoto: ["Kumamoto"], kyoto: ["Kyoto", "Kyōto"],
  mie: ["Mie"], miyagi: ["Miyagi"], miyazaki: ["Miyazaki"], nagano: ["Nagano"],
  nagasaki: ["Nagasaki"], nara: ["Nara"], niigata: ["Niigata"], oita: ["Ōita", "Oita"],
  okayama: ["Okayama"], okinawa: ["Okinawa"], osaka: ["Osaka", "Ōsaka"], saga: ["Saga"],
  saitama: ["Saitama"], shiga: ["Shiga"], shimane: ["Shimane"], shizuoka: ["Shizuoka"],
  tochigi: ["Tochigi"], tokushima: ["Tokushima"], tokyo: ["Tokyo", "Tōkyō"], tottori: ["Tottori"],
  toyama: ["Toyama"], wakayama: ["Wakayama"], yamagata: ["Yamagata"], yamaguchi: ["Yamaguchi"],
  yamanashi: ["Yamanashi"],
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
// The suffix (县, or 都, 府 for Tokyo, Kyoto/Osaka) is optional.
addNames(JAPAN, {
  aichi: ["爱知", "爱知县"], akita: ["秋田", "秋田县"], aomori: ["青森", "青森县"], chiba: ["千叶", "千叶县"],
  ehime: ["爱媛", "爱媛县"], fukui: ["福井", "福井县"], fukuoka: ["福冈", "福冈县"], fukushima: ["福岛", "福岛县"],
  gifu: ["岐阜", "岐阜县"], gunma: ["群马", "群马县"], hiroshima: ["广岛", "广岛县"], hokkaido: "北海道",
  hyogo: ["兵库", "兵库县"], ibaraki: ["茨城", "茨城县"], ishikawa: ["石川", "石川县"], iwate: ["岩手", "岩手县"],
  kagawa: ["香川", "香川县"], kagoshima: ["鹿儿岛", "鹿儿岛县"], kanagawa: ["神奈川", "神奈川县"],
  kochi: ["高知", "高知县"], kumamoto: ["熊本", "熊本县"], kyoto: ["京都", "京都府"], mie: ["三重", "三重县"],
  miyagi: ["宫城", "宫城县"], miyazaki: ["宫崎", "宫崎县"], nagano: ["长野", "长野县"], nagasaki: ["长崎", "长崎县"],
  nara: ["奈良", "奈良县"], niigata: ["新潟", "新潟县"], oita: ["大分", "大分县"], okayama: ["冈山", "冈山县"],
  okinawa: ["冲绳", "冲绳县"], osaka: ["大阪", "大阪府"], saga: ["佐贺", "佐贺县"], saitama: ["埼玉", "埼玉县"],
  shiga: ["滋贺", "滋贺县"], shimane: ["岛根", "岛根县"], shizuoka: ["静冈", "静冈县"], tochigi: ["枥木", "枥木县"],
  tokushima: ["德岛", "德岛县"], tokyo: ["东京", "东京都"], tottori: ["鸟取", "鸟取县"], toyama: ["富山", "富山县"],
  wakayama: ["和歌山", "和歌山县"], yamagata: ["山形", "山形县"], yamaguchi: ["山口", "山口县"],
  yamanashi: ["山梨", "山梨县"],
}, "zh");
// Japanese names, the places' own (see shared/lang.js): shown first in Japanese, accepted in every language.
// Kanji or hiragana; the suffix (県, or 都, 府 for Tokyo, Kyoto/Osaka) is optional.
addNames(JAPAN, {
  aichi: ["愛知", "愛知県", "あいち"], akita: ["秋田", "秋田県", "あきた"], aomori: ["青森", "青森県", "あおもり"],
  chiba: ["千葉", "千葉県", "ちば"], ehime: ["愛媛", "愛媛県", "えひめ"], fukui: ["福井", "福井県", "ふくい"],
  fukuoka: ["福岡", "福岡県", "ふくおか"], fukushima: ["福島", "福島県", "ふくしま"],
  gifu: ["岐阜", "岐阜県", "ぎふ"], gunma: ["群馬", "群馬県", "ぐんま"],
  hiroshima: ["広島", "広島県", "ひろしま"], hokkaido: ["北海道", "ほっかいどう"],
  hyogo: ["兵庫", "兵庫県", "ひょうご"], ibaraki: ["茨城", "茨城県", "いばらき"],
  ishikawa: ["石川", "石川県", "いしかわ"], iwate: ["岩手", "岩手県", "いわて"],
  kagawa: ["香川", "香川県", "かがわ"], kagoshima: ["鹿児島", "鹿児島県", "かごしま"],
  kanagawa: ["神奈川", "神奈川県", "かながわ"], kochi: ["高知", "高知県", "こうち"],
  kumamoto: ["熊本", "熊本県", "くまもと"], kyoto: ["京都", "京都府", "きょうと"], mie: ["三重", "三重県", "みえ"],
  miyagi: ["宮城", "宮城県", "みやぎ"], miyazaki: ["宮崎", "宮崎県", "みやざき"],
  nagano: ["長野", "長野県", "ながの"], nagasaki: ["長崎", "長崎県", "ながさき"],
  nara: ["奈良", "奈良県", "なら"], niigata: ["新潟", "新潟県", "にいがた"], oita: ["大分", "大分県", "おおいた"],
  okayama: ["岡山", "岡山県", "おかやま"], okinawa: ["沖縄", "沖縄県", "おきなわ"],
  osaka: ["大阪", "大阪府", "おおさか"], saga: ["佐賀", "佐賀県", "さが"], saitama: ["埼玉", "埼玉県", "さいたま"],
  shiga: ["滋賀", "滋賀県", "しが"], shimane: ["島根", "島根県", "しまね"],
  shizuoka: ["静岡", "静岡県", "しずおか"], tochigi: ["栃木", "栃木県", "とちぎ"],
  tokushima: ["徳島", "徳島県", "とくしま"], tokyo: ["東京", "東京都", "とうきょう"],
  tottori: ["鳥取", "鳥取県", "とっとり"], toyama: ["富山", "富山県", "とやま"],
  wakayama: ["和歌山", "和歌山県", "わかやま"], yamagata: ["山形", "山形県", "やまがた"],
  yamaguchi: ["山口", "山口県", "やまぐち"], yamanashi: ["山梨", "山梨県", "やまなし"],
}, "ja", true);
longVowels(JAPAN);
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(JAPAN, {
  aichi: "آيتشي", akita: "أكيتا", aomori: "أوموري", chiba: "تشيبا", ehime: "إهيمه", fukui: "فوكوي",
  fukuoka: "فوكوكا", fukushima: "فوكوشيما", gifu: "غيفو", gunma: "غونما", hiroshima: "هيروشيما",
  hokkaido: "هوكايدو", hyogo: "هيوغو", ibaraki: "إيباراكي", ishikawa: "إيشيكاوا", iwate: "إيواته",
  kagawa: "كاغاوا", kagoshima: "كاغوشيما", kanagawa: "كاناغاوا", kochi: "كوتشي",
  kumamoto: "كوماموتو", kyoto: "كيوتو", mie: "ميه", miyagi: "مياغي", miyazaki: "ميازاكي",
  nagano: "ناغانو", nagasaki: "ناغازاكي", nara: "نارا", niigata: "نييغاتا", oita: "أويتا",
  okayama: "أوكاياما", okinawa: "أوكيناوا", osaka: "أوساكا", saga: "ساغا", saitama: "سايتاما",
  shiga: "شيغا", shimane: "شيمانه", shizuoka: "شيزوكا", tochigi: "توتشيغي", tokushima: "توكوشيما",
  tokyo: "طوكيو", tottori: "توتوري", toyama: "توياما", wakayama: "واكاياما", yamagata: "ياماغاتا",
  yamaguchi: "ياماغوتشي", yamanashi: "ياماناشي",
}, "ar");
