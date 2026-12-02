import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'research'> | CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

// Drafts are visible while running `astro dev`, hidden in production builds.
const visible = (data: { draft?: boolean }) => !data.draft || import.meta.env.DEV;

// Frontmatter dates are parsed as UTC, so format in UTC too
// (otherwise 2026-09-01 shows up as "Aug 2026" in California).
const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const dayFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const monthYear = (d: Date) => monthFmt.format(d);
export const fullDate = (d: Date) => dayFmt.format(d);

export function dateRange(start: Date, end?: Date) {
  const s = monthYear(start);
  if (!end) return `${s} – now`;
  const e = monthYear(end);
  return s === e ? s : `${s} – ${e}`;
}

export function readingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

// Ongoing work first, then newest start date.
export async function getWork(kind: 'research' | 'projects'): Promise<Work[]> {
  const items = (await getCollection(kind)) as Work[];
  return items
    .filter((e) => visible(e.data))
    .sort((a, b) => {
      if (!a.data.end !== !b.data.end) return a.data.end ? 1 : -1;
      return b.data.start.valueOf() - a.data.start.valueOf();
    });
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => visible(data));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getSidequests() {
  const quests = await getCollection('sidequests', ({ data }) => visible(data));
  return quests.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function neighbors<T extends { id: string; data: { title: string } }>(list: T[], i: number, base: string) {
  const link = (e: T | undefined) => (e ? { href: `${base}/${e.id}`, title: e.data.title } : undefined);
  return { newer: link(list[i - 1]), older: link(list[i + 1]) };
}

export const uniqueTags = (items: { data: { tags: string[] } }[]) =>
  [...new Set(items.flatMap((i) => i.data.tags))].sort();