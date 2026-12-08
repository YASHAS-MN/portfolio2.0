"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PolymathPortrait, { type PortraitConfig } from "@/components/home/PolymathPortrait";
import ScrambleText from "@/components/home/ScrambleText";

const portrait: PortraitConfig = {
  src: "https://v3b.fal.media/files/b/0ab57a7c/6vuOgOQSdq5ZUJcAj_lYD_confident_wavy_haired_man_in_hoodie.png",
  width: 1086,
  height: 1448,
  id: "artist-portrait",
  label: "Reveal artist profile",
  hint: "to reveal the artist",
  attributes: [
    { id: "origin", text: "Self-taught", anchor: [482, 152], elbow: [635, 70], end: [685, 70], side: "right" },
    { id: "journey", text: "Since childhood", anchor: [330, 319], elbow: [290, 245], end: [265, 245], side: "left" },
    { id: "pen", text: "Pen sketching", anchor: [372, 690], elbow: [570, 620], end: [825, 620], side: "right" },
    { id: "pencil", text: "Pencil sketching", anchor: [245, 850], elbow: [220, 930], end: [200, 930], side: "left" },
    { id: "pastel", text: "Colour pastels", anchor: [650, 1150], elbow: [790, 1250], end: [840, 1250], side: "right" },
  ],
};

const profile = [
  ["Journey", "Drawing since childhood"],
  ["Practice", "Self-taught artist"],
  ["Primary medium", "Pen and pencil"],
  ["Other medium", "Colour pastels"],
  ["Format", "Traditional, hand-drawn art"],
] as const;

export default function ArtistIntro() {
  const [active, setActive] = useState(false);

  return (
    <section aria-labelledby="artist-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true" />
      <AnimatePresence>
        {active && <motion.div key="artist-scrim" className="pointer-events-none fixed inset-0 z-30 hidden bg-black/30 backdrop-blur-[5px] lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />}
      </AnimatePresence>
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 02 — The Polymath</p>
        <h1 id="artist-heading" className="section-heading"><ScrambleText text="Artist" play duration={900} /></h1>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.95fr)] xl:gap-20">
          <div className="relative flex min-w-0 justify-center lg:justify-end" style={{ zIndex: active ? 41 : 1 }}>
            <PolymathPortrait config={portrait} onActiveChange={setActive} />
          </div>
          <div className="relative grid min-w-0 items-center" style={{ zIndex: active ? 40 : 1 }}>
            <div className="col-start-1 row-start-1 flex flex-col gap-6 transition-opacity duration-300" style={{ opacity: active ? 0 : 1, visibility: active ? "hidden" : "visible" }} aria-hidden={active}>
              <p className="eyebrow mb-0">The artist / Yashas M N</p>
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">A childhood curiosity, still unfolding.</h2>
              <p className="about-copy text-[#8f83a3]">I have been drawn to art since childhood. I am a self-taught artist, and drawing is a way for me to explore and express what I see.</p>
              <p className="about-copy text-[#8f83a3]">Most of my work begins with pen or pencil on paper. I also explore colour through pastel sketches. This is a personal collection of that journey, from earlier drawings to the work I continue to create.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="#artwork" className="about-action-btn about-action-btn-primary">Enter the Gallery ↓</Link>
              </div>
            </div>
            <motion.div className="pointer-events-none col-start-1 row-start-1 min-w-0 py-2 lg:pl-12 xl:pl-16" initial={false} animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10, visibility: active ? "visible" : "hidden" }} transition={{ duration: 0.28 }} aria-hidden={!active}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">Identity / Artist</p>
              <h2 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none text-[#f7f4ff]">Yashas M N</h2>
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#b3a6cb]">Creative journey</p>
              <dl className="mb-7 space-y-3 border-l border-[#c4b5fd]/30 pl-5">
                {profile.map(([key, value]) => <div key={key} className="flex flex-wrap items-baseline justify-between gap-x-4"><dt className="text-xs uppercase tracking-wider text-[#b3a6cb]">{key}</dt><dd className="text-sm font-medium text-[#ede9f5]">{value}</dd></div>)}
              </dl>
              <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]"><span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" />Tools of expression<span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" /></div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {["Pen", "Pencil", "Colour pastels"].map((item, index) => <li key={item} className="flex gap-2 text-sm text-[#ede9f5]"><span className="text-[10px] text-[#b3a6cb]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
