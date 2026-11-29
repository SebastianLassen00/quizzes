// The 50 European countries every Europe quiz uses, keyed by the ids in map.js and flags/.
// First name is the one shown; all are accepted as answers.
const EUROPE = {
  albania: ["Albania"], andorra: ["Andorra"], armenia: ["Armenia"], austria: ["Austria"],
  azerbaijan: ["Azerbaijan"], belarus: ["Belarus", "Belorussia"], belgium: ["Belgium"],
  bosnia: ["Bosnia and Herzegovina", "Bosnia", "Bosnia Herzegovina", "BiH"], bulgaria: ["Bulgaria"],
  croatia: ["Croatia"], cyprus: ["Cyprus"], czechia: ["Czechia", "Czech Republic", "Czech"],
  denmark: ["Denmark"], estonia: ["Estonia"], finland: ["Finland"], france: ["France"],
  georgia: ["Georgia"], germany: ["Germany"], greece: ["Greece"], hungary: ["Hungary"],
  iceland: ["Iceland"], ireland: ["Ireland", "Republic of Ireland", "Eire"], italy: ["Italy"],
  kosovo: ["Kosovo"], latvia: ["Latvia"], liechtenstein: ["Liechtenstein"], lithuania: ["Lithuania"],
  luxembourg: ["Luxembourg", "Luxemburg"], malta: ["Malta"], moldova: ["Moldova"], monaco: ["Monaco"],
  montenegro: ["Montenegro"], netherlands: ["Netherlands", "Holland"],
  macedonia: ["North Macedonia", "Macedonia"], norway: ["Norway"], poland: ["Poland"],
  portugal: ["Portugal"], romania: ["Romania", "Rumania"], russia: ["Russia", "Russian Federation"],
  sanmarino: ["San Marino"], serbia: ["Serbia"], slovakia: ["Slovakia"], slovenia: ["Slovenia"],
  spain: ["Spain"], sweden: ["Sweden"], switzerland: ["Switzerland"], turkey: ["Turkey", "Türkiye"],
  ukraine: ["Ukraine"], uk: ["United Kingdom", "UK", "Great Britain", "Britain"],
  vatican: ["Vatican City", "Vatican", "Holy See"],
};
// The country's name inside a sentence: "the Netherlands", "the United Kingdom".
const europeName = (id) => (LANG === "en" && (id === "netherlands" || id === "uk") ? "the " : "") + EUROPE[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(EUROPE, {
  albania: "Albanien", armenia: "Armenien", austria: "Østrig", azerbaijan: ["Aserbajdsjan", "Azerbajdsjan"],
  belarus: "Hviderusland", belgium: "Belgien", bosnia: ["Bosnien-Hercegovina", "Bosnien"],
  bulgaria: "Bulgarien", croatia: "Kroatien", cyprus: "Cypern", czechia: "Tjekkiet", denmark: "Danmark",
  estonia: "Estland", france: "Frankrig", georgia: "Georgien", germany: "Tyskland", greece: "Grækenland",
  hungary: "Ungarn", iceland: "Island", ireland: "Irland", italy: "Italien", latvia: "Letland",
  lithuania: "Litauen", moldova: ["Moldova", "Moldavien"], netherlands: ["Nederlandene", "Holland"],
  macedonia: ["Nordmakedonien", "Makedonien"], norway: "Norge", poland: "Polen", romania: "Rumænien",
  russia: "Rusland", serbia: "Serbien", slovakia: "Slovakiet", slovenia: "Slovenien", spain: "Spanien",
  sweden: "Sverige", switzerland: "Schweiz", turkey: "Tyrkiet",
  uk: ["Storbritannien", "Det Forenede Kongerige", "Forenede Kongerige"],
  vatican: ["Vatikanstaten", "Vatikanet"],
});
