# Stock decisions dashboard

## Run
Needs Node 18 or newer. `npm install`, then `npm run dev`. Build with `npm run build`.

## Structure
- `App.jsx`: loads data, holds filter and paid state, passes props down
- `hooks.js`: `useStockData` (fetch, error) and `useUrlFilters` (URL sync)
- `utils.js`: formatting, filtering, summary, cover status, CSV
- `components/`: Filters, KpiCards, Tabs, CoverChart, ShareChart, TransfersTable, LockedPanel

## Libraries
React and Vite. Charts use plain SVG and CSS: the charts are simple, the bundle stays small and every line is under my control. Styling is plain CSS.

## With more time
Unit tests for `utils.js`, table cards on phones, a richer tooltip, an axis maximum calculated from the data, and Back button support for filters.
