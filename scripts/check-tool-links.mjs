// Reports the HTTP status and page title for every tool link.
import {readFileSync} from 'node:fs';

const source = readFileSync(new URL('../src/components/Tool/links.ts', import.meta.url), 'utf8');
const links = [...source.matchAll(/^\s+'?([\w-]+)'?: '(https:[^']+)',/gm)];

const results = await Promise.all(
  links.map(async ([, id, url]) => {
    try {
      const res = await fetch(url, {
        headers: {'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36'},
        signal: AbortSignal.timeout(20000),
      });
      const title = (await res.text()).match(/<title[^>]*>([^<]*)/i)?.[1].trim().slice(0, 70) ?? '';
      return `${res.status} ${id} -> ${res.url.slice(0, 80)} | ${title}`;
    } catch (error) {
      return `ERR ${id} -> ${url} | ${error.cause?.code ?? error.message}`;
    }
  }),
);

console.log(results.join('\n'));
console.log(`${links.length} links checked`);
