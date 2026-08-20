# MaJit — Frontend

React + Vite frontend for the MaJit compatibility platform. Talks to the FastAPI backend over REST.

## Setup

```bash
npm install
cp .env.example .env   # set VITE_API_URL to your running backend
npm run dev
```

## Build

```bash
npm run build   # outputs to dist/
npm run preview # serve the production build locally
```

## Deploy

Vercel: point it at this folder, it picks up `vercel.json` for SPA routing automatically. Set `VITE_API_URL` in the Vercel project's environment variables to your deployed Render backend URL.

## How identity works (no login on the backend)

The backend has no auth system — `/api/users` just lists the imported dataset. The Discover flow's "who are you hoping to connect with" step (from the design) does double duty as identity selection:

1. Pick a gender (Step 1)
2. Pick which imported profile is "you" from a searchable list (Step 2 — this list-picker isn't in the original mockups; I added it because there's no other way to establish "who's asking" without a login system)
3. That profile's id drives every `/api/recommendations` and `/api/matches` call from then on, and is what "My Profile" in the navbar points to

This choice is persisted in `localStorage` via Zustand (`store/useStore.js`) so refreshing doesn't reset it.

## Pages → routes

| Route | Page | Mockup |
|---|---|---|
| `/` | Home | Image 1 |
| `/discover` | Discover (gender → identity → browse) | Image 5 (step 1) |
| `/match/:candidateId` | Match reveal | Image 4 |
| `/profile/:userId` | Profile (view or edit-your-own) | Image 2 |
| `/analytics` | Analytics dashboard | Image 3 |

## Design system

Tokens live in `src/styles/variables.css` — deep navy-plum background, a single magenta-to-violet accent gradient, Outfit for display type, Manrope for body. The recurring visual signature (glow + orbit rings + drifting sparkles) is `components/layout/Background/Background.jsx`, reused on every page at lower intensity than the hero.

Avatars are procedurally-drawn SVG silhouettes (`components/cards/UserCard/Avatar.jsx`), not stock photography — keeps the app from implying real photos of the imported (consented, but not photographed) dataset.

## What's deliberately NOT shown to the user

Per the backend's product spec, `MatchCard` (the Discover browsing card) never renders a compatibility score or explanation — only ranked order does that work. The `/api/recommendations/explanations/:id` endpoint exists on the backend but nothing in this frontend calls it.

## Verified before delivery

- `npm run build` — clean production build, code-split so the Analytics route (Recharts + React Flow) doesn't bloat the main bundle
- `npx oxlint src` — 0 errors (4 informational warnings about the standard fetch-in-useEffect pattern, expected and safe)
- All relative imports resolve to real files
- Not yet verified: a live round-trip against a running backend — I don't have your Neon/Render instance reachable from here. Run `npm run dev` with `VITE_API_URL` pointed at a live backend and click through Discover → Match → Profile → Analytics before considering this done end-to-end.

## Still open (steps 9–10 from your dev order)

- Mobile responsiveness has been built in throughout (every page has a `@media` breakpoint), but I haven't tested on an actual device/emulator — worth a manual pass.
- Deployment itself (pushing to Vercel, wiring the env var) is on you — `vercel.json` is ready but I can't deploy from this environment.
