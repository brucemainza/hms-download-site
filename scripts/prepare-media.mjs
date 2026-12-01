// Turns raw phone screenshots (PNG, full resolution) into small WebP images
// for the site. Usage:
//   node scripts/prepare-media.mjs <folder-with-png-screenshots>
// Each PNG becomes public/media/screens/<name>.webp, 720 px wide.

import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = process.argv[2];
if (!sourceDir) {
  console.error("Usage: node scripts/prepare-media.mjs <folder>");
  process.exit(1);
}

const outDir = path.join(siteRoot, "public", "media", "screens");
await mkdir(outDir, { recursive: true });

for (const name of await readdir(sourceDir)) {
  if (!name.toLowerCase().endsWith(".png")) continue;
  const target = path.join(outDir, name.replace(/^\d+_/, "").replace(/\.png$/i, ".webp"));
  const info = await sharp(path.join(sourceDir, name))
    .resize({ width: 720 })
    .webp({ quality: 82 })
    .toFile(target);
  console.log(`${path.basename(target)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
