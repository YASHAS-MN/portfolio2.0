"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PolymathPortrait, { type PortraitConfig } from "@/components/home/PolymathPortrait";
import ScrambleText from "@/components/home/ScrambleText";

const portrait: PortraitConfig = {
  src: "https://v3b.fal.media/files/b/0ab5b5a4/4XYwn8kZxq5ELT64uoqCn_creative_editor_in_straw_fedora.png",
  width: 1055,
  height: 1491,
  id: "editing-portrait",
  label: "Reveal editing profile",
  hint: "to reveal the editor",
  attributes: [
    { id: "journey", text: "Since high school", anchor: [465, 185], elbow: [245, 105], end: [195, 105], side: "left" },
    { id: "practice", text: "Photo & video", anchor: [630, 405], elbow: [775, 330], end: [825, 330], side: "right" },
    { id: "vision", text: "Cinematic vision", anchor: [290, 665], elbow: [215, 770], end: [170, 770], side: "left" },
    { id: "grading", text: "Colour grading", anchor: [710, 810], elbow: [825, 890], end: [875, 890], side: "right" },
    { id: "work", text: "Personal projects", anchor: [470, 1190], elbow: [310, 1280], end: [255, 1280], side: "left" },
  ],
};

const profile = [
  ["Journey", "Since high school"],
  ["Practice", "Photo & video editing"],
  ["Early tools", "VFX Guru · VN Editor · Picsart"],
  ["Progression", "CapCut · DaVinci Resolve"],
  ["Exploring", "Colour grading & cinematic editing"],
  ["Experience", "Personal work, not professional commissions"],
] as const;

export default function EditingIntro() {
  const [active, setActive] = useState(false);

  return (
    <section aria-labelledby="editing-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true" />
      <AnimatePresence>
        {active && <motion.div key="editing-scrim" className="pointer-events-none fixed inset-0 z-30 hidden bg-black/30 backdrop-blur-[5px] lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />}
      </AnimatePresence>
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 05 — The Polymath</p>
        <h1 id="editing-heading" className="section-heading"><ScrambleText text="Editing" play duration={900} /></h1>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.95fr)] xl:gap-20">
          <div className="relative flex min-w-0 justify-center lg:justify-end" style={{ zIndex: active ? 41 : 1 }}>
            <PolymathPortrait config={portrait} onActiveChange={setActive} />
          </div>
          <div className="relative grid min-w-0 items-center" style={{ zIndex: active ? 40 : 1 }}>
            <div className="col-start-1 row-start-1 flex flex-col gap-6 transition-opacity duration-300" style={{ opacity: active ? 0 : 1, visibility: active ? "hidden" : "visible" }} aria-hidden={active}>
              <p className="eyebrow mb-0">The editor / Yashas M N</p>
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">Finding a cinematic vision.</h2>
              <p className="about-copy text-[#8f83a3]">My interest in editing began with my first phone in high school. I started experimenting with videos and photographs, exploring how a different cut, colour or composition could change the way a story feels.</p>
              <p className="about-copy text-[#8f83a3]">From VFX Guru, VN Editor and Picsart to CapCut and DaVinci Resolve, I have gradually explored editing techniques and colour grading. My work so far is personal and experimental, rather than professional.</p>
              <div><Link href="#edit-showcase" className="about-action-btn about-action-btn-primary">Explore my edits ↓</Link></div>
            </div>
            <motion.div className="pointer-events-none col-start-1 row-start-1 min-w-0 py-2 lg:pl-12 xl:pl-16" initial={false} animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10, visibility: active ? "visible" : "hidden" }} transition={{ duration: 0.28 }} aria-hidden={!active}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">Identity / Editing</p>
              <h2 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none text-[#f7f4ff]">Yashas M N</h2>
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#b3a6cb]">Editing journey</p>
              <dl className="mb-7 space-y-3 border-l border-[#c4b5fd]/30 pl-5">
                {profile.map(([key, value]) => <div key={key} className="flex flex-wrap items-baseline justify-between gap-x-4"><dt className="text-xs uppercase tracking-wider text-[#b3a6cb]">{key}</dt><dd className="text-sm font-medium text-[#ede9f5]">{value}</dd></div>)}
              </dl>
              <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]"><span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" />Creative interests<span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" /></div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {["Photo editing", "Video editing", "Colour grading", "Cinematic storytelling"].map((item, index) => <li key={item} className="flex gap-2 text-sm text-[#ede9f5]"><span className="text-[10px] text-[#b3a6cb]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
