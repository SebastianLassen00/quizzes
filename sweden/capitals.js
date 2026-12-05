// The capitals (residensstäder, where the county administration sits) of the län in
// sweden/names.js, by the same ids. First name is the one shown; all are accepted as answers, the
// Swedish ones always (Göteborg).
const SWEDEN_CAPITALS = {
  stockholm: ["Stockholm"], uppsala: ["Uppsala"], sodermanland: ["Nyköping"], ostergotland: ["Linköping"],
  jonkoping: ["Jönköping"], kronoberg: ["Växjö"], kalmar: ["Kalmar"], gotland: ["Visby"],
  blekinge: ["Karlskrona"], skane: ["Malmö"], halland: ["Halmstad"],
  "vastra-gotaland": ["Gothenburg", "Göteborg", "Goteborg"], varmland: ["Karlstad"], orebro: ["Örebro"],
  vastmanland: ["Västerås"], dalarna: ["Falun"], gavleborg: ["Gävle"], vasternorrland: ["Härnösand"],
  jamtland: ["Östersund"], vasterbotten: ["Umeå"], norrbotten: ["Luleå"],
};
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(SWEDEN_CAPITALS, { skane: ["Malmø", "Malmö"], "vastra-gotaland": "Göteborg" });
// Chinese names: shown first in Chinese, accepted only in Chinese. 市 (city) is optional.
addNames(SWEDEN_CAPITALS, Object.fromEntries(Object.entries({
  stockholm: "斯德哥尔摩", uppsala: "乌普萨拉", sodermanland: "尼雪平", ostergotland: "林雪平",
  jonkoping: "延雪平", kronoberg: "韦克舍", kalmar: "卡尔马", gotland: "维斯比", blekinge: "卡尔斯克鲁纳",
  skane: "马尔默", halland: "哈尔姆斯塔德", "vastra-gotaland": "哥德堡", varmland: "卡尔斯塔德",
  orebro: "厄勒布鲁", vastmanland: "韦斯特罗斯", dalarna: "法伦", gavleborg: "耶夫勒",
  vasternorrland: "海讷桑德", jamtland: "厄斯特松德", vasterbotten: "于默奥", norrbotten: "吕勒奥",
}).map(([id, n]) => [id, [n, n + "市"]])), "zh");
// Japanese names: shown first in Japanese, accepted only in Japanese.
addNames(SWEDEN_CAPITALS, {
  stockholm: "ストックホルム", uppsala: "ウプサラ", sodermanland: "ニーショーピング",
  ostergotland: ["リンシェーピング", "リンショーピング"], jonkoping: "ヨンショーピング", kronoberg: "ヴェクショー",
  kalmar: "カルマル", gotland: ["ヴィスビー", "ヴィスビュー"], blekinge: "カールスクルーナ", skane: "マルメ",
  halland: "ハルムスタッド", "vastra-gotaland": "ヨーテボリ", varmland: "カールスタード", orebro: "エレブルー",
  vastmanland: "ヴェステロース", dalarna: "ファールン", gavleborg: "イェヴレ", vasternorrland: "ヘルノサンド",
  jamtland: "エステルスンド", vasterbotten: "ウメオ", norrbotten: "ルレオ",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic (only places with a name in common Arabic use; the rest show their English one).
addNames(SWEDEN_CAPITALS, {
  stockholm: "ستوكهولم", uppsala: "أوبسالا", skane: "مالمو",
  "vastra-gotaland": ["غوتنبرغ", "يوتيبوري"],
}, "ar");
