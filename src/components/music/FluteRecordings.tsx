"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import ScrambleText from "@/components/home/ScrambleText";
import { recordings, fluteFolder } from "@/data/recordings";
import s from "./recordings.module.css";

type Recording = typeof recordings[number];
const fmt = (n:number) => String(n).padStart(2,"0");
export default function FluteRecordings() {
  const [selected,setSelected]=useState<Recording|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    if(selected && dialog.current && !dialog.current.open)dialog.current.showModal();
  },[selected]);
  function close(){dialog.current?.close();setSelected(null);}
  return <section id="flute-recordings" className={s.section+" section-padding scroll-mt-24"} aria-labelledby="recordings-heading">
    <div className="site-container">
      <header className={s.header}><div><p className="eyebrow">// 01 — Personal recordings</p><h2 id="recordings-heading" className="section-heading"><ScrambleText text="Flute Sessions" play duration={850}/></h2><p className={s.intro}>Melodies I enjoy learning and playing on the flute.</p></div><span className={s.count}>{fmt(recordings.length)} RECORDINGS / SELF-TAUGHT</span></header>
      <div className={s.collection}>
        <div className={s.art} aria-hidden="true"><svg viewBox="0 0 320 220" fill="none"><g stroke="#a78bfa" strokeOpacity=".18">{[36,64,92,120,148,176].map(y=><path key={y} d={"M16 "+y+"H304"}/>)}</g><g transform="translate(160 110) rotate(-25)"><rect x="-135" y="-10" width="270" height="20" rx="7" stroke="#c4b5fd" strokeWidth="1.5"/><path d="M-120-10v20m240-20v20M-112-10v20m224-20v20" stroke="#c4b5fd"/>{[-85,-42,-15,12,39,66,93].map((x,i)=><circle key={x} cx={x} cy="0" r={i===0?4:3.2} fill="#c4b5fd"/>)}</g><circle cx="160" cy="110" r="97" stroke="#a78bfa" strokeOpacity=".22" strokeDasharray="2 6"/></svg><span>INSTRUMENT / FLUTE</span></div>
        <div className={s.list}><div className={s.listHead}><span>RECORDING INDEX</span><span>WATCH / LISTEN</span></div>
          {recordings.map((work,i)=><button key={work.id} type="button" className={s.track} onClick={()=>setSelected(work)} aria-label={"Play flute recording: "+work.title}><span className={s.number}>{fmt(i+1)}</span><span className={s.trackTitle}>{work.title}<small>Flute performance</small></span><span className={s.play}><Play size={17} fill="currentColor" aria-hidden="true"/></span></button>)}
        </div>
      </div>
      <div className={s.archive}><p>Personal video recordings. Playback opens on demand.</p><a href={fluteFolder} target="_blank" rel="noopener noreferrer">Open recordings folder <ArrowUpRight size={14}/></a></div>
    </div>
    <dialog ref={dialog} className={s.dialog} aria-label={selected?"Watch "+selected.title:"Flute recording"} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)close();}}>
      {selected&&<div className={s.player}><header><div><p className="eyebrow">// Flute session</p><h3>{selected.title}</h3></div><button type="button" className={s.close} onClick={close} aria-label="Close recording" autoFocus><X size={22}/></button></header><div className={s.video}><iframe key={selected.id} src={"https://drive.google.com/file/d/"+selected.id+"/preview"} title={selected.title+" flute recording"} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div><footer><span>If the preview is unavailable, open the original recording.</span><a href={selected.url} target="_blank" rel="noopener noreferrer">Open in Google Drive <ArrowUpRight size={14}/></a></footer></div>}
    </dialog>
  </section>;
}
