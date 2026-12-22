// GitHub Pages ignores public/_redirects. This writes a small redirect page for each old URL listed
// there (e.g. /kontakt/ → /preise/#anfrage), so links and search results of the old site still land.
// Run after `npm run build`:  node tools/static-redirects.mjs dist
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2] || 'dist';
const site = 'https://www.ferienhaus-untermoos.at';
const rules = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8')
  .split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  .map((l) => l.split(/\s+/)).filter(([from, to]) => from && to && from.startsWith('/'));
const seen = new Set();
for (const [from, to] of rules) {
  const dir = join(out, from.replace(/^\/|\/$/g, ''));
  if (seen.has(dir) || existsSync(join(dir, 'index.html'))) continue;
  seen.add(dir);
  mkdirSync(dir, { recursive: true });
  const target = site + to;
  writeFileSync(join(dir, 'index.html'), `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Untermoos</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash.replace(/^#$/, ''))</script></head>
<body><p><a href="${to}">Weiter zu ${target}</a></p></body></html>\n`);
  console.log(`${from} → ${to}`);
}
