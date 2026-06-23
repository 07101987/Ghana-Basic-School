import { SUBJECTS, curriculum, shapeLessons } from "./data/curriculum.js";
import { badges } from "./data/badges.js";
import { defaultProgress, getAll, getOne, logEvent, putOne, seedDefaultStudent } from "./services/db.js";
import { registerPwa, setupInstallButton } from "./services/pwa.js";
import { awardForLesson, awardForQuiz, awardForWorksheet, claimDailyReward, unlockBadges } from "./services/rewards.js";
import { speak, stopSpeech } from "./services/speech.js";
import { avatars, byId, confetti, formatDate, makeQrBits, percent, shuffle } from "./services/utils.js";

const app = byId("app");
const state = {
  route: "home",
  students: [],
  student: null,
  progress: null,
  subjectId: "math",
  grade: "Basic 1",
  term: 1,
  topicIndex: 0,
  lessonIndex: 0,
  quiz: null,
  worksheet: null,
  installApp: null,
  startTime: Date.now()
};

init();

async function init() {
  registerPwa();
  state.installApp = setupInstallButton((canInstall) => {
    document.body.classList.toggle("can-install", canInstall);
  });
  applyPreferences();
  state.students = await seedDefaultStudent();
  state.student = state.students[0];
  state.progress = await getOne("progress", state.student.id) || defaultProgress(state.student.id);
  unlockBadges(state.progress);
  await putOne("progress", state.progress);
  render();
}

function render() {
  app.innerHTML = `
    ${header()}
    ${profileStrip()}
    ${screen()}
    ${bottomNav()}
    ${profileModal()}
    ${toastHost()}
  `;
  bindCommon();
  bindScreen();
}

function header() {
  return `
    <header class="app-header">
      <div class="brand">
        <span class="brand-mark">🦁</span>
        <span>
          <span class="brand-title">3D Shapes Adventure</span>
          <span class="brand-subtitle">Ghana Basic 1-6 Learning Platform</span>
        </span>
      </div>
      <div class="header-actions">
        <button class="icon-btn" data-action="speak-screen" title="Read aloud">🔊</button>
        <button class="icon-btn" data-action="open-settings" title="Settings">⚙️</button>
      </div>
    </header>
  `;
}

function profileStrip() {
  return `
    <section class="profile-strip" aria-label="Child profiles">
      ${state.students.map((student) => `
        <button class="profile-chip ${student.id === state.student.id ? "active" : ""}" data-student="${student.id}">
          <span>${student.avatar}</span> ${student.name}
        </button>
      `).join("")}
      <button class="profile-chip" data-action="new-profile">➕ Add child</button>
    </section>
  `;
}

function screen() {
  const routes = {
    home: homeScreen,
    learn: learnScreen,
    lesson: lessonScreen,
    practice: practiceScreen,
    quiz: quizScreen,
    reading: readingScreen,
    worksheets: worksheetsScreen,
    achievements: achievementsScreen,
    parent: parentDashboard,
    teacher: teacherDashboard,
    tutor: tutorScreen,
    certificate: certificateScreen,
    settings: settingsScreen
  };
  return (routes[state.route] || homeScreen)();
}

function homeScreen() {
  return `
    <section class="hero">
      <div>
        <h1>Learn. Play. Grow.</h1>
        <p>Offline lessons, worksheets, quizzes, badges, certificates, and Ghana-focused Basic 1-6 learning for school and home.</p>
        <div class="action-row">
          <button class="primary" data-route="learn">Start Learning</button>
          <button class="secondary" data-action="daily-reward">Daily Reward</button>
        </div>
      </div>
      <div class="mascot" aria-hidden="true">🦁📚</div>
    </section>
    <section class="quick-stats">
      ${stat("XP", state.progress.xp)}
      ${stat("Level", state.progress.level)}
      ${stat("Coins", state.progress.coins)}
      ${stat("Streak", `${state.progress.streak} days`)}
    </section>
    <section class="panel">
      <div class="section-title">
        <h2>Learning Paths</h2>
        <button class="secondary" data-route="learn">View all</button>
      </div>
      <div class="subject-grid">
        ${SUBJECTS.slice(0, 5).map(subjectCard).join("")}
      </div>
    </section>
    <section class="panel">
      <div class="section-title">
        <h2>Today</h2>
        <button class="secondary" data-route="worksheets">Worksheets</button>
      </div>
      <div class="card-grid">
        ${activityButton("📖", "Reading", "Alphabet, phonics, sight words and read-along stories.", "reading")}
        ${activityButton("🔷", "3D Shapes", "Cube, cuboid, cylinder, cone, sphere and pyramid lessons.", "practice")}
        ${activityButton("🤖", "AI Tutor", "A friendly offline helper for hints and explanations.", "tutor")}
        ${activityButton("🏆", "Achievements", "Badges, trophies and certificates.", "achievements")}
      </div>
    </section>
  `;
}

function learnScreen() {
  const subject = getSubject();
  const topics = getTopics();
  return `
    <section class="panel">
      <div class="section-title">
        <div>
          <h2>Learn Everything</h2>
          <p>Choose a subject, then follow the map. Lessons unlock as ${state.student.name} completes activities.</p>
        </div>
      </div>
      <div class="subject-grid">
        ${SUBJECTS.map(subjectCard).join("")}
      </div>
    </section>
    <section class="panel">
      <div class="section-title">
        <div>
          <h2>${subject.icon} ${subject.name}</h2>
          <p>${state.grade}, Term ${state.term}. ${subject.fullName || subject.name}</p>
        </div>
        <select class="select" data-action="change-grade">
          ${["Basic 1", "Basic 2", "Basic 3", "Basic 4", "Basic 5", "Basic 6"].map((grade) => `<option ${grade === state.grade ? "selected" : ""}>${grade}</option>`).join("")}
        </select>
      </div>
      <div class="pill-row">
        ${[1, 2, 3].map((term) => `<button class="${term === state.term ? "primary" : "secondary"}" data-term="${term}">Term ${term}</button>`).join("")}
      </div>
      <div class="map-grid">
        ${topics.map((topic, index) => topicCard(topic, index)).join("")}
      </div>
    </section>
  `;
}

function lessonScreen() {
  const topic = getTopic();
  const lesson = topic.lessons[state.lessonIndex] || topic.lessons[0];
  const done = state.progress.lessonsCompleted.includes(lesson.id);
  return `
    <section class="lesson-card">
      <div class="lesson-visual">${lesson.visual}</div>
      <div class="lesson-body">
        <span class="pill">${getSubject().name} • ${state.grade} • Term ${state.term}</span>
        <h2>${lesson.title}</h2>
        <p>${lesson.summary}</p>
        <div class="pill-row">
          ${lesson.examples.map((example) => `<span class="pill">${example}</span>`).join("")}
        </div>
        <h3>Learn these</h3>
        <ul class="lesson-points">
          ${lesson.points.map((point) => `<li>✅ ${point}</li>`).join("")}
        </ul>
        <div class="activity-card">
          <h3>Try this now</h3>
          <p>${lesson.activity}</p>
        </div>
        <div class="action-row">
          <button class="secondary" data-route="learn">← Map</button>
          <button class="secondary" data-action="read-lesson">🔊 Read</button>
          <button class="primary" data-action="complete-lesson">${done ? "Completed ✓" : "Complete Lesson"}</button>
          <button class="primary" data-action="start-topic-quiz">Quiz</button>
        </div>
      </div>
    </section>
  `;
}

function practiceScreen() {
  return `
    <section class="panel">
      <h2>Interactive Practice</h2>
      <p>Choose a fast activity. More activities can be added from the same data model.</p>
      <div class="card-grid">
        ${activityButton("🔷", "3D Shape Lessons", "Study cube, cuboid, sphere, cylinder, cone and pyramid.", "shape-lessons")}
        ${activityButton("🎯", "Picture Matching", "Match real objects to the right 3D shape.", "matching")}
        ${activityButton("🧠", "Memory Game", "Flip cards and remember matching pairs.", "memory")}
        ${activityButton("⚡", "Flash Cards", "Quick subject flash cards for revision.", "flashcards")}
      </div>
      <div id="practiceArea">${practiceActivity()}</div>
    </section>
  `;
}

function practiceActivity() {
  const mode = sessionStorage.getItem("practiceMode") || "matching";
  if (mode === "shape-lessons") {
    return `<div class="map-grid">${shapeLessons.map((lessonItem, index) => `
      <button class="subject-card" data-shape-index="${index}">
        <span class="subject-icon">${lessonItem.visual}</span>
        <h3>${lessonItem.title}</h3>
        <p>${lessonItem.summary}</p>
      </button>`).join("")}</div>`;
  }
  if (mode === "memory") return memoryGame();
  if (mode === "flashcards") return flashCards();
  return matchingGame();
}

function matchingGame() {
  const pairs = [
    ["🎲 Dice", "Cube"], ["📦 Matchbox", "Cuboid"], ["⚽ Ball", "Sphere"],
    ["🥫 Tin of Milk", "Cylinder"], ["🍦 Ice Cream Cone", "Cone"], ["🔺 Pyramid", "Pyramid"]
  ];
  return `
    <div class="panel">
      <h3>Picture Matching</h3>
      <p>Say the object. Then say the 3D shape it matches.</p>
      <div class="quiz-grid">
        ${pairs.map(([object, shape]) => `<button class="quiz-option" data-match="${shape}">${object} → ${shape}</button>`).join("")}
      </div>
    </div>
  `;
}

function memoryGame() {
  const cards = shuffle(["Cube", "Cube", "Sphere", "Sphere", "Cone", "Cone", "Cylinder", "Cylinder"]);
  return `<div class="panel"><h3>Memory Game</h3><div class="quiz-grid">${cards.map((card) => `<button class="quiz-option" data-memory="${card}">❓ ${card}</button>`).join("")}</div></div>`;
}

function flashCards() {
  const cards = getTopics().flatMap((topic) => topic.lessons).slice(0, 8);
  return `<div class="panel"><h3>Flash Cards</h3><div class="card-grid">${cards.map((card) => `<article class="activity-card"><h3>${card.visual} ${card.title}</h3><p>${card.summary}</p></article>`).join("")}</div></div>`;
}

function quizScreen() {
  if (!state.quiz) startQuiz();
  const item = state.quiz.questions[state.quiz.index];
  if (!item) return quizResult();
  return `
    <section class="panel">
      <div class="section-title">
        <h2>Quiz Time</h2>
        <span class="pill">Score ${state.quiz.score}/${state.quiz.questions.length}</span>
      </div>
      <div class="progress-shell"><div class="progress-fill" style="width:${percent(state.quiz.index, state.quiz.questions.length)}%"></div></div>
      <h3 style="margin-top:16px;">${item.question}</h3>
      <div class="quiz-grid">
        ${item.choices.map((choice) => `<button class="quiz-option" data-answer="${choice}">${choice}</button>`).join("")}
      </div>
      <p id="quizFeedback"></p>
    </section>
  `;
}

function quizResult() {
  const score = state.quiz.score;
  const total = state.quiz.questions.length;
  const resultPercent = percent(score, total);
  return `
    <section class="panel">
      <h2>Quiz Complete 🎉</h2>
      <p>${state.student.name} scored ${score} out of ${total} (${resultPercent}%).</p>
      <div class="quick-stats">
        ${stat("XP", state.progress.xp)}
        ${stat("Coins", state.progress.coins)}
      </div>
      <div class="action-row">
        <button class="primary" data-action="save-quiz">Save Result</button>
        <button class="secondary" data-action="restart-quiz">Try Again</button>
      </div>
    </section>
  `;
}

function readingScreen() {
  const reading = [
    ["Alphabet", "🔤", "Say A to Z. Match letters to sounds."],
    ["Phonics", "🗣️", "Blend sounds to read simple words."],
    ["Sight Words", "👀", "Read I, am, the, see, my, we."],
    ["Stories", "📖", "Read along and answer who, what, where."],
    ["Pronunciation", "🎙️", "Listen, repeat, and speak clearly."],
    ["Fluency", "⏱️", "Read smoothly with expression."]
  ];
  return `
    <section class="panel">
      <h2>Reading System</h2>
      <p>Alphabet, phonics, sight words, stories, read-along mode, pronunciation and fluency tracking.</p>
      <div class="card-grid">
        ${reading.map(([title, icon, text]) => `<article class="activity-card"><h3>${icon} ${title}</h3><p>${text}</p><button class="primary" data-read="${title}. ${text}">Read Along</button></article>`).join("")}
      </div>
    </section>
  `;
}

function worksheetsScreen() {
  const topic = getTopic();
  const worksheet = state.worksheet || topic.worksheet;
  return `
    <section class="panel">
      <div class="section-title">
        <div>
          <h2>Worksheet Generator</h2>
          <p>PDF-ready printable worksheets with answer sheets.</p>
        </div>
        <button class="primary" data-action="new-worksheet">New Sheet</button>
      </div>
      <div class="worksheet-page printable">
        <h2>${worksheet.title}</h2>
        <p>Name: _____________________ Date: ${formatDate()}</p>
        <p><strong>Instructions:</strong> ${worksheet.instructions}</p>
        ${worksheet.questions.map((question) => `<div class="worksheet-line">${question}</div>`).join("")}
        <h3>Answer Sheet</h3>
        ${worksheet.answers.map((answer, index) => `<div class="worksheet-line">${index + 1}. ${answer}</div>`).join("")}
      </div>
      <div class="action-row">
        <button class="primary" data-action="complete-worksheet">Mark Complete</button>
        <button class="secondary" data-action="print">Print / Save PDF</button>
      </div>
    </section>
  `;
}

function achievementsScreen() {
  const earned = new Set(state.progress.badges);
  return `
    <section class="panel">
      <h2>Achievements</h2>
      <p>${earned.size} of ${badges.length} badges earned. Keep learning to unlock more.</p>
      <div class="badge-grid">
        ${badges.map((badge) => `<article class="badge ${earned.has(badge.id) ? "earned" : ""}"><span class="badge-icon">${badge.icon}</span><h3>${badge.name}</h3><p>${badge.description}</p></article>`).join("")}
      </div>
    </section>
  `;
}

function parentDashboard() {
  const reports = subjectReports();
  return `
    <section class="panel">
      <h2>Parent Dashboard</h2>
      <p>Learning reports, time, strengths, weaknesses and printable progress.</p>
      <div class="dashboard-grid">
        ${stat("Lessons", state.progress.lessonsCompleted.length)}
        ${stat("Quizzes", state.progress.quizzesTaken.length)}
        ${stat("Badges", state.progress.badges.length)}
        ${stat("Streak", `${state.progress.streak} days`)}
      </div>
      <div class="report-grid">
        ${reports.map((report) => `<article class="activity-card"><h3>${report.icon} ${report.name}</h3><p>Lessons: ${report.lessons}. Strength: ${report.strength}. Focus: ${report.focus}.</p></article>`).join("")}
      </div>
      <button class="primary" data-action="print">Print Weekly Report</button>
    </section>
  `;
}

function teacherDashboard() {
  return `
    <section class="panel">
      <h2>Teacher Dashboard</h2>
      <p>Offline class management, assignments and performance tracking for schools.</p>
      <div class="card-grid">
        <article class="activity-card"><h3>👩🏾‍🏫 Class</h3><p>${state.students.length} learner profile${state.students.length === 1 ? "" : "s"} on this device.</p></article>
        <article class="activity-card"><h3>📋 Assignments</h3><p>Create a local task for a subject and print it for class use.</p><button class="primary" data-action="assignment">Create Assignment</button></article>
        <article class="activity-card"><h3>📊 Performance</h3><p>Track lessons, quizzes, badges and worksheet completion.</p></article>
        <article class="activity-card"><h3>🏫 School Mode</h3><p>Ready for future sync to a school backend when needed.</p></article>
      </div>
    </section>
  `;
}

function tutorScreen() {
  return `
    <section class="panel">
      <h2>Friendly AI Tutor</h2>
      <p>This offline child-safe tutor gives hints from the curriculum. It does not send messages to the internet.</p>
      <textarea class="textarea" id="tutorQuestion" placeholder="Ask: What is addition?"></textarea>
      <button class="primary" data-action="ask-tutor">Ask Tutor</button>
      <div id="tutorAnswer" class="activity-card" style="margin-top:12px;">Hi ${state.student.name}! Ask me about numbers, reading, science, Ghana, shapes, or worksheets.</div>
    </section>
  `;
}

function certificateScreen() {
  const certId = `${state.student.id}-${Date.now()}`;
  const qr = makeQrBits(certId);
  return `
    <section class="panel">
      <h2>Certificate Studio</h2>
      <p>Generate mastery certificates with student name, subject, score, date and QR-style verification.</p>
      <div class="certificate printable">
        <p>This certificate is proudly awarded to</p>
        <h2>${state.student.name}</h2>
        <h3>3D Shapes Adventure Champion</h3>
        <p>Subject: ${getSubject().name}</p>
        <p>Score: ${bestScore()}%</p>
        <p>Date: ${formatDate()}</p>
        <div class="qr">${qr.map((on) => `<span class="${on ? "on" : ""}"></span>`).join("")}</div>
        <p>Verification: ${certId.slice(-10).toUpperCase()}</p>
      </div>
      <div class="action-row">
        <button class="primary" data-action="save-certificate">Save Certificate</button>
        <button class="secondary" data-action="print">Print</button>
      </div>
    </section>
  `;
}

function settingsScreen() {
  return `
    <section class="panel">
      <h2>Accessibility and Settings</h2>
      <div class="settings-grid">
        ${settingButton("dark", "🌙 Dark Mode")}
        ${settingButton("contrast", "⚫ High Contrast")}
        ${settingButton("dyslexia", "📘 Dyslexia Friendly")}
        <article class="activity-card">
          <h3>Text Size</h3>
          <div class="action-row">
            <button class="secondary" data-action="font-down">A-</button>
            <button class="secondary" data-action="font-up">A+</button>
          </div>
        </article>
        <article class="activity-card"><h3>Install App</h3><p>Add to phone, tablet, iPad or school computer.</p><button class="primary" data-action="install">Install</button></article>
        <article class="activity-card"><h3>Data</h3><p>Progress is stored offline on this device with IndexedDB.</p></article>
      </div>
    </section>
  `;
}

function bottomNav() {
  const items = [
    ["home", "🏠", "Home"],
    ["learn", "📚", "Learn"],
    ["worksheets", "📝", "Sheets"],
    ["parent", "📊", "Parent"],
    ["teacher", "🏫", "Teacher"]
  ];
  return `<nav class="bottom-nav">${items.map(([route, icon, label]) => `<button class="nav-btn ${state.route === route ? "active" : ""}" data-route="${route}"><span>${icon}</span>${label}</button>`).join("")}</nav>`;
}

function profileModal() {
  return `
    <div class="modal" id="profileModal">
      <section class="modal-card">
        <h2>Add Child Profile</h2>
        <input class="input" id="profileName" placeholder="Child name" />
        <select class="select" id="profileGrade">${["Basic 1", "Basic 2", "Basic 3", "Basic 4", "Basic 5", "Basic 6"].map((grade) => `<option>${grade}</option>`).join("")}</select>
        <div class="avatar-grid">${avatars.map((avatar) => `<button class="avatar-option" data-avatar="${avatar}">${avatar}</button>`).join("")}</div>
        <div class="action-row">
          <button class="secondary" data-action="close-modal">Cancel</button>
          <button class="primary" data-action="save-profile">Save</button>
        </div>
      </section>
    </div>
  `;
}

function toastHost() {
  return `<div id="toastHost"></div>`;
}

function stat(label, value) {
  return `<article class="stat-card"><strong>${value}</strong>${label}</article>`;
}

function subjectCard(subject) {
  const stats = state.progress.subjectStats[subject.id]?.lessons || 0;
  return `<button class="subject-card" data-subject="${subject.id}"><span class="subject-icon">${subject.icon}</span><h3>${subject.name}</h3><p>${stats} lessons complete</p></button>`;
}

function topicCard(topic, index) {
  const lesson = topic.lessons[0];
  const locked = index > 0 && !state.progress.lessonsCompleted.includes(getTopics()[index - 1].lessons[0].id);
  const done = state.progress.lessonsCompleted.includes(lesson.id);
  return `<button class="subject-card ${locked ? "locked" : ""}" data-topic="${index}" ${locked ? "disabled" : ""}><span class="subject-icon">${topic.visual}</span><h3>${topic.title}</h3><p>${done ? "Completed" : locked ? "Locked" : topic.summary}</p></button>`;
}

function activityButton(icon, title, text, routeOrMode) {
  return `<button class="activity-card" data-activity="${routeOrMode}"><h3>${icon} ${title}</h3><p>${text}</p></button>`;
}

function settingButton(key, title) {
  return `<article class="activity-card"><h3>${title}</h3><button class="primary" data-pref="${key}">Toggle</button></article>`;
}

function bindCommon() {
  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => {
      state.route = button.dataset.route;
      state.quiz = null;
      render();
    });
  });
  document.querySelectorAll("[data-student]").forEach((button) => {
    button.addEventListener("click", async () => switchStudent(button.dataset.student));
  });
  document.querySelectorAll("[data-subject]").forEach((button) => {
    button.addEventListener("click", () => {
      state.subjectId = button.dataset.subject;
      state.topicIndex = 0;
      state.route = "learn";
      render();
    });
  });
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action));
  });
}

function bindScreen() {
  document.querySelectorAll("[data-term]").forEach((button) => {
    button.addEventListener("click", () => {
      state.term = Number(button.dataset.term);
      state.topicIndex = 0;
      render();
    });
  });
  document.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      state.topicIndex = Number(button.dataset.topic);
      state.lessonIndex = 0;
      state.route = "lesson";
      render();
    });
  });
  document.querySelectorAll("[data-activity]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.activity;
      if (["matching", "memory", "flashcards", "shape-lessons"].includes(value)) {
        sessionStorage.setItem("practiceMode", value);
        state.route = "practice";
      } else {
        state.route = value;
      }
      render();
    });
  });
  document.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => answerQuiz(button));
  });
  document.querySelectorAll("[data-read]").forEach((button) => {
    button.addEventListener("click", () => speak(button.dataset.read));
  });
  document.querySelectorAll("[data-shape-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const shape = shapeLessons[Number(button.dataset.shapeIndex)];
      speak(`${shape.title}. ${shape.summary}. ${shape.points.join(", ")}.`);
    });
  });
  const grade = document.querySelector("[data-action='change-grade']");
  if (grade) {
    grade.addEventListener("change", () => {
      state.grade = grade.value;
      state.topicIndex = 0;
      render();
    });
  }
}

async function handleAction(action) {
  const actions = {
    "speak-screen": () => speak(document.querySelector("main, section")?.innerText || "3D Shapes Adventure"),
    "open-settings": () => { state.route = "settings"; render(); },
    "new-profile": () => byId("profileModal").classList.add("show"),
    "close-modal": () => byId("profileModal").classList.remove("show"),
    "save-profile": saveProfile,
    "complete-lesson": completeLesson,
    "read-lesson": readLesson,
    "start-topic-quiz": () => { startQuiz(); state.route = "quiz"; render(); },
    "restart-quiz": () => { startQuiz(); render(); },
    "save-quiz": saveQuiz,
    "daily-reward": dailyReward,
    "new-worksheet": newWorksheet,
    "complete-worksheet": completeWorksheet,
    "print": () => window.print(),
    "ask-tutor": askTutor,
    "save-certificate": saveCertificate,
    "assignment": createAssignment,
    "install": () => state.installApp?.(),
    "font-up": () => adjustFont(0.1),
    "font-down": () => adjustFont(-0.1)
  };
  if (actions[action]) await actions[action]();
}

async function saveProfile() {
  const name = byId("profileName").value.trim() || "Learner";
  const grade = byId("profileGrade").value;
  const avatar = document.querySelector(".avatar-option.selected")?.dataset.avatar || avatars[0];
  const student = { id: crypto.randomUUID(), name, grade, avatar, createdAt: new Date().toISOString() };
  await putOne("students", student);
  await putOne("progress", defaultProgress(student.id));
  state.students = await getAll("students");
  state.student = student;
  state.progress = await getOne("progress", student.id);
  state.grade = grade;
  render();
}

async function switchStudent(id) {
  state.student = state.students.find((student) => student.id === id) || state.students[0];
  state.progress = await getOne("progress", state.student.id) || defaultProgress(state.student.id);
  state.grade = state.student.grade;
  render();
}

async function completeLesson() {
  const lesson = getTopic().lessons[state.lessonIndex] || getTopic().lessons[0];
  awardForLesson(state.progress, lesson);
  await putOne("progress", state.progress);
  await logEvent("lesson_completed", { studentId: state.student.id, lessonId: lesson.id });
  toast("Lesson complete! XP, coins and badges updated.");
  confetti(50);
  render();
}

function readLesson() {
  const lesson = getTopic().lessons[state.lessonIndex] || getTopic().lessons[0];
  speak(`${lesson.title}. ${lesson.summary}. Learn these: ${lesson.points.join(", ")}. Examples: ${lesson.examples.join(", ")}. Activity: ${lesson.activity}`);
}

function startQuiz() {
  const questions = shuffle(getTopic().quiz).map((question) => ({ ...question, choices: shuffle(question.choices) }));
  state.quiz = { questions, index: 0, score: 0, answered: [] };
}

function answerQuiz(button) {
  const question = state.quiz.questions[state.quiz.index];
  const selected = button.dataset.answer;
  const correct = selected === question.answer;
  button.classList.add(correct ? "correct" : "wrong");
  if (correct) {
    state.quiz.score += 1;
    speak("Correct!");
  } else {
    speak(`Try again. The answer is ${question.answer}.`);
  }
  state.quiz.answered.push({ question: question.id, selected, correct });
  setTimeout(() => {
    state.quiz.index += 1;
    render();
  }, 800);
}

async function saveQuiz() {
  const result = {
    subject: state.subjectId,
    topic: getTopic().id,
    score: state.quiz.score,
    total: state.quiz.questions.length,
    percent: percent(state.quiz.score, state.quiz.questions.length)
  };
  awardForQuiz(state.progress, result);
  await putOne("progress", state.progress);
  toast("Quiz saved. Rewards added.");
  confetti(70);
  state.quiz = null;
  state.route = "learn";
  render();
}

async function dailyReward() {
  const claimed = claimDailyReward(state.progress);
  await putOne("progress", state.progress);
  toast(claimed ? "Daily reward claimed: 10 coins, 1 gem and XP!" : "Daily reward already claimed today.");
  if (claimed) confetti(60);
  render();
}

function newWorksheet() {
  const topic = getTopic();
  state.worksheet = {
    ...topic.worksheet,
    questions: shuffle(topic.worksheet.questions),
    answers: topic.worksheet.answers
  };
  render();
}

async function completeWorksheet() {
  await awardForWorksheet(state.progress, getTopic().worksheet.title);
  await putOne("progress", state.progress);
  toast("Worksheet complete. Great practice!");
  render();
}

function askTutor() {
  const question = byId("tutorQuestion").value.toLowerCase();
  const answer = tutorAnswer(question);
  byId("tutorAnswer").textContent = answer;
  speak(answer);
}

function tutorAnswer(question) {
  if (question.includes("add")) return "Addition means putting groups together. Try 2 mangoes plus 1 mango. Count them all.";
  if (question.includes("subtract") || question.includes("minus")) return "Subtraction means taking away. Put 5 stones down, take 2 away, then count what is left.";
  if (question.includes("read") || question.includes("phonics")) return "Start with the first sound, then blend slowly. For cat, say c-a-t, cat.";
  if (question.includes("shape") || question.includes("cube")) return "A cube is a solid shape with 6 square faces, like a dice.";
  if (question.includes("ghana")) return "Ghana is our country. The flag colours are red, gold, green, with a black star.";
  return "Good question! Look at the lesson picture, say the key words, and try the activity. Ask an adult if you need help.";
}

async function saveCertificate() {
  const certificate = {
    id: crypto.randomUUID(),
    studentId: state.student.id,
    subject: state.subjectId,
    score: bestScore(),
    createdAt: new Date().toISOString()
  };
  await putOne("certificates", certificate);
  toast("Certificate saved offline.");
}

async function createAssignment() {
  const assignment = {
    id: crypto.randomUUID(),
    title: `${getSubject().name} practice`,
    subject: state.subjectId,
    grade: state.grade,
    createdAt: new Date().toISOString()
  };
  await putOne("assignments", assignment);
  toast("Assignment created on this device.");
}

function applyPreferences() {
  const prefs = JSON.parse(localStorage.getItem("platformPrefs") || "{}");
  document.body.classList.toggle("dark", !!prefs.dark);
  document.body.classList.toggle("high-contrast", !!prefs.contrast);
  document.body.classList.toggle("dyslexia", !!prefs.dyslexia);
  document.documentElement.style.setProperty("--font-scale", prefs.fontScale || 1);
}

function savePrefs(prefs) {
  localStorage.setItem("platformPrefs", JSON.stringify(prefs));
  applyPreferences();
}

function adjustFont(delta) {
  const prefs = JSON.parse(localStorage.getItem("platformPrefs") || "{}");
  prefs.fontScale = Math.min(1.4, Math.max(0.9, Number(prefs.fontScale || 1) + delta));
  savePrefs(prefs);
}

document.addEventListener("click", (event) => {
  const avatar = event.target.closest("[data-avatar]");
  if (avatar) {
    document.querySelectorAll("[data-avatar]").forEach((item) => item.classList.remove("selected"));
    avatar.classList.add("selected");
  }
  const pref = event.target.closest("[data-pref]");
  if (pref) {
    const prefs = JSON.parse(localStorage.getItem("platformPrefs") || "{}");
    prefs[pref.dataset.pref] = !prefs[pref.dataset.pref];
    savePrefs(prefs);
    render();
  }
});

function getSubject() {
  return SUBJECTS.find((subject) => subject.id === state.subjectId) || SUBJECTS[0];
}

function getGradeData() {
  return curriculum.find((subject) => subject.id === state.subjectId)?.grades.find((grade) => grade.grade === state.grade) || curriculum[0].grades[0];
}

function getTopics() {
  return getGradeData().terms.find((term) => term.term === state.term)?.topics || [];
}

function getTopic() {
  return getTopics()[state.topicIndex] || getTopics()[0];
}

function subjectReports() {
  return SUBJECTS.map((subject) => {
    const lessons = state.progress.subjectStats[subject.id]?.lessons || 0;
    return {
      ...subject,
      lessons,
      strength: lessons >= 3 ? "strong" : lessons >= 1 ? "growing" : "not started",
      focus: lessons >= 3 ? "quizzes" : "lessons"
    };
  });
}

function bestScore() {
  const best = state.progress.quizzesTaken.reduce((max, quiz) => Math.max(max, quiz.percent || 0), 0);
  return best || percent(state.progress.lessonsCompleted.length, 10);
}

function toast(message) {
  const host = byId("toastHost");
  if (!host) return;
  host.innerHTML = `<div class="toast">${message}</div>`;
  setTimeout(() => { host.innerHTML = ""; }, 2600);
}

window.addEventListener("beforeunload", async () => {
  if (!state.progress) return;
  state.progress.timeSpentSeconds += Math.round((Date.now() - state.startTime) / 1000);
  await putOne("progress", state.progress);
});
