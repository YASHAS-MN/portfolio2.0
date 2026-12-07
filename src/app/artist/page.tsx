import type { Metadata } from "next";
import ArtistIntro from "@/components/artist/ArtistIntro";
import ArtworkGallery from "@/components/artist/ArtworkGallery";

export const metadata: Metadata = {
  title: "Artist — Yashas M N",
  description: "A self-taught artist's personal retrospective in pen, pencil and colour pastel.",
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <ArtistIntro />
      <ArtworkGallery />
    </main>
  );
}
