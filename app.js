// ===== ДАННЫЕ =====
// 20 недель: с 1 января до 18 мая 2026.
// startDate — дата, с которой послание открывается (понедельник недели).
// Тексты можешь менять, даты и id не трогай.

const MESSAGES = [
  { id: 1,  emoji: "🎄", label: "Неделя 1 · Новый год",   startDate: "2026-01-01", text: "С Новым годом! Пусть этот год начнётся с тепла и улыбки. Я рад, что ты есть." },
  { id: 2,  emoji: "❄️", label: "Неделя 2 · Зима",        startDate: "2026-01-05", text: "Зима — время уюта. Надеюсь, ты согреваешься чем-то вкусным и не грустишь." },
  { id: 3,  emoji: "☕", label: "Неделя 3 · Тёплые вечера", startDate: "2026-01-12", text: "Пусть на этой неделе у тебя будет больше тёплых вечеров и меньше забот." },
  { id: 4,  emoji: "🧣", label: "Неделя 4 · Мороз",        startDate: "2026-01-19", text: "Если на улице холодно — помни, что где-то есть человек, который о тебе думает." },
  { id: 5,  emoji: "🐱", label: "Неделя 5 · Котики",       startDate: "2026-01-26", text: "Пусть на этой неделе тебе встретится что-то такое же милое, как ты." },
  { id: 6,  emoji: "🐰", label: "Неделя 6 · Кролики",      startDate: "2026-02-02", text: "Кролики приносят удачу. Эта неделя — твоя." },
  { id: 7,  emoji: "💌", label: "Неделя 7 · Нежность",     startDate: "2026-02-09", text: "Маленькое напоминание: ты справляешься лучше, чем тебе кажется." },
  { id: 8,  emoji: "💘", label: "Неделя 8 · Февраль",      startDate: "2026-02-16", text: "Пусть эта неделя будет полна приятных случайностей." },
  { id: 9,  emoji: "🌸", label: "Неделя 9 · Весна близко", startDate: "2026-02-23", text: "Весна уже близко. И хорошее тоже." },
  { id: 10, emoji: "🌷", label: "Неделя 10 · Первая весна",startDate: "2026-03-02", text: "С первым днём весны! Пусть всё расцветает — и настроение тоже." },
  { id: 11, emoji: "🌼", label: "Неделя 11 · Цветы",       startDate: "2026-03-09", text: "Пусть на этой неделе будет больше цветов и меньше поводов для грусти." },
  { id: 12, emoji: "☀️", label: "Неделя 12 · Солнце",      startDate: "2026-03-16", text: "Солнце становится ярче. Надеюсь, и у тебя на душе тоже." },
  { id: 13, emoji: "🌱", label: "Неделя 13 · Рост",        startDate: "2026-03-23", text: "Ты растёшь каждый день — даже если сама этого не замечаешь." },
  { id: 14, emoji: "🐣", label: "Неделя 14 · Тепло",       startDate: "2026-03-30", text: "Пусть эта неделя принесёт что-то новое и доброе." },
  { id: 15, emoji: "🍀", label: "Неделя 15 · Удача",       startDate: "2026-04-06", text: "Лови удачу — она сегодня на твоей стороне." },
  { id: 16, emoji: "🌿", label: "Неделя 16 · Апрель",      startDate: "2026-04-13", text: "Апрель — время перемен. Пусть они будут только к лучшему." },
  { id: 17, emoji: "🌞", label: "Неделя 17 · Свет",        startDate: "2026-04-20", text: "Ты — свет. Не забывай об этом даже в пасмурные дни." },
  { id: 18, emoji: "🌺", label: "Неделя 18 · Май",         startDate: "2026-04-27", text: "Май уже на пороге. И что-то хорошее тоже." },
  { id: 19, emoji: "🎈", label: "Неделя 19 · Перед ДР",    startDate: "2026-05-11", text: "Совсем скоро твой день. Я уже готовлю что-то особенное." },
  { id: 20, emoji: "🎂", label: "Неделя 20 · Твой день",   startDate: "2026-05-18", text: "Эта неделя — твоя. С наступающим днём рождения! Ты — самое тёплое, что случилось со мной." },
];

const STORAGE_KEY = "capsule_opened_v2";
let openedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let gameScore = 0;
const GAME_TARGET = 3;

// ===== УТИЛИТЫ ДАТ =====
function todayStr() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function isAvailable(msg) {
  return todayStr() >= msg.startDate;
}

// ===== ЭКРАНЫ =====
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===== СНЕГ =====
function createSnow() {
  const snow = document.getElementById("snow");
  const flakes = ["❄️", "❅", "❆", "•"];
  for (let i = 0; i < 30; i++) {
    const f = document.createElement("div");
    f.className = "snowflake";
    f.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    f.style.left = Math.random() * 100 + "%";
    f.style.animationDuration = (5 + Math.random() * 8) + "s";
    f.style.animationDelay = Math.random() * 5 + "s";
    f.style.fontSize = (0.6 + Math.random() * 0.8) + "rem";
    snow.appendChild(f);
  }
}

// ===== СТАРТ =====
document.getElementById("btn-start").addEventListener("click", () => {
  if (openedIds.length === 0 && !isAvailable(MESSAGES[0])) {
    renderCapsule();
    showScreen("screen-capsule");
  } else if (openedIds.length === 0) {
    startGame();
  } else {
    renderCapsule();
    showScreen("screen-capsule");
  }
});

// ===== МИНИ-ИГРА =====
function startGame() {
  showScreen("screen-game");
  gameScore = 0;
  document.getElementById("game-score").textContent = `Поймано: 0 / ${GAME_TARGET}`;
  resetStar();
  moveBunnyByTouch();
}

function resetStar() {
  const star = document.getElementById("star");
  star.style.top = "-40px";
  star.style.left = (10 + Math.random() * 70) + "%";
  requestAnimationFrame(() => {
    star.style.top = "250px";
  });
}

function moveBunnyByTouch() {
  const area = document.getElementById("game-area");
  const bunny = document.getElementById("bunny");

  function move(clientX) {
    const rect = area.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(30, Math.min(rect.width - 30, x));
    bunny.style.left = x + "px";
  }

  area.addEventListener("touchmove", (e) => {
    e.preventDefault();
    move(e.touches[0].clientX);
    checkCatch();
  }, { passive: false });

  area.addEventListener("mousemove", (e) => {
    if (e.buttons !== 1) return;
    move(e.clientX);
    checkCatch();
  });
}

function checkCatch() {
  const bunny = document.getElementById("bunny");
  const star = document.getElementById("star");
  const bRect = bunny.getBoundingClientRect();
  const sRect = star.getBoundingClientRect();

  const overlap = !(bRect.right < sRect.left || bRect.left > sRect.right ||
                    bRect.bottom < sRect.top || bRect.top > sRect.bottom);

  if (overlap && star.style.top === "250px") {
    gameScore++;
    document.getElementById("game-score").textContent = `Поймано: ${gameScore} / ${GAME_TARGET}`;
    if (gameScore >= GAME_TARGET) {
      finishGame();
    } else {
      star.style.top = "-40px";
      setTimeout(resetStar, 300);
    }
  }
}

function finishGame() {
  if (!openedIds.includes(MESSAGES[0].id)) {
    openedIds.push(MESSAGES[0].id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(openedIds));
  }
  renderCapsule();
  showScreen("screen-capsule");
  setTimeout(() => openMessage(MESSAGES[0].id), 400);
}

// ===== КАПСУЛА =====
function renderCapsule() {
  const list = document.getElementById("messages-list");
  list.innerHTML = "";

  MESSAGES.forEach(msg => {
    const card = document.createElement("div");
    const isAvailableNow = isAvailable(msg);

    card.className = "message-card" + (isAvailableNow ? "" : " locked");
    card.innerHTML = `
      <span class="emoji">${isAvailableNow ? msg.emoji : "🔒"}</span>
      <span class="label">${msg.label}${isAvailableNow ? "" : " · скоро"}</span>
    `;

    if (isAvailableNow) {
      card.addEventListener("click", () => openMessage(msg.id));
    }
    list.appendChild(card);
  });
}

function openMessage(id) {
  const msg = MESSAGES.find(m => m.id === id);
  if (!msg) return;
  document.getElementById("message-emoji").textContent = msg.emoji;
  document.getElementById("message-text").textContent = msg.text;
  showScreen("screen-message");
}

document.getElementById("btn-back").addEventListener("click", () => {
  renderCapsule();
  showScreen("screen-capsule");
});

// ===== ЗАПУСК =====
createSnow();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}
