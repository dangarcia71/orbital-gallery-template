import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

const root = resolve('dist');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory()
    ? walk(resolve(directory, entry.name)) : resolve(directory, entry.name)))).flat();
}
const pages = (await walk(root)).filter(file => file.endsWith('.html'));
const errors = [];
let references = 0;
for (const page of pages) {
  const html = await readFile(page, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${relative(root, page)}: duplicate IDs`);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (/^(?:https?:|data:|mailto:|tel:|\/\/)/i.test(value)) continue;
    const url = new URL(value, `https://fixture.invalid/${relative(root, page).replaceAll('\\', '/')}`);
    const localPath = decodeURIComponent(url.pathname);
    let destination = resolve(root, '.' + localPath);
    try {
      if ((await stat(destination)).isDirectory()) destination = resolve(destination, 'index.html');
      await stat(destination);
      if (url.hash && destination.endsWith('.html')) {
        const target = await readFile(destination, 'utf8');
        const fragment = decodeURIComponent(url.hash.slice(1));
        if (!target.includes(`id="${fragment}"`)) errors.push(`${relative(root, page)}: missing fragment ${value}`);
      }
    } catch { errors.push(`${relative(root, page)}: missing resource ${value}`); }
    references++;
  }
}
if (errors.length) throw new Error(errors.join('\n'));
console.log(`OK: ${pages.length} HTML pages, ${references} local references and unique page IDs. External links are not fetched.`);
