// The ten largest cities of Oceania, largest first. First name is the one shown; all are accepted.
// Population: urban areas, each country's latest official figure, as listed on Wikipedia's "List
// of cities in Oceania by population": Australia's Significant Urban Areas (ABS, June 2025), New
// Zealand's urban areas (Stats NZ, June 2025) and Port Moresby (PNG census, 2024). The UN count
// used by the other regions splits these cities into suburbs ("Point Cook", "Glenfield"), so it
// isn't used here.
const OCEANIA_CITIES = {
  melbourne: ["Melbourne"],
  sydney: ["Sydney"],
  brisbane: ["Brisbane"],
  perth: ["Perth"],
  auckland: ["Auckland", "Tāmaki Makaurau"],
  adelaide: ["Adelaide"],
  gold_coast: ["Gold Coast", "Gold Coast–Tweed Heads", "Gold Coast-Tweed Heads"],
  port_moresby: ["Port Moresby"],
  newcastle: ["Newcastle", "Newcastle–Maitland", "Newcastle-Maitland"],
  canberra: ["Canberra", "Canberra–Queanbeyan", "Canberra-Queanbeyan"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const OCEANIA_CITY_DETAIL = {
  gold_coast: t("with Tweed Heads, across the state border", "med Tweed Heads, på den anden side af delstatsgrænsen"),
  port_moresby: t("the 2024 census", "folketællingen 2024"),
  newcastle: t("with Maitland", "med Maitland"),
  canberra: t("with Queanbeyan, just across the border in New South Wales", "med Queanbeyan, lige over grænsen i New South Wales"),
};
const OCEANIA_CITY_POP = {
  melbourne: 5328274,
  sydney: 5219675,
  brisbane: 2745086,
  perth: 2430757,
  auckland: 1547200,
  adelaide: 1470938,
  gold_coast: 761634,
  port_moresby: 756754,
  newcastle: 541634,
  canberra: 521049,
};
