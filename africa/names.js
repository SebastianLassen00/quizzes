// The 55 African countries every Africa quiz uses (the 54 UN members and Western Sahara), keyed
// by the ids in map.js and flag-svg/. First name is the one shown; all are accepted as answers.
const AFRICA = {
  algeria: ["Algeria"], angola: ["Angola"], benin: ["Benin"], botswana: ["Botswana"],
  burkinafaso: ["Burkina Faso"], burundi: ["Burundi"], capeverde: ["Cape Verde", "Cabo Verde"],
  cameroon: ["Cameroon"], car: ["Central African Republic", "CAR"], chad: ["Chad"],
  comoros: ["Comoros"], congo: ["Republic of the Congo", "Congo", "Congo-Brazzaville"],
  drc: ["DR Congo", "Democratic Republic of the Congo", "DRC", "Congo-Kinshasa", "Zaire"],
  ivorycoast: ["Ivory Coast", "Côte d'Ivoire"], djibouti: ["Djibouti"], egypt: ["Egypt"],
  eqguinea: ["Equatorial Guinea"], eritrea: ["Eritrea"], eswatini: ["Eswatini", "Swaziland"],
  ethiopia: ["Ethiopia"], gabon: ["Gabon"], gambia: ["Gambia"], ghana: ["Ghana"],
  guinea: ["Guinea"], guineabissau: ["Guinea-Bissau"], kenya: ["Kenya"], lesotho: ["Lesotho"],
  liberia: ["Liberia"], libya: ["Libya"], madagascar: ["Madagascar"], malawi: ["Malawi"],
  mali: ["Mali"], mauritania: ["Mauritania"], mauritius: ["Mauritius"], morocco: ["Morocco"],
  mozambique: ["Mozambique"], namibia: ["Namibia"], niger: ["Niger"], nigeria: ["Nigeria"],
  rwanda: ["Rwanda"], saotome: ["São Tomé and Príncipe", "São Tomé", "Sao Tome and Principe"],
  senegal: ["Senegal"], seychelles: ["Seychelles"], sierraleone: ["Sierra Leone"],
  somalia: ["Somalia"], southafrica: ["South Africa", "RSA"], southsudan: ["South Sudan"],
  sudan: ["Sudan"], tanzania: ["Tanzania"], togo: ["Togo"], tunisia: ["Tunisia"],
  uganda: ["Uganda"], westernsahara: ["Western Sahara", "Sahrawi Republic", "SADR"],
  zambia: ["Zambia"], zimbabwe: ["Zimbabwe"],
};
// The country's name inside a sentence: "the Gambia", "the Central African Republic".
const africaName = (id) => (LANG === "en" && ["gambia", "car", "congo"].includes(id) ? "the " : "") + AFRICA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(AFRICA, {
  algeria: "Algeriet", capeverde: "Kap Verde", cameroon: "Cameroun",
  car: ["Den Centralafrikanske Republik", "Centralafrikanske Republik"], chad: "Tchad",
  comoros: "Comorerne", congo: "Republikken Congo",
  drc: ["DR Congo", "Den Demokratiske Republik Congo", "Demokratiske Republik Congo"],
  ivorycoast: "Elfenbenskysten", egypt: "Egypten", eqguinea: "Ækvatorialguinea", ethiopia: "Etiopien",
  libya: "Libyen", mauritania: "Mauretanien", morocco: "Marokko", saotome: "São Tomé og Príncipe",
  seychelles: "Seychellerne", southafrica: "Sydafrika", southsudan: "Sydsudan", tunisia: "Tunesien",
  westernsahara: "Vestsahara",
});
