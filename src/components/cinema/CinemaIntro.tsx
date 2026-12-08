"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PolymathPortrait, { type PortraitConfig } from "@/components/home/PolymathPortrait";
import ScrambleText from "@/components/home/ScrambleText";

const portrait: PortraitConfig = {
  src: "https://v3b.fal.media/files/b/0ab57f67/jzROFeJE0RqI1F5UQEQIT_tribal_warrior_with_feather_headdress_and_spear.png",
  width: 1086,
  height: 1448,
  id: "cinema-portrait",
  label: "Reveal cinema profile",
  hint: "to reveal the actor",
  attributes: [
    { id: "journey", text: "Since school", anchor: [480, 180], elbow: [305, 85], end: [285, 85], side: "left" },
    { id: "acting", text: "Self-taught actor", anchor: [530, 375], elbow: [675, 405], end: [720, 405], side: "right" },
    { id: "theatre", text: "Kannada CARV", anchor: [350, 565], elbow: [260, 485], end: [235, 485], side: "left" },
    { id: "writing", text: "Stories & scripts", anchor: [435, 960], elbow: [345, 880], end: [315, 880], side: "left" },
    { id: "cinema", text: "Cinema enthusiast", anchor: [550, 1170], elbow: [655, 1250], end: [700, 1250], side: "right" },
  ],
};

const profile = [
  ["Journey", "Cinema and acting since school"],
  ["Practice", "Self-taught actor"],
  ["Theatre", "Member, Kannada CARV Theatre Club"],
  ["Favourite director", "Quentin Tarantino"],
] as const;

export default function CinemaIntro() {
  const [active, setActive] = useState(false);

  return (
    <section aria-labelledby="cinema-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true" />
      <AnimatePresence>
        {active && <motion.div key="cinema-scrim" className="pointer-events-none fixed inset-0 z-30 hidden bg-black/30 backdrop-blur-[5px] lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />}
      </AnimatePresence>
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 04 — The Polymath</p>
        <h1 id="cinema-heading" className="section-heading"><ScrambleText text="Cinema" play duration={900} /></h1>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.95fr)] xl:gap-20">
          <div className="relative flex min-w-0 justify-center lg:justify-end" style={{ zIndex: active ? 41 : 1 }}>
            <PolymathPortrait config={portrait} onActiveChange={setActive} />
          </div>
          <div className="relative grid min-w-0 items-center" style={{ zIndex: active ? 40 : 1 }}>
            <div className="col-start-1 row-start-1 flex flex-col gap-6 transition-opacity duration-300" style={{ opacity: active ? 0 : 1, visibility: active ? "hidden" : "visible" }} aria-hidden={active}>
              <p className="eyebrow mb-0">The actor & cinephile / Yashas M N</p>
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">Stories, on screen and on stage.</h2>
              <p className="about-copy text-[#8f83a3]">My interest in cinema and acting began during my school days. I am a self-taught actor and a member of the Kannada CARV Theatre Club, where I explore performance through theatre.</p>
              <p className="about-copy text-[#8f83a3]">I enjoy watching cinema, writing stories and short scripts, and bringing characters to life through acting. Quentin Tarantino is my favourite director.</p>
              <div><Link href="#filmography" className="about-action-btn about-action-btn-primary">Explore filmography ↓</Link></div>
            </div>
            <motion.div className="pointer-events-none col-start-1 row-start-1 min-w-0 py-2 lg:pl-12 xl:pl-16" initial={false} animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10, visibility: active ? "visible" : "hidden" }} transition={{ duration: 0.28 }} aria-hidden={!active}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">Identity / Cinema</p>
              <h2 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none text-[#f7f4ff]">Yashas M N</h2>
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#b3a6cb]">Cinematic journey</p>
              <dl className="mb-7 space-y-3 border-l border-[#c4b5fd]/30 pl-5">
                {profile.map(([key, value]) => <div key={key} className="flex flex-wrap items-baseline justify-between gap-x-4"><dt className="text-xs uppercase tracking-wider text-[#b3a6cb]">{key}</dt><dd className="text-sm font-medium text-[#ede9f5]">{value}</dd></div>)}
              </dl>
              <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]"><span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" />Creative interests<span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" /></div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {["Acting", "Watching cinema", "Story writing", "Short scripts"].map((item, index) => <li key={item} className="flex gap-2 text-sm text-[#ede9f5]"><span className="text-[10px] text-[#b3a6cb]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
