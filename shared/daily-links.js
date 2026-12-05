// On a region's or country's overview page: adds the earlier daily quizzes that belong there too,
// in a section of their own at the end of the page ("Daily quizzes"). A day belongs to a page when
// its entry in daily/days.js names the page's folder in `also`, e.g. also: ["china"]. Each links to
// the same page as the root page's "Daily quizzes" list (daily/?day=<date>), and only once the day
// is over, so it never gives today's quiz away. Load it at the end of <body>, after daily/days.js:
//   <script src="../daily/days.js"></script>
//   <script src="../shared/daily-links.js" data-page="china"></script>
{
  const page = document.currentScript.dataset.page;
  let list = null;
  for (const key of pastDailies().filter((k) => (DAILY[k].also || []).includes(page)).reverse()) {
    if (!list) {
      const h2 = document.createElement("h2");
      h2.textContent = t("Daily quizzes", "Daglige quizzer", "每日测验", "デイリークイズ", "الاختبارات اليومية");
      list = document.createElement("ul");
      [...document.querySelectorAll("ul")].pop().after(h2, list);
    }
    const li = document.createElement("li");
    li.innerHTML = `<a href="../daily/?day=${key}"><b></b><small></small></a>`;
    li.querySelector("b").textContent = t(...DAILY[key].name);
    li.querySelector("small").textContent = dailyDateText(key);
    list.append(li);
  }
}
