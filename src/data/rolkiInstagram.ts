// Posty w sekcji „Najnowsze z Instagrama”, od najnowszego. Lista jest w instagram.json, a po wdrożeniu dopisuje się ją w panelu.
// „graj”: film odtworzy się na stronie. Instagram pozwala na to tylko przy rolkach z „oryginalnym dźwiękiem”.
import type { ImageMetadata } from 'astro';
import dane from './instagram.json';
interface Wpis { link: string; data: string; tytul: string; tytulEn?: string; zdjecie: string; graj?: boolean }
const pliki = import.meta.glob<{ default: ImageMetadata }>('../assets/instagram/*.{jpg,jpeg,png,webp,avif}', { eager: true });
export const postyInstagram = (dane.posty as Wpis[])
  .flatMap((p) => {
    const kod = p.link.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)/)?.[1];
    const zdjecie = pliki[`../assets/instagram/${p.zdjecie.split('/').pop()}`]?.default;
    return kod && zdjecie ? [{ ...p, zdjecie, film: !p.link.includes('/p/'), okno: p.graj ? `https://www.instagram.com/reel/${kod}/embed/` : undefined }] : [];
  })
  .sort((a, b) => b.data.localeCompare(a.data))
  .slice(0, 12);
