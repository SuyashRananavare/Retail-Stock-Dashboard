import { useState } from "react";
import { useStockData, useUrlFilters } from "./hooks";
import { filterTransfers, summarise, CONFIDENCE } from "./utils";
import Filters from "./components/Filters";
import KpiCards from "./components/KpiCards";
import Tabs from "./components/Tabs";
import CoverChart from "./components/CoverChart";
import ShareChart from "./components/ShareChart";
import TransfersTable from "./components/TransfersTable";
import LockedPanel from "./components/LockedPanel";

export default function App() {
  const { data, error } = useStockData();
  const { filters, setFilter, clearFilters } = useUrlFilters();
  const [isPaid, setIsPaid] = useState(false);

  if (error) return <p className="state" role="alert">Could not load the data ({error}). Reload the page to try again.</p>;
  if (!data) return <p className="state" role="status">Loading stock data…</p>;

  const rows = filterTransfers(data.transfers, filters);
  const groups = data.productGroups.filter((g) => !filters.group || g.name === filters.group);
  const options = { group: data.productGroups.map((g) => g.name), store: data.stores, confidence: CONFIDENCE };

  return (
    <main>
      <header>
        <h1>Stock, price and supplier decisions</h1>
        <label className="paid"><input type="checkbox" checked={isPaid} onChange={(e) => setIsPaid(e.target.checked)} /> Paid (test)</label>
      </header>
      <p className="banner">This page uses sample data.</p>
      <Filters filters={filters} options={options} onChange={setFilter} onClear={clearFilters} />
      <KpiCards kpis={data.kpis} />
      <Tabs names={["Stock", "Price", "Suppliers", "Exports"]}>
        <p className="summary" aria-live="polite">{summarise(rows)}</p>
        <CoverChart groups={groups} stores={data.stores} selected={filters.store} />
        <ShareChart shares={data.storeShares} />
        <TransfersTable rows={rows} />
        <LockedPanel panel={data.lockedPanel} isPaid={isPaid} onUnlock={() => setIsPaid(true)} />
      </Tabs>
    </main>
  );
}
