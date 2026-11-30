// Clover Lane Post — shared behaviour: optional sound (made in the browser, no audio files),
// the sound toggle and the album counter in the header.
import { load, save } from "/assets/stamp.js?v=4";

let ctx = null;
let enabled = load().sound === true;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function noise(c, seconds) {
  const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * seconds)), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  return src;
}

function env(c, node, peak, attack, decay) {
  const g = c.createGain();
  const t = c.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  node.connect(g).connect(c.destination);
  return g;
}

const SOUNDS = {
  // soft paper slide
  paper(c) {
    const n = noise(c, 0.35);
    const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = 0.7;
    n.connect(f); env(c, f, 0.18, 0.04, 0.28); n.start();
  },
  // rubber stamp thud
  thud(c) {
    const o = c.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(150, c.currentTime); o.frequency.exponentialRampToValueAtTime(48, c.currentTime + 0.18);
    env(c, o, 0.55, 0.005, 0.22); o.start(); o.stop(c.currentTime + 0.3);
    const n = noise(c, 0.08); const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
    n.connect(f); env(c, f, 0.25, 0.002, 0.07); n.start();
  },
  // little counter bell
  bell(c) {
    [1318.5, 1975.5].forEach((hz, i) => {
      const o = c.createOscillator(); o.type = "sine"; o.frequency.value = hz;
      env(c, o, i ? 0.06 : 0.14, 0.004, 1.1); o.start(); o.stop(c.currentTime + 1.2);
    });
  },
  // wooden pigeonhole tap
  tap(c) {
    const o = c.createOscillator(); o.type = "triangle";
    o.frequency.setValueAtTime(520, c.currentTime); o.frequency.exponentialRampToValueAtTime(300, c.currentTime + 0.06);
    env(c, o, 0.2, 0.002, 0.09); o.start(); o.stop(c.currentTime + 0.12);
  },
  // stamp peeling off
  peel(c) {
    const n = noise(c, 0.5);
    const f = c.createBiquadFilter(); f.type = "highpass";
    f.frequency.setValueAtTime(800, c.currentTime); f.frequency.linearRampToValueAtTime(5000, c.currentTime + 0.45);
    n.connect(f); env(c, f, 0.12, 0.05, 0.4); n.start();
  },
  // tiny crab "hm!"
  chirp(c) {
    const o = c.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(660, c.currentTime); o.frequency.exponentialRampToValueAtTime(990, c.currentTime + 0.12);
    env(c, o, 0.08, 0.01, 0.16); o.start(); o.stop(c.currentTime + 0.2);
  },
};

export function play(name) {
  if (!enabled) return;
  try {
    const c = audio();
    if (c && SOUNDS[name]) SOUNDS[name](c);
  } catch (e) { /* sound is optional */ }
}

export function soundOn() { return enabled; }

export function updateAlbumCount(bump = false) {
  const n = load().album.length;
  document.querySelectorAll("[data-album-count]").forEach((el) => {
    el.textContent = String(n);
    el.dataset.n = String(n);
    if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  });
}

function initSoundToggle() {
  const btn = document.querySelector("[data-sound-toggle]");
  if (!btn) return;
  btn.hidden = false;
  const label = btn.querySelector("[data-sound-label]");
  const sync = () => {
    btn.setAttribute("aria-pressed", String(enabled));
    if (label) label.textContent = enabled ? "Sound on" : "Sound off";
  };
  sync();
  btn.addEventListener("click", () => {
    enabled = !enabled;
    const s = load(); s.sound = enabled; save(s);
    sync();
    if (enabled) { audio(); play("bell"); }
  });
}

initSoundToggle();
updateAlbumCount();

// Offline copy of the site (see /sw.js). Optional: failures are ignored.
if ("serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1") {
  try { navigator.serviceWorker && navigator.serviceWorker.register("/sw.js").catch(() => {}); } catch (e) { /* ignore */ }
}
