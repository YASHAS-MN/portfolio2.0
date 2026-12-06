"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, GraduationCap, Award, Heart } from "lucide-react";

// --- Font shorthand - stops repeating this long string -----------------------
const BODY_FONT = "var(--font-space-grotesk), 'Space Grotesk', ui-sans-serif, system-ui, sans-serif";

// --- Data --------------------------------------------------------------------
const certifications = [
  "NPTEL - Cloud Computing (2026) · 85% · Elite + Silver",
  "NPTEL - Data Science for Engineers",
  "NPTEL - Knowledge Management",
  "HackerRank - Software Engineering",
  "HackerRank - SQL Intermediate",
];

type InfoCardId = "education" | "certifications" | "beyond-code";

const infoCardTitles: Record<InfoCardId, string> = {
  education: "Education details",
  certifications: "Certifications details",
  "beyond-code": "Beyond Code details",
};

const blurReveal = {
  hidden:  { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)" },
};

function EducationDetails() {
  const semesters = [
    ["I", "8.90", "8.90"],
    ["II", "8.90", "8.90"],
    ["III", "8.05", "8.61"],
    ["IV", "8.74", "8.64"],
    ["V", "8.40", "8.60"],
    ["VI", "9.34", "8.74"],
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h4 className="info-modal-subheading">Engineering Journey — RVCE</h4>
        <p className="info-modal-muted">B.E. Computer Science &amp; Engineering (Cyber Security)</p>
        <p className="info-modal-muted">R.V. College of Engineering, Bengaluru</p>
      </div>

      <div className="overflow-x-auto">
        <table className="info-modal-table">
          <thead><tr><th>Semester</th><th>SGPA</th><th>CGPA</th></tr></thead>
          <tbody>{semesters.map(([semester, sgpa, cgpa]) => <tr key={semester}><td>{semester}</td><td>{sgpa}</td><td>{cgpa}</td></tr>)}</tbody>
        </table>
      </div>

      <div>
        <h4 className="info-modal-subheading">Academic Progression</h4>
        <ul className="info-modal-list">
          <li><strong>Sem I–II:</strong> Mathematical, engineering &amp; foundational computing</li>
          <li><strong>Sem III:</strong> Data Structures, Operating Systems, Computer Organisation &amp; Logic Design</li>
          <li><strong>Sem IV:</strong> Discrete Mathematics, Computer Networks, Data Science &amp; Embedded Computing</li>
          <li><strong>Sem V:</strong> Database Management, AI/ML, Theory of Computation, Vulnerability Assessment &amp; Penetration Testing</li>
          <li><strong>Sem VI:</strong> Software Engineering, Applied Cryptography, Ethical Hacking, Blockchain, Intelligent Transport Systems &amp; Interdisciplinary Project</li>
        </ul>
      </div>
    </div>
  );
}

function CertificationsDetails() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h4 className="info-modal-subheading">HackerRank</h4>
        <ul className="info-modal-list">
          <li><strong>SQL (Intermediate)</strong> — HackerRank Skills Certification · Aug 2026</li>
          <li><strong>Software Engineer</strong> — HackerRank Role Certification · Aug 2026</li>
        </ul>
        <p className="info-modal-muted mt-4">The SQL certification is a skill-based assessment, while Software Engineer is a role-based certification covering problem solving, SQL and REST APIs.</p>
      </div>
      <div>
        <h4 className="info-modal-subheading">NPTEL</h4>
        <ul className="info-modal-list">
          <li><strong>Cloud Computing</strong> — 2026 · <strong>85/100 · Elite + Silver</strong></li>
          <li><strong>Knowledge Management</strong> — 2025 · <strong>66/100 · Elite</strong></li>
          <li><strong>Data Science for Engineers</strong> — 2025 · <strong>75/100 · Elite + Silver</strong></li>
        </ul>
      </div>
    </div>
  );
}

function BeyondCodeDetails() {
  return (
    <ul className="info-modal-list">
      <li>I am a good artist.</li>
      <li>I love music and play the flute.</li>
      <li>I enjoy cinematic work and editing.</li>
    </ul>
  );
}

function InfoCardDetails({ cardId }: { cardId: InfoCardId }) {
  if (cardId === "education") return <EducationDetails />;
  if (cardId === "certifications") return <CertificationsDetails />;
  return <BeyondCodeDetails />;
}


// --- Background page: education, certifications, beyond code -----------------
export default function AboutDetails() {
  const [activeCard, setActiveCard] = useState<InfoCardId | null>(null);

  useEffect(() => {
    if (!activeCard) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCard(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCard]);

  return (
    <section id="about-details" className="relative section-padding min-h-screen" aria-labelledby="about-details-heading">
      <div className="dot-grid" aria-hidden="true" />
      <div className="glow-blob" style={{ width:"500px", height:"500px", top:"0%", right:"-60px", background:"radial-gradient(circle,rgba(139,92,246,0.07) 0%,transparent 70%)" }} aria-hidden="true" />
      <div className="glow-blob" style={{ width:"400px", height:"400px", bottom:"5%", left:"-60px", background:"radial-gradient(circle,rgba(79,70,229,0.06) 0%,transparent 70%)" }} aria-hidden="true" />

      <div className="site-container relative">
        <motion.p initial="hidden" whileInView="visible" viewport={{ once:true }} variants={blurReveal} transition={{ duration:0.4 }} className="eyebrow" aria-hidden="true">
          {"// about - background"}
        </motion.p>
        <motion.h2 id="about-details-heading" initial="hidden" whileInView="visible" viewport={{ once:true }} variants={blurReveal} transition={{ duration:0.4, delay:0.06 }} className="section-heading">
          Background
        </motion.h2>

        {/* -- Info cards row -- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8"
        >
          {/* Education */}
          <motion.div className="card info-card" initial="hidden" whileInView="visible" viewport={{ once:true }} variants={blurReveal} transition={{ duration:0.4 }} role="button" tabIndex={0} onClick={() => setActiveCard("education")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveCard("education"); } }} aria-label="Open education details">
            <span className="card-corner card-corner-bl" aria-hidden="true" />
            <span className="card-corner card-corner-br" aria-hidden="true" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[rgba(139,92,246,0.12)]"><GraduationCap size={18} className="text-[#8b5cf6]" aria-hidden="true" /></div>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:300, fontSize:"13px", letterSpacing:"0.07em", textTransform:"uppercase", color:"#ede9f5" }}>Education</h3>
            </div>
            <p className="font-mono" style={{ fontSize:"16px", color:"#ede9f5" }}>B.E. CSE (Cyber Security)</p>
            <p style={{ fontFamily:BODY_FONT, fontSize:"15px", color:"#8f83a3", marginTop:"4px" }}>R.V. College of Engineering, Bengaluru</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="font-mono" style={{ fontSize:"14px", color:"#8f83a3" }}>CGPA:</span>
              <span className="font-mono font-semibold" style={{ fontSize:"16px", color:"#8b5cf6" }}>8.74</span>
            </div>
            <span className="info-card-hint">click to expand <span aria-hidden="true">›</span></span>
          </motion.div>

          {/* Certifications */}
          <motion.div className="card info-card" initial="hidden" whileInView="visible" viewport={{ once:true }} variants={blurReveal} transition={{ duration:0.4, delay:0.08 }} role="button" tabIndex={0} onClick={() => setActiveCard("certifications")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveCard("certifications"); } }} aria-label="Open certification details">
            <span className="card-corner card-corner-bl" aria-hidden="true" />
            <span className="card-corner card-corner-br" aria-hidden="true" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[rgba(139,92,246,0.12)]"><Award size={18} className="text-[#8b5cf6]" aria-hidden="true" /></div>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:300, fontSize:"13px", letterSpacing:"0.07em", textTransform:"uppercase", color:"#ede9f5" }}>Certifications</h3>
            </div>
            <ul className="flex flex-col gap-2.5" aria-label="Certifications">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2" style={{ fontFamily:BODY_FONT, fontSize:"15px", lineHeight:1.6, color:"#8f83a3" }}>
                  <span className="text-[#8b5cf6] font-mono mt-0.5 flex-shrink-0" aria-hidden="true">&gt;</span>{cert}
                </li>
              ))}
            </ul>
            <span className="info-card-hint">click to expand <span aria-hidden="true">›</span></span>
          </motion.div>

          {/* Beyond code */}
          <motion.div className="card info-card" initial="hidden" whileInView="visible" viewport={{ once:true }} variants={blurReveal} transition={{ duration:0.4, delay:0.16 }} role="button" tabIndex={0} onClick={() => setActiveCard("beyond-code")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveCard("beyond-code"); } }} aria-label="Open Beyond Code details">
            <span className="card-corner card-corner-bl" aria-hidden="true" />
            <span className="card-corner card-corner-br" aria-hidden="true" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[rgba(139,92,246,0.12)]"><Heart size={18} className="text-[#8b5cf6]" aria-hidden="true" /></div>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:300, fontSize:"13px", letterSpacing:"0.07em", textTransform:"uppercase", color:"#ede9f5" }}>Beyond Code</h3>
            </div>
            <ul className="flex flex-col gap-2.5" aria-label="Extracurricular">
              <li className="flex items-start gap-2" style={{ fontFamily:BODY_FONT, fontSize:"15px", lineHeight:1.6, color:"#8f83a3" }}>
                <span className="text-[#8b5cf6] font-mono mt-0.5 flex-shrink-0" aria-hidden="true">&gt;</span>
                C2C Program Lead - educational outreach to rural government schools
              </li>
              <li className="flex items-start gap-2" style={{ fontFamily:BODY_FONT, fontSize:"15px", lineHeight:1.6, color:"#8f83a3" }}>
                <span className="text-[#8b5cf6] font-mono mt-0.5 flex-shrink-0" aria-hidden="true">&gt;</span>
                PR Head at Kannada CARV
              </li>
            </ul>
            <span className="info-card-hint">click to expand <span aria-hidden="true">›</span></span>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activeCard && (
          <>
            <motion.div
              key="about-card-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-40"
              style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
              onClick={() => setActiveCard(null)}
              aria-hidden="true"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center px-6 py-8 overflow-y-auto" role="dialog" aria-modal="true" aria-label={infoCardTitles[activeCard]}>
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className={`card relative w-full max-w-3xl info-modal ${activeCard === "education" ? "info-modal--education" : ""}`}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center gap-3 mb-6 border-b border-[rgba(139,92,246,0.15)] pb-4">
                  <h3 className="info-modal-title">{infoCardTitles[activeCard]}</h3>
                  <button onClick={() => setActiveCard(null)} className="ml-auto p-1.5 rounded text-[#8f83a3] hover:text-[#ede9f5] hover:bg-[rgba(139,92,246,0.15)] transition-all" aria-label="Close details">
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                <InfoCardDetails cardId={activeCard} />
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
