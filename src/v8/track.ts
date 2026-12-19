import { url } from '~/site/url';
import { getCollection } from 'astro:content';
import { getLessons } from './maglev/track';
import type { Lesson } from '~/lesson/track';
import { getGcLessons } from './gc/track';

export const GROUPS = [
  { title: 'Do texto ao bytecode', text: 'Tudo que o V8 faz antes de executar a sua primeira linha.' },
  { title: 'Do bytecode à máquina', text: 'Três compiladores. Quanto mais a função roda, mais tempo o V8 aceita gastar com ela.' },
  { title: 'Objetos e memória', text: 'Onde os objetos ficam, como são achados e quem limpa depois.' },
  { title: 'Em volta da linguagem', text: 'Biblioteca padrão, regex, WebAssembly e o segredo de abrir tão rápido.' },
];

export interface V8Part extends Lesson { track?: Lesson[] }

export async function getV8Parts(): Promise<V8Part[]> {
  const [maglev, gc] = [await getLessons(), await getGcLessons()];
  const own = (await getCollection('lessons')).filter((l) => l.id.startsWith('v8/')).map((entry): V8Part => {
    const slug = entry.id.split('/')[1];
    return { entry, slug, href: url(`/v8/${slug}/`), minutes: Math.max(2, Math.round((entry.body ?? '').split(/\s+/).length / 180)), ...entry.data };
  });
  const tracks: V8Part[] = [
    { ...maglev[0], slug: 'maglev', href: url('/v8/maglev/'), title: 'Maglev', description: 'O compilador que otimiza com pressa. Uma trilha inteira, do que é um compilador até uma otimização seguida linha a linha.', part: 2, order: 5, track: maglev },
    { ...gc[0], slug: 'gc', href: url('/v8/gc/'), title: 'Coletor de lixo', description: 'Como o V8 descobre o que pode jogar fora. Outra trilha inteira, que começa em "o que é lixo?" e termina em vazamentos de memória.', part: 3, order: 7, track: gc },
  ];
  return [...own, ...tracks].sort((a, b) => a.order - b.order);
}

export interface Step { title: string; href: string }
export async function getNeighbors(href: string): Promise<{ prev?: Step; next?: Step }> {
  const steps: Step[] = (await getV8Parts()).flatMap((p): Step[] => p.track ?? [p]);
  const i = steps.findIndex((s) => s.href === href);
  return { prev: steps[i - 1], next: steps[i + 1] };
}
