"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Search, Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ScrambleText from "@/components/home/ScrambleText";
import { entries, genres, directors, type DiaryEntry, type DiaryGenre } from "@/data/screenDiary";
import s from "./screenDiary.module.css";

const fmt = (n:number) => String(n).padStart(2,"0");
const palette: Record<DiaryGenre, string> = {
 "Crime & heist":"#8d405c", "Psychological & mystery":"#8060a9", "Science fiction":"#477caa", "Action & epic":"#a0754e",
 "Drama & history":"#8b6e7d", "Comedy & romance":"#9c637e", "Anime & adventure":"#557fa1", "Horror & supernatural":"#655d87",
};
function Poster({work, small=false}:{work:DiaryEntry;small?:boolean}){
 const seed=[...work.id].reduce((n,c)=>n+c.charCodeAt(0),0);
 return <div aria-hidden="true" className={s.poster+(small?" "+s.small:"")} data-genre={work.genre} style={{"--tint":palette[work.genre],"--angle":(seed%75-37)+"deg","--shift":(seed%31-15)+"%"} as CSSProperties}>
   <div className={s.art}><i/><i/><i/></div>
   <div className={s.posterTop}><span>SCREEN DIARY</span><span>{work.year.slice(0,4)}</span></div>
   <div className={s.posterTitle}>{work.title}</div>
   <div className={s.posterBottom}><span>{work.format}</span><span>{work.favourite?"✦":"YMN"}</span></div>
 </div>;
}

export default function ScreenDiary(){
 const [genre,setGenre]=useState<DiaryGenre>(genres[0]);
 const [director,setDirector]=useState("");
 const [query,setQuery]=useState("");
 const [activeId,setActiveId]=useState("pulp-fiction");
 const [showDirectors,setShowDirectors]=useState(false);
 const reduced=useReducedMotion();
 const strip=useRef<HTMLDivElement>(null);
 const touch=useRef<{x:number;y:number}|null>(null);
 const visible=entries.filter(e=>director?e.directors.includes(director):e.genre===genre);
 const current=visible.find(e=>e.id===activeId)??visible[0];
 const index=visible.indexOf(current);
 const orderedDirectors=[...directors].sort((a,b)=>entries.filter(e=>e.directors.includes(b)).length-entries.filter(e=>e.directors.includes(a)).length||a.localeCompare(b));
 const matching=orderedDirectors.filter(d=>d.toLowerCase().includes(query.trim().toLowerCase()));
 function chooseGenre(g:DiaryGenre){setGenre(g);setDirector("");setActiveId("");}
 function chooseDirector(d:string){setDirector(d);setActiveId("");setShowDirectors(false);}
 function step(n:number){if(visible.length)setActiveId(visible[(index+n+visible.length)%visible.length].id);}
 function chooseFavourite(e:DiaryEntry){setDirector("");setGenre(e.genre);setActiveId(e.id);}
 useEffect(()=>{
  const el=strip.current,b=el?.querySelector<HTMLElement>('[aria-current="true"]');
  if(el&&b)el.scrollTo({left:Math.max(0,b.offsetLeft-(el.clientWidth-b.clientWidth)/2),behavior:reduced?"auto":"smooth"});
 },[current?.id,reduced]);
 return <section id="screen-diary" className={s.section+" section-padding scroll-mt-24"} aria-labelledby="screen-diary-heading">
  <div className="site-container">
   <header className={s.header}><div><p className="eyebrow">// 02 — Cinema I enjoy</p><h2 id="screen-diary-heading" className="section-heading"><ScrambleText text="Screen Diary" play duration={850}/></h2><p className={s.intro}>A personal collection of films, series and anime. Explore by genre, or follow a director through their work.</p></div><div className={s.total}><strong>{fmt(entries.length)}</strong><span>TITLES / PERSONAL SELECTION</span></div></header>
   <div className={s.favourites}><span className={s.micro}>PERSONAL PICKS</span>{entries.filter(e=>e.favourite).sort((a,b)=>Number(b.id==="one-piece")-Number(a.id==="one-piece")).map(e=><button type="button" key={e.id} onClick={()=>chooseFavourite(e)}><Star size={12}/>{e.title}</button>)}</div>
   <div className={s.genres} role="group" aria-label="Browse by genre">{genres.map(g=><button key={g} type="button" aria-pressed={!director&&genre===g} onClick={()=>chooseGenre(g)}>{g}<small>{entries.filter(e=>e.genre===g).length}</small></button>)}</div>
   <div className={s.layout}>
    <aside className={s.sidebar}>
     <button type="button" className={s.mobileToggle} aria-expanded={showDirectors} onClick={()=>setShowDirectors(v=>!v)}>Directors <span>{showDirectors?"−":"+"}</span></button>
     <div className={s.sidebarInner+(showDirectors?" "+s.expanded:"")}><p className={s.micro}>// DIRECTOR INDEX</p><label className={s.search}><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a director" aria-label="Find a director"/></label>
     <button className={s.all} type="button" aria-pressed={!director} onClick={()=>chooseDirector("")}>Browse by genre <span>↗</span></button>
     <div className={s.directors}>{matching.map(d=><button key={d} type="button" aria-pressed={director===d} onClick={()=>chooseDirector(d)}><span>{d}</span><small>{fmt(entries.filter(e=>e.directors.includes(d)).length)}</small></button>)}{!matching.length&&<p className={s.empty}>No matching directors.</p>}</div>
     <p className={s.sideNote}>Series credits list representative directors. Genre groups are curated.</p></div>
    </aside>
    <div className={s.main}>
     <div className={s.topbar}><span>{director?"DIRECTOR / "+director:"GENRE / "+genre}</span><span>{fmt(index+1)} / {fmt(visible.length)}</span></div>
     {current&&<div className={s.viewer} tabIndex={0} aria-label="Screen Diary. Use left and right arrow keys to browse." onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();step(e.key==="ArrowRight"?1:-1);}}} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;touch.current=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);}}>
      <AnimatePresence initial={false} mode="wait"><motion.div className={s.feature} key={current.id} initial={reduced?false:{opacity:0,y:7}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.2}}>
       <div className={s.visual}><Poster work={current}/></div><div className={s.details}><p className={s.micro}>{current.format} / {current.year}</p><h3>{current.title}</h3><p className={s.credit}><span>{current.directors.length>1?"Directors":"Director"}</span>{current.directors.join(" · ")}{["one-piece","money-heist","himym"].includes(current.id)?" (selected)":""}</p><div className={s.tags}>{current.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{current.note&&<p className={s.note}>{current.note}</p>}{current.favourite&&<p className={s.pick}><Star size={15} fill="currentColor"/>{current.favourite}</p>}<div className={s.controls}><button type="button" aria-label="Previous title" disabled={visible.length<2} onClick={()=>step(-1)}><ArrowLeft size={19}/></button><span>{fmt(index+1)} / {fmt(visible.length)}</span><button type="button" aria-label="Next title" disabled={visible.length<2} onClick={()=>step(1)}><ArrowRight size={19}/></button></div></div>
      </motion.div></AnimatePresence>
     </div>}
     <div className={s.guideHead}><span>SELECT A TITLE</span><span>SWIPE / ← →</span></div>
     <div className={s.strip} ref={strip} role="group" aria-label="Title guide">{visible.map(e=><button type="button" key={e.id} aria-current={e.id===current?.id?"true":undefined} onClick={()=>setActiveId(e.id)}><Poster work={e} small/><span>{e.title}</span></button>)}</div>
     <div className={s.track} aria-hidden="true"><i style={{width:100/Math.max(visible.length,1)+"%",left:Math.max(index,0)*100/Math.max(visible.length,1)+"%"}}/></div>
     <p className={s.caption}>Original typographic title treatments · not official movie posters.</p>
    </div>
   </div>
  </div>
 </section>;
}
