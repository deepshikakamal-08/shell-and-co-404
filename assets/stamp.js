// Clover Lane Post — the stamp press.
// Every lost address prints its own stamp. The same address always prints the
// same stamp (it is seeded from a hash of the path), so two people who get lost
// at the same URL collect the same stamp.

export const PALETTES = [
  { name: "Strawberry", bg: "#f6c6c2", fg: "#a8243f" },
  { name: "Clover", bg: "#cfe3c4", fg: "#2f6340" },
  { name: "Airmail", bg: "#cddff1", fg: "#2c5786" },
  { name: "Butter", bg: "#f8e3a0", fg: "#94561a" },
  { name: "Lilac", bg: "#ded2f0", fg: "#563f8a" },
  { name: "Apricot", bg: "#f9d4b6", fg: "#a6461f" },
  { name: "Mint", bg: "#c8e9df", fg: "#245f52" },
  { name: "Rose", bg: "#fbe7dd", fg: "#b12a45" },
];

// Each motif is drawn in a 60 x 60 box with two inks: fg (shape) and bg (cut-outs).
const MOTIFS = {
  moon: (f, b) => `<path d="M36 8a23 23 0 1 0 16 38 19 19 0 1 1-16-38z" fill="${f}"/><circle cx="14" cy="14" r="2.2" fill="${f}"/><circle cx="50" cy="12" r="1.6" fill="${f}"/><circle cx="9" cy="36" r="1.4" fill="${f}"/>`,
  clover: (f, b) => `<path d="M30 31C31 43 36 50 45 56" stroke="${f}" stroke-width="3.6" fill="none" stroke-linecap="round"/><g fill="${f}"><circle cx="30" cy="17" r="10.5"/><circle cx="18.5" cy="32" r="10.5"/><circle cx="41.5" cy="32" r="10.5"/></g>`,
  mushroom: (f, b) => `<rect x="23" y="29" width="14" height="23" rx="5" fill="${b}" stroke="${f}" stroke-width="2.6"/><path d="M5 33C5 17 17 6 30 6s25 11 25 27z" fill="${f}"/><circle cx="19" cy="20" r="4" fill="${b}"/><circle cx="34" cy="13" r="3" fill="${b}"/><circle cx="43" cy="25" r="3.6" fill="${b}"/><path d="M6 55h48" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`,
  snail: (f, b) => `<path d="M10 37l-4-12M15 37l2-12" stroke="${f}" stroke-width="2.4" stroke-linecap="round"/><circle cx="6" cy="24" r="2.6" fill="${f}"/><circle cx="17" cy="24" r="2.6" fill="${f}"/><rect x="5" y="43" width="50" height="9" rx="4.5" fill="${f}"/><circle cx="12" cy="42" r="6.5" fill="${f}"/><circle cx="33" cy="31" r="17" fill="${f}"/><path d="M33 31m0-3a3 3 0 1 1-3 3 6 6 0 0 1 6-6 9 9 0 0 1 9 9 12 12 0 0 1-12 12" stroke="${b}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  lighthouse: (f, b) => `<path d="M38 15 56 9M38 18 56 24M22 15 4 9M22 18 4 24" stroke="${f}" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="M22 54 26 20h8l4 34z" fill="${f}"/><path d="M24.6 32h10.8M23.3 43h13.4" stroke="${b}" stroke-width="4"/><rect x="24" y="12" width="12" height="8" fill="${b}" stroke="${f}" stroke-width="2.4"/><path d="M21 12.5 30 4l9 8.5z" fill="${f}"/><path d="M8 56h44" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`,
  kite: (f, b) => `<path d="M30 4 48 23 30 45 12 23z" fill="${f}"/><path d="M30 4v41M12 23h36" stroke="${b}" stroke-width="1.6"/><path d="M30 45c-5 4 5 6 0 9s3 5 1 6" stroke="${f}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="m24 49 5 2-5 3zm12 2-5 2 5 3z" fill="${f}"/>`,
  teacup: (f, b) => `<path d="M20 20c-3-4 3-6 0-10M30 20c-3-4 3-6 0-10M40 20c-3-4 3-6 0-10" stroke="${f}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M44 30c8 0 8 12-1 11" stroke="${f}" stroke-width="3.6" fill="none"/><path d="M10 25h34v9c0 10-7 16-17 16S10 44 10 34z" fill="${f}"/><ellipse cx="28" cy="53" rx="22" ry="3.6" fill="${f}"/><path d="M23 35c0-3 4-3 4 0 0-3 4-3 4 0 0 3-4 5-4 6.5 0-1.5-4-3.5-4-6.5z" fill="${b}"/>`,
  envelope: (f, b) => `<rect x="6" y="14" width="48" height="34" rx="3.5" fill="${f}"/><path d="m9 17 21 17 21-17" stroke="${b}" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M27 41c0-2.6 3-2.6 3 0 0-2.6 3-2.6 3 0 0 2.6-3 4-3 5 0-1-3-2.4-3-5z" fill="${b}"/>`,
  house: (f, b) => `<rect x="38" y="11" width="5.5" height="12" fill="${f}"/><rect x="14" y="26" width="32" height="27" fill="${f}"/><path d="M8 29 30 9l22 20" fill="none" stroke="${f}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="26" y="37" width="9" height="16" rx="4.5" fill="${b}"/><rect x="17" y="31" width="7" height="7" rx="1" fill="${b}"/><path d="M4 55h52" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`,
  balloon: (f, b) => `<path d="M30 4c14 0 20 10 20 18 0 12-12 18-16 22h-8C22 40 10 34 10 22 10 14 16 4 30 4z" fill="${f}"/><path d="M30 4c-6 10-6 30-2 40M30 4c6 10 6 30 2 40" stroke="${b}" stroke-width="1.6" fill="none"/><path d="m27 44-2 6m8-6 2 6" stroke="${f}" stroke-width="1.5"/><rect x="23" y="50" width="14" height="8" rx="2" fill="${f}"/>`,
  star: (f, b) => `<path d="M30 5l6.2 15.4 16.6 1.2-12.8 10.7 4 16.2L30 39.6l-14 8.9 4-16.2L7.2 21.6l16.6-1.2z" fill="${f}" stroke="${f}" stroke-width="2" stroke-linejoin="round"/><circle cx="30" cy="28" r="3" fill="${b}"/>`,
  shell: (f, b) => `<path d="M30 54 8 30C6 18 16 8 30 6c14 2 24 12 22 24z" fill="${f}"/><path d="M30 54V10M30 54 17 14M30 54 43 14M30 54 10 24M30 54 50 24" stroke="${b}" stroke-width="2" stroke-linecap="round"/><rect x="24" y="50" width="12" height="7" rx="2" fill="${f}"/>`,
  cake: (f, b) => `<path d="M30 6c3 0 5 3 3 6-2 2-5 1-5-1" fill="${f}"/><path d="M30 12v4" stroke="${f}" stroke-width="2"/><rect x="10" y="30" width="40" height="22" rx="3" fill="${f}"/><path d="M10 36c4 4 8-4 12 0s8-4 12 0 8-4 12 0 4-4 4 0" stroke="${b}" stroke-width="2.4" fill="none"/><rect x="14" y="18" width="32" height="12" rx="3" fill="${f}"/><path d="M14 23c4 3 7-3 10 0s7-3 10 0 7-3 10 0" stroke="${b}" stroke-width="2" fill="none"/><path d="M6 54h48" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`,
  key: (f, b) => `<circle cx="18" cy="30" r="12" fill="${f}"/><circle cx="18" cy="30" r="4.6" fill="${b}"/><rect x="27" y="27" width="28" height="6" rx="2" fill="${f}"/><rect x="44" y="32" width="4.5" height="9" rx="1" fill="${f}"/><rect x="51" y="32" width="4" height="6.5" rx="1" fill="${f}"/>`,
};
export const MOTIF_NAMES = Object.keys(MOTIFS);
const MOTIF_WORDS = {
  moon: "moon", lunar: "moon", night: "moon", weather: "moon",
  shell: "shell", shells: "shell", shore: "shell", keeper: "shell", beach: "shell", sand: "shell", crab: "shell", shelly: "shell", tide: "shell",
  cake: "cake", shortcake: "cake", strawberry: "cake", bakery: "cake", bake: "cake", menu: "cake", tart: "cake", birthday: "cake", bun: "cake", bread: "cake",
  clover: "clover", luck: "clover", lucky: "clover", garden: "clover", seed: "clover", plant: "clover",
  mushroom: "mushroom", forest: "mushroom", wood: "mushroom",
  snail: "snail", pip: "snail", slow: "snail",
  lighthouse: "lighthouse", harbour: "lighthouse", harbor: "lighthouse", sea: "lighthouse", ship: "lighthouse",
  kite: "kite", wind: "kite", rainy: "kite", rain: "kite",
  tea: "teacup", teacup: "teacup", cup: "teacup", coffee: "teacup", cafe: "teacup", biscuit: "teacup", recipe: "teacup",
  letter: "envelope", mail: "envelope", post: "envelope", postcard: "envelope", contact: "envelope", email: "envelope", love: "envelope",
  home: "house", house: "house", cottage: "house", listing: "house", listings: "house", villa: "house", flat: "house", rent: "house", grandma: "house", grandmas: "house", lane: "house", street: "house",
  balloon: "balloon", sky: "balloon", travel: "balloon", trip: "balloon", fly: "balloon",
  star: "star", stars: "star", space: "star", wish: "star",
  key: "key", secret: "key", admin: "key", login: "key", password: "key", door: "key",
};

export function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function rng(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function normalizePath(p) {
  let s = p || "/";
  try { s = decodeURIComponent(s); } catch (e) { /* keep raw */ }
  s = s.toLowerCase().replace(/\/{2,}/g, "/").replace(/\s+/g, " ").trim();
  if (s.length > 1) s = s.replace(/\/+$/, "");
  return s || "/";
}

function words(segment) {
  return segment
    .replace(/\.(html?|php\d?|aspx?|jsp|cgi)$/i, "")
    .split(/[-_.+~\s%]+/)
    .filter(Boolean);
}

const titleCase = (w) => w.charAt(0).toUpperCase() + w.slice(1);
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

export function describe(rawPath) {
  const path = normalizePath(rawPath);
  const seed = hash(path);
  const r = rng(seed);
  const segs = path.split("/").filter(Boolean);
  const last = segs.length ? words(segs[segs.length - 1]) : [];
  const prev = segs.length > 1 ? words(segs[segs.length - 2]) : [];
  let name = last.map(titleCase).join(" ");
  if (!/[a-z]/i.test(name)) name = last.length ? "No. " + last.join("") : "Untitled";
  const series = prev.length ? prev.map(titleCase).join(" ") : "Lost & Found";
  const palette = PALETTES[Math.floor(r() * PALETTES.length)];
  // If the address names something Pip can draw, the stamp shows it; otherwise the hash picks.
  const allWords = segs.flatMap(words).map((w) => w.toLowerCase());
  const named = allWords.map((w) => MOTIF_WORDS[w] || MOTIF_WORDS[w.replace(/s$/, "")]).find(Boolean);
  const picked = MOTIF_NAMES[Math.floor(r() * MOTIF_NAMES.length)];
  const motif = named || picked;
  const misprint = ((seed >>> 4) % 16) === 7; // about 1 in 16 addresses
  return {
    path,
    seed,
    serial: seed.toString(16).toUpperCase().padStart(8, "0").slice(0, 4),
    name: clip(name, 17),
    fullName: name,
    series: clip(series, 22),
    palette,
    motif,
    misprint,
  };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let uidCounter = 0;

/**
 * Returns an SVG string for the stamp.
 * opts.gold: "first class" border for regulars. opts.title: accessible title.
 */
export function stampSVG(info, opts = {}) {
  const uid = "st" + (++uidCounter) + info.serial;
  const { bg, fg } = info.palette;
  const W = 120, H = 150;
  let holes = "";
  for (let x = 5; x <= W; x += 10) holes += `<circle cx="${x}" cy="0" r="4.2"/><circle cx="${x}" cy="${H}" r="4.2"/>`;
  for (let y = 5; y <= H; y += 10) holes += `<circle cx="0" cy="${y}" r="4.2"/><circle cx="${W}" cy="${y}" r="4.2"/>`;
  const motif = MOTIFS[info.motif](fg, bg);
  const motifG = info.misprint
    ? `<g transform="translate(30 31) rotate(180 30 30)">${motif}</g>`
    : `<g transform="translate(30 31)">${motif}</g>`;
  const gold = opts.gold;
  const frame = gold
    ? `<rect x="11.5" y="11.5" width="97" height="127" fill="none" stroke="url(#${uid}g)" stroke-width="3"/><rect x="15.5" y="15.5" width="89" height="119" fill="none" stroke="url(#${uid}g)" stroke-width="1"/>`
    : `<rect x="13" y="13" width="94" height="124" fill="none" stroke="${fg}" stroke-width="1.1" opacity=".75"/>`;
  const topLabel = opts.label ? opts.label : gold ? "FIRST CLASS · REGULAR" : info.misprint ? "MISPRINT · RARE" : "SHELL &amp; CO. POST";
  const title = esc(opts.title || `Stamp: ${info.fullName}, ${info.series} series, number ${info.serial}${info.misprint ? ", rare upside-down misprint" : ""}${gold ? ", first-class regular's issue" : ""}`);
  return `<svg class="stamp-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
<defs>
<mask id="${uid}m"><rect width="${W}" height="${H}" fill="#fff"/><g fill="#000">${holes}</g></mask>
${gold ? `<linearGradient id="${uid}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b7862a"/><stop offset=".45" stop-color="#f4d77a"/><stop offset=".6" stop-color="#c79a35"/><stop offset="1" stop-color="#8f6418"/></linearGradient>` : ""}
</defs>
<rect width="${W}" height="${H}" fill="#fffaf0" mask="url(#${uid}m)"/>
<rect x="9" y="9" width="102" height="132" fill="${bg}"/>
${frame}
<text x="60" y="25.5" text-anchor="middle" font-size="6.4" letter-spacing="1.1" fill="${fg}" font-weight="500">${topLabel}</text>
${motifG}
<text class="s-serif" x="60" y="108" text-anchor="middle" font-size="${Math.min(12.5, 160 / Math.max(1, info.name.length)).toFixed(1)}" font-weight="700" fill="${fg}">${esc(info.name)}</text>
<text x="60" y="118.5" text-anchor="middle" font-size="5.6" letter-spacing=".9" fill="${fg}" opacity=".85">${esc(info.series.toUpperCase())}</text>
<text x="17" y="133" font-size="5.6" letter-spacing=".6" fill="${fg}" opacity=".85">No.${info.serial}</text>
<text class="s-serif" x="103" y="134" text-anchor="end" font-size="14" font-weight="700" fill="${fg}">404<tspan font-size="7" dx="1">p</tspan></text>
</svg>`;
}

/** Circular ink postmark with the visitor's local date and time. */
export function postmarkSVG(date = new Date()) {
  const d = date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" }).toUpperCase().replace(/ /g, " ");
  const t = date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `<svg class="postmark" viewBox="0 0 230 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<defs><path id="pmArc" d="M19 56a37 37 0 1 1 74 0 37 37 0 1 1-74 0"/></defs>
<g fill="none" stroke="currentColor"><circle cx="56" cy="56" r="47" stroke-width="2.6"/><circle cx="56" cy="56" r="29" stroke-width="1.6"/>
<path d="M110 30c10-6 20 6 30 0s20-6 30 0 20 6 30 0 16-4 26 0M110 48c10-6 20 6 30 0s20-6 30 0 20 6 30 0 16-4 26 0M110 66c10-6 20 6 30 0s20-6 30 0 20 6 30 0 16-4 26 0M110 84c10-6 20 6 30 0s20-6 30 0 20 6 30 0 16-4 26 0" stroke-width="2.4" stroke-linecap="round"/></g>
<text font-size="8.6" letter-spacing="1.6" fill="currentColor" font-weight="500"><textPath href="#pmArc" textLength="226" lengthAdjust="spacing">SHELL &amp; CO. · LOST &amp; FOUND · BEACH POST ·</textPath></text>
<text x="56" y="54" text-anchor="middle" font-size="9" font-weight="500" fill="currentColor" letter-spacing=".3">${esc(d)}</text>
<text x="56" y="67" text-anchor="middle" font-size="9" fill="currentColor" letter-spacing="1">${esc(t)}</text>
</svg>`;
}

// ---------- Safe storage (works in private windows too) ----------
const KEY = "bnb:v1";
export function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { visits: 0, seen: [], album: [], sound: false, ...v };
  } catch (e) {
    return { visits: 0, seen: [], album: [], sound: false };
  }
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: keep going */ }
}
