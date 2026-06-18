"use client";
import { useEffect, useState } from "react";

/**
 * Returns true when the user has requested reduced motion OR the device looks
 * resource-constrained (low core count, low memory). Use it to opt out of R3F
 * scenes and heavy animations.
 */
export function useReducedMotionSafe(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowEnd =
      (typeof navigator !== "undefined" &&
        ((navigator.hardwareConcurrency ?? 8) <= 2 ||
          // @ts-expect-error: deviceMemory is not standard
          (navigator.deviceMemory ?? 8) <= 1)) ||
      false;

    const update = () => setReduced(mql.matches || lowEnd);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return reduced;
}
