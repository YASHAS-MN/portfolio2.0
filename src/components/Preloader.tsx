"use client";

import { useEffect, useRef, useState } from "react";
import { finishPreload, shouldPreload } from "@/lib/preload-gate";

const MIN_MS = 1500;

/** First-visit curtain: counts up while fonts and the page load, then lifts away. */
export default function Preloader() {
  const [phase, setPhase] = useState<"on" | "leaving" | "off">("on");
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shouldPreload()) {
      const id = window.setTimeout(() => setPhase("off"), 0);
      return () => window.clearTimeout(id);
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let ready = document.readyState === "complete";
    const onLoad = () => { ready = true; };
    if (!ready) window.addEventListener("load", onLoad, { once: true });
    document.fonts?.ready.then(() => { /* fonts settle with load */ });

    let raf = 0;
    let shown = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const timeP = Math.min(1, elapsed / MIN_MS);
      // Hold at 92% until the page is actually ready.
      const target = ready ? timeP : Math.min(timeP, 0.92);
      shown += (target - shown) * 0.18;
      const pct = Math.min(100, Math.round(shown * 100));
      if (countRef.current) countRef.current.textContent = String(pct).padStart(2, "0");
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;
      if (ready && elapsed >= MIN_MS && shown > 0.985) {
        if (countRef.current) countRef.current.textContent = "100";
        if (barRef.current) barRef.current.style.transform = "scaleX(1)";
        setPhase("leaving");
        finishPreload();
        document.documentElement.style.overflow = "";
        window.setTimeout(() => setPhase("off"), 1100);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("load", onLoad); document.documentElement.style.overflow = ""; };
  }, []);

  if (phase === "off") return null;
  return (
    <div className="preloader" data-phase={phase} aria-hidden="true">
      <div className="preloader-orb" />
      <p className="preloader-mark">YMN</p>
      <div className="preloader-foot">
        <span className="preloader-label">Loading portfolio</span>
        <span className="preloader-count"><span ref={countRef}>00</span><i>%</i></span>
      </div>
      <div className="preloader-track"><div ref={barRef} className="preloader-bar" /></div>
    </div>
  );
}
