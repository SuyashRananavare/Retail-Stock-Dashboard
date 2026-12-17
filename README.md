# Stock decisions dashboard

A React page that helps a store manager decide which designs to move between three stores. It uses sample data.

## How to run
Needs Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Component structure
- `App.jsx`: loads data, holds filter and paid state, passes props down
- `hooks.js`: fetches the data and syncs filters with the URL
- `utils.js`: formatting, filtering, summary, cover status, CSV
- `components/`: Filters, KpiCards, Tabs, CoverChart, ShareChart, TransfersTable, LockedPanel

## Libraries and why
- React: reusable components and state
- Vite: quick local server and build
- Plain SVG and CSS for charts and styling: the charts are simple, and no extra library is needed

## With more time
- Unit tests for `utils.js`
- Table rows as cards on phones
- A richer chart tooltip
- Chart axis maximum calculated from the data
- Back button support for filters
