import { getCollection } from 'astro:content';
import { url } from '~/site/url';

export interface Part { title: string; text: string }

export interface Track {
  name: string;
  base: string;
  dir: string;
  slugPrefix?: string;
  title: string;
  description: string;
  intro: string;
  source: string;
  commit: string;
  parts: Part[];
}

export async function getLessons({ dir, base, slugPrefix = '' }: Pick<Track, 'dir' | 'base' | 'slugPrefix'>) {
  const all = (await getCollection('lessons')).filter((l) => l.id.startsWith(`${dir}/`));
  return all.sort((a, b) => a.data.order - b.data.order).map((entry) => {
    const path = entry.id.split('/').pop()!;
    const words = (entry.body ?? '').split(/\s+/).length;
    return { entry, path, slug: slugPrefix + path, href: url(`${base}${path}/`), minutes: Math.max(2, Math.round(words / 180)), ...entry.data };
  });
}

export type Lesson = Awaited<ReturnType<typeof getLessons>>[number];

export interface Step { title: string; href: string }
export interface Neighbors { prev?: Step; next?: Step }

export function neighborsOf(steps: Step[], href: string): Neighbors {
  const i = steps.findIndex((s) => s.href === href);
  return { prev: steps[i - 1], next: steps[i + 1] };
}

export function crumbsOf({ base }: Pick<Track, 'base'>) {
  const names = base.split('/').filter(Boolean);
  return names.map((label, i) => ({ label, href: url(`/${names.slice(0, i + 1).join('/')}/`) }));
}
