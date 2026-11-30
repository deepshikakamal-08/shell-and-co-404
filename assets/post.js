// Shell & Co. — the lost & found on the shore (404 page).
// Turns the missing URL into a returned letter, prints its stamp, writes a
// forwarding note on the back, and lets the visitor deliver it to a real page.
// Everything here is an enhancement: the page already explains the 404 and
// offers Home / Back / Search without JavaScript.
import { describe, stampSVG, postmarkSVG, load, save } from "/assets/stamp.js?v=5";
import { rank } from "/assets/search-index.js?v=5";
import { play, updateAlbumCount } from "/assets/site.js?v=5";
import { SHELLY, SHELLS, OLD_SHELL, SIGN, STARFISH } from "/assets/art.js?v=5";
import { initGuestbook } from "/assets/guestbook.js?v=5";

const $ = (s) => document.querySelector(s);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- The lost address ----------
let shown = location.pathname;
try { shown = decodeURIComponent(location.pathname); } catch (e) { /* keep raw */ }
if (shown.length > 1) shown = shown.replace(/\/+$/, "");
const info = describe(location.pathname);
const p = shown.length > 30 ? shown.slice(0, 29) + "…" : shown;

// ---------- Memory ----------
const state = load();
state.visits += 1;
const repeat = state.seen.includes(info.path);
if (!repeat) state.seen = [info.path, ...state.seen].slice(0, 200);
save(state);
const visit = state.visits;
const gold = visit === 3; // the third lost letter makes you a Regular
const hour = new Date().getHours();
const night = hour >= 19 || hour < 6;
if (night) { document.body.classList.add("night"); $("#night-chip").hidden = false; }

// ---------- Plain explanation + Shelly's guess ----------
// ---------- Lost in three languages: English, हिन्दी, தமிழ் ----------
const PATH = `<span class="path" lang="en">${esc(shown)}</span>`;
const I18N = {
  en: {
    label: "Error 404 · Page not found", title: "This shell is empty", notfound: "This address could not be found.",
    explain: `We looked for ${PATH} on this site. The page that lived there has moved house — or never lived here at all. The link may be old or mistyped.`,
    next: "Suggested next step", home: "Back to Shell & Co.", back: "Go back", search: "Search", searchlabel: "Or search Shell & Co.",
    fresh: "You came straight here (no previous page), so “Go back” takes you to our home page.",
  },
  hi: {
    label: "त्रुटि 404 · पेज नहीं मिला", title: "यह सीप खाली है", notfound: "यह पता नहीं मिला।",
    explain: `हमने इस साइट पर ${PATH} ढूँढा। जो पेज यहाँ रहता था, वह कहीं और चला गया है — या यहाँ कभी था ही नहीं। लिंक पुराना हो सकता है या गलत टाइप हुआ हो सकता है।`,
    next: "सुझाया गया अगला कदम", home: "Shell & Co. पर वापस जाएँ", back: "पीछे जाएँ", search: "खोजें", searchlabel: "या Shell & Co. में खोजें",
    fresh: "आप सीधे यहाँ आए हैं (कोई पिछला पेज नहीं है), इसलिए “पीछे जाएँ” आपको होम पेज पर ले जाएगा।",
  },
  ta: {
    label: "பிழை 404 · பக்கம் கிடைக்கவில்லை", title: "இந்தச் சிப்பி காலியாக உள்ளது", notfound: "இந்த முகவரி கிடைக்கவில்லை.",
    explain: `இந்தத் தளத்தில் ${PATH} என்பதைத் தேடினோம். இங்கே இருந்த பக்கம் வேறு இடத்துக்கு மாறிவிட்டது — அல்லது இங்கே ஒருபோதும் இருந்ததில்லை. இணைப்பு பழையதாக இருக்கலாம் அல்லது தவறாகத் தட்டச்சு செய்யப்பட்டிருக்கலாம்.`,
    next: "பரிந்துரைக்கப்பட்ட அடுத்த படி", home: "Shell & Co.-க்குத் திரும்பு", back: "பின்செல்", search: "தேடு", searchlabel: "அல்லது Shell & Co.-வில் தேடுங்கள்",
    fresh: "நீங்கள் நேரடியாக இங்கே வந்தீர்கள் (முந்தைய பக்கம் இல்லை), எனவே “பின்செல்” உங்களை முகப்புப் பக்கத்துக்கு அழைத்துச் செல்லும்.",
  },
};
const notice = document.querySelector(".notice");
function setLang(l, remember = false) {
  const t = I18N[l] || I18N.en;
  notice.lang = l;
  notice.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  $("#explain").innerHTML = t.explain;
  document.querySelectorAll("#lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  if (remember) { const st = load(); st.lang = l; save(st); }
}
$("#lang").hidden = false;
document.querySelectorAll("#lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang, true)));
const browserLang = (navigator.language || "en").slice(0, 2);
setLang(state.lang || (I18N[browserLang] ? browserLang : "en"));

// Offline: the service worker keeps a copy of this page (side quest: works offline)
const offlineChip = $("#offline-chip");
const syncOnline = () => { offlineChip.hidden = navigator.onLine; };
window.addEventListener("online", syncOnline); window.addEventListener("offline", syncOnline); syncOnline();
const DEST = { "/": "home", "/listings": "listings", "/stamps": "stamps", "/about": "about" };
const ranked = rank(info.path);
const guess = ranked[0] && ranked[0].score >= 2 && DEST[ranked[0].url] ? ranked[0] : null;
const guessDest = guess ? DEST[guess.url] : "home";
const guessTitle = guess ? guess.title : "Shell & Co.";
const guessUrl = guess ? guess.url + (guess.anchor || "") : "/";
// Suggested next step: one clear button to the most likely real page
const houseRe = /(^|[\/\-_.])(coral|cottages?|listings?|rent|rentals?|let|flats?|villas?|houses?|rooms?|tenants?|homes?)([\/\-_.]|$)/;
const pathWords = info.path.split(/[^a-z0-9]+/).filter((t) => t.length > 1);
let next = { url: "/listings", title: "Browse the listings", why: "No close match for this address — most visitors here are looking for a shell." };
if (/coral|cottage/.test(info.path)) {
  next = { url: "/listings#moved", title: "Listings → Moved this week", why: "Coral Cottage was let this week. Its listing moved there." };
} else if (guess) {
  const hit = pathWords.find((t) => guess.words.some((w) => w === t || (t.length >= 3 && (w.startsWith(t) || t.startsWith(w)))));
  next = { url: guessUrl, title: guess.title, why: hit ? `Shelly matched “${hit}” in the address you tried.` : "The closest real page to the address you tried." };
}
$("#next-step").hidden = false;
$("#next-link").href = next.url;
$("#next-title").textContent = next.title;
$("#next-why").textContent = next.why;

// ---------- Draw the scene ----------
$("#old-shell").innerHTML = OLD_SHELL;
$("#sign").innerHTML = SIGN;
$("#starfish").innerHTML = STARFISH;
const shellyBtn = $("#shelly-btn");
shellyBtn.innerHTML = SHELLY;
const shelly = shellyBtn.querySelector(".shelly");
document.querySelectorAll(".shell-link").forEach((a) => {
  a.querySelector(".sl-art").innerHTML = SHELLS[a.dataset.art]();
  if (a.dataset.dest === guessDest) {
    a.classList.add("is-guess");
    const chip = document.createElement("span");
    chip.className = "chip chip--ink pick";
    chip.textContent = guess ? "Shelly’s guess" : "Shelly suggests";
    a.prepend(chip);
  }
});

// 3D tilt: the diorama leans toward the pointer
const dio = $("#diorama"), stage = $("#stage");
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  dio.addEventListener("pointermove", (e) => {
    const r = dio.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    stage.style.setProperty("--ry", (x * 10).toFixed(2) + "deg");
    stage.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
  });
  dio.addEventListener("pointerleave", () => { stage.style.setProperty("--ry", "0deg"); stage.style.setProperty("--rx", "0deg"); });
}

// ---------- The letter ----------
let from = "a link, a typo, or a hunch";
try {
  if (document.referrer) {
    const r = new URL(document.referrer);
    from = r.host === location.host ? "a link on this very site (sorry!)" : `a link on ${r.host.replace(/^www\./, "")}`;
  }
} catch (e) { /* ignore */ }
$("#env-from").textContent = from;
$("#addr-path").textContent = shown;
$("#addr-path").title = shown;
$("#addr-host").textContent = location.host || "The Shore";
$("#env-stamp").innerHTML = stampSVG(info, { gold });
$("#env-postmark").innerHTML = postmarkSVG(new Date());
(function barcode() {
  const svg = $("#env-barcode");
  svg.setAttribute("viewBox", "0 0 160 16");
  svg.setAttribute("preserveAspectRatio", "none");
  let bars = "";
  for (let i = 0; i < 40; i++) {
    const tall = (info.seed >>> (i % 32)) & 1 || i % 9 === 0;
    bars += `<rect x="${i * 4}" y="${tall ? 0 : 7}" width="2" height="${tall ? 16 : 9}" fill="currentColor"/>`;
  }
  svg.innerHTML = bars;
})();

// The forwarding note, written from the words in the address
const words = info.path.split("/").filter(Boolean).join(" ").replace(/[-_.+]+/g, " ").trim();
const REASONS = [
  "packed up and moved house with the last high tide",
  "left in a hurry — there’s still sand in the doorway",
  "swapped shells with a bigger page, the way we crabs do",
  "never quite got built. Just sand, and one confused seagull",
];
const reason = REASONS[info.seed % REASONS.length];
const nameBit = words ? `whoever was looking for “${esc(words.length > 40 ? words.slice(0, 39) + "…" : words)}”` : "whoever wrote this";
const isHouse = /(^|[\/\-_.])(coral|cottages?|listings?|rent|rentals?|let|flats?|villas?|houses?|rooms?|tenants?|homes?)([\/\-_.]|$)/.test(info.path);
const forward = isHouse
  ? `If you’re house-hunting: Coral Cottage has been let, and you’ll find it under <a href="/listings#moved">Moved this week</a> on Listings.`
  : guess
    ? `My guess is it moved to <a href="${guessUrl}">${esc(guessTitle)}</a> — that shell is glowing on the shore below.`
    : `I couldn’t find a forwarding address, so I’d start at <a href="/">Shell &amp; Co.</a>. The kettle’s always on.`;
$("#note-body").innerHTML = `I knocked for ${nameBit}, but the shell was empty. It ${reason}. ${forward} Mind the tide on your way home.`;

// Flip the letter over (button, click on the card, or Enter on the button)
const card = $("#card"), flipBtn = $("#flip-btn");
function flip(to) {
  const on = to ?? !card.classList.contains("is-flipped");
  card.classList.toggle("is-flipped", on);
  flipBtn.setAttribute("aria-pressed", String(on));
  flipBtn.querySelector("span").textContent = on ? "Turn it back" : "Turn it over";
  card.querySelector(".front").inert = on;   // the hidden side is skipped by Tab and screen readers
  card.querySelector(".back").inert = !on;
  play("paper");
  if (on) say("I wrote the forwarding note myself. Neat claw-writing, isn’t it?");
}
card.querySelector(".back").inert = true;
flipBtn.addEventListener("click", () => flip());
card.addEventListener("click", (e) => { if (!e.target.closest("a")) flip(); });
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.classList.add("is-tilting");
    card.style.setProperty("--ty", (((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(2) + "deg");
    card.style.setProperty("--tx", (-((e.clientY - r.top) / r.height - 0.5) * 9).toFixed(2) + "deg");
  });
  card.addEventListener("pointerleave", () => { card.classList.remove("is-tilting"); card.style.setProperty("--ty", "0deg"); card.style.setProperty("--tx", "0deg"); });
}

// Stamp the letter once it scrolls into view
const rts = document.querySelector(".rts");
const stampIt = () => { rts.classList.add("stamped"); play("thud"); };
if ("IntersectionObserver" in window && !reduceMotion) {
  rts.style.opacity = "0";
  const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { rts.style.opacity = ""; stampIt(); io.disconnect(); } }, { threshold: 0.6 });
  io.observe(rts);
}

// ---------- Shelly speaks ----------
const visual = $("#bubble-visual"), live = $("#shelly-says");
let typing = null;
function say(text, { announce = true } = {}) {
  if (announce) live.textContent = text;
  if (typing) cancelAnimationFrame(typing);
  if (reduceMotion) { visual.textContent = text; return; }
  const start = performance.now();
  const step = (t) => {
    const n = Math.min(text.length, Math.floor((t - start) / 20));
    visual.innerHTML = esc(text.slice(0, n)) + (n < text.length ? '<span class="caret"></span>' : "");
    if (n < text.length) typing = requestAnimationFrame(step);
  };
  typing = requestAnimationFrame(step);
}

const SPECIALS = [
  [/(^|\/)(wp-|admin|login|phpmyadmin|\.env|\.git|config|cgi-bin)/, "Nice try! There’s no back office here — just one crab, a counter and a great many crumbs."],
  [/^\/404(\.html?)?$/, "A letter addressed to 404? That’s… this shell. You’ve written to the lost & found itself. Filing it under “meta”."],
  [/shelly|crab/, "That’s me! I don’t have a page of my own, though. I live in whatever shell’s going."],
  [/coral|cottage/, "A house hunter! Coral Cottage was let this week — the tenant moved into a bigger shell. I wrote the new address on the back of the letter."],
  [/secret|easter|egg|hidden/, "The secret ingredient is butter. It’s always butter. Don’t tell the gulls."],
  [/moon|star|space|mars/, "Mail for outer space? The tide says it’s just round the corner. The tide is a liar."],
  [/love|crush|valentine/, "A love letter, returned? Oh no. I’ll carry it home very, very gently."],
  [/tea|coffee|cake/, "If you’re after tea and cake, the kettle’s on at Shell & Co. This page, however, is not."],
  [/snail|slow|pigeon/, "Rude. I’ll have you know I’m the fastest postie on this beach — sideways."],
];
const special = SPECIALS.find(([re]) => re.test(info.path));
function arrivalLine() {
  if (special) return special[1];
  if (repeat) return `This one again? Still nobody at ${p} — but your stamp hasn’t changed. Same address, same stamp.`;
  if (visit === 1) return night
    ? `Evening! A letter for ${p}? I knocked by moonlight, but whoever lived in that shell has moved house.`
    : `Oh! A letter for ${p}. I knocked on the shell, but whoever lived there has moved house.`;
  if (visit === 2) return "Back again? That’s your second lost letter. Busy beach today!";
  if (visit === 3) return "Third lost letter! That makes you a Regular. Regulars get first-class stamps — look at the gold edge.";
  if (visit < 10) return `Lost letter number ${visit}! At this rate you’ll need a bigger album.`;
  return `${visit} lost letters! The gulls are starting to talk.`;
}
let first = arrivalLine();
if (info.misprint) first += " Oh — and your stamp printed upside down. A rare misprint!";
visual.textContent = "";
setTimeout(() => { say(first); play("chirp"); }, reduceMotion ? 0 : 1600);

const CHATTER = [
  "Turn the letter over — I left a forwarding note on the back.",
  "Every made-up address prints its own stamp. Try inventing another!",
  "In a hurry? The buttons up top go straight home.",
  "Fun fact: hermit crabs queue up by size to swap shells. Very polite.",
  "I’ve moved house eleven times. Shells, I mean. Not pages.",
  "Send this lost link to a friend — they’ll get the very same stamp.",
];
let chat = 0, clicks = [];
function chatter() {
  const now = Date.now();
  clicks = clicks.filter((t) => now - t < 2500).concat(now);
  if (clicks.length >= 5) {
    clicks = [];
    shelly.classList.add("is-shy");
    play("thud");
    say("Eep! Too much attention. Hiding in my shell for a sec…");
    setTimeout(() => { shelly.classList.remove("is-shy"); say("…okay, I’m back. Where were we? Ah, the letter."); }, 2200);
    return;
  }
  play("chirp");
  shelly.classList.remove("is-happy"); void shelly.getBoundingClientRect(); shelly.classList.add("is-happy");
  say(CHATTER[chat++ % CHATTER.length]);
}
shellyBtn.addEventListener("click", chatter);
$("#talk-btn").addEventListener("click", chatter);

// ---------- Going back ----------
// No referrer means the address was typed, pasted or opened in a fresh tab:
// "back" would leave for a blank tab, so send people home instead.
const freshTab = history.length <= 1 || !document.referrer;
if (freshTab) $("#fresh-tab-note").hidden = false;
let backTimer = null;
function goBack() {
  if (!freshTab) { history.back(); backTimer = setTimeout(() => { location.href = "/"; }, 900); }
  else location.href = "/";
}
window.addEventListener("pagehide", () => clearTimeout(backTimer));
$("#back-btn").addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  goBack();
});

// ---------- Search ----------
const q = $("#q"), results = $("#search-results");
function renderResults() {
  const text = q.value.trim();
  if (!text) { results.innerHTML = ""; return []; }
  const found = rank(text).slice(0, 4);
  results.innerHTML = found.length
    ? found.map((r) => `<li><a href="${r.url}${r.anchor || ""}"><span>${esc(r.title)}</span><small>${esc(r.blurb)}</small></a></li>`).join("")
    : `<li><small>Nothing on the shore matches “${esc(text)}”. Try “listings”, “cottage” or “stamps”.</small></li>`;
  return found;
}
q.addEventListener("input", renderResults);
$("#search-form").addEventListener("submit", (e) => {
  const found = renderResults();
  if (found.length) { e.preventDefault(); location.href = found[0].url + (found[0].anchor || ""); }
});

// ---------- Stamp facts, keep, download, copy ----------
const printed = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
$("#facts").innerHTML = [
  ["Stamp", info.fullName],
  ["Series", info.series],
  ["Number", info.serial + (info.misprint ? " · misprint" : gold ? " · first class" : "")],
  ["Printed", printed],
].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

const keepBtn = $("#keep-btn"), status = $("#keep-status");
const inAlbum = () => load().album.some((s) => s.path === info.path);
function markKept() { keepBtn.disabled = true; keepBtn.querySelector("span").textContent = "In your album ✓"; }
function renderLedger() {
  const s = load();
  const rare = s.album.filter((a) => describe(a.path).misprint).length;
  $("#ledger").innerHTML =
    `<span class="chip">Lost letters: ${s.visits}</span><span class="chip">Stamps kept: ${s.album.length}</span>` +
    (rare ? `<span class="chip chip--ink">Misprints: ${rare}</span>` : "") +
    (s.album.length ? ` <a href="/stamps" class="chip">Open album →</a>` : "");
}
if (inAlbum()) markKept();
renderLedger();

keepBtn.addEventListener("click", () => {
  if (inAlbum()) return;
  const s = load();
  s.album.unshift({ path: info.path, shown, gold, at: Date.now() });
  save(s);
  markKept();
  play("peel");
  status.textContent = `Stamp “${info.fullName}” added to your album.`;
  say(gold ? "A first-class stamp in the album. Very distinguished." : "Peeled perfectly! It’s in your album — look up, top of the page.");
  const target = document.querySelector('.nav a[href="/stamps"]');
  const src = $("#env-stamp");
  if (card.classList.contains("is-flipped") || reduceMotion || !target) { updateAlbumCount(true); renderLedger(); return; }
  const a = src.getBoundingClientRect(), b = target.getBoundingClientRect();
  const fly = document.createElement("div");
  fly.className = "flying-stamp";
  fly.innerHTML = src.innerHTML;
  Object.assign(fly.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px" });
  document.body.appendChild(fly);
  src.style.visibility = "hidden";
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    fly.style.transform = `translate(${dx}px, ${dy}px) rotate(380deg) scale(.25)`;
    fly.style.opacity = ".3";
  }));
  setTimeout(() => { fly.remove(); src.style.visibility = ""; updateAlbumCount(true); renderLedger(); play("bell"); }, 880);
});

async function fontData(url) {
  const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return "data:font/woff;base64," + btoa(bin);
}
$("#download-btn").addEventListener("click", async () => {
  try {
    const [lora, pop] = await Promise.all([fontData("/assets/fonts/lora.woff"), fontData("/assets/fonts/poppins-500.woff")]);
    const style = `<style>@font-face{font-family:L;src:url(${lora})}@font-face{font-family:P;src:url(${pop})}text{font-family:P,sans-serif}.s-serif{font-family:L,serif}</style>`;
    const svg = stampSVG(info, { gold }).replace(/<svg([^>]*)>/, (m, attrs) => `<svg${attrs} width="360" height="450">${style}`);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const c = document.createElement("canvas");
    c.width = 720; c.height = 900;
    c.getContext("2d").drawImage(img, 0, 0, 720, 900);
    URL.revokeObjectURL(url);
    const blob = await new Promise((res) => c.toBlob(res, "image/png"));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `shell-and-co-stamp-${info.serial}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    status.textContent = "Stamp downloaded as a PNG image.";
    say("Printed! Frame it, stick it on your laptop, whatever you like.", { announce: false });
  } catch (e) {
    status.textContent = "Sorry, the stamp couldn’t be downloaded. Please try again.";
  }
});
$("#copy-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    status.textContent = "Link to this lost address copied. Whoever opens it gets the same stamp.";
    say("Link copied! Whoever opens it gets the very same stamp.", { announce: false });
  } catch (e) {
    status.textContent = "Copying isn’t allowed here. The link is: " + location.href;
  }
});

// ---------- Deliver the letter ----------
const mat = $("#sort-mat"), mini = $("#mini-letter"), shells = [...document.querySelectorAll(".shell-link")];
mat.hidden = false;
$("#mini-stamp").innerHTML = stampSVG(info, { gold, title: " " });
$("#mini-path").textContent = shown;

const LINES = {
  home: ["The scallop is our front office. Very safe choice.", "Delivered to the front office! Off you go — I’ll scuttle behind you."],
  listings: ["The conch holds every shell we have to let. Sea views guaranteed.", "Into Listings! Mind the sand."],
  stamps: ["Your stamp album lives in that cowrie.", "Off to your stamp album! Mind the glue."],
  about: ["The nautilus keeps the notice board: how this little post office works.", "Notice board it is! Off you go."],
  back: [freshTab ? "The bottle sends you back — though I can’t see where you came from, so that means the front office." : "The bottle floats you straight back where you came from.", "Message in a bottle — back you go!"],
};
let busy = false, dragging = false, offset = { x: 0, y: 0 }, start = null;
shells.forEach((s) => {
  const lines = LINES[s.dataset.dest];
  s.addEventListener("pointerenter", () => { if (!busy && !dragging) { say(lines[0], { announce: false }); play("tap"); } });
  s.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new-tab clicks behave normally
    e.preventDefault();
    deliver(s);
  });
});
function deliver(shell) {
  if (busy) return;
  busy = true;
  const dest = shell.dataset.dest;
  say(LINES[dest][1]);
  shells.forEach((x) => x.classList.remove("is-over"));
  shell.classList.add("is-chosen");
  play("peel");
  if (!reduceMotion) {
    const a = mini.getBoundingClientRect(), b = shell.querySelector(".sl-art").getBoundingClientRect();
    const dx = b.left + b.width / 2 - (a.left + a.width / 2) + offset.x, dy = b.top + b.height / 2 - (a.top + a.height / 2) + offset.y;
    mini.classList.remove("is-dragging", "is-returning");
    mini.classList.add("is-flying");
    mini.style.transform = `translate(${dx}px, ${dy}px) rotate(20deg) scale(.25)`;
    mini.style.opacity = "0";
  }
  setTimeout(() => play("bell"), reduceMotion ? 0 : 450);
  setTimeout(() => { if (dest === "back") goBack(); else location.href = shell.getAttribute("href"); }, reduceMotion ? 300 : 1400);
}
const shellAt = (x, y) => shells.find((s) => { const r = s.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
mini.addEventListener("pointerdown", (e) => {
  if (busy) return;
  dragging = true;
  start = { x: e.clientX, y: e.clientY };
  mini.setPointerCapture(e.pointerId);
  mini.classList.remove("is-returning");
  mini.classList.add("is-dragging");
  play("paper");
  say("Careful — it’s a bit damp from the sea. Pop it in a shell.", { announce: false });
});
mini.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  offset = { x: e.clientX - start.x, y: e.clientY - start.y };
  mini.style.transform = `translate(${offset.x}px, ${offset.y}px) rotate(${Math.max(-14, Math.min(14, offset.x / 18))}deg)`;
  const over = shellAt(e.clientX, e.clientY);
  shells.forEach((s) => s.classList.toggle("is-over", s === over));
});
function endDrag(e) {
  if (!dragging) return;
  dragging = false;
  const over = e && shellAt(e.clientX, e.clientY);
  if (over) { deliver(over); return; }
  shells.forEach((s) => s.classList.remove("is-over"));
  mini.classList.remove("is-dragging");
  mini.classList.add("is-returning");
  mini.style.transform = "";
  offset = { x: 0, y: 0 };
}
mini.addEventListener("pointerup", endDrag);
mini.addEventListener("pointercancel", () => endDrag(null));

// Restored from the back/forward cache: reset so the shore can be used again
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  busy = false;
  mini.className = "mini-letter";
  mini.style.transform = ""; mini.style.opacity = "";
  shells.forEach((s) => s.classList.remove("is-chosen", "is-over"));
});

// ---------- Keyboard shortcuts ----------
// Single keys, ignored while typing in the search box or when a modifier is held.
$("#keys").hidden = false;
function flash(el) { if (!el) return; el.classList.remove("key-flash"); void el.offsetWidth; el.classList.add("key-flash"); }
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) {
    if (e.key === "Escape") t.blur();
    return;
  }
  const k = e.key.toLowerCase();
  if (k === "h") { e.preventDefault(); location.href = "/"; }
  else if (k === "b") { e.preventDefault(); goBack(); }
  else if (k === "g") { e.preventDefault(); flash($("#next-link")); location.href = $("#next-link").getAttribute("href"); }
  else if (k === "/") { e.preventDefault(); q.focus(); q.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); }
  else if (k === "t") { e.preventDefault(); $("#letter3d").scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); flip(); flipBtn.focus({ preventScroll: true }); }
  else if (k === "k") { e.preventDefault(); keepBtn.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); keepBtn.click(); }
  else if (k === "s") { e.preventDefault(); chatter(); }
  else if (/^[1-5]$/.test(k)) {
    const s = shells[Number(k) - 1];
    if (s) { e.preventDefault(); s.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); s.focus({ preventScroll: true }); deliver(s); }
  }
});

// ---------- Messages in bottles ----------
initGuestbook();

// ---------- Written in the sand: the lost address, washed away and rewritten ----------
(() => {
  const t = $("#sand-text");
  if (t) t.textContent = shown.length > 26 ? shown.slice(0, 25) + "…" : shown;
})();

// ---------- Beachcombing: four things worth a closer look ----------
const CLAM = `<svg viewBox="0 0 60 44" aria-hidden="true" focusable="false"><ellipse cx="30" cy="40" rx="26" ry="4" fill="rgba(160,120,60,.3)"/><path d="M6 32c0-10 10-18 24-18s24 8 24 18z" fill="#e7c9e6" stroke="#3a2427" stroke-width="3" stroke-linejoin="round"/><circle class="pearl" cx="30" cy="27" r="6" fill="#fffaf0" stroke="#3a2427" stroke-width="2"/><g class="lid"><path d="M6 32c0-14 10-24 24-24s24 10 24 24c-6 3-42 3-48 0z" fill="#f3d9f2" stroke="#3a2427" stroke-width="3" stroke-linejoin="round"/><path d="M30 10v20M20 13l4 18M40 13l-4 18M12 20l9 12M48 20l-9 12" stroke="#c98fc6" stroke-width="2" stroke-linecap="round"/></g></svg>`;
const HOLE = `<svg viewBox="0 0 60 34" aria-hidden="true" focusable="false"><ellipse cx="30" cy="22" rx="24" ry="10" fill="#d9bc7f"/><ellipse cx="30" cy="21" rx="18" ry="7" fill="#5a3b2c"/><g class="peek"><circle cx="23" cy="15" r="5" fill="#fff" stroke="#3a2427" stroke-width="2"/><circle cx="37" cy="15" r="5" fill="#fff" stroke="#3a2427" stroke-width="2"/><circle cx="24" cy="16" r="2.4" fill="#3a2427"/><circle cx="36" cy="16" r="2.4" fill="#3a2427"/></g></svg>`;
const TWINKLE = `<svg class="twinkle" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" fill="#fff3b0" stroke="#c98a2a" stroke-width=".6"/></svg>`;
document.querySelector(".find.clam").innerHTML = CLAM;
document.querySelector(".find.hole").innerHTML = HOLE;
document.querySelectorAll(".find").forEach((b) => b.insertAdjacentHTML("beforeend", TWINKLE));

const FINDS = {
  sign: "The back of the sign says: “Moved out. Took the good shell. Left the view.” — the old tenant.",
  gull: "That’s Gerald. He’s been guarding this empty shell since Tuesday. Mostly he guards chips.",
  clam: "A pearl! The clam says it was saving it for a page that never came back. It’s yours now.",
  hole: "Someone peeks out… the tenant’s cousin! He says the page moved to a bigger shell further up the beach.",
};
const comb = $("#comb"), combN = $("#comb-n");
const foundSet = () => new Set(load().beach || []);
function syncComb() {
  const f = foundSet();
  document.querySelectorAll(".find").forEach((b) => {
    const on = f.has(b.dataset.find);
    b.classList.toggle("found", on);
    const base = b.getAttribute("aria-label").replace(/ \(found\)$/, "");
    b.setAttribute("aria-label", on ? base + " (found)" : base);
  });
  combN.textContent = String(f.size);
  comb.classList.toggle("done", f.size >= 4);
  comb.hidden = false;
}
function spark(el) {
  if (reduceMotion) return;
  const d = dio.getBoundingClientRect(), r = el.getBoundingClientRect();
  const s = document.createElement("span");
  s.className = "pop-spark"; s.textContent = "✦";
  s.style.left = (r.left + r.width / 2 - d.left) + "px"; s.style.top = (r.top - d.top) + "px";
  dio.appendChild(s); setTimeout(() => s.remove(), 950);
}
function keeperReward() {
  const st = load();
  const kp = "/keeper/shore";
  if (!st.album.some((a) => a.path === kp)) { st.album.unshift({ path: kp, shown: "Keeper of the Shore", gold: true, at: Date.now() }); save(st); }
  const rw = $("#reward");
  rw.innerHTML = stampSVG(describe(kp), { gold: true, label: "BEACHCOMBER · GOLD", title: "Keeper of the Shore: a golden stamp for finding everything on the beach" });
  rw.classList.remove("show"); void rw.offsetWidth; rw.classList.add("show");
  play("bell");
  setTimeout(() => { updateAlbumCount(true); renderLedger(); }, reduceMotion ? 0 : 3200);
  say("You found everything on this beach! Here’s the golden Keeper of the Shore stamp — only beachcombers get it. It’s in your album.");
}
document.querySelectorAll(".find").forEach((b) => {
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    const k = b.dataset.find, st = load();
    const f = new Set(st.beach || []);
    const isNew = !f.has(k);
    f.add(k); st.beach = [...f]; save(st);
    syncComb();
    if (isNew) { play("chirp"); spark(b); }
    else play("tap");
    say(FINDS[k] + (isNew ? ` (${f.size} of 4 found)` : ""));
    if (isNew && f.size === 4) setTimeout(keeperReward, reduceMotion ? 0 : 1800);
  });
});
syncComb();

// F: jump to the next thing worth a closer look
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.toLowerCase() !== "f") return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  e.preventDefault();
  const next = [...document.querySelectorAll(".find")].find((b) => !b.classList.contains("found")) || document.querySelector(".find");
  dio.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
  next.focus({ preventScroll: true });
});
