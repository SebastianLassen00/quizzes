// The capitals of the states in usa/names.js, by the same ids. First name is the one shown; all
// are accepted as answers.
const USA_CAPITALS = {
  alabama: ["Montgomery"], alaska: ["Juneau"], arizona: ["Phoenix"], arkansas: ["Little Rock"],
  california: ["Sacramento"], colorado: ["Denver"], connecticut: ["Hartford"], delaware: ["Dover"],
  florida: ["Tallahassee"], georgia: ["Atlanta"], hawaii: ["Honolulu"], idaho: ["Boise"],
  illinois: ["Springfield"], indiana: ["Indianapolis"], iowa: ["Des Moines"], kansas: ["Topeka"],
  kentucky: ["Frankfort"], louisiana: ["Baton Rouge"], maine: ["Augusta"], maryland: ["Annapolis"],
  massachusetts: ["Boston"], michigan: ["Lansing"], minnesota: ["Saint Paul", "St Paul"],
  mississippi: ["Jackson"], missouri: ["Jefferson City"], montana: ["Helena"], nebraska: ["Lincoln"],
  nevada: ["Carson City"], newhampshire: ["Concord"], newjersey: ["Trenton"],
  newmexico: ["Santa Fe"], newyork: ["Albany"], northcarolina: ["Raleigh"],
  northdakota: ["Bismarck"], ohio: ["Columbus"], oklahoma: ["Oklahoma City"], oregon: ["Salem"],
  pennsylvania: ["Harrisburg"], rhodeisland: ["Providence"], southcarolina: ["Columbia"],
  southdakota: ["Pierre"], tennessee: ["Nashville"], texas: ["Austin"], utah: ["Salt Lake City"],
  vermont: ["Montpelier"], virginia: ["Richmond"], washington: ["Olympia"],
  westvirginia: ["Charleston"], wisconsin: ["Madison"], wyoming: ["Cheyenne"],
};
// Chinese names (see shared/lang.js): shown first in Chinese, accepted only in Chinese.
addNames(USA_CAPITALS, {
  alabama: "蒙哥马利", alaska: "朱诺", arizona: ["菲尼克斯", "凤凰城"], arkansas: "小石城", california: "萨克拉门托",
  colorado: "丹佛", connecticut: "哈特福德", delaware: "多佛", florida: "塔拉哈西", georgia: "亚特兰大",
  hawaii: ["檀香山", "火奴鲁鲁"], idaho: "博伊西", illinois: "斯普林菲尔德", indiana: "印第安纳波利斯", iowa: "得梅因",
  kansas: "托皮卡", kentucky: "法兰克福", louisiana: "巴吞鲁日", maine: "奥古斯塔", maryland: "安纳波利斯",
  massachusetts: "波士顿", michigan: "兰辛", minnesota: "圣保罗", mississippi: "杰克逊", missouri: "杰斐逊城",
  montana: "海伦娜", nebraska: "林肯", nevada: "卡森城", newhampshire: "康科德", newjersey: "特伦顿",
  newmexico: "圣菲", newyork: "奥尔巴尼", northcarolina: "罗利", northdakota: "俾斯麦", ohio: "哥伦布",
  oklahoma: "俄克拉何马城", oregon: "塞勒姆", pennsylvania: "哈里斯堡", rhodeisland: "普罗维登斯",
  southcarolina: "哥伦比亚", southdakota: "皮尔", tennessee: "纳什维尔", texas: "奥斯汀", utah: "盐湖城",
  vermont: "蒙彼利埃", virginia: "里士满", washington: "奥林匹亚", westvirginia: "查尔斯顿", wisconsin: "麦迪逊",
  wyoming: "夏延",
}, "zh");
// Japanese names (see shared/lang.js): shown first in Japanese, accepted only in Japanese.
addNames(USA_CAPITALS, {
  alabama: "モンゴメリー", alaska: "ジュノー", arizona: "フェニックス", arkansas: "リトルロック",
  california: "サクラメント", colorado: "デンバー", connecticut: "ハートフォード", delaware: "ドーバー",
  florida: "タラハシー", georgia: "アトランタ", hawaii: "ホノルル", idaho: "ボイシ",
  illinois: "スプリングフィールド", indiana: "インディアナポリス", iowa: "デモイン", kansas: "トピカ",
  kentucky: "フランクフォート", louisiana: "バトンルージュ", maine: "オーガスタ", maryland: "アナポリス",
  massachusetts: "ボストン", michigan: "ランシング", minnesota: "セントポール", mississippi: "ジャクソン",
  missouri: "ジェファーソンシティ", montana: "ヘレナ", nebraska: "リンカーン", nevada: "カーソンシティ",
  newhampshire: "コンコード", newjersey: "トレントン", newmexico: "サンタフェ",
  newyork: ["オールバニ", "オルバニー"], northcarolina: "ローリー", northdakota: "ビスマーク", ohio: "コロンバス",
  oklahoma: "オクラホマシティ", oregon: "セーラム", pennsylvania: "ハリスバーグ", rhodeisland: "プロビデンス",
  southcarolina: "コロンビア", southdakota: "ピア", tennessee: "ナッシュビル", texas: "オースティン",
  utah: "ソルトレイクシティ", vermont: "モントピリア", virginia: "リッチモンド", washington: "オリンピア",
  westvirginia: "チャールストン", wisconsin: "マディソン", wyoming: "シャイアン",
}, "ja");
// Arabic names (see shared/lang.js): shown first in Arabic, accepted only in Arabic.
addNames(USA_CAPITALS, {
  arizona: "فينيكس", california: "ساكرامنتو", colorado: "دنفر", georgia: "أتلانتا",
  hawaii: "هونولولو", indiana: "إنديانابوليس", massachusetts: "بوسطن", ohio: "كولومبوس",
  tennessee: "ناشفيل", texas: "أوستن", utah: "سولت ليك سيتي", minnesota: "سانت بول",
  louisiana: "باتون روج", oklahoma: "أوكلاهوما سيتي", virginia: "ريتشموند", wisconsin: "ماديسون",
}, "ar");
