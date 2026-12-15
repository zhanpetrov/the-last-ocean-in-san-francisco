const canvas = document.getElementById("glcanvas");
const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
const ctx2dFallback = gl ? null : canvas.getContext("2d");
const coordsEl = document.getElementById("coords");
const sourceLabel = document.getElementById("source-label");
const btnRoll = document.getElementById("btn-roll");
const btnAlarm = document.getElementById("btn-alarm");
const btnReset = document.getElementById("btn-reset");
const videoInput = document.getElementById("video-input");

// Procedural 2:1 Equirectangular Aquarium Test Feed (1024x512)
const eqCanvas = document.createElement("canvas");
eqCanvas.width = 1024;
eqCanvas.height = 512;
const ctx = eqCanvas.getContext("2d");

let videoEl = null;
let usingVideo = false;
let alarmMode = false;
let rollingMode = false;

let yaw = 0;
let pitch = 0;
let roll = 0;
let targetRoll = 0;
let fovDeg = 78;

const bubbles = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 137.5) % 1024,
  y: (i * 73.1) % 512,
  r: 2 + (i % 5) * 1.4,
  v: 28 + (i % 7) * 9,
}));

const fish = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 89) % 1024,
  y: 160 + ((i * 37) % 190),
  speed: 18 + (i % 6) * 7,
  size: i === 0 ? 22 : i < 4 ? 14 : 7,
  solo: i === 0,
}));

function drawProceduralSphere(timeSec) {
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (alarmMode) {
    grad.addColorStop(0, "#240308");
    grad.addColorStop(0.45, "#420810");
    grad.addColorStop(1, "#050205");
  } else {
    grad.addColorStop(0, "#0b3554");
    grad.addColorStop(0.48, "#05192d");
    grad.addColorStop(1, "#02060c");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Distorted San Francisco skyline reflections on front glass hemisphere
  for (let i = 0; i < 18; i++) {
    const bx = 340 + i * 20;
    const bh = 70 + ((i * 53) % 130);
    ctx.fillStyle = alarmMode ? "rgba(255, 42, 59, 0.15)" : "rgba(0, 255, 136, 0.14)";
    ctx.fillRect(bx, 310 - bh, 12, bh);
    ctx.fillStyle = "rgba(120, 210, 255, 0.22)";
    ctx.fillRect(bx + 3, 316 - bh, 4, bh * 0.5);
  }

  // Water caustic bands
  ctx.strokeStyle = alarmMode ? "rgba(255, 90, 110, 0.22)" : "rgba(95, 220, 255, 0.18)";
  ctx.lineWidth = 2;
  for (let y = 80; y < 440; y += 55) {
    ctx.beginPath();
    for (let x = 0; x <= 1024; x += 32) {
      const wy = y + Math.sin(x * 0.015 + timeSec * 1.1 + y) * 10;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }

  // Bubbles (hidden in alarmMode to simulate filter failure visually)
  if (!alarmMode) {
    ctx.fillStyle = "rgba(185, 242, 255, 0.55)";
    for (const b of bubbles) {
      const by = (512 - ((b.y + timeSec * b.v) % 512));
      ctx.beginPath();
      ctx.arc(b.x, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Fish silhouettes
  for (const f of fish) {
    const fx = (f.x + timeSec * f.speed) % 1024;
    const fy = f.y + Math.sin(timeSec * 1.4 + f.x) * 8;
    ctx.fillStyle = f.solo ? "#a5ffe0" : "rgba(186, 222, 248, 0.78)";
    ctx.beginPath();
    ctx.ellipse(fx, fy, f.size * 1.8, f.size * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx - f.size * 1.7, fy);
    ctx.lineTo(fx - f.size * 2.5, fy - f.size * 0.6);
    ctx.lineTo(fx - f.size * 2.5, fy + f.size * 0.6);
    ctx.closePath();
    ctx.fill();
  }
}

// WebGL equirectangular shader (with automatic 2D equirectangular projection fallback)
let prog, tex, uYaw, uPitch, uRoll, uAspect, uFov;
if (gl) {
  const vsSrc = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform float uYaw;
    uniform float uPitch;
    uniform float uRoll;
    uniform float uAspect;
    uniform float uFov;

    mat3 rotY(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
    }
    mat3 rotX(float a) {
      float c = cos(a), s = sin(a);
      return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
    }
    mat3 rotZ(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
    }

    void main() {
      vec2 ndc = vUv * 2.0 - 1.0;
      float tanHalf = tan(uFov * 0.5);
      vec3 dir = normalize(vec3(ndc.x * uAspect * tanHalf, ndc.y * tanHalf, 1.0));
      dir = rotY(uYaw) * rotX(uPitch) * rotZ(uRoll) * dir;

      float lon = atan(dir.x, dir.z);
      float lat = asin(clamp(dir.y, -1.0, 1.0));
      vec2 eq = vec2(lon / (2.0 * 3.14159265) + 0.5, 0.5 - lat / 3.14159265);
      gl_FragColor = texture2D(uTex, eq);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  uYaw = gl.getUniformLocation(prog, "uYaw");
  uPitch = gl.getUniformLocation(prog, "uPitch");
  uRoll = gl.getUniformLocation(prog, "uRoll");
  uAspect = gl.getUniformLocation(prog, "uAspect");
  uFov = gl.getUniformLocation(prog, "uFov");
}

function resize() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
}
window.addEventListener("resize", resize);
resize();

// Drag / Touch / Wheel navigation
let dragging = false, lx = 0, ly = 0;
canvas.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
window.addEventListener("pointerup", () => { dragging = false; });
window.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - lx;
  const dy = e.clientY - ly;
  lx = e.clientX; ly = e.clientY;
  yaw -= dx * 0.004;
  pitch = Math.max(-1.35, Math.min(1.35, pitch + dy * 0.004));
});
canvas.addEventListener("wheel", (e) => {
  e.preventDefault();
  fovDeg = Math.max(35, Math.min(110, fovDeg + e.deltaY * 0.05));
}, { passive: false });

btnRoll.addEventListener("click", () => {
  rollingMode = !rollingMode;
  targetRoll = rollingMode ? Math.PI : 0;
  btnRoll.classList.toggle("active", rollingMode);
});
btnAlarm.addEventListener("click", () => {
  alarmMode = !alarmMode;
  btnAlarm.classList.toggle("active", alarmMode);
});
btnReset.addEventListener("click", () => {
  yaw = 0; pitch = 0; targetRoll = 0; rollingMode = false; fovDeg = 78;
  btnRoll.classList.remove("active");
});

videoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (videoEl) videoEl.pause();
  videoEl = document.createElement("video");
  videoEl.src = URL.createObjectURL(file);
  videoEl.loop = true;
  videoEl.muted = true;
  videoEl.playsInline = true;
  videoEl.play();
  usingVideo = true;
  sourceLabel.textContent = `Local 2:1 Video: ${file.name}`;
});

function render(ms) {
  const t = ms * 0.001;
  roll += (targetRoll - roll) * 0.025;

  if (gl) {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (usingVideo && videoEl && videoEl.readyState >= 2) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, videoEl);
    } else {
      drawProceduralSphere(t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, eqCanvas);
    }

    gl.uniform1f(uYaw, yaw);
    gl.uniform1f(uPitch, pitch);
    gl.uniform1f(uRoll, roll);
    gl.uniform1f(uAspect, canvas.width / Math.max(1, canvas.height));
    gl.uniform1f(uFov, (fovDeg * Math.PI) / 180);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  } else if (ctx2dFallback) {
    if (!usingVideo) drawProceduralSphere(t);
    const src = (usingVideo && videoEl && videoEl.readyState >= 2) ? videoEl : eqCanvas;
    ctx2dFallback.save();
    ctx2dFallback.translate(canvas.width / 2, canvas.height / 2);
    ctx2dFallback.rotate(roll);
    const w = canvas.width;
    const h = canvas.height;
    const offsetX = (((yaw / (Math.PI * 2)) % 1) + 1) % 1;
    const sx = offsetX * 1024;
    ctx2dFallback.drawImage(src, sx, 0, 512, 512, -w / 2, -h / 2, w, h);
    ctx2dFallback.restore();
  }

  const deg = (r) => ((r * 180) / Math.PI).toFixed(1);
  coordsEl.textContent = `YAW ${deg(yaw)}° · PITCH ${deg(pitch)}° · ROLL ${deg(roll)}° · FOV ${fovDeg.toFixed(0)}°`;
  requestAnimationFrame(render);
}
requestAnimationFrame(render);
