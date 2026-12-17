function Bar({ label, value, color }) {
  return (
    <div className="bar">
      <span>{label}</span>
      <div><i style={{ width: `${value * 200}%`, background: color }} /></div>
      <b>{Math.round(value * 100)}%</b>
    </div>
  );
}

export default function ShareChart({ shares }) {
  return (
    <section className="card">
      <h2>Share of stock and share of sales</h2>
      <div className="shares">
        {shares.map((s) => (
          <div key={s.store}>
            <h3>{s.store}</h3>
            <Bar label="Stock" value={s.stockShare} color="#52525b" />
            <Bar label="Sales" value={s.salesShare} color="#0f766e" />
          </div>
        ))}
      </div>
    </section>
  );
}
