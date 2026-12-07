"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";

const IMG_W = 1089;
const IMG_H = 1445;
const CANVAS_W = 544;
const CANVAS_H = 722;

type Pt = [number, number];
interface Attribute {
  id: string;
  text: string;
  anchor: Pt; // point on the portrait, in image pixels
  elbow: Pt;
  end: Pt;
  side: "left" | "right"; // which side of `end` the label text sits on
}

// Order = the order the labels draw in.
export const POLYMATH: Attribute[] = [
  // head
  { id: "engineering", text: "ENGINEERING", anchor: [450, 95], elbow: [600, 45], end: [650, 45], side: "right" },
  { id: "cinema", text: "CINEMA", anchor: [318, 300], elbow: [250, 220], end: [200, 220], side: "left" },
  // shoulders
  { id: "artist", text: "ARTIST", anchor: [931, 614], elbow: [1010, 540], end: [1050, 540], side: "right" },
  // chest
  { id: "music", text: "MUSIC", anchor: [660, 760], elbow: [745, 830], end: [800, 830], side: "right" },
  // hands
  { id: "editing", text: "EDITING", anchor: [145, 1293], elbow: [110, 1200], end: [60, 1200], side: "left" },
  { id: "gaming", text: "GAMING", anchor: [938, 1305], elbow: [1000, 1210], end: [1040, 1210], side: "right" },
];

const EDGE_FADE =
  "linear-gradient(to bottom, #000 78%, transparent 99%), linear-gradient(to right, #000 90%, transparent 100%), linear-gradient(to right, transparent 0%, #000 7%), linear-gradient(to bottom, transparent 0%, #000 3%)";

const RIM_MASK =
  "linear-gradient(to bottom, transparent 0%, #000 7%, #000 30%, transparent 52%)";

const seg = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

function Hud() {
  return (
    <motion.g
      filter="url(#hud-glow)"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {POLYMATH.map((item, i) => {
        const s1 = seg(item.anchor, item.elbow);
        const s2 = seg(item.elbow, item.end);
        const d = i * 0.07;
        return (
          <g key={item.id}>
            <motion.circle
              cx={item.anchor[0]} cy={item.anchor[1]} fill="#c4b5fd"
              initial={{ r: 0 }} animate={{ r: 8 }} transition={{ delay: d, duration: 0.18 }}
            />
            <motion.circle
              cx={item.anchor[0]} cy={item.anchor[1]} fill="none" stroke="#a78bfa" strokeWidth="2"
              initial={{ r: 8, opacity: 0.9 }} animate={{ r: 26, opacity: 0 }}
              transition={{ delay: d + 0.1, duration: 1.1, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.line
              x1={item.anchor[0]} y1={item.anchor[1]} x2={item.elbow[0]} y2={item.elbow[1]}
              stroke="#a78bfa" strokeWidth="3" strokeDasharray={s1}
              initial={{ strokeDashoffset: s1 }} animate={{ strokeDashoffset: 0 }}
              transition={{ delay: d + 0.05, duration: 0.22, ease: "easeOut" }}
            />
            <motion.line
              x1={item.elbow[0]} y1={item.elbow[1]} x2={item.end[0]} y2={item.end[1]}
              stroke="#a78bfa" strokeWidth="3" strokeDasharray={s2}
              initial={{ strokeDashoffset: s2 }} animate={{ strokeDashoffset: 0 }}
              transition={{ delay: d + 0.26, duration: 0.25, ease: "easeOut" }}
            />
            <motion.line
              x1={item.end[0]} y1={item.end[1] - 16} x2={item.end[0]} y2={item.end[1] + 16}
              stroke="#ede9f5" strokeWidth="3"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d + 0.5, duration: 0.1 }}
            />
          </g>
        );
      })}
    </motion.g>
  );
}

/**
 * The portrait. It "prints in" (pixelated, sharpening, behind a scan line) the first
 * time it scrolls into view. After that, hover (mouse), tap (touch) or Enter/Space
 * (keyboard) reveals the HUD: the six disciplines.
 */
export default function PolymathPortrait({ onActiveChange }: { onActiveChange?: (active: boolean) => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.3 });
  const [imgReady, setImgReady] = useState(false);
  const [done, setDone] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);

  const play = inView && imgReady;
  const active = done && (hovered || pinned || focused);

  useEffect(() => { onActiveChange?.(active); }, [active, onActiveChange]);
  useEffect(() => () => { if (leaveTimer.current !== null) clearTimeout(leaveTimer.current); }, []);

  const cancelLeave = () => {
    if (leaveTimer.current !== null) clearTimeout(leaveTimer.current);
    leaveTimer.current = null;
  };

  // Pixelated print-in: draw the image at rising resolutions into a canvas overlay.
  useEffect(() => {
    if (!play) return;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !img || !ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(id);
    }

    const off = document.createElement("canvas");
    const octx = off.getContext("2d")!;
    const widths = [10, 16, 26, 42, 70, 120, 200, 340, CANVAS_W];
    let i = 0;
    let timer = 0;

    const draw = (w: number) => {
      const h = Math.max(2, Math.round((w * IMG_H) / IMG_W));
      off.width = w;
      off.height = h;
      octx.imageSmoothingEnabled = true;
      octx.drawImage(img, 0, 0, w, h);
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.imageSmoothingEnabled = w >= CANVAS_W;
      ctx.drawImage(off, 0, 0, w, h, 0, 0, CANVAS_W, CANVAS_H);
      if (w < 130) {
        for (let b = 0; b < 4; b++) {
          const y = Math.random() * CANVAS_H;
          const bh = CANVAS_H * (0.02 + Math.random() * 0.04);
          const shift = (Math.random() - 0.5) * CANVAS_W * 0.16;
          ctx.drawImage(canvas, 0, y, CANVAS_W, bh, shift, y, CANVAS_W, bh);
        }
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = `rgba(139, 92, 246, ${0.45 * (1 - w / 130)})`;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        ctx.globalCompositeOperation = "source-over";
      }
    };

    const next = () => {
      draw(widths[i]);
      i += 1;
      timer = window.setTimeout(i < widths.length ? next : () => setDone(true), i < widths.length ? 115 : 180);
    };
    next();
    return () => window.clearTimeout(timer);
  }, [play]);

  const setImg = (el: HTMLImageElement | null) => {
    imgRef.current = el;
    // The server-rendered <img> can finish loading before React attaches onLoad.
    if (el && el.complete && el.naturalWidth > 0) queueMicrotask(() => setImgReady(true));
  };

  return (
    <div className="relative w-[min(90vw,520px)]" style={{ overflow: "visible" }}>
      <div
        className="glow-blob"
        style={{ width: "500px", height: "500px", bottom: "-60px", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(139,92,246,0.22) 0%,transparent 60%)", zIndex: 0 }}
        aria-hidden="true"
      />

      <motion.div
        ref={stageRef}
        id="polymath"
        className="about-photo-stage polymath-stage relative z-10 w-full max-w-[520px]"
        style={{ overflow: "visible", transformOrigin: "center center" }}
        animate={{ scale: active ? 1.04 : 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") { cancelLeave(); setHovered(true); }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            cancelLeave();
            leaveTimer.current = setTimeout(() => setHovered(false), 300);
          }
        }}
        onFocusCapture={(e) => {
          if (e.target.matches(":focus-visible")) setFocused(true);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
            setPinned(false);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            cancelLeave();
            triggerRef.current?.focus();
            setHovered(false);
            setFocused(false);
            setPinned(false);
          }
        }}
      >
        <div
          className="relative"
          style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}
        >
          {/* thin rim light behind the photo; only around the head and shoulders */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              opacity: active ? 1 : 0,
              transition: "opacity 0.4s ease",
              WebkitMaskImage: RIM_MASK,
              maskImage: RIM_MASK,
            }}
          >
            <Image
              src="/yashas-about-transparent.png"
              alt=""
              width={IMG_W}
              height={IMG_H}
              sizes="(min-width: 1024px) 520px, 90vw"
              className="h-auto w-full object-contain"
              style={{ filter: "drop-shadow(0 0 1.5px rgba(205,190,255,0.85)) drop-shadow(0 0 7px rgba(139,92,246,0.4))" }}
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: EDGE_FADE,
              WebkitMaskComposite: "source-in, source-in, source-in",
              maskImage: EDGE_FADE,
              maskComposite: "intersect, intersect, intersect",
            }}
          >
          <Image
            ref={setImg}
            src="/yashas-about-transparent.png"
            alt="Yashas M N"
            width={IMG_W}
            height={IMG_H}
            sizes="(min-width: 1024px) 520px, 90vw"
            onLoad={() => setImgReady(true)}
            className="h-auto w-full object-contain"
            style={{ opacity: done ? 1 : 0, transition: "opacity 0.5s ease" }}
          />

          {!done && (
            <motion.canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={play ? { clipPath: "inset(0 0 0% 0)" } : undefined}
              transition={{ duration: 1.1, ease: "linear" }}
            />
          )}

          {play && !done && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-20 h-[2px]"
              style={{
                background: "linear-gradient(90deg, transparent 0%, #8b5cf6 25%, #e9d5ff 50%, #8b5cf6 75%, transparent 100%)",
                boxShadow: "0 0 18px 3px rgba(139,92,246,0.8)",
              }}
              initial={{ top: "0%" }}
              animate={{ top: "100%" }}
              transition={{ duration: 1.1, ease: "linear" }}
            />
          )}

          </div>

          <button
            ref={triggerRef}
            type="button"
            aria-expanded={active}
            aria-controls="polymath-disciplines"
            aria-label="Explore Yashas’s six disciplines"
            className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-violet-400"
            onClick={() => {
              if (active) { cancelLeave(); setPinned(false); setHovered(false); setFocused(false); }
              else setPinned(true);
            }}
          />
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox={`0 0 ${IMG_W} ${IMG_H}`}
            preserveAspectRatio="xMidYMid meet"
            overflow="visible"
            aria-hidden="true"
          >
            <defs>
              <filter id="hud-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <AnimatePresence>{active && <Hud />}</AnimatePresence>
          </svg>
        </div>
        <nav
          id="polymath-disciplines"
          aria-label="Polymath disciplines"
          hidden={!active}
          className="polymath-links"
        >
          {active && POLYMATH.map((item, i) => (
            <Link
              key={item.id}
              href={`/${item.id}`}
              className="polymath-link"
              style={{
                "--hud-x": `${(item.end[0] + (item.side === "right" ? 14 : -14)) / IMG_W * 100}%`,
                "--hud-y": `${item.end[1] / IMG_H * 100}%`,
                "--hud-shift": item.side === "right" ? "0%" : "-100%",
                "--hud-delay": `${0.55 + i * 0.07}s`,
              } as CSSProperties}
            >
              {item.text}
            </Link>
          ))}
        </nav>
      </motion.div>

      <p
        className="relative z-10 mt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#8f83a3] transition-opacity duration-300 lg:text-right"
        style={{ opacity: done && !active ? 1 : 0 }}
        aria-hidden="true"
      >
        <span className="pointer-coarse:hidden">hover</span>
        <span className="hidden pointer-coarse:inline">tap</span> to reveal the polymath
      </p>
    </div>
  );
}
