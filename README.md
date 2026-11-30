# Little Lost Things Bureau

> A cute, interactive HTTP 404 page. Every missing URL is delivered to a tiny lost-property bureau as a parcel.

Built for the **404 Hackathon** (29-30 Nov 2026) in the **Cute** world.

**Live site:** https://little-lost-things-bureau.vercel.app
**Example broken link:** https://little-lost-things-bureau.vercel.app/lost/umbrella

---

## The idea

Every web page that goes missing is sent to a small Lost & Found Bureau. When a visitor lands on a URL that doesn't exist, a parcel addressed to that URL has just arrived. The visitor can inspect it, meet **Pip**, a little lost red droplet, collect a stamp, and read a funny, kind reason why that page got lost.

The page always says plainly what went wrong (a 404) and offers a way home, whether or not the visitor plays with the parcel.

## Features

- **True HTTP 404** for any missing path, top-level (`/ghost`) or nested (`/deep/lost/page`).
- **Lost-property tag** that shows the visitor's actual requested URL.
- **Inspect parcel:** the flaps open, Pip appears, a handwritten note appears, and a FOUND stamp lands on the tag.
- **A story for every URL.** Each pathname deterministically picks one of 8 reasons for being lost and one of 5 parcel stickers, so the same URL always gets the same story.
- **Stamp book scrapbook:** collect stamps for different missing pages across visits (saved in `localStorage`). An empty-state message, 8 slots, a "+N more" overflow, and a golden **Chief Finder** stamp after 3 unique finds.
- **Send me another parcel:** after inspecting, one button takes the visitor to a new made-up missing URL.
- **A hidden secret:** after opening the parcel, Pip's belly is a button that reveals a hint.
- **Clear escape route:** "Return to the Bureau" and a header "Home" link are visible immediately, without any interaction, and work in a fresh tab with no history.
- **Storefront homepage** (`/`) in the same visual style, with a link to a missing page so the 404 is easy to reach.

## Tech stack

Plain **HTML, CSS and vanilla JavaScript**. No frameworks, no build step, no dependencies. All illustrations (Pip, the parcel, the storefront) are hand-written inline SVG and CSS. No external images, fonts, scripts or audio. Deployed as a static site on **Vercel**.

## Project structure

```text
.
├── index.html    # Homepage: the bureau storefront (HTTP 200)
├── 404.html      # The 404 experience (served with HTTP 404)
├── style.css     # Shared styles for both pages
├── script.js     # 404 interaction, stamp book, per-URL stories
└── README.md
```

## How the real 404 works

Vercel serves a root-level `404.html` with an actual **HTTP 404** status for any URL that doesn't match a file, including nested paths. The project deliberately contains:

- no `vercel.json`,
- no rewrites or redirects,
- no single-page-app catch-all.

Because `404.html` is served from arbitrary depths (for example `/deep/lost/page`), all of its assets and links are **absolute** (`/style.css`, `/script.js`, `/`). Relative paths would break on nested URLs.

## Running locally

```sh
npx serve .
```

Open the printed address (usually `http://localhost:3000`):

- `/` shows the homepage.
- Any missing path, such as `/ghost` or `/deep/lost/page`, shows the 404 page with status 404.

> `python -m http.server` does **not** serve a custom 404 page, so use `npx serve .` to test locally.

## Verifying the 404

```sh
curl -I https://YOUR-SITE.vercel.app/            # expect 200
curl -I https://YOUR-SITE.vercel.app/ghost       # expect 404
curl -I https://YOUR-SITE.vercel.app/a/b/c       # expect 404
```

In the browser: open DevTools, go to the Network tab, filter by **Doc**, visit a missing URL, and confirm the document status is **404**.

## Accessibility

- Semantic structure (`header`, `main`, `footer`, a single `h1`) and a meaningful page title per missing URL.
- Fully keyboard operable: Tab to **Inspect parcel**, then Enter or Space; Pip's belly button appears in the tab order once the parcel is open.
- Visible focus rings and touch targets of at least 44px.
- Revealed content (Pip's note and speech bubble) is announced through polite live regions.
- **Reduced motion** is respected: with `prefers-reduced-motion`, the wobble, flap animation and stamp animation are disabled and the end states appear instantly.
- Responsive from 360px wide upwards, with no horizontal scrolling.
- No sound.

## Safety and privacy

- The requested URL is always rendered with `textContent`, never `innerHTML`.
- `localStorage` is only used for the stamp collection, every access is wrapped in `try/catch`, and the page works fully if storage is unavailable.
- No analytics, trackers or network requests besides the site's own files.

## Credits and disclosure

- **Code and assets:** no third-party libraries, fonts, images or audio. All artwork is hand-written inline SVG and CSS created during the sprint.
- **AI assistance:** Claude (planning, prompt drafting, code review), ChatGPT (concept and design feedback), and GitHub Copilot / Cline with Gemini models (code generation and testing). All generated output was reviewed and tested before use.