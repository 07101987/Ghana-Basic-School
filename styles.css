:root {
  --red: #ef3340;
  --gold: #fcd116;
  --green: #009739;
  --blue: #2864d9;
  --sky: #35c7ff;
  --purple: #7c4dff;
  --ink: #172033;
  --muted: #5d667a;
  --paper: #ffffff;
  --cream: #fff7dc;
  --line: rgba(23, 32, 51, 0.12);
  --shadow: 0 18px 40px rgba(23, 32, 51, 0.16);
  --radius: 18px;
  --font-scale: 1;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  color: var(--ink);
  font-family: "Trebuchet MS", Arial, sans-serif;
  font-size: calc(16px * var(--font-scale));
  background:
    radial-gradient(circle at 12% 8%, rgba(252, 209, 22, 0.42), transparent 24%),
    radial-gradient(circle at 90% 12%, rgba(0, 151, 57, 0.17), transparent 28%),
    linear-gradient(180deg, #fff9e7 0%, #eaf8ff 52%, #f7fff2 100%);
}

body.dark {
  --ink: #f6f7fb;
  --muted: #c4c9d8;
  --paper: #23283b;
  --cream: #161b2f;
  --line: rgba(255, 255, 255, 0.16);
  --shadow: 0 18px 42px rgba(0, 0, 0, 0.34);
  background:
    radial-gradient(circle at 10% 8%, rgba(252, 209, 22, 0.18), transparent 25%),
    radial-gradient(circle at 90% 12%, rgba(53, 199, 255, 0.12), transparent 26%),
    linear-gradient(180deg, #101523 0%, #171b2d 100%);
}

body.high-contrast {
  --red: #d60000;
  --gold: #ffd800;
  --green: #008000;
  --blue: #004bff;
  --ink: #000000;
  --muted: #111111;
  --paper: #ffffff;
  --cream: #ffffff;
  --line: #000000;
  background: #ffffff;
}

body.dyslexia {
  font-family: Verdana, Arial, sans-serif;
  letter-spacing: 0.02em;
  word-spacing: 0.08em;
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  min-height: 48px;
  border: 0;
  border-radius: 14px;
  cursor: pointer;
  color: var(--ink);
  background: var(--gold);
  box-shadow: 0 5px 0 rgba(23, 32, 51, 0.18);
  transition: transform 0.15s ease, filter 0.15s ease, box-shadow 0.15s ease;
}

button:hover,
button:focus-visible {
  transform: translateY(-2px);
  filter: brightness(1.04);
}

button:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 rgba(23, 32, 51, 0.18);
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
  transform: none;
}

.app-shell {
  width: min(1220px, 100%);
  margin: 0 auto;
  padding: 12px;
  padding-bottom: calc(92px + env(safe-area-inset-bottom));
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  align-items: center;
  margin: -12px -12px 12px;
  padding: 12px;
  background: rgba(255, 249, 231, 0.9);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
}

body.dark .app-header {
  background: rgba(16, 21, 35, 0.9);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.brand-mark {
  display: grid;
  flex: 0 0 48px;
  height: 48px;
  place-items: center;
  border-radius: 16px;
  color: #fff;
  font-size: 1.8rem;
  background: linear-gradient(135deg, var(--red), var(--gold), var(--green));
  box-shadow: var(--shadow);
  animation: floaty 3s ease-in-out infinite;
}

.brand-title {
  display: block;
  overflow: hidden;
  font-weight: 1000;
  font-size: clamp(1.1rem, 4vw, 1.55rem);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.brand-subtitle {
  display: block;
  color: var(--muted);
  font-size: 0.88rem;
  font-weight: 800;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  width: 48px;
  padding: 0;
  background: var(--paper);
}

.profile-strip {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin: 0 0 12px;
  padding-bottom: 4px;
}

.profile-chip {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 2px solid transparent;
  background: var(--paper);
  box-shadow: none;
  font-weight: 900;
}

.profile-chip.active {
  border-color: var(--green);
  background: rgba(0, 151, 57, 0.12);
}

.hero {
  position: relative;
  overflow: hidden;
  padding: clamp(18px, 5vw, 40px);
  border-radius: var(--radius);
  background:
    linear-gradient(135deg, rgba(239, 51, 64, 0.95), rgba(252, 209, 22, 0.9)),
    var(--red);
  color: #fff;
  box-shadow: var(--shadow);
}

.hero h1 {
  max-width: 780px;
  margin: 0;
  font-size: clamp(2.3rem, 11vw, 5.8rem);
  line-height: 0.95;
}

.hero p {
  max-width: 680px;
  margin: 14px 0 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(1.1rem, 3.8vw, 1.35rem);
  line-height: 1.45;
  font-weight: 800;
}

.mascot {
  display: grid;
  width: min(220px, 44vw);
  aspect-ratio: 1;
  margin: 18px auto 0;
  place-items: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  font-size: clamp(5rem, 30vw, 10rem);
  animation: floaty 3.4s ease-in-out infinite;
}

.quick-stats,
.dashboard-grid,
.subject-grid,
.map-grid,
.card-grid,
.worksheet-grid,
.quiz-grid,
.badge-grid,
.report-grid,
.settings-grid {
  display: grid;
  gap: 12px;
}

.quick-stats {
  grid-template-columns: repeat(2, 1fr);
  margin: 12px 0;
}

.stat-card,
.panel,
.subject-card,
.lesson-card,
.activity-card,
.worksheet-page,
.certificate,
.modal-card {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--paper);
  box-shadow: var(--shadow);
}

.stat-card {
  padding: 13px;
  text-align: center;
  font-weight: 900;
}

.stat-card strong {
  display: block;
  color: var(--red);
  font-size: clamp(1.6rem, 8vw, 2.7rem);
}

.panel {
  padding: 16px;
  margin: 12px 0;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

h1,
h2,
h3 {
  margin: 0 0 8px;
  line-height: 1.08;
}

h2 {
  color: var(--blue);
  font-size: clamp(1.7rem, 6vw, 3rem);
}

h3 {
  font-size: clamp(1.2rem, 4vw, 1.7rem);
}

p {
  margin: 0 0 12px;
  color: var(--muted);
  line-height: 1.48;
  font-size: 1.03rem;
}

.subject-grid,
.map-grid,
.card-grid,
.worksheet-grid,
.badge-grid {
  grid-template-columns: 1fr;
}

.subject-card,
.activity-card {
  padding: 14px;
  text-align: left;
  background: var(--paper);
}

.subject-card.locked {
  opacity: 0.55;
}

.subject-icon {
  display: grid;
  width: 68px;
  height: 68px;
  margin-bottom: 10px;
  place-items: center;
  border-radius: 18px;
  background: rgba(252, 209, 22, 0.36);
  font-size: 2.4rem;
}

.lesson-card {
  overflow: hidden;
}

.lesson-visual {
  display: grid;
  min-height: 260px;
  place-items: center;
  background:
    linear-gradient(135deg, rgba(252, 209, 22, 0.55), rgba(53, 199, 255, 0.24)),
    var(--cream);
  font-size: clamp(5.5rem, 32vw, 12rem);
  text-align: center;
}

.lesson-body {
  padding: 16px;
}

.pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 12px 0;
}

.pill {
  padding: 8px 10px;
  border-radius: 999px;
  background: rgba(0, 151, 57, 0.12);
  color: var(--ink);
  font-weight: 900;
}

.lesson-points {
  display: grid;
  gap: 8px;
  margin: 12px 0;
  padding: 0;
  list-style: none;
}

.lesson-points li {
  padding: 12px;
  border-radius: 14px;
  background: var(--cream);
  color: var(--ink);
  font-weight: 900;
}

.action-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 12px;
}

.primary {
  background: var(--green);
  color: #fff;
}

.secondary {
  background: var(--paper);
}

.danger {
  background: var(--red);
  color: #fff;
}

.input,
.select,
.textarea {
  width: 100%;
  min-height: 48px;
  padding: 12px;
  border: 2px solid var(--line);
  border-radius: 14px;
  color: var(--ink);
  background: var(--paper);
}

.textarea {
  min-height: 92px;
  resize: vertical;
}

.bottom-nav {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  padding: 8px 8px calc(8px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.93);
  backdrop-filter: blur(16px);
}

body.dark .bottom-nav {
  background: rgba(16, 21, 35, 0.93);
}

.nav-btn {
  min-height: 58px;
  padding: 6px 3px;
  background: transparent;
  box-shadow: none;
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 1000;
}

.nav-btn span {
  display: block;
  font-size: 1.35rem;
}

.nav-btn.active {
  color: var(--red);
  background: rgba(239, 51, 64, 0.1);
}

.progress-shell {
  height: 18px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(23, 32, 51, 0.12);
}

.progress-fill {
  width: 0;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--green), var(--gold));
  transition: width 0.25s ease;
}

.quiz-option {
  width: 100%;
  margin: 6px 0;
  padding: 14px;
  text-align: left;
  background: rgba(53, 199, 255, 0.28);
  font-weight: 900;
}

.quiz-option.correct {
  background: var(--green);
  color: #fff;
}

.quiz-option.wrong {
  background: var(--red);
  color: #fff;
}

.worksheet-page,
.certificate {
  padding: 18px;
  color: #172033;
  background: #fff;
}

.worksheet-line {
  margin: 10px 0;
  padding: 12px;
  border: 2px dashed #cbd3e3;
  border-radius: 12px;
  font-size: 1.12rem;
  font-weight: 900;
}

.trace {
  display: block;
  margin-top: 8px;
  color: #8d97ab;
  font-size: 2rem;
  letter-spacing: 6px;
  text-decoration: underline dotted;
  text-underline-offset: 8px;
}

.certificate {
  text-align: center;
  border: 10px double var(--gold);
}

.certificate h2 {
  color: var(--red);
}

.qr {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  width: 112px;
  height: 112px;
  margin: 12px auto;
  border: 6px solid #172033;
}

.qr span {
  background: #fff;
}

.qr span.on {
  background: #172033;
}

.badge {
  padding: 13px;
  border: 2px solid var(--line);
  border-radius: 16px;
  text-align: center;
  background: var(--paper);
  opacity: 0.6;
}

.badge.earned {
  border-color: var(--gold);
  opacity: 1;
  background: rgba(252, 209, 22, 0.2);
}

.badge-icon {
  display: block;
  font-size: 2.2rem;
}

.modal {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: none;
  place-items: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.45);
}

.modal.show {
  display: grid;
}

.modal-card {
  width: min(680px, 100%);
  max-height: 92vh;
  overflow: auto;
  padding: 16px;
}

.avatar-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: 12px 0;
}

.avatar-option {
  min-height: 64px;
  background: var(--cream);
  font-size: 2rem;
}

.confetti {
  position: fixed;
  top: -20px;
  z-index: 80;
  width: 12px;
  height: 18px;
  pointer-events: none;
  animation: confetti 1.8s linear forwards;
}

.toast {
  position: fixed;
  right: 12px;
  bottom: 92px;
  z-index: 70;
  max-width: min(380px, calc(100vw - 24px));
  padding: 12px 14px;
  border-radius: 16px;
  color: #fff;
  background: var(--ink);
  box-shadow: var(--shadow);
  font-weight: 900;
}

.hidden {
  display: none !important;
}

@keyframes floaty {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes confetti {
  to {
    transform: translateY(105vh) rotate(720deg);
    opacity: 0;
  }
}

@media (min-width: 720px) {
  .app-shell {
    padding: 18px 18px 108px;
  }

  .app-header {
    margin: -18px -18px 16px;
    padding: 14px 18px;
  }

  .quick-stats,
  .dashboard-grid,
  .card-grid,
  .worksheet-grid,
  .badge-grid,
  .report-grid,
  .settings-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .subject-grid,
  .map-grid,
  .quiz-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .lesson-card {
    display: grid;
    grid-template-columns: 0.95fr 1.25fr;
  }

  .lesson-visual {
    min-height: 420px;
  }

  .hero {
    display: grid;
    grid-template-columns: 1.5fr 0.7fr;
    align-items: center;
  }
}

@media (min-width: 1040px) {
  .dashboard-grid,
  .badge-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .subject-grid,
  .map-grid {
    grid-template-columns: repeat(5, 1fr);
  }

  .bottom-nav {
    right: auto;
    top: 88px;
    bottom: auto;
    left: max(18px, calc((100vw - 1220px) / 2));
    width: 92px;
    grid-template-columns: 1fr;
    border: 1px solid var(--line);
    border-radius: 22px;
  }

  .app-shell {
    padding-left: 122px;
  }
}

@media print {
  body * {
    visibility: hidden;
  }

  .printable,
  .printable * {
    visibility: visible;
  }

  .printable {
    position: absolute;
    inset: 18px;
    box-shadow: none;
  }
}
