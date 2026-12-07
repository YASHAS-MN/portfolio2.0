import type { Metadata } from "next";
import DisciplinePage from "@/components/DisciplinePage";

export const metadata: Metadata = { title: "Music — Yashas M N" };

export default function Page() {
  return <DisciplinePage title="Music" />;
}
