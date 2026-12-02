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
