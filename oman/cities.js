// The ten largest cities of Oman, largest first. First name is the one shown; all are accepted, the
// Arabic ones in every language. A city is a census town (as citypopulation.de lists them), and
// the capital area (Muscat, Muttrah, Bawshar, As Seeb and Al Amarat) counts as one city, Muscat.
// Population: Oman's census of 12 December 2020 (NCSI), from citypopulation.de/en/oman/cities/;
// Muscat's old town is its wilayat's figure (31,317), as that page lists only the larger four.
const OMAN_CITIES = {
  muscat: ["Muscat", "Masqat", "Greater Muscat", "Muscat Capital Area", "Seeb", "As Seeb", "Bawshar", "Bausher", "Muttrah", "Matrah"],
  salalah: ["Salalah", "Salala"],
  sohar: ["Sohar", "Suhar"],
  buraimi: ["Al Buraimi", "Buraimi", "Al Buraymi", "Buraymi"],
  sur: ["Sur", "Sour"],
  "jaalan-bani-bu-ali": ["Ja'alan Bani Bu Ali", "Jaalan Bani Bu Ali", "Jalan Bani Bu Ali", "Bani Bu Ali"],
  nizwa: ["Nizwa", "Nizwah"],
  khaburah: ["Al Khaburah", "Khaburah", "Al Khabourah", "Khabourah"],
  suwaiq: ["As Suwaiq", "Suwaiq", "Al Suwaiq", "As Suwayq", "Suwayq"],
  ibri: ["Ibri"],
};
const OMAN_CITY_POP = {
  muscat: 1191983, salalah: 293962, sohar: 219264, buraimi: 92223, sur: 83763,
  "jaalan-bani-bu-ali": 66284, nizwa: 64599, khaburah: 63750, suwaiq: 60868, ibri: 55419,
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const OMAN_CITY_DETAIL = {
  muscat: t("Muscat with Muttrah, Bawshar, As Seeb and Al Amarat",
    "Muscat med Muttrah, Bawshar, As Seeb og Al Amarat",
    "马斯喀特及马特拉、布什尔、锡卜和阿米拉特", "マスカットとマトラ、バウシャル、スィーブ、アーミラート",
    "مسقط مع مطرح وبوشر والسيب والعامرات"),
};
// Arabic names: Oman's own, accepted in every language.
addNames(OMAN_CITIES, {
  muscat: ["مسقط", "السيب", "بوشر", "مطرح"], salalah: "صلالة", sohar: "صحار", buraimi: "البريمي", sur: "صور",
  "jaalan-bani-bu-ali": ["جعلان بني بو علي", "جعلان بني بوعلي"], nizwa: "نزوى", khaburah: "الخابورة",
  suwaiq: "السويق", ibri: "عبري",
}, "ar", true);
// Chinese and Japanese names: as in oman/capitals.js; the smaller towns have no settled one and show
// their English name.
addNames(OMAN_CITIES, {
  muscat: "马斯喀特", salalah: "塞拉莱", sohar: "苏哈尔", buraimi: "布赖米", sur: "苏尔", nizwa: ["奈兹瓦", "尼兹瓦"], ibri: "伊卜里",
}, "zh");
addNames(OMAN_CITIES, {
  muscat: "マスカット", salalah: "サラーラ", sohar: ["スハール", "ソハール"], buraimi: "ブライミ", sur: "スール",
  nizwa: "ニズワ", ibri: "イブリー",
}, "ja");
