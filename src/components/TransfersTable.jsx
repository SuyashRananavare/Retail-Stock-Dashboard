import { useState } from "react";
import { downloadCsv } from "../utils";

const COLUMNS = ["Design", "Product group", "From", "To", "Units", "Cost value", "Confidence", "Why"];
const SORTABLE = { Units: "units", "Cost value": "costValueInr" };

export default function TransfersTable({ rows }) {
  const [sort, setSort] = useState({ key: "costValueInr", dir: -1 });
  const [showAll, setShowAll] = useState(false);
  const sorted = [...rows].sort((a, b) => (a[sort.key] - b[sort.key]) * sort.dir);
  const visible = showAll ? sorted : sorted.slice(0, 10);
  const sortBy = (key) => setSort({ key, dir: sort.key === key ? -sort.dir : -1 });

  return (
    <section className="card">
      <div className="head">
        <h2>Suggested transfers</h2>
        <button onClick={() => downloadCsv(sorted)} disabled={!rows.length}>Download CSV</button>
      </div>
      <div className="scroll" tabIndex="0">
        <table>
          <thead>
            <tr>
              {COLUMNS.map((c) => {
                const key = SORTABLE[c];
                const active = key === sort.key;
                return (
                  <th key={c} aria-sort={active ? (sort.dir > 0 ? "ascending" : "descending") : undefined}>
                    {key ? <button onClick={() => sortBy(key)}>{c} {active ? (sort.dir > 0 ? "▲" : "▼") : "↕"}</button> : c}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.design}>
                <td>{r.design}</td><td>{r.productGroup}</td><td>{r.from}</td><td>{r.to}</td><td>{r.units}</td>
                <td>₹{r.costValueInr.toLocaleString("en-IN")}</td>
                <td><span className={`tag ${r.confidence.split(" ")[0].toLowerCase()}`}>{r.confidence}</span></td>
                <td className="why">{r.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>No transfers match these filters.</p>}
      <p>Showing {visible.length} of {rows.length}</p>
      {rows.length > 10 && <button onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "Show more"}</button>}
    </section>
  );
}
