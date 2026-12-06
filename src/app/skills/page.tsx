import type { Metadata } from "next";
import SkillsSection from "@/components/SkillsSection";

export const metadata: Metadata = { title: "Skills — Yashas M N" };

export default function SkillsPage() {
  return (
    <main className="min-h-screen">
      <SkillsSection />
    </main>
  );
}
