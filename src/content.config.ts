import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { rolki, type Rolka } from './data/rolki';

// Panel zapisuje puste pola jako '', więc traktujemy je jak brak wartości.
const puste = (v: unknown) => (v === '' || v === null ? undefined : v);

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      tytul: z.string().min(5),
      data: z.coerce.date(),
      aktualizacja: z.preprocess(puste, z.coerce.date().optional()),
      kategoria: z.enum(['Planowanie', 'Muzyka', 'Atrakcje', 'Realizacje']),
      zajawka: z.string().min(20),
      zdjecie: image(),
      zdjecieOpis: z.string().min(5),
      seoTytul: z.preprocess(puste, z.string().optional()),
      seoOpis: z.preprocess(puste, z.string().optional()),
      // Tylko w relacjach z imprez (kategoria Realizacje):
      miejscowosc: z.preprocess(puste, z.string().optional()),
      sala: z.preprocess(puste, z.string().optional()),
      /** Pionowy film obok tekstu, nazwa z src/data/rolki.ts */
      rolka: z.preprocess(puste, z.enum(Object.keys(rolki) as [Rolka, ...Rolka[]]).optional()),
      szkic: z.boolean().default(false),
    }),
});

export const collections = { blog };
