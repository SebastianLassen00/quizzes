// The ten largest cities of Africa, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say, and why the European quiz (which counts within city limits) differs.
const AFRICA_CITIES = {
  cairo: ["Cairo", "Kairo", "Al-Qahirah", "القاهرة"],
  lagos: ["Lagos"],
  luanda: ["Luanda"],
  kinshasa: ["Kinshasa"],
  dar_es_salaam: ["Dar es Salaam", "Dar"],
  alexandria: ["Alexandria", "Alexandrien", "Iskandariya", "الإسكندرية"],
  johannesburg: ["Johannesburg", "Joburg", "Jo'burg", "Jozi"],
  khartoum: ["Khartoum", "Khartum", "الخرطوم"],
  addis_ababa: ["Addis Ababa", "Addis Abeba", "Addis"],
  abidjan: ["Abidjan"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const AFRICA_CITY_DETAIL = {
};
const AFRICA_CITY_POP = {
  cairo: 25566102,
  lagos: 12791699,
  luanda: 11370127,
  kinshasa: 10943641,
  dar_es_salaam: 7795114,
  alexandria: 7266957,
  johannesburg: 7077175,
  khartoum: 6809355,
  addis_ababa: 6705705,
  abidjan: 6621711,
};
addNames(AFRICA_CITIES, { cairo: "Kairo", addis_ababa: "Addis Abeba" });
