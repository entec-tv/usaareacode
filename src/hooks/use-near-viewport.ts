import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, isNear]: isNear turns true (and stays true) once the element is
 * within `rootMargin` of the viewport. Used to defer heavy widgets like maps.
 */
export function useNearViewport<T extends Element>(rootMargin = "300px") {
  const ref = useRef<T | null>(null);
  const [isNear, setIsNear] = useState(false);
  useEffect(() => {
    if (isNear) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsNear(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isNear, rootMargin]);
  return [ref, isNear] as const;
}
