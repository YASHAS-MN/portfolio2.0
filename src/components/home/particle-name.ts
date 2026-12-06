/**
 * Particle name. A solid, glowing name; the cursor opens a soft circle in which the
 * letters turn to outlines and break into a drifting constellation of linked dots.
 *
 * Load-in: dots fly in from a scattered cloud, link up, form the outline, then the
 * solid letters sweep in left to right. Scroll: the name breaks into the same dots
 * and lifts away. Plain Canvas 2D, no WebGL.
 */

export interface ParticleNameOptions {
  canvas: HTMLCanvasElement;
  fontFamily: string;
  text: string;
  /** Called after each layout with the top of the name as a fraction of canvas height. */
  onLayout?: (layout: { top: number }) => void;
}

export interface ParticleNameHandle {
  setScroll(p: number): void;
  setPointer(clientX: number, clientY: number, inside: boolean): void;
  setPaused(paused: boolean): void;
  resize(): void;
  destroy(): void;
}

const MAX_DPR = 1.5;
const FONT_WEIGHT = 700;
const LETTER_SPACING = 0.05; // em
const SAMPLE_STEP = 5; // css px between particle seeds

// Intro timeline (seconds)
const FLY_START = 0.2;
const FLY_DUR = 1.7;
const DELAY_SPREAD = 0.9;
const OUTLINE_IN: [number, number] = [0.8, 1.6];
const OUTLINE_OUT: [number, number] = [2.8, 3.5];
const FILL_SWEEP: [number, number] = [1.8, 3.4];
const INTERACTIVE_AT = 2.8;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

interface Particles {
  n: number;
  hx: Float32Array; hy: Float32Array; // home
  x: Float32Array; y: Float32Array;
  vx: Float32Array; vy: Float32Array;
  stx: Float32Array; sty: Float32Array; // intro start
  dl: Float32Array; // intro delay
  curl: Float32Array; // intro arc
  scx: Float32Array; scy: Float32Array; // scroll scatter vector
  r: Float32Array; // radius
  tone: Uint8Array; // 0 white, 1 lavender, 2 violet
}

export function createParticleName(opts: ParticleNameOptions): ParticleNameHandle | null {
  const { canvas } = opts;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const mk = () => document.createElement("canvas");
  const fillC = mk();
  const strokeC = mk();
  const layerF = mk();
  const layerS = mk();
  const fctx = fillC.getContext("2d");
  const sctx = strokeC.getContext("2d");
  const lf = layerF.getContext("2d");
  const ls = layerS.getContext("2d");
  if (!fctx || !sctx || !lf || !ls) return null;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let P: Particles | null = null;
  let grid = new Int32Array(0);
  let next = new Int32Array(0);
  let linkCount = new Uint8Array(0);

  // pointer / cursor circle
  const ptr = { x: 0, y: 0, inside: false, mx: 0, my: 0, holeR: 0, seeded: false };
  let scrollT = 0;
  let scrollC = 0;

  // bokeh dust
  const sprite = mk();
  sprite.width = sprite.height = 64;
  {
    const sc = sprite.getContext("2d")!;
    const g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(167,139,250,0.9)");
    g.addColorStop(0.45, "rgba(139,92,246,0.35)");
    g.addColorStop(1, "rgba(139,92,246,0)");
    sc.fillStyle = g;
    sc.fillRect(0, 0, 64, 64);
  }
  const motes = Array.from({ length: 22 }, () => ({
    x: Math.random(), y: Math.random(), s: 0.4 + Math.random() * 1.4,
    vx: (Math.random() - 0.5) * 0.004, vy: -0.002 - Math.random() * 0.004,
    a: 0.05 + Math.random() * 0.12, ph: Math.random() * 6.28,
  }));

  // ── layout ────────────────────────────────────────────
  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    W = Math.max(2, Math.round(canvas.clientWidth * dpr));
    H = Math.max(2, Math.round(canvas.clientHeight * dpr));
    for (const c of [canvas, fillC, strokeC, layerF, layerS]) { c.width = W; c.height = H; }

    const narrow = W / H < 0.95;
    const words = opts.text.split(" ");
    const lines = narrow && words.length > 1 ? [words[0], words.slice(1).join(" ")] : [opts.text];
    const font = (s: number) => `${FONT_WEIGHT} ${s}px ${opts.fontFamily}`;

    const measure = (str: string, size: number) => {
      fctx!.font = font(size);
      let w = 0;
      for (const ch of str) w += fctx!.measureText(ch).width + size * LETTER_SPACING;
      return w - size * LETTER_SPACING;
    };
    const widest = Math.max(...lines.map((l) => measure(l, 100)));
    const maxW = W * (narrow ? 0.9 : 0.86);
    const size = Math.min((maxW / widest) * 100, H * (narrow ? 0.17 : 0.26));

    fctx!.font = font(size);
    const m = fctx!.measureText("H");
    const capH = m.actualBoundingBoxAscent || size * 0.7;
    const lineGap = size * 1.12;
    const cy = H * 0.5;
    const firstY = cy - ((lines.length - 1) * lineGap) / 2;

    const paint = (c: CanvasRenderingContext2D, mode: "fill" | "stroke" | "mask") => {
      c.clearRect(0, 0, W, H);
      c.font = font(size);
      c.textBaseline = "alphabetic";
      c.textAlign = "left";
      c.lineJoin = "round";
      lines.forEach((line, li) => {
        const total = measure(line, size);
        let x = (W - total) / 2;
        const y = firstY + li * lineGap + capH / 2;
        for (const ch of line) {
          if (mode === "stroke") {
            c.strokeStyle = "rgba(196,181,253,0.95)";
            c.lineWidth = Math.max(1.2, 1.5 * dpr);
            c.strokeText(ch, x, y);
          } else if (mode === "mask") {
            c.fillStyle = "#fff";
            c.fillText(ch, x, y);
          } else {
            c.shadowColor = "rgba(139,92,246,0.7)";
            c.shadowBlur = 36 * dpr;
            c.fillStyle = "#e9e0ff";
            c.fillText(ch, x, y);
            c.shadowBlur = 10 * dpr;
            c.shadowColor = "rgba(196,181,253,0.8)";
            c.fillStyle = "#faf7ff";
            c.fillText(ch, x, y);
            c.shadowBlur = 0;
          }
          x += c.measureText(ch).width + size * LETTER_SPACING;
        }
      });
    };

    paint(fctx!, "fill");
    paint(sctx!, "stroke");

    // seed particles from the letter shapes
    const mask = mk();
    mask.width = W; mask.height = H;
    const mctx = mask.getContext("2d", { willReadFrequently: true })!;
    paint(mctx, "mask");
    const data = mctx.getImageData(0, 0, W, H).data;
    const step = Math.max(3, Math.round(SAMPLE_STEP * dpr));
    const pts: number[] = [];
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (data[(y * W + x) * 4 + 3] > 200) {
          pts.push(x + (Math.random() - 0.5) * step * 0.8, y + (Math.random() - 0.5) * step * 0.8);
        }
      }
    }
    const n = pts.length / 2;
    const f = () => new Float32Array(n);
    P = {
      n, hx: f(), hy: f(), x: f(), y: f(), vx: f(), vy: f(), stx: f(), sty: f(),
      dl: f(), curl: f(), scx: f(), scy: f(), r: f(), tone: new Uint8Array(n),
    };
    for (let i = 0; i < n; i++) {
      const hx = pts[i * 2];
      const hy = pts[i * 2 + 1];
      P.hx[i] = P.x[i] = hx;
      P.hy[i] = P.y[i] = hy;
      P.stx[i] = hx + (Math.random() - 0.5) * W * 0.9;
      P.sty[i] = hy + (Math.random() - 0.5) * H * 0.75;
      P.dl[i] = (hx / W) * DELAY_SPREAD + Math.random() * 0.25;
      P.curl[i] = (Math.random() - 0.5) * 90 * dpr;
      P.scx[i] = (Math.random() - 0.5) * 520 * dpr;
      P.scy[i] = -(80 + Math.random() * 420) * dpr;
      P.r[i] = (0.9 + Math.random() * 1.5) * dpr;
      P.tone[i] = Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2;
    }
    const link = 70 * dpr;
    const cols = Math.ceil(W / link) + 1;
    const rows = Math.ceil(H / link) + 1;
    grid = new Int32Array(cols * rows);
    next = new Int32Array(n);
    linkCount = new Uint8Array(n);

    opts.onLayout?.({ top: (firstY - capH / 2) / H });
  }

  // ── frame ─────────────────────────────────────────────
  let time = 0;
  let last = 0;
  let raf = 0;
  let paused = false;
  let destroyed = false;

  const TONES = ["255,255,255", "216,200,255", "167,139,250"];

  function drawLinks(
    ids: number[], link: number, maxPer: number, alphaOf: (i: number) => number, strength: number,
  ) {
    if (!P || ids.length === 0) return;
    const cols = Math.ceil(W / link) + 1;
    const rows = Math.ceil(H / link) + 1;
    if (grid.length < cols * rows) grid = new Int32Array(cols * rows);
    grid.fill(-1, 0, cols * rows);
    for (const i of ids) linkCount[i] = 0;
    const buckets: number[][] = [[], [], []];
    const l2 = link * link;
    for (const i of ids) {
      const cx = clamp(Math.floor(P.x[i] / link), 0, cols - 1);
      const cy = clamp(Math.floor(P.y[i] / link), 0, rows - 1);
      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const gx = cx + ox;
          const gy = cy + oy;
          if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
          for (let j = grid[gy * cols + gx]; j !== -1; j = next[j]) {
            if (linkCount[i] >= maxPer) break;
            if (linkCount[j] >= maxPer) continue;
            const dx = P.x[i] - P.x[j];
            const dy = P.y[i] - P.y[j];
            const d2 = dx * dx + dy * dy;
            if (d2 > l2 || d2 < 4) continue;
            const a = (1 - Math.sqrt(d2) / link) * Math.min(alphaOf(i), alphaOf(j)) * strength;
            if (a < 0.03) continue;
            const b = a > 0.45 ? 2 : a > 0.2 ? 1 : 0;
            buckets[b].push(P.x[i], P.y[i], P.x[j], P.y[j]);
            linkCount[i]++;
            linkCount[j]++;
          }
        }
      }
      next[i] = grid[cy * cols + cx];
      grid[cy * cols + cx] = i;
    }
    ctx!.lineWidth = Math.max(1, 0.9 * dpr);
    const alphas = [0.16, 0.34, 0.6];
    for (let b = 0; b < 3; b++) {
      const arr = buckets[b];
      if (!arr.length) continue;
      ctx!.strokeStyle = `rgba(216,200,255,${alphas[b]})`;
      ctx!.beginPath();
      for (let k = 0; k < arr.length; k += 4) {
        ctx!.moveTo(arr[k], arr[k + 1]);
        ctx!.lineTo(arr[k + 2], arr[k + 3]);
      }
      ctx!.stroke();
    }
  }

  function frame(now: number) {
    raf = 0;
    if (destroyed || paused || !P) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    time += dt;
    const f = dt * 60;

    const intro = time - FLY_START;
    const introDone = time > 3.5;

    scrollC += (scrollT - scrollC) * Math.min(1, 0.2 * f);
    const sc = scrollC;

    // cursor circle
    const R = Math.max(90 * dpr, H * 0.15);
    if (!ptr.seeded) { ptr.mx = ptr.x; ptr.my = ptr.y; }
    ptr.mx += (ptr.x - ptr.mx) * Math.min(1, 0.2 * f);
    ptr.my += (ptr.y - ptr.my) * Math.min(1, 0.2 * f);
    const wantR = ptr.inside && time > INTERACTIVE_AT && sc < 0.5 ? R : 0;
    ptr.holeR += (wantR - ptr.holeR) * Math.min(1, (wantR > ptr.holeR ? 0.14 : 0.09) * f);
    if (ptr.holeR < 0.5) ptr.holeR = 0;
    const holeR = ptr.holeR;

    const { n, hx, hy, x, y, vx, vy } = P;
    const active: number[] = [];
    const damp = Math.pow(0.9, f);
    const pushR = holeR * 1.2;
    const pushR2 = pushR * pushR;
    const sc2 = sc * sc;

    for (let i = 0; i < n; i++) {
      if (time < FLY_START + DELAY_SPREAD + 0.25 + FLY_DUR && intro < DELAY_SPREAD + 0.25 + FLY_DUR) {
        // scripted flight
        const e = easeOut(clamp((intro - P.dl[i]) / FLY_DUR));
        const arc = Math.sin(e * Math.PI) * P.curl[i];
        x[i] = P.stx[i] + (hx[i] - P.stx[i]) * e + arc;
        y[i] = P.sty[i] + (hy[i] - P.sty[i]) * e - arc * 0.5;
        vx[i] = vy[i] = 0;
        continue;
      }
      const tx = hx[i] + P.scx[i] * sc2;
      const ty = hy[i] + P.scy[i] * sc2;
      let ax = (tx - x[i]) * 0.012;
      let ay = (ty - y[i]) * 0.012;
      if (holeR > 0) {
        const dx = x[i] - ptr.mx;
        const dy = y[i] - ptr.my;
        const d2 = dx * dx + dy * dy;
        if (d2 < pushR2) {
          const d = Math.sqrt(d2) + 0.001;
          const k = 1 - d / pushR;
          const s = k * k * 1.5 * dpr;
          ax += (dx / d) * s + (-dy / d) * s * 0.55;
          ay += (dy / d) * s + (dx / d) * s * 0.55;
          ax += Math.sin(time * 2.3 + i) * 0.05 * k * dpr;
          ay += Math.cos(time * 1.9 + i * 1.7) * 0.05 * k * dpr;
        }
      }
      vx[i] = (vx[i] + ax * f) * damp;
      vy[i] = (vy[i] + ay * f) * damp;
      x[i] += vx[i] * f;
      y[i] += vy[i] * f;
    }

    // ── draw ──
    ctx!.globalCompositeOperation = "source-over";
    ctx!.globalAlpha = 1;
    ctx!.clearRect(0, 0, W, H);

    // bokeh
    for (const m of motes) {
      m.x += m.vx * dt * 6; m.y += m.vy * dt * 6;
      if (m.y < -0.1) { m.y = 1.1; m.x = Math.random(); }
      if (m.x < -0.1) m.x = 1.1; else if (m.x > 1.1) m.x = -0.1;
      const s = m.s * 90 * dpr;
      ctx!.globalAlpha = m.a * (0.6 + 0.4 * Math.sin(time * 0.6 + m.ph)) * (1 - sc * 0.6);
      ctx!.drawImage(sprite, m.x * W - s / 2, m.y * H - s / 2, s, s);
    }
    ctx!.globalAlpha = 1;

    // solid letters (sweep in during intro, hole at the cursor)
    const fillAlpha = clamp(1 - sc * 1.5);
    if (fillAlpha > 0.01) {
      lf!.globalCompositeOperation = "source-over";
      lf!.clearRect(0, 0, W, H);
      lf!.drawImage(fillC, 0, 0);
      if (!introDone) {
        const t = smooth(FILL_SWEEP[0], FILL_SWEEP[1], time);
        const feather = W * 0.14;
        const front = -feather + t * (W + feather * 1.2);
        const g = lf!.createLinearGradient(front - feather, 0, front, 0);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        lf!.globalCompositeOperation = "destination-in";
        lf!.fillStyle = g;
        lf!.fillRect(0, 0, W, H);
      }
      if (holeR > 0) {
        const g = lf!.createRadialGradient(ptr.mx, ptr.my, holeR * 0.5, ptr.mx, ptr.my, holeR);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        lf!.globalCompositeOperation = "destination-out";
        lf!.fillStyle = g;
        lf!.fillRect(ptr.mx - holeR, ptr.my - holeR, holeR * 2, holeR * 2);
      }
      ctx!.globalAlpha = fillAlpha;
      ctx!.drawImage(layerF, 0, 0);
      ctx!.globalAlpha = 1;
    }

    // outlines: intro reveal, then only inside the cursor circle
    const introOutline = smooth(OUTLINE_IN[0], OUTLINE_IN[1], time) * (1 - smooth(OUTLINE_OUT[0], OUTLINE_OUT[1], time));
    if (introOutline > 0.01) {
      ctx!.globalAlpha = introOutline * (1 - sc);
      ctx!.drawImage(strokeC, 0, 0);
      ctx!.globalAlpha = 1;
    }
    if (holeR > 0) {
      ls!.globalCompositeOperation = "source-over";
      ls!.clearRect(0, 0, W, H);
      ls!.drawImage(strokeC, 0, 0);
      const g = ls!.createRadialGradient(ptr.mx, ptr.my, holeR * 0.45, ptr.mx, ptr.my, holeR * 1.1);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ls!.globalCompositeOperation = "destination-in";
      ls!.fillStyle = g;
      ls!.fillRect(0, 0, W, H);
      ctx!.globalAlpha = 0.9;
      ctx!.drawImage(layerS, 0, 0);
      ctx!.globalAlpha = 1;
    }

    // dots + links
    const flying = intro < DELAY_SPREAD + 0.25 + FLY_DUR;
    const alphaArr = new Float32Array(n);
    const buckets: number[][] = [[], [], [], [], [], []]; // tone*2 + (bright?1:0)
    for (let i = 0; i < n; i++) {
      let a: number;
      if (flying) {
        const e = clamp((intro - P.dl[i]) / FLY_DUR);
        a = clamp(time / 0.6) * (1 - smooth(0.82, 1, e)) * 0.95;
      } else {
        const d = Math.hypot(x[i] - hx[i], y[i] - hy[i]);
        a = clamp(d / (16 * dpr)) * 0.95;
      }
      alphaArr[i] = a;
      if (a > 0.04) {
        active.push(i);
        buckets[P.tone[i] * 2 + (a > 0.55 ? 1 : 0)].push(i);
      }
    }
    const alphaOf = (i: number) => alphaArr[i];
    if (flying) drawLinks(active, 64 * dpr, 2, alphaOf, 0.9);
    else drawLinks(active, 38 * dpr, 3, alphaOf, 1);

    ctx!.globalCompositeOperation = "lighter";
    for (let b = 0; b < 6; b++) {
      const ids = buckets[b];
      if (!ids.length) continue;
      ctx!.fillStyle = `rgba(${TONES[b >> 1]},${b & 1 ? 0.95 : 0.55})`;
      ctx!.beginPath();
      for (const i of ids) {
        ctx!.moveTo(x[i] + P.r[i], y[i]);
        ctx!.arc(x[i], y[i], P.r[i], 0, 6.2832);
      }
      ctx!.fill();
    }
    ctx!.globalCompositeOperation = "source-over";

    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (!raf && !destroyed && !paused) { last = 0; raf = requestAnimationFrame(frame); }
  }

  layout();
  start();

  return {
    setScroll(p) { scrollT = clamp(p); },
    setPointer(cx, cy, inside) {
      const r = canvas.getBoundingClientRect();
      ptr.x = ((cx - r.left) / r.width) * W;
      ptr.y = ((cy - r.top) / r.height) * H;
      if (inside && !ptr.inside && !ptr.seeded) { ptr.mx = ptr.x; ptr.my = ptr.y; }
      if (inside) ptr.seeded = true;
      ptr.inside = inside;
    },
    setPaused(p) {
      paused = p;
      if (p) { cancelAnimationFrame(raf); raf = 0; } else start();
    },
    resize() { layout(); },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
