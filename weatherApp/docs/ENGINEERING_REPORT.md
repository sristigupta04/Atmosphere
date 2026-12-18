# Engineering Report — Atmos Weather Platform

## 1. Original project assessment

The source project was a single-page React 19 + Vite JavaScript app styled with Tailwind CSS v4.

What worked:

- Live Open-Meteo data for the current location: current, hourly and 7-day daily values, plus search and geolocation.
- Location search via Open-Meteo geocoding and a reverse-geocoded device location.
- A distinctive visual style (Manrope + DM Mono, large temperature type, light/dark switch) and unit persistence in localStorage.
- A hash-free one-page layout with sections: hero, hourly, 7-day table, details, charts, map embed.

Weaknesses found:

- **Structure:** `App.jsx` was ~470 lines and owned fetching, units, theme, modals and layout. Components took whole `weather` objects and each defined its own copy of weather-code mapping.
- **Duplicated logic:** weather-code → label/icon mapping appeared in at least four components; time formatting was repeated.
- **Dependencies:** MUI, Emotion, styled-components, Roboto and icons were installed but not used. React Query was configured but never used. `server/` contained only an empty `index.js`.
- **Type safety:** no TypeScript in `src`, so API response shapes were unchecked.
- **Data layer:** plain `fetch` without timeout, abort or retry; module-level cache only; temperature unit was sent to the API, so switching units refetched everything.
- **Missing product features:** no routing, no air quality, no history/archive, no radar animation, no favorites/compare, no calendar, no settings page, no persistence of locations.
- **Resilience and accessibility:** no error boundaries for the map embed, no stale-data indicator, limited labels and keyboard handling, charts were hand-built without accessible summaries.
- **Dev tooling:** no typecheck, tests or CI. `index.html` still had the Vite title and the old `dist/` build was stale.

## 2. Architecture changes

- **Migrated to TypeScript (strict)** with the `@/` path alias. All components, services, stores and types are typed.
- **Multi-page app** using React Router 7: Overview, Hourly, 16-Day, Radar & Maps, Air Quality, Analytics, Calendar, Locations, Alerts, Settings and 404. Non-home routes are lazy-loaded.
- **Provider-independent data layer:**
  - `services/http.ts` — shared client with timeout, abort support, one retry for transient network/5xx/429 errors and consistent error messages.
  - `services/weather.ts` — typed adapters that normalise Open-Meteo columnar arrays into `WeatherData`, `AirQualityData`, `HistoryData` and `RadarData` objects.
  - `services/geo.ts` — place search, reverse geocoding and `"lat, lon"` coordinate parsing.
- **Server state** with TanStack Query keys per coordinate and per resource; stale times per data type; refetch on reconnect; cached data kept when a refresh fails.
- **Client state** with two persisted Zustand stores: settings and locations (active place, favorites, recent).
- **Metric-first fetching:** data is always requested in °C, km/h and mm; unit changes happen at render time, so switching units is instant and does not refetch.
- **Feature folders** (`src/features/<page>`) keep pages thin and share UI, weather and chart components.
- **Design system** in `src/index.css`: CSS variables for dark and light themes, spacing/radius/shadow tokens, and reusable classes (`card`, `btn`, `chip`, `field`, `skeleton`). Theme is applied through `data-theme` on `<html>`.

## 3. Technologies used and reasons

| Technology | Reason |
| --- | --- |
| React 19, TypeScript 7, Vite 7 | Existing foundation; strict types catch shape errors; fast builds. |
| Tailwind CSS v4 + CSS tokens | Consistent tokens and themes with no CSS-in-JS runtime. |
| TanStack Query 5 | Caching, dedup, retries, stale handling that the old app lacked. |
| Zustand 5 (persist) | Minimal typed stores for settings and locations. |
| React Router 7 | Real pages, deep links and code splitting. |
| Three.js + React Three Fiber | GPU weather scene with full control and resource disposal. `drei` was removed after a custom star field replaced it (smaller bundle). |
| Recharts | Responsive charts with accessible text alternatives around them. |
| Leaflet + React Leaflet | Pan/zoom map with RainViewer tiles. Windy embed adds wind, cloud and temperature layers without an API key. |
| Framer Motion | Subtle page/panel transitions, disabled with reduced motion. |
| Lucide React | Existing icon set, tree-shaken. |
| Vitest + Testing Library | Fast unit and component tests. |

Removed: `@mui/material`, `@mui/icons-material`, `@mui/styled-engine-sc`, `@emotion/react`, `@emotion/styled`, `styled-components`, `@fontsource/roboto`, `@react-three/drei` (unused or replaced).

## 4. New features

- 3D weather environment per condition: sun, moon, stars, drifting clouds, rain and snow particles, lightning, fog, day/night/sunrise/sunset skies.
- Air quality page and home summary with AQI categories, pollutants, advice and trend chart.
- Analytics page with 30-day archive history, summary statistics, daily log and forecast trend.
- Radar page with playable RainViewer timeline, frame slider, legend and Windy wind/cloud/temperature layers.
- Weather calendar with forecast cells and daily plan.
- Locations page: search, device location, favorites with weather, compare table, recent searches.
- Alerts page with honest status and forecast highlights.
- Settings page: theme, units, time format, motion, data reset, data-source list.
- Offline/stale/error handling with retry and last-data retention.
- Accessibility: skip link, semantic landmarks, labelled controls, `aria-*` states, visible focus, keyboard support in search, reduced-motion support, touch targets of 40px+.

## 5. Redesigned pages

All old sections were rebuilt and reorganized:

- **Overview** replaces the long single page: hero with 3D scene, highlights grid (9 metrics), 12-hour strip, daylight card, air summary, 7-day preview.
- **Hourly** replaces the card strip with a 3-tab chart and 48-hour table plus quick facts.
- **16-Day Forecast** replaces the 7-day table and adds expandable details.
- **Detail cards** (trends, history, climate info, map embed) became focused pages: Analytics, Radar & Maps, Calendar.

## 6. Backend implementation

No backend was added. All data providers are public, keyless and support browser requests (CORS). A backend would mainly add a proxy and cache for data that Open-Meteo already serves with its own CDN and rate limits. The empty `server/` scaffold was removed.

If a backend is needed later (official alerts, notification delivery, accounts, shared cache), the clean path is a small Node/TypeScript service exposing the same contracts as `src/services/*`, with Redis caching and rate limiting, and the frontend switching base URLs through environment variables.

## 7. Database implementation

No database is used. User preferences and locations are small and device-specific, so `localStorage` through Zustand persist is enough. A database becomes justified only with accounts or alert subscriptions (tables: users, saved locations, notification preferences, alert history).

## 8. Testing results

Executed with `npm test` (Vitest, jsdom):

- `src/lib/units.test.ts` — 17 tests: unit conversion, wind/visibility/pressure formatting, compass, UV, weather codes, AQI categories, time formatting, daylight progress, coordinate parsing, forecast helpers.
- `src/store/stores.test.ts` — 3 tests: active place, recent dedupe, favorite toggle, settings updates.
- `src/components/ui/Controls.test.tsx` — 3 tests: segmented control, switch, error state retry.

**Result: 3 files, 23 tests passed.**

Manual browser checks (local Chromium, real API responses):

- Home loaded with live Patna data and the 3D night scene (stars, moon); a daytime location showed the sun scene.
- Hourly chart rendered 48 hours; all 48 rows present.
- Daily showed 16 days; expanding a day worked (`aria-expanded`).
- Air Quality, Analytics (2 charts), Calendar, Locations, Alerts and Settings rendered with no error alerts or console errors.
- Radar loaded Leaflet, OSM tiles, RainViewer frames (12 frames) and the timeline.
- Location search returned live geocoding options; choosing one updated the active place, persisted it and reloaded weather for the new place.
- Mobile viewport 390×844: no horizontal overflow, sidebar hidden, bottom navigation present.
- Not automated: Playwright end-to-end suite and Lighthouse runs (see remaining tasks).

## 9. Performance measurements

Measured from the production build (Vite output, minified / gzip):

| Chunk | Size | Gzip | Loaded |
| --- | --- | --- | --- |
| index (app, React, router, motion, query) | 483.75 kB | 157.41 kB | on first paint |
| charts (Recharts) | 490.10 kB | 139.39 kB | lazy, on chart pages |
| three (Three.js + Fiber) | 945.12 kB | 254.51 kB | lazy, only when 3D scene loads |
| maps (Leaflet) | 154.15 kB | 45.03 kB | lazy, radar page only |
| WeatherScene | 5.79 kB | 2.12 kB | lazy |
| CSS | 52.03 kB | 9.88 kB | on first paint |

Design decisions for speed: route-level code splitting, charts/maps/3D kept out of the initial bundle, DPR capped, particle counts reduced on narrow screens, scene paused when motion is off, charts rendered without animation, debounced search, unit switch without refetch.

Not measured: Lighthouse scores, LCP, INP and CLS on real hardware. These should be measured before quoting numbers.

## 10. Security improvements

- No secrets in frontend code; no key is required. The old `VITE_WEATHER_API_KEY` is unused and can be deleted from `.env`.
- React escapes all rendered provider text; no `dangerouslySetInnerHTML`.
- Request inputs are validated: coordinates are range-checked, geocoding query length is constrained, URL params built with `URLSearchParams`.
- Timeouts and abort signals prevent hanging requests.
- Nginx adds `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and hides the server version.
- Geolocation is requested only after a user click, with `maximumAge`, and denial shows a clear fallback message.
- `npm audit` was not run as part of this work; run it in CI when the dependency set is finalized.

## 11. Deployment instructions

Local:

```bash
npm install
npm run dev
```

Production bundle:

```bash
npm run build
npm run preview
```

Docker (Nginx serving the SPA on port 8080):

```bash
docker compose up --build
```

Files: `Dockerfile` (Node 22 build → Nginx 1.27 runtime, healthcheck), `nginx.conf` (SPA fallback, gzip, caching, headers), `docker-compose.yml`, `.dockerignore`, `.github/workflows/ci.yml`.

Static hosting: upload `dist/` and rewrite all paths to `/index.html`.

## 12. Known limitations

- Official weather alerts are not available from Open-Meteo; no alerts are invented. Alerts page shows clearly labelled forecast highlights.
- No backend, database, accounts or cross-device sync.
- Forecast values are model output; accuracy drops for days 10–16.
- Hourly data is limited to the 16-day payload; the app shows 48 hours.
- Radar imagery depends on RainViewer coverage and availability.
- Windy layers are an embedded third-party page; full map opens on Windy.
- ESLint does not lint TypeScript because typescript-eslint does not support TypeScript 7 yet; `tsc --noEmit` covers type checking.
- Automated browser (Playwright) and accessibility (axe) suites are not included.
- Lighthouse and Core Web Vitals are not measured yet.

## 13. Remaining tasks

1. Add Playwright end-to-end tests for search, routing, unit switching, favorites and offline handling, and run axe accessibility checks.
2. Measure Lighthouse/Core Web Vitals on desktop and mobile and tune if needed (main candidate: split Recharts series or reduce Lucide/framer imports).
3. Add an official alert provider with a small backend for push notifications if alerts are required.
4. Run `npm audit` and enable Dependabot or Renovate.
5. Optional: add offline caching (service worker) for the last loaded forecast.
6. Remove the unused `.env` key and the `src.zip` archive from the repo when convenient.
