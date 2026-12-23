// Downloads each tool's logo icon into static/img/tools/<id>.png.
// Google products use Google's branding images; others use the site's own icon
// as served by Google's favicon service.
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const brand = (file) => `https://www.gstatic.com/images/branding/product/2x/${file}`;
const site = (domain) =>
  `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=128`;

// Each tool lists sources in order of preference.
const tools = {
  "search-console": [brand("search_console_96dp.png"), brand("search_console_64dp.png"), site("search.google.com/search-console/about")],
  "google-analytics": [brand("analytics_96dp.png"), brand("analytics_64dp.png"), site("analytics.google.com")],
  "keyword-planner": [brand("ads_2022_96dp.png"), brand("ads_96dp.png"), site("ads.google.com")],
  "google-trends": [brand("trends_96dp.png"), site("trends.google.com")],
  "rich-results-test": [site("search.google.com/test/rich-results"), brand("googleg_96dp.png")],
  "pagespeed-insights": [brand("pagespeed_96dp.png"), site("pagespeed.web.dev")],
  "chrome-devtools": [brand("chrome_devtools_96dp.png"), brand("chrome_96dp.png")],
  semrush: [site("semrush.com")],
  ahrefs: [site("ahrefs.com")],
  moz: [site("moz.com")],
  surfer: [site("surferseo.com")],
  clearscope: [site("www.clearscope.io")],
  frase: [site("www.frase.io")],
  yoast: [site("yoast.com")],
  "rank-math": [site("rankmath.com")],
  "screaming-frog": [site("www.screamingfrog.co.uk")],
  sitebulb: [site("sitebulb.com")],
  "google-alerts": [brand("alerts_96dp.png"), site("www.google.com/alerts")],
  "google-business-profile": [brand("business_profile_96dp.png"), brand("google_my_business_96dp.png"), site("business.google.com")],
  "bing-webmaster": [site("www.bing.com")],
  hunter: [site("hunter.io")],
  "wayback-machine": [site("web.archive.org")],
  majestic: [site("majestic.com")],
  buzzsumo: [site("buzzsumo.com")],
  buzzstream: [site("www.buzzstream.com")],
  pitchbox: [site("pitchbox.com")],
  apollo: [site("www.apollo.io")],
  qwoted: [site("www.qwoted.com")],
  featured: [site("featured.com")],
  brightlocal: [site("www.brightlocal.com")],
  whitespark: [site("whitespark.ca")],
  brand24: [site("brand24.com")],
  mention: [site("mention.com")],
  google: [brand("googleg_96dp.png"), site("www.google.com")],
  "schema-validator": [site("schema.org")],
  "voila-norbert": [site("www.voilanorbert.com")],
  yext: [site("www.yext.com")],
  yelp: [site("www.yelp.com")],
  linkedin: [site("www.linkedin.com")],
  gmail: [brand("gmail_2020q4_96dp.png"), brand("gmail_96dp.png"), site("mail.google.com")],
  "google-sheets": [brand("sheets_2020q4_96dp.png"), brand("sheets_96dp.png"), site("sheets.google.com")],
  notion: [site("www.notion.so")],
  haro: [site("www.helpareporter.com")],
  sourcescrub: [site("www.sourcescrub.com")],
};

const outDir = path.resolve("static/img/tools");
await fs.mkdir(outDir, { recursive: true });
const saved = [];

for (const [id, sources] of Object.entries(tools)) {
  let done = false;
  for (const url of sources) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const input = Buffer.from(await res.arrayBuffer());
      const { width } = await sharp(input).metadata();
      await sharp(input)
        .resize(128, 128, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(path.join(outDir, `${id}.png`));
      const source = sources.indexOf(url) + 1;
      console.log(`ok   ${id} (${width}px, source ${source})`);
      saved.push(id);
      done = true;
      break;
    } catch {
      // try the next source
    }
  }
  if (!done) console.log(`FAIL ${id}`);
}

// Labelled overview for a quick visual check.
const cols = 6;
const cell = { w: 180, h: 160 };
const layers = [];
for (const [i, id] of saved.entries()) {
  const left = (i % cols) * cell.w;
  const top = Math.floor(i / cols) * cell.h;
  layers.push({ input: path.join(outDir, `${id}.png`), left: left + 26, top: top + 8 });
  const label = `<svg width="${cell.w}" height="22"><text x="90" y="16" text-anchor="middle" font-family="Arial" font-size="13" fill="#000">${id}</text></svg>`;
  layers.push({ input: Buffer.from(label), left, top: top + 138 });
}
const sheet = path.join(os.tmpdir(), "tool-logos.png");
await sharp({
  create: { width: cols * cell.w, height: Math.ceil(saved.length / cols) * cell.h, channels: 3, background: "#ffffff" },
})
  .composite(layers)
  .png()
  .toFile(sheet);
console.log(sheet);
