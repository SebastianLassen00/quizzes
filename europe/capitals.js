// The capitals of the countries in europe/names.js, by the same ids. Used by europe/capitals/ and world/.
// First name is the one shown. All names are accepted, including local spellings.
const EUROPE_CAPITALS = {
  albania: ["Tirana", "Tirane"], andorra: ["Andorra la Vella"], armenia: ["Yerevan", "Erevan"],
  austria: ["Vienna", "Wien"], azerbaijan: ["Baku"], belarus: ["Minsk"],
  belgium: ["Brussels", "Bruxelles", "Brussel"], bosnia: ["Sarajevo"], bulgaria: ["Sofia"],
  croatia: ["Zagreb"], cyprus: ["Nicosia", "Lefkosia"], czechia: ["Prague", "Praha"],
  denmark: ["Copenhagen", "København"], estonia: ["Tallinn"], finland: ["Helsinki"],
  france: ["Paris"], georgia: ["Tbilisi"], germany: ["Berlin"], greece: ["Athens", "Athina"],
  hungary: ["Budapest"], iceland: ["Reykjavík", "Reykjavik"], ireland: ["Dublin"],
  italy: ["Rome", "Roma"], kosovo: ["Pristina", "Prishtina", "Priština"], latvia: ["Riga"],
  liechtenstein: ["Vaduz"], lithuania: ["Vilnius"],
  luxembourg: ["Luxembourg", "Luxembourg City", "Luxemburg"], malta: ["Valletta"],
  moldova: ["Chișinău", "Chisinau", "Kishinev"], monaco: ["Monaco", "Monaco-Ville"],
  montenegro: ["Podgorica"], netherlands: ["Amsterdam"], macedonia: ["Skopje"], norway: ["Oslo"],
  poland: ["Warsaw", "Warszawa"], portugal: ["Lisbon", "Lisboa"],
  romania: ["Bucharest", "Bucuresti", "București"], russia: ["Moscow", "Moskva"],
  sanmarino: ["San Marino", "City of San Marino"], serbia: ["Belgrade", "Beograd"],
  slovakia: ["Bratislava"], slovenia: ["Ljubljana"], spain: ["Madrid"], sweden: ["Stockholm"],
  switzerland: ["Bern", "Berne"], turkey: ["Ankara"], ukraine: ["Kyiv", "Kiev"], uk: ["London"],
  vatican: ["Vatican City", "Vatican"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(EUROPE_CAPITALS, {
  armenia: "Jerevan", belgium: "Bruxelles", czechia: "Prag", denmark: "København", greece: "Athen",
  italy: "Rom", portugal: "Lissabon", poland: "Warszawa", romania: "Bukarest", russia: "Moskva",
  serbia: "Beograd", vatican: ["Vatikanstaten", "Vatikanet"],
});
