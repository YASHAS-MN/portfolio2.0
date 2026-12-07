"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import ResumeDownload from "../ResumeDownload";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import PolymathPortrait from "./PolymathPortrait";
import ScrambleText from "./ScrambleText";

const education = [
  { year: "2027", institution: "RV College of Engineering", score: "8.74", extra: "" },
  { year: "2023", institution: "Poornaprajna", score: "96.67", extra: "KCET 2992 · JEE 92 percentile" },
  { year: "2021", institution: "Nirmala Convent", score: "96.96", extra: "" },
] as const;

const learning = ["Flute", "Kernel development", "Open source contributions", "OWASP", "Designing"] as const;

/** A typographic field note, not a panel: an open timeline and learning index. */
function PortraitProfile({ active }: { active: boolean }) {
  return (
    <motion.div
      className="pointer-events-none col-start-1 row-start-1 self-center min-w-0 py-2 lg:pl-12 xl:pl-16"
      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      initial={false}
      animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10, visibility: active ? "visible" : "hidden" }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      aria-hidden={!active}
    >
      <div className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]">
        <span className="h-px w-8 bg-[#c4b5fd]/70" aria-hidden="true" />
        <span>Identity / in progress</span>
      </div>
      <h3 className="mb-6 text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-none tracking-[-0.04em] text-[#f7f4ff]">Yashas M N</h3>
      <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#b3a6cb]">Academic trajectory</p>
      <ol className="relative mb-7 space-y-4 border-l border-[#c4b5fd]/30 pl-5">
        {education.map(({year, institution, score, extra}) => (
          <li key={year} className="relative">
            <span aria-hidden="true" className="absolute -left-[24px] top-[7px] h-[7px] w-[7px] rounded-full bg-[#c4b5fd]" />
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 text-[14px] font-medium leading-snug text-[#f0edf7] sm:text-[16px]">{institution}</span>
              <span className="shrink-0 text-[17px] font-medium tabular-nums tracking-tight text-[#e1d7fa]">{score}</span>
            </div>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11px] leading-relaxed text-[#b3a6cb]">
              <time>{year}</time>
              {extra && <span>{extra}</span>}
            </div>
          </li>
        ))}
      </ol>
      <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]">
        <span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" />
        <span>Actively learning</span>
        <span className="h-px flex-1 bg-[#c4b5fd]/25" aria-hidden="true" />
      </div>
      <ul className="grid grid-cols-1 gap-x-5 gap-y-2 min-[360px]:grid-cols-2">
        {learning.map((item, index) => (
          <li key={item} className="flex items-baseline gap-2 text-[13px] leading-snug text-[#ede9f5] sm:text-[14px]">
            <span className="text-[9px] tabular-nums text-[#b3a6cb]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

const bodyCopy = { fontSize: "18px", lineHeight: 1.7, color: "#8f83a3" } as const;

const reveal = {
  hidden:  { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)" },
};

/** Landing page: the bio and the portrait, loaded as the name dissolves away. */
export default function AboutIntro() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, amount: 0.6 });
  const [photoActive, setPhotoActive] = useState(false);

  return (
    <section id="about" className="relative section-padding" aria-labelledby="about-heading">
      <div className="dot-grid" aria-hidden="true" />
      <div className="glow-blob" style={{ width:"500px", height:"500px", top:"0%", right:"-60px", background:"radial-gradient(circle,rgba(139,92,246,0.07) 0%,transparent 70%)" }} aria-hidden="true" />
      <div className="glow-blob" style={{ width:"400px", height:"400px", bottom:"5%", left:"-60px", background:"radial-gradient(circle,rgba(79,70,229,0.06) 0%,transparent 70%)" }} aria-hidden="true" />

      {/* Dims the page while the portrait HUD is open */}
      <AnimatePresence>
        {photoActive && (
          <motion.div
            key="photo-scrim"
            className="hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ position:"fixed", inset:0, zIndex:30, background:"rgba(0,0,0,0.32)", backdropFilter:"blur(5px)", WebkitBackdropFilter:"blur(5px)", pointerEvents:"none" }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <div className="site-container relative">
        <div ref={headRef}>
          <p className="eyebrow" aria-hidden="true">
            <ScrambleText text="// 00 - about" play={headInView} duration={600} />
          </p>
          <h2 id="about-heading" className="section-heading">
            <ScrambleText text="About Me" play={headInView} duration={900} />
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.95fr)] xl:gap-20" style={{ overflow: "visible" }}>
          <div
            className="flex min-w-0 justify-center lg:justify-end"
            style={{ overflow: "visible", position: "relative", zIndex: photoActive ? 41 : 1 }}
          >
            <PolymathPortrait onActiveChange={setPhotoActive} />
          </div>

          <div className="relative grid min-w-0 max-w-[740px] items-center" style={{ zIndex: photoActive ? 40 : 1 }}>
          <div
            className="col-start-1 row-start-1 flex min-w-0 flex-col gap-7"
            style={{ transition: "opacity 0.25s ease", opacity: photoActive ? 0 : 1, visibility: photoActive ? "hidden" : "visible", pointerEvents: photoActive ? "none" : "auto" }}
            aria-hidden={photoActive}
          >
            {[
              <>
                I am an engineering student pursuing my{" "}
                <span style={{ color:"#ede9f5" }}>B.E. in Computer Science and Engineering - Cyber Security</span>{" "}
                at <span style={{ color:"#8b5cf6" }}>R.V. College of Engineering, Bengaluru</span>.
                My interests are spread across{" "}
                <span style={{ color:"#ede9f5" }}>AI, machine learning, cyber security, software engineering, system design, databases, networks, and operating systems</span>.
              </>,
              <>
                I have worked on projects that deepen my understanding of these disciplines and help me connect theory
                with real implementation. Each build has shaped how I think about designing, securing, scaling, and
                maintaining systems beyond the prototype stage.
              </>,
              <>
                What keeps me coding late into the night is the drive to build something that actually matters. In a
                tech-centric world, I care about making information and data control more efficient, tackling existing
                hurdles with practical solutions, and choosing the right approach for the problem. More than just writing
                code, I see myself as a{" "}
                <span style={{ color:"#ede9f5" }}>problem identifier, solution architect, and maintainer of reliable systems</span>.
              </>,
            ].map((content, i) => (
              <motion.p
                key={i}
                className="about-copy"
                style={bodyCopy}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={reveal}
                transition={{ duration: 0.6, delay: 0.25 + i * 0.18 }}
              >
                {content}
              </motion.p>
            ))}

            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <Link href="/projects" className="about-action-btn about-action-btn-primary group" id="about-view-projects">
                View Projects
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <ResumeDownload className="about-action-btn about-action-btn-secondary" id="about-resume" iconSize={16} />
              <div className="flex items-center gap-3">
                {[
                  { href:"https://github.com/YASHAS-MN",     label:"GitHub",   icon:<GithubIcon size={18} />   },
                  { href:"https://linkedin.com/in/yashas-mn", label:"LinkedIn", icon:<LinkedinIcon size={18} /> },
                  { href:"mailto:yashasmn.cy23@rvce.edu.in",  label:"Email",    icon:<Mail size={18} />         },
                ].map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="rounded-lg border border-[rgba(139,92,246,0.25)] p-2 text-[#8f83a3] transition-all duration-200 hover:border-[rgba(139,92,246,0.6)] hover:bg-[rgba(139,92,246,0.08)] hover:text-[#8b5cf6]"
                    aria-label={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
          <PortraitProfile active={photoActive} />
          </div>
        </div>
      </div>
    </section>
  );
}
