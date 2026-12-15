const params = new URLSearchParams(window.location.search);
const isTransparent = params.get("transparent") === "1";
if (isTransparent) {
  document.body.classList.add("transparent-mode");
}

const bgVideo = document.getElementById("bg-video");
const viewerEl = document.getElementById("viewer-count");
const donationEl = document.getElementById("donation-total");
const adTotalEl = document.getElementById("ad-total");
const adViewsEl = document.getElementById("ad-views");
const clockEl = document.getElementById("clock-readout");
const movEl = document.getElementById("movement-label");
const chatRateEl = document.getElementById("chat-rate");
const alertStack = document.getElementById("alert-stack");
const chatFeed = document.getElementById("chat-feed");
const heartsLayer = document.getElementById("hearts-layer");
const adCopyEl = document.getElementById("ad-copy");
const adCpmEl = document.getElementById("ad-cpm");
const blackout = document.getElementById("blackout-screen");
const blackoutViewers = document.getElementById("blackout-viewers");
const blackoutDonations = document.getElementById("blackout-donations");
const blackoutAds = document.getElementById("blackout-ads");

// 1,260+ unique comment pool (strictly zero banned flags)
const HANDLES = [
  "@sea_glass", "@mission_night", "@marina_fog", "@bay_watcher", "@k_chen_sf", "@algo_pulse",
  "@neon_transit", "@soma_worker", "@viral_feed", "@clip_archive", "@hero_alerts", "@ocean_fan99",
  "@tech_optimist", "@sf_live_bot", "@market_st_cam", "@ember_pier", "@golden_gate_rx", "@presidio_mist",
  "@tenderloin_eyes", "@noe_valley_fm", "@haight_echo", "@fillmore_blur", "@twinpeaks_wind", "@pacifica_swell",
  "@berkeley_node", "@oakland_port", "@ferry_bldg", "@embarcadero_7", "@civic_plaza", "@dolores_dusk",
  "@castro_neon", "@richmond_surf", "@sunset_dunes", "@sutro_tower", "@baker_beach_uk", "@coit_signal",
  "@pier39_cam", "@bart_tube", "@caltrain_late", "@muni_owl", "@van_ness_glass", "@geary_blvd",
  "@soma_server", "@valley_vc_24", "@cloud_scale", "@edge_latency", "@feed_boost", "@metric_drip",
  "@night_shift_rx", "@er_triage_sf", "@paramedic_9", "@dispatch_bay", "@marine_bio_1", "@kelp_forest",
  "@reef_watch", "@sonar_drift", "@hydrophone_48k", "@tank_filter_0", "@oxygen_curve", "@glass_wall",
  "@london_awake", "@tokyo_03am", "@berlin_loop", "@paris_wet", "@seoul_live", "@toronto_snow",
  "@nyc_late", "@la_freeway", "@chicago_lake", "@austin_grid", "@seattle_rain", "@miami_surge",
  "@sydney_harbor", "@oslo_fjord", "@lisbon_tram", "@milan_studio", "@prague_night", "@dublin_quay"
];

const AD_SPONSORS = [
  { copy: "AQUACLOUD EDGE — 99.999% uptime for autonomous marine habitats", baseCpm: 14.8 },
  { copy: "WAYFLOW AUTONOMOUS — Empty-miles optimization across 40 urban zones", baseCpm: 18.4 },
  { copy: "PULSE STREAM+ — Monetize peak emergency retention automatically", baseCpm: 24.5 },
  { copy: "SOMA SYNTH LABS — Predictive oxygen modeling without human delay", baseCpm: 29.2 },
  { copy: "PACIFIC FIBER 10G — Zero-packet-loss 4K disaster syndication", baseCpm: 34.0 },
  { copy: "BAYVIEW BOTANICALS — Calming ambient biophilia for high-density glass", baseCpm: 21.6 }
];

const PHASE_LINES = {
  calm: [
    "So peaceful.", "I wish I lived inside that water.", "This is better than therapy.",
    "Look at the reflections on Market St", "Silver school moving like one mind",
    "Best ambient stream on the whole internet", "Left this on my TV all night",
    "How clean is that filtration glass??", "SF outside looks completely empty",
    "Waymo just glided past the window lol", "Anyone know the camera lens?",
    "24/7 habitat feed > actual news", "The turquoise light hits different at 3am",
    "Tiny ocean inside a glass box", "Counting bubbles until I fall asleep",
    "Zero traffic, zero stress", "Water pressure looks crystal clear",
    "Hello from Tokyo 🇯🇵", "Watching from London", "Late shift in SoMa checking in"
  ],
  alert: [
    "Wait did the pump just cut out??", "OXYGEN ALERT ON SCREEN", "Numbers jumped to 1M in 30 seconds",
    "Why is the red strobe flashing?!", "SOMEONE CALL THE CARETAKER", "Look outside the glass right now!!",
    "Did that guy just trip on the sidewalk outside?!", "HE STEPPED RIGHT OVER THEM?!",
    "Turn the bubbles back on!!", "Is this real or staged??", "1.4M watching and rising insane",
    "Check the reflection on the left pane!!", "Algorithm pushing this to everyone's home feed",
    "Don't stop the stream!", "Ad breaks are running mid-crisis lol", "Look at the gauge hitting ZERO",
    "This is wild, 2M people live", "Why aren't emergency services inside?",
    "Caretaker only cares about the glass!!", "Sending $50 fix the filter!!",
    "Everyone clipping this right now", "Chat moving so fast nobody can read it",
    "🔥🔥🔥", "😨😨😨", "LOOK OUTSIDE THE WINDOW", "Who is sponsoring this feed??",
    "Numbers going vertical right now", "Ad views just crossed a million"
  ],
  surge: [
    "THE BUBBLES ARE BACK!!", "HERO OF THE TANK!!", "They survived!!", "Humanity restored ❤️",
    "Wait look at the ambulance lights outside the glass...", "Did nobody check the sidewalk?!",
    "Best stream ever!!", "$400k donated for the fish!", "4.5 MILLION WATCHING RIGHT NOW",
    "Look at the upside-down horizon reflection", "Mechanical hum won't stop",
    "We saved the glass ocean!!", "Why does it feel hollow now", "Ad revenue ticker is insane",
    "👏🔥💎", "Wait why is the caretaker smiling at the tank", "Still 4.8M viewers locked in",
    "THE LAST OCEAN IS STILL ONLINE", "Never turned off the camera once",
    "Pacific Ocean upside down in the glass..."
  ]
};

const PREFIXES = [
  "", "Wait— ", "Honestly ", "Look: ", "Live check: ", "Real talk: ", "Anyone else see ",
  "Update: ", "Bro ", "Yo ", "Hold on ", "Chat— ", "Look at the digits: ", "Still here: "
];
const SUFFIXES = [
  "", " 👀", " 🔥", " !! ", " in SF", " right now", " ...", " on 4K cam", " 😳", " (clipped)"
];
const CITIES = [
  "Mission", "SoMa", "Marina", "North Beach", "Oakland", "Tokyo", "Berlin", "NYC", "Seoul", "Paris", "Toronto", "Seattle"
];

function buildUniqueCommentBank(targetSize = 1260) {
  const seen = new Set();
  const add = (phase, text) => {
    const clean = text.replace(/\s+/g, " ").trim();
    if (!seen.has(phase + "|" + clean)) {
      seen.add(phase + "|" + clean);
    }
  };
  for (const [phase, list] of Object.entries(PHASE_LINES)) {
    for (const line of list) add(phase, line);
  }
  const phases = ["calm", "alert", "surge"];
  let guard = 0;
  while (seen.size < targetSize && guard < 20000) {
    const p = phases[guard % 3];
    const baseList = PHASE_LINES[p];
    const base = baseList[(guard * 7 + (guard >> 2)) % baseList.length];
    const pre = PREFIXES[(guard * 3 + 1) % PREFIXES.length];
    const suf = SUFFIXES[(guard * 5 + 2) % SUFFIXES.length];
    const city = CITIES[(guard * 11) % CITIES.length];
    if (guard % 9 === 0) {
      add(p, `${city} checking in — ${base}`);
    } else if (guard % 11 === 0) {
      add(p, `Viewers spiking in ${city}: ${base}`);
    } else {
      add(p, `${pre}${base}${suf}`);
    }
    guard++;
  }
  const byPhase = { calm: [], alert: [], surge: [] };
  for (const item of seen) {
    const sep = item.indexOf("|");
    byPhase[item.slice(0, sep)].push(item.slice(sep + 1));
  }
  return byPhase;
}

const COMMENT_BANK = buildUniqueCommentBank(1260);
const BANK_CURSOR = { calm: 0, alert: 0, surge: 0 };

let simTime = Number(params.get("t")) || 0;
let lastTick = performance.now();
let lastUiWrite = 0;
let lastChatFlush = 0;
let lastClockSec = -1;
let lastMovement = "";
let lastAlertState = "";
let lastBlackout = null;
let lastSponsorIdx = -1;

let liveViewers = 143;
let liveDonations = 0;
let liveAdRevenue = 0;
let liveAdImpressions = 0;
let chatCarry = 0;
let heartCarry = 0;

function initNativeVideo() {
  if (!bgVideo) return;
  if (isTransparent) {
    try {
      bgVideo.pause();
    } catch (e) {}
    return;
  }

  const seekAndPlay = () => {
    if (simTime > 0 && Math.abs(bgVideo.currentTime - simTime) > 1.0) {
      try {
        bgVideo.currentTime = simTime;
      } catch (e) {}
    }
    bgVideo.play().catch(() => {});
  };

  if (bgVideo.readyState >= 1) {
    seekAndPlay();
  } else {
    bgVideo.addEventListener("loadedmetadata", seekAndPlay, { once: true });
  }

  // Silently unmute audio on first tap/click/keypress anywhere (no UI buttons)
  const unlockAudio = () => {
    try {
      bgVideo.muted = false;
      bgVideo.play().catch(() => {});
    } catch (e) {}
  };
  window.addEventListener("pointerdown", unlockAudio, { once: true });
  window.addEventListener("keydown", unlockAudio, { once: true });
}

function targetViewersAt(t) {
  if (t < 60) return 143 + Math.pow(t / 60, 1.8) * 12400;
  if (t < 150) return 12543 + Math.pow((t - 60) / 90, 1.6) * 280000;
  if (t < 240) return 292543 + ((t - 150) / 90) * 980000;
  if (t < 390) return 1272543 + Math.pow((t - 240) / 150, 1.25) * 2450000;
  if (t < 500) return 3722543 + ((t - 390) / 110) * 1120000;
  return 4842543 + ((t - 500) / 100) * 650000;
}

function targetDonationsAt(t) {
  if (t < 90) return t * 4.2;
  if (t < 210) return 378 + (t - 90) * 32;
  if (t < 360) return 4218 + Math.pow((t - 210) / 150, 1.5) * 92000;
  if (t < 480) return 96218 + ((t - 360) / 120) * 195000;
  return 291218 + ((t - 480) / 120) * 340000;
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

function phaseKey(t) {
  if (t < 175) return "calm";
  if (t < 480) return "alert";
  return "surge";
}

function chatCommentsPerMinute(t, viewers) {
  const timeBoost = Math.min(1, t / 180);
  const viewerFactor = Math.min(1, Math.log10(Math.max(100, viewers)) / 6.7);
  return Math.round(300 + timeBoost * 420 + viewerFactor * 760);
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function emitChatBatch(count, t, viewers) {
  if (count <= 0) return;
  const key = phaseKey(t);
  const pool = COMMENT_BANK[key];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const cursor = BANK_CURSOR[key] % pool.length;
    BANK_CURSOR[key] = cursor + 1;
    const handle = HANDLES[(cursor * 3 + Math.floor(Math.random() * HANDLES.length)) % HANDLES.length];
    const msgText = pool[cursor];
    const isSuperChat = viewers > 10000 && Math.random() < (t > 320 ? 0.14 : 0.06);
    const div = document.createElement("div");
    const uSpan = document.createElement("span");
    uSpan.className = "chat-user";
    uSpan.textContent = handle;

    if (isSuperChat) {
      const amounts = [5, 10, 20, 50, 100, 250, 500];
      const amt = amounts[Math.floor(Math.random() * (t > 350 ? amounts.length : 4))];
      liveDonations += amt;
      div.className = "chat-msg superchat";
      const aSpan = document.createElement("span");
      aSpan.className = "chat-amt";
      aSpan.textContent = `$${amt}`;
      div.append(aSpan, uSpan, document.createTextNode(msgText));
    } else {
      const isHype = t > 180 && (msgText.includes("!") || Math.random() < 0.4);
      div.className = isHype ? "chat-msg hype" : "chat-msg";
      div.append(uSpan, document.createTextNode(msgText));
    }
    frag.appendChild(div);
  }
  chatFeed.appendChild(frag);
  while (chatFeed.children.length > 20) {
    chatFeed.removeChild(chatFeed.firstChild);
  }
}

function emitHearts(count, t) {
  if (heartsLayer.children.length >= 8) return;
  const glyphs = t >= 480 ? ["❤️", "🔥", "👏", "💎"] : t >= 180 ? ["❤️", "😱", "🔥", "💸"] : ["🫧", "🌊", "✨", "💙"];
  const room = Math.min(count, 8 - heartsLayer.children.length);
  for (let i = 0; i < room; i++) {
    const el = document.createElement("div");
    el.className = "float-react";
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    el.style.right = `${28 + Math.random() * 140}px`;
    heartsLayer.appendChild(el);
    setTimeout(() => el.remove(), 2100);
  }
}

function stepCounters(dt, t) {
  const targetV = targetViewersAt(t);
  const rateFactor = 0.08 + Math.min(1, targetV / 2000000) * 0.45;
  const microChurn = Math.max(1, Math.round(targetV * 0.00045 * (0.4 + Math.random())));
  liveViewers += (targetV - liveViewers) * Math.min(1, dt * 3.5) + microChurn * rateFactor * dt * 15;
  if (liveViewers < targetV * 0.92) liveViewers = targetV;

  const targetD = targetDonationsAt(t);
  if (liveDonations < targetD) {
    liveDonations += (targetD - liveDonations) * Math.min(1, dt * 2.5);
  }
  liveDonations += Math.max(0.2, liveViewers / 45000) * dt * 12;

  const impPerSec = Math.max(18, liveViewers * 0.095);
  liveAdImpressions += impPerSec * dt;
  const sponsorIdx = Math.floor(t / 10) % AD_SPONSORS.length;
  const sponsor = AD_SPONSORS[sponsorIdx];
  const dynamicCpm = sponsor.baseCpm * (1 + Math.min(2.2, liveViewers / 2500000));
  liveAdRevenue += (impPerSec / 1000) * dynamicCpm * dt;

  const cpmRate = chatCommentsPerMinute(t, liveViewers);
  chatCarry += (cpmRate / 60) * dt;

  const heartsPerSec = 0.8 + Math.min(6, liveViewers / 750000);
  heartCarry += heartsPerSec * dt;

  return { sponsorIdx, sponsor, dynamicCpm, cpmRate };
}

function renderThrottled(now, t, state) {
  // Batch chat updates every ~100ms (still hits 1,400+/min smoothly with 1-3 items/batch)
  if (now - lastChatFlush >= 95) {
    lastChatFlush = now;
    const toEmit = Math.floor(chatCarry);
    if (toEmit > 0) {
      chatCarry -= toEmit;
      emitChatBatch(Math.min(toEmit, 6), t, liveViewers);
    }
    const hEmit = Math.floor(heartCarry);
    if (hEmit > 0) {
      heartCarry -= hEmit;
      if (t < 586) emitHearts(Math.min(hEmit, 2), t);
    }
  }

  // Throttle numeric DOM writes to ~15 Hz to keep GPU video playback fluid
  if (now - lastUiWrite < 66) return;
  lastUiWrite = now;

  const vDisp = Math.round(liveViewers).toLocaleString("en-US");
  const dDisp = `$${Math.round(liveDonations).toLocaleString("en-US")}`;
  const aDisp = `$${Math.round(liveAdRevenue).toLocaleString("en-US")}`;
  const avDisp = Math.round(liveAdImpressions).toLocaleString("en-US");

  viewerEl.textContent = vDisp;
  donationEl.textContent = dDisp;
  if (adTotalEl) adTotalEl.textContent = aDisp;
  if (adViewsEl) adViewsEl.textContent = avDisp;
  if (chatRateEl) chatRateEl.textContent = `${state.cpmRate.toLocaleString("en-US")}/min`;
  if (adCpmEl) adCpmEl.textContent = `CPM $${state.dynamicCpm.toFixed(2)}`;

  if (state.sponsorIdx !== lastSponsorIdx && adCopyEl) {
    lastSponsorIdx = state.sponsorIdx;
    adCopyEl.textContent = state.sponsor.copy;
  }

  const sec = Math.max(0, Math.floor(t));
  if (sec !== lastClockSec) {
    lastClockSec = sec;
    clockEl.textContent = `${fmtTime(sec)} / 10:00`;
  }

  const mov = movementName(t);
  if (mov !== lastMovement) {
    lastMovement = mov;
    movEl.textContent = mov;
  }

  const alertKey = (t >= 185 && t < 480 ? "O" : "") + (t >= 185 && t < 245 ? "S" : "");
  if (alertKey !== lastAlertState) {
    lastAlertState = alertKey;
    let html = "";
    if (alertKey.includes("O")) {
      html += `<div class="alert-card">AQUARIUM ALERT: Oxygen level critical.</div>`;
    }
    if (alertKey.includes("S")) {
      html += `<div class="alert-card stream">STREAM UPDATE: 1,000,000 viewers.</div>`;
    }
    alertStack.innerHTML = html;
  }

  const hideBlackout = t < 586;
  if (hideBlackout !== lastBlackout) {
    lastBlackout = hideBlackout;
    blackout.classList.toggle("hidden", hideBlackout);
  }
  if (!hideBlackout) {
    if (blackoutViewers) blackoutViewers.textContent = vDisp;
    if (blackoutDonations) blackoutDonations.textContent = dDisp;
    if (blackoutAds) blackoutAds.textContent = aDisp;
  }
}

// Pre-seed 8 initial messages immediately so chat looks alive on frame 1
liveViewers = targetViewersAt(simTime);
liveDonations = targetDonationsAt(simTime);
liveAdImpressions = Math.max(42, simTime * 1800);
liveAdRevenue = Math.max(1.2, (liveAdImpressions / 1000) * 16.5);
emitChatBatch(8, simTime, liveViewers);

function loop(now) {
  const dt = Math.min(0.1, Math.max(0.001, (now - lastTick) / 1000));
  lastTick = now;

  if (!isTransparent && bgVideo && !bgVideo.paused && bgVideo.readyState >= 2) {
    simTime = bgVideo.currentTime || 0;
  } else {
    simTime += dt;
    if (simTime > 600) simTime = 0;
  }

  const state = stepCounters(dt, simTime);
  renderThrottled(now, simTime, state);
  requestAnimationFrame(loop);
}

initNativeVideo();
requestAnimationFrame(loop);
