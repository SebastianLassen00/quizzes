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
JAPAN_CAPITALS.tokyo.push("新宿", "新宿区", "しんじゅく");
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
// "市" (city) after a name is optional.
addNames(JAPAN_CAPITALS, {
  aichi: ["名古屋", "名古屋市"], akita: ["秋田", "秋田市"], aomori: ["青森", "青森市"], chiba: ["千叶", "千叶市"],
  ehime: ["松山", "松山市"], fukui: ["福井", "福井市"], fukuoka: ["福冈", "福冈市"], fukushima: ["福岛", "福岛市"],
  gifu: ["岐阜", "岐阜市"], gunma: ["前桥", "前桥市"], hiroshima: ["广岛", "广岛市"], hokkaido: ["札幌", "札幌市"],
  hyogo: ["神户", "神户市"], ibaraki: ["水户", "水户市"], ishikawa: ["金泽", "金泽市"], iwate: ["盛冈", "盛冈市"],
  kagawa: ["高松", "高松市"], kagoshima: ["鹿儿岛", "鹿儿岛市"], kanagawa: ["横滨", "横滨市"], kochi: ["高知", "高知市"],
  kumamoto: ["熊本", "熊本市"], kyoto: ["京都", "京都市"], mie: ["津", "津市"], miyagi: ["仙台", "仙台市"],
  miyazaki: ["宫崎", "宫崎市"], nagano: ["长野", "长野市"], nagasaki: ["长崎", "长崎市"], nara: ["奈良", "奈良市"],
  niigata: ["新潟", "新潟市"], oita: ["大分", "大分市"], okayama: ["冈山", "冈山市"], okinawa: ["那霸", "那霸市"],
  osaka: ["大阪", "大阪市"], saga: ["佐贺", "佐贺市"], saitama: ["埼玉", "埼玉市"], shiga: ["大津", "大津市"],
  shimane: ["松江", "松江市"], shizuoka: ["静冈", "静冈市"], tochigi: ["宇都宫", "宇都宫市"],
  tokushima: ["德岛", "德岛市"], tokyo: ["东京", "新宿"], tottori: ["鸟取", "鸟取市"], toyama: ["富山", "富山市"],
  wakayama: ["和歌山", "和歌山市"], yamagata: ["山形", "山形市"], yamaguchi: ["山口", "山口市"],
  yamanashi: ["甲府", "甲府市"],
}, "zh");
