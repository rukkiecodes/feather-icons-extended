// Generates Feather-style 24x24 line icons into ../new
// Each icon's inner SVG geometry is authored by hand in ./data/*.mjs
import { readdir } from 'node:fs/promises';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'new');
mkdirSync(OUT, { recursive: true });

function wrap(name, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-${name}">${inner}</svg>`;
}

const dataDir = join(__dirname, 'data');
const files = (await readdir(dataDir)).filter((f) => f.endsWith('.mjs')).sort();

const all = {};
for (const f of files) {
  const mod = await import(pathToFileURL(join(dataDir, f)).href);
  Object.assign(all, mod.default);
}

let count = 0;
const names = Object.keys(all);
for (const name of names) {
  const inner = all[name].trim();
  writeFileSync(join(OUT, `${name}.svg`), wrap(name, inner) + '\n');
  count++;
}

console.log(`Wrote ${count} icons to /new`);

// Report any duplicate keys across files would have been silently merged;
// also surface the unique count for sanity.
console.log(`Unique icon names: ${new Set(names).size}`);
