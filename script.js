/* ============================================================
   DAD.OS — script.js
   Desktop-mode birthday experience with sound effects & animations
   ============================================================ */

"use strict";

/* ============================================================
   ████████  CONFIG — EDIT THIS SECTION TO PERSONALISE
   ============================================================ */

const CORRECT_PIN = "1709"; // ← Change to your 4-digit PIN

// ── Gallery Memories ──────────────────────────────────────────
const MEMORIES = [
  { src: "assets/images/dad1.jpeg",     caption: "My Superhero",          date: "Always & Forever",        memory: "You have always been my first hero, Daddy. The safest place in the world is next to you." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.25 AM.jpeg",     caption: "Your Smile",            date: "Every Single Day",        memory: "Your smile is the thing that instantly makes everything better. Never stop smiling, Daddy." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.26 AM.jpeg",  caption: "Our Family",            date: "Our Greatest Treasure",   memory: "This is what you built. A family full of love, warmth, and so much laughter." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.27 AM.jpeg",  caption: "A Moment I Treasure",   date: "One of My Favorites",     memory: "One of my favorite memories with you, Daddy. I hope we make a million more." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.28 AM.jpeg",  caption: "Just Us",               date: "Those Precious Moments",  memory: "Every moment I spent with you growing up is something I will carry with me forever." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.29 AM.jpeg",  caption: "Our Adventures",        date: "Every Trip We Took",      memory: "The world is a bigger, more exciting place because you showed it to me." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.30 AM.jpeg",  caption: "Milestones Together",   date: "Every Big Day",           memory: "You were there for every milestone, every achievement. I wouldn't have reached them without you." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.31 AM.jpeg",  caption: "Your Laugh",            date: "Every Funny Moment",      memory: "Your laugh is one of the best sounds in the world. I will never get tired of hearing it." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.32 AM.jpeg",  caption: "Your Strength",         date: "Through Everything",      memory: "I watched you carry so much weight without ever letting it show. That is the definition of strength." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.33 AM.jpeg",  caption: "Home",                  date: "Wherever You Are",        memory: "Home has never been a place for me. Home is wherever you are, Daddy." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.36 AM.jpeg",  caption: "Your Hands",            date: "That Built Everything",   memory: "These hands worked so hard for us. Every callus is a chapter of love I will never forget." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.37 AM.jpeg",  caption: "Side by Side",          date: "My Favorite Place",       memory: "There is nowhere I feel more at peace than sitting right next to you." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.36.38 AM.jpeg", caption: "Your Lessons",          date: "A Lifetime of Wisdom",    memory: "Everything you ever taught me, I carry with me every single day. You are the reason I know how to be." },
  { src: "assets/images/WhatsApp Image 2026-08-30 at 11.37.05 AM.jpeg", caption: "Forever My Daddy",      date: "Today & Always",          memory: "No matter how old I get, I will always be your little girl. Happy Birthday, Daddy. I love you so much. ❤️" }
];

// ── Timeline ──────────────────────────────────────────────────
const TIMELINE = [
  {
    era: "🌱", year: "The Beginning", title: "Childhood",
    description: "A little boy full of curiosity and dreams. Every great story has a humble beginning, and yours is no different.",
    personal: "I wish I could have been there to see you as a child."
  },
  {
    era: "🎓", year: "Growing Up", title: "Education & Dreams",
    description: "You worked hard, studied, and shaped your future with determination and purpose.",
    personal: "Your discipline taught me the value of effort."
  },
  {
    era: "💼", year: "Building a Life", title: "Career & Dedication",
    description: "You built a career through honesty and hard work, quietly sacrificing so your family could have everything.",
    personal: "I saw how hard you worked, even when you were tired. You never complained."
  },
  {
    era: "❤️", year: "Love", title: "Marriage",
    description: "You found your partner in life, and together you built something beautiful and lasting.",
    personal: "Watching you and Mom together taught me what real love looks like."
  },
  {
    era: "👨‍👩‍👧", year: "The Best Chapter", title: "Our Family",
    description: "You became a father — and the world became a better place for it. You gave us safety, warmth, laughter, and love.",
    personal: "The day you became my dad was the best day of my life."
  },
  {
    era: "⭐", year: "Every Day", title: "Becoming My Dad",
    description: "Every morning you woke up and chose us. Chose to sacrifice, protect, guide, and love us unconditionally.",
    personal: "You didn't just raise me. You believed in me before I believed in myself."
  },
  {
    era: "🎂", year: "Today", title: "Happy Birthday, Daddy ❤️",
    description: "Today we celebrate you. Not just the years you've lived, but every life you've touched — especially mine.",
    personal: "Your journey became the reason mine began. Happy Birthday, Daddy. ❤️"
  }
];

// ── Quiz ──────────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
  { question: "Who is Dad's most troublesome child? 😂", options: ["A) Me","B) My brother","C) Both of us 😜","D) Dad himself 😂"], correctIndex: 1, funFact: "You always know who the real troublemaker is. 😄" },
  { question: "What is Dad's favorite thing about his children?", options: ["A) Our smile","B) Our achievements","C) Spending time together","D) Everything about us ❤️"], correctIndex: 3, funFact: "You love us in every way, and that is the best gift of all. ❤️" },
  { question: "Which child calls Dad the most?", options: ["A) Me","B) My brother/sister","C) Both equally","D) Depends on who needs money! 💰😂"], correctIndex: 0, funFact: "Some calls are just love, some are just emergencies — either way, you always call. ❤️" },
  { question: "Who was the naughtiest child when they were little?", options: ["A) Me 😂","B) My sibling","C) Both of us","D) Dad won't tell 🤫"], correctIndex: 1, funFact: "The worst little troublemaker is still the favorite one, obviously. 😄" }
];

// ── Family Tree ───────────────────────────────────────────────
const FAMILY_MEMBERS = {
  parents: [
    { emoji: "👨", name: "Daddy", role: "The Greatest Dad", isDad: true,
      message: "The man who built everything, sacrificed everything, and loved us unconditionally. My first hero." },
    { emoji: "👩", name: "Mom", role: "The Heart of Our Home", isDad: false,
      message: "The strongest, most loving woman I know. Together with Daddy, you built a home full of love." }
  ],
  children: [
    { emoji: "👧", name: "Me", role: "Your Daughter ❤️", isDad: false,
      message: "The girl who is learning to build technology, but was built by you. I love you, Daddy." }
  ]
};

// ── Letter ────────────────────────────────────────────────────
const LETTER_CONTENT = {
  typedPortion: "Dear Daddy,\n\nThank you for everything, Dad.❤️",
  fullLetter: `
    <p class="letter-greeting">Dear Daddy ❤️</p>
    <p>Happy Birthday to the best dad in the world! 🎂</p>
    <p>Thank you for always being there for me, supporting me, and believing in me. You have always been my strength and my biggest supporter.</p>
    <p>I am so lucky and proud to be your daughter.</p>
    <p><strong>Happy Birthday, Daddy! 🎉🎂❤️</strong></p>
    <p class="letter-sign">With lots of love,
<strong>Your Daughter ❤️</strong></p>
  `
};

/* ============================================================
   END OF CONFIG
   ============================================================ */


/* ============================================================
   SOUND EFFECTS ENGINE  (Web Audio API — no files needed)
   ============================================================ */
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

// Generic tone player
function playTone(freq, type, duration, vol, delay = 0, fadeOut = true) {
  try {
    const ctx  = getAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type      = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    if (fadeOut) gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime  + delay + duration + 0.05);
  } catch(e) {}
}

// Noise burst helper
function playNoiseBurst(duration, vol, filterFreq, filterQ) {
  try {
    const ctx    = getAudioCtx();
    const buf    = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const data   = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src    = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain   = ctx.createGain();
    src.buffer   = buf;
    filter.type  = "bandpass";
    filter.frequency.setValueAtTime(filterFreq || 800, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(200, ctx.currentTime + duration);
    filter.Q.value = filterQ || 0.5;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    src.start();
  } catch(e) {}
}

// ── Named sound effects ──
const SFX = {
  // Boot beep — retro computer startup
  boot() {
    playTone(220, "square", 0.08, 0.12, 0.0);
    playTone(440, "square", 0.08, 0.12, 0.1);
    playTone(880, "square", 0.14, 0.15, 0.2);
  },

  // Key press — single soft click
  keyBeep() {
    playTone(600, "sine", 0.06, 0.06);
  },

  // PIN digit — soft high click
  pinBeep() {
    playTone(880, "sine", 0.07, 0.08);
  },

  // PIN wrong — low buzz
  pinWrong() {
    playTone(180, "sawtooth", 0.25, 0.18, 0.0);
    playTone(160, "sawtooth", 0.25, 0.18, 0.12);
  },

  // Access granted — ascending arpeggio
  accessGranted() {
    [523, 659, 784, 1047].forEach((f, i) => playTone(f, "sine", 0.28, 0.18, i * 0.12));
  },

  // App open — rising whoosh
  appOpen() {
    playNoiseBurst(0.5, 0.2, 600, 0.6);
    playTone(400, "sine", 0.15, 0.08, 0.05);
    playTone(800, "sine", 0.15, 0.06, 0.12);
  },

  // App close — descending whoosh
  appClose() {
    playNoiseBurst(0.35, 0.15, 400, 0.5);
    playTone(600, "sine", 0.12, 0.06, 0.0);
    playTone(300, "sine", 0.12, 0.05, 0.08);
  },

  // Desktop ready — warm chord
  desktopReady() {
    [392, 494, 587, 784].forEach((f, i) => playTone(f, "sine", 0.5, 0.1, i * 0.08));
  },

  // Gallery photo change — soft camera shutter
  photoChange() {
    playTone(1200, "sine", 0.04, 0.07, 0.0);
    playTone(900,  "sine", 0.04, 0.05, 0.04);
  },

  // Family tree node click — warm chime
  familyNode() {
    playTone(784, "sine", 0.3, 0.13);
    playTone(988, "sine", 0.3, 0.10, 0.06);
  },

  // Timeline item reveal — subtle shimmer
  timelineReveal() {
    playTone(600, "sine", 0.2, 0.05);
    playTone(900, "sine", 0.2, 0.04, 0.05);
  },

  // Quiz correct — happy major chord
  quizCorrect() {
    [523, 659, 784].forEach((f, i) => playTone(f, "sine", 0.4, 0.15, i * 0.05));
    playTone(1047, "sine", 0.5, 0.18, 0.2);
  },

  // Quiz wrong — sad descending
  quizWrong() {
    playTone(392, "sine", 0.2, 0.15, 0.0);
    playTone(330, "sine", 0.2, 0.15, 0.15);
    playTone(262, "sine", 0.3, 0.12, 0.3);
  },

  // Quiz result — fanfare
  quizResult() {
    const melody = [523, 523, 659, 784, 784, 659, 784, 1047];
    melody.forEach((f, i) => playTone(f, "sine", 0.22, 0.16, i * 0.13));
  },

  // Letter typing — soft typewriter tick
  typeTick() {
    playTone(800 + Math.random() * 200, "square", 0.03, 0.04);
  },

  // Letter reveal — emotional string swell
  letterReveal() {
    [[262,0],[330,0.08],[392,0.16],[494,0.24],[523,0.32]].forEach(([f,d]) =>
      playTone(f, "sine", 2.0, 0.08, d));
  },

  // Heartbeat — two thumps
  heartbeat() {
    playTone(60, "sine", 0.12, 0.35, 0.0);
    playTone(55, "sine", 0.10, 0.28, 0.15);
  },

  // Confetti pop — bright pop burst
  confettiPop() {
    [1047, 1319, 1568, 2093].forEach((f, i) => playTone(f, "sine", 0.15, 0.12, i * 0.04));
  },

  // Final love — soaring major scale
  finalLove() {
    const scale = [523, 587, 659, 698, 784, 880, 988, 1047];
    scale.forEach((f, i) => playTone(f, "sine", 0.6, 0.14, i * 0.12));
  },

  // Achievement — triumphant chord
  achievement() {
    [440, 554, 659, 880].forEach((f, i) => playTone(f, "sine", 0.8, 0.12, i * 0.1));
    playTone(1047, "sine", 1.0, 0.15, 0.5);
  }
};


/* ============================================================
   STATE
   ============================================================ */
let currentPinInput    = "";
let currentPhotoIndex  = 0;
let galleryAutoTimer   = null;
let quizIndex          = 0;
let quizScore          = 0;
let quizAnswered       = false;
let quizCompleted      = false;
let letterTypeInterval = null;
let letterRevealed     = false;
let musicPlaying       = false;
let particleRAFs       = {};
let birthdayCountdownInterval = null;
let blownCandles = new Set();


/* ============================================================
   BOOT SEQUENCE
   ============================================================ */
const bootLines = [
  { text: "DAD.OS v∞.0  —  Initializing...",          cls: "log-ok",    delay: 300  },
  { text: "",                                          cls: "",          delay: 100  },
  { text: "  Loading Memories.............. ",         cls: "log-line",  delay: 600,  suffix: "[100%]", sfxCls: "log-ok"    },
  { text: "  Loading Family................ ",         cls: "log-line",  delay: 900,  suffix: "[100%]", sfxCls: "log-ok"    },
  { text: "  Loading Happiness............. ",         cls: "log-line",  delay: 1200, suffix: "[100%]", sfxCls: "log-ok"    },
  { text: "  Loading Life Lessons.......... ",         cls: "log-line",  delay: 1500, suffix: "[100%]", sfxCls: "log-ok"    },
  { text: "  Loading Dad Jokes............. ",         cls: "log-line",  delay: 1800, suffix: "[100%]", sfxCls: "log-ok"    },
  { text: "  Loading Love.................. ",         cls: "log-line",  delay: 2100, suffix: "[∞%]",   sfxCls: "log-heart" },
  { text: "",                                          cls: "",          delay: 2500  },
  { text: "  SYSTEM STATUS: BEST DAD DETECTED ❤️",    cls: "log-sys",   delay: 2700  },
  { text: "",                                          cls: "",          delay: 3000  },
  { text: "  Welcome, Daddy.",                         cls: "log-ok",    delay: 3200  }
];

function runBoot() {
  const logEl = document.getElementById("bootLog");
  logEl.innerHTML = "";
  bootLines.forEach((line) => {
    setTimeout(() => {
      const div = document.createElement("div");
      div.className = "log-line " + (line.cls || "");
      if (line.suffix) {
        div.innerHTML = line.text + `<span class="${line.sfxCls}">${line.suffix}</span>`;
      } else {
        div.textContent = line.text;
      }
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
      // Beep for each loaded line
      if (line.suffix) SFX.keyBeep();
    }, line.delay);
  });
  // Boot sound at start
  setTimeout(() => SFX.boot(), 100);
  // Show "Press ENTER" after boot finishes
  setTimeout(() => {
    document.getElementById("bootEnterPrompt").classList.remove("hidden");
  }, 3800);
}

// Keyboard: ENTER on boot screen
document.addEventListener("keydown", (e) => {
  const boot   = document.getElementById("bootScreen");
  const prompt = document.getElementById("bootEnterPrompt");
  if (boot && boot.classList.contains("active") && prompt && !prompt.classList.contains("hidden") && e.key === "Enter") {
    SFX.keyBeep();
    goToLogin();
  }
});

function goToLogin() {
  SFX.appOpen();
  transitionScreen("bootScreen", "loginScreen");
}


/* ============================================================
   PIN / LOGIN
   ============================================================ */
function enterPin(digit) {
  if (currentPinInput.length >= 4) return;
  SFX.pinBeep();
  currentPinInput += String(digit);
  updatePinDisplay();
  if (currentPinInput.length === 4) setTimeout(submitPin, 250);
}

function updatePinDisplay() {
  for (let i = 0; i < 4; i++) {
    document.getElementById("dot" + i).classList.toggle("filled", i < currentPinInput.length);
  }
}

function clearPin() {
  currentPinInput = currentPinInput.slice(0, -1);
  updatePinDisplay();
  document.getElementById("loginError").classList.add("hidden");
  SFX.keyBeep();
}

function submitPin() {
  if (currentPinInput === CORRECT_PIN) {
    SFX.accessGranted();
    showAccessGranted();
  } else {
    SFX.pinWrong();
    document.getElementById("loginError").classList.remove("hidden");
    const card = document.querySelector(".login-card");
    card.style.animation = "none";
    card.offsetHeight; // force reflow
    card.style.animation = "shakeX 0.5s ease";
    setTimeout(() => { currentPinInput = ""; updatePinDisplay(); }, 700);
  }
}

// Keyboard support for login
document.addEventListener("keydown", (e) => {
  const login = document.getElementById("loginScreen");
  if (!login || !login.classList.contains("active")) return;
  if (e.key >= "0" && e.key <= "9") enterPin(parseInt(e.key));
  if (e.key === "Backspace") clearPin();
  if (e.key === "Enter") submitPin();
});


/* ============================================================
   ACCESS GRANTED
   ============================================================ */
function showAccessGranted() {
  transitionScreen("loginScreen", "accessGrantedScreen");
  // Animate loading bar
  let progress = 0;
  const bar = document.querySelector(".access-loader-bar");
  const interval = setInterval(() => {
    progress += 2;
    if (bar) bar.style.width = progress + "%";
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => goToDesktop(), 400);
    }
  }, 40);
}

function goToDesktop() {
  transitionScreen("accessGrantedScreen", "desktopScreen");
  document.getElementById("musicControl").classList.remove("hidden");
  initParticleCanvas("desktopParticles", 35);
  startClock();
  startBirthdayCountdown();
  setTimeout(() => SFX.desktopReady(), 600);
}


/* ============================================================
   SCREEN TRANSITIONS
   ============================================================ */
function transitionScreen(fromId, toId) {
  const from = document.getElementById(fromId);
  const to   = document.getElementById(toId);
  if (!from || !to) return;
  from.classList.add("fade-out");
  setTimeout(() => {
    from.classList.remove("active", "fade-out");
    from.style.display = "none";
    to.style.display = "flex";
    to.offsetHeight; // force reflow
    to.classList.add("active");
  }, 600);
}


/* ============================================================
   DESKTOP CLOCK
   ============================================================ */
function startClock() {
  const el = document.getElementById("taskbarClock");
  if (!el) return;
  function update() {
    const now = new Date();
    const opts = { weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    el.textContent = now.toLocaleTimeString('en-US', opts);
  }
  update();
  setInterval(update, 1000);
}

function updateBirthdayCountdown() {
  const countdownEl = document.getElementById("birthdayCountdown");
  if (!countdownEl) return;

  const now = new Date();
  const target = new Date(now.getFullYear(), 8, 17, 0, 0, 0, 0);

  if (now > target) {
   target.setFullYear(target.getFullYear() + 1);
  }

  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  countdownEl.textContent = `Birthday countdown: ${days}d ${hours}h ${mins}m ${secs}s`;
}

function startBirthdayCountdown() {
  if (birthdayCountdownInterval) clearInterval(birthdayCountdownInterval);
  updateBirthdayCountdown();
  birthdayCountdownInterval = setInterval(updateBirthdayCountdown, 1000);
}


/* ============================================================
   BIRTHDAY CAKE MODAL
   ============================================================ */
function resetCakeModal() {
  blownCandles = new Set();
  const candles = document.querySelectorAll(".candle");
  candles.forEach((candle) => candle.classList.remove("blow"));

  const message = document.getElementById("cakeMessage");
  if (message) message.textContent = "Make a wish, Dad...";

  const personal = document.getElementById("cakePersonalMessage");
  if (personal) personal.classList.add("hidden");

  const confetti = document.getElementById("cakeConfetti");
  if (confetti) confetti.innerHTML = "";
}

function spawnCakeConfetti() {
  const confetti = document.getElementById("cakeConfetti");
  if (!confetti) return;

  confetti.innerHTML = "";
  const colors = ["#ff7eb3", "#ffd700", "#00e5ff", "#00e676", "#ff8a1e", "#ffffff"];

  for (let i = 0; i < 30; i++) {
   const piece = document.createElement("span");
   piece.style.left = `${Math.random() * 100}%`;
   piece.style.background = colors[Math.floor(Math.random() * colors.length)];
   piece.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
   piece.style.transform = `rotate(${Math.random() * 180}deg)`;
   confetti.appendChild(piece);
  }

  setTimeout(() => {
   confetti.innerHTML = "";
  }, 2200);
}

function triggerCakeCelebration() {
  const message = document.getElementById("cakeMessage");
  if (message) message.textContent = "Happy Birthday, Daddy! ❤️";

  const personal = document.getElementById("cakePersonalMessage");
  if (personal) {
   personal.textContent = "Happy Birthday, Daddy! You are my greatest blessing, my hero, and the reason my heart feels so safe. I love you always ❤️";
   personal.classList.remove("hidden");
  }

  spawnCakeConfetti();

  const audio = document.getElementById("bgMusic");
  if (audio) {
   audio.currentTime = 0;
   audio.play().catch(() => {});
   audio.loop = true;
  }

  const musicBtn = document.getElementById("musicBtn");
  if (musicBtn) {
   musicBtn.textContent = "🔊";
  }
  musicPlaying = true;

  if (window.SFX && SFX.confettiPop) {
   setTimeout(() => SFX.confettiPop(), 150);
   setTimeout(() => SFX.finalLove(), 450);
  }
}

function blowCakeCandle(index) {
  if (blownCandles.has(index)) return;

  const candle = document.querySelector(`.candle[data-index="${index}"]`);
  if (!candle) return;

  candle.classList.add("blow");
  blownCandles.add(index);

  if (blownCandles.size === 3) {
   triggerCakeCelebration();
  }
}

function openCakeModal() {
  resetCakeModal();
  const modal = document.getElementById("cakeModal");
  if (!modal) return;
  modal.classList.remove("hidden");
}

function closeCakeModal() {
  const modal = document.getElementById("cakeModal");
  if (!modal) return;
  modal.classList.add("hidden");
}


/* ============================================================
   APP WINDOW SYSTEM
   ============================================================ */
const APP_MAP = {
  gallery:     "appGallery",
  family:      "appFamily",
  timeline:    "appTimeline",
  quiz:        "appQuiz",
  achievement: "appAchievement",
  letter:      "appLetter",
  surprise:    "appSurprise"
};

function openApp(name) {
  const elId = APP_MAP[name];
  if (!elId) return;
  const el = document.getElementById(elId);
  if (!el) return;

  SFX.appOpen();
  el.classList.remove("hidden", "app-closing");
  el.style.display = "flex";
  el.style.animation = "none";
  el.offsetHeight;
  el.style.animation = "appWindowIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both";

  // App-specific initialization
  switch(name) {
    case "gallery":     initGallery(); break;
    case "family":      buildFamilyTree(); break;
    case "timeline":    buildTimeline(); break;
    case "letter":      startLetterTyping(); break;
    case "achievement": SFX.achievement(); break;
    case "surprise":    initSurprise(); break;
  }
}

function closeApp(name) {
  const elId = APP_MAP[name];
  if (!elId) return;
  const el = document.getElementById(elId);
  if (!el) return;

  SFX.appClose();
  el.classList.add("app-closing");
  setTimeout(() => {
    el.classList.add("hidden");
    el.classList.remove("app-closing");
    el.style.display = "none";
    // Cleanup
    if (name === "gallery" && galleryAutoTimer) { clearInterval(galleryAutoTimer); galleryAutoTimer = null; }
    if (name === "letter" && letterTypeInterval) { clearInterval(letterTypeInterval); letterTypeInterval = null; }
    if (name === "surprise") {
      stopSurpriseMedia();
    }
  }, 350);
}


/* ============================================================
   PARTICLE CANVAS
   ============================================================ */
function initParticleCanvas(canvasId, count) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (particleRAFs[canvasId]) { cancelAnimationFrame(particleRAFs[canvasId]); delete particleRAFs[canvasId]; }

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.6 ? "#ff7eb3" : "#00e5ff"
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      const hex = Math.round(p.alpha * 255).toString(16).padStart(2, "0");
      ctx.fillStyle = p.color + hex;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    particleRAFs[canvasId] = requestAnimationFrame(draw);
  }
  draw();
}


/* ============================================================
   GALLERY
   ============================================================ */
function initGallery() {
  currentPhotoIndex = 0;
  buildGalleryDots();
  renderPhoto();
  // Auto-cycle every 4 seconds
  if (galleryAutoTimer) clearInterval(galleryAutoTimer);
  galleryAutoTimer = setInterval(() => {
    currentPhotoIndex = (currentPhotoIndex + 1) % MEMORIES.length;
    SFX.photoChange();
    renderPhoto();
  }, 4000);
}

function buildGalleryDots() {
  const dotsEl = document.getElementById("galleryDots");
  if (!dotsEl) return;
  dotsEl.innerHTML = "";
  MEMORIES.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "gallery-dot" + (i === 0 ? " active" : "");
    d.onclick = () => {
      SFX.photoChange();
      currentPhotoIndex = i;
      renderPhoto();
      // Reset auto-timer
      if (galleryAutoTimer) clearInterval(galleryAutoTimer);
      galleryAutoTimer = null;
    };
    dotsEl.appendChild(d);
  });
}

function renderPhoto() {
  const mem  = MEMORIES[currentPhotoIndex];
  const img  = document.getElementById("galleryImg");
  const wrap = document.getElementById("galleryImgWrap");
  if (!img || !wrap) return;

  // Fade out
  wrap.style.opacity = "0";
  wrap.style.transform = "scale(0.96)";

  setTimeout(() => {
    img.src = mem.src;
    img.onerror = () => { img.src = generatePlaceholder(currentPhotoIndex); };
    document.getElementById("galleryCaption").textContent = mem.caption;
    document.getElementById("galleryDate").textContent    = mem.date;
    document.getElementById("galleryMemory").textContent  = mem.memory;
    document.getElementById("memCounter").textContent     = `Memory #${String(currentPhotoIndex + 1).padStart(2, "0")}`;

    // Fade in
    wrap.style.transition = "opacity 0.45s ease, transform 0.45s ease";
    wrap.style.opacity = "1";
    wrap.style.transform = "scale(1)";

    // Update dots
    document.querySelectorAll(".gallery-dot").forEach((d, i) =>
      d.classList.toggle("active", i === currentPhotoIndex));
  }, 220);
}

function changePhoto(dir) {
  // Stop auto-cycle on manual interaction
  if (galleryAutoTimer) { clearInterval(galleryAutoTimer); galleryAutoTimer = null; }
  SFX.photoChange();
  currentPhotoIndex = (currentPhotoIndex + dir + MEMORIES.length) % MEMORIES.length;
  renderPhoto();
}

function openLightbox() {
  SFX.photoChange();
  const lb  = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  if (!lb || !img) return;
  img.src = MEMORIES[currentPhotoIndex].src;
  img.onerror = () => { img.src = generatePlaceholder(currentPhotoIndex); };
  lb.classList.remove("hidden");
}

function closeLightbox() {
  SFX.keyBeep();
  document.getElementById("lightbox").classList.add("hidden");
}

function generatePlaceholder(index) {
  const c = document.createElement("canvas");
  c.width = 400; c.height = 300;
  const ctx = c.getContext("2d");
  const colors = ["#0d1a2d", "#1a0d2d", "#0d2d1a", "#1a1a0d"];
  ctx.fillStyle = colors[index % colors.length];
  ctx.fillRect(0, 0, 400, 300);
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.font = "48px serif"; ctx.textAlign = "center";
  ctx.fillText("📸", 200, 135);
  ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.font = "14px Arial";
  ctx.fillText("Add your photo here ❤️", 200, 175);
  return c.toDataURL();
}


/* ============================================================
   FAMILY TREE
   ============================================================ */
function buildFamilyTree() {
  const container = document.getElementById("familyTree");
  if (!container || container.dataset.built) return;
  container.dataset.built = "true";
  container.innerHTML = "";

  // Parents row
  const parentsRow = document.createElement("div");
  parentsRow.className = "tree-row";
  FAMILY_MEMBERS.parents.forEach((member, i) => {
    const node = createTreeNode(member);
    if (i === 0) node.style.animationDelay = "0.1s";
    if (i === 1) node.style.animationDelay = "0.25s";
    parentsRow.appendChild(node);

    // Add horizontal connector between parents
    if (i === 0 && FAMILY_MEMBERS.parents.length > 1) {
      const hLine = document.createElement("div");
      hLine.className = "tree-h-line";
      parentsRow.appendChild(hLine);
    }
  });
  container.appendChild(parentsRow);

  // Vertical connector
  const conn = document.createElement("div");
  conn.className = "tree-connector";
  container.appendChild(conn);

  // Children row
  const childrenRow = document.createElement("div");
  childrenRow.className = "tree-row";
  FAMILY_MEMBERS.children.forEach((member, i) => {
    const node = createTreeNode(member);
    node.style.animationDelay = (0.4 + i * 0.15) + "s";
    childrenRow.appendChild(node);
  });
  container.appendChild(childrenRow);
}

function createTreeNode(member) {
  const node = document.createElement("div");
  node.className = "tree-node" + (member.isDad ? " dad-node" : "");
  node.innerHTML = `
    <span class="node-emoji">${member.emoji}</span>
    <div class="node-name">${member.name}</div>
    <div class="node-role">${member.role}</div>
  `;
  node.onclick = () => showFamilyPopup(member);
  return node;
}

function showFamilyPopup(member) {
  SFX.familyNode();
  const popup = document.getElementById("familyPopup");
  if (!popup) return;
  document.getElementById("popupPhoto").style.display = "none";
  document.getElementById("popupName").textContent     = member.name;
  document.getElementById("popupRelation").textContent = member.role;
  document.getElementById("popupMessage").textContent  = member.message;
  popup.classList.remove("hidden");
}

function closeFamilyPopup() {
  SFX.keyBeep();
  const popup = document.getElementById("familyPopup");
  if (popup) popup.classList.add("hidden");
}


/* ============================================================
   TIMELINE
   ============================================================ */
function buildTimeline() {
  const container = document.getElementById("timelineContainer");
  if (!container || container.dataset.built) return;
  container.dataset.built = "true";
  container.innerHTML = "";

  TIMELINE.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <div class="timeline-card">
        <div class="timeline-header">
          <span class="timeline-era">${item.era}</span>
          <span class="timeline-year">${item.year}</span>
        </div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.description}</div>
        <div class="timeline-personal">"${item.personal}"</div>
      </div>
    `;
    container.appendChild(div);

    // Staggered reveal with Intersection Observer
    setTimeout(() => {
      div.classList.add("visible");
      SFX.timelineReveal();
    }, 300 + i * 350);
  });

  // Show end quote after all items
  setTimeout(() => {
    const endQuote = document.querySelector(".timeline-end-quote");
    if (endQuote) endQuote.classList.add("visible");
  }, 300 + TIMELINE.length * 350 + 500);
}


/* ============================================================
   QUIZ
   ============================================================ */
function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  document.getElementById("quizIntro").classList.add("hidden");
  document.getElementById("quizGame").classList.remove("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  SFX.keyBeep();
  renderQuestion();
}

function renderQuestion() {
  const q     = QUIZ_QUESTIONS[quizIndex];
  const total = QUIZ_QUESTIONS.length;
  document.getElementById("quizQNum").textContent        = `Question ${quizIndex + 1}/${total}`;
  document.getElementById("quizScore").textContent       = `Score: ${quizScore}`;
  document.getElementById("quizQuestion").textContent    = q.question;
  document.getElementById("quizProgressBar").style.width = `${(quizIndex / total) * 100}%`;

  const optionsEl = document.getElementById("quizOptions");
  optionsEl.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className   = "quiz-option";
    btn.textContent = opt;
    btn.onclick     = () => selectAnswer(i, btn);
    optionsEl.appendChild(btn);
  });
  document.getElementById("quizFeedback").classList.add("hidden");
  quizAnswered = false;
}

function selectAnswer(index, btnEl) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q       = QUIZ_QUESTIONS[quizIndex];
  const correct = index === q.correctIndex;

  // Highlight correct/wrong
  document.querySelectorAll(".quiz-option").forEach((b, i) => {
    b.disabled = true;
    if (i === q.correctIndex) b.classList.add("correct");
  });
  if (!correct) btnEl.classList.add("wrong");

  if (correct) { quizScore++; SFX.quizCorrect(); }
  else SFX.quizWrong();

  // Feedback
  const fb = document.getElementById("quizFeedback");
  fb.className = "quiz-feedback " + (correct ? "correct-fb" : "wrong-fb");
  fb.innerHTML = correct ? `✅ Correct! ${q.funFact}` : `❌ Not quite — but ${q.funFact}`;
  fb.classList.remove("hidden");

  document.getElementById("quizScore").textContent = `Score: ${quizScore}`;

  // Next question or results
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < QUIZ_QUESTIONS.length) {
      renderQuestion();
    } else {
      showQuizResult();
    }
  }, 2500);
}

function showQuizResult() {
  const total = QUIZ_QUESTIONS.length;
  document.getElementById("quizGame").classList.add("hidden");
  const resultEl = document.getElementById("quizResult");
  resultEl.classList.remove("hidden");
  SFX.quizResult();
  quizCompleted = true;

  // Update surprise lock badge
  const lockBadge = document.getElementById("lockBadge");
  if (lockBadge) lockBadge.textContent = "🔓";

  let icon, title, msg;
  if (quizScore === total)           { icon="🏆"; title="DAD LEVEL: LEGENDARY"; msg="You officially know your daughter extremely well! ❤️<br/>Without doubt, the World's Greatest Dad."; }
  else if (quizScore >= total * 0.7) { icon="⭐"; title="DAD LEVEL: EXPERT";    msg="You know your daughter so well! ❤️<br/>A few surprises left — that makes life more fun. 😄"; }
  else if (quizScore >= total * 0.4) { icon="😄"; title="DAD LEVEL: AWESOME";   msg="Not bad at all, Daddy! 😄<br/>I think we need more dinner conversations. 🍕❤️"; }
  else                               { icon="❤️"; title="DAD LEVEL: LOVING";    msg="We need more father-daughter conversations! 😄<br/>But that means I get more time with you. ❤️"; }

  resultEl.innerHTML = `
    <div class="quiz-result-icon">${icon}</div>
    <div class="quiz-result-title">${title}</div>
    <div class="quiz-result-score">${quizScore}/${total}</div>
    <div class="quiz-result-msg">${msg}</div>
    <p style="color:var(--green);font-family:var(--font-mono);font-size:0.82rem;margin-bottom:20px;">
      🎁 The Final Surprise is now UNLOCKED!
    </p>
    <button class="btn-primary" onclick="closeApp('quiz')">Close ❤️</button>
  `;
}


/* ============================================================
   LETTER
   ============================================================ */
function startLetterTyping() {
  if (letterRevealed) {
    // Already revealed — just show the full letter
    document.getElementById("letterTyped").classList.add("hidden");
    const fullEl = document.getElementById("letterFull");
    fullEl.innerHTML = LETTER_CONTENT.fullLetter;
    fullEl.classList.remove("hidden");
    return;
  }

  const typedEl = document.getElementById("letterTyped");
  const fullEl  = document.getElementById("letterFull");
  typedEl.textContent = "";
  typedEl.classList.remove("hidden", "done");
  fullEl.classList.add("hidden");

  let i = 0;
  const text = LETTER_CONTENT.typedPortion;
  if (letterTypeInterval) clearInterval(letterTypeInterval);

  letterTypeInterval = setInterval(() => {
    if (i < text.length) {
      typedEl.textContent += text.charAt(i);
      if (i % 3 === 0) SFX.typeTick();
      i++;
      // Auto-scroll the letter paper
      const paper = document.getElementById("letterPaper");
      if (paper) paper.scrollTop = paper.scrollHeight;
    } else {
      clearInterval(letterTypeInterval);
      letterTypeInterval = null;
      typedEl.classList.add("done");
      // Auto-reveal full letter after pause
      setTimeout(() => {
        revealFullLetter();
      }, 2500);
    }
  }, 35);
}

function revealFullLetter() {
  if (letterTypeInterval) { clearInterval(letterTypeInterval); letterTypeInterval = null; }
  letterRevealed = true;
  SFX.letterReveal();
  const typedEl = document.getElementById("letterTyped");
  const fullEl  = document.getElementById("letterFull");
  typedEl.classList.add("hidden");
  fullEl.innerHTML = LETTER_CONTENT.fullLetter;
  fullEl.classList.remove("hidden");
}


/* ============================================================
   SURPRISE
   ============================================================ */
function initSurprise() {
  const locked   = document.getElementById("surpriseLocked");
  const unlocked = document.getElementById("surpriseUnlocked");

  if (quizCompleted) {
    // UNLOCKED
    locked.classList.add("hidden");
    unlocked.classList.remove("hidden");
    startSurpriseEffects();
  } else {
    // LOCKED
    locked.classList.remove("hidden");
    unlocked.classList.add("hidden");
    // Update progress bar based on quiz status
    const pct = Math.round((quizIndex / QUIZ_QUESTIONS.length) * 100);
    const bar  = document.getElementById("surpriseProgBar");
    const text = document.getElementById("surpriseProgText");
    if (bar)  bar.style.width = pct + "%";
    if (text) text.textContent = `Progress: ${pct}%`;
  }
}

function stopSurpriseMedia() {
  const video = document.getElementById("surpriseVideo");
  if (video) {
    video.pause();
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;
  }

  const audio = document.getElementById("bgMusic");
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }

  const musicBtn = document.getElementById("musicBtn");
  if (musicBtn) musicBtn.textContent = "🔇";
  musicPlaying = false;
}

function startSurpriseEffects() {
  const video = document.getElementById("surpriseVideo");
  const videoScreen = document.getElementById("surpriseVideoScreen");
  const content = document.getElementById("surpriseContent");

  if (video) {
    video.pause();
    video.currentTime = 0;
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
    video.controls = true;
    video.onended = () => {
      if (videoScreen) videoScreen.classList.add("fade-out");
      setTimeout(() => {
        if (videoScreen) videoScreen.classList.add("hidden");
        if (content) {
          content.classList.remove("hidden");
          content.classList.add("fade-in");
        }
        initConfetti();

        const audio = document.getElementById("bgMusic");
        if (audio) {
          audio.currentTime = 0;
          audio.loop = true;
          audio.play().catch(() => {});
        }
        musicPlaying = true;
        const musicBtn = document.getElementById("musicBtn");
        if (musicBtn) musicBtn.textContent = "🔊";
      }, 450);
    };
  }

  if (videoScreen) {
    videoScreen.classList.remove("hidden", "fade-out");
  }
  if (content) {
    content.classList.add("hidden");
    content.classList.remove("fade-in");
  }

  setTimeout(() => {
    if (video && video.readyState >= 2) {
      video.play().catch(() => {});
    }
  }, 250);

  initConfetti();
  const heartsEl = document.getElementById("floatingHearts");
  if (heartsEl && !heartsEl.dataset.built) {
    heartsEl.dataset.built = "true";
    for (let i = 0; i < 5; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = "❤️";
      heartsEl.appendChild(span);
    }
  }

  setTimeout(() => SFX.confettiPop(), 400);
  setTimeout(() => SFX.confettiPop(), 900);
  setTimeout(() => SFX.heartbeat(), 1400);
  setTimeout(() => SFX.finalLove(), 2000);
}


/* ============================================================
   CONFETTI
   ============================================================ */
function initConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ["#ff6384","#36a2eb","#ffce56","#4bc0c0","#9966ff","#ff9f40","#ff7eb3","#00e5ff","#ffd700","#00e676"];

  for (let i = 0; i < 200; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: Math.random() * 12 + 5,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      drot: (Math.random() - 0.5) * 4,
      speed: Math.random() * 3 + 2,
      drift: (Math.random() - 0.5) * 1.5
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.y += p.speed;
      p.x += p.drift;
      p.rot += p.drot;
      if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
    });
    requestAnimationFrame(draw);
  }
  draw();
}


/* ============================================================
   MUSIC
   ============================================================ */
function toggleMusic() {
  const audio = document.getElementById("bgMusic");
  const btn   = document.getElementById("musicBtn");
  if (!audio || !btn) return;

  if (musicPlaying) {
    audio.pause();
    btn.textContent = "🔇";
    musicPlaying = false;
  } else {
    audio.play().catch(() => {});
    btn.textContent = "🔊";
    musicPlaying = true;
  }
  SFX.keyBeep();
}


/* ============================================================
   INIT
   ============================================================ */
window.addEventListener("DOMContentLoaded", () => {
  // Initialize boot particles
  initParticleCanvas("bootParticles", 30);
  // Start boot sequence
  runBoot();
});
