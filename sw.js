// Shell & Co. — offline copy (side quest: "Works offline").
// Network first, always: online visits behave exactly as without this file
// (the 404 page keeps its real HTTP 404 status). Only when the network is gone
// does Shelly hand out the copies kept here.
const CACHE = "shell-co-v4";
const PAGES = ["/", "/listings", "/stamps", "/about", "/search"];
const ASSETS = [
  "/assets/site.css?v=5", "/assets/post.css?v=5", "/assets/pages.css?v=5",
  "/assets/site.js?v=5", "/assets/post.js?v=5", "/assets/stamp.js?v=5", "/assets/art.js?v=5", "/assets/search-index.js?v=5", "/assets/guestbook.js?v=5",
  "/assets/fonts/lora.woff", "/assets/fonts/lora-italic.woff", "/assets/fonts/poppins-500.woff",
  "/favicon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PAGES.concat(ASSETS));
    // The 404 page is served with status 404, which addAll refuses, so keep it by hand.
    const res = await fetch("/404.html", { cache: "no-store" });
    await cache.put("/404.html", new Response(await res.text(), { headers: { "Content-Type": "text/html; charset=utf-8" } }));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    } catch (e) {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === "navigate") return (await caches.match("/404.html")) || Response.error();
      return Response.error();
    }
  })());
});
