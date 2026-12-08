import { readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const imagesDirectory = join(projectRoot, 'imagens');
const entries = await readdir(imagesDirectory, { withFileTypes: true });

const comics = entries
  .filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.png'))
  .map(entry => {
    const match = entry.name.match(/^(\d+)[ _-]+(.+?)\.png$/i);
    if (!match) return null;
    return {
      file: entry.name,
      number: match[1],
      title: entry.name.slice(0, -4),
      order: Number(match[1]),
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'pt-BR'))
  .map(({ order, ...comic }) => comic);

if (comics.length === 0) {
  throw new Error(`No numbered PNG comics found in ${imagesDirectory}`);
}

await writeFile(
  join(imagesDirectory, 'catalogo.json'),
  `${JSON.stringify(comics, null, 2)}\n`,
  'utf8',
);

console.log(`Catalog generated with ${comics.length} comics.`);
