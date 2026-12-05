// Sweden's 21 län (counties), keyed by the ids in map.js. First name is the one shown; all are
// accepted as answers, the Swedish ones always (Skåne län, Västra Götalands län), and "... County".
const SWEDEN = {
  stockholm: ["Stockholm", "Stockholms län"],
  uppsala: ["Uppsala", "Uppsala län"],
  sodermanland: ["Södermanland", "Södermanlands län", "Sörmland"],
  ostergotland: ["Östergötland", "Östergötlands län"],
  jonkoping: ["Jönköping", "Jönköpings län"],
  kronoberg: ["Kronoberg", "Kronobergs län"],
  kalmar: ["Kalmar", "Kalmar län"],
  gotland: ["Gotland", "Gotlands län"],
  blekinge: ["Blekinge", "Blekinge län"],
  skane: ["Skåne", "Skåne län", "Scania"],
  halland: ["Halland", "Hallands län"],
  "vastra-gotaland": ["Västra Götaland", "Västra Götalands län"],
  varmland: ["Värmland", "Värmlands län"],
  orebro: ["Örebro", "Örebro län"],
  vastmanland: ["Västmanland", "Västmanlands län"],
  dalarna: ["Dalarna", "Dalarnas län", "Dalecarlia"],
  gavleborg: ["Gävleborg", "Gävleborgs län"],
  vasternorrland: ["Västernorrland", "Västernorrlands län"],
  jamtland: ["Jämtland", "Jämtlands län"],
  vasterbotten: ["Västerbotten", "Västerbottens län"],
  norrbotten: ["Norrbotten", "Norrbottens län"],
};
for (const names of Object.values(SWEDEN)) names.push(names[0] + " County");
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish. The Danish
// word for a län is len.
addNames(SWEDEN, Object.fromEntries(Object.entries(SWEDEN).map(([id, n]) =>
  [id, [n[0], n[1].replace(/ län$/, " len")]])));
// Chinese names: shown first in Chinese, accepted only in Chinese. 省 (län) is optional.
addNames(SWEDEN, Object.fromEntries(Object.entries({
  stockholm: ["斯德哥尔摩"], uppsala: ["乌普萨拉"], sodermanland: ["南曼兰"], ostergotland: ["东约特兰"],
  jonkoping: ["延雪平"], kronoberg: ["克鲁努贝里"], kalmar: ["卡尔马"], gotland: ["哥得兰", "哥特兰"],
  blekinge: ["布莱金厄"], skane: ["斯科讷", "斯堪尼亚"], halland: ["哈兰"],
  "vastra-gotaland": ["西约塔兰", "西约特兰"], varmland: ["韦姆兰"], orebro: ["厄勒布鲁"],
  vastmanland: ["西曼兰"], dalarna: ["达拉纳"], gavleborg: ["耶夫勒堡"], vasternorrland: ["西诺尔兰"],
  jamtland: ["耶姆特兰"], vasterbotten: ["西博滕"], norrbotten: ["北博滕"],
}).map(([id, ns]) => [id, [ns[0] + "省", ...ns, ...ns.slice(1).map((n) => n + "省")]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese. The ・ and 県 are optional.
addNames(SWEDEN, Object.fromEntries(Object.entries({
  stockholm: ["ストックホルム"], uppsala: ["ウプサラ"], sodermanland: ["セーデルマンランド"],
  ostergotland: ["エステルイェトランド", "エステルイェートランド"], jonkoping: ["ヨンショーピング"],
  kronoberg: ["クロノベリ"], kalmar: ["カルマル"], gotland: ["ゴットランド"], blekinge: ["ブレーキンゲ"],
  skane: ["スコーネ"], halland: ["ハッランド", "ハランド"],
  "vastra-gotaland": ["ヴェストラ・イェータランド", "ヴェストラ・ヨータランド"], varmland: ["ヴェルムランド"],
  orebro: ["エレブルー"], vastmanland: ["ヴェストマンランド"], dalarna: ["ダーラナ"],
  gavleborg: ["イェヴレボリ"], vasternorrland: ["ヴェステルノルランド", "ヴェステルノールランド"],
  jamtland: ["イェムトランド"], vasterbotten: ["ヴェステルボッテン"], norrbotten: ["ノルボッテン", "ノールボッテン"],
}).map(([id, ns]) => {
  const forms = [...new Set(ns.flatMap((n) => [n, n.replace("・", "")]))];
  return [id, [forms[0] + "県", ...forms, ...forms.slice(1).map((f) => f + "県")]];
})), "ja");
