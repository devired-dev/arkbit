import { getCollection } from 'astro:content';
import { url } from '~/site/url';

export async function getTrack(dir: string, base: string) {
  const all = (await getCollection('lessons')).filter((l) => l.id.startsWith(`${dir}/`));
  return all.sort((a, b) => a.data.order - b.data.order).map((entry) => {
    const slug = entry.id.split('/')[1];
    const words = (entry.body ?? '').split(/\s+/).length;
    return { entry, slug, href: url(`${base}${slug}/`), minutes: Math.max(2, Math.round(words / 180)), ...entry.data };
  });
}

export type Lesson = Awaited<ReturnType<typeof getTrack>>[number];
