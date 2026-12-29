// Pobiera najnowsze posty z Instagrama i zapisuje je w projekcie, zanim strona się zbuduje.
// Dzięki temu odwiedzający nie łączy się z Instagramem, więc nie ma cookies ani zgody do wyrażenia.
// Kanał: usługa Behold (behold.so), adres w src/config/firma.ts, pole instagramPosty.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { firma } from '../src/config/firma.ts';

const KANAL = process.env.INSTAGRAM_KANAL ?? firma.instagramPosty;
const DANE = 'src/data/instagram.json';
const ZDJECIA = 'src/assets/instagram';
const ILE = 12;

async function pobierz(adres) {
  if (!/^https:\/\//.test(adres ?? '')) throw new Error(`zły adres: ${adres}`);
  const odp = await fetch(adres, { signal: AbortSignal.timeout(20_000) });
  if (!odp.ok) throw new Error(`odpowiedź ${odp.status} z ${new URL(adres).host}`);
  return odp;
}

/** Podpis bez hasztagów i pustych linii. Długość przycina wygląd karty. */
const podpis = (t) => (t ?? '').replace(/#[\p{L}\p{N}_]+/gu, '').replace(/[^\S\n]+/g, ' ').split('\n').map((l) => l.trim()).filter(Boolean).join('\n').slice(0, 400);
const rodzaj = (p) => (p.mediaType === 'VIDEO' ? 'film' : p.mediaType === 'CAROUSEL_ALBUM' ? 'album' : 'zdjecie');

async function posty() {
  const { posts } = await (await pobierz(KANAL)).json();
  if (!Array.isArray(posts) || posts.length === 0) throw new Error('kanał nie zwrócił żadnego posta');
  const najnowsze = posts.toSorted((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp)).slice(0, ILE);
  const wyniki = await Promise.allSettled(najnowsze.map(async (p) => {
    const kod = /^https:\/\/www\.instagram\.com\/(?:[\w.]+\/)?(?:p|reel|tv)\/([\w-]+)\/?/.exec(p.permalink)?.[1];
    if (!kod) throw new Error(`nieznany link do posta: ${p.permalink}`);
    const obraz = p.sizes?.large?.mediaUrl ?? p.sizes?.medium?.mediaUrl ?? p.thumbnailUrl ?? p.mediaUrl;
    const plik = await sharp(Buffer.from(await (await pobierz(obraz)).arrayBuffer()))
      .rotate().resize({ width: 900, withoutEnlargement: true }).jpeg({ quality: 84 }).toBuffer();
    return { plik, wpis: { kod, url: p.permalink, data: new Date(p.timestamp).toISOString(), rodzaj: rodzaj(p), podpis: podpis(p.prunedCaption ?? p.caption) } };
  }));
  // Jeden wadliwy post nie zatrzymuje reszty.
  for (const w of wyniki) if (w.status === 'rejected') console.warn(`Instagram: pomijam post (${w.reason.message}).`);
  const dobre = wyniki.flatMap((w) => (w.status === 'fulfilled' ? [w.value] : []));
  if (dobre.length === 0) throw new Error('żadnego posta nie dało się zapisać');
  return dobre;
}

if (!KANAL) {
  console.log('Instagram: kanał nie jest jeszcze podłączony, zostają posty zapisane w projekcie.');
} else {
  try {
    const nowe = await posty();
    await mkdir(ZDJECIA, { recursive: true });
    const potrzebne = new Set(nowe.map((n) => `${n.wpis.kod}.jpg`));
    for (const n of nowe) await writeFile(`${ZDJECIA}/${n.wpis.kod}.jpg`, n.plik);
    await writeFile(DANE, `${JSON.stringify(nowe.map((n) => n.wpis), null, 2)}\n`);
    for (const f of await readdir(ZDJECIA)) if (!potrzebne.has(f)) await rm(`${ZDJECIA}/${f}`);
    console.log(`Instagram: zapisane posty: ${nowe.length}, ostatni z ${nowe[0].wpis.data.slice(0, 10)}.`);
  } catch (e) {
    console.warn(`Instagram: nie udało się pobrać postów (${e.message}). Zostają posty zapisane w projekcie.`);
    // Przy samym odświeżaniu lepiej nie publikować nic: na stronie zostaje poprzednia, nowsza wersja.
    if (process.env.INSTAGRAM_WYMAGANY) process.exit(1);
  }
}
