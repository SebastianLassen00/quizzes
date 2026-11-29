// The 50 Asian countries every Asia quiz uses, keyed by the ids in map.js and flag-svg/.
// First name is the one shown; all are accepted as answers.
const ASIA = {
  afghanistan: ["Afghanistan"], armenia: ["Armenia"], azerbaijan: ["Azerbaijan"], bahrain: ["Bahrain"],
  bangladesh: ["Bangladesh"], bhutan: ["Bhutan"], brunei: ["Brunei", "Brunei Darussalam"],
  cambodia: ["Cambodia"], china: ["China", "PRC"], cyprus: ["Cyprus"], georgia: ["Georgia"],
  india: ["India"], indonesia: ["Indonesia"], iran: ["Iran", "Persia"], iraq: ["Iraq"],
  israel: ["Israel"], japan: ["Japan"], jordan: ["Jordan"], kazakhstan: ["Kazakhstan"],
  kuwait: ["Kuwait"], kyrgyzstan: ["Kyrgyzstan", "Kirghizia", "Kyrgyz Republic"], laos: ["Laos", "Lao"],
  lebanon: ["Lebanon"], malaysia: ["Malaysia"], maldives: ["Maldives"], mongolia: ["Mongolia"],
  myanmar: ["Myanmar", "Burma"], nepal: ["Nepal"], northkorea: ["North Korea", "DPRK"],
  oman: ["Oman"], pakistan: ["Pakistan"], palestine: ["Palestine", "State of Palestine"],
  philippines: ["Philippines"], qatar: ["Qatar"], russia: ["Russia", "Russian Federation"],
  saudiarabia: ["Saudi Arabia"],
  singapore: ["Singapore"], southkorea: ["South Korea", "Korea"], srilanka: ["Sri Lanka", "Ceylon"],
  syria: ["Syria"], taiwan: ["Taiwan"], tajikistan: ["Tajikistan"], thailand: ["Thailand", "Siam"],
  timorleste: ["Timor-Leste", "East Timor"], turkey: ["Turkey", "Türkiye"],
  turkmenistan: ["Turkmenistan"], uae: ["United Arab Emirates", "UAE", "Emirates"],
  uzbekistan: ["Uzbekistan"], vietnam: ["Vietnam", "Viet Nam"], yemen: ["Yemen"],
};
// The country's name inside a sentence: "the Philippines", "the United Arab Emirates".
const asiaName = (id) => (LANG === "en" && ["philippines", "maldives", "uae"].includes(id) ? "the " : "") + ASIA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(ASIA, {
  armenia: "Armenien", azerbaijan: ["Aserbajdsjan", "Azerbajdsjan"], cambodia: "Cambodja", china: "Kina",
  cyprus: "Cypern", georgia: "Georgien", india: "Indien", indonesia: "Indonesien", iraq: "Irak",
  kazakhstan: "Kasakhstan", kyrgyzstan: "Kirgisistan", lebanon: "Libanon", maldives: "Maldiverne",
  mongolia: "Mongoliet", northkorea: "Nordkorea", palestine: "Palæstina", philippines: "Filippinerne",
  russia: "Rusland", saudiarabia: "Saudi-Arabien", southkorea: "Sydkorea", syria: "Syrien",
  tajikistan: "Tadsjikistan", timorleste: "Østtimor", turkey: "Tyrkiet",
  uae: ["De Forenede Arabiske Emirater", "Forenede Arabiske Emirater"], uzbekistan: "Usbekistan",
});
