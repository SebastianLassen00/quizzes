// The 12 South American countries every South America quiz uses, keyed by the ids in map.js and
// flag-svg/. First name is the one shown; all are accepted as answers.
const SOUTH_AMERICA = {
  argentina: ["Argentina"], bolivia: ["Bolivia"], brazil: ["Brazil", "Brasil"], chile: ["Chile"],
  colombia: ["Colombia"], ecuador: ["Ecuador"], guyana: ["Guyana"], paraguay: ["Paraguay"],
  peru: ["Peru", "Perú"], suriname: ["Suriname", "Surinam"], uruguay: ["Uruguay"],
  venezuela: ["Venezuela"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(SOUTH_AMERICA, { brazil: "Brasilien" });
