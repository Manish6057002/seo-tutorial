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

function escapeJsString(value) {
  return JSON.stringify(value);
}

function convertFaqSection(sectionBody) {
  const lines = sectionBody.replace(/\r\n/g, "\n").split("\n");
  const items = [];
  let current = null;

  for (const line of lines) {
    const heading = line.match(/^###\s+(.+)\s*$/);
    if (heading) {
      if (current) items.push(current);
      current = {question: heading[1].trim(), answerLines: []};
      continue;
    }
    if (!current) continue;
    // Stop collecting if we hit a non-FAQ continuation marker mid-body
    if (/^(Next:|Ready for|Practice the|Try recreating|Go to |Test yourself)/.test(line)) {
      break;
    }
    current.answerLines.push(line);
  }
  if (current) items.push(current);

  if (items.length === 0) return null;

  const rendered = items
    .map((item) => {
      const answer = item.answerLines.join("\n").trim();
      return `  {\n    question: ${escapeJsString(item.question)},\n    answer: ${escapeJsString(answer)},\n  }`;
    })
    .join(",\n");

  return `<FaqAccordion\n  items={[\n${rendered}\n  ]}\n/>`;
}

/** Extract FAQ body: from ## FAQ until next ## heading or EOF (not end-of-line). */
function extractFaq(text) {
  const normalized = text.replace(/\r\n/g, "\n");
  const start = normalized.search(/^## FAQ\s*$/m);
  if (start < 0) return null;

  const afterHeading = normalized.indexOf("\n", start);
  if (afterHeading < 0) return null;

  const rest = normalized.slice(afterHeading + 1);
  const nextH2 = rest.search(/^## /m);
  const body = nextH2 >= 0 ? rest.slice(0, nextH2) : rest;
  const end = nextH2 >= 0 ? afterHeading + 1 + nextH2 : normalized.length;

  return {
    normalized,
    start,
    end,
    body,
  };
}

const importLine =
  "import FaqAccordion from '@site/src/components/FaqAccordion';";

let converted = 0;
for (const file of walk("docs")) {
  let text = fs.readFileSync(file, "utf8");
  if (!/^## FAQ\s*$/m.test(text)) continue;
  if (text.includes("<FaqAccordion")) {
    console.log(`already converted: ${file}`);
    continue;
  }

  const extracted = extractFaq(text);
  if (!extracted) {
    console.log(`skip (no match): ${file}`);
    continue;
  }

  const accordion = convertFaqSection(extracted.body);
  if (!accordion) {
    console.log(`skip (no items): ${file}`);
    continue;
  }

  // Keep any trailing prose after the last FAQ answer (Next:/Ready for/etc.)
  const trailing = extracted.body
    .replace(/\r\n/g, "\n")
    .split("\n")
    .reduce(
      (acc, line) => {
        if (acc.collecting) {
          acc.lines.push(line);
          return acc;
        }
        if (
          /^(Next:|Ready for|Practice the|Try recreating|Go to |Test yourself)/.test(
            line,
          )
        ) {
          acc.collecting = true;
          acc.lines.push(line);
        }
        return acc;
      },
      {collecting: false, lines: []},
    );

  const trailingText = trailing.lines.join("\n").trim();
  const replacement =
    `## FAQ\n\n${accordion}` +
    (trailingText ? `\n\n${trailingText}\n` : `\n`);

  text = extracted.normalized.slice(0, extracted.start) +
    replacement +
    extracted.normalized.slice(extracted.end);

  if (!text.includes(importLine)) {
    if (/^import /m.test(text)) {
      const lastImport = [...text.matchAll(/^import .+$/gm)].at(-1);
      if (lastImport) {
        const idx = lastImport.index + lastImport[0].length;
        text = `${text.slice(0, idx)}\n${importLine}${text.slice(idx)}`;
      }
    } else if (text.startsWith("---")) {
      const endFm = text.indexOf("---", 3);
      const insertAt = endFm >= 0 ? endFm + 3 : 0;
      text = `${text.slice(0, insertAt)}\n\n${importLine}${text.slice(insertAt)}`;
    } else {
      text = `${importLine}\n\n${text}`;
    }
  }

  fs.writeFileSync(file, text);
  converted += 1;
  console.log(`converted ${file}`);
}

console.log(`done: ${converted} files`);
