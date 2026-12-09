import type { Metadata } from "next";
import EditingIntro from "@/components/editing/EditingIntro";
import EditShowcase from "@/components/editing/EditShowcase";

export const metadata: Metadata = {
  title: "Editing — Yashas M N",
  description: "A personal journey through photo and video editing, cinematic expression and colour grading.",
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <EditingIntro />
      <EditShowcase />
    </main>
  );
}
