"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ScrambleText from "@/components/home/ScrambleText";
import { edits, editingFolder } from "@/data/editing";
import s from "./editing.module.css";

type Edit = typeof edits[number];
const fmt = (n:number)=>String(n).padStart(2,"0");
const number = (work:Edit)=>edits.findIndex(e=>e.id===work.id)+1;
export default function EditShowcase(){
  const [query,setQuery]=useState("");
  const [activeId,setActiveId]=useState<string>(edits[0].id);
  const [watching,setWatching]=useState<Edit|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const rail=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const visible=edits.filter(e=>e.title.toLowerCase().includes(query.trim().toLowerCase()));
  const current=visible.find(e=>e.id===activeId)??visible[0];
  const index=visible.indexOf(current);
  function step(n:number){if(visible.length)setActiveId(visible[(index+n+visible.length)%visible.length].id);}
  useEffect(()=>{const el=rail.current,b=el?.querySelector<HTMLElement>('[aria-current="true"]');if(el&&b)el.scrollTo({left:Math.max(0,b.offsetLeft-(el.clientWidth-b.clientWidth)/2),behavior:reduced?"auto":"smooth"});},[current?.id,reduced]);
  useEffect(()=>{if(watching&&dialog.current&&!dialog.current.open)dialog.current.showModal();},[watching]);
  function close(){dialog.current?.close();setWatching(null);}
  return <section id="edit-showcase" className={s.section+" section-padding scroll-mt-24"} aria-labelledby="edit-heading"><div className="site-container">
    <header className={s.header}><div><p className="eyebrow">// 01 — Personal work</p><h2 id="edit-heading" className="section-heading"><ScrambleText text="The Cutting Room" play duration={850}/></h2><p className={s.intro}>A collection of my personal edits and experiments with moving images.</p></div><a className={s.external} href={editingFolder} target="_blank" rel="noopener noreferrer">Full archive <ArrowUpRight size={15}/></a></header>
    <div className={s.toolbar}><label className={s.search}><Search size={15}/><input aria-label="Find an edit" placeholder="Find an edit" value={query} onChange={e=>setQuery(e.target.value)}/></label><span>{fmt(visible.length)} / {fmt(edits.length)} CLIPS</span></div>
    {current?<div className={s.workspace}>
      <div className={s.monitor} tabIndex={0} aria-label="Edit preview. Use arrow keys to browse." onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();step(e.key==="ArrowRight"?1:-1);}}}>
        <div className={s.monitorBar}><span>PROGRAM / CLIP {fmt(number(current))}</span><span>PREVIEW</span></div>
        <AnimatePresence mode="wait" initial={false}><motion.div key={current.id} className={s.screen} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.22}}>
          <div className={s.safeArea} aria-hidden="true"/><div className={s.screenIndex} aria-hidden="true">{fmt(number(current))}</div><span className={s.micro}>YMN / PERSONAL EDIT</span><h3>{current.title}</h3><button type="button" className={s.watch} onClick={()=>setWatching(current)}><Play size={17} fill="currentColor"/> Watch edit</button>
        </motion.div></AnimatePresence>
        <div className={s.transport}><button type="button" onClick={()=>step(-1)} aria-label="Previous edit" disabled={visible.length<2}><ArrowLeft size={17}/></button><span>{fmt(index+1)} / {fmt(visible.length)}</span><button type="button" onClick={()=>step(1)} aria-label="Next edit" disabled={visible.length<2}><ArrowRight size={17}/></button><a href={current.url} target="_blank" rel="noopener noreferrer" aria-label="Open selected edit in Drive"><ArrowUpRight size={17}/></a></div>
      </div>
      <aside className={s.bin}><div className={s.monitorBar}><span>MEDIA BIN</span><span>{fmt(visible.length)}</span></div><div className={s.binList}>{visible.map(e=><button type="button" key={e.id} aria-current={e.id===current.id?"true":undefined} onClick={()=>setActiveId(e.id)}><small>{fmt(number(e))}</small><span>{e.title}</span><Play size={13}/></button>)}</div></aside>
    </div>:<p className={s.empty}>No edits match your search. <button type="button" onClick={()=>setQuery("")}>Clear search</button></p>}
    {current&&<div className={s.timeline}><div className={s.monitorBar}><span>CLIP SEQUENCE / SELECT TO PREVIEW</span><span>NOT TO TIME SCALE</span></div><div className={s.rail} ref={rail}>{visible.map(e=><button type="button" key={e.id} aria-current={e.id===current.id?"true":undefined} onClick={()=>setActiveId(e.id)}><span>{fmt(number(e))}</span><strong>{e.title}</strong><i aria-hidden="true"/></button>)}</div></div>}
    <p className={s.caption}>Original title treatments · videos are streamed from Google Drive on demand.</p>
  </div>
  <dialog ref={dialog} className={s.dialog} aria-label={watching?"Watch "+watching.title:"Edit player"} onClose={()=>setWatching(null)} onClick={e=>{if(e.target===e.currentTarget)close();}}>
    {watching&&<div className={s.player}><header><div><p className="eyebrow">// Now playing</p><h3>{watching.title}</h3></div><button type="button" className={s.close} aria-label="Close player" onClick={close} autoFocus><X size={22}/></button></header><div className={s.video}><iframe key={watching.id} title={watching.title+" video player"} src={"https://drive.google.com/file/d/"+watching.id+"/preview"} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div><footer><span>PERSONAL EDIT / {fmt(number(watching))}</span><a href={watching.url} target="_blank" rel="noopener noreferrer">Open in Google Drive <ArrowUpRight size={14}/></a></footer></div>}
  </dialog></section>;
}
