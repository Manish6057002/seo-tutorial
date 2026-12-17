import fs from "node:fs";
import path from "node:path";

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.mdx?$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const openRe = /^:::(tip|info|warning|note|danger|caution)\b.*$/gm;
const closeRe = /^:::$/gm;
let bad = 0;
for (const file of walk("docs")) {
  const text = fs.readFileSync(file, "utf8");
  const parts = text.split(/(^```[\s\S]*?^```)/m);
  let opens = 0;
  let closes = 0;
  for (let i = 0; i < parts.length; i += 1) {
    if (i % 2 === 1) continue;
    opens += (parts[i].match(openRe) || []).length;
    closes += (parts[i].match(closeRe) || []).length;
  }
  if (opens !== closes) {
    bad += 1;
    console.log(`${file}: opens=${opens} closes=${closes}`);
  }
}
console.log(bad === 0 ? "all admonitions balanced" : `${bad} files unbalanced`);
