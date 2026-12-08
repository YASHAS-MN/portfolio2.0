# Exhibition assets

The original photographs live in `Drawings/`. Keep them unchanged. The curated room list and cover choices are in `src/data/gallery-manifest.json`. Run `npm run artwork:prepare` to generate WebP copies, or use `npm run dev` / `npm run build` (the pre-scripts do this automatically). Use these npm commands on deployment, not a bare `next build`.

The 768px version is for the active WebGL hall and archive previews; the up-to-2400px version is for the detail viewer. EXIF orientation is applied; no artwork is cropped, recoloured or retouched. The generated directory is ignored by Git.

Room names and cover selection are provisional. Individual media and dates are intentionally omitted until confirmed. Photographs grouped into a work are shown as related views, not claimed to be chronological progress.
