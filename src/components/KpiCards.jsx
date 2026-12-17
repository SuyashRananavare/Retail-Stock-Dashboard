import { formatInrShort, formatPercent } from "../utils";

function Change({ value, unit }) {
  const sign = value < 0 ? "−" : "+";
  const suffix = unit === "percent" ? "%" : ` ${unit}`;
  return <p className={value < 0 ? "down" : "up"}>{sign}{Math.abs(value)}{suffix} <span>vs previous period</span></p>;
}

export default function KpiCards({ kpis }) {
  return (
    <div className="kpis">
      {kpis.map((k) => (
        <section className="card" key={k.label}>
          <h2>{k.label}</h2>
          <strong>{k.format === "inr" ? formatInrShort(k.value) : formatPercent(k.value)}</strong>
          {k.change !== undefined && <Change value={k.change} unit={k.changeUnit} />}
          {k.note && <p>{k.note}</p>}
        </section>
      ))}
    </div>
  );
}
