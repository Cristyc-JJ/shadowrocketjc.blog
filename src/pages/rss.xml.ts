import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  const tutorials = await getCollection('tutorials');

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: new Date(a.data.updatedAt),
      link: `/articles/${a.id}/`,
    })),
    ...tutorials.map((t) => ({
      title: t.data.title,
      description: t.data.description,
      pubDate: new Date(t.data.updatedAt),
      link: `/tutorials/${t.id}/`,
    })),
  ];

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items,
    customData: '<language>zh-CN</language>',
  });
}
