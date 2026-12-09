import type { Metadata } from "next";
import MusicIntro from "@/components/music/MusicIntro";
import FluteRecordings from "@/components/music/FluteRecordings";

export const metadata: Metadata = {
  title: "Music — Yashas M N",
  description: "A personal, self-taught journey with music and the flute.",
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <MusicIntro />
      <FluteRecordings />
    </main>
  );
}
