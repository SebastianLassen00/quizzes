// The ten largest cities of Thailand, largest first. First name is the one shown; all are accepted,
// the Thai ones in every language. A city is a municipality citypopulation.de marks "City": the
// city municipalities (thesaban nakhon), Bangkok and Pattaya. Towns and communes (thesaban mueang
// and tambon) don't count, even where they are larger, such as Bang Pu next to Bangkok.
// Population: registered population on 31 December 2019 (Department of Provincial Administration),
// from citypopulation.de/en/thailand/cities/. Registration undercounts Bangkok most of all.
const THAILAND_CITIES = {
  bangkok: ["Bangkok", "Krung Thep", "Krung Thep Maha Nakhon", "กรุงเทพมหานคร", "กรุงเทพฯ", "กรุงเทพ"],
  nonthaburi: ["Nonthaburi", "นนทบุรี"],
  "pak-kret": ["Pak Kret", "Pakkret", "ปากเกร็ด"],
  "hat-yai": ["Hat Yai", "Hatyai", "Haad Yai", "หาดใหญ่"],
  "chaophraya-surasak": ["Chaophraya Surasak", "Chao Phraya Surasak", "เจ้าพระยาสุรศักดิ์"],
  "surat-thani": ["Surat Thani", "Suratthani", "สุราษฎร์ธานี"],
  "udon-thani": ["Udon Thani", "Udon", "Udonthani", "อุดรธานี"],
  "chiang-mai": ["Chiang Mai", "Chiangmai", "เชียงใหม่"],
  "nakhon-ratchasima": ["Nakhon Ratchasima", "Korat", "Khorat", "นครราชสีมา", "โคราช"],
  pattaya: ["Pattaya", "Phatthaya", "พัทยา", "เมืองพัทยา"],
};
const THAILAND_CITY_POP = {
  bangkok: 5666264, nonthaburi: 254375, "pak-kret": 190272, "hat-yai": 156802, "chaophraya-surasak": 143024,
  "surat-thani": 132040, "udon-thani": 130531, "chiang-mai": 127240, "nakhon-ratchasima": 126391, pattaya: 119532,
};
// More about a city, shown when its row is tapped once it's found (never before: no spoilers).
const THAILAND_CITY_DETAIL = {
  "pak-kret": t("In Nonthaburi province, north of Bangkok", "I Nonthaburi-provinsen, nord for Bangkok",
    "位于暖武里府，曼谷以北", "ノンタブリー県、バンコクの北", "في مقاطعة نونثابوري، شمال بانكوك"),
  "hat-yai": t("In Songkhla province", "I Songkhla-provinsen", "位于宋卡府", "ソンクラー県", "في مقاطعة سونغكلا"),
  "chaophraya-surasak": t("Next to Si Racha, in Chonburi province", "Ved Si Racha, i Chonburi-provinsen",
    "位于春武里府是拉差附近", "チョンブリー県シーラチャー近郊", "قرب سي راتشا، في مقاطعة تشونبوري"),
  pattaya: t("In Chonburi province", "I Chonburi-provinsen", "位于春武里府", "チョンブリー県", "في مقاطعة تشونبوري"),
};
// Chinese, Japanese and Arabic names, only where one is in use; the others show their English name.
addNames(THAILAND_CITIES, {
  bangkok: "曼谷", nonthaburi: "暖武里", "pak-kret": "北革", "hat-yai": "合艾", "surat-thani": ["素叻他尼", "素叻"],
  "udon-thani": ["乌隆他尼", "乌隆"], "chiang-mai": "清迈", "nakhon-ratchasima": ["呵叻", "那空叻差是玛"], pattaya: "芭提雅",
}, "zh");
addNames(THAILAND_CITIES, {
  bangkok: "バンコク", nonthaburi: "ノンタブリー", "pak-kret": "パークレット", "hat-yai": "ハートヤイ",
  "surat-thani": "スラートターニー", "udon-thani": "ウドーンターニー", "chiang-mai": ["チエンマイ", "チェンマイ"],
  "nakhon-ratchasima": ["ナコーンラーチャシーマー", "コラート"], pattaya: ["パタヤ", "パッタヤー"],
}, "ja");
addNames(THAILAND_CITIES, {
  bangkok: "بانكوك", "chiang-mai": ["شيانغ ماي", "تشيانغ ماي"], pattaya: "باتايا",
}, "ar");
