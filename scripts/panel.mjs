// Kopiuje skrypt panelu Sveltia CMS do public/admin, żeby panel działał z naszej domeny.
import { cp, copyFile, mkdir } from 'node:fs/promises';

const zrodlo = 'node_modules/@sveltia/cms/dist';
await mkdir('public/admin', { recursive: true });
await copyFile(`${zrodlo}/sveltia-cms.js`, 'public/admin/sveltia-cms.js');
await cp(`${zrodlo}/chunks`, 'public/admin/chunks', { recursive: true, filter: (p) => !p.endsWith('.map') });
