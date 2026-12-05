// Norway's 15 fylker (counties) since 2024, keyed by the ids in map.js. First name is the one shown;
// all are accepted as answers, the Norwegian and Sami ones always (Trøndelag fylke, Romsa), and
// "... County".
const NORWAY = {
  ostfold: ["Østfold", "Østfold fylke"],
  akershus: ["Akershus", "Akershus fylke"],
  oslo: ["Oslo"],
  innlandet: ["Innlandet", "Innlandet fylke"],
  buskerud: ["Buskerud", "Buskerud fylke"],
  vestfold: ["Vestfold", "Vestfold fylke"],
  telemark: ["Telemark", "Telemark fylke"],
  agder: ["Agder", "Agder fylke"],
  rogaland: ["Rogaland", "Rogaland fylke"],
  vestland: ["Vestland", "Vestland fylke"],
  "more-og-romsdal": ["Møre og Romsdal", "Møre og Romsdal fylke", "More and Romsdal", "Møre"],
  trondelag: ["Trøndelag", "Trøndelag fylke", "Trööndelage"],
  nordland: ["Nordland", "Nordland fylke", "Nordlánnda"],
  troms: ["Troms", "Troms fylke", "Romsa", "Tromssa"],
  finnmark: ["Finnmark", "Finnmark fylke", "Finnmárku", "Finmarkku"],
};
for (const names of Object.values(NORWAY)) names.push(names[0] + " County");
// Chinese names: shown first in Chinese, accepted only in Chinese. 郡 (fylke) is optional.
addNames(NORWAY, Object.fromEntries(Object.entries({
  ostfold: ["东福尔"], akershus: ["阿克什胡斯"], oslo: ["奥斯陆"], innlandet: ["内陆", "因兰"],
  buskerud: ["布斯克吕"], vestfold: ["西福尔"], telemark: ["泰勒马克"], agder: ["阿格德尔"],
  rogaland: ["罗加兰"], vestland: ["韦斯特兰"], "more-og-romsdal": ["默勒-鲁姆斯达尔", "默勒鲁姆斯达尔"],
  trondelag: ["特伦德拉格"], nordland: ["诺尔兰"], troms: ["特罗姆斯"], finnmark: ["芬马克"],
}).map(([id, ns]) => [id, [ns[0] + "郡", ...ns, ...ns.slice(1).map((n) => n + "郡")]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese. The ・ and 県 are optional.
addNames(NORWAY, Object.fromEntries(Object.entries({
  ostfold: ["エストフォル"], akershus: ["アーケシュフース"], oslo: ["オスロ"], innlandet: ["インランデット"],
  buskerud: ["ブスケルー"], vestfold: ["ヴェストフォル"], telemark: ["テレマルク"], agder: ["アグデル"],
  rogaland: ["ローガラン"], vestland: ["ヴェストラン"],
  "more-og-romsdal": ["ムーレ・オ・ロムスダール", "ムーレ・オグ・ロムスダール"], trondelag: ["トロンデラーグ"],
  nordland: ["ノールラン"], troms: ["トロムス"], finnmark: ["フィンマルク"],
}).map(([id, ns]) => {
  const forms = [...new Set(ns.flatMap((n) => [n, n.replace(/・/g, "")]))];
  return [id, [forms[0] + "県", ...forms, ...forms.slice(1).map((f) => f + "県")]];
})), "ja");
