const canvas = document.getElementById("field");
const ctx = canvas.getContext("2d");
const scrub = document.getElementById("scrub");
const playPause = document.getElementById("playPause");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const timeText = document.getElementById("timeText");
const chapter = document.getElementById("chapter");
const caption = document.getElementById("caption");
const homeScore = document.getElementById("homeScore");
const countText = document.getElementById("countText");

const duration = 18;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let playing = !prefersReducedMotion.matches;
let startedAt = performance.now();
let pausedAt = 0;
let activeTime = 0;
let animationFrame = 0;

const chapters = [
  { at: 0, title: "The Pitch", text: "Full count. Two outs. The stadium holds its breath." },
  { at: 4.6, title: "The Swing", text: "A fastball catches the plate and the bat meets it clean." },
  { at: 7.2, title: "Deep Left", text: "The ball climbs over the lights and keeps carrying." },
  { at: 11.4, title: "Gone", text: "A walk-off blast clears the wall as the crowd erupts." },
  { at: 15.2, title: "Final", text: "Home wins it with one swing in the bottom of the ninth." }
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function drawSky(time) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, "#6fb8ff");
  g.addColorStop(0.48, "#b9e0ff");
  g.addColorStop(1, "#f7d083");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1600, 900);

  ctx.save();
  ctx.globalAlpha = 0.62;
  for (let i = 0; i < 22; i++) {
    const x = (i * 137 + time * 10) % 1770 - 120;
    const y = 70 + (i % 5) * 32;
    drawCloud(x, y, 0.6 + (i % 4) * 0.13);
  }
  ctx.restore();
}

function drawCloud(x, y, s) {
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(x, y + 10 * s, 46 * s, 18 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 38 * s, y, 52 * s, 24 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 88 * s, y + 14 * s, 48 * s, 19 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawStands(time) {
  ctx.fillStyle = "#1b3348";
  ctx.fillRect(0, 330, 1600, 270);
  ctx.fillStyle = "#102536";
  ctx.fillRect(0, 362, 1600, 42);
  ctx.fillRect(0, 456, 1600, 38);

  for (let r = 0; r < 6; r++) {
    for (let i = 0; i < 90; i++) {
      const x = i * 19 - 16 + (r % 2) * 8;
      const y = 382 + r * 31;
      const hue = (i * 17 + r * 39) % 360;
      const flicker = Math.sin(time * 8 + i) > 0.82 ? 0.95 : 0.68;
      ctx.fillStyle = `hsla(${hue}, 72%, 74%, ${flicker})`;
      ctx.fillRect(x, y, 8, 11);
    }
  }

  ctx.fillStyle = "#0a1725";
  ctx.fillRect(118, 232, 240, 112);
  ctx.fillStyle = "#f5c542";
  ctx.font = "800 28px ui-sans-serif, system-ui";
  ctx.fillText("9TH", 145, 278);
  ctx.fillStyle = "#edf7ff";
  ctx.font = "900 42px ui-sans-serif, system-ui";
  ctx.fillText(time > 11.3 ? "HOME 6" : "HOME 3", 145, 326);

  drawLightTower(1320, 70);
  drawLightTower(238, 80);
}

function drawLightTower(x, y) {
  ctx.strokeStyle = "#26374a";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x, y + 520);
  ctx.lineTo(x + 50, y);
  ctx.stroke();
  ctx.fillStyle = "#e9fbff";
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(x + 22 + i * 18, y + 16, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawField() {
  ctx.fillStyle = "#207a3e";
  ctx.fillRect(0, 560, 1600, 340);

  ctx.save();
  ctx.translate(800, 850);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = "#b87947";
  ctx.fillRect(-236, -236, 472, 472);
  ctx.restore();

  ctx.fillStyle = "#d29b63";
  ctx.beginPath();
  ctx.ellipse(800, 710, 162, 58, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#f8f5e8";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(800, 850);
  ctx.lineTo(470, 620);
  ctx.moveTo(800, 850);
  ctx.lineTo(1130, 620);
  ctx.stroke();

  ctx.fillStyle = "#f8f5e8";
  drawBase(800, 830, 36);
  drawBase(470, 620, 28);
  drawBase(1130, 620, 28);
  drawBase(800, 540, 30);
}

function drawBase(x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-size / 2, -size / 2, size, size);
  ctx.restore();
}

function drawPitcher(time) {
  const wind = clamp((time - 1.5) / 2.2, 0, 1);
  const release = clamp((time - 3.7) / 1.1, 0, 1);
  const arm = Math.sin(easeInOut(wind) * Math.PI) * 38 - release * 36;
  const leg = Math.sin(easeInOut(wind) * Math.PI) * 34;
  const x = 800;
  const y = 658;

  ctx.lineCap = "round";
  ctx.strokeStyle = "#f7fbff";
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(x, y + 40);
  ctx.lineTo(x - 18, y + 86);
  ctx.moveTo(x, y + 42);
  ctx.lineTo(x + 32 + leg, y + 80);
  ctx.stroke();

  ctx.strokeStyle = "#e23d48";
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(x, y - 20);
  ctx.lineTo(x - 44, y - 44 - arm);
  ctx.moveTo(x + 4, y - 18);
  ctx.lineTo(x + 42, y - 4 + arm * 0.25);
  ctx.stroke();

  ctx.fillStyle = "#e23d48";
  ctx.fillRect(x - 32, y - 24, 64, 78);
  ctx.fillStyle = "#f1c7a3";
  ctx.beginPath();
  ctx.arc(x, y - 58, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#18243a";
  ctx.fillRect(x - 28, y - 84, 56, 18);
}

function drawBatter(time) {
  const swing = clamp((time - 4.4) / 1.1, 0, 1);
  const follow = easeOut(swing);
  const x = 926;
  const y = 800;

  ctx.lineCap = "round";
  ctx.strokeStyle = "#f7fbff";
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 30);
  ctx.lineTo(x - 38, y + 32);
  ctx.moveTo(x + 4, y - 28);
  ctx.lineTo(x + 52, y + 24);
  ctx.stroke();

  ctx.fillStyle = "#2d5ee8";
  ctx.fillRect(x - 36, y - 112, 72, 92);
  ctx.fillStyle = "#f1c7a3";
  ctx.beginPath();
  ctx.arc(x, y - 146, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#16315a";
  ctx.fillRect(x - 34, y - 176, 70, 20);

  ctx.save();
  ctx.translate(x + 8, y - 103);
  ctx.rotate(mix(-0.86, 1.25, follow));
  ctx.strokeStyle = "#f3d17c";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.lineTo(116, -10);
  ctx.stroke();
  ctx.restore();

  if (swing > 0.18 && swing < 0.56) {
    ctx.save();
    ctx.globalAlpha = 1 - Math.abs(swing - 0.37) * 2.7;
    ctx.fillStyle = "#fff3a8";
    ctx.beginPath();
    ctx.moveTo(1002, 693);
    ctx.lineTo(1058, 660);
    ctx.lineTo(1032, 722);
    ctx.fill();
    ctx.restore();
  }
}

function ballPosition(time) {
  if (time < 3.8) return { x: 760, y: 608, r: 9, visible: false };
  if (time < 5.0) {
    const p = easeInOut((time - 3.8) / 1.2);
    return { x: mix(760, 988, p), y: mix(608, 694, p), r: mix(9, 13, p), visible: true };
  }
  if (time < 11.2) {
    const p = (time - 5.0) / 6.2;
    const arc = Math.sin(p * Math.PI);
    return { x: mix(988, 1210, p), y: mix(694, 250, p) - arc * 250, r: mix(13, 6, p), visible: true };
  }
  if (time < 13.2) {
    const p = (time - 11.2) / 2;
    return { x: mix(1210, 1378, p), y: mix(250, 392, p), r: mix(6, 4, p), visible: true };
  }
  return { x: 1378, y: 392, r: 4, visible: false };
}

function drawBall(time) {
  const b = ballPosition(time);
  if (!b.visible) return;

  ctx.save();
  ctx.shadowColor = "rgba(255, 244, 190, 0.95)";
  ctx.shadowBlur = time > 5 ? 16 : 4;
  ctx.fillStyle = "#fff8e8";
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#d8232a";
  ctx.lineWidth = Math.max(1, b.r * 0.18);
  ctx.beginPath();
  ctx.arc(b.x - b.r * 0.35, b.y, b.r * 0.42, -1.25, 1.25);
  ctx.arc(b.x + b.r * 0.35, b.y, b.r * 0.42, 1.9, 4.4);
  ctx.stroke();
  ctx.restore();
}

function drawTrail(time) {
  if (time < 5 || time > 12.2) return;
  ctx.save();
  for (let i = 0; i < 16; i++) {
    const t = clamp(time - i * 0.08, 5, 12.2);
    const b = ballPosition(t);
    ctx.globalAlpha = Math.max(0, 0.26 - i * 0.014);
    ctx.fillStyle = "#fff0a5";
    ctx.beginPath();
    ctx.arc(b.x, b.y, Math.max(1, b.r - i * 0.18), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFireworks(time) {
  if (time < 11.2) return;
  const boom = clamp((time - 11.2) / 1.8, 0, 1);
  const sparkle = clamp((time - 13.6) / 3.2, 0, 1);
  const bursts = [
    [1240, 210, "#f5c542"],
    [1055, 170, "#34d399"],
    [1390, 150, "#fb7185"]
  ];

  ctx.save();
  bursts.forEach(([x, y, color], idx) => {
    const p = clamp(boom - idx * 0.16 + sparkle * 0.45, 0, 1);
    if (p <= 0) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.globalAlpha = 1 - p * 0.55;
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18;
      const inner = 12 + p * 18;
      const outer = 22 + p * 95;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
      ctx.lineTo(x + Math.cos(a) * outer, y + Math.sin(a) * outer);
      ctx.stroke();
    }
  });
  ctx.restore();
}

function drawWall(time) {
  ctx.fillStyle = "#123d2d";
  ctx.fillRect(0, 520, 1600, 60);
  ctx.fillStyle = "#f5c542";
  ctx.font = "900 34px ui-sans-serif, system-ui";
  ctx.fillText(time > 11.2 ? "WALK-OFF HOME RUN" : "385 FT", 1150, 562);
}

function drawCrowdWave(time) {
  if (time < 11) return;
  ctx.save();
  ctx.globalAlpha = clamp((time - 11) / 2, 0, 1);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  for (let i = 0; i < 42; i++) {
    const x = i * 42 - 20;
    const h = 20 + Math.sin(time * 8 + i * 0.7) * 14;
    ctx.fillRect(x, 392 - h, 24, h);
  }
  ctx.restore();
}

function drawVignette() {
  const g = ctx.createRadialGradient(800, 460, 160, 800, 460, 950);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.35)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1600, 900);
}

function setCopy(time) {
  const current = chapters.reduce((last, item) => time >= item.at ? item : last, chapters[0]);
  chapter.textContent = current.title;
  caption.textContent = current.text;
  homeScore.textContent = time >= 11.2 ? "6" : "3";
  countText.textContent = time >= 5 ? "In play" : "3-2";
  timeText.textContent = `0:${String(Math.floor(time)).padStart(2, "0")} / 0:${duration}`;
}

function render(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSky(time);
  drawStands(time);
  drawCrowdWave(time);
  drawWall(time);
  drawField();
  drawPitcher(time);
  drawBatter(time);
  drawTrail(time);
  drawBall(time);
  drawFireworks(time);
  drawVignette();
  setCopy(time);
}

function tick(now) {
  if (playing) {
    activeTime = ((now - startedAt) / 1000) % duration;
    scrub.value = String(Math.round((activeTime / duration) * 1000));
    render(activeTime);
    animationFrame = requestAnimationFrame(tick);
    return;
  }
  render(activeTime);
}

function setPlaying(next) {
  playing = next;
  playIcon.hidden = playing;
  pauseIcon.hidden = !playing;
  playPause.setAttribute("aria-label", playing ? "Pause" : "Play");
  if (playing) {
    startedAt = performance.now() - pausedAt * 1000;
    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(tick);
  } else {
    pausedAt = activeTime;
    cancelAnimationFrame(animationFrame);
    render(activeTime);
  }
}

playPause.addEventListener("click", () => setPlaying(!playing));

scrub.addEventListener("input", () => {
  activeTime = (Number(scrub.value) / 1000) * duration;
  pausedAt = activeTime;
  startedAt = performance.now() - activeTime * 1000;
  render(activeTime);
});

scrub.addEventListener("pointerdown", () => setPlaying(false));

canvas.addEventListener("click", () => setPlaying(!playing));

prefersReducedMotion.addEventListener("change", (event) => {
  if (event.matches) {
    setPlaying(false);
  }
});

render(activeTime);
if (playing) {
  animationFrame = requestAnimationFrame(tick);
} else {
  setPlaying(false);
}
