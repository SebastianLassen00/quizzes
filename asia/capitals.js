// The capitals of the countries in asia/names.js, by the same ids. Used by asia/capitals/ and world/.
// First name is the one shown. All names are accepted. Where the capital is disputed or split
// (Israel, Palestine, Sri Lanka), the common alternatives count too.
const ASIA_CAPITALS = {
  afghanistan: ["Kabul"], armenia: ["Yerevan", "Erevan"], azerbaijan: ["Baku"], bahrain: ["Manama"],
  bangladesh: ["Dhaka", "Dacca"], bhutan: ["Thimphu"], brunei: ["Bandar Seri Begawan"],
  cambodia: ["Phnom Penh"], china: ["Beijing", "Peking"], cyprus: ["Nicosia", "Lefkosia"],
  georgia: ["Tbilisi"], india: ["New Delhi", "Delhi"], indonesia: ["Jakarta", "Djakarta"],
  iran: ["Tehran", "Teheran"], iraq: ["Baghdad", "Bagdad"], israel: ["Jerusalem", "Tel Aviv"],
  japan: ["Tokyo"], jordan: ["Amman"], kazakhstan: ["Astana", "Nur-Sultan"],
  kuwait: ["Kuwait City", "Kuwait"], kyrgyzstan: ["Bishkek"], laos: ["Vientiane"],
  lebanon: ["Beirut", "Beyrouth"], malaysia: ["Kuala Lumpur", "KL"], maldives: ["Malé", "Male"],
  mongolia: ["Ulaanbaatar", "Ulan Bator", "Ulaanbator"],
  myanmar: ["Naypyidaw", "Nay Pyi Taw", "Naypyitaw"], nepal: ["Kathmandu"],
  northkorea: ["Pyongyang"], oman: ["Muscat"], pakistan: ["Islamabad"],
  palestine: ["Ramallah", "East Jerusalem", "Jerusalem"], philippines: ["Manila"], qatar: ["Doha"],
  russia: ["Moscow", "Moskva"],
  saudiarabia: ["Riyadh"], singapore: ["Singapore"], southkorea: ["Seoul"],
  srilanka: ["Sri Jayawardenepura Kotte", "Kotte", "Colombo"], syria: ["Damascus"],
  taiwan: ["Taipei"], tajikistan: ["Dushanbe"], thailand: ["Bangkok"], timorleste: ["Dili"],
  turkey: ["Ankara"], turkmenistan: ["Ashgabat", "Ashkhabad"], uae: ["Abu Dhabi"],
  uzbekistan: ["Tashkent", "Toshkent"], vietnam: ["Hanoi", "Ha Noi"], yemen: ["Sanaa", "Sana'a"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted in both languages.
addNames(ASIA_CAPITALS, {
  armenia: "Jerevan", iran: "Teheran", iraq: "Bagdad", kuwait: "Kuwait City", mongolia: "Ulan Bator",
  russia: "Moskva", syria: "Damaskus", turkmenistan: "Asjkhabad", uzbekistan: "Tasjkent",
});
