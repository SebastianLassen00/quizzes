// The capitals of the divisions in china/names.js, by the same ids. First name is the one shown;
// all are accepted as answers. The four municipalities and two SARs are cities themselves, so
// their own name is the answer. Taiwan's is Taipei (also what the PRC names for its claimed province).
const CHINA_CAPITALS = {
  anhui: ["Hefei"], beijing: ["Beijing", "Peking"], chongqing: ["Chongqing", "Chungking"],
  fujian: ["Fuzhou", "Foochow"], gansu: ["Lanzhou"], guangdong: ["Guangzhou", "Canton"],
  guangxi: ["Nanning"], guizhou: ["Guiyang"], hainan: ["Haikou"], hebei: ["Shijiazhuang"],
  heilongjiang: ["Harbin"], henan: ["Zhengzhou"], hongkong: ["Hong Kong", "Victoria", "Central"],
  hubei: ["Wuhan"], hunan: ["Changsha"], innermongolia: ["Hohhot", "Huhhot", "Huhehaote"],
  jiangsu: ["Nanjing", "Nanking"], jiangxi: ["Nanchang"], jilin: ["Changchun"],
  liaoning: ["Shenyang", "Mukden"], macau: ["Macau", "Macao"], ningxia: ["Yinchuan"],
  qinghai: ["Xining"], shaanxi: ["Xi'an", "Xian"], shandong: ["Jinan"], shanghai: ["Shanghai"],
  shanxi: ["Taiyuan"], sichuan: ["Chengdu"], taiwan: ["Taipei"], tianjin: ["Tianjin", "Tientsin"],
  tibet: ["Lhasa"], xinjiang: ["Ürümqi", "Urumqi", "Urumchi"], yunnan: ["Kunming"],
  zhejiang: ["Hangzhou"],
};
// Chinese names, the places' own (see shared/lang.js): shown first in Chinese, accepted in every
// language.
addNames(CHINA_CAPITALS, {
  anhui: "合肥", beijing: "北京", chongqing: ["重庆", "重慶"], fujian: "福州", gansu: ["兰州", "蘭州"],
  guangdong: ["广州", "廣州"], guangxi: ["南宁", "南寧"], guizhou: ["贵阳", "貴陽"], hainan: "海口",
  hebei: ["石家庄", "石家莊"], heilongjiang: ["哈尔滨", "哈爾濱"], henan: ["郑州", "鄭州"], hongkong: "香港",
  hubei: ["武汉", "武漢"], hunan: ["长沙", "長沙"], innermongolia: "呼和浩特", jiangsu: "南京", jiangxi: "南昌",
  jilin: ["长春", "長春"], liaoning: ["沈阳", "瀋陽"], macau: ["澳门", "澳門"], ningxia: ["银川", "銀川"], qinghai: ["西宁", "西寧"],
  shaanxi: "西安", shandong: ["济南", "濟南"], shanghai: "上海", shanxi: "太原", sichuan: "成都",
  taiwan: ["台北", "臺北"], tianjin: "天津", tibet: ["拉萨", "拉薩"], xinjiang: ["乌鲁木齐", "烏魯木齊"],
  yunnan: "昆明", zhejiang: "杭州",
}, "zh", true);
// Danish names (see shared/lang.js): shown first in Danish, accepted only in Danish.
addNames(CHINA_CAPITALS, { guangdong: ["Guangzhou", "Kanton"], hongkong: "Hongkong", macau: "Macao" });
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(CHINA_CAPITALS, {
  anhui: "合肥", beijing: ["北京", "ペキン"], chongqing: "重慶", fujian: "福州", gansu: "蘭州",
  guangdong: "広州", guangxi: "南寧", guizhou: "貴陽", hainan: "海口", hebei: "石家荘",
  heilongjiang: ["ハルビン", "哈爾浜"], henan: "鄭州", hongkong: ["香港", "ホンコン"], hubei: "武漢",
  hunan: "長沙", innermongolia: ["フフホト", "呼和浩特"], jiangsu: "南京", jiangxi: "南昌", jilin: "長春",
  liaoning: "瀋陽", macau: ["マカオ", "澳門"], ningxia: "銀川", qinghai: "西寧", shaanxi: "西安",
  shandong: "済南", shanghai: ["上海", "シャンハイ"], shanxi: "太原", sichuan: "成都",
  taiwan: ["台北", "タイペイ"], tianjin: "天津", tibet: ["ラサ", "拉薩"], xinjiang: "ウルムチ",
  yunnan: "昆明", zhejiang: "杭州",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(CHINA_CAPITALS, {
  anhui: "خفي", beijing: "بكين", chongqing: "تشونغتشينغ", fujian: "فوتشو", gansu: "لانتشو",
  guangdong: "قوانغتشو", guangxi: "نانينغ", guizhou: "قوييانغ", hainan: "هايكو",
  hebei: "شيجياتشوانغ", heilongjiang: "هاربين", henan: "تشنغتشو", hongkong: "هونغ كونغ",
  hubei: "ووهان", hunan: "تشانغشا", innermongolia: "هوهوت", jiangsu: "نانجينغ", jiangxi: "نانتشانغ",
  jilin: "تشانغتشون", liaoning: "شنيانغ", macau: "ماكاو", ningxia: "ينتشوان", qinghai: "شينينغ",
  shaanxi: "شيآن", shandong: "جينان", shanghai: "شانغهاي", shanxi: "تاييوان", sichuan: "تشنغدو",
  taiwan: "تايبيه", tianjin: "تيانجين", tibet: "لاسا", xinjiang: "أورومتشي", yunnan: "كونمينغ",
  zhejiang: "هانغتشو",
}, "ar");
