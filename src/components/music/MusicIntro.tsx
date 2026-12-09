"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PolymathPortrait, { type PortraitConfig } from "@/components/home/PolymathPortrait";
import ScrambleText from "@/components/home/ScrambleText";

const portrait: PortraitConfig = {
  src: "https://v3b.fal.media/files/b/0ab5afd2/Hyy-hQK78ab1s1NbxhanY_a_clean_cutout_portrait_on_a_transparent_backgroun.png",
  width: 941,
  height: 1672,
  id: "music-portrait",
  label: "Reveal music profile",
  hint: "to reveal the musician",
  attributes: [
    { id: "interest", text: "Since childhood", anchor: [545, 300], elbow: [380, 225], end: [345, 225], side: "left" },
    { id: "start", text: "After 12th", anchor: [715, 390], elbow: [795, 315], end: [825, 315], side: "right" },
    { id: "instrument", text: "Flute", anchor: [270, 742], elbow: [165, 620], end: [125, 620], side: "left" },
    { id: "learning", text: "YouTube learner", anchor: [480, 1015], elbow: [330, 1060], end: [295, 1060], side: "left" },
    { id: "practice", text: "Self-taught", anchor: [698, 1280], elbow: [795, 1360], end: [825, 1360], side: "right" },
  ],
};

const profile = [
  ["Interest", "Since childhood"],
  ["Started playing", "After 12th"],
  ["Encouragement", "Yashas R"],
  ["Instrument", "Flute"],
  ["Learning", "YouTube / self-taught"],
  ["Training", "No formal or offline instruction"],
] as const;

export default function MusicIntro() {
  const [active, setActive] = useState(false);

  return (
    <section aria-labelledby="music-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true" />
      <AnimatePresence>
        {active && <motion.div key="music-scrim" className="pointer-events-none fixed inset-0 z-30 hidden bg-black/30 backdrop-blur-[5px] lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />}
      </AnimatePresence>
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 03 — The Polymath</p>
        <h1 id="music-heading" className="section-heading"><ScrambleText text="Music" play duration={900} /></h1>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.95fr)] xl:gap-20">
          <div className="relative flex min-w-0 justify-center lg:justify-end" style={{ zIndex: active ? 41 : 1 }}>
            <PolymathPortrait config={portrait} onActiveChange={setActive} />
          </div>
          <div className="relative grid min-w-0 items-center" style={{ zIndex: active ? 40 : 1 }}>
            <div className="col-start-1 row-start-1 flex flex-col gap-6 transition-opacity duration-300" style={{ opacity: active ? 0 : 1, visibility: active ? "hidden" : "visible" }} aria-hidden={active}>
              <p className="eyebrow mb-0">The flute player / Yashas M N</p>
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">Playing what speaks to me.</h2>
              <p className="about-copy text-[#8f83a3]">Music has interested me since childhood, but I began exploring it after finishing 12th, thanks to Yashas R.</p>
              <p className="about-copy text-[#8f83a3]">My journey with the flute is entirely self-taught. I learn through YouTube, without formal training or offline guidance. Rather than following a prescribed curriculum, I play the music that interests me.</p>
              <div><Link href="#flute-recordings" className="about-action-btn about-action-btn-primary">Explore flute recordings ↓</Link></div>
            </div>
            <motion.div className="pointer-events-none col-start-1 row-start-1 min-w-0 py-2 lg:pl-12 xl:pl-16" initial={false} animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10, visibility: active ? "visible" : "hidden" }} transition={{ duration: 0.28 }} aria-hidden={!active}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">Identity / Music</p>
              <h2 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none text-[#f7f4ff]">Yashas M N</h2>
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#b3a6cb]">Musical journey</p>
              <dl className="mb-7 space-y-3 border-l border-[#c4b5fd]/30 pl-5">
                {profile.map(([key, value]) => <div key={key} className="flex flex-wrap items-baseline justify-between gap-x-4"><dt className="text-xs uppercase tracking-wider text-[#b3a6cb]">{key}</dt><dd className="text-sm font-medium text-[#ede9f5]">{value}</dd></div>)}
              </dl>
              <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]"><span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" />Approach<span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" /></div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {["Learning at my own pace", "Playing by interest"].map((item, index) => <li key={item} className="flex gap-2 text-sm text-[#ede9f5]"><span className="text-[10px] text-[#b3a6cb]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
