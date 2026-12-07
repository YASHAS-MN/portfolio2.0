import type { Metadata } from "next";
import DisciplinePage from "@/components/DisciplinePage";

export const metadata: Metadata = { title: "Engineering — Yashas M N" };

export default function Page() {
  return <DisciplinePage title="Engineering" engineering />;
}
