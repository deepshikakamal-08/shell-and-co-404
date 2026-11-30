// Shell & Co. — messages in bottles (the guestbook of the lost).
// Notes are made from fixed word tiles, so every note is kind by design.
// If the database isn't connected, the section simply stays hidden.
import { play } from "/assets/site.js?v=5";

export const TEMPLATES = [
  "Don’t panic — try {w}.",
  "I came looking for {w}.",
  "{w} is just around the corner.",
  "Say hello to {w} for me.",
  "The tide brought me {w}.",
  "Lost, but I found {w}.",
  "Next time, bring {w}.",
  "Ask Shelly about {w}.",
];
export const WORDS = [
  "the listings", "the home page", "Shelly", "a bigger shell", "the stamp album", "a warm cup of tea",
  "the moon", "a very polite seagull", "my way home", "Coral Cottage", "nothing at all", "a lucky stamp",
];
const fill = (t, w) => {
  const word = WORDS[w] ?? "";
  const s = TEMPLATES[t].replace("{w}", word);
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);

function ago(ms) {
  const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return `${d} day${d === 1 ? "" : "s"} ago`;
}

const BOTTLE = `<svg viewBox="0 0 40 60" aria-hidden="true" focusable="false"><rect x="15" y="2" width="10" height="8" rx="2" fill="#c98a5a" stroke="#3a2427" stroke-width="2.5"/><path d="M16 10h8v6c7 3 10 8 10 15v20c0 4-3 7-7 7H13c-4 0-7-3-7-7V31c0-7 3-12 10-15z" fill="#a8d8c8" fill-opacity=".9" stroke="#3a2427" stroke-width="2.8" stroke-linejoin="round"/><rect x="11" y="30" width="18" height="18" rx="1.5" fill="#fffaf0" stroke="#3a2427" stroke-width="1.8" transform="rotate(6 20 39)"/><path d="M14 36h11M14 40h8M14 44h10" stroke="#c93a54" stroke-width="1.6" stroke-linecap="round" transform="rotate(6 20 39)"/></svg>`;

function render(notes, total) {
  const list = $("#bottle-list");
  $("#bottle-count").textContent = total ? `${total} bottle${total === 1 ? "" : "s"} thrown so far` : "be the first";
  list.innerHTML = notes.length
    ? notes.map((n, i) => `<li style="--i:${i}"><span class="b-bottle">${BOTTLE}</span><span class="b-note"><span class="b-text">“${fill(n.t, n.w)}”</span><small>a lost visitor · ${ago(n.at)}</small></span></li>`).join("")
    : `<li class="b-empty">No bottles yet. The shore is waiting for yours.</li>`;
}

export async function initGuestbook() {
  const section = $("#bottles");
  if (!section) return;
  let data;
  try {
    const r = await fetch("/api/guestbook", { headers: { Accept: "application/json" } });
    if (!r.ok) return;
    data = await r.json();
    if (!data.enabled) return; // database not connected: keep the section hidden
  } catch (e) { return; }

  const bt = $("#bt"), bw = $("#bw"), preview = $("#bottle-preview"), status = $("#bottle-status"), form = $("#bottle-form");
  bt.innerHTML = TEMPLATES.map((t, i) => `<option value="${i}">${t.replace("{w}", "…")}</option>`).join("");
  bw.innerHTML = WORDS.map((w, i) => `<option value="${i}">${w}</option>`).join("");
  bt.value = String(Math.floor(Math.random() * TEMPLATES.length));
  bw.value = String(Math.floor(Math.random() * WORDS.length));
  const update = () => { preview.textContent = `“${fill(+bt.value, +bw.value)}”`; };
  bt.addEventListener("change", update); bw.addEventListener("change", update); update();
  let notes = data.notes || [], total = data.total || 0;
  render(notes, total);
  section.hidden = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    const note = { t: +bt.value, w: +bw.value };
    status.textContent = "Corking the bottle…";
    try {
      const r = await fetch("/api/guestbook", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(note) });
      const body = await r.json().catch(() => ({}));
      if (!r.ok || !body.ok) { status.textContent = body.error || "The bottle didn’t make it. Please try again."; btn.disabled = false; return; }
      play("peel");
      if (!reduceMotion) {
        const fly = document.createElement("span");
        fly.className = "b-fly"; fly.innerHTML = BOTTLE;
        const a = btn.getBoundingClientRect(), b = $("#bottle-list").getBoundingClientRect();
        Object.assign(fly.style, { left: a.left + a.width / 2 - 16 + "px", top: a.top - 30 + "px" });
        fly.style.setProperty("--dx", (b.left + 30 - (a.left + a.width / 2)) + "px");
        fly.style.setProperty("--dy", (b.top + 10 - a.top) + "px");
        document.body.appendChild(fly);
        await new Promise((res) => setTimeout(res, 900));
        fly.remove();
      }
      play("bell");
      notes = [{ ...note, at: Date.now() }, ...notes].slice(0, 12);
      total = body.total || total + 1;
      render(notes, total);
      $("#bottle-list li")?.classList.add("is-new");
      status.textContent = "Thrown! The next lost visitor will find your note.";
      setTimeout(() => { btn.disabled = false; }, 1500);
    } catch (err) {
      status.textContent = "The bottle didn’t make it. Please try again.";
      btn.disabled = false;
    }
  });
}
