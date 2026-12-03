// Long vowels in Japanese names: "Ōita" may be written Oita, Ooita, Ouita or Ohita, and "ū" as u or
// uu. Matching already drops the line (ō counts as o); longVowels() adds the spelled-out forms of
// every name written with ō or ū, so each Japan data file ends with longVowels(ITS_OBJECT).
// Loaded before names.js, capitals.js and cities.js.
const LONG_VOWELS = { "ō": ["o", "oo", "ou", "oh"], "ū": ["u", "uu"] };
function longVowels(obj) {
  for (const id of Object.keys(obj)) {
    const more = [];
    for (const name of obj[id]) {
      let forms = [""];
      for (const ch of name) {
        const low = ch.toLowerCase(), opts = LONG_VOWELS[low];
        const ways = !opts ? [ch] : ch === low ? opts : opts.map((o) => o[0].toUpperCase() + o.slice(1));
        forms = forms.flatMap((f) => ways.map((w) => f + w));
      }
      more.push(...forms);
    }
    obj[id] = [...obj[id], ...more.filter((n, i) => !obj[id].includes(n) && more.indexOf(n) === i)];
  }
}
