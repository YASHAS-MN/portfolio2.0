"use client";

import { motion } from "framer-motion";

// Re-mounts on every navigation. The content fades in (opacity only, so fixed-position
// modals inside pages keep working) and a neon scan line sweeps down the viewport.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 z-[70] h-[2px]"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #8b5cf6 30%, #e9d5ff 50%, #8b5cf6 70%, transparent 100%)",
          boxShadow: "0 0 24px 4px rgba(139,92,246,0.7)",
        }}
        initial={{ top: "0%", opacity: 1 }}
        animate={{ top: "100%", opacity: [1, 1, 0] }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.08 }}>
        {children}
      </motion.div>
    </>
  );
}
