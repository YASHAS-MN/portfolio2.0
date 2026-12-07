# Artwork archive

Place optimised, web-ready copies of actual drawings in this folder, for example `sketch-001.webp`. Keep original high-resolution scans or photographs separately. Aim for faithful colours, straightened paper, and no destructive retouching. Use JPEG or WebP, with a long edge around 1600–2400 pixels for detail; choose quality based on the individual drawing.

For each artwork, add an entry to `src/data/artwork.ts` with a unique id, title, medium, local URL starting with `/artwork/`, real image width and height, and descriptive alt text. Year and notes are optional. The gallery renders from this list, preserves the original aspect ratio and supports medium filters and a full-size viewer. Do not create sample entries without their actual images.

The gallery stays in its archive-in-progress state until the first real piece is added. For a small collection, local public assets avoid another storage service; if the archive grows substantially, migrate the originals or web copies to durable object storage/CDN and adapt the image configuration as needed.
