// One-off: removes the "Tool logos" sections and puts logos inside the tables.
import fs from "node:fs";

const names = {
  "Google Search Console": "search-console",
  "Search Console": "search-console",
  "GSC": "search-console",
  "Google Analytics 4": "google-analytics",
  "GA4": "google-analytics",
  "Google Keyword Planner": "keyword-planner",
  "Keyword Planner": "keyword-planner",
  "Google Trends": "google-trends",
  "Google Alerts": "google-alerts",
  "Google Business Profile": "google-business-profile",
  "Google autocomplete": "google",
  "Rich Results Test": "rich-results-test",
  "Schema Markup Validator": "schema-validator",
  "PageSpeed Insights": "pagespeed-insights",
  "Browser DevTools": "chrome-devtools",
  "Semrush": "semrush",
  "Ahrefs": "ahrefs",
  "Moz Pro": "moz",
  "Moz": "moz",
  "Surfer SEO": "surfer",
  "Surfer": "surfer",
  "Clearscope": "clearscope",
  "Frase": "frase",
  "Yoast SEO": "yoast",
  "Rank Math": "rank-math",
  "Screaming Frog SEO Spider": "screaming-frog",
  "Screaming Frog": "screaming-frog",
  "Sitebulb": "sitebulb",
  "Bing Webmaster Tools": "bing-webmaster",
  "Hunter": "hunter",
  "Archive.org": "wayback-machine",
  "Majestic": "majestic",
  "BuzzSumo": "buzzsumo",
  "BuzzStream": "buzzstream",
  "Pitchbox": "pitchbox",
  "Apollo": "apollo",
  "Voila Norbert": "voila-norbert",
  "Help a Reporter Out": "haro",
  "Help a Reporter": "haro",
  "HARO-style platforms": "haro",
  "Featured": "featured",
  "SourceScrub": "sourcescrub",
  "BrightLocal": "brightlocal",
  "Whitespark": "whitespark",
  "Yext": "yext",
  "Yelp": "yelp",
  "Brand24": "brand24",
  "Mention": "mention",
  "LinkedIn": "linkedin",
  "Gmail": "gmail",
  "Sheets": "google-sheets",
  "Notion": "notion",
};

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Longest names first so "Google Search Console" wins over "Search Console".
const alternatives = Object.keys(names)
  .sort((a, b) => b.length - a.length)
  .map(escape)
  .join("|");
const namePattern = new RegExp(`(?<![\\w-])(${alternatives})(?![\\w])`, "g");
const wrap = (id, content) => `<Tool id="${id}">${content}</Tool>`;

function addLogos(row) {
  // Markdown links are handled whole so URLs are never edited.
  return row
    .split(/(\[[^\]]*\]\([^)]*\))/)
    .map((part, i) => {
      if (i % 2 === 0) {
        return part.replace(namePattern, (name) => wrap(names[name], name));
      }
      const label = part.slice(1, part.indexOf("]")).replace(/ → Links$/, "");
      return names[label] ? wrap(names[label], part) : part;
    })
    .join("");
}

for (const page of ["docs/on-page/tools.mdx", "docs/off-page/tools.mdx"]) {
  let text = fs.readFileSync(page, "utf8").replace(/\r\n/g, "\n");
  text = text.replace(/## Tool logos\n[\s\S]*?(?=\n## )\n/, "");
  text = text.replace(
    "import ToolGallery from '@site/src/components/ToolGallery';",
    "import Tool from '@site/src/components/Tool';",
  );
  let count = 0;
  text = text
    .split("\n")
    .map((line) => {
      if (!line.startsWith("|")) return line;
      const next = addLogos(line);
      count += next.split("<Tool ").length - 1;
      return next;
    })
    .join("\n");
  fs.writeFileSync(page, text);
  console.log(`${page}: ${count} logos`);
}
