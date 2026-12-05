// Finland's 19 regions (maakunnat, landskap), keyed by the ids in map.js. First name is the one
// shown (Statistics Finland's English name); all are accepted as answers, the Finnish and Swedish
// ones always (Varsinais-Suomi, Egentliga Finland), and "... Region".
const FINLAND = {
  uusimaa: ["Uusimaa", "Nyland"],
  "southwest-finland": ["Southwest Finland", "Varsinais-Suomi", "Egentliga Finland", "Finland Proper"],
  satakunta: ["Satakunta"],
  "kanta-hame": ["Kanta-Häme", "Egentliga Tavastland", "Tavastia Proper"],
  pirkanmaa: ["Pirkanmaa", "Birkaland", "Tampere Region"],
  "paijat-hame": ["Päijät-Häme", "Päijänne-Tavastland", "Päijänne Tavastia"],
  kymenlaakso: ["Kymenlaakso", "Kymmenedalen", "Kymi Valley"],
  "south-karelia": ["South Karelia", "Etelä-Karjala", "Södra Karelen"],
  "south-savo": ["South Savo", "Etelä-Savo", "Södra Savolax", "Southern Savonia"],
  "north-savo": ["North Savo", "Pohjois-Savo", "Norra Savolax", "Northern Savonia"],
  "north-karelia": ["North Karelia", "Pohjois-Karjala", "Norra Karelen"],
  "central-finland": ["Central Finland", "Keski-Suomi", "Mellersta Finland"],
  "south-ostrobothnia": ["South Ostrobothnia", "Etelä-Pohjanmaa", "Södra Österbotten", "Southern Ostrobothnia"],
  ostrobothnia: ["Ostrobothnia", "Pohjanmaa", "Österbotten"],
  "central-ostrobothnia": ["Central Ostrobothnia", "Keski-Pohjanmaa", "Mellersta Österbotten"],
  "north-ostrobothnia": ["North Ostrobothnia", "Pohjois-Pohjanmaa", "Norra Österbotten", "Northern Ostrobothnia"],
  kainuu: ["Kainuu", "Kajanaland"],
  lapland: ["Lapland", "Lappi", "Lappland"],
  aland: ["Åland", "Ahvenanmaa", "Åland Islands"],
};
for (const names of Object.values(FINLAND)) names.push(names[0] + " Region");
// Chinese names: shown first in Chinese, accepted only in Chinese. 区 (region) is optional.
addNames(FINLAND, Object.fromEntries(Object.entries({
  uusimaa: ["新地", "乌西马"], "southwest-finland": ["西南芬兰"], satakunta: ["萨塔昆塔"], "kanta-hame": ["坎塔海梅"],
  pirkanmaa: ["皮尔卡", "皮尔卡马"], "paijat-hame": ["派亚特海梅"], kymenlaakso: ["屈米", "屈门拉克索"],
  "south-karelia": ["南卡累利阿"], "south-savo": ["南萨沃"], "north-savo": ["北萨沃"], "north-karelia": ["北卡累利阿"],
  "central-finland": ["中芬兰"], "south-ostrobothnia": ["南博滕"], ostrobothnia: ["博滕"],
  "central-ostrobothnia": ["中博滕"], "north-ostrobothnia": ["北博滕"], kainuu: ["凯努"], lapland: ["拉普兰"],
}).map(([id, ns]) => [id, [ns[0] + "区", ...ns, ...ns.slice(1).map((n) => n + "区")]])), "zh");
addNames(FINLAND, { aland: ["奥兰", "奥兰群岛"] }, "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese. The ＝ (or ・) and 県 are
// optional.
addNames(FINLAND, Object.fromEntries(Object.entries({
  uusimaa: "ウーシマー", "southwest-finland": "ヴァルシナイス＝スオミ", satakunta: "サタクンタ",
  "kanta-hame": "カンタ＝ハメ", pirkanmaa: "ピルカンマー", "paijat-hame": "パイヤト＝ハメ",
  kymenlaakso: "キュメンラークソ", "south-karelia": "南カルヤラ", "south-savo": "南サヴォ", "north-savo": "北サヴォ",
  "north-karelia": "北カルヤラ", "central-finland": "中央スオミ", "south-ostrobothnia": "南ポフヤンマー",
  ostrobothnia: "ポフヤンマー", "central-ostrobothnia": "中央ポフヤンマー", "north-ostrobothnia": "北ポフヤンマー",
  kainuu: "カイヌー", lapland: "ラッピ",
}).map(([id, n]) => {
  const forms = [...new Set([n, n.replace("＝", "・"), n.replace("＝", "")])];
  return [id, [forms[0] + "県", ...forms, ...forms.slice(1).map((f) => f + "県")]];
})), "ja");
addNames(FINLAND, { aland: ["オーランド諸島", "オーランド"] }, "ja");
