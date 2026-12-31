import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const pliki = import.meta.glob<{ default: ImageMetadata }>('../assets/foto/*.jpg', { eager: true });

/** Zwraca zdjęcie z src/assets/foto po nazwie bez rozszerzenia. */
export function foto(nazwa: string): ImageMetadata {
  const plik = pliki[`../assets/foto/${nazwa}.jpg`];
  if (!plik) throw new Error(`Brak zdjęcia: ${nazwa}`);
  return plik.default;
}

/** Kadr 1200 × 630 do wyników Google i podglądu linku. Google woli prawdziwe zdjęcie niż grafikę z napisem. */
export const okladka = async (nazwa: string) => (await getImage({ src: foto(nazwa), width: 1200, height: 630, fit: 'cover', format: 'jpeg', quality: 80 })).src;
