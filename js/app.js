const STORAGE_KEY = "elen-advent-2026";
const CLOSED_HINT = "крути домик мышкой · потяни или нажми на бантик";
const OPEN_HINT = "выбери окошко с сегодняшней датой";
// TEMP: все окошки открываются без проверки даты. Потом вернуть false.
const PREVIEW_ALL_DAYS = true;

const CONTENT = {
  25: {
    src: "assets/days/day25.jpg",
    caption: "Спасибо, что всегда готова поддержать мои самые безумные идеи, даже если надо играть в пятнашки с повышенным уровнем сложности.",
  },
  26: {
    src: "assets/days/day26.png",
    caption: "Она хотя бы выбирает живых фаворитов. Поднимем за это бокалы!",
  },
  27: {
    src: "assets/days/day27.mp4",
    caption: "Музыкальная пауза для прекрасного дня",
  },
  28: {
    src: "assets/days/day28.png",
    caption: "Спасибо, что была рядом и поддержала в безумный момент жизни.",
  },
  29: {
    src: "assets/days/day29.jpeg",
    caption: "Маленький кусочек лета в конце декабря. Спасибо, что вы рядом, ребята",
  },
  30: {
    caption: "Этот подарок украли DHL! Пройди викторину и сможешь вернуть подарок обратно. Есть только один правильный вариант ответа.",
    photos: ["assets/days/day30_a.jpg", "assets/days/day30_b.jpg"],
  },
  31: {
    src: "assets/days/day31.png",
    caption: "И вот последнее окошко календаря открыто: все пятнашки собраны, все Нибрасы/Борисы/Ренаты убиты и воскрешены, Ашриели и Раэли на борту, а домик с белой и черной кошками сохранены в sims. В новом году желаю тебе только лучшего, спокойного, приятного, фарфорового и шелкового <3 Люблю, целую, КУСЬ!",
  },
};

const QUIZ = [
  {
    text: "Самый худший сценарист Клуба Романтики?",
    options: ["Александра Реми", "Тепиш", "Антон Атри", "Саймон", "Вероника", "Эми"],
    answer: "Антон Атри",
    special: {
      Эми: "Это твоя викторина, не Наташи, но ей бы очень понравился твой ответ. Попробуй еще раз.",
    },
  },
  {
    text: "Еще до работы на базе «Сибирь» главной героине удалось расшифровать частичку Книги Апокалипсиса. Что расшифровать удалось первым?",
    options: [
      "Предисловие",
      "Список инструментов",
      "Баал",
      "Когда Тёмное примет Светлое, а Светлое примет Тёмное, случится должное.",
      "Число",
    ],
    answer: "Число",
  },
  {
    text: "Как звали жену Ашриеля Карна?",
    options: ["Одетт", "Элеонор", "Иветт", "Елена", "Мэри"],
    answer: "Иветт",
    special: {
      Елена: "А не рано ли?:)",
    },
  },
  {
    text: "Какую ассоциацию Шерлок Холмс провел для своего метода?",
    options: ["Воронка", "Колодец", "Ручей", "Запасы"],
    answer: "Колодец",
  },
  {
    text: "Какого цвета помада была у Айзека?",
    options: ["Темно-фиолетовая", "Темно-коричневая", "Черная", "M.A.C. в оттенке alone time"],
    answer: "Черная",
  },
  {
    text: "Какой подарок нужно сделать своему партнёру в Stardew Velley, чтобы выйти замуж/жениться?",
    options: ["Кулон русалки", "Букет", "Кольцо Феникса", "Драгоценный камень Ки"],
    answer: "Кулон русалки",
  },
  {
    text: "Какой уникальной опции нет в The Sims 4?",
    options: [
      "Сердито покакать",
      "Яростно высирать",
      "Сходить по-маленькому как чемпион",
      "Поплакать в душе",
    ],
    answer: "Яростно высирать",
  },
];

const WINDOWS = [
  { day: 25, kind: "arch", x: 84, y: 12, w: 72, h: 76, deco: "bow", valance: true },
  { day: 26, kind: "rect", x: 22, y: 102, w: 80, h: 62, deco: "flowers" },
  { day: 27, kind: "round", x: 148, y: 100, w: 60, h: 60 },
  { day: 28, kind: "rect", x: 22, y: 178, w: 80, h: 62, curtains: true, deco: "pots" },
  { day: 29, kind: "arch", x: 138, y: 176, w: 80, h: 66, deco: "awning" },
  { day: 30, kind: "rect", x: 22, y: 254, w: 80, h: 58, deco: "heart" },
  { day: 31, kind: "rect", x: 138, y: 254, w: 80, h: 58, deco: "star" },
];

const THUMBS = {
  25: "assets/days/day25.jpg",
  26: "assets/days/day26.png",
  28: "assets/days/day28.png",
  29: "assets/days/day29.jpeg",
  30: "assets/days/day30_a.jpg",
  31: "assets/days/day31.png",
};

const DECOS = {
  bow: `<svg class="win-deco" viewBox="0 0 36 18" style="left:18px;top:-2px;width:36px;height:18px">
    <path class="accent" d="M18 10 C12 2 3 2 3 8 C3 14 12 13 18 10 Z M18 10 C24 2 33 2 33 8 C33 14 24 13 18 10 Z"/>
    <circle class="accent" cx="18" cy="10" r="2.4"/></svg>`,
  flowers: `<svg class="win-deco win-deco-sill" viewBox="0 0 80 20">
    <circle class="accent" cx="18" cy="6" r="3.4"/><circle class="accent" cx="40" cy="5" r="3.6"/><circle class="accent" cx="62" cy="6" r="3.4"/>
    <path class="leaf" d="M26 10 q4 -6 8 0 M46 10 q4 -6 8 0"/>
    <rect x="6" y="10" width="68" height="8" rx="1.5"/></svg>`,
  pots: `<svg class="win-deco win-deco-sill" viewBox="0 0 80 20">
    <path class="leaf" d="M16 11 C12 3 22 2 23 10 C25 2 34 4 29 11"/>
    <path class="leaf" d="M50 11 C46 3 56 2 57 10 C59 2 68 4 63 11"/>
    <path d="M14 11 H32 L30 18 H16 Z M48 11 H66 L64 18 H50 Z"/></svg>`,
  awning: `<svg class="win-deco" viewBox="0 0 74 16" style="left:3px;top:1px;width:74px;height:16px">
    <path class="accent" d="M1 1 H73 V5 Q68 14 63 5 Q58 14 53 5 Q48 14 43 5 Q37 14 32 5 Q27 14 22 5 Q17 14 12 5 Q7 14 1 5 Z"/></svg>`,
  heart: `<svg class="win-deco" viewBox="0 0 18 16" style="left:31px;top:-1px;width:18px;height:16px">
    <path class="accent" d="M9 15 C2 9 1 6 2 4 C3 1 7 1 9 4 C11 1 15 1 16 4 C17 6 16 9 9 15 Z"/></svg>`,
  star: `<svg class="win-deco" viewBox="0 0 18 18" style="left:31px;top:-2px;width:18px;height:18px">
    <path class="accent" d="M9 1 L11.3 6.4 L17 6.8 L12.6 10.5 L14 16 L9 13 L4 16 L5.4 10.5 L1 6.8 L6.7 6.4 Z"/></svg>`,
};

const scene = document.getElementById("scene");
const houseScale = scene.querySelector(".house-scale");
const house = document.getElementById("house");
const bow = document.getElementById("bow");
const pullStrip = document.getElementById("pullStrip");
const tag = document.getElementById("tag");
const facade = document.getElementById("facade");
const hint = document.getElementById("hint");
const retie = document.getElementById("retie");
const toastEl = document.getElementById("toast");
const overlay = document.getElementById("overlay");
const overlayClose = document.getElementById("overlayClose");
const card = document.getElementById("card");
const snowCanvas = document.getElementById("snow");

let houseState = "closed";
let rotation = -28;
let velocity = 0;
let drag = null;
let scale = 1;
let swing = 8;
let swingVelocity = 0;
let suppressBowClick = false;
let toastTimer = 0;

function loadState() {
  try {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return {
      opened: state.opened || [],
      revealed: state.revealed || [],
      quizDone: Boolean(state.quizDone),
    };
  } catch {
    return { opened: [], revealed: [], quizDone: false };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function warsawNow() {
  const preview = new URLSearchParams(location.search).get("today");
  if (preview && /^\d{4}-\d{2}-\d{2}$/.test(preview)) {
    const [year, month, day] = preview.split("-").map(Number);
    return { year, month, day, hour: 12, minute: 0 };
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const pick = (type) => Number(parts.find((part) => part.type === type).value);
  return { year: pick("year"), month: pick("month"), day: pick("day"), hour: pick("hour"), minute: pick("minute") };
}

function calendarDayNumber(now) {
  if (now.year < 2026 || (now.year === 2026 && now.month < 12)) return 24;
  if (now.year > 2026) return 32;

  const unlocked = now.hour > 0 || now.minute >= 1;
  if (now.day < 25) return 24;
  if (now.day > 31) return 32;
  if (!unlocked) return now.day - 1;
  return now.day;
}

function windowStatus(day, state) {
  if (state.opened.includes(day)) return "done";
  if (PREVIEW_ALL_DAYS) return "today";
  const today = calendarDayNumber(warsawNow());
  if (today < day) return "future";
  if (today === day) return "today";
  return "stolen";
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 4200);
}

function setRotation(value) {
  rotation = value;
  house.style.setProperty("--rot", value.toFixed(2));
}

function fitScene() {
  scale = Math.max(0.5, Math.min(1.05, (window.innerHeight - 340) / 520, (window.innerWidth - 24) / 440));
  scene.style.setProperty("--s", scale.toFixed(3));
}

/* ---------- Бант и лента ---------- */

function setPull(x, y) {
  const length = Math.hypot(x, y);
  bow.style.setProperty("--px", x.toFixed(1));
  bow.style.setProperty("--py", y.toFixed(1));
  pullStrip.style.setProperty("--len", length.toFixed(1));
  pullStrip.style.setProperty("--ang", Math.atan2(y, x).toFixed(3));
}

function releasePull() {
  bow.classList.add("is-springing");
  setPull(0, 0);
  setTimeout(() => bow.classList.remove("is-springing"), 400);
}

function updatePull(dx, dy) {
  let x = dx / scale;
  let y = dy / scale;
  const length = Math.hypot(x, y);
  const max = 120;
  if (length > max) {
    x = (x * max) / length;
    y = (y * max) / length;
  }
  setPull(x, y);
  if (length > 100) {
    drag = null;
    untie();
  }
}

function untie() {
  if (houseState !== "closed") return;
  houseState = "opening";
  velocity = 0;
  scene.classList.remove("is-dragging");
  house.classList.add("untied");
  hint.textContent = "ленточка снята!";

  setTimeout(() => {
    setRotation(((rotation % 360) + 540) % 360 - 180);
    requestAnimationFrame(() => {
      house.classList.add("is-snapping");
      setRotation(0);
    });
  }, 450);

  setTimeout(() => {
    house.classList.remove("is-snapping");
    renderWindows();
    house.classList.add("is-open");
    houseScale.classList.add("is-zoomed");
    houseState = "open";
    retie.hidden = false;
    hint.textContent = PREVIEW_ALL_DAYS ? "режим проверки: можно открыть любое окошко" : OPEN_HINT;
  }, 1400);
}

function tieBack() {
  if (houseState !== "open") return;
  houseState = "closing";
  closeOverlay();
  retie.hidden = true;
  house.classList.remove("is-open");
  houseScale.classList.remove("is-zoomed");

  setTimeout(() => {
    setPull(0, 0);
    house.classList.remove("untied");
    houseState = "closed";
    hint.textContent = CLOSED_HINT;
  }, 1000);
}

/* ---------- Вращение мышью ---------- */

function onPointerDown(event) {
  if (houseState !== "closed") return;
  if (event.pointerType === "mouse" && event.button !== 0) return;

  const onBow = Boolean(event.target.closest(".bow"));
  suppressBowClick = false;
  drag = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    lastX: event.clientX,
    lastTime: performance.now(),
    moved: false,
    mode: onBow ? "pull" : "rotate",
    target: event.target,
  };
  velocity = 0;
  if (!onBow) scene.classList.add("is-dragging");
  event.preventDefault();
}

function onPointerMove(event) {
  if (!drag || event.pointerId !== drag.id) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) > 5) drag.moved = true;
  if (!drag.moved) return;

  if (drag.mode === "pull") {
    updatePull(dx, dy);
    return;
  }

  const now = performance.now();
  const step = (event.clientX - drag.lastX) * 0.45;
  setRotation(rotation + step);
  velocity = (step / Math.max(8, now - drag.lastTime)) * 16;
  drag.lastX = event.clientX;
  drag.lastTime = now;
}

function onPointerUp(event) {
  if (!drag || event.pointerId !== drag.id) return;
  const { mode, moved, target } = drag;
  drag = null;
  scene.classList.remove("is-dragging");

  if (mode === "pull") {
    suppressBowClick = true;
    if (moved) releasePull();
    else untie();
    return;
  }

  if (moved) return;
  if (target.closest(".ribbon")) {
    untie();
    return;
  }
  if (target.closest(".house")) showToast("Сначала сними ленточку — нажми или потяни за бантик!");
}

function animate() {
  if (drag) {
    velocity *= 0.8;
  } else if (houseState === "closed" && Math.abs(velocity) > 0.03) {
    setRotation(rotation + velocity);
    velocity *= 0.94;
  } else {
    velocity = 0;
  }

  const target = 8 - Math.max(-30, Math.min(30, velocity * 3));
  swingVelocity = (swingVelocity + (target - swing) * 0.05) * 0.9;
  swing += swingVelocity;
  tag.style.setProperty("--swing", swing.toFixed(2));

  requestAnimationFrame(animate);
}

/* ---------- Окошки ---------- */

function windowMarkup(item, status) {
  const isDone = status === "done";
  const classes = ["win", `win-${item.kind}`, `is-${status}`];
  if (isDone) classes.push("is-open");

  return `
    <button class="${classes.join(" ")}" type="button" data-day="${item.day}" aria-label="Окошко ${item.day} декабря"
      style="left:${item.x}px;top:${item.y}px;width:${item.w}px;height:${item.h}px">
      <span class="win-glass">
        <span class="win-inside"></span>
        ${item.curtains ? '<span class="curtain l"></span><span class="curtain r"></span>' : ""}
        ${item.valance ? '<span class="win-valance"></span>' : ""}
        <span class="shutter l"></span>
        <span class="shutter r"></span>
      </span>
      ${status === "stolen" ? '<span class="win-stamp">DHL</span>' : ""}
      <span class="win-num">${item.day}</span>
      ${item.deco ? DECOS[item.deco] : ""}
    </button>
  `;
}

function fillWindow(node, day) {
  const inside = node.querySelector(".win-inside");
  if (THUMBS[day]) inside.style.backgroundImage = `url("${THUMBS[day]}")`;
  else inside.classList.add("music");
}

function isRevealed(day, state = loadState()) {
  return state.revealed.includes(day);
}

function markRevealed(day) {
  const state = loadState();
  if (!state.revealed.includes(day)) {
    state.revealed.push(day);
    saveState(state);
  }
  const node = facade.querySelector(`[data-day="${day}"]`);
  if (node) fillWindow(node, day);
}

function renderWindows() {
  const state = loadState();
  facade.innerHTML = WINDOWS.map((item) => windowMarkup(item, windowStatus(item.day, state))).join("");
  facade.querySelectorAll(".win.is-done").forEach((node) => {
    const day = Number(node.dataset.day);
    if (isRevealed(day, state)) fillWindow(node, day);
  });
}

function handleWindowClick(day) {
  const state = loadState();
  const status = windowStatus(day, state);

  if (status === "future") {
    showToast(`Упс! Хитрюга, это окошко откроется только ${day} декабря!`);
    return;
  }
  if (status === "stolen") {
    showToast("Увы, ты не открыла окошко, когда оно было доступно. Темные силы DHL забрали его и увезли по неверному адресу!");
    return;
  }
  if (status === "done") {
    openDay(day);
    return;
  }

  state.opened.push(day);
  saveState(state);
  const node = facade.querySelector(`[data-day="${day}"]`);
  node.classList.remove("is-today");
  node.classList.add("is-done");
  requestAnimationFrame(() => node.classList.add("is-open"));
  setTimeout(() => openDay(day), 850);
}

/* ---------- Содержимое окошек ---------- */

function closeOverlay() {
  const video = card.querySelector("video");
  if (video) video.pause();
  overlay.hidden = true;
  card.innerHTML = "";
}

function setupScratch(wrap, hintEl, onReveal) {
  const media = wrap.querySelector("img, video");
  const canvas = wrap.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  let drawing = false;
  let revealed = false;

  const paintFrost = () => {
    const rect = wrap.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#e9f3f7");
    gradient.addColorStop(1, "#cfe3ec");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    for (let i = 0; i < 70; i += 1) {
      ctx.beginPath();
      ctx.arc(Math.random() * rect.width, Math.random() * rect.height, 2 + Math.random() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#b8483a";
    ctx.font = "700 30px Caveat, cursive";
    ctx.textAlign = "center";
    ctx.fillText("протри окошко ❄", rect.width / 2, rect.height / 2);
  };

  const reveal = () => {
    revealed = true;
    canvas.style.opacity = "0";
    canvas.style.pointerEvents = "none";
    if (hintEl) hintEl.hidden = true;
    if (media.tagName === "VIDEO") media.play().catch(() => {});
    if (onReveal) onReveal();
  };

  const scratch = (event) => {
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(event.clientX - rect.left, event.clientY - rect.top, 26, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkReveal = () => {
    if (revealed) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 40) cleared += 1;
    }
    if (cleared / (data.length / 16) > 0.5) reveal();
  };

  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // synthetic pointers can't be captured
    }
    scratch(event);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (drawing) scratch(event);
  });
  canvas.addEventListener("pointerup", () => {
    drawing = false;
    checkReveal();
  });
  canvas.addEventListener("pointercancel", () => {
    drawing = false;
  });

  if (media.tagName === "IMG" && !media.complete) media.addEventListener("load", paintFrost, { once: true });
  else if (media.tagName === "VIDEO") media.addEventListener("loadeddata", paintFrost, { once: true });
  else paintFrost();

  const revealBtn = wrap.nextElementSibling && wrap.nextElementSibling.querySelector(".reveal-btn");
  if (revealBtn) revealBtn.addEventListener("click", reveal);
}

function scratchBlock(inner) {
  return `
    <div class="scratch-wrap">
      ${inner}
      <canvas class="scratch-canvas"></canvas>
    </div>
    <p class="scratch-hint">Протри окошко от инея пальцем или мышкой. <button class="reveal-btn" type="button">или открой сразу</button></p>
  `;
}

function mediaMarkup(day) {
  const item = CONTENT[day];
  return day === 27
    ? `<video src="${item.src}" controls playsinline preload="metadata"></video>`
    : `<img src="${item.src}" alt="Подарок ${day} декабря">`;
}

function renderMediaDay(day) {
  const item = CONTENT[day];
  const media = mediaMarkup(day);
  const revealed = isRevealed(day);
  card.innerHTML = `
    <h2>${day} декабря</h2>
    ${revealed ? `<div class="scratch-wrap">${media}</div>` : scratchBlock(media)}
    <p class="day-caption">${item.caption}</p>
  `;
  if (revealed) {
    const video = card.querySelector("video");
    if (video) video.play().catch(() => {});
    return;
  }
  setupScratch(card.querySelector(".scratch-wrap"), card.querySelector(".scratch-hint"), () => markRevealed(day));
}

function renderStickers() {
  const links = Array.from({ length: 8 }, (_, index) => {
    const n = String(index + 1).padStart(2, "0");
    return `<a href="assets/stickers/sticker-${n}.png" download="elen-sticker-${n}.png"><img src="assets/stickers/sticker-${n}.png" alt="Стикер ${index + 1}"></a>`;
  }).join("");

  return `
    <h2>Стикерпак твой!</h2>
    <p class="quiz-lead">Нажми на стикер, чтобы сохранить его, или скачай весь набор.</p>
    <div class="quiz-actions">
      <a class="btn" href="assets/stickers/stickerpack.zip" download="elen-stickerpack.zip">скачать стикерпак</a>
    </div>
    <div class="stickers">${links}</div>
  `;
}

function renderRecoveredGift() {
  const revealed = isRevealed(30);
  card.innerHTML = `
    <h2>30 декабря</h2>
    <p class="quiz-lead">Подарок вернули из лап DHL!</p>
    <div class="photo-pair">
      ${CONTENT[30].photos.map((src, index) => {
        const img = `<img src="${src}" alt="Возвращённый подарок ${index + 1}">`;
        return revealed ? `<div class="scratch-wrap">${img}</div>` : scratchBlock(img);
      }).join("")}
    </div>
    ${renderStickers()}
  `;
  if (revealed) return;

  let left = CONTENT[30].photos.length;
  card.querySelectorAll(".scratch-wrap").forEach((wrap) => {
    setupScratch(wrap, wrap.nextElementSibling, () => {
      left -= 1;
      if (left === 0) markRevealed(30);
    });
  });
}

function renderQuiz(step = 0) {
  if (loadState().quizDone) {
    renderRecoveredGift();
    return;
  }

  const question = QUIZ[step];
  card.innerHTML = `
    <h2>30 декабря</h2>
    <p class="quiz-lead">${CONTENT[30].caption}</p>
    <p class="quiz-question">${question.text}</p>
    <div class="quiz-options">
      ${question.options.map((option, index) => `<button class="quiz-option" type="button" data-index="${index}">${option}</button>`).join("")}
    </div>
    <p class="quiz-status" id="quizStatus"></p>
    <div class="quiz-actions">
      <button class="btn" id="quizConfirm" type="button" disabled>ответить</button>
    </div>
  `;

  const confirm = card.querySelector("#quizConfirm");
  const status = card.querySelector("#quizStatus");
  let selected = null;

  card.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      card.querySelectorAll(".quiz-option").forEach((other) => other.classList.remove("is-selected"));
      button.classList.add("is-selected");
      selected = question.options[Number(button.dataset.index)];
      confirm.disabled = false;
      status.textContent = "";
    });
  });

  confirm.addEventListener("click", () => {
    if (!selected) return;
    if (question.special && question.special[selected]) {
      status.textContent = question.special[selected];
      return;
    }
    if (selected !== question.answer) {
      status.textContent = "Упс! Это неправильный ответ, попробуй еще раз";
      return;
    }
    if (step + 1 < QUIZ.length) {
      renderQuiz(step + 1);
      return;
    }
    const state = loadState();
    state.quizDone = true;
    saveState(state);
    renderRecoveredGift();
  });
}

function openDay(day) {
  overlay.hidden = false;
  overlay.scrollTop = 0;
  if (day === 30) renderQuiz();
  else renderMediaDay(day);
}

/* ---------- Снег ---------- */

function startSnow() {
  const ctx = snowCanvas.getContext("2d");
  const flakes = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.3 + Math.random() * 2.4,
    speed: 0.12 + Math.random() * 0.3,
    phase: Math.random() * Math.PI * 2,
  }));

  const resize = () => {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
  };

  const tick = (time) => {
    ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    flakes.forEach((flake) => {
      flake.y += flake.speed / 400;
      if (flake.y > 1.03) {
        flake.y = -0.03;
        flake.x = Math.random();
      }
      const x = (flake.x + Math.sin(time / 2200 + flake.phase) * 0.012) * snowCanvas.width;
      ctx.beginPath();
      ctx.arc(x, flake.y * snowCanvas.height, flake.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(tick);
}

/* ---------- Запуск ---------- */

scene.addEventListener("pointerdown", onPointerDown);
window.addEventListener("pointermove", onPointerMove);
window.addEventListener("pointerup", onPointerUp);
window.addEventListener("pointercancel", () => {
  if (drag && drag.mode === "pull") releasePull();
  drag = null;
  scene.classList.remove("is-dragging");
});

bow.addEventListener("click", () => {
  if (suppressBowClick) {
    suppressBowClick = false;
    return;
  }
  untie();
});

facade.addEventListener("click", (event) => {
  const node = event.target.closest(".win");
  if (node && houseState === "open") handleWindowClick(Number(node.dataset.day));
});

retie.addEventListener("click", tieBack);
overlayClose.addEventListener("click", closeOverlay);
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeOverlay();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !overlay.hidden) closeOverlay();
});
window.addEventListener("resize", fitScene);

hint.textContent = CLOSED_HINT;
fitScene();
setRotation(rotation);
requestAnimationFrame(animate);
startSnow();
