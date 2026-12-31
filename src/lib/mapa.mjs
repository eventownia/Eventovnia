import { readFile } from 'node:fs/promises';

/**
 * Uzupełnia wpis w mapie strony o zdjęcia i, na blogu, o datę ostatniej zmiany.
 * Dane bierze z gotowego HTML-a, więc nie trzeba ich nigdzie powtarzać.
 */
export async function opisStrony(wpis) {
  const { pathname, origin } = new URL(wpis.url);
  const html = await readFile(new URL(`../../dist${pathname}index.html`, import.meta.url), 'utf8');
  const tresc = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  // Najpierw duże wersje z galerii, potem zdjęcia w treści. Jedno zdjęcie podajemy raz.
  const zdjecia = new Map();
  for (const [, adres] of [...tresc.matchAll(/<a [^>]*?href="(\/_astro\/[^"]+)"[^>]*?data-zdjecie/g), ...tresc.matchAll(/<img [^>]*?src="(\/_astro\/[^"]+)"/g)]) {
    const nazwa = adres.split('/').pop().split('.')[0];
    if (!zdjecia.has(nazwa)) zdjecia.set(nazwa, { url: origin + adres });
  }
  if (zdjecia.size) wpis.img = [...zdjecia.values()];
  const zmiana = html.match(/"dateModified":"([^"]+)"/)?.[1];
  if (zmiana) wpis.lastmod = zmiana;
  return wpis;
}
