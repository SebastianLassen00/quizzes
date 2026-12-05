# Quizzes

Small, fun quiz games, public on the web. Nothing here is part of Standard Botanical, and none
of its rules (issues, worktrees, i18n, tests, emulator) apply. Keep it simple.

Ideas for later live in `IDEAS.md`. When one ships, remove it there or move it to Done.

## Shape
- One folder per quiz with its own `index.html`, e.g. `capitals/index.html`. Add a link to it on the
  root `index.html`.
- Plain HTML, CSS and JavaScript. No build step, no npm, no frameworks. A quiz is usually one file.
- Search engines may index every page except the `outlines/` quizzes, `example/` and `404.html`,
  which carry `<meta name="robots" content="noindex">`. Every page's `<head>` has a description, the
  link-preview tags (`og:*`, `twitter:card`, all with `shared/og.png`), the icons and the manifest:
  copy them from a sibling page for a new one, write its own description and `og:title`, and add
  it to `sitemap.xml`.
- The site's address (https://sebastianlassen00.github.io/quizzes/) is written out in every page's
  `og:image`, in `sitemap.xml` and `robots.txt`: change it everywhere when the site gets its own
  domain. A `robots.txt` only counts at the root of a domain, so this one waits for that too.
- `sw.js` (registered by `shared/lang.js`) is a network-first service worker: every file is
  fetched fresh when online, so a deploy reaches everyone at once, and pages already opened work
  offline. `manifest.webmanifest` makes the site installable. Icons and `shared/og.png` are drawn
  by `tools/images.html` (its header has the commands); never hand-edit the PNGs.
- `about/` says what's saved (only `localStorage`, no cookies or tracking), how borders are drawn
  and where maps, flags and numbers come from: credit a new data source or library there. The root
  page's footer links it. `404.html` is GitHub Pages' page for any missing address.
- Should work on a phone.
- English, Danish, Chinese (Mandarin, simplified characters), Japanese and Arabic: every page loads
  `shared/lang.js` first in `<head>` (right after `<title>`). It picks the saved choice or the
  browser's language and puts a flag button at the top right, showing the current language's flag;
  tapping it lists them all by their flags. Write text as `t("English", "Dansk", "中文", "日本語", "العربية")`
  in scripts and `data-da="..." data-zh="..." data-ja="..." data-ar="..."` on plain-page elements and `<title>`.
  Arabic pages are right to left (`dir="rtl"`, set by `lang.js`): use `start`/`end` and `inline`
  CSS rather than left/right where text direction matters. Answer matching ignores Arabic vowel
  marks, alif/hamza forms, ة/ه, ى/ي and a leading ال.
- Answers count in the current language or English, and always in the place's own language. The
  names in a `names.js`/`capitals.js`/`cities.js` object always count: the English ones plus local
  spellings (Wien, 東京, Москва). Each file ends with `addNames(obj, {...})` for Danish,
  `addNames(obj, {...}, "zh")` for Chinese, `addNames(obj, {...}, "ja")` for Japanese and
  `addNames(obj, {...}, "ar")` for Arabic (only places with a name in common Arabic use: not the Nordic regions or kommuner), shown
  first and accepted in that language only, unless marked native (`addNames(obj, {...}, "zh",
  true)`): China's Chinese names, Japan's Japanese ones, Denmark's Danish ones and the Arab countries'
  Arabic ones are accepted in every language. A place with no name in a language (Denmark's kommuner) shows its English one.
- Phone keyboards: keep any text input near the top of the screen and never react to the keyboard
  (no resizing, no visualViewport tracking, no scrolling into view). Sebastian wants the page to
  look exactly the same with the keyboard up, on every device; screen-size-specific fixes are out.
  One exception Sebastian asked for: on a touch device (`pointer: coarse`) the map and globe games
  move the next place higher up, halfway between the question box and the screen's middle, so
  a keyboard can't cover it (`focusY` in `shared/quiz-core.js`). It is fixed per device and
  never watches the keyboard.
- `example/` is the starting point for a simple question quiz: copy it.

## "Name it" quizzes (maps, flags, ...)
Show something, type its name. The game code is written once in `shared/`; never copy it into a
quiz. A fix or feature goes in the shared file so every quiz of that kind (or every quiz) gets it.
- `shared/quiz-core.js` + `.css`: what all of them share: typo-tolerant answer matching, saved
  progress, the question box, counter, Restart/Back, ✓ message, the next pick (one of the 3 open
  places nearest the last answer when the game gives `distance`, else random), Finish, and the
  end screen with Share and Show answers. It counts wrong guesses too (saved, shown at the end
  and in Share).
  Its header says what a page's `QUIZ` must contain.
- `shared/map-quiz.js` + `.css`: the map game (drawing, zoom/pan, centring on the next place). Options: `QUIZ.blank`
  (no borders until a country is answered) and `QUIZ.lines` (e.g. `["equator"]`, at `MAP.equator`,
  which `tools/world-map.mjs` writes). A map's countries that aren't answers are drawn as plain land.
- `shared/flag-quiz.js` + `.css`: the flag game (big flag, overview tiles, Skip). The outline
  quizzes are this game too: `shared/outline.js` turns a country's outline into the picture.
- `shared/globe-quiz.js` + `.css`: the map game on a globe you turn, projected live with d3-geo.
  It loads on top of `map-quiz.css`. Speed matters on a phone: it draws simplified shapes while
  the globe moves and skips countries out of sight; check the frame time after changing it.
- `shared/vendor/`: d3-geo and its dependency d3-array (ISC, licenses beside them), plain script
  files used only by the globe. The one exception to "no libraries"; add nothing else there.
- `<region>/names.js`: the region's place names (all accepted spellings), shared by its quizzes,
  with the Danish, Chinese and Japanese ones at the end.
- `<region>/capitals.js`: the capitals of those places, by the same ids.
- `<region>/map.js`: map data (`MAP`), generated by `tools/<region>-map.mjs` (its header says how
  to run it). Never hand-edit a generated map.
- `<region>/flag-svg/`: flag images, from flag-icons (MIT, license kept beside them), named by id.
- `<region>/outlines.js`: each country's outline alone, generated by `tools/world-map.mjs` (which
  also leaves out far-off parts such as Alaska or Svalbard; see its outlines section).
- `<region>/<quiz>/index.html`: one quiz. Only its `QUIZ` settings (answers, question text,
  storage key) plus the tags that load names, data, core and game.
- `<region>/index.html` lists that region's quizzes; the root `index.html` links each region,
  grouped under the Daily quiz card: World first, then Continents, Regions, Countries and Other.
  Regions go by size, each before the larger one around it (Scandinavia, Nordic, Middle East,
  Greater Middle East); Countries are sorted by name in the page's language when it loads. Both kinds of overview page share
  `shared/overview.css`: each entry is a card with a bold name and, if useful, a one-line note.
  A region's or country's page groups its quizzes in sections by kind, each an `<h2>` and a
  `<ul>`: Map (the places, capitals), Flags (or Coats of arms), Top 10 (cities, populous,
  largest) and Nature (the world's peaks, lakes and rivers); a new quiz goes in its kind's section.
- Today: `europe/`, `north-america/`, `south-america/`, `asia/`, `africa/` and `oceania/`, each
  with `countries/`, `capitals/`, `flags/`, `flag-map/` and `outlines/`.
- `flag-map/` is the map game in find mode (`QUIZ.find`, see `quiz-core.js`): the box shows a flag
  and you tap its country. The game must never point at the answer, so it neither centres on it
  nor marks it; a map game marks the asked place with `isSel(id)`, which is false in find mode.
- The `outlines/` quizzes are unlisted for now: no overview page links to them, as many outlines
  are still wrong or look bad. Sebastian opens them by address. Link them again only when he says
  they are ready.
- `world/` has the same three quizzes for every country. It has no names, capitals or flags of
  its own: `world/world.js` merges the regions' files, so a country added to or fixed in a region
  reaches the world quizzes too. `tools/world-map.mjs` reads the region tools' `SRC` and `DOTS`;
  after changing a region's map tool, rerun the world one as well. It writes three views: Equal
  Earth (`map.js`), Mercator (`map-mercator.js`) and the globe's unprojected data (`globe.js`).
  The world map quizzes have a button (bottom left) to switch; `world.js` loads the chosen one.
- `middle-east/` (Greater Middle East, 29 countries) works like `world/` but for a few countries:
  `middle-east.js` lists them and picks their names, capitals and flags from `asia/` and
  `africa/`; `tools/middle-east-map.mjs` reads that list too. Map fixes every tool needs live in
  `tools/crimea.mjs` (Crimea to Ukraine) and `tools/western-sahara.mjs` (Morocco's border).
  `middle-east-core/` (the Middle East alone, 17 countries) has the same quizzes (with its own `cities.js`), from
  `MIDDLE_EAST_CORE` in that same `middle-east.js` (`meCore()` picks them); its map comes from the same
  tool with `core` added (see its header).
- `scandinavia/` works the same way for Denmark's 5 regions, Sweden's 21 län and Norway's 15 fylker
  on one map (`regions/`, `capitals/`, `cities/`): `scandinavia.js` merges the three countries'
  `names.js` and `capitals.js` (Denmark's regional capitals are in `denmark/capitals.js`). Its
  `cities.js` takes the names from the countries' `cities.js` but the numbers from the UN (as the
  continents do), so all three are counted the same way. `nordic/` is the same with Finland's and
  Iceland's regions added (`nordic.js`; Iceland's regions have no capitals, so its capitals quiz
  leaves them out). `tools/nordic-map.mjs` draws both maps; where two sources meet (Kartverket,
  Statistics Finland, Natural Earth), `tools/snap.mjs` makes their border one line. The shapes
  come from `tools/nordic-parts.mjs` and `norway-fylker.mjs`, shared with the countries' tools.
- One country's parts work the same way: `denmark/` (`regions/`, `kommuner/`), `usa/` (`states/`,
  `capitals/`, `flags/`, `flag-map/`: flags from Wikimedia Commons, see `usa/flag-svg/SOURCES.md`), `japan/` (`prefectures/`, `capitals/`, `flags/`, `flag-map/`: its flags are from Wikimedia Commons, see
  `japan/flag-svg/SOURCES.md`), `germany/` (`states/`, `capitals/`, `flags/`, `flag-map/`: the 16 Länder; its flags are
  from Wikimedia Commons, see `germany/flag-svg/SOURCES.md`), `china/` (`provinces/`, `capitals/`: the
  34 provincial-level divisions, Taiwan included), `sweden/` (`counties/`, `capitals/`, `arms/`, `arms-map/`: the 21 län; they have no flags, so the last
  two are the flag games with coats of arms, `QUIZ.emblem`, see `sweden/arms-svg/SOURCES.md`) and `norway/`
  (`counties/`, `capitals/`: the 15 fylker of 2024; Natural Earth still has the old 19, so its map comes from
  Kartverket, see `tools/norway-map.mjs`), `finland/` (`regions/`, `capitals/`: the 19 maakunnat, map from
  Statistics Finland's 2026 borders) and `iceland/` (`regions/`: the 8 landshlutar, which have no capitals;
  its `cities/` are towns, Greater Reykjavík as one), `oman/` (`governorates/`, `capitals/`: the 11 muhafazat, map from Natural Earth; its `cities/` count the capital area as one Muscat), `canada/` (`provinces/`, `capitals/`, `flags/`, `flag-map/`: the 10 provinces and 3 territories, map from Natural Earth, flags from Wikimedia Commons, see `canada/flag-svg/SOURCES.md`) and `thailand/` (`provinces/`: the 77 changwat, Bangkok included, map from Natural Earth; no
  capitals quiz, as every capital shares its province's name; its `cities/` count only city municipalities).
  Their map tools share
  `tools/admin-map.mjs`, which projects the shapes and simplifies them as one topology so
  neighbours keep identical borders. Denmark has two maps, `map-regions.js` (each region joined
  from its kommuner) and `map-kommuner.js`; its kommuner come from geoBoundaries (public domain),
  as the Danish government's own API now needs a token.
- `cities/` (every region and country): name the ten largest cities, any order. The list game,
  `shared/list-quiz.js` + `.css`, is quiz-core's list mode (`QUIZ.list`): no place is asked for,
  and any open answer typed fills in its row with its number. The names and populations are in
  `<country>/cities.js`, whose header says where the numbers come from and what counts as a city.
- `populous/` and `largest/` (the world, each continent and both Middle Easts): name the ten countries
  with the most people or the largest area, in the list game. The numbers are in `world/numbers.js`
  (written by `tools/country-numbers.mjs`, whose header says why area isn't the World Bank's), and
  `topTen()` there picks a page's answers from its names object.
- `world/peaks/` (countries with a mountain above 5000 m), `world/lakes/` (the 10 largest lakes),
  `world/rivers/` (the 10 longest) and `world/mountains/` (the 14 above 8000 m, dots at their summits) are the map game in list mode with their own answers and numbers in
  the page. Their shapes, lines and dots are `world/lakes.js`, `world/rivers.js` and `world/mountains.js`, written by
  `tools/world-map.mjs` when given Natural Earth's lakes and rivers (see its header); the page adds
  them to `MAP.countries`, so every country is plain land.

## Daily quiz
`daily/index.html` plays today's entry in `daily/days.js` (by the player's local date; its header
says what an entry holds). The root page's card reads the same file, links to it and says whether
you've played it. A day is quiz-core in list mode against the clock (`QUIZ.clock`: start seconds,
+ per right answer, − per wrong one, never more than `max` left: 60 s by `dailyClock()`) and once only (`QUIZ.once`: no Restart or Play again; Show answers once it's over), saved
under `daily-<date>`. The clock is worked out from the saved progress, so a reload never stops it.
From the next day on, a day's quiz is an ordinary one (no clock, no once, its own progress under
`daily-past-<date>`) at `daily/?day=<date>`; the root page lists those days by itself in a
fold-out "Daily quizzes" section, and a day with `also: ["china"]` is listed on that overview
page too (`shared/daily-links.js`, loaded at the end of the page). Adding a day to `days.js` is
all it takes.
A day can instead be the route game (`route: { from, to }`, no clock; each answer must border the
start or a country already named, or it's a wrong guess): `shared/route-quiz.js` sets
quiz-core's goal hooks (`given`, `allowed`, `done`, `counter`, `reveal`, `result`; see quiz-core's header) on
the map game, with land borders from `world/borders.js` (written by `tools/world-map.mjs`), kept per
part of a country: an answer only enters (and colours) the parts touching the route, so Russia from
Poland is Kaliningrad, and Russia must be named again from the mainland side (the maps carry
cut-off parts' outlines as `MAP.countries[id].parts`)
(the tool's `JOINED` lists pieces linked by road over water, such as Turkey across the Bosporus).
After a wrong guess the route game offers a 💡 Hint: the first letter (in the player's language) of
the best next country from where the route is now (quiz-core's `QUIZ.hint`, list mode only).
Hints used are saved and counted on the end screen and in Share, like wrong guesses. The route
game's Share is in words, not squares ("✅ 15 countries, 7 more than the shortest (8)", then wrong
guesses, hints and time), through `result().shareLines`.
A day can also be the longest-route game (`longest: { from, to, best, proven }`, no clock):
`shared/longest-route.js` (+ `.css`). You stand in one country at a time (a marker on it) and name a
neighbour of it, never going back; you finish by naming the goal and lose when it can't be reached
any more. `best` is the longest route there is, found offline by a search over `world/borders.js`
(see that file's header); hints and Share work as in the route game.
To try a day as often as you like, open `daily/?practice` (or `?practice&day=<date>`, a later day
too) on a local server: it only works on localhost, with Restart and its own saved try.
The daily page loads the shared files with `?v=N`; raise it when they change, as a browser without
the service worker (some in-app browsers) may keep a cached copy for 10 minutes.

## Publishing
GitHub Pages serves the `main` branch of SebastianLassen00/quizzes at
https://sebastianlassen00.github.io/quizzes/ . Pushing to `main` publishes, about a minute later.
Committing and pushing straight to `main` is fine. `.nojekyll` keeps Pages from running Jekyll.

The repo is public, so nothing secret or personal goes in it.

Never link to these pages from standardbotanical.com, and never add a custom domain here without
asking: it would need a DNS record at Porkbun.
