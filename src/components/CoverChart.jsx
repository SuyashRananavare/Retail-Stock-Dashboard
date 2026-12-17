import { useState } from "react";
import { STORE_COLORS, coverStatus } from "../utils";

export default function CoverChart({ groups, stores, selected }) {
  const [tip, setTip] = useState("");
  const max = 35; // shared x-axis, in weeks
  const x = (weeks) => `${(Math.min(weeks, max) / max) * 100}%`;

  return (
    <section className="card">
      <h2>Weeks of cover</h2>
      <p className="legend">
        {stores.map((s) => <span key={s}><i style={{ background: STORE_COLORS[s] }} />{s}</span>)}
        <span><i className="band" />Healthy range</span>
      </p>
      {groups.map((g) => (
        <div className="row" key={g.name}>
          <span>{g.name}</span>
          <svg width="100%" height="36">
            <rect x={x(g.shortLimit)} width={x(g.longLimit - g.shortLimit)} height="36" fill="#d4d4d8" />
            {stores.map((s, i) => {
              const weeks = g.weeksOfCover[s];
              const text = `${g.name}, ${s}: ${weeks} weeks (${coverStatus(weeks, g)})`;
              const show = () => setTip(text);
              return (
                <circle key={s} cx={x(weeks)} cy={9 + i * 9} r="6" fill={STORE_COLORS[s]} opacity={selected && selected !== s ? 0.2 : 1}
                  tabIndex="0" aria-label={text} onMouseEnter={show} onFocus={show} onClick={show}>
                  <title>{text}</title>
                </circle>
              );
            })}
          </svg>
        </div>
      ))}
      <div className="row axis">
        <span>Weeks</span>
        <div>{[0, 5, 10, 15, 20, 25, 30, 35].map((t) => <b key={t} style={{ left: x(t) }}>{t}</b>)}</div>
      </div>
      <p className="tip" aria-live="polite">{tip || "Hover or tap a dot for details."}</p>
    </section>
  );
}
