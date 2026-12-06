# Setup
Install Node.js 20 or 22 and npm. From this folder run `npm install`, then `npm run dev`. Open the URL printed by Vite; `/api/bookings.json` is the local mock endpoint. Complete the dashboard in `src`, using the supplied designs and API contract. Run `npm run build` and `npm run preview`. Deploy the `dist` output via Vercel or Netlify (build command `npm run build`, output `dist`). Include final component structure and actual test results in this README.

## Final Component Structure
```text
src/
├── main.jsx                              # React 18 root mount with StrictMode and global styles
├── index.css                             # Global reset, smooth scrolling, base typography and colors
├── App.jsx                               # Top-level state, layout landmarks, skip link, derived KPIs & rows
├── App.module.css                        # Responsive shell layout (224px desktop / 172px tablet / mobile)
├── hooks/
│   └── useBookings.js                    # Fetches BASE_URL + 'api/bookings.json' with AbortController & retry
├── utils/
│   └── bookings.js                       # Pure KPI aggregation, immutable status filtering, date sort + ID tie-break
└── components/
    ├── Sidebar.jsx                       # Desktop/tablet navy navigation (#13364C) with logo.svg & section anchors
    ├── Sidebar.module.css
    ├── TopBar.jsx                        # Header bar ('Operations / Overview', 'Admin') & mobile collapsible menu
    ├── TopBar.module.css
    ├── KpiGrid.jsx                       # 4 KPI cards computed across all records (sales, total, confirmed, pending)
    ├── KpiGrid.module.css
    ├── TransactionsSection.jsx           # Status/Date controls, loading/error/empty states, desktop table & mobile cards
    └── TransactionsSection.module.css
```

## Actual Test Results
Verified against the production bundle (`npm run build` via Vite 5.4.21, Node `v26.13.0`, npm `11.20.0`) served on `http://127.0.0.1:4173/` and two temporary local fixture servers (`http://127.0.0.1:4174/` for empty `[]`, `http://127.0.0.1:4175/` for HTTP 500):

- **Build (`npm run build`)**: Succeeded in `1.25s`, emitting `dist/index.html` (`0.36 kB`), `dist/assets/index-XoHlCl2G.css` (`8.15 kB`), and `dist/assets/index-cZPvqVF5.js` (`153.47 kB`).
- **API & KPI Reconciliation (`QA01`, `QA02`)**: `GET /api/bookings.json` returned HTTP `200` with `30` unique records (`BT-1001`–`BT-1030`). KPI cards reconciled at `INR 248,000` (Confirmed sales), `30` (Total bookings), `22` (Confirmed), and `6` (Pending), remaining unchanged when table status filters changed.
- **Sorting & Filtering (`QA03`, `QA04`)**: Default `Newest first` placed `BT-1028` (`2026-11-28`) first and `BT-1001`, `BT-1029` (`2026-11-01`) last; `Oldest first` placed `BT-1001`, `BT-1029`, `BT-1002`, `BT-1030` first (deterministic ascending ID tie-break). Status filters produced `22` (`Confirmed`), `6` (`Pending`), `2` (`Cancelled`: `BT-1021`, `BT-1006`), and `30` (`All`) rows.
- **Empty & Error States (`QA05`, `QA06`)**: Empty `[]` response displayed `No bookings found` (`All bookings • 0 records`) with `0` console errors. HTTP `500` response displayed `Unable to load bookings` (`Unable to load booking records (HTTP 500).`), `—` KPI placeholders, and a functional `Retry` button without crashing.
- **Responsive Viewports (`QA07`, `QA08`, `QA09`)**:
  - `1440x900`: `224px` sidebar, 4-column KPI row, 30-row table, no horizontal overflow (`body` `1425px <= 1440px`), `/brand/logo.svg` loaded (`HTTP 200`, `28x28`).
  - `768x900`: `172px` sidebar, 2x2 KPI grid, readable 30-row table (`497px`), no horizontal overflow (`body` `753px <= 768px`).
  - `390x844`: Mobile header with `BLUE TRAVEL` + `Menu` button, 2x2 KPI grid, 30 stacked booking cards, collapsible menu opened and navigated to `#bookings`, no horizontal overflow (`body` `375px <= 390px`).
- **Keyboard & Console (`QA10`, `QA11`, `QA12`)**: Tab navigation reached `Skip to main content`, `Overview`, `Bookings`, `Status`, and `Date` with `:focus-visible` outlines; keyboard `ArrowDown` + `Enter` operated both `<select>` controls. `0` unexpected console/page errors observed. Note: local preview ran over HTTP (`127.0.0.1:4173`); HTTPS preview requires deploying `dist/` to static HTTPS hosting.
