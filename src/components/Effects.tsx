"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

const INTERACTIVE = "a, button, [role='button'], summary, select, input, textarea, [data-cursor]";

/**
 * Site-wide motion layer: inertial scrolling, a two-part cursor that reacts to
 * what it is over, magnetic buttons and a scroll progress line.
 * Everything is skipped for reduced-motion users; the cursor only runs on fine pointers.
 */
export default function Effects() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;
    let lenis: Lenis | null = null;

    if (!reduce) {
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.9,
        prevent: (node) => !!(node as Element).closest?.("[role='dialog'], [data-lenis-prevent]"),
      });
    }

    // Section headings wipe in the first time they scroll into view.
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.setAttribute("data-in", ""); io.unobserve(en.target); } });
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
    const scan = () => document.querySelectorAll(".section-heading").forEach((h) => {
      if (!seen.has(h)) { seen.add(h); io.observe(h); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const updateBar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    };

    let mx = -100, my = -100, rx = -100, ry = -100, scale = 1, target = 1, visible = false;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!visible) { visible = true; rx = mx; ry = my; dot.current?.style.setProperty("opacity", "1"); ring.current?.style.setProperty("opacity", "1"); }
      const el = e.target as Element | null;
      const hot = !!el?.closest?.(INTERACTIVE);
      target = hot ? 1.9 : 1;
      ring.current?.classList.toggle("is-hot", hot);

      const mag = el?.closest?.<HTMLElement>("[data-magnetic], .about-action-btn");
      if (mag && fine && !reduce) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        mag.style.transform = `translate(${dx * 8}px, ${dy * 8}px)`;
        mag.dataset.magActive = "1";
      }
    };
    const onLeaveMag = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-magnetic], .about-action-btn");
      if (el) { el.style.transform = ""; delete el.dataset.magActive; }
    };
    const onDown = () => ring.current?.classList.add("is-down");
    const onUp = () => ring.current?.classList.remove("is-down");
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) { visible = false; dot.current?.style.setProperty("opacity", "0"); ring.current?.style.setProperty("opacity", "0"); }
    };

    const tick = (t: number) => {
      lenis?.raf(t);
      updateBar();
      if (fine) {
        rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
        scale += (target - scale) * 0.2;
        if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    if (fine) {
      document.documentElement.classList.add("has-cursor");
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerout", onLeaveMag as EventListener);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      document.addEventListener("mouseout", onOut);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      lenis?.destroy();
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeaveMag as EventListener);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="scroll-line" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
