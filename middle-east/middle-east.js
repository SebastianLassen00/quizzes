// The Greater Middle East quizzes: the Arab League's countries plus Turkey, Iran, Israel,
// Afghanistan and Pakistan (the G8's "Broader Middle East and North Africa"), with Cyprus and
// Western Sahara. They have no names, capitals or flags of their own: they reuse asia/ and
// africa/ (load both regions' names.js and capitals.js first), so a fix there reaches them too.
// tools/middle-east-map.mjs reads this list as well.
const MIDDLE_EAST_IDS = {
  asia: "afghanistan bahrain cyprus iran iraq israel jordan kuwait lebanon oman pakistan palestine qatar saudiarabia syria turkey uae yemen",
  africa: "algeria comoros djibouti egypt libya mauritania morocco somalia sudan tunisia westernsahara",
};
const ME_REGIONS = {
  asia: { names: ASIA, capitals: ASIA_CAPITALS, name: asiaName },
  africa: { names: AFRICA, capitals: AFRICA_CAPITALS, name: africaName },
};
const MIDDLE_EAST = {}, MIDDLE_EAST_CAPITALS = {}, meRegionOf = {};
for (const [region, ids] of Object.entries(MIDDLE_EAST_IDS)) {
  for (const id of ids.split(" ")) {
    MIDDLE_EAST[id] = ME_REGIONS[region].names[id];
    MIDDLE_EAST_CAPITALS[id] = ME_REGIONS[region].capitals[id];
    meRegionOf[id] = region;
  }
}
// The country's name inside a sentence ("the United Arab Emirates"), and its flag's path from a
// middle-east/<quiz>/ page.
const middleEastName = (id) => ME_REGIONS[meRegionOf[id]].name(id);
const middleEastFlag = (id) => `../../${meRegionOf[id]}/flag-svg/${id}.svg`;
