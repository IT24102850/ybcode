"use client";

import { useCallback } from "react";

/**
 * Spread the returned handlers on any element with the `.spotlight` class
 * to get a soft cursor-following radial glow (see .spotlight in globals.css).
 */
export function useSpotlight() {
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--x", `${x}%`);
    el.style.setProperty("--y", `${y}%`);
    el.style.setProperty("--spotlight-opacity", "1");
  }, []);

  const onMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--spotlight-opacity", "0");
  }, []);

  return { onMouseMove, onMouseLeave };
}
