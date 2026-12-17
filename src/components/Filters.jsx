const LABELS = { group: "Product group", store: "Store", confidence: "Confidence" };

export default function Filters({ filters, options, onChange, onClear }) {
  return (
    <div className="filters">
      {Object.entries(LABELS).map(([key, label]) => (
        <label key={key}>
          {label}
          <select value={filters[key]} onChange={(e) => onChange(key, e.target.value)}>
            <option value="">All</option>
            {options[key].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      ))}
      <button className="link" onClick={onClear}>Clear filters</button>
    </div>
  );
}
