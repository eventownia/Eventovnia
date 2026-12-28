import type { ImageMetadata } from 'astro';

const pliki = import.meta.glob<{ default: ImageMetadata }>('../assets/foto/*.jpg', { eager: true });

/** Zwraca zdjęcie z src/assets/foto po nazwie bez rozszerzenia. */
export function foto(nazwa: string): ImageMetadata {
  const plik = pliki[`../assets/foto/${nazwa}.jpg`];
  if (!plik) throw new Error(`Brak zdjęcia: ${nazwa}`);
  return plik.default;
}
