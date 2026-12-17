import { useEffect, useState } from "react";

export function useStockData() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}stock_dashboard2.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);
  return { data, error };
}

const EMPTY = { group: "", store: "", confidence: "" };

// Filters live in state and are mirrored to the URL
export function useUrlFilters() {
  const [filters, setFilters] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return Object.fromEntries(Object.keys(EMPTY).map((k) => [k, params.get(k) ?? ""]));
  });
  useEffect(() => {
    const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }, [filters]);
  const setFilter = (key, value) => setFilters((old) => ({ ...old, [key]: value }));
  return { filters, setFilter, clearFilters: () => setFilters(EMPTY) };
}
