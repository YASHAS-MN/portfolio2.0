"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PolymathPortrait, { type PortraitConfig } from "@/components/home/PolymathPortrait";
import ResumeDownload from "@/components/ResumeDownload";
import ScrambleText from "@/components/home/ScrambleText";

const portrait: PortraitConfig = {
  src: "https://v3b.fal.media/files/b/0ab57267/Ys6E_8sEEeNgZrab-QJP6_ymn_professional.png",
  maskSrc: "/engineering-portrait-mask.svg",
  width: 1107,
  height: 1421,
  id: "engineering-portrait",
  label: "Reveal engineering profile",
  hint: "to reveal the engineer",
  attributes: [
    { id: "name", text: "Yashas M N", anchor: [510, 190], elbow: [630, 95], end: [680, 95], side: "right" },
    { id: "cgpa", text: "CGPA 8.74", anchor: [410, 400], elbow: [270, 315], end: [220, 315], side: "left" },
    { id: "college", text: "RVCE", anchor: [845, 605], elbow: [930, 515], end: [980, 515], side: "right" },
    { id: "discipline", text: "Cyber Security", anchor: [520, 760], elbow: [410, 855], end: [360, 855], side: "left" },
    { id: "location", text: "Bengaluru", anchor: [830, 1110], elbow: [930, 1165], end: [980, 1165], side: "right" },
  ],
};

const learning = ["Kernel development", "Open source contributions", "OWASP"];
const facts = [
  ["Name", "Yashas M N"],
  ["College", "R.V. College of Engineering"],
  ["Degree", "B.E. in Computer Science and Engineering"],
  ["Discipline", "Cyber Security"],
  ["CGPA", "8.74"],
  ["Location", "Bengaluru, India"],
];

export default function EngineeringIntro() {
  const [active, setActive] = useState(false);
  return (
    <section aria-labelledby="engineering-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true" />
      <AnimatePresence>
        {active && <motion.div key="engineering-scrim" className="pointer-events-none fixed inset-0 z-30 hidden bg-black/30 backdrop-blur-[5px] lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />}
      </AnimatePresence>
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 01 — The Polymath</p>
        <h1 id="engineering-heading" className="section-heading"><ScrambleText text="Engineering" play duration={900} /></h1>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.95fr)] xl:gap-20">
          <div className="relative flex min-w-0 justify-center lg:justify-end" style={{ zIndex: active ? 41 : 1 }}>
            <PolymathPortrait config={portrait} onActiveChange={setActive} />
          </div>
          <div className="relative grid min-w-0 items-center" style={{ zIndex: active ? 40 : 1 }}>
            <div className="col-start-1 row-start-1 flex flex-col gap-6 transition-opacity duration-300" style={{ opacity: active ? 0 : 1, visibility: active ? "hidden" : "visible" }} aria-hidden={active}>
              <p className="eyebrow mb-0">The engineer / Yashas M N</p>
              <h2 className="font-display text-3xl font-light leading-tight sm:text-4xl">Building reliable and secure systems.</h2>
              <p className="about-copy text-[#8f83a3]">I am pursuing a B.E. in Computer Science and Engineering — Cyber Security at R.V. College of Engineering, Bengaluru. My interests span AI, machine learning, cybersecurity, software engineering, system design, databases, networks and operating systems.</p>
              <p className="about-copy text-[#8f83a3]">I connect theory with practical implementation, exploring how systems can be designed, secured, scaled and maintained beyond the prototype stage.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="#skills" className="about-action-btn about-action-btn-secondary">Tech Stack ↓</Link>
                <Link href="#projects" className="about-action-btn about-action-btn-primary">Projects ↓</Link>
                <ResumeDownload className="about-action-btn about-action-btn-secondary" />
              </div>
            </div>
            <motion.div className="pointer-events-none col-start-1 row-start-1 min-w-0 py-2 lg:pl-12 xl:pl-16" initial={false} animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10, visibility: active ? "visible" : "hidden" }} transition={{ duration: 0.28 }} aria-hidden={!active}>
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">Identity / Engineering</p>
              <h2 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none text-[#f7f4ff]">Yashas M N</h2>
              <dl className="mb-7 space-y-3 border-l border-[#c4b5fd]/30 pl-5">
                {facts.slice(1).map(([key, value]) => <div key={key} className="flex flex-wrap items-baseline justify-between gap-x-4"><dt className="text-xs uppercase tracking-wider text-[#b3a6cb]">{key}</dt><dd className="text-sm font-medium text-[#ede9f5]">{value}</dd></div>)}
              </dl>
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]">Actively learning</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {learning.map((item, index) => <li key={item} className="flex gap-2 text-sm text-[#ede9f5]"><span className="text-[10px] text-[#b3a6cb]">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
