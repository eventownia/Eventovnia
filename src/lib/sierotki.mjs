// Po zbudowaniu strony wstawia twardą spację po jednoliterowych słowach (a, i, o, u, w, z),
// żeby nie zostawały same na końcu wiersza. Tak samo skleja „DJ-a” i liczby z jednostkami.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const POMIN = /(<(script|style|textarea|pre|code)\b[\s\S]*?<\/\2>|<[^>]+>)/gi;
const popraw = (tekst) => tekst
  .replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+(?=\S)/g, '$1$2\u00a0')
  .replace(/(\d)\s+(?=(km|zł|osób|kilometrów|godzin|minut)(?![a-ząćęłńóśźż]))/g, '$1\u00a0')
  .replace(/\bDJ-(?=[a-zó])/g, 'DJ-\u2060');

export function poprawHtml(html) {
  let wynik = '';
  let koniec = 0;
  for (const m of html.matchAll(POMIN)) {
    wynik += popraw(html.slice(koniec, m.index)) + m[0];
    koniec = m.index + m[0].length;
  }
  return wynik + popraw(html.slice(koniec));
}

export function sierotki() {
  return {
    name: 'sierotki',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const pliki = await readdir(root, { recursive: true });
        await Promise.all(
          pliki
            .filter((p) => p.endsWith('.html') && !/^(en|admin)[\\/]/.test(p))
            .map(async (p) => {
              const plik = join(root, p);
              await writeFile(plik, poprawHtml(await readFile(plik, 'utf8')));
            }),
        );
      },
    },
  };
}
