import { useEffect, useState } from "react";

/**
 * Becomes true once the browser is idle after hydration (or after `timeoutMs`
 * at the latest). Use it to defer non-critical network work, such as the
 * Firestore area-code sync, so it never competes with first paint or input.
 */
export function useIdleReady(timeoutMs = 4000): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: timeoutMs });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setReady(true), Math.min(timeoutMs, 2000));
    return () => window.clearTimeout(t);
  }, [timeoutMs]);
  return ready;
}
