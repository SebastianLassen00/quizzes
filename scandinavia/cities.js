// The ten largest cities of Scandinavia, largest first, with the names from denmark/, sweden/ and
// norway/cities.js (load those first). Population: the UN's World Urbanization Prospects 2025
// (file F21, cities by the Degree of Urbanisation), mid-2025, as in the continents' quizzes. A city
// is its whole built-up area, drawn the same way in all three countries from population grids.
// The countries' own urban areas are not drawn alike (Denmark and Sweden join houses up to 200 m
// apart, Norway only up to 50 m), so they are not used here. Odense (130,258) is just out.
// Spread-out cities count less this way: Bergen is 135,293 here, 274,589 by Statistics Norway.
const SCANDINAVIA_CITY_POP = {
  stockholm: 1500093, copenhagen: 1229370, oslo: 874991, gothenburg: 562945, malmo: 318242,
  aarhus: 233587, stavanger: 206726, trondheim: 141819, bergen: 135293, uppsala: 134252,
};
const SCANDINAVIA_CITIES = Object.fromEntries(Object.keys(SCANDINAVIA_CITY_POP).map((id) =>
  [id, DENMARK_CITIES[id] || SWEDEN_CITIES[id] || NORWAY_CITIES[id]]));
// Shown when a found city's row is tapped: its country.
const scandinaviaCityDetail = (id) => id in DENMARK_CITIES ? t("Denmark", "Danmark", "丹麦", "デンマーク", "الدنمارك")
  : id in SWEDEN_CITIES ? t("Sweden", "Sverige", "瑞典", "スウェーデン", "السويد") : t("Norway", "Norge", "挪威", "ノルウェー", "النرويج");
