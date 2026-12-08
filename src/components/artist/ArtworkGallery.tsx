"use client";

/* The build creates small WebP previews and larger inspection copies. */
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { artworkImage, artworks, halls, photoCount, type Artwork } from "@/data/artwork";
import ScrambleText from "@/components/home/ScrambleText";
import s from "./exhibition.module.css";

const indexOf = (work: Artwork) => artworks.findIndex(item => item.id === work.id);
const fmt = (n: number) => String(n).padStart(2, "0");
const total = artworks.length;
const wrap = (n: number) => (n + total) % total;
const offset = (i: number, active: number) => {
  const d = i - active;
  return d > total / 2 ? d - total : d < -total / 2 ? d + total : d;
};

export default function ArtworkGallery() {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"exhibition" | "archive">("exhibition");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [photo, setPhoto] = useState(0);
  const [zoom, setZoom] = useState(false);
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDivElement>(null);
  useEffect(() => { viewer.current?.scrollTo(0, 0); }, [selected, photo, zoom]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const wheelAt = useRef(0);
  const current = artworks[active];
  const hall = halls.find(item => item.works.some(work => work.id === current.id))!;
  const hallIndex = halls.indexOf(hall);
  const change = useCallback((direction: number) => setActive(i => wrap(i + direction)), []);
  const open = (work: Artwork) => {
    setSelected(work); setPhoto(0); setZoom(false);
    dialog.current?.showModal();
  };
  const nextPhoto = (direction: number) => {
    if (!selected) return;
    setPhoto(i => (i + direction + selected.photos.length) % selected.photos.length);
    setZoom(false);
  };
  useEffect(() => {
    const el = stage.current;
    if (!el || mode !== "exhibition") return;
    // Horizontal trackpad gestures walk the gallery. Vertical page scrolling is never captured.
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) < Math.max(12, Math.abs(e.deltaY))) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelAt.current > 480) {
        wheelAt.current = now; change(e.deltaX > 0 ? 1 : -1);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [mode, change]);
  const visible = filter === "all" ? artworks : halls.find(item => item.id === filter)?.works ?? [];
  return (
    <section id="artwork" className={s.exhibition + " section-padding scroll-mt-24"} aria-labelledby="artwork-heading">
      <div className="site-container">
        <div className={s.header}>
          <div>
            <p className="eyebrow">// 01 — Selected works</p>
            <h2 id="artwork-heading" className="section-heading"><ScrambleText text="The Infinite Gallery" play duration={900} /></h2>
            <p className={s.intro}>A collection of things imagined, observed and drawn by hand.</p>
          </div>
          <div className={s.viewSwitch} role="group" aria-label="Gallery view">
            <button type="button" aria-pressed={mode === "exhibition"} onClick={() => setMode("exhibition")}>Exhibition</button>
            <button type="button" aria-pressed={mode === "archive"} onClick={() => setMode("archive")}>Index <span>{fmt(total)}</span></button>
          </div>
        </div>
      </div>
      {mode === "exhibition" ? (
        <div className={s.gallery}>
          <div className={s.topline}>
            <span className={s.collection}><i aria-hidden="true"/> ARTWORK / {fmt(hallIndex + 1)}</span>
            <select aria-label="Jump to collection" value={hall.id} onChange={e => {
              const next = halls.find(item => item.id === e.target.value);
              if (next) setActive(indexOf(next.works[0]));
            }}>
              {halls.map((item, i) => <option key={item.id} value={item.id}>{fmt(i + 1)} / {item.title}</option>)}
            </select>
            <span className={s.sequence}>{fmt(active + 1)} <span>/</span> {fmt(total)}</span>
          </div>
          <div ref={stage} className={s.stage} tabIndex={0} aria-label="Spatial artwork exhibition. Use arrow keys to browse." onKeyDown={e => {
            if (e.target !== e.currentTarget) return;
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); change(e.key === "ArrowRight" ? 1 : -1); }
            if (e.key === "Enter") { e.preventDefault(); open(current); }
          }} onPointerDown={e => {
            suppressClick.current = false;
            swipe.current = { x: e.clientX, y: e.clientY };
          }} onPointerUp={e => {
            if (!swipe.current) return;
            const dx = e.clientX - swipe.current.x, dy = e.clientY - swipe.current.y;
            swipe.current = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              suppressClick.current = true; change(dx < 0 ? 1 : -1);
            }
          }} onPointerCancel={() => { swipe.current = null; }}>
            <div className={s.ambient} aria-hidden="true"/>
            <div className={s.horizon} aria-hidden="true"/>
            <div className={s.floor} aria-hidden="true"/>
            <div className={s.number} aria-hidden="true">{fmt(active + 1)}</div>
            <div className={s.space}>
              {artworks.map((work, i) => {
                const d = offset(i, active);
                if (Math.abs(d) > 2) return null;
                const direction = Math.sign(d);
                return (
                  <button key={work.id} type="button" tabIndex={d === 0 ? 0 : -1}
                    aria-label={d === 0 ? "Inspect " + work.title : "Approach " + work.title}
                    className={s.art + (d === 0 ? " " + s.active : "") + (Math.abs(d) === 2 ? " " + s.distant : "")}
                    style={{
                      transform: reduced ? `translate(-50%,-50%) translateX(${d * 53}vw) scale(${d === 0 ? 1 : .78})` :
                        `translate(-50%,-50%) translate3d(${d * 33}vw, ${Math.abs(d) * 11}px, ${-Math.abs(d) * 220}px) rotateY(${-direction * 24}deg)`,
                      opacity: d === 0 ? 1 : Math.abs(d) === 1 ? .57 : .19,
                      zIndex: 3 - Math.abs(d)
                    }}
                    onClick={e => {
                      if (suppressClick.current && e.detail !== 0) { suppressClick.current = false; return; }
                      if (i === active) open(work); else setActive(i);
                    }}>
                    <span className={s.artImage}><img src={artworkImage(work)} alt={work.title + " — artwork photograph"} draggable={false} decoding="async" loading="eager"/></span>
                    <span className={s.artLabel}><span>{fmt(i + 1)}</span>{work.title}<span>{fmt(work.photos.length)} VIEWS</span></span>
                  </button>
                );
              })}
            </div>
            <div className={s.sideLeft} aria-hidden="true"/><div className={s.sideRight} aria-hidden="true"/>
            <button className={s.arrow + " " + s.previous} aria-label="Previous artwork" type="button" onClick={() => change(-1)}>←</button>
            <button className={s.arrow + " " + s.next} aria-label="Next artwork" type="button" onClick={() => change(1)}>→</button>
          </div>
          <div className={s.info}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id} className={s.artTitle} initial={reduced ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 1 } : { opacity: 0, y: -5 }} transition={{ duration: .18 }} aria-live="polite">
                <span>{hall.title} <i/> {current.photos.length} {current.photos.length === 1 ? "photograph" : "photographs"}</span>
                <h3>{current.title}</h3>
              </motion.div>
            </AnimatePresence>
            <button type="button" className="about-action-btn about-action-btn-primary" onClick={() => open(current)}>Inspect artwork <span aria-hidden="true">↗</span></button>
          </div>
          <div className={s.timeline}>
            <div className={s.track} role="group" aria-label="Select artwork">
              {artworks.map((work, i) => <button type="button" key={work.id} aria-label={work.title} aria-current={i === active ? "true" : undefined} onClick={() => setActive(i)} className={i === active ? s.tickActive : ""}/>)}
            </div>
            <div className={s.footer}><span>← / → &nbsp;·&nbsp; SWIPE TO EXPLORE</span><span>{fmt(total)} WORKS &nbsp;/&nbsp; {photoCount} PHOTOGRAPHS</span></div>
          </div>
        </div>
      ) : (
        <div className="site-container">
          <div className={s.archiveHeader}><p className="eyebrow">// Artwork index</p><select aria-label="Filter artworks" value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All collections</option>{halls.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></div>
          <div className={s.archive}>
            {visible.map(work => <button key={work.id} type="button" onClick={() => open(work)}><span className={s.archiveImage}><img src={artworkImage(work)} alt={work.title + " — artwork photograph"} loading="lazy" decoding="async"/></span><span className={s.archiveLabel}><small>{fmt(indexOf(work) + 1)}</small><strong>{work.title}</strong><span>↗</span></span></button>)}
          </div>
        </div>
      )}
      <dialog ref={dialog} className={s.dialog} aria-label={selected?.title ?? "Artwork viewer"} onClose={() => { setSelected(null); setZoom(false); }} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} onKeyDown={e => { if (e.key === "ArrowLeft") nextPhoto(-1); if (e.key === "ArrowRight") nextPhoto(1); }}>
        {selected && <div className={s.detail}>
          <header><div><p className="eyebrow">// Artwork {fmt(indexOf(selected) + 1)}</p><h3>{selected.title}</h3></div><button className={s.close} type="button" aria-label="Close artwork" autoFocus onClick={() => dialog.current?.close()}>×</button></header>
          <div className={s.detailControls}><span>{fmt(photo + 1)} / {fmt(selected.photos.length)}</span><button type="button" className="about-action-btn about-action-btn-secondary" aria-pressed={zoom} onClick={() => setZoom(v => !v)}>{zoom ? "Fit image" : "Magnify +"}</button></div>
          <div ref={viewer} className={s.viewer + (zoom ? " " + s.zoom : "")}><img key={selected.id + photo} src={artworkImage(selected, photo, "detail")} alt={selected.title + " — photograph " + (photo + 1)} decoding="async"/></div>
          {selected.photos.length > 1 && <div className={s.photos}><button type="button" onClick={() => nextPhoto(-1)} aria-label="Previous photograph">←</button>{selected.photos.map((_, i) => <button type="button" key={i} aria-label={"View photograph " + (i + 1)} aria-pressed={photo === i} onClick={() => { setPhoto(i); setZoom(false); }}><img src={artworkImage(selected, i)} alt="" loading="lazy"/></button>)}<button type="button" onClick={() => nextPhoto(1)} aria-label="Next photograph">→</button></div>}
        </div>}
      </dialog>
    </section>
  );
}
