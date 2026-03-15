/* ============================================================
   ECOS Maladies Systémiques Trainer — script.js
   ============================================================ */

// ─── State ────────────────────────────────────────────────────
const state = {
  mode: "home",           // home | review | practice
  reviewIndex: 0,
  reviewOrder: [],
  isFlipped: false,
  practice: {
    score: 0,
    total: 0,
    questionType: null,   // 1 | 2
    currentDisease: null,
    selectedAnswers: [],
    answered: false,
  }
};

// ─── DOM helpers ──────────────────────────────────────────────
const $ = id => document.getElementById(id);
const show = el => { if (el) el.classList.remove("hidden"); };
const hide = el => { if (el) el.classList.add("hidden"); };

function setScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const screen = document.getElementById("screen-" + name);
  if (screen) {
    screen.classList.add("active");
    screen.scrollTop = 0;
  }
  state.mode = name;
}

// ─── Shuffle utility ─────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr, n) {
  return shuffle(arr).slice(0, n);
}

// ─── HOME ─────────────────────────────────────────────────────
$("btn-review").addEventListener("click", () => startReview());
$("btn-practice").addEventListener("click", () => startPractice());
$("btn-back-review").addEventListener("click", () => setScreen("home"));
$("btn-back-practice").addEventListener("click", () => setScreen("home"));
$("btn-reset-practice").addEventListener("click", () => startPractice());

// ─── REVIEW MODE ─────────────────────────────────────────────
function startReview() {
  state.reviewOrder = shuffle([...Array(DISEASES.length).keys()]);
  state.reviewIndex = 0;
  state.isFlipped = false;
  setScreen("review");
  renderCard();
}

function renderCard() {
  const idx = state.reviewOrder[state.reviewIndex];
  const d = DISEASES[idx];
  state.isFlipped = false;

  const card = $("flashcard");
  card.classList.remove("flipped");

  // Front
  $("card-front-name").textContent = d.name;
  $("card-front-abbr").textContent = d.abbr;
  $("card-front-category").textContent = d.category;
  $("card-front-hint").textContent = "Cliquez pour révéler le profil clinique";

  // Set accent color
  card.style.setProperty("--card-accent", d.color);

  // Back — key pattern
  const patternList = $("card-back-pattern");
  patternList.innerHTML = d.keyPattern
    .map(s => `<li><span class="bullet-dot" style="background:${d.color}"></span>${s}</li>`)
    .join("");

  $("card-back-clue").textContent = d.ecosClue;

  // Counter
  $("review-counter").textContent =
    `${state.reviewIndex + 1} / ${DISEASES.length}`;

  updateReviewNav();
  animateCardIn();
}

function animateCardIn() {
  const card = $("flashcard");
  card.classList.remove("slide-in");
  void card.offsetWidth; // reflow
  card.classList.add("slide-in");
  // Remove class after animation so it never blocks the flip transform
  card.addEventListener("animationend", () => {
    card.classList.remove("slide-in");
  }, { once: true });
}

$("flashcard").addEventListener("click", () => {
  if (state.isFlipped) return;
  state.isFlipped = true;
  $("flashcard").classList.add("flipped");
});

$("btn-prev-card").addEventListener("click", () => {
  if (state.reviewIndex > 0) {
    state.reviewIndex--;
    renderCard();
  }
});

$("btn-next-card").addEventListener("click", () => {
  if (state.reviewIndex < DISEASES.length - 1) {
    state.reviewIndex++;
    renderCard();
  }
});

$("btn-shuffle-cards").addEventListener("click", () => {
  state.reviewOrder = shuffle([...Array(DISEASES.length).keys()]);
  state.reviewIndex = 0;
  renderCard();
  showToast("Cartes mélangées !");
});

function updateReviewNav() {
  $("btn-prev-card").disabled = state.reviewIndex === 0;
  $("btn-next-card").disabled = state.reviewIndex === DISEASES.length - 1;
}

// ─── PRACTICE MODE ───────────────────────────────────────────
function startPractice() {
  state.practice.score = 0;
  state.practice.total = 0;
  setScreen("practice");
  updateScoreDisplay();
  generateQuestion();
}

function generateQuestion() {
  hide($("answer-feedback"));
  hide($("btn-next-question"));
  show($("question-area"));

  state.practice.answered = false;
  state.practice.selectedAnswers = [];

  // Random type
  state.practice.questionType = Math.random() < 0.55 ? 1 : 2;

  const diseaseIdx = Math.floor(Math.random() * DISEASES.length);
  state.practice.currentDisease = DISEASES[diseaseIdx];

  if (state.practice.questionType === 1) {
    buildType1();
  } else {
    buildType2();
  }

  state.practice.total++;
  updateScoreDisplay();
}

/* Type 1 — Symptoms → Disease */
function buildType1() {
  const d = state.practice.currentDisease;

  // Show 4-6 symptoms from keyPattern + extras
  const shown = pick([...d.keyPattern, ...d.symptoms.slice(0, 5)], 5);

  $("question-type-badge").textContent = "Type 1 — Symptômes → Diagnostic";
  $("question-type-badge").style.background = "var(--accent-teal)";

  $("question-stem").innerHTML =
    `<p class="q-intro">Le patient présente :</p>` +
    `<ul class="symptom-list">${shown.map(s =>
      `<li><span class="sym-dot"></span>${s}</li>`).join("")}</ul>` +
    `<p class="q-ask">Quel est le diagnostic le plus probable ?</p>`;

  // 4 choices: correct + 3 distractors
  const distractors = shuffle(DISEASES.filter(x => x.id !== d.id)).slice(0, 3);
  const choices = shuffle([d, ...distractors]);

  const container = $("answer-options");
  container.innerHTML = "";
  container.className = "answer-options single-choice";

  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = choice.name;
    btn.dataset.id = choice.id;
    btn.addEventListener("click", () => handleType1Answer(btn, d.id));
    container.appendChild(btn);
  });
}

function handleType1Answer(btn, correctId) {
  if (state.practice.answered) return;
  state.practice.answered = true;

  const allBtns = document.querySelectorAll(".answer-btn");
  const isCorrect = parseInt(btn.dataset.id) === correctId;

  allBtns.forEach(b => {
    if (parseInt(b.dataset.id) === correctId) b.classList.add("correct");
    else b.classList.add("incorrect-dim");
  });

  if (!isCorrect) btn.classList.add("wrong");

  if (isCorrect) state.practice.score++;
  updateScoreDisplay();

  showFeedback(isCorrect, state.practice.currentDisease);
}

/* Type 2 — Disease → Select Symptoms */
function buildType2() {
  const d = state.practice.currentDisease;

  $("question-type-badge").textContent = "Type 2 — Diagnostic → Symptômes";
  $("question-type-badge").style.background = "var(--accent-purple)";

  $("question-stem").innerHTML =
    `<p class="q-intro">Maladie diagnostiquée :</p>` +
    `<h3 class="disease-title-inline" style="color:${d.color}">${d.name}</h3>` +
    `<p class="q-ask">Sélectionnez <strong>tous</strong> les symptômes associés à cette maladie :</p>`;

  // Mix correct symptoms + wrong decoys
  const correct = pick(d.keyPattern, Math.min(4, d.keyPattern.length));
  const wrong = pick(d.wrongSymptoms, 3);
  const allOptions = shuffle([...correct, ...wrong]);

  state.practice.correctAnswers = correct;

  const container = $("answer-options");
  container.innerHTML = "";
  container.className = "answer-options multi-choice";

  allOptions.forEach(sym => {
    const btn = document.createElement("button");
    btn.className = "answer-btn multi-btn";
    btn.textContent = sym;
    btn.dataset.sym = sym;
    btn.dataset.correct = correct.includes(sym) ? "1" : "0";
    btn.addEventListener("click", () => toggleSymptom(btn));
    container.appendChild(btn);
  });

  // Confirm button
  const confirmBtn = document.createElement("button");
  confirmBtn.id = "confirm-multi";
  confirmBtn.className = "confirm-btn";
  confirmBtn.textContent = "Valider ma sélection";
  confirmBtn.addEventListener("click", handleType2Answer);
  container.appendChild(confirmBtn);
}

function toggleSymptom(btn) {
  if (state.practice.answered) return;
  btn.classList.toggle("selected");
}

function handleType2Answer() {
  if (state.practice.answered) return;
  state.practice.answered = true;

  const allBtns = document.querySelectorAll(".multi-btn");
  let allGood = true;

  allBtns.forEach(b => {
    const isCorrect = b.dataset.correct === "1";
    const isSelected = b.classList.contains("selected");

    if (isCorrect) b.classList.add("correct");
    if (!isCorrect && isSelected) { b.classList.add("wrong"); allGood = false; }
    if (isCorrect && !isSelected) allGood = false;
    b.classList.remove("selected");
  });

  if (allGood) state.practice.score++;
  updateScoreDisplay();
  showFeedback(allGood, state.practice.currentDisease);
}

function showFeedback(isCorrect, disease) {
  const fb = $("answer-feedback");
  fb.className = "answer-feedback " + (isCorrect ? "feedback-correct" : "feedback-incorrect");

  const icon = isCorrect ? "✓" : "✗";
  const label = isCorrect ? "Correct !" : "Incorrect";

  fb.innerHTML =
    `<div class="feedback-header">
       <span class="feedback-icon">${icon}</span>
       <span class="feedback-label">${label}</span>
     </div>
     <p class="feedback-explanation">${disease.explanation}</p>
     <p class="feedback-clue"><strong>Clé ECOS :</strong> ${disease.ecosClue}</p>`;

  show(fb);
  show($("btn-next-question"));
  fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("btn-next-question").addEventListener("click", () => {
  generateQuestion();
  $("answer-feedback").scrollIntoView({ behavior: "smooth", block: "start" });
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateScoreDisplay() {
  const t = state.practice.total;
  const s = state.practice.score;
  $("score-correct").textContent = s;
  $("score-total").textContent = t;

  const pct = t > 0 ? Math.round((s / t) * 100) : 0;
  $("score-percent").textContent = pct + "%";

  // Color the percent
  const pctEl = $("score-percent");
  pctEl.style.color = pct >= 75 ? "var(--success)" : pct >= 50 ? "var(--warning)" : "var(--danger)";

  // Radial progress
  const circle = $("score-ring");
  if (circle) {
    const r = 28;
    const circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    circle.style.strokeDasharray = `${circ}`;
    circle.style.strokeDashoffset = `${offset}`;
    circle.style.stroke = pct >= 75 ? "var(--success)" : pct >= 50 ? "var(--warning)" : "var(--danger)";
  }
}

// ─── Toast notification ──────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ─── Init ─────────────────────────────────────────────────────
setScreen("home");
