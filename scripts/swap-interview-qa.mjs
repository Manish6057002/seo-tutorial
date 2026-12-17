import fs from "node:fs";
import path from "node:path";

const dir = "docs/interviews";
for (const file of fs.readdirSync(dir).filter((name) => name.endsWith(".mdx"))) {
  const full = path.join(dir, file);
  let text = fs.readFileSync(full, "utf8");
  text = text.replaceAll(
    "import FaqAccordion from '@site/src/components/FaqAccordion';",
    "import InterviewQA from '@site/src/components/InterviewQA';",
  );
  text = text.replaceAll("<FaqAccordion", "<InterviewQA");
  text = text.replaceAll("</FaqAccordion>", "</InterviewQA>");
  fs.writeFileSync(full, text);
  console.log(file);
}
