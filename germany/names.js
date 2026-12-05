// Germany's 16 Länder (states), keyed by the ids in map.js. First name is the one shown; all are
// accepted as answers, the German ones always (Bayern, Nordrhein-Westfalen).
const GERMANY = {
  "baden-wurttemberg": ["Baden-Württemberg", "Baden-Wurttemberg", "Baden-Wuerttemberg"],
  bavaria: ["Bavaria", "Bayern"],
  berlin: ["Berlin"],
  brandenburg: ["Brandenburg"],
  bremen: ["Bremen"],
  hamburg: ["Hamburg"],
  hesse: ["Hesse", "Hessen"],
  "mecklenburg-vorpommern": ["Mecklenburg-Vorpommern", "Mecklenburg-Western Pomerania", "Mecklenburg-West Pomerania", "Mecklenburg"],
  "lower-saxony": ["Lower Saxony", "Niedersachsen"],
  "north-rhine-westphalia": ["North Rhine-Westphalia", "Nordrhein-Westfalen", "NRW"],
  "rhineland-palatinate": ["Rhineland-Palatinate", "Rheinland-Pfalz"],
  saarland: ["Saarland", "Saar"],
  saxony: ["Saxony", "Sachsen"],
  "saxony-anhalt": ["Saxony-Anhalt", "Sachsen-Anhalt"],
  "schleswig-holstein": ["Schleswig-Holstein"],
  thuringia: ["Thuringia", "Thüringen"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(GERMANY, {
  bavaria: "Bayern", hamburg: ["Hamborg", "Hamburg"], hesse: "Hessen",
  "lower-saxony": ["Niedersachsen", "Nedersaksen"], "north-rhine-westphalia": "Nordrhein-Westfalen",
  "rhineland-palatinate": "Rheinland-Pfalz", saxony: ["Sachsen", "Saksen"],
  "saxony-anhalt": ["Sachsen-Anhalt", "Saksen-Anhalt"], "schleswig-holstein": ["Slesvig-Holsten", "Schleswig-Holstein"],
  thuringia: "Thüringen",
});
// Chinese names: shown first in Chinese, accepted only in Chinese. The hyphen and 州 (state) are
// optional.
addNames(GERMANY, {
  "baden-wurttemberg": ["巴登-符腾堡", "巴登符腾堡", "巴登-符腾堡州", "巴登符腾堡州"],
  bavaria: ["巴伐利亚", "巴伐利亚州"], berlin: ["柏林", "柏林州"], brandenburg: ["勃兰登堡", "勃兰登堡州"],
  bremen: ["不来梅", "不来梅州"], hamburg: ["汉堡", "汉堡州"], hesse: ["黑森", "黑森州"],
  "mecklenburg-vorpommern": ["梅克伦堡-前波美拉尼亚", "梅克伦堡前波美拉尼亚", "梅克伦堡-前波美拉尼亚州", "梅克伦堡前波美拉尼亚州"],
  "lower-saxony": ["下萨克森", "下萨克森州"],
  "north-rhine-westphalia": ["北莱茵-威斯特法伦", "北莱茵威斯特法伦", "北莱茵-威斯特法伦州", "北莱茵威斯特法伦州"],
  "rhineland-palatinate": ["莱茵兰-普法尔茨", "莱茵兰普法尔茨", "莱茵兰-普法尔茨州", "莱茵兰普法尔茨州"],
  saarland: ["萨尔", "萨尔州", "萨尔兰"], saxony: ["萨克森", "萨克森州"],
  "saxony-anhalt": ["萨克森-安哈尔特", "萨克森安哈尔特", "萨克森-安哈尔特州", "萨克森安哈尔特州"],
  "schleswig-holstein": ["石勒苏益格-荷尔斯泰因", "石勒苏益格荷尔斯泰因", "石勒苏益格-荷尔斯泰因州", "石勒苏益格荷尔斯泰因州"],
  thuringia: ["图林根", "图林根州"],
}, "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese. The ＝ (or ・) and 州 are
// optional.
addNames(GERMANY, Object.fromEntries(Object.entries({
  "baden-wurttemberg": "バーデン＝ヴュルテンベルク", bavaria: "バイエルン", berlin: "ベルリン",
  brandenburg: "ブランデンブルク", bremen: "ブレーメン", hamburg: "ハンブルク", hesse: "ヘッセン",
  "mecklenburg-vorpommern": "メクレンブルク＝フォアポンメルン", "lower-saxony": "ニーダーザクセン",
  "north-rhine-westphalia": "ノルトライン＝ヴェストファーレン", "rhineland-palatinate": "ラインラント＝プファルツ",
  saarland: "ザールラント", saxony: "ザクセン", "saxony-anhalt": "ザクセン＝アンハルト",
  "schleswig-holstein": "シュレースヴィヒ＝ホルシュタイン", thuringia: "テューリンゲン",
}).map(([id, n]) => {
  const forms = [...new Set([n, n.replace("＝", "・"), n.replace("＝", "")])];
  return [id, [...forms, ...forms.map((f) => f + "州")]];
})), "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(GERMANY, {
  "baden-wurttemberg": "بادن-فورتمبيرغ", bavaria: "بافاريا", berlin: "برلين",
  brandenburg: "براندنبورغ", bremen: "بريمن", hamburg: "هامبورغ", hesse: "هيسن",
  "mecklenburg-vorpommern": "مكلنبورغ-فوربومرن", "lower-saxony": "ساكسونيا السفلى",
  "north-rhine-westphalia": "شمال الراين-وستفاليا", "rhineland-palatinate": "راينلاند-بفالز",
  saarland: "زارلاند", saxony: "ساكسونيا", "saxony-anhalt": "ساكسونيا-أنهالت",
  "schleswig-holstein": "شليسفيغ-هولشتاين", thuringia: "تورينغن",
}, "ar");
