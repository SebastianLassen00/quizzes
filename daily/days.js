// The daily quizzes, by date: the player's own local date, so a new one starts at their midnight.
// Every player gets the same quiz that day and can play it once (QUIZ.once); a day with no entry
// shows "No quiz today". From the next day on, it's an ordinary quiz (no clock, play it as often as
// you like) at daily/?day=<date>, listed by the root page under "Daily quizzes".
// Used by daily/index.html and by the root page.
//   name     [English, Danish, Chinese, Japanese, Arabic]: what the quiz is
//   prompt   [English, Danish, Chinese, Japanese, Arabic]: the line above the input
//   load     data scripts, from the site root, that define the answers (and the map for "map")
//   answers  the name of the answers object those scripts define, e.g. "EUROPE"
//   ids      optional: only these of them are asked for (the rest of the map stays plain land)
//   game     "map" (shared/map-quiz.js) or "list" (shared/list-quiz.js)
//   clock    optional: { start, gain, loss, max? } in seconds (see quiz-core.js); max (the most
//            time you can have left) is 60 unless the day says otherwise: see dailyClock()
//   longest  optional, map: { from, to, best, proven }, the longest-route game
//            (shared/longest-route.js): the longest route you can, one neighbour of where you
//            stand at a time, never going back; best is the longest route there is (the parts in
//            between), proven when a full search showed none is longer. Load world/borders.js too.
//   route    optional, map: { from, to }, the route game (shared/route-quiz.js): get from one to
//            the other over land, one neighbouring country at a time. Load world/borders.js too. No clock: the score is how few
//            countries you need, and the wrong guesses.
//   blank    optional, map: no borders until a country is answered (see map-quiz.js)
//   version  optional: raise it when a day's quiz is changed on the day, so earlier tries of it
//            (saved under the old key, see dailyKey) don't count and everyone plays it fresh
//   lines    optional, map: lines to draw, e.g. ["equator"]
//   outlined optional, map: countries that aren't answers but are drawn with their borders, marked
//   focus    optional, map: countries to open the map on (see map-quiz.js)
//   also     optional: overview pages (their folders) that list the day once it's over, besides
//            the root page's "Daily quizzes", e.g. ["china"]; see shared/daily-links.js
// The world's names come from every region: load them all, then world/world.js (WORLD_DATA).
const WORLD_DATA = ["europe", "asia", "africa", "north-america", "south-america", "oceania"]
  .flatMap((r) => [`${r}/names.js`, `${r}/capitals.js`]).concat("world/world.js");
const EUROPE_CLOCK = {
    name: ["Name the countries of Europe", "Nævn Europas lande", "说出欧洲的国家", "ヨーロッパの国を答える", "سمِّ دول أوروبا"],
    prompt: ["Name a country in Europe, in any order.", "Nævn et land i Europa, i vilkårlig rækkefølge.", "说出一个欧洲国家，顺序不限。", "ヨーロッパの国を答えてください（順不同）。", "سمِّ دولة في أوروبا، بأي ترتيب."],
    load: ["europe/names.js", "europe/map.js"],
    answers: "EUROPE",
    game: "map",
    clock: { start: 20, gain: 10, loss: 5 },
};
const DAILY = {
  "2026-11-30": EUROPE_CLOCK,
  "2026-12-01": {
    name: ["Name the countries on the equator", "Nævn landene på ækvator", "说出赤道穿过的国家", "赤道が通る国を答える", "سمِّ الدول التي يمر بها خط الاستواء"],
    prompt: ["Name a country the equator runs through.", "Nævn et land, som ækvator går igennem.", "说出一个赤道穿过的国家。", "赤道が通る国を答えてください。", "سمِّ دولة يمر بها خط الاستواء."],
    load: [...WORLD_DATA, "world/map-mercator.js"],
    answers: "WORLD",
    // The 13 usually listed. In the Maldives and Kiribati it crosses only their waters.
    ids: ["ecuador", "colombia", "brazil", "saotome", "gabon", "congo", "drc", "uganda", "kenya",
          "somalia", "maldives", "indonesia", "kiribati"],
    game: "map",
    blank: true,
    lines: ["equator"],
    clock: { start: 20, gain: 5, loss: 5 },
  },
  "2026-12-02": {
    name: ["Name China's neighbours", "Nævn Kinas nabolande", "说出中国的邻国", "中国の隣国を答える", "سمِّ جيران الصين"],
    prompt: ["Name a country that borders China.", "Nævn et land, der grænser op til Kina.",
             "说出一个与中国接壤的国家。", "中国と国境を接する国を答えてください。", "سمِّ دولة تجاور الصين."],
    load: [...WORLD_DATA, "world/map.js"],
    answers: "WORLD",
    // China's 14 land neighbours (world/borders.js agrees).
    ids: ["afghanistan", "bhutan", "india", "kazakhstan", "kyrgyzstan", "laos", "mongolia", "myanmar",
          "nepal", "northkorea", "pakistan", "russia", "tajikistan", "vietnam"],
    game: "map",
    blank: true,
    outlined: ["china"],
    focus: ["china"],
    also: ["china"],
    clock: { start: 20, gain: 5, loss: 5 },
    version: 3, // it was a route quiz at first (now 3 December's): a fresh try for everyone
  },
  "2026-12-03": {
    name: ["From Portugal to North Korea", "Fra Portugal til Nordkorea", "从葡萄牙到朝鲜", "ポルトガルから北朝鮮へ", "من البرتغال إلى كوريا الشمالية"],
    prompt: ["Start in Portugal and reach North Korea: name a country bordering your route so far.",
             "Start i Portugal og nå Nordkorea: nævn et land, der grænser op til din rute indtil nu.",
             "从葡萄牙出发到达朝鲜：说出一个与你目前路线接壤的国家。",
             "ポルトガルから北朝鮮へ：今のルートと国境を接する国を答えてください。",
             "ابدأ من البرتغال وصِل إلى كوريا الشمالية: سمِّ دولة تجاور طريقك حتى الآن."],
    load: [...WORLD_DATA, "world/map.js", "world/borders.js"],
    answers: "WORLD",
    game: "map",
    route: { from: "portugal", to: "northkorea" },
  },
  "2026-12-04": {
    name: ["From Norway to Nigeria", "Fra Norge til Nigeria", "从挪威到尼日利亚", "ノルウェーからナイジェリアへ", "من النرويج إلى نيجيريا"],
    prompt: ["Start in Norway and reach Nigeria: name a country bordering your route so far.",
             "Start i Norge og nå Nigeria: nævn et land, der grænser op til din rute indtil nu.",
             "从挪威出发到达尼日利亚：说出一个与你目前路线接壤的国家。",
             "ノルウェーからナイジェリアへ：今のルートと国境を接する国を答えてください。",
             "ابدأ من النرويج وصِل إلى نيجيريا: سمِّ دولة تجاور طريقك حتى الآن."],
    load: [...WORLD_DATA, "world/map.js", "world/borders.js"],
    answers: "WORLD",
    game: "map",
    route: { from: "norway", to: "nigeria" },
  },
  "2026-12-05": {
    name: ["From Sweden to Denmark", "Fra Sverige til Danmark", "从瑞典到丹麦", "スウェーデンからデンマークへ", "من السويد إلى الدنمارك"],
    prompt: ["Start in Sweden and reach Denmark over land (no bridges!): name a country bordering your route so far.",
             "Start i Sverige og nå Danmark over land (ingen broer!): nævn et land, der grænser op til din rute indtil nu.",
             "从瑞典出发，走陆路到达丹麦（不许过桥！）：说出一个与你目前路线接壤的国家。",
             "スウェーデンから陸路でデンマークへ（橋は禁止！）：今のルートと国境を接する国を答えてください。",
             "ابدأ من السويد وصِل إلى الدنمارك برًّا (بلا جسور!): سمِّ دولة تجاور طريقك حتى الآن."],
    load: [...WORLD_DATA, "world/map.js", "world/borders.js"],
    answers: "WORLD",
    game: "map",
    // 20 minutes over the Øresund bridge; on foot it's round the Baltic: Finland, Russia, Belarus
    // (or Ukraine), Poland and Germany at best.
    route: { from: "sweden", to: "denmark" },
    also: ["scandinavia", "nordic"],
  },
  "2026-12-06": {
    name: ["The longest way from Portugal to North Korea", "Den længste vej fra Portugal til Nordkorea", "从葡萄牙到朝鲜的最长路线",
           "ポルトガルから北朝鮮への最長ルート", "أطول طريق من البرتغال إلى كوريا الشمالية"],
    prompt: ["Portugal → North Korea, the longest way: name a neighbour of the country you're in. No going back.",
             "Portugal → Nordkorea, den længste vej: nævn et naboland til det land, du er i. Ingen vej tilbage.",
             "葡萄牙 → 朝鲜，走最长的路：说出你所在国家的一个邻国。不能回头。",
             "ポルトガル → 北朝鮮、いちばん長い道で：今いる国の隣国を答えてください。後戻りは禁止。",
             "من البرتغال إلى كوريا الشمالية بأطول طريق: سمِّ دولة تجاور الدولة التي أنت فيها. لا عودة."],
    load: [...WORLD_DATA, "world/map.js", "world/borders.js"],
    answers: "WORLD",
    game: "map",
    // 64 countries in between at most (a full search over world/borders.js proved it).
    longest: {
      from: "portugal", to: "northkorea", proven: true,
      best: ["spain", "andorra", "france", "luxembourg", "belgium", "netherlands", "germany", "austria", "liechtenstein", "switzerland",
        "italy", "slovenia", "croatia", "bosnia", "croatia#1", "montenegro", "albania", "greece", "bulgaria", "macedonia",
        "kosovo", "serbia", "hungary", "romania", "moldova", "ukraine", "slovakia", "czechia", "poland", "russia#1",
        "lithuania", "belarus", "latvia", "estonia", "russia", "azerbaijan", "georgia", "armenia", "azerbaijan#1", "turkey",
        "syria", "lebanon", "israel", "palestine", "jordan", "saudiarabia", "kuwait", "iraq", "iran", "turkmenistan",
        "kazakhstan", "kyrgyzstan", "tajikistan", "uzbekistan", "afghanistan", "pakistan", "india", "bangladesh", "myanmar", "laos",
        "thailand", "cambodia", "vietnam", "china"],
    },
  },
};
// How many a saved try named: in the longest-route game, the goal (named to finish) doesn't count.
const dailyCount = (key, st) => st.found.filter((id) => !(DAILY[key].longest && id === DAILY[key].longest.to)).length;
// Where a day's daily try is saved.
const dailyKey = (date) => `daily-${date}` + (DAILY[date] && DAILY[date].version ? `-v${DAILY[date].version}` : "");
function dailyDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
// The days whose daily quiz is over, newest first: they're ordinary quizzes now.
const pastDailies = () => Object.keys(DAILY).filter((k) => k < dailyDate()).sort().reverse();
// A date key as "Monday 30 November 2026" in the page's language.
const dailyDateText = (key, opts = { weekday: "long", day: "numeric", month: "long", year: "numeric" }) =>
  new Date(key + "T12:00").toLocaleDateString(t("en-GB", "da-DK", "zh-CN", "ja-JP", "ar-u-nu-latn"), opts);
// A day's clock, with the daily rule that you can never have more than a minute left.
const dailyClock = (day) => day.clock && { max: 60, ...day.clock };
