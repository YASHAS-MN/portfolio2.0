"use client";

import ScrambleText from "@/components/home/ScrambleText";
import { freeFire, gamingRecords } from "@/data/gaming";
import s from "./gaming.module.css";

function Mark({ kind }: { kind: string }) {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={s.mark}>
    {kind === "blade" ? <><path d="M10 38 34 8l7-1-1 7-29 25M8 28l12 12M6 42l5-5"/><path d="m20 27 15-15"/></> :
    kind === "fortress" ? <><path d="M8 40V17h7v-7h6v7h6v-7h6v7h7v23ZM19 40V29h10v11"/><path d="M8 23h32"/></> :
    kind === "water" ? <><path d="M7 8h10M9 8v25a5 5 0 0 0 10 0V8M27 8h14M29 8v25a5 5 0 0 0 10 0V8M9 23h10M29 17h10M29 25h10"/></> :
    kind === "grid" ? <><rect x="7" y="7" width="34" height="34" rx="2"/><path d="M18 7v34M30 7v34M7 18h34M7 30h34"/><path d="m10 12 2 2 3-4m19 25 2 2 3-4"/></> :
    kind === "tiles" ? <><rect x="7" y="7" width="15" height="15" rx="2"/><rect x="26" y="7" width="15" height="15" rx="2"/><rect x="7" y="26" width="15" height="15" rx="2"/><rect x="26" y="26" width="15" height="15" rx="2"/><path d="M30 33h7m-3.5-3.5v7"/></> :
    kind === "rank" ? <><path d="m24 6 16 11-16 11L8 17Zm-16 19 16 11 16-11M8 33l16 11 16-11"/><path d="m24 11 7 6-7 6-7-6Z"/></> :
    <><circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="5"/><path d="M24 3v11m0 20v11M3 24h11m20 0h11"/></>}
  </svg>;
}

export default function GamingRecords() {
  return <section id="gaming-records" className={s.section+" section-padding scroll-mt-24"} aria-labelledby="gaming-records-heading">
    <div className="site-container">
      <header className={s.header}>
        <div><p className="eyebrow">// 01 — Player log</p><h2 id="gaming-records-heading" className="section-heading"><ScrambleText text="Personal Milestones" play duration={850}/></h2><p className={s.intro}>Different games, different challenges. A record of the milestones I reached playing for myself.</p></div>
        <span className={s.count}><strong>08</strong> GAMES / PERSONAL RECORDS</span>
      </header>
      <article className={s.feature}>
        <div className={s.featureArt} aria-hidden="true"><svg viewBox="0 0 300 240" fill="none"><path d="M150 20 261 76v88l-111 56L39 164V76Z" stroke="currentColor" strokeWidth="1"/><path d="m150 43 88 44v66l-88 44-88-44V87Z" stroke="currentColor" strokeOpacity=".4"/><path d="m106 157 44-89 44 89-44-20Z" stroke="currentColor" strokeWidth="2"/><path d="m150 68 44 89-44-20Z" fill="currentColor" fillOpacity=".12"/><circle cx="150" cy="120" r="112" stroke="currentColor" strokeDasharray="2 8" strokeOpacity=".35"/></svg><span>PERSONAL RECORD / 01</span></div>
        <div className={s.featureBody}><p className={s.micro}>BATTLE ROYALE / SINCE {freeFire.since.toUpperCase()}</p><h3>{freeFire.title}</h3><dl className={s.stats}><div><dt>Highest rank</dt><dd>{freeFire.rank}</dd></div><div><dt>Elite Passes owned</dt><dd>{freeFire.passes}</dd></div></dl><p className={s.note}>{freeFire.passNote}. A personal gaming journey that began in February 2019.</p></div>
      </article>
      <div className={s.tableHead}><span>GAME / CATEGORY</span><span>PERSONAL MILESTONE</span></div>
      <div className={s.records}>
        {gamingRecords.map((game,i)=><article key={game.id} className={s.record}>
          <div className={s.identity}><span className={s.serial}>{String(i+2).padStart(2,"0")}</span><Mark kind={game.symbol}/><div><h3>{game.title}</h3><p>{game.category}</p></div></div>
          <div className={s.achievement}><strong>{game.value}</strong><span>{game.description}</span></div>
        </article>)}
      </div>
      <p className={s.footer}>SELF-REPORTED PERSONAL ACHIEVEMENTS / NO PROFESSIONAL OR ESPORTS CLAIMS</p>
    </div>
  </section>;
}
