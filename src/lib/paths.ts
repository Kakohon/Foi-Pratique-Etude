import { getCollection } from 'astro:content';

type CollName = 'foi' | 'pratique' | 'etude' | 'transmission' | 'responsables' | 'presidents' | 'sutra-du-lotus' | 'parcours' | 'a-propos' | 'concepts' | 'vivre-ensemble';

export async function makePaths(name: CollName, sectionHref: string) {
  const entries = (await getCollection(name))
    .filter((e) => !e.data.draft)
    .sort((a, b) => a.data.order - b.data.order);
  return entries.map((entry, i) => ({
    params: { slug: entry.id },
    props: {
      entry,
      prev: entries[i - 1] ? { title: entries[i - 1].data.title, href: `${sectionHref}${entries[i - 1].id}/` } : undefined,
      next: entries[i + 1] ? { title: entries[i + 1].data.title, href: `${sectionHref}${entries[i + 1].id}/` } : undefined,
    },
  }));
}

export async function sortedEntries(name: CollName) {
  return (await getCollection(name)).filter((e) => !e.data.draft).sort((a, b) => a.data.order - b.data.order);
}
