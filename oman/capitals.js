// The capitals (administrative centres) of the governorates in oman/names.js, by the same ids.
// First name is the one shown; all are accepted, the Arabic ones in every language.
const OMAN_CAPITALS = {
  muscat: ["Muscat", "Masqat"], dhofar: ["Salalah", "Salala"], musandam: ["Khasab"],
  buraimi: ["Al Buraimi", "Buraimi", "Al Buraymi", "Buraymi"], dakhiliyah: ["Nizwa", "Nizwah"],
  "north-batinah": ["Sohar", "Suhar"], "south-batinah": ["Rustaq", "Ar Rustaq", "Al Rustaq", "Rostaq"],
  "north-sharqiyah": ["Ibra"], "south-sharqiyah": ["Sur", "Sour"], dhahirah: ["Ibri"],
  wusta: ["Haima", "Haimah", "Hayma"],
};
addNames(OMAN_CAPITALS, {
  muscat: "مسقط", dhofar: "صلالة", musandam: "خصب", buraimi: "البريمي", dakhiliyah: "نزوى",
  "north-batinah": "صحار", "south-batinah": "الرستاق", "north-sharqiyah": "إبراء", "south-sharqiyah": "صور",
  dhahirah: "عبري", wusta: "هيما",
}, "ar", true);
addNames(OMAN_CAPITALS, {
  muscat: "马斯喀特", dhofar: "塞拉莱", musandam: "海塞卜", buraimi: "布赖米", dakhiliyah: ["奈兹瓦", "尼兹瓦"],
  "north-batinah": "苏哈尔", "south-batinah": ["鲁斯塔克", "鲁斯塔格"], "north-sharqiyah": "伊卜拉", "south-sharqiyah": "苏尔",
  dhahirah: "伊卜里", wusta: "海马",
}, "zh");
addNames(OMAN_CAPITALS, {
  muscat: "マスカット", dhofar: "サラーラ", musandam: "ハサブ", buraimi: "ブライミ", dakhiliyah: "ニズワ",
  "north-batinah": ["スハール", "ソハール"], "south-batinah": ["ルスターク", "ルスタク"], "north-sharqiyah": "イブラー", "south-sharqiyah": "スール",
  dhahirah: "イブリー", wusta: ["ハイマー", "ハイマ"],
}, "ja");
