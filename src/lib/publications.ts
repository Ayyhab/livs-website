// Turns every .bib file in src/content/publications into grouped entries for the Publications page.
import { Cite } from '@citation-js/core';
import '@citation-js/plugin-bibtex';
import { getCollection } from 'astro:content';
import { codeLinks, memberMatcher } from './bib';

interface CslName {
  given?: string;
  family?: string;
  literal?: string;
}

interface CslItem {
  id: string;
  type: string;
  title?: string;
  author?: CslName[];
  'container-title'?: string;
  publisher?: string;
  genre?: string;
  issued?: { 'date-parts'?: number[][] };
  DOI?: string;
  URL?: string;
}

export interface Author {
  name: string;
  member: boolean;
}

export interface Publication {
  title: string;
  authors: Author[];
  venue: string;
  year?: number;
  url?: string;
  urlLabel: string; // "Paper" for a DOI or publisher page, otherwise "Link"
  code?: string;
}

export interface PublicationGroup {
  title: string;
  entries: Publication[];
}

// BibTeX types land in one of these sections; anything else goes in "Other Publications".
const groups = [
  { title: 'Journal Publications', types: ['article-journal', 'article'] },
  { title: 'Conference Publications', types: ['paper-conference', 'chapter'] },
  { title: 'Theses', types: ['thesis'] },
];

const files = import.meta.glob<string>('../content/publications/[^_]*.bib', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export async function getPublications(): Promise<PublicationGroup[]> {
  const isMember = memberMatcher(
    (await getCollection('team')).map(({ data }) => data.name),
  );

  const seen = new Set<string>();
  const all: (Publication & { type: string })[] = [];
  for (const bib of Object.values(files)) {
    const code = codeLinks(bib);
    for (const item of new Cite(bib).data as CslItem[]) {
      // The same paper can be in two people's files; keep the first copy.
      const key = (item.DOI ?? item.title ?? item.id).toLowerCase().replace(/\W/g, '');
      if (seen.has(key)) continue;
      seen.add(key);

      const venue =
        item.type === 'thesis'
          ? [item.genre, item.publisher].filter(Boolean).join(', ')
          : (item['container-title'] ?? item.publisher ?? '');
      all.push({
        type: item.type,
        title: item.title ?? '[Untitled]',
        authors: (item.author ?? []).map((a) => ({
          name: a.literal ?? [a.given, a.family].filter(Boolean).join(' '),
          member: isMember(a),
        })),
        venue,
        year: item.issued?.['date-parts']?.[0]?.[0],
        url: item.URL ?? (item.DOI ? `https://doi.org/${item.DOI}` : undefined),
        urlLabel: item.DOI || item.type !== 'thesis' ? 'Paper' : 'Link',
        code: code.get(item.id),
      });
    }
  }
  all.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

  const known = groups.flatMap((g) => g.types);
  return [
    ...groups.map(({ title, types }) => ({
      title,
      entries: all.filter((p) => types.includes(p.type)),
    })),
    { title: 'Other Publications', entries: all.filter((p) => !known.includes(p.type)) },
  ].filter((group) => group.entries.length > 0);
}
