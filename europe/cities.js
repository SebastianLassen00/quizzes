// Europe's ten largest cities, largest first, counting the countries of this region (Russia,
// Turkey and the Caucasus too). First name is the one shown; all are accepted.
// Population within city limits (not metro areas), each country's latest official figure, as
// collected on Wikipedia's "List of European cities by population within city limits":
// Istanbul TÜİK 31 Dec 2025 (the whole city, both sides of the Bosporus); Moscow and Saint
// Petersburg Rosstat 1 Jan 2025; London ONS mid-2025 (Greater London); Berlin 31 Dec 2025;
// Madrid INE 1 Jan 2025; Kyiv Ukrstat 1 Jan 2022 (no later count, because of the war); Rome
// Istat 1 Jan 2026; Baku 1 Jan 2025; Paris INSEE 1 Jan 2025. Vienna (2,041,286) is just out.
const EUROPE_CITIES = {
  istanbul: ["Istanbul", "İstanbul"],
  moscow: ["Moscow", "Moskva", "Moskau", "Москва"],
  london: ["London"],
  st_petersburg: ["Saint Petersburg", "St Petersburg", "Sankt Petersborg", "Sankt Peterburg", "Petersburg"],
  berlin: ["Berlin"],
  madrid: ["Madrid"],
  kyiv: ["Kyiv", "Kiev", "Kijev", "Kyjiv", "Київ"],
  rome: ["Rome", "Rom", "Roma"],
  baku: ["Baku", "Bakı"],
  paris: ["Paris"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const EUROPE_CITY_DETAIL = {
  istanbul: t("the whole city; about 10 million of them live on the European side",
              "hele byen; omkring 10 millioner af dem bor på den europæiske side"),
  london: t("all of Greater London", "hele Stor-London"),
  kyiv: t("the last count, from 2022, before the war", "den seneste optælling, fra 2022, før krigen"),
  paris: t("the city of Paris itself, without its suburbs", "selve Paris by, uden forstæderne"),
};
const EUROPE_CITY_POP = {
  istanbul: 15754053, moscow: 13274285, london: 9122909, st_petersburg: 5652922, berlin: 3913644,
  madrid: 3506730, kyiv: 2952301, rome: 2745062, baku: 2351300, paris: 2048472,
};
addNames(EUROPE_CITIES, { moscow: "Moskva", st_petersburg: "Sankt Petersborg", rome: "Rom" });
