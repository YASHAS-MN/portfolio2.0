"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import ScrambleText from "@/components/home/ScrambleText";

export default function EditingIntro() {
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="editing-heading" className="relative section-padding pt-32">
      <div className="dot-grid" aria-hidden="true" />
      <div className="site-container relative">
        <Link href="/#polymath" className="eyebrow inline-block mb-8">← Return to the Polymath</Link>
        <p className="eyebrow">// 05 — The Polymath</p>
        <h1 id="editing-heading" className="section-heading"><ScrambleText text="Editing" play duration={900} /></h1>
        <div className="relative mx-auto w-full max-w-[920px]">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[80%] w-[65%] rounded-full" style={{ background: "radial-gradient(ellipse,rgba(139,92,246,0.16),transparent 72%)" }} aria-hidden="true" />
          <motion.div
            initial={reduced ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0 : 1.05, ease: "easeOut" }}
            className="relative"
          >
            <Image
              src="https://v3b.fal.media/files/b/0ab5aff7/RCfW-Bo3F481XXtM3qAr5_a_clean_cutout_png_style_image_on_a_transparent_ba.png"
              alt="Yashas M N, arms outstretched, wearing a dark jacket and headphones"
              width={1681}
              height={936}
              unoptimized
              sizes="(min-width: 1024px) 920px, 94vw"
              className="block h-auto w-full object-contain"
              style={{ maskImage: "linear-gradient(to bottom, black 88%, transparent 100%)" }}
            />
          </motion.div>
          <p className="relative mt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#8f83a3]">The editor / Yashas M N</p>
        </div>
      </div>
    </section>
  );
}
