import { getCollection } from 'astro:content';
import { url } from '~/site/url';

export async function getTrack(dir: string, base: string, prefix = '') {
  const all = (await getCollection('lessons')).filter((l) => l.id.startsWith(`${dir}/`));
  return all.sort((a, b) => a.data.order - b.data.order).map((entry) => {
    const path = entry.id.split('/')[1];
    const words = (entry.body ?? '').split(/\s+/).length;
    return { entry, path, slug: prefix + path, href: url(`${base}${path}/`), minutes: Math.max(2, Math.round(words / 180)), ...entry.data };
  });
}

export type Lesson = Awaited<ReturnType<typeof getTrack>>[number];

export interface Part { title: string; text: string }

export const trackPaths = (lessons: Lesson[]) => lessons.map((lesson, i) => ({ params: { lesson: lesson.path }, props: { lesson, neighbors: { prev: lessons[i - 1], next: lessons[i + 1] } } }));
