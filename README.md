# Shell & Co. — the lost & found on the shore

> **Theme:** Cute · *The Pocket Post Office* — haX.baby 404 Hackathon 2026 · Team **Zero Downtime**

**Live site:** https://shell-and-co-404.vercel.app
**The broken URL to try:** https://shell-and-co-404.vercel.app/listings/coral-cottage

Shell & Co. is an invented seaside letting agency for hermit crabs. On this beach, pages live in shells, and like hermit crabs they sometimes **move house**. Follow a link to a page that has moved and you’ll find its empty shell with a “No. 404 — moved out” sign. **Shelly**, the hermit-crab beach postie, meets you there. She has your visit as a returned letter. You can turn it over to read her forwarding note, keep the stamp that only that lost address prints, and help her deliver the letter to a real page, which is how you get home.

![Shell & Co. 404 page](docs/screenshot.jpg)

---

## The story

Hermit crabs outgrow their shells and move into new ones, and the old shells are left empty on the sand. That is exactly what a broken link is: an address where something used to live.

So the agency’s 404 page is the shore itself. The visitor arrives at an empty shell, and Shelly (who has moved house eleven times herself, so she understands) helps with one delivery:
1. She stamps the letter **Return to sender — moved house, not known here**.
2. She writes a **forwarding note** on the back.
3. The visitor drops the letter into one of the shells on the shore. Every shell is a real page.

## A two-minute tour for judges

| Try this | What happens |
|---|---|
| `/listings/coral-cottage` | The page really did move: Coral Cottage was let and its tenant moved into a bigger shell. Shelly forwards you to **Moved this week** on Listings, both in her note and with a glowing shell. |
| Any invented address, for example `/beach/secret-cove` | A 3D beach scene builds in: the old shell drops in, the sign pops up and Shelly scuttles in with your letter. The scene tilts to follow your mouse. |
| A second invented address | A **different stamp** (ink, picture, name, serial number) and a different forwarding note. The same address always gives the same stamp. |
| **Turn it over** | The letter flips over in 3D. On the back is Shelly’s note, written from the words in the URL, with a reason the page moved and where to go. |
| `/weather/moon`, `/beach/shells`, `/secret` | If the address names something Shelly can draw (moon, shell, house, key, kite, tea and others), that picture is on the stamp. |
| `/admin`, `/shelly`, `/404`, `/secret` | Shelly has a special reply for each one. |
| A typo such as `/listngs` | **Shelly’s guess** finds the closest real page. |
| Your 3rd lost address | You become a **Regular**, and that stamp is printed first class with a gold border. About 1 address in 16 prints a **rare misprint**, with its picture upside down. |
| After 7 pm, your local time | **Night tide:** the beach turns to dusk, with stars and a moon. |
| Drag the letter onto a shell | The letter flies in, the shell spins, and you go to that page. With a keyboard, **Tab** to a shell and press **Enter**. |
| Keep / Download / Copy | Keep the stamp in your album (it flies to the header), save it as a PNG, or share the lost link. |
| Beachcombing | Four things on the beach are clickable: the sign, the seagulls, a clam and a hole in the sand (press **F** to jump to the next). Each has a tiny story; find all four for the golden **Keeper of the Shore** stamp. |
| Look at the sand | The address you typed is written in the sand — and the tide keeps washing it away. |
| Click Shelly five times | She hides in her shell. |
| Sound (in the header) | Paper, stamp thud, shell taps and a bell, all made in the browser. **Off by default.** |

## How it meets the brief

- **Served for every route that doesn’t exist.** Vercel serves the static `404.html` for any unknown path, at any depth.
- **A real HTTP 404.** It is not a single-page-app rewrite, so the document response is `404` on a direct request and on reload, never a `200` in a costume. Check it with:
  ```bash
  curl -I https://shell-and-co-404.vercel.app/any/nested/nonsense   # → HTTP/2 404
  ```
- **Real routes and assets still work.** `/`, `/listings`, `/stamps`, `/about`, `/search` and `/assets/*` return 200. Clean URLs come from `vercel.json`.
- **A way home, back or to search.** “Back to Shell & Co.”, “Go back” and a search box come before the game. They are plain links and a plain form, so they work without JavaScript.
- **Home works with no history.** If the visitor opened the link directly or in a fresh tab, “Go back” takes them to the home page instead of a blank tab, and the page says so.
- **What went wrong, in human words.** The page starts with “404 · This shell is empty”, then the exact address the visitor tried, then the likely reasons. A visitor who skips the whole game still knows what happened and where to go.

- **Side quests (all six):** messages in bottles — a guestbook of the lost built from word tiles, so it’s kind by design (`api/guestbook.js`, Upstash Redis); a suggested next step; sound with a mute; works offline (network-first `sw.js`); secrets (`/admin`, `/shelly`, `/secret`); and the message in English, हिन्दी and தமிழ்.
- **Keyboard shortcuts** are listed on the page: `H` home, `B` back, `G` suggested page, `/` search, `T` turn the letter, `K` keep the stamp, `F` beachcomb, `1`–`5` deliver to a shell.

## Under the hood

- **No framework, no build step, no dependencies.** Plain HTML, CSS and ES modules. The 404 page transfers about 200 KB in total.
- **3D motion is pure CSS.** The diorama is made of layers in `preserve-3d` at different `translateZ` depths, tilted by the pointer. The letter flip uses `backface-visibility`. The entrance sequence is choreographed with CSS keyframes, and the drag uses Pointer Events.
- **Deterministic stamps** (`assets/stamp.js`):
  1. The path is hashed with FNV-1a.
  2. The hash seeds a small random-number generator, which picks 1 of 8 inks and 1 of 14 hand-drawn SVG pictures.
  3. If a word in the URL names a picture (about 80 keywords), that picture is used.
  4. The words in the URL name the stamp.
  5. `seed % 16` decides whether it is a misprint.
- **Shelly’s guess and search** (`assets/search-index.js`): keyword matching with prefixes and Levenshtein typo tolerance.
- **Memory** (visit count, stamp album) is kept in `localStorage`, with safe fallbacks. Nothing leaves the browser.
- **Sound** is synthesised with the Web Audio API and only starts after the visitor switches it on.
- **Fonts:** Lora and Poppins, self-hosted and subset. There are no third-party requests, no trackers and no cookies.

### Accessibility

- Everything works by keyboard. Dragging is optional, because every shell is a link.
- The hidden side of the letter is `inert`, so Tab and screen readers skip it.
- Shelly’s lines are announced through an `aria-live` region. Decorative art is `aria-hidden`, and stamps have full text descriptions.
- `prefers-reduced-motion` turns off the entrance, tilt, scuttle, typing and flying. Everything appears at once.
- Text meets WCAG AA contrast. Focus is shown with a visible dashed outline, and there is a skip link. The layout works from 320 px phones up.

## Run it locally

```bash
git clone https://github.com/deepshikakamal-08/shell-and-co-404.git
cd shell-and-co-404
npx serve .
# open http://localhost:3000/listings/coral-cottage
```

`serve` behaves like Vercel: it uses clean URLs and answers unknown paths with `404.html` and status 404.

## Deploy (Vercel)

Import the repo. Choose framework preset **Other**, leave the build command empty, and use the root as the output directory. Vercel serves `404.html` with status 404 for every unknown route.

**Guestbook (optional):** in the Vercel project, open **Storage**, create a free **Upstash for Redis** database and connect it to the project, then redeploy. The function reads `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`). Without a database, the bottle section stays hidden and everything else works. `npx serve` runs the site locally but not the guestbook function.

## Project structure

```
404.html             the lost & found on the shore (the 404 page)
index.html           Shell & Co. (home)
listings.html        shells to let (Moved this week is where Coral Cottage went)
stamps.html          your stamp album
about.html           notice board: story, rules, accessibility, credits
search.html          site search (also the no-JavaScript target of the 404 search box)
assets/
  site.css           shared design system (paper, buttons, stamps, bubbles)
  post.css           404 page: diorama, letter flip, shore
  pages.css          other pages
  post.js            404 behaviour: scene, Shelly, letter, keep, deliver
  art.js             hand-drawn SVG: Shelly, shells, the old shell, sign
  stamp.js           stamp generator, postmark, safe storage
  site.js            sound engine, sound toggle, album counter
  search-index.js    real pages + fuzzy matching
  fonts/             Lora + Poppins (SIL OFL 1.1)
vercel.json          clean URLs + headers
sw.js                offline copy (network-first service worker)
api/guestbook.js     messages in bottles: Vercel function + Upstash Redis
assets/guestbook.js  the bottle form and the notes on the shore
docs/worklog.md      who did what, and which tools helped
```

## AI tools we used

- **Claude (Anthropic)** was our design and build partner. It:
  - compared themes and concepts against the rubric;
  - wrote most of the HTML, CSS and JavaScript and the SVG illustrations (Shelly, the shells, the stamps);
  - drafted the copy;
  - ran automated browser tests: 404 status, keyboard order, reduced motion, phone layout, slow network and console errors.
- **Team Zero Downtime** chose the theme, the concept and the direction (3D motion and the first impression), reviewed and edited the result, deployed it, and tested it on our own devices.

The full record is in [`docs/worklog.md`](docs/worklog.md). No AI-generated images are used: every illustration is SVG code in this repository.

## Credits

- Fonts: [Lora](https://github.com/cyrealtype/Lora-Cyrillic) and [Poppins](https://github.com/itfoundry/Poppins), SIL Open Font License 1.1 (see `assets/fonts/OFL.txt`).
- Shell & Co., its listings and Shelly are invented for this project.
- Code is under the MIT License.
