import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sourceSchema = z.object({
  titre: z.string(),
  auteur: z.string().optional(),
  reference: z.string().optional(),
  url: z.string().optional(),
});

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  level: z.enum(['débutant', 'intermédiaire', 'approfondissement']).default('débutant'),
  order: z.number().default(0),
  updated: z.coerce.date().optional(),
  sources: z.array(sourceSchema).default([]),
  draft: z.boolean().default(false),
});

function mdCollection(dir: string) {
  return defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${dir}` }),
    schema: articleSchema,
  });
}

export const collections = {
  foi: mdCollection('foi'),
  pratique: mdCollection('pratique'),
  etude: mdCollection('etude'),
  responsables: mdCollection('responsables'),
  presidents: mdCollection('presidents'),
  'sutra-du-lotus': mdCollection('sutra-du-lotus'),
  concepts: mdCollection('concepts'),
  parcours: mdCollection('parcours'),
  'a-propos': mdCollection('a-propos'),
};
