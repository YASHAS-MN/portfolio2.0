"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\_-+=*#";

/**
 * Decodes from random glyphs into `text` once `play` is true, left to right.
 * The real text is always in the DOM for screen readers and no-JS crawlers.
 */
export default function ScrambleText({
  text,
  play,
  duration = 900,
  className,
}: {
  text: string;
  play: boolean;
  duration?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState<string | null>(null);

  useEffect(() => {
    if (!play) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setDisplay(text), 0);
      return () => window.clearTimeout(id);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const resolved = Math.floor(p * text.length);
      setDisplay(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < resolved ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, text, duration]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" style={{ visibility: display === null ? "hidden" : "visible" }}>
        {display ?? text}
      </span>
    </span>
  );
}
