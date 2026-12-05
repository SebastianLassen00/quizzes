// The ten largest cities of Sweden, largest first. First name is the one shown; all are accepted,
// the Swedish ones always (Göteborg). A city is the municipality (kommun): Statistics Sweden's
// urban areas (tätorter) join suburbs such as Upplands Väsby and Sollentuna into one.
// Population: Statistics Sweden (SCB), 31 December 2025, table BefolkningCKM.
const SWEDEN_CITIES = {
  stockholm: ["Stockholm"],
  gothenburg: ["Gothenburg", "Göteborg", "Goteborg"],
  malmo: ["Malmö"],
  uppsala: ["Uppsala"],
  linkoping: ["Linköping"],
  vasteras: ["Västerås"],
  orebro: ["Örebro"],
  helsingborg: ["Helsingborg"],
  jonkoping: ["Jönköping"],
  norrkoping: ["Norrköping"],
};
const SWEDEN_CITY_POP = {
  stockholm: 999239, gothenburg: 613278, malmo: 367924, uppsala: 249726, linkoping: 168714,
  vasteras: 161240, orebro: 160687, helsingborg: 152776, jonkoping: 148152, norrkoping: 144904,
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(SWEDEN_CITIES, { gothenburg: "Göteborg", malmo: ["Malmø", "Malmö"] });
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(SWEDEN_CITIES, Object.fromEntries(Object.entries({
  stockholm: "斯德哥尔摩", gothenburg: "哥德堡", malmo: "马尔默", uppsala: "乌普萨拉", linkoping: "林雪平",
  vasteras: "韦斯特罗斯", orebro: "厄勒布鲁", helsingborg: "赫尔辛堡", jonkoping: "延雪平", norrkoping: "北雪平",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(SWEDEN_CITIES, {
  stockholm: "ストックホルム", gothenburg: "ヨーテボリ", malmo: "マルメ", uppsala: "ウプサラ",
  linkoping: ["リンシェーピング", "リンショーピング"], vasteras: "ヴェステロース", orebro: "エレブルー",
  helsingborg: ["ヘルシンボリ", "ヘルシングボリ"], jonkoping: "ヨンショーピング", norrkoping: "ノルショーピング",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(SWEDEN_CITIES, {
  stockholm: "ستوكهولم", gothenburg: ["غوتنبرغ", "يوتيبوري"], malmo: "مالمو", uppsala: "أوبسالا",
}, "ar");
