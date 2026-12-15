// Subtle Underwater Bubbles Canvas
const canvas = document.getElementById("bubbles-canvas");
const ctx = canvas.getContext("2d");
let bubbles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  bubbles = Array.from({ length: 48 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1.2 + Math.random() * 3.4,
    vy: 14 + Math.random() * 28,
    vx: (Math.random() - 0.5) * 8,
    alpha: 0.12 + Math.random() * 0.35,
  }));
}
window.addEventListener("resize", resize);
resize();

let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const b of bubbles) {
    b.y -= b.vy * dt;
    b.x += Math.sin(now * 0.001 + b.y * 0.02) * 0.25 + b.vx * dt;
    if (b.y < -12) {
      b.y = canvas.height + 12;
      b.x = Math.random() * canvas.width;
    }
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(145, 225, 255, ${b.alpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Subtle Live Viewer Counter Animation in Sticky HUD
const hudCounter = document.getElementById("hud-viewers");
let viewers = 4892104;
setInterval(() => {
  viewers += Math.floor(Math.random() * 19) + 3;
  if (hudCounter) hudCounter.textContent = `VIEWERS: ${viewers.toLocaleString("en-US")}`;
}, 1400);

// Lightbox for 12-Still Image Gallery
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
const lbClose = document.getElementById("lb-close");

document.querySelectorAll(".still-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    const cap = card.querySelector(".still-cap");
    if (!img) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.textContent : "";
    lb.classList.remove("hidden");
  });
});

if (lbClose) {
  lbClose.addEventListener("click", () => lb.classList.add("hidden"));
}
if (lb) {
  lb.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.add("hidden");
  });
}
