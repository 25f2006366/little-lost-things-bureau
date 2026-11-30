# Little Lost Things Bureau

## The story

Every missing web page is delivered to a tiny Lost & Found Bureau. A parcel addressed to the visitor's missing URL has arrived. Inside is Pip, a little lost red droplet mascot.

## Live site

Live URL: `[add deployed URL here]`

## Stack

Plain HTML, CSS, and vanilla JavaScript. No framework, build step, external scripts, images, fonts, or sound.

## Run locally

From this directory, run:

```sh
npx serve .
```

Use the printed local URL to visit `/` and missing paths. `python -m http.server` does not serve a custom 404 page, so it is not suitable for checking this experience.

## Vercel and the real 404

Vercel serves the root `404.html` for unmatched paths on this static site and returns an actual HTTP 404. The root page remains `index.html` with HTTP 200. No `vercel.json`, rewrites, redirects, or SPA fallback are needed or used.

Verify the response status after deployment:

```sh
curl -I https://YOUR-LIVE-URL/ghost
curl -I https://YOUR-LIVE-URL/a/b/c
```

Both missing paths should report `404`; `/` should report `200`. In the browser, check `/ghost` and `/deep/lost/page`; the document request should have status 404 and the stylesheet and script should load from `/style.css` and `/script.js`.

## Accessibility

The pages use semantic landmarks, a single main heading per page, visible keyboard focus, a polite live region for Pip's note, keyboard-operable buttons, and touch targets at least 44px. The layout is responsive, and reduced-motion preferences disable the parcel wobble, lid transition, and stamp animation.

## Credits

No third-party code is used. All art is hand-written SVG/CSS. AI-tool disclosure: `[add disclosure here]`. The mascot idea was inspired by the team's earlier project RaktCo; no code, art, or data from that project was reused.
