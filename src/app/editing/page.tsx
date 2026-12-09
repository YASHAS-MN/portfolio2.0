import type { Metadata } from "next";
import EditingIntro from "@/components/editing/EditingIntro";

export const metadata: Metadata = { title: "Editing — Yashas M N" };

export default function Page() {
  return (
    <main className="min-h-screen">
      <EditingIntro />
    </main>
  );
}
