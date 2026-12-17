import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("scripts/seo-visuals");
const outDir = path.resolve("static/img/seo");
const files = [
  "three-pillars.svg",
  "seo-definition.svg",
  "seo-benefits.svg",
  "serp-anatomy.svg",
  "serp-preview.svg",
  "og-twitter-preview.svg",
  "before-after-snippet.svg",
  "crawl-index-rank.svg",
  "technical-stack.svg",
  "crawl-controls.svg",
  "onpage-zones.svg",
  "heading-hierarchy.svg",
  "offpage-authority.svg",
  "backlink-types.svg",
  "core-web-vitals.svg",
  "specialized-types.svg",
  "local-seo-pack.svg",
];

await fs.mkdir(outDir, { recursive: true });
for (const file of files) {
  const input = path.join(root, file);
  const output = path.join(outDir, file.replace(/\.svg$/i, ".webp"));
  const svg = await fs.readFile(input);
  await sharp(svg, { density: 160 }).webp({ quality: 90 }).toFile(output);
  console.log(`Wrote ${output}`);
}
