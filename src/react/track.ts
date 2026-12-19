import { url } from '~/site/url';
import { getCollection } from 'astro:content';
import type { Lesson } from '~/lesson/track';

export { REACT_COMMIT, REACT_VERSION } from './source.mjs';

export const REACT_PARTS = [
  { title: 'Do JSX à árvore', text: 'O que você escreve, o que o React guarda e por que ele guarda em dobro.' },
  { title: 'Renderizar', text: 'A volta pela árvore, um componente por vez, e tudo que dá para pular no caminho.' },
  { title: 'Estado e urgência', text: 'Onde mora o valor de um useState e quem decide a hora de processar cada mudança.' },
  { title: 'Chegar na tela', text: 'O momento em que o DOM muda, os effects e o que acontece quando falta um dado.' },
];

export interface ReactLesson extends Lesson { path: string }

export async function getReactLessons(): Promise<ReactLesson[]> {
  const all = (await getCollection('lessons')).filter((l) => l.id.startsWith('react/'));
  return all.sort((a, b) => a.data.order - b.data.order).map((entry) => {
    const path = entry.id.split('/')[1];
    const words = (entry.body ?? '').split(/\s+/).length;
    return { entry, path, slug: `react-${path}`, href: url(`/react/${path}/`), minutes: Math.max(2, Math.round(words / 180)), ...entry.data };
  });
}
