# MaJit — Frontend (v2, production redesign)

React + Vite frontend for the MaJit compatibility platform.

## Setup

```bash
npm install
cp .env.example .env   # set VITE_API_URL to your running backend
npm run dev
```

## Build / verify

```bash
npm run build     # production build — currently clean, no size warnings
npx oxlint src     # project's linter — 0 errors
npm run preview    # serve the production build locally
```

## What changed in this pass

This was a full production-polish rework across every page, per an explicit brief. Highlights:

- **Discover**: full-page gender-first flow replaced with a compact `OnboardingModal` stepper. Dynamic "N profiles available" from a real DB count. Search + filters (age/city/interest/skill) + sort (compatibility/name/age), client-side over a ranked candidate set fetched once (see limitation below), with `IntersectionObserver`-driven infinite scroll. Every card shows a real compatibility percentage.
- **Match**: now the hero experience — animated `CompatibilityRing` gauge, per-factor `FactorBreakdown` bars (age/education/interests/skills/location/personality), 3–5 real reasons from the backend, "Next match" chained through the same ranked list.
- **Profile**: richer stat row, skill/interest chips, and a "Why this profile matches you" panel (see note below on what this replaced).
- **Home**: real live stats (`useAnalytics`/`useUserCount`), 3-step explainer, CTA into Discover.
- **Analytics**: KPI row (users, gender split, matches, avg. compatibility, cities), tabbed interests/cities chart, zoomable/pannable network graph (React Flow's built-in controls).
- **Navbar**: active-route indicator, session indicator (avatar + name once a profile is picked), mobile hamburger menu.
- **New Admin page** (`/admin`): table/card toggle, search/filter/sort, edit (`PUT`), delete with `ConfirmDialog`, CSV/XLSX import with real progress (received/inserted/updated/duplicates), duplicate-file rejection, DB total vs. filtered count.
- **Cross-cutting**: `Toast` notifications, `RequestState` (a failed request can never render as "no results" — loading/error/empty are separate branches everywhere), `Skeleton` loaders, retry-with-backoff on GETs (`withRetry` in `services/api.js`), consistent `PageTransition` between routes.

## Product decisions made without asking — flagged here

1. **Compatibility score shown on Discover cards.** The backend's original spec deliberately hid this ("keep users curious"). This brief explicitly asked for a "compatibility preview," so I reversed that — using the previously-unused `/api/recommendations/explanations` endpoint. Worth knowing this endpoint has no auth gate on the backend; fine for a prototype, not for production traffic.

2. **"Personality/education sections" on Profile → became "Why this profile matches you."** The public `UserOut` schema deliberately never exposes raw personality-trait vectors or academic percentages (privacy-by-design in the original backend spec) — only aggregate per-factor *scores* are available via the explanations endpoint. Rather than add new public fields exposing that raw data, I built the section from the real aggregate scores instead. If you actually want raw trait/education data shown, that's a backend schema change, not a frontend one.

3. **True pagination exists for `/api/users/search` and `/api/admin/users` (real server-side offset + total count — I fixed a real bug here, see backend notes) but NOT for `/api/recommendations`.** The recommendation engine only supports `limit`. So Discover's "infinite scroll" fetches a generous batch once (up to 300 ranked candidates) and paginates/filters/sorts that client-side. This is honest about what it is — not real server pagination for the ranked list — and is called out in code comments in `hooks/useMatches.js`. If your dataset regularly exceeds ~300 opposite-gender candidates per user, this needs a real backend endpoint (offset + filter + sort on `/api/recommendations`) as follow-up work.

4. **Admin has no authentication.** Neither does the backend, at all. `/api/admin/*` is unprotected — it exposes phone numbers and allows destructive writes to anyone who can reach the API. This is fine for local development; it must not be deployed publicly without an auth layer added to the backend first.

## Verified before delivery

- `npm run build` — clean, zero warnings (fixed a real bundling bug: `StatCard` was importing Recharts unconditionally and got pulled into the non-lazy `Home` page, ballooning the main bundle to 731KB for an unused sparkline feature — removed the dead feature, bundle dropped back to 444KB)
- `npx oxlint src` — 0 errors (7 informational warnings, same standard fetch-in-effect pattern as before, plus one fast-refresh advisory on `Toast.jsx` — none are bugs)
- All relative imports resolve to real files, no dead references to renamed/removed components
- Production build serves and all routes (including lazy-loaded `/analytics` and `/admin`) return 200 via `vite preview`
- **Not verified**: an actual click-through against a live backend — still don't have your Neon/Render instance reachable from this environment. This build depends on new backend endpoints (`/api/users/count`, paginated `/api/users/search`, all of `/api/admin/*`) — deploy the updated backend first, then walk through Discover → Match → Profile → Admin once before calling this done end-to-end.

## Still open

- Backend `/api/recommendations` doesn't support offset/filter/sort — see decision #3 above.
- No auth anywhere — see decision #4. This is the biggest gap between "looks production-ready" and "is production-ready."
- Mobile responsiveness is built into every page's CSS but untested on a real device/emulator.
