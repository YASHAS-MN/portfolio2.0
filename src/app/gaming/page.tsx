import type { Metadata } from "next";
import GamingIntro from "@/components/gaming/GamingIntro";
import GamingRecords from "@/components/gaming/GamingRecords";

export const metadata: Metadata = {
  title: "Gaming — Yashas M N",
  description: "A personal mobile gaming journey and milestones across eight games.",
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <GamingIntro />
      <GamingRecords />
    </main>
  );
}
