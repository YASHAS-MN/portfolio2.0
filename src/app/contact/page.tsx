import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Contact — Yashas M N" };

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center">
      <Footer />
    </main>
  );
}
