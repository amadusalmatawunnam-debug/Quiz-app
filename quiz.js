/* =========================================================
   QUESTION DATABASE
   Add new questions to this array.
========================================================= */

const questionBank = [
  {
    id: 1,
    category: "Nutrition",
    difficulty: "Easy",
    question: "What is the main function of carbohydrates?",
    options: ["Energy production", "Muscle contraction", "Bone formation", "Hormone regulation"],
    answer: "Energy production",
    explanation: "Carbohydrates are the body's primary source of energy."
  },
  {
    id: 2,
    category: "Nutrition",
    difficulty: "Medium",
    question: "Which vitamin is commonly produced when skin is exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin D", "Vitamin E"],
    answer: "Vitamin D",
    explanation: "Sunlight helps the skin synthesize vitamin D."
  },
  {
    id: 3,
    category: "Nutrition",
    difficulty: "Easy",
    question: "Which nutrient is essential for tissue growth and repair?",
    options: ["Protein", "Calcium", "Iron", "Magnesium"],
    answer: "Protein",
    explanation: "Proteins provide amino acids needed for growth and repair."
  },
  {
    id: 4,
    category: "Nutrition",
    difficulty: "Hard",
    question: "Which mineral is important for hemoglobin formation?",
    options: ["Iron", "Copper", "Zinc", "Cobalt"],
    answer: "Iron",
    explanation: "Iron is a key component of hemoglobin."
  },
  {
    id: 5,
    category: "Nutrition",
    difficulty: "Medium",
    question: "Which food is generally highest in dietary fiber?",
    options: ["Whole grains", "Lean meat", "Olive oil", "White rice"],
    answer: "Whole grains",
    explanation: "Whole grains contain substantial dietary fiber."
  },
  {
    id: 6,
    category: "Nutrition",
    difficulty: "Easy",
    question: "What is the body's largest organ?",
    options: ["Skin", "Liver", "Brain", "Intestines"],
    answer: "Skin",
    explanation: "The skin is the body's largest organ."
  },
  {
    id: 7,
    category: "Nutrition",
    difficulty: "Medium",
    question: "Which nutrient provides the most calories per gram?",
    options: ["Fat", "Protein", "Carbohydrate", "Fiber"],
    answer: "Fat",
    explanation: "Fat provides approximately nine calories per gram."
  },
  {
    id: 8,
    category: "Nutrition",
    difficulty: "Easy",
    question: "Which drink is essential for hydration?",
    options: ["Water", "Coconut milk", "Coffee", "Juice"],
    answer: "Water",
    explanation: "Water is essential for maintaining fluid balance."
  },
  {
    id: 9,
    category: "Nutrition",
    difficulty: "Hard",
    question: "What does BMI commonly compare?",
    options: ["Weight and height", "Waist and hip measurements", "Muscle and fat ratio", "Age and metabolism"],
    answer: "Weight and height",
    explanation: "BMI is calculated using body weight and height."
  },
  {
    id: 10,
    category: "Nutrition",
    difficulty: "Medium",
    question: "Which vitamin supports normal blood clotting?",
    options: ["Vitamin K", "Vitamin C", "Vitamin B12", "Vitamin B6"],
    answer: "Vitamin K",
    explanation: "Vitamin K is involved in blood-clotting processes."
  }
];

/* Generate additional sample questions for the other categories. */
const categoryData = {
  "Data Analytics": [
    ["What does SQL commonly manage?", "Relational databases"],
    ["What is a dashboard used for?", "Displaying key metrics"],
    ["What does a bar chart compare?", "Categories"],
    ["What is data cleaning?", "Fixing inaccurate or inconsistent data"],
    ["What is a KPI?", "Key Performance Indicator"],
    ["What does the mean represent?", "Average value"],
    ["What is a spreadsheet cell?", "Intersection of a row and column"],
    ["What is data visualization?", "A graphical representation of data"],
    ["What does ETL stand for?", "Extract, Transform, Load"],
    ["What is a trend?", "A general direction in data"]
  ],
  Cybersecurity: [
    ["What is phishing?", "A fraudulent attempt to obtain information"],
    ["What does MFA add?", "Multiple verification steps"],
    ["What is malware?", "Malicious software"],
    ["What does HTTPS protect?", "Web communication"],
    ["What is a firewall?", "A traffic-filtering security system"],
    ["What is encryption?", "Converting data into protected form"],
    ["What is ransomware?", "Malware that demands payment"],
    ["What is a strong password?", "Long, unique, and difficult to guess"],
    ["What is social engineering?", "Manipulating people to reveal information"],
    ["What should you do with suspicious links?", "Avoid opening them"]
  ],
  "Public Health": [
    ["What is vaccination?", "Training the immune system"],
    ["What is epidemiology?", "The study of disease patterns"],
    ["What is sanitation?", "Maintaining hygienic conditions"],
    ["What is health promotion?", "Helping people improve health"],
    ["What is an outbreak?", "A sudden increase in cases"],
    ["What is prevention?", "Action to reduce disease risk"],
    ["Why is clean water important?", "Preventing waterborne disease"],
    ["What is mortality?", "Death in a population"],
    ["What is health surveillance?", "Ongoing collection of health data"],
    ["What is a risk factor?", "A condition associated with increased risk"]
  ],
  "Computer Science": [
    ["What is an algorithm?", "A step-by-step problem-solving procedure"],
    ["What does CPU stand for?", "Central Processing Unit"],
    ["What is a variable?", "A named storage location"],
    ["What is HTML used for?", "Structuring web pages"],
    ["What is recursion?", "A function calling itself"],
    ["What is debugging?", "Finding and fixing errors"],
    ["What is an array?", "An ordered collection of values"],
    ["What does API mean?", "Application Programming Interface"],
    ["What is binary?", "A number system using 0 and 1"],
    ["What is an operating system?", "Software that manages computer resources"]
  ],
  "Information Technology": [
    ["What is cloud computing?", "On-demand computing over a network"],
    ["What does RAM provide?", "Temporary working memory"],
    ["What is a LAN?", "Local Area Network"],
    ["What is a database?", "An organized collection of data"],
    ["What is an IP address?", "An identifier for a network device"],
    ["What is virtualization?", "Creating simulated computing environments"],
    ["What is a backup?", "A copy used for recovery"],
    ["What is bandwidth?", "Data transfer capacity"],
    ["What is troubleshooting?", "Diagnosing and resolving problems"],
    ["What is open-source software?", "Software with source code available for modification"]
  ],
  Mathematics: [
    ["What is 7 × 8?", "56"],
    ["What is the square root of 81?", "9"],
    ["What is a triangle's angle sum?", "180°"],
    ["What is a prime number?", "A number with exactly two factors"],
    ["What is 15% of 100?", "15"],
    ["What is perimeter?", "Distance around a shape"],
    ["What is 3²?", "9"],
    ["What is a fraction?", "A part of a whole"],
    ["What is π approximately?", "3.14"],
    ["What is an equation?", "A statement that two expressions are equal"]
  ],
  Statistics: [
    ["What is the median?", "The middle ordered value"],
    ["What is the mode?", "The most frequent value"],
    ["What does probability measure?", "The likelihood of an event"],
    ["What is a sample?", "A subset of a population"],
    ["What is standard deviation?", "A measure of spread"],
    ["What is correlation?", "Association between variables"],
    ["What is a histogram used for?", "Displaying numerical distributions"],
    ["What is a population?", "The complete group being studied"],
    ["What is a variable?", "A characteristic that can take different values"],
    ["What is bias?", "Systematic distortion in results"]
  ],
  "General Knowledge": [
    ["What is the capital of France?", "Paris"],
    ["Which planet is known as the Red Planet?", "Mars"],
    ["How many continents are commonly recognized?", "7"],
    ["What is H2O?", "Water"],
    ["Who wrote Romeo and Juliet?", "William Shakespeare"],
    ["Which ocean is the largest?", "Pacific Ocean"],
    ["What gas do humans breathe in for respiration?", "Oxygen"],
    ["How many days are in a leap year?", "366"],
    ["What is the fastest land animal?", "Cheetah"],
    ["Which instrument measures temperature?", "Thermometer"]
  ]
};

const icons = {
  Nutrition: "🥗",
  "Data Analytics": "📊",
  Cybersecurity: "🔐",
  "Public Health": "🏥",
  "Computer Science": "💻",
  "Information Technology": "🖥️",
  Mathematics: "📐",
  Statistics: "📈",
  "General Knowledge": "🌍"
};

const descriptions = {
  Nutrition: "Understand food, nutrients, and healthy living.",
  "Data Analytics": "Learn how data becomes useful insight.",
  Cybersecurity: "Practice digital safety and security concepts.",
  "Public Health": "Explore health, prevention, and communities.",
  "Computer Science": "Test your programming and computing knowledge.",
  "Information Technology": "Explore networks, systems, and technology.",
  Mathematics: "Challenge yourself with mathematical reasoning.",
  Statistics: "Understand data, probability, and variation.",
  "General Knowledge": "A broad mix of interesting facts."
};

let newId = 11;

// Function to generate tricky wrong answers
function generateTrickyAnswers(correctAnswer, category) {
  const trickAnswers = {
    "Data Analytics": [
      "NoSQL databases", "CSV files", "Data warehouses",
      "Organizing visual elements", "Creating charts", "Analyzing reports",
      "Removing outliers", "Normalizing data", "Validating sources",
      "Key Result Indicator", "Knowledge Performance Index", "Key Progress Indicator",
      "Median value", "Mode value", "Range value",
      "A row and header", "A column and value", "A label and number",
      "Statistical visualization", "Interactive representation", "Raw data display",
      "Export, Transform, Load", "Encode, Test, Launch", "Examine, Track, Link",
      "A pattern change", "A statistical anomaly", "A data point value"
    ],
    "Cybersecurity": [
      "Email spoofing", "Website cloning", "Password theft",
      "Two-factor verification", "Multi-channel security", "Dual authentication",
      "Spyware infection", "Ransomware attack", "Trojan virus",
      "HTTP connection", "DNS communication", "FTP transfer",
      "Antivirus software", "Router protection", "VPN encryption",
      "Data compression", "Code obfuscation", "Access restriction",
      "Spyware that freezes files", "Adware that locks devices", "Trojan that steals data",
      "Short and simple", "Common and memorable", "Frequently changed",
      "Phishing emails", "Hacking systems", "Impersonation tactics",
      "Clicking safe links", "Reporting to IT", "Sharing with colleagues"
    ],
    "Public Health": [
      "Treating disease", "Curing infection", "Preventing symptoms",
      "Studying transmission", "Analyzing treatments", "Tracking mutations",
      "Reducing waste", "Using antibiotics", "Improving storage",
      "Improving health conditions", "Treating existing diseases", "Curing infections",
      "Cases staying same", "Cases decreasing gradually", "Cases fluctuating",
      "Treating disease", "Managing symptoms", "Early detection",
      "Preventing pollution", "Improving infrastructure", "Treating illness",
      "Birth rate change", "Population decline", "Disease rate",
      "Collecting health records", "Monitoring public trends", "Tracking infections",
      "A genetic condition", "A lifestyle choice", "An environmental factor"
    ],
    "Computer Science": [
      "A data structure", "A sorting method", "A program design",
      "Graphics Processing Unit", "Central Processing Core", "Computational Processing Unit",
      "An assigned value", "A function parameter", "A data type",
      "Styling web pages", "Creating databases", "Validating forms",
      "Function repetition", "Loop iteration", "Data reduction",
      "Testing software", "Optimizing code", "Documenting errors",
      "A list of items", "A set of data", "A hash table",
      "Application Process Interface", "Automated Programming Interface", "Advanced Protocol Interface",
      "A coding language", "A number format", "A logic system",
      "Software management", "Computer hardware", "Data storage"
    ],
    "Information Technology": [
      "Local computing resources", "Dedicated server access", "Physical storage",
      "Temporary disk memory", "Cache memory", "Virtual memory",
      "Wide Area Network", "Metropolitan Area Network", "Personal Area Network",
      "A file collection", "A data warehouse", "A spreadsheet",
      "A MAC address", "A gateway address", "A server address",
      "Emulating services", "Distributing resources", "Cloning systems",
      "A data snapshot", "A system clone", "A file archive",
      "Processing speed", "Signal strength", "Data compression",
      "Fixing issues", "Preventing failures", "Updating systems",
      "Proprietary and restricted", "Community-developed and licensed", "Commercially supported only"
    ],
    "Mathematics": [
      "48", "64", "63",
      "8", "10", "6.5",
      "90°", "360°", "270°",
      "A number with one factor", "A number divisible by itself", "A number with many factors",
      "10", "20", "25",
      "Area of a shape", "Width of a shape", "Height of a shape",
      "6", "27", "8",
      "A whole piece", "A decimal point", "A division result",
      "3.16", "2.14", "3.41",
      "A formula statement", "A hypothesis test", "A comparison operator"
    ],
    "Statistics": [
      "The average value", "The most common value", "The range middle",
      "The highest value", "The most occurring value", "The lowest value",
      "Event possibility", "Sample certainty", "Data consistency",
      "The entire group", "A random group", "The mean calculation",
      "Variance measurement", "Range calculation", "Coefficient value",
      "Causation strength", "Regression coefficient", "Variance relationship",
      "Pie chart display", "Bar chart display", "Frequency polygon",
      "A subset analyzed", "The entire studied group", "A random selection",
      "A changing value", "A static parameter", "A constant number",
      "Random error", "Calculation error", "Sampling error"
    ],
    "General Knowledge": [
      "London", "Berlin", "Madrid",
      "Venus", "Jupiter", "Saturn",
      "6", "8", "5",
      "Hydrogen dioxide", "Oxygen compound", "Methane",
      "Christopher Marlowe", "Ben Jonson", "Mary Shelley",
      "Atlantic Ocean", "Indian Ocean", "Arctic Ocean",
      "Nitrogen", "Carbon dioxide", "Hydrogen",
      "365", "365.25", "364",
      "Gazelle", "Pronghorn", "Greyhound",
      "Barometer", "Hygrometer", "Anemometer"
    ]
  };

  const categoryAnswers = trickAnswers[category] || [
    "A related but different concept",
    "A similar but incorrect option",
    "A plausible but wrong answer"
  ];

  const shuffled = categoryAnswers.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

Object.entries(categoryData).forEach(([category, items]) => {
  items.forEach(([question, answer], index) => {
    const wrongAnswers = generateTrickyAnswers(answer, category);

    questionBank.push({
      id: newId++,
      category,
      difficulty: ["Easy", "Medium", "Hard"][index % 3],
      question,
      options: [answer, ...wrongAnswers],
      answer,
      explanation: `The correct answer is ${answer}.`
    });
  });
});

/* =========================================================
   APPLICATION UTILITIES
========================================================= */

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function shuffle(array) {
  return [...array].sort(() => Math.random() - .5);
}

function getCategories() {
  return [...new Set(questionBank.map(item => item.category))];
}

function getUser() {
  let username = localStorage.getItem("quizoraUsername");

  if (!username) {
    username = prompt("Welcome to Quizora! Enter your username:");
    username = username && username.trim() ? username.trim() : "Learner";
    localStorage.setItem("quizoraUsername", username);
  }

  return username;
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remaining = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remaining}`;
}

function showSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/* =========================================================
   THEME AND NAVIGATION
========================================================= */

function applyTheme() {
  const theme = localStorage.getItem("quizoraTheme") || "light";
  document.documentElement.dataset.theme = theme;

  const toggle = $("#themeToggle");
  if (toggle) toggle.textContent = theme === "dark" ? "☀" : "☾";
}

$("#themeToggle")?.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  localStorage.setItem("quizoraTheme", current === "dark" ? "light" : "dark");
  applyTheme();
});

$("#menuToggle")?.addEventListener("click", () => {
  $("#mainNav").classList.toggle("open");
});

$$("[data-go]").forEach(button => {
  button.addEventListener("click", () => showSection(button.dataset.go));
});

applyTheme();
getUser();

/* =========================================================
   CATEGORY DISPLAY
========================================================= */

function makeCategoryCard(category) {
  const count = questionBank.filter(item => item.category === category).length;
  const info = descriptions[category] || "Explore this educational topic.";

  return `
    <article class="card category-card">
      <div class="category-icon">${icons[category] || "📚"}</div>
      <h3>${category}</h3>
      <p>${info}</p>
      <div class="category-meta">
        <span>${count} questions</span>
        <span>Easy · Medium · Hard</span>
      </div>
      <button class="button primary category-start" data-category="${category}">
        Start Quiz
      </button>
    </article>
  `;
}

function renderCategories() {
  const search = ($("#categorySearch")?.value || "").toLowerCase();
  const difficulty = $("#difficultyFilter")?.value || "";

  const categories = getCategories().filter(category => {
    const matchesSearch = category.toLowerCase().includes(search);
    const matchesDifficulty = !difficulty ||
      questionBank.some(item =>
        item.category === category && item.difficulty === difficulty
      );

    return matchesSearch && matchesDifficulty;
  });

  $("#categoryList").innerHTML = categories.map(makeCategoryCard).join("");

  $$(".category-start").forEach(button => {
    button.addEventListener("click", () => {
      $("#setupCategory").value = button.dataset.category;
      showSection("quiz");
    });
  });
}

$("#categorySearch")?.addEventListener("input", renderCategories);
$("#difficultyFilter")?.addEventListener("change", renderCategories);

if ($("#categoryList")) {
  $("#questionCount").textContent = `${questionBank.length}+`;
  $("#categoryCount").textContent = getCategories().length;
  $("#setupCategory").innerHTML = getCategories()
    .map(category => `<option>${category}</option>`)
    .join("");
  renderCategories();
}

/* =========================================================
   QUIZ ENGINE
========================================================= */

let quiz = {
  questions: [],
  answers: [],
  current: 0,
  remaining: 600,
  totalTime: 600,
  timer: null,
  category: "",
  difficulty: ""
};

function renderQuestion() {
  const question = quiz.questions[quiz.current];
  const total = quiz.questions.length;

  $("#questionCounter").textContent = `Question ${quiz.current + 1} of ${total}`;
  $("#progressBar").style.width = `${((quiz.current + 1) / total) * 100}%`;
  $("#quizCategory").textContent = `${question.category} · ${question.difficulty}`;
  $("#questionText").textContent = question.question;

  $("#answerOptions").innerHTML = question.options.map((option, index) => `
    <label class="answer-option ${quiz.answers[quiz.current] === option ? "selected" : ""}">
      <input type="radio" name="answer" value="${option}"
        ${quiz.answers[quiz.current] === option ? "checked" : ""}>
      <strong>${String.fromCharCode(65 + index)}.</strong> ${option}
    </label>
  `).join("");

  $$("#answerOptions input").forEach(input => {
    input.addEventListener("change", () => {
      quiz.answers[quiz.current] = input.value;
      renderQuestion();
    });
  });

  $("#previousButton").disabled = quiz.current === 0;
  $("#nextButton").classList.toggle("hidden", quiz.current === total - 1);
  $("#submitButton").classList.toggle("hidden", quiz.current !== total - 1);
}

function beginTimer() {
  clearInterval(quiz.timer);

  quiz.timer = setInterval(() => {
    quiz.remaining--;
    $("#timer").textContent = formatTime(quiz.remaining);

    if (quiz.remaining <= 60) {
      $("#timer").classList.add("warning");
    }

    if (quiz.remaining <= 0) {
      clearInterval(quiz.timer);
      submitQuiz(true);
    }
  }, 1000);
}

function submitQuiz(autoSubmit = false) {
  const unanswered = quiz.answers.filter(answer => !answer).length;

  if (!autoSubmit && unanswered > 0) {
    const proceed = confirm(
      `You have ${unanswered} unanswered question(s). Submit anyway?`
    );

    if (!proceed) return;
  }

  clearInterval(quiz.timer);

  const correct = quiz.questions.filter((question, index) =>
    question.answer === quiz.answers[index]
  ).length;

  const percentage = Math.round((correct / quiz.questions.length) * 100);

  const grade =
    percentage >= 90 ? "Excellent" :
    percentage >= 80 ? "Very Good" :
    percentage >= 70 ? "Good" :
    percentage >= 60 ? "Fair" :
    "Needs Improvement";

  const result = {
    username: getUser(),
    category: quiz.category,
    difficulty: quiz.difficulty || "Mixed",
    total: quiz.questions.length,
    correct,
    incorrect: quiz.questions.length - correct,
    percentage,
    grade,
    timeUsed: quiz.totalTime - quiz.remaining,
    date: new Date().toLocaleDateString(),
    questions: quiz.questions.map((question, index) => ({
      ...question,
      selected: quiz.answers[index] || "Not answered"
    }))
  };

  const history = JSON.parse(localStorage.getItem("quizoraHistory") || "[]");
  history.unshift(result);
  localStorage.setItem("quizoraHistory", JSON.stringify(history.slice(0, 50)));

  showResults(result);
}

$("#quizSetupForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const category = $("#setupCategory").value;
  const difficulty = $("#setupDifficulty").value;
  const requestedAmount = Number($("#setupAmount").value);

  const available = questionBank.filter(question =>
    question.category === category &&
    (!difficulty || question.difficulty === difficulty)
  );

  const amount = Math.min(requestedAmount, available.length);

  if (!amount) {
    alert("No questions match those settings.");
    return;
  }

  quiz.questions = available
    .slice(0, amount)
    .map(question => ({
      ...question,
      options: shuffle(question.options)
    }));

  quiz.answers = [];
  quiz.current = 0;
  quiz.category = category;
  quiz.difficulty = difficulty;
  quiz.totalTime = amount === 10 ? 600 : Math.max(60, amount * 60);
  quiz.remaining = quiz.totalTime;

  $("#setupPanel").classList.add("hidden");
  $("#quizPanel").classList.remove("hidden");
  $("#timer").textContent = formatTime(quiz.remaining);

  renderQuestion();
  beginTimer();
});

$("#previousButton")?.addEventListener("click", () => {
  if (quiz.current > 0) {
    quiz.current--;
    renderQuestion();
  }
});

$("#nextButton")?.addEventListener("click", () => {
  if (quiz.current < quiz.questions.length - 1) {
    quiz.current++;
    renderQuestion();
  }
});

$("#submitButton")?.addEventListener("click", () => submitQuiz());

/* =========================================================
   RESULTS AND ANSWER REVIEW
========================================================= */

function showResults(result) {
  $("#setupPanel")?.classList.add("hidden");
  $("#quizPanel")?.classList.add("hidden");

  showSection("results");

  $("#resultsContainer").innerHTML = `
    <section class="results-card">
      <p class="eyebrow">QUIZ COMPLETED</p>
      <h1>Great work, ${result.username}!</h1>

      <div class="score-circle" style="--score:${result.percentage}%">
        <strong>${result.percentage}%</strong>
      </div>

      <h2>${result.correct} / ${result.total}</h2>
      <p>${result.grade}</p>

      <div class="stats-grid">
        <div class="stat-card"><strong>${result.correct}</strong>Correct</div>
        <div class="stat-card"><strong>${result.incorrect}</strong>Wrong</div>
        <div class="stat-card"><strong>${formatTime(result.timeUsed)}</strong>Time used</div>
        <div class="stat-card"><strong>${result.percentage}%</strong>Score</div>
      </div>

      <div class="result-actions">
        <button class="button primary" id="retakeButton">Retake Quiz</button>
        <button class="button secondary" data-go="categories">Try Another Category</button>
        <button class="button secondary" data-go="home">Return Home</button>
      </div>
    </section>
  `;

  $("#reviewContainer").innerHTML = `
    <h2>Answer review</h2>
    ${result.questions.map((question, index) => {
      const isCorrect = question.selected === question.answer;

      return `
        <article class="review-item ${isCorrect ? "correct" : "incorrect"}">
          <strong>${index + 1}. ${question.question}</strong>
          <p>Your answer: ${question.selected}</p>
          <p>Correct answer: ${question.answer}</p>
          <p>${question.explanation}</p>
        </article>
      `;
    }).join("")}
  `;

  $("#retakeButton").addEventListener("click", () => {
    $("#setupCategory").value = result.category;
    showSection("quiz");
  });

  $$("[data-go]").forEach(button => {
    button.addEventListener("click", () => showSection(button.dataset.go));
  });
}

/* =========================================================
   DASHBOARD
========================================================= */

function renderDashboard() {
  const history = JSON.parse(localStorage.getItem("quizoraHistory") || "[]");

  $("#dashboardUser").textContent = getUser();

  const quizzes = history.length;
  const average = quizzes
    ? Math.round(history.reduce((sum, item) => sum + item.percentage, 0) / quizzes)
    : 0;

  const highest = quizzes
    ? Math.max(...history.map(item => item.percentage))
    : 0;

  const totalQuestions = history.reduce((sum, item) => sum + item.total, 0);
  const totalCorrect = history.reduce((sum, item) => sum + item.correct, 0);

  $("#dashboardStats").innerHTML = `
    <div class="stat-card"><strong>${quizzes}</strong>Quizzes completed</div>
    <div class="stat-card"><strong>${average}%</strong>Average score</div>
    <div class="stat-card"><strong>${highest}%</strong>Highest score</div>
    <div class="stat-card"><strong>${totalCorrect}/${totalQuestions}</strong>Correct answers</div>
  `;

  $("#historyList").innerHTML = history.length
    ? history.map(item => `
      <div class="history-row">
        <span>
          <strong>${item.category}</strong><br>
          <small>${item.date}</small>
        </span>
        <strong>${item.percentage}%</strong>
      </div>
    `).join("")
    : "<p>No quizzes completed yet. Start your first quiz!</p>";
}

/* =========================================================
   LEADERBOARD
========================================================= */

function renderLeaderboard() {
  const sampleScores = [
    { username: "Alex", percentage: 98, category: "Computer Science", date: "08/10/2026" },
    { username: "Jordan", percentage: 94, category: "Cybersecurity", date: "08/12/2026" },
    { username: "Taylor", percentage: 91, category: "Statistics", date: "08/13/2026" },
    { username: "Morgan", percentage: 88, category: "Nutrition", date: "08/14/2026" },
    { username: "Riley", percentage: 84, category: "Mathematics", date: "08/15/2026" }
  ];

  const history = JSON.parse(localStorage.getItem("quizoraHistory") || "[]");

  const userScores = history.map(item => ({
    username: item.username,
    percentage: item.percentage,
    category: item.category,
    date: item.date
  }));

  const scores = [...sampleScores, ...userScores]
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 20);

  $("#leaderboardBody").innerHTML = scores.map((item, index) => `
    <tr>
      <td><strong>${index + 1}</strong></td>
      <td>${item.username}</td>
      <td><strong>${item.percentage}%</strong></td>
      <td>${item.category}</td>
      <td>${item.date}</td>
    </tr>
  `).join("");
}

/* =========================================================
   INITIALIZATION
========================================================= */

function initializeDashboardAndLeaderboard() {
  if ($("#dashboardStats")) renderDashboard();
  if ($("#leaderboardBody")) renderLeaderboard();
}

initializeDashboardAndLeaderboard();
