import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sourceSchema = z.object({
  titre: z.string(),
  auteur: z.string().optional(),
  reference: z.string().optional(),
  url: z.string().optional(),
});

// Statut de relecture : honnête par défaut (en cours), jamais « relu » sans date et rôle.
const reviewSchema = z.object({
  status: z.enum(['brouillon', 'en-relecture', 'relu']).default('en-relecture'),
  by: z.string().optional(),
  date: z.string().optional(),
});

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  level: z.enum(['débutant', 'intermédiaire', 'approfondissement']).default('débutant'),
  order: z.number().default(0),
  // Date réelle de dernière modification (optionnelle). Ne pas renseigner sans
  // modification effective : l'affichage est supprimé tant qu'elle est absente.
  updated: z.coerce.date().optional(),
  review: reviewSchema.optional(),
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
  transmission: mdCollection('transmission'),
  responsables: mdCollection('responsables'),
  presidents: mdCollection('presidents'),
  'sutra-du-lotus': mdCollection('sutra-du-lotus'),
  concepts: mdCollection('concepts'),
  'vivre-ensemble': mdCollection('vivre-ensemble'),
  parcours: mdCollection('parcours'),
  'a-propos': mdCollection('a-propos'),
};
