[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/TUHIN729/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/TUHIN729/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# DeshStats — Bangladesh in Numbers

A national statistics site for Bangladesh that runs entirely from its own
files: no network requests, no build step, desktop and phone. Every figure on
it names its source and its year — World Bank, Bangladesh Bureau of Statistics,
Bangladesh Bank, BTRC and the ILO.

## What it covers

- **Overview** — the headline numbers at a glance, with a year selector and a
  search box that finds any indicator on the site.
- **Population** — 175.7 million people (2025), growth, density and urban share,
  a sortable divisions table and a sortable largest-cities table.
- **Economy** — GDP, growth, inflation, jobs by sector and the economy at a
  glance, with bar/line chart toggles.
- **Health & Education** — life expectancy, literacy, electricity, internet and
  mobile access, each with its source and year.
- **Trade & Remittance** — exports vs imports, the record $30.3 billion
  remittance year (FY25), and what Bangladesh exports.
- **Divisions** — an explorer for all 8 divisions, 64 districts and 495
  upazilas, plus a side-by-side compare of any two divisions.

Charts are hand-drawn SVG in `app/charts.js` — no chart library, so the first
load stays small.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or serve `app/` with any static file server; `app/index.html` is the entry
point. To hand the entry in, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Layout

- `app/index.html` — page shell, navigation, footer
- `app/main.js` — entry module, starts the router
- `app/router.js` — hash routing (`#/` … `#/divisions`) and control wiring
- `app/views.js` — one render function per page
- `app/charts.js` — hand-rolled SVG bar, line, grouped-bar and donut charts
- `app/data.js` — every figure, with its source and year
- `app/style.css` — the site's own design (deep green, red accent, cream paper)
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes the dossier
- `screenshots/` — renders of the site in a browser (see `shots.json`)

Built for [make.fun — Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

<sub>Entered on [make.fun](https://make.fun/?ref=kingisback0111&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
