// Every content file is validated here. A typo or missing field fails the build.
import { existsSync } from 'node:fs';
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areaIds } from './config/areas';

// Files starting with "_" are ignored, so they can be used for drafts.
const markdown = (name: string) =>
  glob({ pattern: '**/[^_]*.md', base: `./src/content/${name}` });

const links = z.strictObject({
  website: z.url().optional(),
  scholar: z.url().optional(),
  github: z.url().optional(),
  linkedin: z.url().optional(),
});

// Astro only logs a missing reference, so check the file to fail the build.
const person = reference('team').refine(
  (ref) => existsSync(`./src/content/team/${ref.id}.md`),
  'No file with this name in src/content/team',
);

// The Markdown body is the bio shown on the member card.
const team = defineCollection({
  loader: markdown('team'),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      role: z.string(),
      order: z.number().int(),
      director: z.boolean().default(false), // shown in the block at the top of Team
      photo: image().optional(), // alt text is the member's name
      links: links.default({}),
    }),
});

// summary: the 1–2 lines on the card. The Markdown body keeps the full description.
const projects = defineCollection({
  loader: markdown('projects'),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      area: z.enum(areaIds),
      summary: z.string(),
      order: z.number().int(),
      draft: z.boolean().default(false), // true keeps the project off the site until it is ready
      team: z.array(person).default([]), // people with a team file
      otherLeads: z.array(z.string()).default([]), // people without one
      status: z.enum(['Ongoing', 'Completed', 'Under review']).optional(),
      statusNote: z.string().optional(), // e.g. the venue, shown in brackets after the status
      figure: z.strictObject({ src: image(), alt: z.string().min(1) }).optional(),
      links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
    }),
});

const news = defineCollection({
  loader: markdown('news'),
  schema: z.strictObject({
    date: z.coerce.date(),
    text: z.string(),
    link: z.url().optional(),
  }),
});

const alumni = defineCollection({
  loader: markdown('alumni'),
  schema: z.strictObject({
    name: z.string().min(1),
    degree: z.string().min(1),
    year: z.number().int(),
    now: z.string().optional(),
  }),
});

export const collections = { team, alumni, projects, news };
