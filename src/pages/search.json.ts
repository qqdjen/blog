import { getCollection } from 'astro:content';
import { withBase } from '@/lib/paths';
import { postSlug } from '@/lib/posts';
import { PAGE_SEARCH_ENTRIES, type SearchEntry } from '@/lib/search';

export async function GET(): Promise<Response> {
  const [posts, chapters] = await Promise.all([getCollection('blog'), getCollection('docs')]);
  const postEntries: SearchEntry[] = posts
    .filter((post) => !post.data.draft)
    .map((post) => ({
      title: post.data.title,
      description: post.data.description,
      tags: post.data.tags,
      body: post.body ?? '',
      url: `/blog/${postSlug(post)}/`,
    }));

  const bookEntries: SearchEntry[] = chapters
    .filter(({ id, data }) => !data.draft && (id === 'investing' || id.startsWith('investing/')))
    .map(({ id, data, body }) => ({
      title: data.title,
      description: data.description ?? '',
      tags: ['book', 'investing'],
      body: body ?? '',
      url: `/${id.replace(/\/index$/, '').normalize()}/`,
    }));

  const entries: SearchEntry[] = [...PAGE_SEARCH_ENTRIES, ...postEntries, ...bookEntries].map((entry) => ({
    ...entry,
    url: withBase(entry.url),
  }));

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json' },
  });
}
