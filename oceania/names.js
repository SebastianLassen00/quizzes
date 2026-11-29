// The 14 Oceanian countries every Oceania quiz uses, keyed by the ids in map.js and flag-svg/.
// First name is the one shown; all are accepted as answers.
const OCEANIA = {
  australia: ["Australia"], fiji: ["Fiji"], kiribati: ["Kiribati"],
  marshall: ["Marshall Islands", "Marshall Is", "Marshalls"],
  micronesia: ["Micronesia", "Federated States of Micronesia", "FSM"], nauru: ["Nauru"],
  newzealand: ["New Zealand", "NZ", "Aotearoa"], palau: ["Palau", "Belau"],
  png: ["Papua New Guinea", "PNG"], samoa: ["Samoa"],
  solomon: ["Solomon Islands", "Solomon Is", "Solomons"], tonga: ["Tonga"], tuvalu: ["Tuvalu"],
  vanuatu: ["Vanuatu"],
};
// The country's name inside a sentence: "the Marshall Islands", "the Solomon Islands".
const oceaniaName = (id) => (LANG === "en" && ["marshall", "solomon"].includes(id) ? "the " : "") + OCEANIA[id][0];
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(OCEANIA, {
  australia: "Australien", marshall: "Marshalløerne", micronesia: "Mikronesien",
  png: ["Papua Ny Guinea", "Papua Ny-Guinea"], solomon: "Salomonøerne",
});
