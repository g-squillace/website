import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const gestionaleDir = 'src/pages/area-riservata/gestionale';
const idPattern = /\bid=(?:\{`([^`]+)`\}|"([^"]+)")/g;

function duplicateIds(source: string): string[] {
  const occurrences = new Map<string, number[]>();
  source.split('\n').forEach((line, index) => {
    for (const match of line.matchAll(idPattern)) {
      const literal = match[1] ?? match[2] ?? '';
      const shape = literal.replace(/\$\{[^}]+\}/g, '<expr>');
      occurrences.set(shape, [...(occurrences.get(shape) ?? []), index + 1]);
    }
  });
  return [...occurrences]
    .filter(([, lines]) => lines.length > 1)
    .map(([shape, lines]) => `${shape} (righe ${lines.join(', ')})`);
}

function astroPages(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return astroPages(path);
    return entry.name.endsWith('.astro') ? [path] : [];
  });
}

for (const page of astroPages(gestionaleDir)) {
  test(`${relative(gestionaleDir, page)} non genera due elementi con lo stesso id`, () => {
    assert.deepEqual(duplicateIds(readFileSync(page, 'utf8')), []);
  });
}
