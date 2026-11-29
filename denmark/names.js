// Denmark's 5 regions and 98 kommuner, keyed by the ids in map-regions.js and map-kommuner.js
// (which kommune is in which region is in tools/denmark-map.mjs). First name is the one shown; all
// are accepted as answers.
const DK_REGIONS = {
  hovedstaden: ["Capital Region", "Capital Region of Denmark", "Hovedstaden", "Capital"],
  sjaelland: ["Region Zealand", "Zealand", "Sjælland"],
  syddanmark: ["Southern Denmark", "Region of Southern Denmark", "Syddanmark"],
  midtjylland: ["Central Denmark", "Central Denmark Region", "Central Jutland", "Midtjylland"],
  nordjylland: ["North Denmark", "North Denmark Region", "North Jutland", "Nordjylland"],
};
const DK_KOMMUNER = {
  aabenraa: ["Aabenraa", "Åbenrå"], aalborg: ["Aalborg", "Ålborg"], aarhus: ["Aarhus", "Århus"],
  aero: ["Ærø"], albertslund: ["Albertslund"], allerod: ["Allerød"], assens: ["Assens"],
  ballerup: ["Ballerup"], billund: ["Billund"], bornholm: ["Bornholm"], brondby: ["Brøndby"],
  bronderslev: ["Brønderslev"], dragor: ["Dragør"], egedal: ["Egedal"], esbjerg: ["Esbjerg"],
  faaborgmidtfyn: ["Faaborg-Midtfyn", "Faaborg"], fano: ["Fanø"], favrskov: ["Favrskov"],
  faxe: ["Faxe"], fredensborg: ["Fredensborg"], fredericia: ["Fredericia"],
  frederiksberg: ["Frederiksberg"], frederikshavn: ["Frederikshavn"],
  frederikssund: ["Frederikssund"], fureso: ["Furesø"], gentofte: ["Gentofte"],
  gladsaxe: ["Gladsaxe"], glostrup: ["Glostrup"], greve: ["Greve"], gribskov: ["Gribskov"],
  guldborgsund: ["Guldborgsund"], haderslev: ["Haderslev"], halsnaes: ["Halsnæs"],
  hedensted: ["Hedensted"], helsingor: ["Helsingør", "Elsinore"], herlev: ["Herlev"],
  herning: ["Herning"], hillerod: ["Hillerød"], hjorring: ["Hjørring"],
  hojetaastrup: ["Høje-Taastrup", "Taastrup"], holbaek: ["Holbæk"], holstebro: ["Holstebro"],
  horsens: ["Horsens"], horsholm: ["Hørsholm"], hvidovre: ["Hvidovre"],
  ikastbrande: ["Ikast-Brande", "Ikast"], ishoj: ["Ishøj"], jammerbugt: ["Jammerbugt"],
  kalundborg: ["Kalundborg"], kerteminde: ["Kerteminde"], kobenhavn: ["Copenhagen", "Kobenhavn"],
  koge: ["Køge"], kolding: ["Kolding"], laeso: ["Læsø"], langeland: ["Langeland"],
  lejre: ["Lejre"], lemvig: ["Lemvig"], lolland: ["Lolland"],
  lyngbytaarbaek: ["Lyngby-Taarbæk", "Lyngby"], mariagerfjord: ["Mariagerfjord"],
  middelfart: ["Middelfart"], morso: ["Morsø"], naestved: ["Næstved"], norddjurs: ["Norddjurs"],
  nordfyn: ["Nordfyn"], nyborg: ["Nyborg"], odder: ["Odder"], odense: ["Odense"],
  odsherred: ["Odsherred"], randers: ["Randers"], rebild: ["Rebild"],
  ringkobingskjern: ["Ringkøbing-Skjern", "Ringkøbing"], ringsted: ["Ringsted"],
  rodovre: ["Rødovre"], roskilde: ["Roskilde"], rudersdal: ["Rudersdal"], samso: ["Samsø"],
  silkeborg: ["Silkeborg"], skanderborg: ["Skanderborg"], skive: ["Skive"], slagelse: ["Slagelse"],
  solrod: ["Solrød"], sonderborg: ["Sønderborg"], soro: ["Sorø"], stevns: ["Stevns"],
  struer: ["Struer"], svendborg: ["Svendborg"], syddjurs: ["Syddjurs"],
  taarnby: ["Tårnby", "Taarnby"], thisted: ["Thisted"], tonder: ["Tønder"],
  vallensbaek: ["Vallensbæk"], varde: ["Varde"], vejen: ["Vejen"], vejle: ["Vejle"],
  vesthimmerland: ["Vesthimmerland"], viborg: ["Viborg"], vordingborg: ["Vordingborg"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(DK_REGIONS, {
  hovedstaden: ["Region Hovedstaden", "Hovedstaden"], sjaelland: ["Region Sjælland", "Sjælland"],
  syddanmark: ["Region Syddanmark", "Syddanmark"], midtjylland: ["Region Midtjylland", "Midtjylland"],
  nordjylland: ["Region Nordjylland", "Nordjylland"],
});
addNames(DK_KOMMUNER, { kobenhavn: ["København", "Københavns Kommune"] });
