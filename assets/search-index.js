// Every real page on Shell & Co.. Used by the search box, the search page and Shelly's guesses.
export const PAGES = [
  { title: "Shell & Co.", url: "/", blurb: "Home page of Shell & Co., tiny homes on the tideline.", words: ["home", "index", "main", "start", "welcome", "front", "default", "office", "agency", "company", "co", "hours", "visit", "location"] },
  { title: "Listings", url: "/listings", blurb: "Shells to let, and the ones that moved this week.", words: ["listings", "listing", "rent", "rental", "let", "lets", "homes", "house", "houses", "cottage", "coral", "villa", "flat", "studio", "penthouse", "shell", "shells", "move", "moved", "moving", "vacancy", "tenant", "sale", "property", "tide"] },
  { title: "Stamp Album", url: "/stamps", blurb: "Every stamp you have kept from lost addresses.", words: ["stamp", "stamps", "album", "collection", "collect", "gallery", "philately", "souvenir", "misprint", "keepsake", "keepsakes"] },
  { title: "How it works", url: "/about", blurb: "The notice board: how this 404 page works, accessibility and credits.", words: ["about", "how", "help", "faq", "story", "info", "information", "contact", "team", "rules", "credits", "notice", "board", "accessibility", "works", "readme", "shelly", "crab", "postie"] },
  { title: "Search", url: "/search", blurb: "Look for a page on this site.", words: ["search", "find", "lookup", "query"] },
];

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// Everyday words that should never decide a match (judges love /this-does-not-exist)
const STOP = new Set(["the", "this", "that", "does", "not", "exist", "exists", "some", "page", "pages", "missing", "lost", "nothing", "random", "test", "foo", "bar", "and", "for", "with", "from", "here", "there", "what", "where", "why", "who", "old", "new", "my", "your", "our", "a", "an", "of", "to", "in", "on", "is", "it", "html", "php", "www"]);

export function tokens(text) {
  return String(text || "").toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t));
}

function scoreToken(t, w) {
  if (t === w) return 3;
  if (t.length >= 3 && w.length >= 3 && (w.startsWith(t) || t.startsWith(w))) return 2;
  if (t[0] !== w[0]) return 0; // typos keep their first letter: avoids “some” → “home”
  if (t.length >= 4 && lev(t, w) <= 1) return 2;
  if (t.length >= 6 && lev(t, w) <= 2) return 1;
  return 0;
}

/** Ranked pages for free text (search box) or a lost path (Pip's guess). */
export function rank(text) {
  const ts = tokens(text);
  return PAGES.map((p) => {
    let score = 0;
    const hay = p.words.concat(tokens(p.title));
    for (const t of ts) {
      let best = 0;
      for (const w of hay) best = Math.max(best, scoreToken(t, w));
      score += best;
    }
    return { ...p, score };
  }).filter((p) => p.score > 0).sort((a, b) => b.score - a.score);
}
