import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Shared shape for research + projects. Add a field here, then use it in the markdown frontmatter.
const work = z.object({
  title: z.string(),
  org: z.string(),
  role: z.string().optional(),
  location: z.string().optional(),
  start: z.coerce.date(),
  end: z.coerce.date().optional(), // leave out for "now"
  summary: z.string(), // one sentence, shown on cards and list rows
  tags: z.array(z.string()).default([]),
  people: z.array(z.string()).default([]), // supervisors / collaborators
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  featured: z.boolean().default(false), // show on the home page
  group: z.string().optional(), // projects page section (see projectGroups in site.ts)
  draft: z.boolean().default(false), // drafts show in dev, hidden in the real build
  cover: z.string().optional(), // cover image
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: work,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: work,
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Each sidequest is a folder: src/content/sidequests/<name>/index.md + its photos.
const sidequests = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/sidequests' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      place: z.string(),
      coords: z.string().optional(), // e.g. "37.88°N 122.24°W"
      caption: z.string().optional(),
      cover: image().optional(), // relative path, e.g. ./cover.jpg
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { research, projects, blog, sidequests };