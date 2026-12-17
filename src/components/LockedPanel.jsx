import { useRef } from "react";

export default function LockedPanel({ panel, isPaid, onUnlock }) {
  const dialog = useRef(null);
  return (
    <section className="card">
      <h2>{panel.title}</h2>
      {isPaid ? (
        <ul><li>Placeholder: design 1, try a 10% cut</li><li>Placeholder: design 2, try a 15% cut</li></ul>
      ) : (
        <div className="locked">
          <div className="blur" aria-hidden="true"><i /><i /><i /></div>
          <div>
            <span aria-hidden="true">🔒</span>
            <button onClick={() => dialog.current.showModal()}>Unlock for ₹{panel.priceInr}</button>
          </div>
        </div>
      )}
      <dialog ref={dialog} aria-labelledby="unlock-title">
        <h2 id="unlock-title">Unlock {panel.title}?</h2>
        <p>You will pay ₹{panel.priceInr}. This is a demo, so no money is taken.</p>
        <button onClick={() => dialog.current.close()}>Cancel</button>{" "}
        <button onClick={() => { dialog.current.close(); onUnlock(); }}>Confirm</button>
      </dialog>
    </section>
  );
}
