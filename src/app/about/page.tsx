import type { Metadata } from "next";
import AboutDetails from "@/components/AboutDetails";

export const metadata: Metadata = { title: "About — Yashas M N" };

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutDetails />
    </main>
  );
}
