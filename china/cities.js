// The ten largest cities of China, largest first. First name is the one shown; all are accepted,
// and the Chinese names count in every language (they are the cities' own).
// Population: the 2020 census (第七次全国人口普查), urban population: the city's built-up urban
// districts, not the whole area it governs (Chongqing governs a province-sized area of 32 million).
// Figures as listed by citypopulation.de (China: Provinces and Major Cities) and English Wikipedia's
// List of cities in China by population. Hangzhou (9,236,032) is just out.
const CHINA_CITIES = {
  shanghai: ["Shanghai"],
  beijing: ["Beijing", "Peking"],
  shenzhen: ["Shenzhen"],
  guangzhou: ["Guangzhou", "Canton"],
  chengdu: ["Chengdu"],
  tianjin: ["Tianjin", "Tientsin"],
  wuhan: ["Wuhan"],
  dongguan: ["Dongguan"],
  chongqing: ["Chongqing", "Chungking"],
  xian: ["Xi'an", "Xian"],
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const CHINA_CITY_DETAIL = {
  chongqing: t("its urban area only: the whole municipality has about 32 million",
    "kun byområdet: hele storbyen har omkring 32 millioner",
    "仅城区：整个直辖市约有3200万人", "市街地のみ：直轄市全体では約3200万人", "منطقتها الحضرية فقط: البلدية كلها نحو 32 مليونًا"),
};
const CHINA_CITY_POP = {
  shanghai: 21909814, beijing: 18960744, shenzhen: 17444609, guangzhou: 16096724, chengdu: 13568357,
  tianjin: 11052404, wuhan: 10494879, dongguan: 9644871, chongqing: 9580819, xian: 9392938,
};
// Chinese names, the places' own (see shared/lang.js): shown first in Chinese, accepted in every
// language. "市" (city) after a name is optional.
addNames(CHINA_CITIES, {
  shanghai: ["上海", "上海市"], beijing: ["北京", "北京市"], shenzhen: ["深圳", "深圳市"],
  guangzhou: ["广州", "广州市", "廣州"], chengdu: ["成都", "成都市"], tianjin: ["天津", "天津市"],
  wuhan: ["武汉", "武汉市", "武漢"], dongguan: ["东莞", "东莞市", "東莞"],
  chongqing: ["重庆", "重庆市", "重慶"], xian: ["西安", "西安市"],
}, "zh", true);
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(CHINA_CITIES, { guangzhou: ["Guangzhou", "Kanton"] });
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(CHINA_CITIES, {
  shanghai: ["上海", "シャンハイ"], beijing: ["北京", "ペキン"], shenzhen: ["深圳", "シンセン"],
  guangzhou: ["広州", "コワンチョウ"], chengdu: ["成都", "チェンドゥ"], tianjin: ["天津", "テンシン"],
  wuhan: ["武漢", "ウーハン", "ぶかん"], dongguan: ["東莞", "トンコワン"], chongqing: ["重慶", "チョンチン"],
  xian: ["西安", "シーアン"],
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(CHINA_CITIES, {
  shanghai: "شانغهاي", beijing: "بكين", shenzhen: "شنتشن", guangzhou: "قوانغتشو", chengdu: "تشنغدو",
  tianjin: "تيانجين", wuhan: "ووهان", dongguan: "دونغقوان", chongqing: "تشونغتشينغ", xian: "شيآن",
}, "ar");
