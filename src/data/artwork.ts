export type ArtMedium = "Pen" | "Pencil" | "Colour pastel" | "Mixed media";

export interface Artwork {
  id: string;
  title: string;
  medium: ArtMedium;
  /** Local URL, e.g. /artwork/my-sketch.webp */
  src: string;
  width: number;
  height: number;
  /** Describe the actual drawing, not the filename. */
  alt: string;
  year?: string;
  notes?: string;
}

/** Add entries only for real, digitised artwork. No sample or generated drawings. */
export const artworks: Artwork[] = [];
