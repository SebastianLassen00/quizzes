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
const europeName = (id) => (id === "netherlands" || id === "uk" ? "the " : "") + EUROPE[id][0];
