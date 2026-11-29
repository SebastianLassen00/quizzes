// The ten largest cities of the Greater Middle East, largest first. First name is the one shown; all are accepted.
// Population: the UN's World Urbanization Prospects 2025 (file F21, cities by the Degree of
// Urbanisation), mid-2025. A city is its whole built-up area, wherever the city limits run, counted
// the same way in every country from population grids. That's why some are larger than their own
// statistics say, and why the European quiz (which counts within city limits) differs.
const MIDDLE_EAST_CITIES = {
  cairo: ["Cairo", "Kairo", "Al-Qahirah", "القاهرة"],
  karachi: ["Karachi"],
  lahore: ["Lahore"],
  istanbul: ["Istanbul", "İstanbul"],
  tehran: ["Tehran", "Teheran", "تهران"],
  alexandria: ["Alexandria", "Alexandrien", "Iskandariya", "الإسكندرية"],
  riyadh: ["Riyadh", "Riyad", "Ar-Riyad", "الرياض"],
  khartoum: ["Khartoum", "Khartum", "الخرطوم"],
  amman: ["Amman", "عمان"],
  baghdad: ["Baghdad", "Bagdad", "بغداد"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const MIDDLE_EAST_CITY_DETAIL = {
};
const MIDDLE_EAST_CITY_POP = {
  cairo: 25566102,
  karachi: 21422590,
  lahore: 15156430,
  istanbul: 15014763,
  tehran: 9174964,
  alexandria: 7266957,
  riyadh: 6916417,
  khartoum: 6809355,
  amman: 6403666,
  baghdad: 6390735,
};
addNames(MIDDLE_EAST_CITIES, { cairo: "Kairo", tehran: "Teheran", baghdad: "Bagdad" });
