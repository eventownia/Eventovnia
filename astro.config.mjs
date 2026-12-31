import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sierotki } from './src/lib/sierotki.mjs';
import { opisStrony } from './src/lib/mapa.mjs';

/** GitHub Pages samo otwiera /admin/, serwer deweloperski wymaga pełnej nazwy pliku. */
const panelLokalnie = {
  name: 'panel-lokalnie',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, res, next) => {
        if (!/^\/admin\/?$/.test(req.url ?? '')) return next();
        res.writeHead(302, { Location: '/admin/index.html' }).end();
      });
    },
  },
};

export default defineConfig({
  site: 'https://eventovnia.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/admin'), serialize: opisStrony }),
    sierotki(),
    panelLokalnie,
  ],
});
