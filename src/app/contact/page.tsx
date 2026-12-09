import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Contact — Yashas M N" };

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col justify-center [&>footer]:border-t-0" style={{ background: "rgba(5,3,8,0.85)" }}>
      <Footer />
    </main>
  );
}
