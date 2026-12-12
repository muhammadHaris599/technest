import { chromium } from "playwright";
import sharp from "sharp";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const svg = path.join(root, "public/favicon.svg");
await sharp(svg).resize(180, 180).png().toFile(path.join(root, "public/apple-touch-icon.png"));
await sharp(svg).resize(512, 512).png().toFile(path.join(root, "public/icon-512.png"));
await sharp(svg).resize(32, 32).png().toFile(path.join(root, "public/favicon-32.png"));

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto("file://" + path.join(root, "design-mocks/og.html"), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og.png"), type: "png" });
await browser.close();
console.log("brand assets written");
