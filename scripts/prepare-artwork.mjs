// Generate deployable WebP derivatives from the untouched Drawings archive.
// Sharp is already installed as Next.js's image optimisation dependency.
import sharp from "sharp";
import { readFile, mkdir, stat, rename } from "node:fs/promises";
import path from "node:path";

const rooms = JSON.parse(await readFile("src/data/gallery-manifest.json", "utf8"));
const target = "public/artwork/generated";
await mkdir(target, { recursive: true });
sharp.concurrency(2);
let count = 0;
let bytes = 0;
const seen = new Set();
for (const room of rooms) {
  for (const work of room.works) {
    if (!/^[a-z0-9-]+$/.test(work.id) || seen.has(work.id)) throw new Error("Invalid/duplicate artwork id: " + work.id);
    seen.add(work.id);
    for (const [index, source] of work.photos.entries()) {
      if (!source.startsWith("Drawings/") || source.includes("..")) throw new Error("Invalid drawing path");
      const sourceStat = await stat(source);
      for (const [variant, max, quality] of [["thumb", 768, 78], ["detail", 2400, 88]]) {
        const dest = path.join(target, `${work.id}-${index + 1}-${variant}.webp`);
        let existing;
        try { existing = await stat(dest); } catch {}
        if (!existing || existing.mtimeMs < sourceStat.mtimeMs) {
          await sharp(source).rotate().resize({ width: max, height: max, fit: "inside", withoutEnlargement: true }).webp({ quality, effort: 4 }).toFile(dest + ".tmp");
          await rename(dest + ".tmp", dest);
          existing = await stat(dest);
        }
        bytes += existing.size;
      }
      count++;
    }
  }
}
console.log(`[gallery] ${count} photographs prepared, ${(bytes / 1024 / 1024).toFixed(1)} MiB in web derivatives`);
