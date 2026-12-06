import type { Metadata } from "next";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = { title: "Projects — Yashas M N" };

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <ProjectsSection />
    </main>
  );
}
