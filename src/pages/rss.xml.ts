import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { wpisy } from '../lib/blog';
export async function GET(context: APIContext) {
  return rss({
    title: 'Blog Eventovni',
    description: 'Porady o muzyce, prowadzeniu i atrakcjach na imprezy.',
    site: context.site!,
    items: (await wpisy()).map((w) => ({ title: w.data.tytul, description: w.data.zajawka, pubDate: w.data.data, link: `/blog/${w.id}/` })),
    customData: '<language>pl</language>',
  });
}
