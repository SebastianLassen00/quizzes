// Denmark's ten largest towns (byer), largest first. First name is the one shown; all are accepted.
// Population: Statistics Denmark, table BY1, 1 January 2026, by urban area (byområde), so
// København is the whole Greater Copenhagen urban area (Hovedstadsområdet), not one kommune.
const DENMARK_CITIES = {
  copenhagen: ["Copenhagen", "København", "Kopenhagen", "Hovedstadsområdet", "Greater Copenhagen"],
  aarhus: ["Aarhus", "Århus"],
  odense: ["Odense"],
  aalborg: ["Aalborg", "Ålborg"],
  esbjerg: ["Esbjerg"],
  horsens: ["Horsens"],
  randers: ["Randers"],
  kolding: ["Kolding"],
  vejle: ["Vejle"],
  roskilde: ["Roskilde"],
};
// More about a town, shown when its row is tapped once it's found (never before: no spoilers).
const DENMARK_CITY_DETAIL = {
  copenhagen: t("the whole Greater Copenhagen urban area", "hele hovedstadsområdet"),
};
const DENMARK_CITY_POP = {
  copenhagen: 1408575, aarhus: 305227, odense: 187558, aalborg: 122550, esbjerg: 71371,
  horsens: 65037, randers: 64764, kolding: 63664, vejle: 62153, roskilde: 53897,
};
addNames(DENMARK_CITIES, { copenhagen: "København" });
