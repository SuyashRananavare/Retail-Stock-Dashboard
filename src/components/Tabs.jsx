import { useState } from "react";

export default function Tabs({ names, children }) {
  const [active, setActive] = useState(0);
  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + names.length) % names.length;
    setActive(next);
    e.currentTarget.children[next].focus();
  }
  return (
    <>
      <div className="tabs" role="tablist" onKeyDown={onKeyDown}>
        {names.map((name, i) => (
          <button key={name} role="tab" id={`tab-${i}`} aria-controls="panel" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>{name}</button>
        ))}
      </div>
      <div id="panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
        {active === 0 ? children : <p className="card">Coming soon</p>}
      </div>
    </>
  );
}
