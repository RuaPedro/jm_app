// Generic data-fetching hook for any Jamendo endpoint helper (DRY).
// Handles loading / error / data + manual refetch, and ignores stale
// responses if deps change or the component unmounts.
import { useCallback, useEffect, useRef, useState } from 'react';

export function useJamendo(fetcher, deps = [], { enabled = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);
  const reqId = useRef(0);

  const run = useCallback(async () => {
    const id = ++reqId.current;
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      if (id === reqId.current) setData(result || []);
    } catch (e) {
      if (id === reqId.current) setError(e.message || 'Something went wrong.');
    } finally {
      if (id === reqId.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (!enabled) return;
    run();
    return () => {
      reqId.current++; // invalidate in-flight request on unmount/dep change
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, enabled]);

  return { data, loading, error, refetch: run };
}
