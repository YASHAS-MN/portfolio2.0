"use client";

/* Poster images, when supplied, are local optimised assets. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import ScrambleText from "@/components/home/ScrambleText";
import { productions, embedUrl, watchUrl, type Production, type ProductionKind } from "@/data/filmography";
import s from "./filmography.module.css";

const categories = ["All", "Short film", "Theatre", "Reel"] as const;
const fmt = (n: number) => String(n).padStart(2, "0");
const dateLabel = (date: string) => new Intl.DateTimeFormat("en-GB", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
}).format(new Date(date + "T00:00:00Z"));

/** Abstract title art is a navigational identity, not a fabricated movie still or poster. */
function TitleArt({ work, compact = false }: { work: Production; compact?: boolean }) {
  return (
    <div className={s.titleArt + (compact ? " " + s.compact : "")} data-production={work.id} aria-hidden="true">
      {work.poster ? <img src={work.poster} alt="" className={s.poster} loading={compact ? "lazy" : "eager"}/> : (
        <>
          <div className={s.grain}/>
          <div className={s.motif}><i/><i/><i/></div>
          <div className={s.titleType}>{work.title}</div>
        </>
      )}
      {!compact && <div className={s.frameLabel}><span>YMN / CINEMA</span><span>{work.poster ? "POSTER" : "TITLE SEQUENCE"}</span></div>}
    </div>
  );
}

export default function Filmography() {
  const [category, setCategory] = useState<"All" | ProductionKind>("All");
  const [activeId, setActiveId] = useState(productions[0].id);
  const [watching, setWatching] = useState<Production | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const items = productions.filter(work => category === "All" || work.kind === category);
  const current = items.find(work => work.id === activeId) ?? items[0];
  const index = items.indexOf(current);
  const number = productions.findIndex(work => work.id === current.id) + 1;
  function selectCategory(next: "All" | ProductionKind) {
    setCategory(next);
    if (next !== "All" && current.kind !== next) setActiveId(productions.find(work => work.kind === next)!.id);
  }
  function step(direction: number) {
    setActiveId(items[(index + direction + items.length) % items.length].id);
  }
  useEffect(() => {
    const button = strip.current?.querySelector<HTMLElement>('[aria-current="true"]');
    const container = strip.current;
    if (button && container) {
      const left = button.offsetLeft - (container.clientWidth - button.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, left), behavior: reduced ? "auto" : "smooth" });
    }
  }, [current.id, reduced]);
  useEffect(() => {
    const el = dialog.current;
    if (watching && el && !el.open) el.showModal();
  }, [watching]);
  function close() {
    dialog.current?.close();
    setWatching(null);
  }
  return (
    <section id="filmography" className={s.section + " section-padding scroll-mt-24"} aria-labelledby="filmography-heading">
      <div className="site-container">
        <header className={s.header}>
          <div><p className="eyebrow">// 01 — On screen & on stage</p><h2 className="section-heading" id="filmography-heading"><ScrambleText text="Filmography" play duration={850}/></h2></div>
          <p>Five productions. Different forms of storytelling.</p>
        </header>
        <div className={s.toolbar}>
          <div role="group" aria-label="Filter productions" className={s.filters}>
            {categories.map(kind => <button type="button" key={kind} aria-pressed={category === kind} onClick={() => selectCategory(kind)}>{kind === "All" ? "All works" : kind === "Short film" ? "Short films" : kind === "Reel" ? "Reels" : kind}</button>)}
          </div>
          <span className={s.counter}>{fmt(index + 1)} / {fmt(items.length)}</span>
        </div>
        <div className={s.screen} onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); step(event.key === "ArrowLeft" ? -1 : 1); }
        }} tabIndex={0} aria-label="Film showcase. Left and right arrows change production.">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div className={s.screenInner} key={current.id} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .24 }}>
              <div className={s.visual}>
                <TitleArt work={current}/>
                <button type="button" className={s.watch} onClick={() => setWatching(current)} aria-label={"Watch " + current.title}><Play size={19} fill="currentColor"/><span>Watch {current.kind === "Theatre" ? "play" : current.kind === "Reel" ? "reel" : "film"}</span></button>
                <span className={s.visualIndex}>{fmt(number)}</span>
              </div>
              <div className={s.story}>
                <div className={s.meta}><span>{current.kind}</span><span>{dateLabel(current.date)}</span></div>
                <h3>{current.title}</h3>
                <p className={s.logline}>{current.logline}</p>
                <p className={s.synopsis}>{current.synopsis}</p>
                <div className={s.roleList} aria-label="My roles">{current.roles.map(role => <span key={role}>{role}</span>)}</div>
                <p className={s.context}><span>Production / </span>{current.context}</p>
                {current.id === "dvithva" && <div className={s.challenge}><strong>24h</strong><span>SHOOT & POST-PRODUCTION</span></div>}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className={s.transport}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous production" className={s.arrow}><ArrowLeft size={19}/></button>
          <div className={s.strip} ref={strip} role="group" aria-label="Select production">
            {items.map(work => (
              <button type="button" key={work.id} className={s.stripItem} aria-current={work.id === current.id ? "true" : undefined} onClick={() => setActiveId(work.id)}>
                <TitleArt work={work} compact/>
                <span className={s.stripLabel}><span>{fmt(productions.indexOf(work) + 1)}</span>{work.title}</span>
                <span className={s.stripKind}>{work.kind}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => step(1)} aria-label="Next production" className={s.arrow}><ArrowRight size={19}/></button>
        </div>
        <div className={s.details}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current.id} className={s.detailsInner} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}>
              <div><p className="eyebrow">// Behind the production</p><p className={s.note}>{current.productionNote}</p><a href={watchUrl(current)} target="_blank" rel="noopener noreferrer" className={s.source}>Open original video <ArrowUpRight size={14}/></a></div>
              <div><p className="eyebrow">// Credits</p><dl className={s.credits}>{current.credits.map(credit => <div key={credit.role}><dt>{credit.role}</dt><dd>{credit.name}</dd></div>)}</dl></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <dialog ref={dialog} className={s.dialog} aria-label={watching ? "Watch " + watching.title : "Video player"} onClose={() => setWatching(null)} onClick={event => { if (event.target === event.currentTarget) close(); }}>
        {watching && <div className={s.player}>
          <header><div><p className="eyebrow">// Now showing</p><h3>{watching.title}</h3></div><button type="button" className={s.arrow} onClick={close} aria-label="Close player" autoFocus><X size={22}/></button></header>
          <div className={s.videoArea}><iframe key={watching.id} src={embedUrl(watching)} title={watching.title + " video player"} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
          <footer><span>{watching.kind} · {dateLabel(watching.date)}</span><a href={watchUrl(watching)} target="_blank" rel="noopener noreferrer">Open in {watching.video.provider === "youtube" ? "YouTube" : "Google Drive"} <ArrowUpRight size={14}/></a></footer>
        </div>}
      </dialog>
    </section>
  );
}
