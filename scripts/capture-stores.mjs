import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const stores = [
  ["caliche", "caliche.html"],
  ["ostler", "ostler.html"],
  ["low-ember", "low-ember.html"],
  ["ration-seven", "ration-seven.html"],
  ["lintel", "lintel.html"],
  ["orlop", "orlop.html"],
];

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const dims = {};
await mkdir(path.join(root, "public/work"), { recursive: true });

for (const [slug, file] of stores) {
  const url = "file://" + path.join(root, "design-mocks/stores", file);
  for (const mode of ["desktop", "mobile"]) {
    const page = await browser.newPage({
      viewport: mode === "desktop" ? { width: 1440, height: 900 } : { width: 390, height: 844 },
      deviceScaleFactor: mode === "desktop" ? 1 : 2,
    });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    const png = await page.screenshot({ fullPage: true, type: "png" });
    await page.close();
    const image = sharp(png);
    const meta = await image.metadata();
    const base = path.join(root, "public/work", `${slug}-${mode}`);
    await image.clone().avif({ quality: 42, effort: 4 }).toFile(base + ".avif");
    await image.clone().webp({ quality: 68 }).toFile(base + ".webp");
    dims[slug] = dims[slug] || {};
    dims[slug][mode] = [meta.width, meta.height];
    console.log(slug, mode, meta.width, meta.height);
  }
}

await writeFile(path.join(root, "src/data/shopify-dimensions.json"), JSON.stringify(dims, null, 2));
await browser.close();
