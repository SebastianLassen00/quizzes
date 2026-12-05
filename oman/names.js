// Oman's 11 governorates (muhafazat), keyed by the ids in map.js. First name is the one shown;
// all are accepted as answers, with or without "Al"/"Ad"/"Ash" and "Governorate". The Arabic
// names are accepted in every language.
const OMAN = {
  muscat: ["Muscat", "Masqat"],
  dhofar: ["Dhofar", "Zufar", "Dhufar"],
  musandam: ["Musandam"],
  buraimi: ["Al Buraimi", "Buraimi", "Al Buraymi", "Buraymi"],
  dakhiliyah: ["Ad Dakhiliyah", "Dakhiliyah", "Ad Dakhliyah", "Dakhliyah", "Al Dakhiliyah", "Interior"],
  "north-batinah": ["North Al Batinah", "North Batinah", "Al Batinah North", "Batinah North", "Shamal al Batinah"],
  "south-batinah": ["South Al Batinah", "South Batinah", "Al Batinah South", "Batinah South", "Janub al Batinah"],
  "north-sharqiyah": ["North Ash Sharqiyah", "North Sharqiyah", "Ash Sharqiyah North", "Sharqiyah North", "North Al Sharqiyah", "Shamal ash Sharqiyah"],
  "south-sharqiyah": ["South Ash Sharqiyah", "South Sharqiyah", "Ash Sharqiyah South", "Sharqiyah South", "South Al Sharqiyah", "Janub ash Sharqiyah"],
  dhahirah: ["Ad Dhahirah", "Dhahirah", "Al Dhahirah", "Al Dhahira", "Dhahira", "Az Zahirah"],
  wusta: ["Al Wusta", "Wusta"],
};
for (const names of Object.values(OMAN)) names.push(names[0] + " Governorate");
// Arabic names: Oman's own, accepted in every language.
addNames(OMAN, {
  muscat: ["مسقط", "محافظة مسقط"], dhofar: ["ظفار", "محافظة ظفار"], musandam: ["مسندم", "محافظة مسندم"],
  buraimi: ["البريمي", "محافظة البريمي"], dakhiliyah: ["الداخلية", "محافظة الداخلية"],
  "north-batinah": ["شمال الباطنة", "محافظة شمال الباطنة"], "south-batinah": ["جنوب الباطنة", "محافظة جنوب الباطنة"],
  "north-sharqiyah": ["شمال الشرقية", "محافظة شمال الشرقية"], "south-sharqiyah": ["جنوب الشرقية", "محافظة جنوب الشرقية"],
  dhahirah: ["الظاهرة", "محافظة الظاهرة"], wusta: ["الوسطى", "محافظة الوسطى"],
}, "ar", true);
// Chinese names: shown first in Chinese, accepted only in Chinese. 省 (governorate) is optional.
addNames(OMAN, Object.fromEntries(Object.entries({
  muscat: "马斯喀特", dhofar: "佐法尔", musandam: "穆桑代姆", buraimi: "布赖米", dakhiliyah: "内地",
  "north-batinah": "北巴提奈", "south-batinah": "南巴提奈", "north-sharqiyah": "北东部", "south-sharqiyah": "南东部",
  dhahirah: "宰希拉", wusta: "中部",
}).map(([id, n]) => [id, [n + "省", n]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese. 県 (governorate) is optional.
addNames(OMAN, Object.fromEntries(Object.entries({
  muscat: "マスカット", dhofar: "ズファール", musandam: "ムサンダム", buraimi: "ブライミ", dakhiliyah: "ダーヒリーヤ",
  "north-batinah": "北バーティナ", "south-batinah": "南バーティナ", "north-sharqiyah": "北シャルキーヤ",
  "south-sharqiyah": "南シャルキーヤ", dhahirah: "ザーヒラ", wusta: "ウスタ",
}).map(([id, n]) => [id, [n + "県", n]])), "ja");
