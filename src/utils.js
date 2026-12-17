export const STORE_COLORS = { "Store A": "#1d4ed8", "Store B": "#c2410c", "Store C": "#7e22ce" };
export const CONFIDENCE = ["Move now", "Small trial", "Watch"];

export function formatInrShort(n) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}
export const formatPercent = (n) => `${(n * 100).toFixed(1)}%`;

export function filterTransfers(rows, { group, store, confidence }) {
  return rows.filter(
    (r) =>
      (!group || r.productGroup === group) &&
      (!store || r.from === store || r.to === store) &&
      (!confidence || r.confidence === confidence)
  );
}

export function summarise(rows) {
  if (!rows.length) return "No transfers match these filters.";
  const units = rows.reduce((sum, r) => sum + r.units, 0);
  const designs = new Set(rows.map((r) => r.design)).size;
  const ready = rows.filter((r) => r.confidence === "Move now").length;
  return `The rules suggest moving ${units} units across ${designs} designs, of which ${ready} are ready to move now.`;
}

export function coverStatus(weeks, { shortLimit, longLimit }) {
  if (weeks < shortLimit) return "short";
  return weeks >= longLimit ? "long" : "healthy";
}

export function downloadCsv(rows) {
  const columns = { design: "Design", productGroup: "Product group", from: "From", to: "To", units: "Units", costValueInr: "Cost value (INR)", confidence: "Confidence", why: "Why" };
  const quote = (v) => `"${String(v).replaceAll('"', '""')}"`;
  const lines = [Object.values(columns), ...rows.map((r) => Object.keys(columns).map((k) => r[k]))];
  const text = "\uFEFF" + lines.map((l) => l.map(quote).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  link.download = "suggested-transfers.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}
