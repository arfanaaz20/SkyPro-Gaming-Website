/* ===========================
   SKYPRO GAMING — script.js
=========================== */

// ===== AOS INIT =====
AOS.init({
  duration: 700,
  once: true,
  easing: 'ease-out-cubic',
  offset: 60,
});

// ===== NAVBAR HAMBURGER MENU =====
const menuBtn  = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    document.body.classList.toggle("menu-open");

    // Icon toggle — ti-menu-2 <-> ti-x
    const icon = menuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("ti-menu-2");
      icon.classList.toggle("ti-x");
    }
  });

  // Close menu when any nav link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      document.body.classList.remove("menu-open");
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.classList.add("ti-menu-2");
        icon.classList.remove("ti-x");
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("active") &&
      !navLinks.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      navLinks.classList.remove("active");
      document.body.classList.remove("menu-open");
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.classList.add("ti-menu-2");
        icon.classList.remove("ti-x");
      }
    }
  });

}

// ===== CURSOR GLOW EFFECT =====
const cursorGlow = document.getElementById("cursorGlow");
const cursorDot  = document.getElementById("cursorDot");

let mouseX = 0, mouseY = 0;
let glowX  = 0, glowY  = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursorDot) {
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top  = mouseY + "px";
  }
});

function animateCursor() {
  glowX += (mouseX - glowX) * 0.06;
  glowY += (mouseY - glowY) * 0.06;
  if (cursorGlow) {
    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top  = glowY + "px";
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.addEventListener("touchstart", () => {
  if (cursorGlow) cursorGlow.style.display = "none";
  if (cursorDot)  cursorDot.style.display  = "none";
});

// ===== CANVAS PARTICLE BACKGROUND =====
const canvas = document.getElementById("bgCanvas");
const ctx    = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x       = Math.random() * canvas.width;
    this.y       = Math.random() * canvas.height;
    this.size    = Math.random() * 1.8 + 0.3;
    this.speedX  = (Math.random() - 0.5) * 0.5;
    this.speedY  = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.color   = Math.random() > 0.6
      ? `rgba(0, 140, 255, ${this.opacity})`
      : `rgba(157, 77, 255, ${this.opacity * 0.7})`;
    this.life    = 0;
    this.maxLife = Math.random() * 300 + 200;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life++;
    const dx   = this.x - mouseX;
    const dy   = this.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      this.x += (dx / dist) * 0.8;
      this.y += (dy / dist) * 0.8;
    }
    if (
      this.x < 0 || this.x > canvas.width ||
      this.y < 0 || this.y > canvas.height ||
      this.life > this.maxLife
    ) { this.reset(); }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

for (let i = 0; i < 140; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const opacity = (1 - dist / 100) * 0.12;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0, 140, 255, ${opacity})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== FLOATING BUBBLES =====
const bubblesLayer = document.getElementById("bubblesLayer");

if (bubblesLayer) {
  const bubbleColors = [
    "rgba(0, 140, 255, 0.18)",
    "rgba(157, 77, 255, 0.14)",
    "rgba(0, 200, 150, 0.10)",
    "rgba(0, 140, 255, 0.10)",
    "rgba(157, 77, 255, 0.20)",
    "rgba(80, 180, 255, 0.12)",
  ];

  function createBubble() {
    const bubble      = document.createElement("div");
    bubble.classList.add("bubble");
    const size        = Math.random() * 60 + 18;
    const left        = Math.random() * 100;
    const duration    = Math.random() * 14 + 10;
    const delay       = Math.random() * 8;
    const drift       = (Math.random() - 0.5) * 120 + "px";
    const color       = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
    const borderColor = color.replace(/[\d.]+\)$/, "0.4)");

    bubble.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      background: radial-gradient(circle at 30% 35%, ${color.replace(/[\d.]+\)$/, "0.55)")}, ${color});
      border: 1px solid ${borderColor};
      box-shadow: inset 0 0 ${size * 0.4}px ${color}, 0 0 ${size * 0.3}px ${color};
      --drift: ${drift};
      animation: bubbleRise ${duration}s ${delay}s linear infinite;
    `;
    bubblesLayer.appendChild(bubble);
  }

  for (let i = 0; i < 28; i++) createBubble();
}

// ===== 3D CARD TILT EFFECT =====
document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect    = card.getBoundingClientRect();
    const x       = e.clientX - rect.left;
    const y       = e.clientY - rect.top;
    const rotateY = (x - rect.width  / 2) / 18;
    const rotateX = -(y - rect.height / 2) / 18;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform  = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    card.style.transition = "transform 0.5s ease";
  });
  card.addEventListener("mouseenter", () => {
    card.style.transition = "transform 0.1s ease";
  });
});

// ===== HERO IMAGE PARALLAX =====
window.addEventListener("scroll", () => {
  const heroImg = document.querySelector(".hero-image img");
  if (heroImg) heroImg.style.transform = `translateY(${window.scrollY * 0.07}px)`;
});

// ===== NAVBAR SCROLL STYLE =====
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (!header) return;
  if (window.scrollY > 50) {
    header.style.background        = "rgba(5, 8, 22, 0.85)";
    header.style.borderBottomColor = "rgba(0, 140, 255, 0.15)";
  } else {
    header.style.background        = "rgba(5, 8, 22, 0.5)";
    header.style.borderBottomColor = "rgba(0, 140, 255, 0.1)";
  }
});

// ===== STAT COUNTER ANIMATION =====
function animateCounter(el, target, suffix) {
  let current       = 0;
  const isDecimal   = target < 10;
  const increment   = target / 80;
  const timer       = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = isDecimal
      ? current.toFixed(1) + suffix
      : Math.floor(current) + suffix;
  }, 20);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const h2     = entry.target.querySelector("h2");
        const text   = h2.textContent;
        const num    = parseFloat(text);
        const suffix = text.replace(/[\d.]/g, "");
        animateCounter(h2, num, suffix);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll(".stat-box").forEach(box => statObserver.observe(box));

// ===== COUNTDOWN TIMERS =====
function updateCountdowns() {
  const timers = document.querySelectorAll(".countdown-timer");
  const now    = new Date().getTime();

  timers.forEach((timer) => {
    const endTime = new Date(timer.getAttribute("data-end")).getTime();
    const diff    = endTime - now;

    if (diff <= 0) {
      timer.querySelector("[data-d]").textContent = "00";
      timer.querySelector("[data-h]").textContent = "00";
      timer.querySelector("[data-m]").textContent = "00";
      timer.querySelector("[data-s]").textContent = "00";
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    timer.querySelector("[data-d]").textContent = String(days).padStart(2, "0");
    timer.querySelector("[data-h]").textContent = String(hours).padStart(2, "0");
    timer.querySelector("[data-m]").textContent = String(minutes).padStart(2, "0");
    timer.querySelector("[data-s]").textContent = String(seconds).padStart(2, "0");
  });
}

updateCountdowns();
setInterval(updateCountdowns, 1000);

// ===== LEADERBOARD TABS =====
document.querySelectorAll(".lb-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".lb-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// ===== TESTIMONIALS SLIDER =====
const track         = document.getElementById("testimonialsTrack");
const dotsContainer = document.getElementById("testiDots");
const cards2        = track ? track.querySelectorAll(".testimonial-card") : [];

let currentSlide     = 0;
let slidesPerView    = getSlidesPerView();
let totalSlides      = Math.ceil(cards2.length / slidesPerView);
let autoSlideInterval;

function getSlidesPerView() {
  if (window.innerWidth <= 480) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}

function buildDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = "";
  slidesPerView = getSlidesPerView();
  totalSlides   = Math.ceil(cards2.length / slidesPerView);

  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("testi-dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(index) {
  currentSlide       = index;
  const cardWidth    = cards2[0] ? cards2[0].offsetWidth + 22 : 0;
  track.style.transform = `translateX(-${currentSlide * cardWidth * slidesPerView}px)`;
  document.querySelectorAll(".testi-dot").forEach((d, i) => {
    d.classList.toggle("active", i === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  goToSlide(currentSlide);
}

function startAutoSlide() { autoSlideInterval = setInterval(nextSlide, 3500); }
function stopAutoSlide()  { clearInterval(autoSlideInterval); }

if (track) {
  buildDots();
  startAutoSlide();
  track.addEventListener("mouseenter", stopAutoSlide);
  track.addEventListener("mouseleave", startAutoSlide);
  window.addEventListener("resize", () => { buildDots(); goToSlide(0); });
}

// ===== MUSIC TOGGLE =====
const musicBtn  = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const bgMusic   = document.getElementById("bgMusic");
let musicPlaying = false;

if (musicBtn) {
  musicBtn.addEventListener("click", () => {
    if (!musicPlaying) {
      bgMusic.play().then(() => {
        musicPlaying          = true;
        musicIcon.className   = "ti ti-volume";
        musicBtn.style.background  = "rgba(0,140,255,0.15)";
        musicBtn.style.borderColor = "#008cff";
      }).catch(() => console.log("Music play blocked by browser."));
    } else {
      bgMusic.pause();
      musicPlaying          = false;
      musicIcon.className   = "ti ti-volume-off";
      musicBtn.style.background  = "transparent";
      musicBtn.style.borderColor = "rgba(0,140,255,0.25)";
    }
  });
}

// ===== CHATBOT WIDGET =====
const chatBubble  = document.getElementById("chatbotBubble");
const chatBox     = document.getElementById("chatbotBox");
const chatClose   = document.getElementById("chatClose");
const chatInput   = document.getElementById("chatInput");
const chatSend    = document.getElementById("chatSend");
const chatMessages = document.getElementById("chatMessages");

const botReplies = {
  "join a tournament": "🏆 You can join any tournament from the Featured Tournaments section above! Click 'Join Now' on any card.",
  "view leaderboard":  "📊 Scroll up to see the Global Leaderboard — track top players, wins, and earnings!",
  "earn rewards":      "💰 You can earn through Tournaments, Streaming, and Daily Rewards. Check the 'How to Earn' section!",
  default:             "👾 I'm not sure about that. Try asking about tournaments, leaderboard, or earning rewards!"
};

function addMessage(text, isUser = false) {
  const msg = document.createElement("div");
  msg.classList.add("chat-msg", isUser ? "user-msg" : "bot-msg");
  msg.innerHTML = `<span>${text}</span>`;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage(text) {
  if (!text.trim()) return;
  addMessage(text, true);
  const key   = text.toLowerCase().trim();
  const reply = botReplies[key] || botReplies.default;
  setTimeout(() => addMessage(reply, false), 600);
  if (chatInput) chatInput.value = "";
}

window.sendQuick = (text) => sendMessage(text);

if (chatBubble) chatBubble.addEventListener("click", () => chatBox.classList.toggle("open"));
if (chatClose)  chatClose.addEventListener("click",  () => chatBox.classList.remove("open"));
if (chatSend)   chatSend.addEventListener("click",   () => sendMessage(chatInput.value));
if (chatInput)  chatInput.addEventListener("keydown", (e) => { if (e.key === "Enter") sendMessage(chatInput.value); });

// ===== STORE — ADD TO CART FEEDBACK =====
document.querySelectorAll(".add-cart-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const original = this.innerHTML;
    this.innerHTML        = '<i class="ti ti-check"></i> Added!';
    this.style.background  = "rgba(0,200,100,0.15)";
    this.style.color       = "#00c864";
    this.style.borderColor = "rgba(0,200,100,0.3)";
    setTimeout(() => {
      this.innerHTML        = original;
      this.style.background  = "";
      this.style.color       = "";
      this.style.borderColor = "";
    }, 1800);
  });
});

// ===== SPONSORS HOVER GLOW =====
document.querySelectorAll(".sponsor-card").forEach((card) => {
  card.addEventListener("mouseenter", () => card.style.background = "rgba(0,140,255,0.05)");
  card.addEventListener("mouseleave", () => card.style.background = "");
});