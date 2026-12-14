// ===== ДАННЫЕ =====
// Замени тексты на свои! emoji — любой, text — послание.
// "week" — номер недели (1-52), "special" — особые даты (можно оставить пустым).
const MESSAGES = [
  { id: 1, emoji: "🌟", label: "Неделя 1", text: "Ты появилась в моей жизни случайно. Но я всё чаще думаю, что это была судьба." },
  { id: 2, emoji: "🐱", label: "Неделя 2", text: "Если бы коты умели говорить, они бы сказали: «Эта девочка — наша»." },
  { id: 3, emoji: "🐰", label: "Неделя 3", text: "Кролики верят в удачу. Я тоже — с тех пор, как встретил тебя." },
  { id: 4, emoji: "💌", label: "Неделя 4", text: "Это послание — как маленький знак, что ты не одна." },
  // ... добавь до 52 (или сколько хочешь)
];

// Особые даты (месяц-день). Формат: "MM-DD". Можно добавить свои.
const SPECIAL_DATES = {
  "01-01": { emoji: "🎄", label: "Новый год", text: "С Новым годом! Пусть этот год будет таким же тёплым, как ты." },
  "03-08": { emoji: "🌷", label: "8 марта", text: "С 8 марта! Ты — самое красивое, что случилось со мной." },
  // "DD-MM" её день рождения — впиши сам:
  // "15-06": { emoji: "🎂", label: "День рождения", text: "С днём рождения! ..." },
};

// ===== СОСТОЯНИЕ =====
const STORAGE_KEY = "capsule_opened";
let openedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let gameScore = 0;
const GAME_TARGET = 3;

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
  if (openedIds.length === 0) {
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
  openedIds.push(MESSAGES[0].id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(openedIds));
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
    const isOpened = openedIds.includes(msg.id);
    card.className = "message-card" + (isOpened ? "" : " locked");
    card.innerHTML = `
      <span class="emoji">${isOpened ? msg.emoji : "🔒"}</span>
      <span class="label">${msg.label}</span>
    `;
    if (isOpened) {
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
// Если уже что-то открыто — сразу показываем капсулу (после приветствия)
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js");
}