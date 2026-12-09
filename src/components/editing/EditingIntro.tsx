"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ScrambleText from "@/components/home/ScrambleText";
import s from "./editing.module.css";

const facts = [
  { label: "Since high school", x: 46, y: 20, ex: 29, ey: 8, side: "left" },
  { label: "Photo & video", x: 53, y: 29, ex: 70, ey: 14, side: "right" },
  { label: "Cinematic vision", x: 41, y: 53, ex: 19, ey: 66, side: "left" },
  { label: "Colour grading", x: 58, y: 55, ex: 78, ey: 69, side: "right" },
  { label: "Personal projects", x: 49, y: 80, ex: 28, ey: 90, side: "left" },
] as const;
const profile = [
  ["Journey", "Since high school"],
  ["Practice", "Photo & video editing"],
  ["Early tools", "VFX Guru · VN Editor · Picsart"],
  ["Progression", "CapCut · DaVinci Resolve"],
  ["Exploring", "Colour grading & cinematic editing"],
  ["Experience", "Personal work, not professional commissions"],
] as const;

export default function EditingIntro() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = hovered || pinned || focused;
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="editing-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true"/>
      <AnimatePresence>{active && <motion.div className="pointer-events-none fixed inset-0 z-30 hidden bg-black/30 backdrop-blur-[5px] lg:block" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} aria-hidden="true"/>}</AnimatePresence>
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 05 — The Polymath</p>
        <h1 id="editing-heading" className="section-heading"><ScrambleText text="Editing" play duration={900}/></h1>
        <div className={s.hero}>
          <div className={s.portrait} style={{zIndex:active?41:1}} onPointerEnter={e=>{if(e.pointerType==="mouse")setHovered(true);}} onPointerLeave={e=>{if(e.pointerType==="mouse")setHovered(false);}} onKeyDown={e=>{if(e.key==="Escape"){setHovered(false);setPinned(false);setFocused(false);}}}>
            <div className={s.glow} aria-hidden="true"/>
            <motion.div initial={reduced?false:{opacity:0,clipPath:"inset(0 0 100% 0)"}} whileInView={{opacity:1,clipPath:"inset(0 0 0% 0)"}} viewport={{once:true,amount:.2}} transition={{duration:reduced?0:1.05,ease:"easeOut"}} className={s.photo}>
              <Image src="https://v3b.fal.media/files/b/0ab5b045/vGyHFGxPno1JWkZmxois7_open_arms_hat_wearing_portrait.png" alt="Yashas M N, wearing a hat and dark overshirt with arms outstretched" width={1672} height={941} unoptimized sizes="(min-width:1024px) 720px, 94vw" className="block h-auto w-full object-contain"/>
            </motion.div>
            <button type="button" className={s.trigger} aria-label="Reveal editing profile" aria-expanded={active} aria-controls="editing-profile" onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))setFocused(true);}} onBlur={()=>setFocused(false)} onClick={()=>{if(active){setPinned(false);setHovered(false);setFocused(false);}else setPinned(true);}}/>
            <AnimatePresence>{active&&<motion.div className={s.hud} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">{facts.map((f,i)=><g key={f.label}><motion.path d={`M ${f.x} ${f.y} L ${f.ex+(f.side==="left"?5:-5)} ${f.ey} H ${f.ex}`} fill="none" stroke="#c7b6ee" strokeWidth=".24" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:reduced?0:.4,delay:reduced?0:i*.06}}/><ellipse cx={f.x} cy={f.y} rx=".6" ry="1" fill="#f4efff"/></g>)}</svg>
              {facts.map(f=><span key={f.label} className={s.fact} style={{left:f.ex+"%",top:f.ey+"%",transform:f.side==="left"?"translate(-100%,-50%)":"translate(0,-50%)"}}>{f.label}</span>)}
            </motion.div>}</AnimatePresence>
            <p className={s.hint} style={{opacity:active?0:1}}><span className="pointer-coarse:hidden">hover</span><span className="hidden pointer-coarse:inline">tap</span> to reveal the editor</p>
          </div>
          <div className={s.overview} style={{zIndex:active?40:1}}>
            <div className={s.copy} style={{opacity:active?0:1,visibility:active?"hidden":"visible"}} aria-hidden={active}>
              <p className="eyebrow mb-0">The editor / Yashas M N</p>
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">Finding a cinematic vision.</h2>
              <p className="about-copy text-[#8f83a3]">My interest in editing began with my first phone in high school. I started experimenting with videos and photographs, exploring how a different cut, colour or composition could change the way a story feels.</p>
              <p className="about-copy text-[#8f83a3]">From VFX Guru, VN Editor and Picsart to CapCut and DaVinci Resolve, I have gradually explored editing techniques and colour grading. My work so far is personal and experimental, rather than professional.</p>
              <div><Link href="#edit-showcase" className="about-action-btn about-action-btn-primary">Explore my edits ↓</Link></div>
            </div>
            <motion.div id="editing-profile" className={s.profile} initial={false} animate={{opacity:active?1:0,x:active?0:10,visibility:active?"visible":"hidden"}} transition={{duration:.28}} aria-hidden={!active}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">Identity / Editing</p>
              <h2 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none text-[#f7f4ff]">Yashas M N</h2>
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#b3a6cb]">Editing journey</p>
              <dl className={s.profileRows}>{profile.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]">Focus / Cinematic expression</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
