"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = dotRef.current;
    if (!el) return;

    let x = 0;
    let y = 0;
    let raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.top = `${y}px`;
          el.style.left = `${x}px`;
          raf = 0;
        });
      }

      const target = e.target as HTMLElement;
      const interactive = target.closest("[data-cursor]");
      if (interactive) {
        setActive(true);
        setLabel(interactive.getAttribute("data-cursor") || null);
      } else if (target.closest("a, button")) {
        setActive(true);
        setLabel(null);
      } else {
        setActive(false);
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={dotRef}
      className="custom-cursor hidden md:flex items-center justify-center"
      style={{
        width: active ? (label ? 64 : 44) : 28,
        height: active ? (label ? 64 : 44) : 28,
        backgroundColor: active ? "rgba(34,211,238,0.9)" : "transparent",
        borderColor: active ? "transparent" : "rgba(34,211,238,0.6)",
      }}
    >
      {label && (
        <span className="eyebrow text-[9px] text-paper font-medium select-none">
          {label}
        </span>
      )}
    </div>
  );
}
