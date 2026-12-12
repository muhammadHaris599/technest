import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = "/tmp/stock";
const outDir = path.join(root, "public/media");
await mkdir(outDir, { recursive: true });

/** [id, file, width, height] cover crops */
const jobs = [
  ["window", "office-2.jpg", 1200, 1500],
  ["corridor", "hero-office.jpg", 1440, 960],
  ["papers", "papers.jpg", 1440, 960],
  ["laptop", "laptop.jpg", 1440, 960],
  ["notes", "notes.jpg", 1440, 960],
  ["briefing", "cafe.jpg", 1440, 960],
  ["shop", "clothes.jpg", 1440, 960],
  ["chairs", "barber.jpg", 1440, 960],
  ["clinic", "dental.jpg", 1440, 900],
  ["stacks", "library.jpg", 1440, 960],
  ["downtown", "street.jpg", 1440, 900],
  ["porch", "house2.jpg", 1440, 960],
  ["table", "collab.jpg", 1440, 960],
  ["room", "desk.jpg", 1440, 900],
];

for (const [id, file, width, height] of jobs) {
  const input = path.join(srcDir, file);
  const base = sharp(input).rotate().resize(width, height, { fit: "cover", position: "attention" });
  const buf = await base.png().toBuffer();
  for (const w of [640, width]) {
    const img = sharp(buf).resize({ width: w, withoutEnlargement: true });
    const avif = path.join(outDir, `${id}-${w}.avif`);
    const webp = path.join(outDir, `${id}-${w}.webp`);
    await img.clone().avif({ quality: 42, effort: 4 }).toFile(avif);
    await img.clone().webp({ quality: 66 }).toFile(webp);
  }
  console.log(id, width, height);
}
