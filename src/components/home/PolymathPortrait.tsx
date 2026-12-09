"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";

const IMG_W = 1089;
const IMG_H = 1445;
const CANVAS_W = 544;

type Pt = [number, number];
export interface Attribute {
  id: string;
  text: string;
  href?: string;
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
  { id: "artist", text: "ARTIST", anchor: [850, 652], elbow: [980, 540], end: [1020, 540], side: "right" },
  // chest
  { id: "music", text: "MUSIC", anchor: [660, 760], elbow: [745, 830], end: [800, 830], side: "right" },
  // hands
  { id: "editing", text: "EDITING", anchor: [145, 1293], elbow: [110, 1200], end: [60, 1200], side: "left" },
  { id: "gaming", text: "GAMING", anchor: [938, 1305], elbow: [1000, 1210], end: [1040, 1210], side: "right" },
];

const EDGE_FADE =
  "linear-gradient(to bottom, #000 78%, transparent 99%), linear-gradient(to right, #000 90%, transparent 100%), linear-gradient(to right, transparent 0%, #000 7%), linear-gradient(to bottom, transparent 0%, #000 3%)";

const seg = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

function Hud({ attributes }: { attributes: Attribute[] }) {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {attributes.map((item, i) => {
        const s1 = seg(item.anchor, item.elbow);
        const s2 = seg(item.elbow, item.end);
        const d = i * 0.07;
        return (
          <g key={item.id}>
            <motion.circle
              cx={item.anchor[0]} cy={item.anchor[1]} fill="#f4efff"
              initial={{ r: 0 }} animate={{ r: 6 }} transition={{ delay: d, duration: 0.18 }}
            />
            <motion.circle
              cx={item.anchor[0]} cy={item.anchor[1]} fill="none" stroke="#c7b6ee" strokeWidth="2"
              initial={{ r: 8, opacity: 0 }} animate={{ r: 14, opacity: 0.85 }}
              transition={{ delay: d + 0.1, duration: 0.25, ease: "easeOut" }}
            />
            <motion.line
              x1={item.anchor[0]} y1={item.anchor[1]} x2={item.elbow[0]} y2={item.elbow[1]}
              stroke="#c7b6ee" strokeWidth="2.5" strokeDasharray={s1}
              initial={{ strokeDashoffset: s1 }} animate={{ strokeDashoffset: 0 }}
              transition={{ delay: d + 0.05, duration: 0.22, ease: "easeOut" }}
            />
            <motion.line
              x1={item.elbow[0]} y1={item.elbow[1]} x2={item.end[0]} y2={item.end[1]}
              stroke="#c7b6ee" strokeWidth="2.5" strokeDasharray={s2}
              initial={{ strokeDashoffset: s2 }} animate={{ strokeDashoffset: 0 }}
              transition={{ delay: d + 0.26, duration: 0.25, ease: "easeOut" }}
            />
            <motion.line
              x1={item.end[0]} y1={item.end[1] - 10} x2={item.end[0]} y2={item.end[1] + 10}
              stroke="#ede9f5" strokeWidth="2.5"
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
export interface PortraitConfig {
  src: string;
  /** Optional silhouette mask for a photograph with a background. */
  maskSrc?: string;
  width: number;
  height: number;
  attributes: Attribute[];
  id: string;
  label: string;
  hint: string;
}

const homeConfig: PortraitConfig = {
  src: "/yashas-about-transparent.png",
  width: IMG_W,
  height: IMG_H,
  attributes: POLYMATH,
  id: "polymath",
  label: "Explore Yashas’s six disciplines",
  hint: "to reveal the polymath",
};

export default function PolymathPortrait({ onActiveChange, config = homeConfig }: { onActiveChange?: (active: boolean) => void; config?: PortraitConfig }) {
  const { src, maskSrc, width, height, attributes, id, label, hint } = config;
  const portraitMask = maskSrc ? `${EDGE_FADE}, url("${maskSrc}")` : EDGE_FADE;
  const canvasHeight = Math.round(CANVAS_W * height / width);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Start discipline portraits on entry; pre-trigger the below-fold home portrait.
  const inView = useInView(stageRef, { once: true, amount: "some", margin: "0px 0px 160px 0px" });
  const isHome = config === homeConfig;
  const [imgReady, setImgReady] = useState(false);
  const [done, setDone] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [rawFallback, setRawFallback] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);

  const play = (!isHome || inView) && imgReady && !imageFailed;
  const active = hovered || pinned || focused;

  useEffect(() => { onActiveChange?.(active); }, [active, onActiveChange]);
  useEffect(() => () => { if (leaveTimer.current !== null) clearTimeout(leaveTimer.current); }, []);

  const cancelLeave = () => {
    if (leaveTimer.current !== null) clearTimeout(leaveTimer.current);
    leaveTimer.current = null;
  };

  // Pixelated print-in: draw the image at rising resolutions into a canvas overlay.
  useEffect(() => {
    if (!play || done) return;
    const finish = () => { setAnimating(false); setDone(true); };
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !img || !ctx) {
      const id = window.setTimeout(finish, 0);
      return () => window.clearTimeout(id);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(finish, 0);
      return () => window.clearTimeout(id);
    }

    const off = document.createElement("canvas");
    const octx = off.getContext("2d");
    if (!octx) {
      const id = window.setTimeout(finish, 0);
      return () => window.clearTimeout(id);
    }
    const bufferContext = octx;
    const widths = [10, 16, 26, 42, 70, 120, 200, 340, CANVAS_W];
    let i = 0;
    let timer = 0;

    const draw = (w: number) => {
      const h = Math.max(2, Math.round((w * height) / width));
      off.width = w;
      off.height = h;
      bufferContext.imageSmoothingEnabled = true;
      bufferContext.drawImage(img, 0, 0, w, h);
      ctx.clearRect(0, 0, CANVAS_W, canvasHeight);
      ctx.imageSmoothingEnabled = w >= CANVAS_W;
      ctx.drawImage(off, 0, 0, w, h, 0, 0, CANVAS_W, canvasHeight);
      if (w < 130) {
        for (let b = 0; b < 4; b++) {
          const y = Math.random() * canvasHeight;
          const bh = canvasHeight * (0.02 + Math.random() * 0.04);
          const shift = (Math.random() - 0.5) * CANVAS_W * 0.16;
          ctx.drawImage(canvas, 0, y, CANVAS_W, bh, shift, y, CANVAS_W, bh);
        }
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = `rgba(139, 92, 246, ${0.45 * (1 - w / 130)})`;
        ctx.fillRect(0, 0, CANVAS_W, canvasHeight);
        ctx.globalCompositeOperation = "source-over";
      }
    };

    const next = () => {
      try {
        draw(widths[i]);
        if (i === 0) setAnimating(true);
        i += 1;
        timer = window.setTimeout(i < widths.length ? next : finish, i < widths.length ? 115 : 180);
      } catch {
        finish();
      }
    };
    // Never hide the actual image until a canvas frame has been drawn.
    const frame = window.requestAnimationFrame(next);
    const watchdog = window.setTimeout(() => { window.clearTimeout(timer); finish(); }, 2000);
    return () => { window.cancelAnimationFrame(frame); window.clearTimeout(timer); window.clearTimeout(watchdog); };
  }, [play, done, width, height, canvasHeight]);

  const setImg = (el: HTMLImageElement | null) => {
    imgRef.current = el;
    // The server-rendered <img> can finish loading before React attaches onLoad.
    if (el && el.complete && el.naturalWidth > 0) queueMicrotask(() => setImgReady(true));
  };

  return (
    <div className="relative w-[min(76vw,520px)] lg:w-[min(90vw,520px)]" style={{ overflow: "visible" }}>
      <div
        className="glow-blob"
        style={{ width: "500px", height: "500px", bottom: "-60px", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(139,92,246,0.22) 0%,transparent 60%)", zIndex: 0 }}
        aria-hidden="true"
      />

      <motion.div
        ref={stageRef}
        id={id}
        className="about-photo-stage polymath-stage relative z-10 w-full max-w-[520px]"
        style={{ overflow: "visible", transformOrigin: "center center" }}
        animate={{ scale: active ? 1.015 : 1 }}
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
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: portraitMask,
              WebkitMaskComposite: maskSrc ? "source-in, source-in, source-in, source-in" : "source-in, source-in, source-in",
              maskImage: portraitMask,
              maskComposite: maskSrc ? "intersect, intersect, intersect, intersect" : "intersect, intersect, intersect",
              ...(maskSrc ? { maskSize: "100% 100%", maskRepeat: "no-repeat" } : {}),
            }}
          >
          <Image
            ref={setImg}
            src={src}
            alt="Yashas M N"
            width={width}
            height={height}
            sizes="(min-width: 1024px) 520px, 90vw"
            loading={isHome ? "lazy" : "eager"}
            fetchPriority={isHome ? "auto" : "high"}
            onLoad={() => setImgReady(true)}
            onError={() => {
              // Optimizer could not fetch a remote image: retry once with the original file.
              if (src.startsWith("https://") && !rawFallback) { setRawFallback(true); return; }
              setImageFailed(true); setAnimating(false); setDone(true);
            }}
            unoptimized={rawFallback}
            className="h-auto w-full object-contain"
            style={{ opacity: imageFailed || animating ? 0 : 1, transition: animating ? "none" : "opacity 0.3s ease" }}
          />

          {imageFailed && <div role="status" className="absolute inset-0 grid place-items-center px-8 text-center text-sm text-[#b3a6cb]">Portrait unavailable. The profile is still accessible.</div>}

          {!done && (
            <motion.canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={canvasHeight}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={animating ? { clipPath: "inset(0 0 0% 0)" } : undefined}
              transition={{ duration: 1.1, ease: "linear" }}
            />
          )}

          {animating && !done && (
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
            aria-controls={`${id}-disciplines`}
            aria-label={label}
            className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-violet-400"
            onClick={() => {
              if (active) { cancelLeave(); setPinned(false); setHovered(false); setFocused(false); }
              else setPinned(true);
            }}
          />
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="xMidYMid meet"
            overflow="visible"
            aria-hidden="true"
          >
            <AnimatePresence>{active && <Hud attributes={attributes} />}</AnimatePresence>
          </svg>
        </div>
        <nav
          id={`${id}-disciplines`}
          aria-label={label}
          hidden={!active}
          className="polymath-links"
        >
          {active && attributes.map((item, i) => {
            const style = {
                "--hud-x": `${(item.end[0] + (item.side === "right" ? 14 : -14)) / width * 100}%`,
                "--hud-y": `${item.end[1] / height * 100}%`,
                "--hud-shift": item.side === "right" ? "0%" : "-100%",
                "--hud-delay": `${0.42 + i * 0.07}s`,
              } as CSSProperties;
            const text = config === homeConfig ? item.text.charAt(0) + item.text.slice(1).toLowerCase() : item.text;
            const href = item.href ?? (config === homeConfig ? `/${item.id}` : undefined);
            return href ? (
              <Link key={item.id} href={href} className="polymath-link" style={style}>{text}</Link>
            ) : (
              <span key={item.id} className="polymath-link portrait-fact" style={style}>{text}</span>
            );
          })}
        </nav>
      </motion.div>

      <p
        className="relative z-10 mt-6 text-center text-[13px] tracking-wide text-[#8f83a3] transition-opacity duration-300 lg:text-right"
        style={{ opacity: !animating && !active ? 1 : 0 }}
        aria-hidden="true"
      >
        <span className="pointer-coarse:hidden">Hover</span>
        <span className="hidden pointer-coarse:inline">Tap</span> {hint}
      </p>
    </div>
  );
}
