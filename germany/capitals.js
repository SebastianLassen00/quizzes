// The capitals of the Länder in germany/names.js, by the same ids. First name is the one shown;
// all are accepted as answers, the German ones always (München, Hannover). Berlin, Hamburg and
// Bremen are city-states: their own capitals.
const GERMANY_CAPITALS = {
  "baden-wurttemberg": ["Stuttgart"], bavaria: ["Munich", "München", "Muenchen"], berlin: ["Berlin"],
  brandenburg: ["Potsdam"], bremen: ["Bremen"], hamburg: ["Hamburg"], hesse: ["Wiesbaden"],
  "mecklenburg-vorpommern": ["Schwerin"], "lower-saxony": ["Hanover", "Hannover"],
  "north-rhine-westphalia": ["Düsseldorf", "Dusseldorf", "Duesseldorf"], "rhineland-palatinate": ["Mainz"],
  saarland: ["Saarbrücken", "Saarbrucken", "Saarbruecken"], saxony: ["Dresden"],
  "saxony-anhalt": ["Magdeburg"], "schleswig-holstein": ["Kiel"], thuringia: ["Erfurt"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(GERMANY_CAPITALS, { bavaria: "München", "lower-saxony": "Hannover", hamburg: ["Hamborg", "Hamburg"] });
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(GERMANY_CAPITALS, Object.fromEntries(Object.entries({
  "baden-wurttemberg": "斯图加特", bavaria: "慕尼黑", berlin: "柏林", brandenburg: "波茨坦", bremen: "不来梅",
  hamburg: "汉堡", hesse: "威斯巴登", "mecklenburg-vorpommern": "什未林", "lower-saxony": "汉诺威",
  "north-rhine-westphalia": "杜塞尔多夫", "rhineland-palatinate": "美因茨", saarland: "萨尔布吕肯",
  saxony: "德累斯顿", "saxony-anhalt": "马格德堡", "schleswig-holstein": "基尔", thuringia: "爱尔福特",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(GERMANY_CAPITALS, {
  "baden-wurttemberg": "シュトゥットガルト", bavaria: "ミュンヘン", berlin: "ベルリン", brandenburg: "ポツダム",
  bremen: "ブレーメン", hamburg: "ハンブルク", hesse: "ヴィースバーデン", "mecklenburg-vorpommern": "シュヴェリーン",
  "lower-saxony": "ハノーファー", "north-rhine-westphalia": "デュッセルドルフ", "rhineland-palatinate": "マインツ",
  saarland: "ザールブリュッケン", saxony: "ドレスデン", "saxony-anhalt": "マクデブルク",
  "schleswig-holstein": "キール", thuringia: "エアフルト",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(GERMANY_CAPITALS, {
  "baden-wurttemberg": "شتوتغارت", bavaria: ["ميونخ", "ميونيخ"], berlin: "برلين",
  brandenburg: "بوتسدام", bremen: "بريمن", hamburg: "هامبورغ", hesse: "فيسبادن",
  "mecklenburg-vorpommern": "شفيرين", "lower-saxony": "هانوفر", "north-rhine-westphalia": "دوسلدورف",
  "rhineland-palatinate": "ماينتس", saarland: "زاربروكن", saxony: "دريسدن",
  "saxony-anhalt": "ماغدبورغ", "schleswig-holstein": "كيل", thuringia: "إرفورت",
}, "ar");
