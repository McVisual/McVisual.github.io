# Jimmy Yoon Portfolio

Jimmy's resume as a phone-style feed: visitors scroll (or swipe) through posts the way they would on TikTok or Instagram Reels. On a desktop the feed sits inside an iPhone frame; on a phone it fills the screen.

## Tech

- Vite, React, TypeScript
- Plain CSS (`src/index.css`): CSS scroll snap, container query units, keyframe animations
- Lucide React icons

## Content

All copy lives in `src/content.ts`, one entry per post, along with each post's colors and music settings. Every fact comes from the resume PDF in `public/assets/` (Jimmy_Yoon_Resume.pdf) or his public GitHub repos. Keep it that way: no invented employers, dates or results.

## Interactions

- Scroll, swipe, arrow keys, PageUp/PageDown or j/k to move between posts; Home/End jump to the first and last
- Double-tap or double-click a post to like it
- Notes (speech bubble) opens the full resume bullets for that post
- Share copies a deep link such as `https://mcvisual.github.io/#nationwide`
- Click and drag with a mouse to swipe between posts and carousel cards
- Tap for sound plays a short original loop for each post, synthesized in the browser (`src/music.ts`, no audio files)
- Respects `prefers-reduced-motion`

## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build
```

Then copy `dist/index.html`, `dist/favicon.svg` and `dist/assets/*` to the repository root (remove the old hashed `assets/index-*` and `assets/jimmy-*` files), keep `.nojekyll`, and push to `master`.

`art/` holds the original papercraft artwork from the previous version; it is not deployed.
