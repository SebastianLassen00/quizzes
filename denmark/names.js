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
// Danish names, the places' own (see shared/lang.js): shown first in Danish, accepted in every
// language.
addNames(DK_REGIONS, {
  hovedstaden: ["Region Hovedstaden", "Hovedstaden"], sjaelland: ["Region Sjælland", "Sjælland"],
  syddanmark: ["Region Syddanmark", "Syddanmark"], midtjylland: ["Region Midtjylland", "Midtjylland"],
  nordjylland: ["Region Nordjylland", "Nordjylland"],
}, "da", true);
addNames(DK_KOMMUNER, { kobenhavn: ["København", "Københavns Kommune"] }, "da", true);
// Each kommune's official code (kommunekode), as Statistics Denmark lists them.
const DK_KOMMUNE_CODES = {
  aabenraa: "0580", aalborg: "0851", aarhus: "0751", aero: "0492", albertslund: "0165",
  allerod: "0201", assens: "0420", ballerup: "0151", billund: "0530", bornholm: "0400",
  brondby: "0153", bronderslev: "0810", dragor: "0155", egedal: "0240", esbjerg: "0561",
  faaborgmidtfyn: "0430", fano: "0563", favrskov: "0710", faxe: "0320", fredensborg: "0210",
  fredericia: "0607", frederiksberg: "0147", frederikshavn: "0813", frederikssund: "0250",
  fureso: "0190", gentofte: "0157", gladsaxe: "0159", glostrup: "0161", greve: "0253",
  gribskov: "0270", guldborgsund: "0376", haderslev: "0510", halsnaes: "0260", hedensted: "0766",
  helsingor: "0217", herlev: "0163", herning: "0657", hillerod: "0219", hjorring: "0860",
  hojetaastrup: "0169", holbaek: "0316", holstebro: "0661", horsens: "0615", horsholm: "0223",
  hvidovre: "0167", ikastbrande: "0756", ishoj: "0183", jammerbugt: "0849", kalundborg: "0326",
  kerteminde: "0440", kobenhavn: "0101", koge: "0259", kolding: "0621", laeso: "0825",
  langeland: "0482", lejre: "0350", lemvig: "0665", lolland: "0360", lyngbytaarbaek: "0173",
  mariagerfjord: "0846", middelfart: "0410", morso: "0773", naestved: "0370", norddjurs: "0707",
  nordfyn: "0480", nyborg: "0450", odder: "0727", odense: "0461", odsherred: "0306",
  randers: "0730", rebild: "0840", ringkobingskjern: "0760", ringsted: "0329", rodovre: "0175",
  roskilde: "0265", rudersdal: "0230", samso: "0741", silkeborg: "0740", skanderborg: "0746",
  skive: "0779", slagelse: "0330", solrod: "0269", sonderborg: "0540", soro: "0340",
  stevns: "0336", struer: "0671", svendborg: "0479", syddjurs: "0706", taarnby: "0185",
  thisted: "0787", tonder: "0550", vallensbaek: "0187", varde: "0573", vejen: "0575",
  vejle: "0630", vesthimmerland: "0820", viborg: "0791", vordingborg: "0390",
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(DK_REGIONS, {
  hovedstaden: ["首都大区", "首都"], sjaelland: ["西兰大区", "西兰"], syddanmark: ["南丹麦大区", "南丹麦"],
  midtjylland: ["中日德兰大区", "中日德兰"], nordjylland: ["北日德兰大区", "北日德兰"],
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(DK_REGIONS, {
  hovedstaden: "首都地域", sjaelland: "シェラン地域", syddanmark: "南デンマーク地域",
  midtjylland: "中央ユラン地域", nordjylland: "北ユラン地域",
}, "ja");
