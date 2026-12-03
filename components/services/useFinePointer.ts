"use client";

import { useEffect, useState } from "react";

/**
 * True only on devices with a real mouse (fine pointer + hover support).
 * Used to gate the 3D cursor-tilt effects off on touch devices, per the
 * task's explicit "disable the 3D tilt on touch devices" rule. Starts
 * false so server/first paint never assumes tilt is available.
 */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFine(query.matches);
    const handler = (e: MediaQueryListEvent) => setFine(e.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  return fine;
}
