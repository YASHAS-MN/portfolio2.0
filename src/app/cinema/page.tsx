import type { Metadata } from "next";
import CinemaIntro from "@/components/cinema/CinemaIntro";
import Filmography from "@/components/cinema/Filmography";
import ScreenDiary from "@/components/cinema/ScreenDiary";

export const metadata: Metadata = {
  title: "Cinema — Yashas M N",
  description: "A personal journey through cinema, theatre, acting, stories and short scripts.",
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <CinemaIntro />
      <Filmography />
      <ScreenDiary />
    </main>
  );
}
