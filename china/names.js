// China's 34 provincial-level divisions (22 provinces, 5 autonomous regions, 4 municipalities,
// 2 special administrative regions, and Taiwan, claimed by the PRC as a province but governed
// separately), keyed by the ids in map.js. First name is the one shown; all are accepted as
// answers. No type labels ("Autonomous Region", "Municipality") needed, nor tone marks. Shanxi
// and Shaanxi are two provinces: each spelling counts only for its own (quiz-core never takes a
// typo that is another answer).
const CHINA = {
  anhui: ["Anhui"], beijing: ["Beijing", "Peking"], chongqing: ["Chongqing", "Chungking"],
  fujian: ["Fujian", "Fukien"], gansu: ["Gansu", "Kansu"], guangdong: ["Guangdong", "Kwangtung"],
  guangxi: ["Guangxi", "Guangxi Zhuang", "Kwangsi"], guizhou: ["Guizhou", "Kweichow"],
  hainan: ["Hainan"], hebei: ["Hebei"], heilongjiang: ["Heilongjiang"], henan: ["Henan"],
  hongkong: ["Hong Kong", "Xianggang"], hubei: ["Hubei"], hunan: ["Hunan"],
  innermongolia: ["Inner Mongolia", "Nei Mongol", "Nei Menggu"], jiangsu: ["Jiangsu"],
  jiangxi: ["Jiangxi"], jilin: ["Jilin"], liaoning: ["Liaoning"], macau: ["Macau", "Macao", "Aomen"],
  ningxia: ["Ningxia", "Ningxia Hui"], qinghai: ["Qinghai"], shaanxi: ["Shaanxi"],
  shandong: ["Shandong", "Shantung"], shanghai: ["Shanghai"], shanxi: ["Shanxi"],
  sichuan: ["Sichuan", "Szechuan", "Szechwan"], taiwan: ["Taiwan"], tianjin: ["Tianjin", "Tientsin"],
  tibet: ["Tibet", "Xizang"], xinjiang: ["Xinjiang", "Xinjiang Uyghur", "Xinjiang Uygur", "Sinkiang"],
  yunnan: ["Yunnan"], zhejiang: ["Zhejiang", "Chekiang"],
};
// Chinese names, the places' own (see shared/lang.js): shown first in Chinese, accepted in every
// language. Simplified
// characters, plus traditional ones where they differ (Hong Kong, Macau and Taiwan write those).
addNames(CHINA, {
  anhui: "安徽", beijing: "北京", chongqing: ["重庆", "重慶"], fujian: "福建", gansu: ["甘肃", "甘肅"],
  guangdong: ["广东", "廣東"], guangxi: ["广西", "廣西"], guizhou: ["贵州", "貴州"], hainan: "海南", hebei: "河北",
  heilongjiang: ["黑龙江", "黑龍江"], henan: "河南", hongkong: "香港", hubei: "湖北", hunan: "湖南",
  innermongolia: "内蒙古", jiangsu: ["江苏", "江蘇"], jiangxi: "江西", jilin: "吉林", liaoning: ["辽宁", "遼寧"],
  macau: ["澳门", "澳門"], ningxia: ["宁夏", "寧夏"], qinghai: "青海", shaanxi: ["陕西", "陝西"], shandong: ["山东", "山東"],
  shanghai: "上海", shanxi: "山西", sichuan: "四川", taiwan: ["台湾", "臺灣", "台灣"], tianjin: "天津",
  tibet: "西藏", xinjiang: "新疆", yunnan: ["云南", "雲南"], zhejiang: "浙江",
}, "zh", true);
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(CHINA, { innermongolia: "Indre Mongoliet", hongkong: "Hongkong", macau: "Macao" });
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(CHINA, {
  anhui: "安徽", beijing: ["北京", "ペキン"], chongqing: "重慶", fujian: "福建", gansu: "甘粛",
  guangdong: "広東", guangxi: "広西", guizhou: "貴州", hainan: "海南", hebei: "河北",
  heilongjiang: "黒竜江", henan: "河南", hongkong: ["香港", "ホンコン"], hubei: "湖北", hunan: "湖南",
  innermongolia: ["内モンゴル", "内蒙古"], jiangsu: "江蘇", jiangxi: "江西", jilin: "吉林",
  liaoning: "遼寧", macau: ["マカオ", "澳門"], ningxia: "寧夏", qinghai: "青海", shaanxi: "陝西",
  shandong: "山東", shanghai: ["上海", "シャンハイ"], shanxi: "山西", sichuan: "四川", taiwan: "台湾",
  tianjin: "天津", tibet: ["チベット", "西蔵"], xinjiang: "新疆", yunnan: "雲南", zhejiang: "浙江",
}, "ja");
// The type after a Chinese or Japanese name is optional too: 四川省, 北京市, 西藏自治区, 香港特别行政区.
{
  const type = (id) => ({ beijing: "市", tianjin: "市", shanghai: "市", chongqing: "市", hongkong: "特别行政区",
    macau: "特别行政区", innermongolia: "自治区", guangxi: "自治区", tibet: "自治区", ningxia: "自治区",
    xinjiang: "自治区", taiwan: "" })[id] ?? "省";
  for (const id in CHINA) if (type(id)) CHINA[id].push(...CHINA[id].filter((n) => /^\p{Script=Han}+$/u.test(n)).map((n) => n + type(id)));
}
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(CHINA, {
  anhui: "آنهوي", beijing: "بكين", chongqing: "تشونغتشينغ", fujian: "فوجيان", gansu: "قانسو",
  guangdong: "قوانغدونغ", guangxi: "قوانغشي", guizhou: "قويتشو", hainan: "هاينان", hebei: "خبي",
  heilongjiang: "هيلونغجيانغ", henan: "خنان", hongkong: "هونغ كونغ", hubei: "هوبي", hunan: "هونان",
  innermongolia: "منغوليا الداخلية", jiangsu: "جيانغسو", jiangxi: "جيانغشي", jilin: "جيلين",
  liaoning: "لياونينغ", macau: "ماكاو", ningxia: "نينغشيا", qinghai: "تشينغهاي", shaanxi: "شنشي",
  shandong: "شاندونغ", shanghai: "شانغهاي", shanxi: "شانشي", sichuan: "سيتشوان", taiwan: "تايوان",
  tianjin: "تيانجين", tibet: "التبت", xinjiang: "شينجيانغ", yunnan: "يونان", zhejiang: "تشجيانغ",
}, "ar");
