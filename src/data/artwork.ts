import manifest from "./gallery-manifest.json";

export interface Artwork {
  id: string;
  title: string;
  photos: string[];
}
export interface Hall {
  id: string;
  title: string;
  works: Artwork[];
}
export const halls: Hall[] = manifest;
export const artworks = halls.flatMap((hall) => hall.works);
export const photoCount = artworks.reduce((total, work) => total + work.photos.length, 0);
export function artworkImage(work: Artwork, index = 0, size: "thumb" | "detail" = "thumb") {
  return `/artwork/generated/${work.id}-${index + 1}-${size}.webp`;
}
