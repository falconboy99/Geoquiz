const WIKI_ROOT = "https://en.wikipedia.org/wiki/";
const WIKI_SUMMARY_ROOT = "https://en.wikipedia.org/api/rest_v1/page/summary/";

const capitalRows = [
  ["Egypt", "Cairo", "Africa"],
  ["Kenya", "Nairobi", "Africa"],
  ["Ethiopia", "Addis Ababa", "Africa"],
  ["Ghana", "Accra", "Africa"],
  ["Nigeria", "Abuja", "Africa"],
  ["South Africa", "Pretoria", "Africa"],
  ["Algeria", "Algiers", "Africa"],
  ["Morocco", "Rabat", "Africa"],
  ["Tunisia", "Tunis", "Africa"],
  ["Senegal", "Dakar", "Africa"],
  ["Uganda", "Kampala", "Africa"],
  ["Rwanda", "Kigali", "Africa"],
  ["Japan", "Tokyo", "Asia"],
  ["China", "Beijing", "Asia"],
  ["India", "New Delhi", "Asia", "New Delhi", ["Delhi"]],
  ["South Korea", "Seoul", "Asia"],
  ["Indonesia", "Jakarta", "Asia"],
  ["Thailand", "Bangkok", "Asia"],
  ["Vietnam", "Hanoi", "Asia"],
  ["Philippines", "Manila", "Asia"],
  ["Malaysia", "Kuala Lumpur", "Asia"],
  ["Singapore", "Singapore", "Asia"],
  ["Saudi Arabia", "Riyadh", "Asia"],
  ["Iran", "Tehran", "Asia"],
  ["Turkiye", "Ankara", "Asia/Europe"],
  ["Qatar", "Doha", "Asia"],
  ["United Arab Emirates", "Abu Dhabi", "Asia"],
  ["France", "Paris", "Europe"],
  ["Germany", "Berlin", "Europe"],
  ["Spain", "Madrid", "Europe"],
  ["Portugal", "Lisbon", "Europe"],
  ["Italy", "Rome", "Europe"],
  ["Austria", "Vienna", "Europe"],
  ["Poland", "Warsaw", "Europe"],
  ["Czechia", "Prague", "Europe"],
  ["Netherlands", "Amsterdam", "Europe"],
  ["Belgium", "Brussels", "Europe"],
  ["Norway", "Oslo", "Europe"],
  ["Sweden", "Stockholm", "Europe"],
  ["Denmark", "Copenhagen", "Europe"],
  ["Finland", "Helsinki", "Europe"],
  ["Greece", "Athens", "Europe"],
  ["Ireland", "Dublin", "Europe"],
  ["United States", "Washington, D.C.", "North America", "Washington, D.C.", ["Washington DC", "Washington"]],
  ["Canada", "Ottawa", "North America"],
  ["Mexico", "Mexico City", "North America"],
  ["Guatemala", "Guatemala City", "North America"],
  ["Costa Rica", "San Jose", "North America", "San Jose, Costa Rica"],
  ["Cuba", "Havana", "Caribbean"],
  ["Dominican Republic", "Santo Domingo", "Caribbean"],
  ["Jamaica", "Kingston", "Caribbean", "Kingston, Jamaica"],
  ["Colombia", "Bogota", "South America", "Bogota"],
  ["Ecuador", "Quito", "South America"],
  ["Peru", "Lima", "South America", "Lima"],
  ["Bolivia", "La Paz", "South America", "La Paz"],
  ["Chile", "Santiago", "South America", "Santiago"],
  ["Argentina", "Buenos Aires", "South America"],
  ["Brazil", "Brasilia", "South America"],
  ["Uruguay", "Montevideo", "South America"],
  ["Paraguay", "Asuncion", "South America"],
  ["Australia", "Canberra", "Oceania"],
  ["New Zealand", "Wellington", "Oceania"],
  ["Fiji", "Suva", "Oceania"],
  ["Papua New Guinea", "Port Moresby", "Oceania"],
  ["Samoa", "Apia", "Oceania"],
  ["Tonga", "Nuku'alofa", "Oceania"]
];

const physicalRows = [
  ["Mount Everest", "Highest mountain above sea level, in the Himalayas", "Mount Everest", ["Everest"]],
  ["K2", "Second-highest mountain on Earth, in the Karakoram", "K2"],
  ["Kilimanjaro", "Volcanic mountain and highest point in Africa", "Mount Kilimanjaro", ["Mount Kilimanjaro"]],
  ["Aconcagua", "Highest mountain outside Asia, in the Andes", "Aconcagua"],
  ["Andes", "Long mountain range along western South America", "Andes", ["Andes Mountains"]],
  ["Himalayas", "Asian range containing many of Earth's highest peaks", "Himalayas", ["Himalaya"]],
  ["Alps", "Major mountain system across south-central Europe", "Alps"],
  ["Rocky Mountains", "Major mountain range in western North America", "Rocky Mountains", ["Rockies"]],
  ["Atlas Mountains", "Mountain range across northwest Africa", "Atlas Mountains", ["Atlas"]],
  ["Great Dividing Range", "Long highland system in eastern Australia", "Great Dividing Range"],
  ["Sahara", "Large hot desert across North Africa", "Sahara", ["Sahara Desert"]],
  ["Gobi Desert", "Desert region in northern China and southern Mongolia", "Gobi Desert", ["Gobi"]],
  ["Kalahari Desert", "Large semi-arid sandy savanna in southern Africa", "Kalahari Desert", ["Kalahari"]],
  ["Atacama Desert", "Dry desert plateau along the Pacific coast of South America", "Atacama Desert", ["Atacama"]],
  ["Arabian Desert", "Large desert of the Arabian Peninsula", "Arabian Desert"],
  ["Namib", "Coastal desert in southern Africa", "Namib", ["Namib Desert"]],
  ["Amazon River", "Major South American river system", "Amazon River", ["Amazon"]],
  ["Nile", "Major north-flowing river in northeastern Africa", "Nile", ["Nile River"]],
  ["Yangtze", "Longest river in Asia", "Yangtze", ["Yangtze River", "Chang Jiang"]],
  ["Mississippi River", "Major river system draining central North America", "Mississippi River", ["Mississippi"]],
  ["Congo River", "Major river in central Africa", "Congo River", ["Congo"]],
  ["Mekong", "River flowing through mainland Southeast Asia", "Mekong", ["Mekong River"]],
  ["Danube", "Major river flowing through central and southeastern Europe", "Danube", ["Danube River"]],
  ["Volga", "Long river in European Russia", "Volga", ["Volga River"]],
  ["Ganges", "Major river of the Indian subcontinent", "Ganges", ["Ganges River", "Ganga"]],
  ["Indus River", "Major river of South Asia", "Indus River", ["Indus"]],
  ["Yellow River", "Major river of northern China", "Yellow River", ["Huang He"]],
  ["Lake Victoria", "Large African Great Lake", "Lake Victoria"],
  ["Lake Superior", "Largest of the Great Lakes by surface area", "Lake Superior"],
  ["Lake Baikal", "Deep rift lake in Siberia", "Lake Baikal", ["Baikal"]],
  ["Caspian Sea", "World's largest inland body of water", "Caspian Sea"],
  ["Dead Sea", "Salt lake bordered by Jordan, Israel, and the West Bank", "Dead Sea"],
  ["Great Barrier Reef", "Large coral reef system off northeastern Australia", "Great Barrier Reef"],
  ["Mariana Trench", "Deep oceanic trench in the western Pacific", "Mariana Trench"],
  ["Pacific Ocean", "Largest and deepest ocean basin", "Pacific Ocean", ["Pacific"]],
  ["Atlantic Ocean", "Ocean basin between the Americas, Europe, and Africa", "Atlantic Ocean", ["Atlantic"]],
  ["Indian Ocean", "Ocean basin south of Asia", "Indian Ocean"],
  ["Southern Ocean", "Ocean surrounding Antarctica", "Southern Ocean"],
  ["Arctic Ocean", "Smallest and shallowest ocean", "Arctic Ocean"],
  ["Mediterranean Sea", "Sea between Europe, Africa, and Asia", "Mediterranean Sea", ["Mediterranean"]],
  ["Caribbean Sea", "Sea of the Atlantic Ocean in the tropics of the Western Hemisphere", "Caribbean Sea", ["Caribbean"]],
  ["Red Sea", "Seawater inlet between Africa and Asia", "Red Sea"],
  ["Black Sea", "Inland sea between southeastern Europe and western Asia", "Black Sea"],
  ["Bering Strait", "Strait between Asia and North America", "Bering Strait"],
  ["Strait of Gibraltar", "Strait connecting the Atlantic Ocean to the Mediterranean Sea", "Strait of Gibraltar", ["Gibraltar Strait"]],
  ["Panama Canal", "Artificial waterway connecting the Atlantic and Pacific oceans", "Panama Canal"],
  ["Suez Canal", "Artificial waterway connecting the Mediterranean and Red seas", "Suez Canal"],
  ["Greenland", "World's largest island", "Greenland"],
  ["New Guinea", "Large island north of Australia", "New Guinea"],
  ["Borneo", "Large island in Southeast Asia", "Borneo"],
  ["Madagascar", "Large island country off southeastern Africa", "Madagascar"],
  ["Iceland", "North Atlantic island on the Mid-Atlantic Ridge", "Iceland"],
  ["Arabian Peninsula", "Large peninsula of Western Asia", "Arabian Peninsula"],
  ["Korean Peninsula", "Peninsula extending south from mainland East Asia", "Korean Peninsula"],
  ["Horn of Africa", "Peninsula in eastern Africa", "Horn of Africa"],
  ["Iberian Peninsula", "Peninsula in southwestern Europe", "Iberian Peninsula"],
  ["Yucatan Peninsula", "Peninsula separating the Gulf of Mexico and Caribbean Sea", "Yucatan Peninsula"],
  ["Great Rift Valley", "Series of connected rift valleys in eastern Africa", "Great Rift Valley"],
  ["Amazon rainforest", "Large tropical rainforest in South America", "Amazon rainforest", ["Amazon Rain Forest"]]
];

const politicalRows = [
  ["Russia", "Largest country by area", "Russia", ["Russian Federation"]],
  ["Canada", "Country with the longest coastline", "Canada"],
  ["China", "East Asian country with Beijing as its capital", "China"],
  ["United States", "Federal republic with 50 states", "United States", ["USA", "US", "America", "United States of America"]],
  ["Brazil", "Largest country in South America", "Brazil"],
  ["Australia", "Country covering the Australian mainland", "Australia"],
  ["India", "South Asian republic with New Delhi as its capital", "India"],
  ["Argentina", "South American country with Buenos Aires as its capital", "Argentina"],
  ["Kazakhstan", "Large landlocked country in Central Asia", "Kazakhstan"],
  ["Algeria", "Largest country in Africa by area", "Algeria"],
  ["Democratic Republic of the Congo", "Central African country often abbreviated DRC", "Democratic Republic of the Congo", ["DRC", "Congo-Kinshasa"]],
  ["Saudi Arabia", "Country occupying most of the Arabian Peninsula", "Saudi Arabia"],
  ["Indonesia", "Large archipelagic country in Southeast Asia", "Indonesia"],
  ["Japan", "Island country with Tokyo as its capital", "Japan"],
  ["Philippines", "Archipelagic country with Manila as its capital", "Philippines"],
  ["United Kingdom", "Island country made up of England, Scotland, Wales, and Northern Ireland", "United Kingdom", ["UK", "Britain", "Great Britain"]],
  ["France", "Western European country with overseas regions", "France"],
  ["Germany", "Federal republic in central Europe", "Germany"],
  ["Italy", "Peninsular country in southern Europe", "Italy"],
  ["Spain", "Country sharing the Iberian Peninsula with Portugal and Andorra", "Spain"],
  ["Portugal", "Western Iberian country with Lisbon as its capital", "Portugal"],
  ["Greece", "Southeastern European country with many islands", "Greece"],
  ["Norway", "Nordic country known for fjords and a long coast", "Norway"],
  ["Sweden", "Nordic country west of the Baltic Sea", "Sweden"],
  ["Finland", "Nordic country bordering Sweden, Norway, and Russia", "Finland"],
  ["Iceland", "Nordic island country in the North Atlantic", "Iceland"],
  ["Ireland", "Island country west of Great Britain", "Republic of Ireland", ["Republic of Ireland"]],
  ["Netherlands", "Low country with Amsterdam as capital", "Netherlands", ["Holland"]],
  ["Belgium", "Country between France, Germany, Luxembourg, and the Netherlands", "Belgium"],
  ["Switzerland", "Alpine confederation with Bern as its federal city", "Switzerland"],
  ["Austria", "Landlocked central European country with Vienna as capital", "Austria"],
  ["Poland", "Central European country on the Baltic Sea", "Poland"],
  ["Ukraine", "Eastern European country with Kyiv as its capital", "Ukraine"],
  ["Turkiye", "Transcontinental country with Ankara as capital", "Turkey", ["Turkey"]],
  ["Egypt", "Country linking northeast Africa and the Sinai Peninsula", "Egypt"],
  ["Morocco", "North African country across the Strait of Gibraltar from Spain", "Morocco"],
  ["Ethiopia", "Landlocked country in the Horn of Africa", "Ethiopia"],
  ["Kenya", "East African country with Nairobi as capital", "Kenya"],
  ["Nigeria", "West African country with Abuja as capital", "Nigeria"],
  ["Ghana", "West African country on the Gulf of Guinea", "Ghana"],
  ["South Africa", "Country surrounding Lesotho", "South Africa"],
  ["Chile", "Long narrow country along western South America", "Chile"],
  ["Peru", "Andean country with Lima as its capital", "Peru"],
  ["Colombia", "South American country with coasts on the Pacific and Caribbean", "Colombia"],
  ["Venezuela", "Northern South American country with Caracas as capital", "Venezuela"],
  ["Bolivia", "Landlocked South American country", "Bolivia"],
  ["Paraguay", "Landlocked country in central South America", "Paraguay"],
  ["Uruguay", "South American country between Argentina and Brazil", "Uruguay"],
  ["Mexico", "North American country south of the United States", "Mexico"],
  ["Cuba", "Largest island country in the Caribbean", "Cuba"],
  ["Dominican Republic", "Country sharing Hispaniola with Haiti", "Dominican Republic"],
  ["Haiti", "Country on western Hispaniola", "Haiti"],
  ["Jamaica", "Island country south of Cuba", "Jamaica"],
  ["Panama", "Country containing the Panama Canal", "Panama"],
  ["Costa Rica", "Central American country between Nicaragua and Panama", "Costa Rica"],
  ["New Zealand", "Island country in the southwestern Pacific", "New Zealand"],
  ["Papua New Guinea", "Country occupying eastern New Guinea", "Papua New Guinea"],
  ["Fiji", "Melanesian island country in the South Pacific", "Fiji"],
  ["Samoa", "Polynesian island country west of American Samoa", "Samoa"]
];

function titleToPath(title) {
  return encodeURIComponent(title.replace(/\s+/g, "_"));
}

function wikiUrl(title) {
  return `${WIKI_ROOT}${titleToPath(title)}`;
}

function summaryUrl(title) {
  return `${WIKI_SUMMARY_ROOT}${titleToPath(title)}`;
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function makeItem({ answer, clue, category, kind, wikiTitle, aliases = [] }) {
  const normSet = new Set([answer, ...aliases].map(normalize).filter(Boolean));
  return {
    id: `${kind}-${normalize(answer).replace(/\s/g, "-")}`,
    answer,
    clue,
    category,
    kind,
    wikiTitle,
    source: wikiUrl(wikiTitle),
    norms: [...normSet]
  };
}

const capitalItems = capitalRows.map(([country, capital, continent, article = capital, aliases = []]) =>
  makeItem({
    answer: capital,
    clue: country,
    category: `${continent} capital`,
    kind: "political",
    wikiTitle: article,
    aliases
  })
);

const physicalItems = physicalRows.map(([answer, clue, article = answer, aliases = []]) =>
  makeItem({
    answer,
    clue,
    category: "Physical geography",
    kind: "physical",
    wikiTitle: article,
    aliases
  })
);

const politicalItems = politicalRows.map(([answer, clue, article = answer, aliases = []]) =>
  makeItem({
    answer,
    clue,
    category: "Political geography",
    kind: "political",
    wikiTitle: article,
    aliases
  })
);

const quizzes = [
  {
    id: "world-mix",
    title: "Whole World Mix",
    category: "mixed",
    label: "Political + Physical",
    duration: 8 * 60,
    getItems: () => uniqueAnswers(shuffle([...capitalItems, ...physicalItems, ...politicalItems])).slice(0, 60)
  },
  {
    id: "world-capitals",
    title: "Worldwide Capitals",
    category: "political",
    label: "Political Geography",
    duration: 10 * 60,
    getItems: () => capitalItems
  },
  {
    id: "countries-borders",
    title: "Countries and Borders",
    category: "political",
    label: "Political Geography",
    duration: 9 * 60,
    getItems: () => politicalItems
  },
  {
    id: "physical-world",
    title: "Physical World",
    category: "physical",
    label: "Physical Geography",
    duration: 9 * 60,
    getItems: () => physicalItems
  },
  {
    id: "islands-waterways",
    title: "Islands and Waterways",
    category: "physical",
    label: "Physical Geography",
    duration: 6 * 60,
    getItems: () =>
      physicalItems.filter((item) =>
        /ocean|sea|lake|river|strait|canal|island|reef|trench|peninsula/i.test(`${item.answer} ${item.clue}`)
      )
  },
  {
    id: "africa-asia",
    title: "Africa and Asia Capitals",
    category: "political",
    label: "Political Geography",
    duration: 7 * 60,
    getItems: () => capitalItems.filter((item) => /Africa|Asia/.test(item.category))
  },
  {
    id: "europe-americas",
    title: "Europe and Americas Capitals",
    category: "political",
    label: "Political Geography",
    duration: 7 * 60,
    getItems: () => capitalItems.filter((item) => /Europe|America|Caribbean/.test(item.category))
  }
];

const elements = {
  html: document.documentElement,
  quizList: document.querySelector("#quizList"),
  libraryCount: document.querySelector("#libraryCount"),
  search: document.querySelector("#quizSearch"),
  tabs: document.querySelectorAll(".tab"),
  modeButtons: document.querySelectorAll(".mode-option"),
  activeCategory: document.querySelector("#activeCategory"),
  quizTitle: document.querySelector("#quizTitle"),
  scoreNow: document.querySelector("#scoreNow"),
  scoreTotal: document.querySelector("#scoreTotal"),
  timer: document.querySelector("#timer"),
  startBtn: document.querySelector("#startBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  hintBtn: document.querySelector("#hintBtn"),
  giveUpBtn: document.querySelector("#giveUpBtn"),
  answerInput: document.querySelector("#answerInput"),
  progressBar: document.querySelector("#progressBar"),
  quizCountLabel: document.querySelector("#quizCountLabel"),
  streakLabel: document.querySelector("#streakLabel"),
  latestAnswer: document.querySelector("#latestAnswer"),
  resultsCard: document.querySelector("#resultsCard"),
  answerGrid: document.querySelector("#answerGrid"),
  wikiLink: document.querySelector("#wikiLink"),
  sourceType: document.querySelector("#sourceType"),
  sourceTitle: document.querySelector("#sourceTitle"),
  sourceExtract: document.querySelector("#sourceExtract"),
  sourceStack: document.querySelector("#sourceStack"),
  cursor: document.querySelector(".cursor-whale")
};

const state = {
  selectedQuizId: "world-mix",
  filterCategory: "all",
  query: "",
  items: [],
  found: new Set(),
  hinted: new Set(),
  missed: new Set(),
  started: false,
  finished: false,
  streak: 0,
  bestStreak: 0,
  timeLeft: 0,
  timerId: null,
  recent: []
};

const summaryCache = new Map();

const STATS_KEY = "geoquiz-stats";

function loadStats() {
  try {
    return JSON.parse(localStorage.getItem(STATS_KEY)) || {};
  } catch (error) {
    return {};
  }
}

function saveStats() {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    /* storage unavailable — best scores are session-only */
  }
}

let stats = loadStats();

function recordStat(quizId, foundCount, total, timeUsed, completed) {
  const prev = stats[quizId] || {};
  stats[quizId] = {
    total,
    bestFound: Math.max(prev.bestFound || 0, foundCount),
    bestTimeSec: completed
      ? prev.bestTimeSec == null
        ? timeUsed
        : Math.min(prev.bestTimeSec, timeUsed)
      : prev.bestTimeSec ?? null,
    plays: prev.plays || 0
  };
  saveStats();
}

function bumpPlays(quizId) {
  const prev = stats[quizId] || { bestFound: 0, bestTimeSec: null, plays: 0 };
  prev.plays = (prev.plays || 0) + 1;
  stats[quizId] = prev;
  saveStats();
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function uniqueAnswers(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = normalize(item.answer);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainder = Math.max(0, seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function selectedQuiz() {
  return quizzes.find((quiz) => quiz.id === state.selectedQuizId) || quizzes[0];
}

function setupQuiz(keepRecent = false) {
  const quiz = selectedQuiz();
  state.items = quiz.getItems().map((item, index) => ({ ...item, localId: `${quiz.id}-${index}-${item.id}` }));
  state.found.clear();
  state.hinted.clear();
  state.missed.clear();
  state.started = false;
  state.finished = false;
  state.streak = 0;
  state.bestStreak = 0;
  state.timeLeft = quiz.duration;
  if (!keepRecent) {
    state.recent = [];
  }
  window.clearInterval(state.timerId);
  state.timerId = null;
  elements.activeCategory.textContent = quiz.label;
  elements.quizTitle.textContent = quiz.title;
  elements.answerInput.value = "";
  elements.answerInput.disabled = false;
  elements.startBtn.textContent = "Start";
  elements.resultsCard.hidden = true;
  renderAll();
}

function renderLibrary() {
  const normalizedQuery = normalize(state.query);
  const visible = quizzes.filter((quiz) => {
    const categoryMatch = state.filterCategory === "all" || quiz.category === state.filterCategory;
    const queryMatch = !normalizedQuery || normalize(`${quiz.title} ${quiz.label}`).includes(normalizedQuery);
    return categoryMatch && queryMatch;
  });

  elements.libraryCount.textContent = visible.length.toString();
  elements.quizList.innerHTML = visible.length
    ? visible
        .map((quiz) => {
          const count = quiz.getItems().length;
          const isActive = quiz.id === state.selectedQuizId ? " is-active" : "";
          const stat = stats[quiz.id];
          const bestLine =
            stat && stat.bestFound
              ? `Best ${stat.bestFound}/${stat.total}${
                  stat.bestTimeSec != null ? ` &middot; ${formatTime(stat.bestTimeSec)}` : ""
                }`
              : "Not played yet";
          return `
            <button type="button" class="quiz-card${isActive}" data-quiz-id="${quiz.id}">
              <strong>${quiz.title}</strong>
              <span class="pill">${count}</span>
              <small>${quiz.label}</small>
              <em class="quiz-best">${bestLine}</em>
            </button>
          `;
        })
        .join("")
    : '<div class="empty-state">No matches</div>';
}

function renderAnswers() {
  elements.answerGrid.innerHTML = state.items
    .map((item) => {
      const found = state.found.has(item.localId);
      const missed = state.missed.has(item.localId) && !found;
      const hinted = state.hinted.has(item.localId);
      const classes = [
        "answer-tile",
        found ? "is-found" : "",
        missed ? "is-missed" : "",
        hinted && !found && !missed ? "is-hinted" : ""
      ]
        .filter(Boolean)
        .join(" ");
      const hintText = hinted && !found ? makeHint(item.answer) : "";
      const answerText = found || missed ? item.answer : hintText || "________";
      const sourceDisabled = found || missed ? "" : "disabled";
      return `
        <article class="${classes}">
          <div>
            <div class="tile-clue">${item.clue}</div>
            <div class="tile-answer">${answerText}</div>
          </div>
          <button class="tile-source" type="button" data-source-id="${item.localId}" ${sourceDisabled}>Wiki</button>
        </article>
      `;
    })
    .join("");
}

function renderScores() {
  const foundCount = state.found.size;
  const total = state.items.length;
  const percent = total ? Math.round((foundCount / total) * 100) : 0;
  const remaining = state.items.some((item) => !state.found.has(item.localId));
  elements.scoreNow.textContent = foundCount.toString();
  elements.scoreTotal.textContent = total.toString();
  elements.timer.textContent = formatTime(state.timeLeft);
  elements.progressBar.style.width = `${percent}%`;
  elements.quizCountLabel.textContent = `${total} answers`;
  elements.streakLabel.textContent =
    state.bestStreak > state.streak ? `Streak ${state.streak} (best ${state.bestStreak})` : `Streak ${state.streak}`;
  elements.hintBtn.disabled = !remaining;
  elements.giveUpBtn.disabled = !remaining || state.finished;
  if (foundCount === total && total > 0 && !state.finished) {
    elements.latestAnswer.textContent = "Complete";
    finishQuiz("complete");
  }
}

function renderSources() {
  elements.sourceStack.innerHTML = state.recent.length
    ? state.recent
        .slice(0, 6)
        .map(
          (item) => `
            <button class="source-chip" type="button" data-source-id="${item.localId}">
              <span>${item.answer}</span>
              <small>Wiki</small>
            </button>
          `
        )
        .join("")
    : '<div class="empty-state">No revealed answers</div>';
}

function renderAll() {
  renderLibrary();
  renderAnswers();
  renderScores();
  renderSources();
}

function startQuiz() {
  if (state.started || state.finished) {
    return;
  }
  state.started = true;
  bumpPlays(state.selectedQuizId);
  elements.startBtn.textContent = "Running";
  elements.answerInput.focus();
  state.timerId = window.setInterval(() => {
    state.timeLeft -= 1;
    renderScores();
    if (state.timeLeft <= 0) {
      finishQuiz("timeout");
    }
  }, 1000);
}

function finishQuiz(reason = "manual") {
  window.clearInterval(state.timerId);
  state.timerId = null;
  state.started = false;
  elements.startBtn.textContent = "Start";

  if (reason === "manual") {
    return;
  }

  state.finished = true;
  elements.answerInput.disabled = true;

  const total = state.items.length;
  const found = state.found.size;
  const timeUsed = Math.max(0, selectedQuiz().duration - Math.max(0, state.timeLeft));
  recordStat(state.selectedQuizId, found, total, timeUsed, reason === "complete");
  renderLibrary();
  renderScores();
  showResults(reason, { total, found, timeUsed });
}

function showResults(reason, { total, found, timeUsed }) {
  const percent = total ? Math.round((found / total) * 100) : 0;
  const headline =
    reason === "complete" ? "Perfect clear!" : reason === "timeout" ? "Time's up" : "Round revealed";
  const stat = stats[state.selectedQuizId] || {};
  const bestNote =
    stat.bestTimeSec != null ? `Best clear: ${formatTime(stat.bestTimeSec)}` : `Best found: ${stat.bestFound}/${total}`;
  const remaining = found < total;

  elements.resultsCard.innerHTML = `
    <div class="results-head">
      <strong>${headline}</strong>
      <span>${found}/${total} &middot; ${percent}%</span>
    </div>
    <div class="results-stats">
      <span>Time used <strong>${formatTime(timeUsed)}</strong></span>
      <span>Best streak <strong>${state.bestStreak}</strong></span>
      <span>${bestNote}</span>
    </div>
    <div class="results-actions">
      <button type="button" class="primary-action" data-result-action="again">Play again</button>
      ${remaining ? '<button type="button" data-result-action="reveal">Reveal remaining</button>' : ""}
      <button type="button" data-result-action="dismiss">Dismiss</button>
    </div>
  `;
  elements.resultsCard.hidden = false;
}

function revealRemaining() {
  let revealed = false;
  state.items.forEach((item) => {
    if (!state.found.has(item.localId)) {
      state.missed.add(item.localId);
      revealed = true;
    }
  });
  renderAnswers();
  if (!state.finished) {
    finishQuiz("gaveup");
  } else {
    elements.resultsCard.hidden = true;
  }
  return revealed;
}

function resetQuiz() {
  setupQuiz(true);
  setSourceIntro();
}

function makeHint(answer) {
  const visibleChars = answer
    .split("")
    .map((char, index) => {
      if (/[^a-z0-9]/i.test(char)) {
        return char;
      }
      return index === 0 || index === answer.length - 1 ? char : "_";
    })
    .join("");
  return visibleChars;
}

function revealHint() {
  const hiddenItems = state.items.filter((item) => !state.found.has(item.localId) && !state.hinted.has(item.localId));
  const fallbackHidden = state.items.filter((item) => !state.found.has(item.localId));
  const pool = hiddenItems.length ? hiddenItems : fallbackHidden;
  if (!pool.length) {
    return;
  }
  const item = pool[Math.floor(Math.random() * pool.length)];
  state.hinted.add(item.localId);
  elements.latestAnswer.textContent = `Hint: ${item.clue}`;
  pulseCursor("is-wrong");
  renderAnswers();
}

function answerMatches(input, item) {
  const normalized = normalize(input);
  return item.norms.includes(normalized);
}

function handleAnswerInput(event) {
  const value = event.target.value;
  if (!value.trim()) {
    return;
  }
  const match = state.items.find((item) => !state.found.has(item.localId) && answerMatches(value, item));
  if (!match) {
    return;
  }
  state.found.add(match.localId);
  state.hinted.delete(match.localId);
  state.missed.delete(match.localId);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.recent = [match, ...state.recent.filter((item) => item.localId !== match.localId)];
  recordStat(
    state.selectedQuizId,
    state.found.size,
    state.items.length,
    Math.max(0, selectedQuiz().duration - Math.max(0, state.timeLeft)),
    state.found.size === state.items.length
  );
  elements.answerInput.value = "";
  elements.latestAnswer.textContent = match.answer;
  pulseCursor("is-correct");
  renderAll();
  showSource(match);
}

function handleAnswerSubmit(event) {
  if (event.key !== "Enter") {
    return;
  }
  const value = elements.answerInput.value;
  if (!value.trim()) {
    return;
  }
  const matched = state.items.some((item) => state.found.has(item.localId) && answerMatches(value, item));
  if (!matched) {
    state.streak = 0;
    pulseCursor("is-wrong");
    elements.latestAnswer.textContent = "Try another spelling";
    renderScores();
  }
}

function findItem(localId) {
  return state.items.find((item) => item.localId === localId) || state.recent.find((item) => item.localId === localId);
}

async function showSource(item) {
  elements.wikiLink.href = item.source;
  elements.sourceType.textContent = item.category;
  elements.sourceTitle.textContent = item.answer;
  elements.sourceExtract.textContent = "Loading Wikipedia summary...";

  if (summaryCache.has(item.wikiTitle)) {
    elements.sourceExtract.textContent = summaryCache.get(item.wikiTitle);
    return;
  }

  try {
    const response = await fetch(summaryUrl(item.wikiTitle), {
      headers: { Accept: "application/json" }
    });
    if (!response.ok) {
      throw new Error(`Wikipedia returned ${response.status}`);
    }
    const data = await response.json();
    const extract = data.extract || "Wikipedia article available.";
    summaryCache.set(item.wikiTitle, extract);
    elements.sourceTitle.textContent = data.title || item.answer;
    elements.sourceExtract.textContent = extract;
    if (data.content_urls?.desktop?.page) {
      elements.wikiLink.href = data.content_urls.desktop.page;
    }
  } catch (error) {
    elements.sourceExtract.textContent = "Wikipedia source link is ready. Summary loading is unavailable in this session.";
  }
}

function setSourceIntro() {
  elements.wikiLink.href = "https://www.wikipedia.org/";
  elements.sourceType.textContent = "Source-backed quiz data";
  elements.sourceTitle.textContent = "Wikipedia";
  elements.sourceExtract.textContent = "Revealed answers show the matching Wikipedia article summary here.";
  renderSources();
}

function setMode(mode) {
  elements.html.dataset.mode = mode;
  localStorage.setItem("geoquiz-mode", mode);
  elements.modeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.modeValue === mode);
  });
}

function setupCursor() {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
  });

  document.addEventListener("pointerover", (event) => {
    const target = event.target;
    const interactive = target.closest?.("button, a, .quiz-card, .source-chip");
    const input = target.closest?.("input");
    elements.cursor.classList.toggle("is-interactive", Boolean(interactive));
    elements.cursor.classList.toggle("is-input", Boolean(input));
  });

  function animate() {
    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    elements.cursor.style.left = `${currentX}px`;
    elements.cursor.style.top = `${currentY}px`;
    requestAnimationFrame(animate);
  }

  animate();
}

let cursorPulseId = null;

function pulseCursor(className) {
  elements.cursor.classList.remove("is-correct", "is-wrong");
  elements.cursor.classList.add(className);
  window.clearTimeout(cursorPulseId);
  cursorPulseId = window.setTimeout(() => {
    elements.cursor.classList.remove("is-correct", "is-wrong");
  }, 520);
}

elements.quizList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quiz-id]");
  if (!button) {
    return;
  }
  state.selectedQuizId = button.dataset.quizId;
  setupQuiz();
  setSourceIntro();
});

elements.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.filterCategory = tab.dataset.category;
    elements.tabs.forEach((button) => button.classList.toggle("is-active", button === tab));
    renderLibrary();
  });
});

elements.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderLibrary();
});

elements.modeButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.modeValue));
});

elements.startBtn.addEventListener("click", startQuiz);
elements.resetBtn.addEventListener("click", resetQuiz);
elements.hintBtn.addEventListener("click", revealHint);
elements.giveUpBtn.addEventListener("click", revealRemaining);
elements.answerInput.addEventListener("input", handleAnswerInput);
elements.answerInput.addEventListener("keydown", handleAnswerSubmit);

elements.resultsCard.addEventListener("click", (event) => {
  const action = event.target.closest("[data-result-action]")?.dataset.resultAction;
  if (!action) {
    return;
  }
  if (action === "again") {
    resetQuiz();
    startQuiz();
  } else if (action === "reveal") {
    revealRemaining();
  } else if (action === "dismiss") {
    elements.resultsCard.hidden = true;
  }
});

document.addEventListener("click", (event) => {
  const sourceButton = event.target.closest("[data-source-id]");
  if (!sourceButton || sourceButton.disabled) {
    return;
  }
  const item = findItem(sourceButton.dataset.sourceId);
  if (item) {
    showSource(item);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea")) {
    return;
  }
  if (event.key === " ") {
    event.preventDefault();
    startQuiz();
  }
});

setMode(localStorage.getItem("geoquiz-mode") || "dynamic");
setupCursor();
setupQuiz();
setSourceIntro();
