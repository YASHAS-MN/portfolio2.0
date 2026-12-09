"use client";

import { useEffect, useRef, useState } from "react";
import { waitForPreload } from "@/lib/preload-gate";
import { createParticleName, type ParticleNameHandle } from "./particle-name";

const NAME = "YASHAS M N";
type Mode = "pending" | "canvas" | "fallback";

/**
 * Landing hero. A tall track holds a sticky stage; while the stage is pinned, scroll
 * progress breaks the name into particles, then the About section scrolls in.
 * Falls back to plain glowing text when reduced motion is on or canvas is unavailable.
 */
export default function HeroName() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLHeadingElement>(null);
  const touchedRef = useRef(false);
  const [mode, setMode] = useState<Mode>("pending");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const probe = probeRef.current;
    if (!canvas || !stage || !track || !probe) return;

    let handle: ParticleNameHandle | null = null;
    let cancelled = false;
    let resizeTimer = 0;
    const cleanups: Array<() => void> = [];

    const onScroll = () => {
      const rect = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / (window.innerHeight * 0.4)));
      stage.style.setProperty("--p", String(p));
      handle?.setScroll(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));
    onScroll();

    const family = getComputedStyle(probe).fontFamily;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    async function init() {
      try {
        await document.fonts.load(`700 100px ${family}`, NAME);
        await document.fonts.ready;
      } catch {
        /* fall through with whatever font resolved */
      }
      await waitForPreload();
      if (cancelled) return;
      if (reduceMotion) { setMode("fallback"); return; }

      handle = createParticleName({
        canvas: canvas!,
        fontFamily: family,
        text: NAME,
        onLayout: ({ top }) => stage!.style.setProperty("--name-top", String(top)),
      });
      if (!handle) { setMode("fallback"); return; }
      setMode("canvas");
      onScroll();

      const onMove = (e: PointerEvent) => {
        handle?.setPointer(e.clientX, e.clientY, true);
        if (!touchedRef.current) { touchedRef.current = true; setTouched(true); }
      };
      const onLeave = (e: PointerEvent) => handle?.setPointer(e.clientX, e.clientY, false);
      stage!.addEventListener("pointermove", onMove);
      stage!.addEventListener("pointerdown", onMove);
      stage!.addEventListener("pointerleave", onLeave);
      stage!.addEventListener("pointercancel", onLeave);
      cleanups.push(() => {
        stage!.removeEventListener("pointermove", onMove);
        stage!.removeEventListener("pointerdown", onMove);
        stage!.removeEventListener("pointerleave", onLeave);
        stage!.removeEventListener("pointercancel", onLeave);
      });

      const ro = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => handle?.resize(), 150);
      });
      ro.observe(stage!);
      cleanups.push(() => { ro.disconnect(); window.clearTimeout(resizeTimer); });

      let visible = true;
      const sync = () => handle?.setPaused(!visible || document.hidden);
      const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
      io.observe(stage!);
      document.addEventListener("visibilitychange", sync);
      cleanups.push(() => { io.disconnect(); document.removeEventListener("visibilitychange", sync); });
    }
    init();

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      handle?.destroy();
    };
  }, []);

  const showText = mode === "fallback";

  return (
    <section ref={trackRef} id="home" aria-label="Introduction" className="relative h-[145svh]">
      <div
        ref={stageRef}
        className="scanlines sticky top-0 h-svh overflow-hidden"
        style={{ touchAction: "pan-y", background: "#000" }}
      >
        {/* soft violet orb: bright at the centre, falling off to black */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle min(78vw, 88vh) at 50% 50%, rgba(139,92,246,0.55) 0%, rgba(109,40,217,0.38) 22%, rgba(76,29,149,0.20) 48%, rgba(40,12,90,0.07) 72%, rgba(0,0,0,0) 100%)",
            filter: "blur(28px)",
            opacity: "calc(1 - var(--p, 0) * 0.7)",
          }}
        />
        <h1
          ref={probeRef}
          className={showText ? "hero-fallback-name" : "sr-only"}
          style={{ fontFamily: "var(--font-display)" }}
        >
          Yashas M N
        </h1>

        {showText && <div className="dot-grid" aria-hidden="true" />}

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          style={{ display: showText ? "none" : "block" }}
        />

        {mode === "canvas" && (
          <>
            <div
              className="hero-prompt pointer-events-none absolute left-1/2 -translate-x-1/2 font-mono text-[#8f83a3]"
              style={{ top: "calc(var(--name-top, 0.42) * 100% - 3.25rem)", fontSize: "15px", letterSpacing: "0.08em" }}
              aria-hidden="true"
            >
              {"> whoami"}
            </div>

            {!touched && (
              <p className="hero-hint pointer-events-none absolute bottom-36 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f83a3]/70 " aria-hidden="true">
                <span className="pointer-coarse:hidden">move your cursor over the name</span>
                <span className="hidden pointer-coarse:inline">touch the name</span>
              </p>
            )}
          </>
        )}

        <div
          className="hero-cue pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center"
          style={{ opacity: "calc(1 - var(--p, 0) * 4)" }}
          aria-hidden="true"
        >
          <span className="hero-cue-line" />
          <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8b5cf6]/70">scroll</span>
        </div>
      </div>
    </section>
  );
}
