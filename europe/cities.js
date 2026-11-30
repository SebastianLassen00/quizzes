// Europe's ten largest cities, largest first, counting the countries of this region (Russia,
// Turkey and the Caucasus too). First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids, as in the other regions' quizzes.
// Naples (2,767,923) is just out.
const EUROPE_CITIES = {
  istanbul: ["Istanbul", "İstanbul"],
  moscow: ["Moscow", "Moskva", "Moskau", "Москва"],
  london: ["London"],
  paris: ["Paris"],
  madrid: ["Madrid"],
  st_petersburg: ["Saint Petersburg", "St Petersburg", "St. Petersburg", "Sankt Petersborg", "Sankt Peterburg", "Petersburg"],
  barcelona: ["Barcelona", "Barça"],
  ankara: ["Ankara"],
  berlin: ["Berlin"],
  athens: ["Athens", "Athen", "Athina", "Athína", "Αθήνα"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const EUROPE_CITY_DETAIL = {
  istanbul: t("both sides of the Bosporus", "begge sider af Bosporus"),
  paris: t("with all its suburbs", "med alle forstæderne"),
};
const EUROPE_CITY_POP = {
  istanbul: 15014763, moscow: 14524753, london: 10416420, paris: 9381921, madrid: 5583601,
  st_petersburg: 4736499, barcelona: 3982704, ankara: 3612251, berlin: 3560908, athens: 3101979,
};
addNames(EUROPE_CITIES, { moscow: "Moskva", st_petersburg: "Sankt Petersborg", athens: "Athen" });
