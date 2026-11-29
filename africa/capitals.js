// The capitals of the countries in africa/names.js, by the same ids. Used by africa/capitals/ and world/.
// First name is the one shown. All names are accepted. Where the capital is split or recently
// moved (Benin, Burundi, Côte d'Ivoire, Eswatini, South Africa, Tanzania), the other city counts too.
// Western Sahara: Laayoune is the claimed capital (held by Morocco); the Sahrawi Republic governs
// from Tifariti (earlier Bir Lehlou). All three count.
const AFRICA_CAPITALS = {
  algeria: ["Algiers", "Alger"], angola: ["Luanda"], benin: ["Porto-Novo", "Cotonou"],
  botswana: ["Gaborone"], burkinafaso: ["Ouagadougou"], burundi: ["Gitega", "Bujumbura"],
  capeverde: ["Praia"], cameroon: ["Yaoundé", "Yaounde"], car: ["Bangui"],
  chad: ["N'Djamena", "Ndjamena"], comoros: ["Moroni"], congo: ["Brazzaville"],
  drc: ["Kinshasa"], ivorycoast: ["Yamoussoukro", "Abidjan"],
  djibouti: ["Djibouti", "Djibouti City"], egypt: ["Cairo"], eqguinea: ["Malabo"],
  eritrea: ["Asmara"], eswatini: ["Mbabane", "Lobamba"], ethiopia: ["Addis Ababa"],
  gabon: ["Libreville"], gambia: ["Banjul"], ghana: ["Accra"], guinea: ["Conakry"],
  guineabissau: ["Bissau"], kenya: ["Nairobi"], lesotho: ["Maseru"], liberia: ["Monrovia"],
  libya: ["Tripoli"], madagascar: ["Antananarivo", "Tana"], malawi: ["Lilongwe"],
  mali: ["Bamako"], mauritania: ["Nouakchott"], mauritius: ["Port Louis"], morocco: ["Rabat"],
  mozambique: ["Maputo"], namibia: ["Windhoek"], niger: ["Niamey"], nigeria: ["Abuja"],
  rwanda: ["Kigali"], saotome: ["São Tomé", "Sao Tome"], senegal: ["Dakar"],
  seychelles: ["Victoria"], sierraleone: ["Freetown"], somalia: ["Mogadishu"],
  southafrica: ["Pretoria", "Cape Town", "Bloemfontein"], southsudan: ["Juba"],
  sudan: ["Khartoum"], tanzania: ["Dodoma", "Dar es Salaam"], togo: ["Lomé", "Lome"],
  tunisia: ["Tunis"], uganda: ["Kampala"],
  westernsahara: ["Laayoune", "El Aaiún", "El Aaiun", "Tifariti", "Bir Lehlou"],
  zambia: ["Lusaka"], zimbabwe: ["Harare"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(AFRICA_CAPITALS, {
  algeria: "Algier", egypt: "Kairo", ethiopia: "Addis Abeba", southafrica: ["Pretoria", "Kapstaden"],
});
