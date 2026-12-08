"use client";
/* Pre-optimised WebP files; avoid an additional image transcoding pass. */
/* eslint-disable @next/next/no-img-element */
import { Component,lazy,Suspense,useCallback,useEffect,useRef,useState,type ReactNode } from "react";
import { artworkImage,artworks,halls,photoCount,type Artwork } from "@/data/artwork";
import s from "./exhibition.module.css";
const Scene=lazy(()=>import("./GalleryScene"));
class SceneBoundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false};static getDerivedStateFromError(){return {failed:true};}
 componentDidCatch(){this.props.onFailure();}
 render(){return this.state.failed?null:this.props.children;}
}
export default function ArtworkGallery(){
 const [mode,setMode]=useState<"entrance"|"gallery"|"archive">("entrance"),[hallIndex,setHallIndex]=useState(0),[focused,setFocused]=useState(-1),[failed,setFailed]=useState(false);
 const [selected,setSelected]=useState<Artwork|null>(null),[photo,setPhoto]=useState(0),[zoom,setZoom]=useState(false),[filter,setFilter]=useState("all");
 const dialog=useRef<HTMLDialogElement>(null),stage=useRef<HTMLDivElement>(null),hall=halls[hallIndex];
 const [scrollWalk,setScrollWalk]=useState(false);
 const fail=useCallback(()=>{setFailed(true);setMode("archive");},[]);
 function enter(){setFailed(false);setMode(window.matchMedia("(prefers-reduced-motion: reduce)").matches?"archive":"gallery");}
 function open(work:Artwork){setSelected(work);setPhoto(0);setZoom(false);dialog.current?.showModal();}
 const changeHall=useCallback((i:number)=>{setHallIndex((i+halls.length)%halls.length);setFocused(-1);},[]);
 const nextStop=useCallback((d:number)=>{const n=focused+d;if(n>=hall.works.length)changeHall(hallIndex+1);else if(n< -1)changeHall(hallIndex-1);else setFocused(n);},[focused,hall.works.length,hallIndex,changeHall]);
 const wheelAt=useRef(0);
 useEffect(()=>{
  const el=stage.current;
  if(mode!=="gallery"||!scrollWalk||!el)return;
  const walk=(event:WheelEvent)=>{
   if(event.ctrlKey||event.metaKey||Math.abs(event.deltaY)<4)return;
   const d=event.deltaY>0?1:-1;
   // At the ends, release scrolling back to the page; never trap the visitor.
   if((d<0&&hallIndex===0&&focused===-1)||(d>0&&hallIndex===halls.length-1&&focused===hall.works.length-1))return;
   event.preventDefault();
   const now=performance.now();
   if(now-wheelAt.current<700)return;
   wheelAt.current=now;nextStop(d);
  };
  el.addEventListener("wheel",walk,{passive:false});
  return()=>el.removeEventListener("wheel",walk);
 },[mode,scrollWalk,hallIndex,focused,hall.works.length,nextStop]);
 function selectFrame(i:number){if(focused===i)open(hall.works[i]);else setFocused(i);}
 function changePhoto(i:number){if(selected){setPhoto((i+selected.photos.length)%selected.photos.length);setZoom(false);}}
 const visible=filter==="all"?artworks:halls.find(h=>h.id===filter)?.works??[];
 return <section id="artwork" className={s.exhibition+" section-padding scroll-mt-24"} aria-labelledby="artwork-heading">
  <div className="site-container">
   <div className={s.heading}><div><p className={s.eyebrow}>YASHAS M N / PRIVATE EXHIBITION</p><h2 id="artwork-heading">The Infinite Gallery<span>.</span></h2><p>Drawings, memories and imagined worlds — collected on paper.</p></div><div className={s.count}><strong>{artworks.length}</strong> exhibits / {photoCount} photographs</div></div>
   <div className={s.controls} aria-label="Exhibition view"><button type="button" aria-pressed={mode==="gallery"} onClick={enter}>3D exhibition</button><button type="button" aria-pressed={mode==="archive"} onClick={()=>setMode("archive")}>Artwork archive</button></div>
   {mode==="entrance"&&<div className={s.entrance}><div className={s.door} aria-hidden="true"/><div className={s.welcome}><p className={s.eyebrow}>THE EXHIBITION IS OPEN</p><h3>Step inside.</h3><p>Walk through {halls.length} intimate halls. Approach an artwork, then look closer.</p><button type="button" className={s.primary} onClick={enter}>Enter the gallery →</button><button type="button" onClick={()=>setMode("archive")}>Browse without 3D</button></div></div>}
   {mode==="gallery"&&<div className={s.gallery} tabIndex={0} aria-label="Guided exhibition; left and right arrows to move" onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();nextStop(e.key==="ArrowRight"?1:-1);}}}>
    <div className={s.bar}><span>HALL {String(hallIndex+1).padStart(2,"0")} / {halls.length}</span><select aria-label="Jump to hall" value={hallIndex} onChange={e=>changeHall(Number(e.target.value))}>{halls.map((h,i)=><option key={h.id} value={i}>{String(i+1).padStart(2,"0")} — {h.title}</option>)}</select><button type="button" onClick={()=>setMode("entrance")}>Exit 3D</button></div>
    <div ref={stage} className={s.stage}><SceneBoundary onFailure={fail}><Suspense fallback={<div className={s.loading}>Opening exhibition…</div>}><Scene hall={hall} focused={focused} onSelect={selectFrame} onFailure={fail}/></Suspense></SceneBoundary><div className={s.caption} aria-live="polite"><span>{focused<0?"ROOM OVERVIEW":"EXHIBIT "+(focused+1)}</span><strong>{focused<0?hall.title:hall.works[focused].title}</strong></div></div>
    <div className={s.plaques}>{hall.works.map((w,i)=><button key={w.id} type="button" aria-pressed={focused===i} onClick={()=>selectFrame(i)}><span>{String(i+1).padStart(2,"0")}</span>{w.title}<small>{w.photos.length} {w.photos.length===1?"view":"views"}</small></button>)}</div>
    <div className={s.walk}><button type="button" onClick={()=>nextStop(-1)}>← Previous</button><button type="button" onClick={()=>setFocused(-1)}>Room view</button><button type="button" aria-pressed={scrollWalk} onClick={()=>setScrollWalk(v=>!v)}>{scrollWalk?"Scroll walk: on":"Scroll walk: off"}</button>{focused>=0&&<button type="button" className={s.primary} onClick={()=>open(hall.works[focused])}>Inspect artwork ↗</button>}<button type="button" onClick={()=>nextStop(1)}>Next →</button></div>
    <p className={s.hint}>Select a frame or its name to approach it. Select again to inspect. Jump between collections using the hall menu. Enable scroll walk to move with the mouse wheel over the room; scroll outside the room to continue down the page.</p>
   </div>}
   {mode==="archive"&&<div className={s.gallery}>{failed&&<p role="status" className={s.hint}>The 3D view could not run on this device. All artwork is available below.</p>}<div className={s.bar}><h3>Exhibition archive</h3><select aria-label="Filter by hall" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All collections</option>{halls.map(h=><option key={h.id} value={h.id}>{h.title}</option>)}</select></div><div className={s.archive}>{visible.map(w=><button key={w.id} type="button" onClick={()=>open(w)}><div><img src={artworkImage(w)} alt={w.title+" — artwork photograph"} loading="lazy" decoding="async"/></div><strong>{w.title}</strong><span>{w.photos.length} {w.photos.length===1?"view":"views"}</span></button>)}</div></div>}
  </div>
  <dialog ref={dialog} className={s.dialog} aria-label={selected?.title??"Artwork detail"} onClose={()=>{setSelected(null);setZoom(false);}} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}} onKeyDown={e=>{if(e.key==="ArrowLeft")changePhoto(photo-1);if(e.key==="ArrowRight")changePhoto(photo+1);}}>
   {selected&&<div className={s.detail}><header><div><p className={s.eyebrow}>THE INFINITE GALLERY / ARTWORK</p><h3>{selected.title}</h3></div><button type="button" autoFocus aria-label="Close artwork" onClick={()=>dialog.current?.close()}>×</button></header>
    <div className={s.bar}><button type="button" aria-pressed={zoom} onClick={()=>setZoom(v=>!v)}>{zoom?"Fit image":"Magnify +"}</button><span>{photo+1} / {selected.photos.length}</span></div>
    <div className={s.viewer+(zoom?" "+s.zoom:"")}><img key={selected.id+photo} src={artworkImage(selected,photo,"detail")} alt={selected.title+" — photograph "+(photo+1)} decoding="async"/></div>
    {selected.photos.length>1&&<div className={s.walk}><button type="button" aria-label="Previous photograph" onClick={()=>changePhoto(photo-1)}>←</button>{selected.photos.map((_,i)=><button key={i} type="button" aria-pressed={photo===i} aria-label={"View photograph "+(i+1)} onClick={()=>changePhoto(i)}>{i+1}</button>)}<button type="button" aria-label="Next photograph" onClick={()=>changePhoto(photo+1)}>→</button></div>}
    <p className={s.hint}>Related photographs are presented as views, not assumed to be chronological.</p></div>}
  </dialog>
 </section>;
}
