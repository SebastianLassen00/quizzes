// The ten largest cities of the Nordic countries, largest first, with the names from the five
// countries' cities.js (load those first). Population: the UN's World Urbanization Prospects 2025
// (file F21, cities by the Degree of Urbanisation), mid-2025, as in scandinavia/cities.js (which
// says why the countries' own counts are not used). Trondheim (141,819) is just out.
const NORDIC_CITY_POP = {
  stockholm: 1500093, copenhagen: 1229370, helsinki: 1014317, oslo: 874991, gothenburg: 562945,
  malmo: 318242, aarhus: 233587, reykjavik: 217616, stavanger: 206726, tampere: 152752,
};
const NORDIC_CITIES = Object.fromEntries(Object.keys(NORDIC_CITY_POP).map((id) =>
  [id, DENMARK_CITIES[id] || SWEDEN_CITIES[id] || NORWAY_CITIES[id] || FINLAND_CITIES[id] || ICELAND_CITIES[id]]));
// Iceland's own list counts Greater Reykjavík; the UN's Reykjavík is shown as just Reykjavík.
NORDIC_CITIES.reykjavik = [t("Reykjavík", "Reykjavík", "雷克雅未克", "レイキャヴィーク", "ريكيافيك"), ...NORDIC_CITIES.reykjavik];
// Shown when a found city's row is tapped: its country.
const nordicCityDetail = (id) => id in DENMARK_CITIES ? t("Denmark", "Danmark", "丹麦", "デンマーク", "الدنمارك")
  : id in SWEDEN_CITIES ? t("Sweden", "Sverige", "瑞典", "スウェーデン", "السويد")
  : id in NORWAY_CITIES ? t("Norway", "Norge", "挪威", "ノルウェー", "النرويج")
  : id in FINLAND_CITIES ? t("Finland", "Finland", "芬兰", "フィンランド", "فنلندا") : t("Iceland", "Island", "冰岛", "アイスランド", "آيسلندا");
