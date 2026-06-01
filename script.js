/* ============================================================
   Maaf Ibey – Interactive Apology Website
   Pure Vanilla JS  |  No dependencies
   ============================================================ */

// ── State ───────────────────────────────────────────────────
let dodgeCount = 0;
const DODGE_THRESHOLD = 10;

const dodgeMessages = [
  "Ibeyyy? 🥺",
  "Baikan Yahh? ❤️",
  "Aku udah nyesel selalu bikin salah 😭",
  "Sekali aja pencet YES 😆",
  "Jangan galak dong sayang 💔",
  "Pleasee ibeyy 🥺💕",
  "Aku janji nda ulangi lagi 😢",
  "Satu kali aja YES yaa 🙏❤️",
  "Ibeyy jangan gitu dong 😭💖",
  "Aku kangen baikan sama ibeyy 🥹",
  "Pencet yang merah dong sayang 💗",
  "Yang itu bukan buat dipencet 😤❤️",
];

// ── DOM References ──────────────────────────────────────────
const loadingScreen  = document.getElementById("loading-screen");
const mainCard       = document.getElementById("main-card");
const btnYes         = document.getElementById("btn-yes");
const btnNo          = document.getElementById("btn-no");
const dodgeMessageEl = document.getElementById("dodge-message");
const dodgeTextEl    = document.getElementById("dodge-text");
const extraPlea      = document.getElementById("extra-plea");
const successOverlay = document.getElementById("success-overlay");
const heartsBg       = document.getElementById("hearts-bg");
const floatingHearts = document.getElementById("floating-hearts");
const confettiBox    = document.getElementById("confetti-container");
const music          = document.getElementById("romantic-music");

// ── Loading Screen ──────────────────────────────────────────
window.addEventListener("load", () => {
  setTimeout(() => {
    loadingScreen.classList.add("fade-out");
  }, 2800);
  // Start background effects right away
  spawnFallingHearts();
  spawnFloatingHearts();
});

// ── Falling Hearts ──────────────────────────────────────────
function spawnFallingHearts() {
  const heartEmojis = ["💖", "💗", "💕", "❤️", "💓", "💘", "🩷"];

  function createHeart() {
    const heart = document.createElement("span");
    heart.className = "falling-heart";
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    const size = 0.6 + Math.random() * 1.2;
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 8;
    const delay = Math.random() * 2;

    heart.style.cssText = `
      left: ${left}%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: ${0.3 + Math.random() * 0.5};
    `;

    heartsBg.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, (duration + delay) * 1000);
  }

  // Initial batch
  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 200);
  }

  // Continuous
  setInterval(createHeart, 800);
}

// ── Floating Hearts (ambient) ───────────────────────────────
function spawnFloatingHearts() {
  const positions = [
    { left: "5%",  top: "20%", size: "3rem",   dur: "7s"  },
    { left: "85%", top: "15%", size: "2.5rem", dur: "9s"  },
    { left: "15%", top: "70%", size: "2rem",   dur: "8s"  },
    { left: "75%", top: "60%", size: "3.5rem", dur: "10s" },
    { left: "45%", top: "80%", size: "2rem",   dur: "6s"  },
    { left: "90%", top: "45%", size: "2.8rem", dur: "11s" },
    { left: "30%", top: "10%", size: "2.2rem", dur: "8s"  },
    { left: "60%", top: "85%", size: "1.8rem", dur: "7s"  },
  ];

  positions.forEach((p, i) => {
    const el = document.createElement("span");
    el.className = "float-heart";
    el.textContent = "💖";
    el.style.cssText = `
      left: ${p.left};
      top: ${p.top};
      font-size: ${p.size};
      animation-duration: ${p.dur};
      animation-delay: ${i * 0.5}s;
    `;
    floatingHearts.appendChild(el);
  });
}

// ── NO Button – Dodge Logic ─────────────────────────────────
function dodgeButton() {
  dodgeCount++;

  // Show a funny message
  const msg = dodgeMessages[Math.floor(Math.random() * dodgeMessages.length)];
  dodgeTextEl.textContent = msg;
  dodgeMessageEl.classList.remove("hidden");
  // Re-trigger animation
  dodgeMessageEl.style.animation = "none";
  void dodgeMessageEl.offsetHeight; // reflow
  dodgeMessageEl.style.animation = "popIn 0.4s var(--transition-bounce)";

  // Move button to random position
  if (!btnNo.classList.contains("dodging")) {
    btnNo.classList.add("dodging");
  }

  const pad = 20;
  const bw = btnNo.offsetWidth;
  const bh = btnNo.offsetHeight;
  const maxX = window.innerWidth - bw - pad;
  const maxY = window.innerHeight - bh - pad;

  const newX = pad + Math.random() * (maxX - pad);
  const newY = pad + Math.random() * (maxY - pad);

  btnNo.style.left = newX + "px";
  btnNo.style.top  = newY + "px";

  // After threshold – enlarge YES & show plea
  if (dodgeCount >= DODGE_THRESHOLD) {
    btnYes.classList.add("enlarged");
    extraPlea.classList.remove("hidden");
    extraPlea.style.animation = "none";
    void extraPlea.offsetHeight;
    extraPlea.style.animation = "pleaPulse 1.5s ease-in-out infinite, popIn 0.5s var(--transition-bounce)";
  }
}

// Desktop: mouseover
btnNo.addEventListener("mouseenter", (e) => {
  e.preventDefault();
  dodgeButton();
});

// Mobile: touchstart
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault();
  dodgeButton();
}, { passive: false });

// Extra: detect proximity on mobile using touchmove on document
let lastDodgeTime = 0;
document.addEventListener("touchmove", (e) => {
  const now = Date.now();
  if (now - lastDodgeTime < 400) return; // throttle

  const touch = e.touches[0];
  if (!touch) return;

  const rect = btnNo.getBoundingClientRect();
  // If we're not yet dodging (still in card), use its original position
  if (!btnNo.classList.contains("dodging")) return;

  const proximity = 60;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = touch.clientX - cx;
  const dy = touch.clientY - cy;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < rect.width / 2 + proximity) {
    lastDodgeTime = now;
    dodgeButton();
  }
}, { passive: true });

// ── YES Button – Accept Logic ───────────────────────────────
function handleYes() {
  // 1. Play music (user gesture required)
  if (music) {
    music.volume = 0.4;
    music.play().catch(() => {});
  }

  // 2. Glow background
  document.body.classList.add("glow-mode");

  // 3. Confetti burst
  launchConfetti();

  // 4. Show success popup
  setTimeout(() => {
    successOverlay.classList.remove("hidden");
  }, 600);

  // 5. Extra confetti waves
  setTimeout(launchConfetti, 1500);
  setTimeout(launchConfetti, 3000);

  // 6. Hide NO button
  btnNo.style.display = "none";
}

// ── Confetti ────────────────────────────────────────────────
function launchConfetti() {
  const colors = [
    "#f43f5e", "#fb7185", "#fda4af", "#fecdd3",
    "#ff6b9d", "#c084fc", "#f9a8d4", "#fdba74",
    "#fbbf24", "#a78bfa", "#67e8f9", "#86efac",
  ];
  const heartEmojis = ["❤️", "💖", "💕", "💗", "💓"];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    const isHeart = Math.random() > 0.6;

    piece.className = "confetti-piece" + (isHeart ? " heart-shape" : "");

    if (isHeart) {
      piece.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    } else {
      const color = colors[Math.floor(Math.random() * colors.length)];
      piece.style.background = color;
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      piece.style.width  = (6 + Math.random() * 10) + "px";
      piece.style.height = (6 + Math.random() * 10) + "px";
    }

    const left = Math.random() * 100;
    const duration = 2 + Math.random() * 3;
    const delay = Math.random() * 1;

    piece.style.left = left + "%";
    piece.style.animationDuration  = duration + "s";
    piece.style.animationDelay     = delay + "s";

    confettiBox.appendChild(piece);

    setTimeout(() => piece.remove(), (duration + delay) * 1000);
  }
}

// Make handleYes available globally (onclick in HTML)
window.handleYes = handleYes;
