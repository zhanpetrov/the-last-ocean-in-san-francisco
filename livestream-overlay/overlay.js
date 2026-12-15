const params = new URLSearchParams(window.location.search);
if (params.get("transparent") === "1") {
  document.body.classList.add("transparent-mode");
}

const viewerEl = document.getElementById("viewer-count");
const donationEl = document.getElementById("donation-total");
const clockEl = document.getElementById("clock-readout");
const movEl = document.getElementById("movement-label");
const alertStack = document.getElementById("alert-stack");
const chatFeed = document.getElementById("chat-feed");
const heartsLayer = document.getElementById("hearts-layer");
const blackout = document.getElementById("blackout-screen");
const blackoutViewers = document.getElementById("blackout-viewers");
const scrubber = document.getElementById("scrubber");
const btnPlay = document.getElementById("btn-play");

const CHAT_EVENTS = [
  { t: 40, user: "@sea_glass", text: "So peaceful." },
  { t: 50, user: "@mission_night", text: "I wish I lived there." },
  { t: 60, user: "@marina_fog", text: "This is better than therapy." },
  { t: 335, user: "@bay_watcher", text: "Is this real?" },
  { t: 342, user: "@k_chen_sf", text: "What happened?" },
  { t: 350, user: "@algo_pulse", text: "Don't stop the stream.", hype: true },
  { t: 358, user: "@neon_transit", text: "This is incredible.", hype: true },
  { t: 368, user: "@soma_worker", text: "Someone help them." },
  { t: 376, user: "@viral_feed", text: "🔥🔥🔥", hype: true },
  { t: 410, user: "@clip_archive", text: "Numbers going vertical right now", hype: true },
  { t: 502, user: "@hero_alerts", text: "HERO!", hype: true },
  { t: 508, user: "@ocean_fan99", text: "They survived!", hype: true },
  { t: 515, user: "@tech_optimist", text: "Humanity restored.", hype: true },
  { t: 522, user: "@sf_live_bot", text: "Best stream ever.", hype: true },
];

let simTime = Number(params.get("t")) || 0;
let playing = true;
let lastTick = performance.now();
let lastRenderedCount = -1;

function viewersAt(t) {
  if (t < 90) return Math.round(143 + (t / 90) * 680);
  if (t < 185) return Math.round(823 + ((t - 90) / 95) * 48000);
  if (t < 270) return Math.round(1000000 + ((t - 185) / 85) * 320000);
  if (t < 390) return Math.round(1320000 + Math.pow((t - 270) / 120, 1.3) * 2080000);
  if (t < 480) return Math.round(3400000 + ((t - 390) / 90) * 1120000);
  return Math.round(4520000 + ((t - 480) / 120) * 427812);
}

function donationsAt(t) {
  if (t < 390) return 0;
  if (t < 480) return Math.round(((t - 390) / 90) * 184210);
  if (t < 555) return Math.round(184210 + ((t - 480) / 75) * 305110);
  return 489320;
}

function movementName(t) {
  if (t < 90) return "I. PARADISE";
  if (t < 180) return "II. THE OTHER AQUARIUM";
  if (t < 270) return "III. TWO WARNINGS";
  if (t < 390) return "IV. FAILURE";
  if (t < 480) return "V. CONTENT";
  if (t < 555) return "VI. RESCUE";
  return "VII. THE LAST OCEAN";
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function spawnReaction(t) {
  if (t < 380 || t >= 586) return;
  if (Math.random() > 0.25) return;
  const el = document.createElement("div");
  el.className = "float-react";
  const glyphs = t >= 480 ? ["❤️", "🔥", "👏", "💎"] : ["❤️", "😂", "🔥", "😮"];
  el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
  el.style.right = `${36 + Math.random() * 140}px`;
  heartsLayer.appendChild(el);
  setTimeout(() => el.remove(), 2400);
}

function render(t) {
  const v = viewersAt(t);
  viewerEl.textContent = v.toLocaleString("en-US");
  blackoutViewers.textContent = v.toLocaleString("en-US");
  donationEl.textContent = `$${donationsAt(t).toLocaleString("en-US")}`;
  clockEl.textContent = `${fmtTime(t)} / 10:00`;
  movEl.textContent = movementName(t);
  scrubber.value = t;

  // Alerts
  let alertsHtml = "";
  if (t >= 185 && t < 480) {
    alertsHtml += `<div class="alert-card">AQUARIUM ALERT: Oxygen level critical.</div>`;
  }
  if (t >= 185 && t < 245) {
    alertsHtml += `<div class="alert-card stream">STREAM UPDATE: 1,000,000 viewers.</div>`;
  }
  alertStack.innerHTML = alertsHtml;

  // Chat messages up to current t
  const visible = CHAT_EVENTS.filter((e) => e.t <= t).slice(-6);
  if (visible.length !== lastRenderedCount) {
    lastRenderedCount = visible.length;
    chatFeed.innerHTML = visible
      .map(
        (m) =>
          `<div class="chat-msg ${m.hype ? "hype" : ""}"><span class="chat-user">${m.user}</span>${m.text}</div>`
      )
      .join("");
    chatFeed.scrollTop = chatFeed.scrollHeight;
  }

  blackout.classList.toggle("hidden", t < 586);
}

function loop(now) {
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  if (playing) {
    simTime += dt;
    if (simTime > 600) simTime = 0;
    spawnReaction(simTime);
  }
  render(simTime);
  requestAnimationFrame(loop);
}

btnPlay.addEventListener("click", () => {
  playing = !playing;
  btnPlay.textContent = playing ? "Pause" : "Play";
});

scrubber.addEventListener("input", (e) => {
  simTime = Number(e.target.value);
  lastRenderedCount = -1;
  render(simTime);
});

document.querySelectorAll(".preset-jumps button").forEach((btn) => {
  btn.addEventListener("click", () => {
    simTime = Number(btn.dataset.t);
    lastRenderedCount = -1;
    render(simTime);
  });
});

requestAnimationFrame(loop);
