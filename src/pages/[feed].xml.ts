import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site, pages } from '../data/site';
import { getPosts } from '../utils/helpers';

// Blog feed at /rss.xml (the file name is a route param only so the feed can disappear).
// With no published posts, getStaticPaths returns [] and no feed is built.
export async function getStaticPaths() {
  return (await getPosts()).length ? [{ params: { feed: 'rss' } }] : [];
}

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} · ${pages.blog.title}`,
    description: pages.blog.intro,
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      categories: p.data.tags,
      link: `/blog/${p.id}/`,
    })),
  });
}
