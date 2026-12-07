import type { Metadata } from "next";
import EngineeringIntro from "@/components/engineering/EngineeringIntro";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = { title: "Engineering — Yashas M N" };

export default function Page() {
  return (
    <main className="min-h-screen">
      <EngineeringIntro />
      <SkillsSection />
      <ProjectsSection />
    </main>
  );
}
