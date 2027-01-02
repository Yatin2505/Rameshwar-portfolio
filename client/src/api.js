import { useCallback, useEffect, useState } from "react";
import { seedContent } from "../../server/data/content.js";

/* Bundled copy of the content. Used when the API is not reachable (static hosting). */
const bundled = { source: "bundled", ...seedContent };

/* Loads public content from the API; falls back to the bundled copy in production builds. */
export function useContent() {
  const [state, setState] = useState({ data: null, loading: true, error: false });
  const [tick, setTick] = useState(0);

  const reload = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: false }));
    fetch("/api/content", { headers: { Accept: "application/json" } })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data || !Array.isArray(data.updates)) {
          throw new Error("Unexpected content shape");
        }
        if (alive) setState({ data, loading: false, error: false });
      })
      .catch(() => {
        if (!alive) return;
        if (import.meta.env.PROD) {
          setState({ data: bundled, loading: false, error: false });
        } else {
          setState({ data: null, loading: false, error: true });
        }
      });
    return () => {
      alive = false;
    };
  }, [tick]);

  return { ...state, reload };
}
