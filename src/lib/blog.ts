import { getCollection } from 'astro:content';

export const dataPl = (d: Date) => d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Opublikowane wpisy, od najnowszego. Szkice widać tylko w trybie deweloperskim. */
export async function wpisy() {
  const w = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.szkic);
  return w.sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}
export const minuty = (tekst: string) => Math.max(1, Math.round(tekst.split(/\s+/).length / 200));
