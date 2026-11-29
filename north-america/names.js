// The 23 North American countries every North America quiz uses (Central America and the
// Caribbean included), keyed by the ids in map.js and flag-svg/. First name is the one shown;
// all are accepted as answers.
const NORTH_AMERICA = {
  antigua: ["Antigua and Barbuda", "Antigua"], bahamas: ["Bahamas"], barbados: ["Barbados"],
  belize: ["Belize"], canada: ["Canada"], costarica: ["Costa Rica"], cuba: ["Cuba"],
  dominica: ["Dominica"], dominicanrep: ["Dominican Republic", "Dominican Rep", "DR"],
  elsalvador: ["El Salvador", "Salvador"], grenada: ["Grenada"], guatemala: ["Guatemala"],
  haiti: ["Haiti"], honduras: ["Honduras"], jamaica: ["Jamaica"], mexico: ["Mexico", "México"],
  nicaragua: ["Nicaragua"], panama: ["Panama", "Panamá"],
  stkitts: ["Saint Kitts and Nevis", "St Kitts and Nevis", "Saint Kitts", "St Kitts"],
  stlucia: ["Saint Lucia", "St Lucia"],
  stvincent: ["Saint Vincent and the Grenadines", "St Vincent and the Grenadines", "Saint Vincent", "St Vincent"],
  trinidad: ["Trinidad and Tobago", "Trinidad"],
  usa: ["United States", "USA", "US", "United States of America", "America"],
};
// The country's name inside a sentence: "the Bahamas", "the United States".
const northAmericaName = (id) =>
  (["bahamas", "dominicanrep", "usa"].includes(id) ? "the " : "") + NORTH_AMERICA[id][0];
