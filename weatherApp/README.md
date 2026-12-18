# Atmos — Weather Intelligence

Atmos is a premium, multi-page weather platform built on the original weather app in this folder. It shows live conditions, 48-hour and 16-day forecasts, interactive radar and map layers, air quality, climate analytics, a weather calendar and saved locations — with a real-time 3D weather scene.

Everything runs on free, keyless public data sources. No API keys are needed and no secrets are in the browser bundle.

## Highlights

- **Overview** — current temperature, feels like, high/low, wind, humidity, pressure, visibility, UV, dew point, cloud cover, precipitation, sunrise/sunset, air quality summary, hourly strip and 7-day outlook.
- **3D weather scene** — React Three Fiber scene with sun/moon, stars, drifting clouds, GPU particles for rain and snow, lightning flashes and fog. Each condition has its own sky. The scene is lazy-loaded, uses lower particle counts on small screens, stops when motion is reduced, and falls back to a CSS sky if WebGL is missing.
- **Hourly** — 48-hour interactive charts (temperature, rain, wind) and a detailed hour table.
- **16-Day Forecast** — expandable days with apparent temperatures, rain, wind, UV and sun times.
- **Radar & Maps** — animated RainViewer precipitation radar timeline over OpenStreetMap, plus Windy layers for wind, clouds and temperature.
- **Air Quality** — US AQI, pollutant concentrations, health guidance and a 48-hour PM2.5/PM10 chart.
- **Analytics** — 7-day forecast trend and 30 days of observed history with summary statistics and a daily log.
- **Weather Calendar** — month grid of the forecast window with a daily plan card.
- **Locations** — global city search with autocomplete and debounce, device location, coordinate input, favorites, recent searches and side-by-side comparison.
- **Alerts** — honest alert status plus clearly labelled forecast highlights (not official warnings).
- **Settings** — °C/°F, km/h · mph · m/s · kn, 12/24-hour clock, light/dark/system theme, animation switch and local data reset.

## Tech stack

| Area | Choice | Why |
| --- | --- | --- |
| UI | React 19 + TypeScript + Vite 7 | Existing stack, upgraded with strict types and fast builds. |
| Styling | Tailwind CSS v4 + CSS design tokens | Token-based themes, small CSS, no CSS-in-JS runtime. |
| Data | TanStack Query 5 | Caching, retries, deduplication, stale data handling. |
| State | Zustand (persisted) | Small typed stores for settings and locations. |
| Routing | React Router 7 | Lazy-loaded routes per feature. |
| 3D | Three.js + React Three Fiber | GPU weather scene without a heavy helper library. |
| Charts | Recharts | Responsive, accessible chart summaries. |
| Maps | Leaflet + React Leaflet, Windy embed | Live radar tiles and specialist map layers. |
| Motion | Framer Motion | Page and panel transitions that respect reduced motion. |
| Tests | Vitest + Testing Library | Unit and component tests. |

Libraries that were unused or replaced (MUI, Emotion, styled-components, Roboto font, drei) were removed.

## Project structure

```
src/
  app/providers/        TanStack Query provider
  components/
    layout/             App shell, sidebar, top bar, mobile nav, page header
    ui/                 Card, controls, states, skeletons
    weather/            Weather icon mapping
    three/              Lazy 3D scene, sky themes
    charts/             Shared chart theme
    locations/          Location search
  config/               API endpoints, query timings, data sources
  core/cache/           Query client
  features/             One folder per page (home, hourly, daily, radar, ...)
  hooks/                Weather, air quality, history, radar, geolocation, theme
  lib/                  Units, formatting, WMO codes, AQI categories, forecast helpers
  routes/               Route table and navigation config
  services/             HTTP client, weather/AQ/history/radar API, geocoding
  store/                Settings and locations stores
  test/                 Test setup
  types/                Shared TypeScript types
```

## Commands

```bash
npm install          # install dependencies
npm run dev          # start dev server on http://127.0.0.1:5173
npm run typecheck    # strict TypeScript check
npm run lint         # ESLint (JS config files)
npm test             # Vitest unit and component tests
npm run build        # typecheck + production build to dist/
npm run preview      # serve the production build
```

## Deploy with Docker

```bash
docker compose up --build
# open http://localhost:8080
```

Or without Compose:

```bash
docker build -t atmos-weather .
docker run --rm -p 8080:80 atmos-weather
```

The image builds with Node 22, serves `dist/` through Nginx with SPA fallback, gzip, long-lived asset caching and security headers. Any static host (Netlify, Vercel, Cloudflare Pages, S3 + CloudFront) also works: build with `npm run build` and serve `dist/` with a fallback to `index.html`.

CI in `.github/workflows/ci.yml` runs install, lint, typecheck, tests, build and a Docker build on every push and pull request.

## Data sources

| Source | Use |
| --- | --- |
| Open-Meteo forecast API | Current, hourly, daily weather |
| Open-Meteo air quality API | US AQI and pollutants |
| Open-Meteo archive API | Past 30 days (ends 6 days before today) |
| Open-Meteo geocoding API | City search |
| BigDataCloud reverse geocoding | Name for device location |
| RainViewer | Radar frames |
| OpenStreetMap / Windy | Base map / wind, cloud and temperature layers |

The weather is real data. Missing values show as `--`; stale data is marked; failed refreshes keep the last data visible with a warning.

## Known limitations

- **No official alerts feed.** Open-Meteo has no official warnings, so the Alerts page says so and shows labelled forecast highlights instead. Push notifications need an official provider and a backend.
- **No backend or database.** All providers are public, keyless and CORS-enabled, so a server would add cost without adding value. The `.env` key from the old app is not used and can be removed.
- **No account sync.** Settings and locations stay in this browser's local storage.
- **Forecast horizon.** Hourly detail covers 48 hours; daily covers 16 days. Later days are a trend, not a precise prediction.
- **Radar coverage** depends on RainViewer and national radar networks.
- **Lint scope.** TypeScript 7 is not yet supported by typescript-eslint, so ESLint checks JS config files and `tsc` checks all TypeScript.

See [docs/ENGINEERING_REPORT.md](docs/ENGINEERING_REPORT.md) for the full audit, architecture decisions, test results and remaining work.
