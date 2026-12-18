import { url } from '../lib/url';
import { getCollection } from 'astro:content';
import { getLessons, type Lesson } from './maglev';

export const GROUPS = [
  { title: 'Do texto ao bytecode', text: 'Tudo que o V8 faz antes de executar a sua primeira linha.' },
  { title: 'Do bytecode à máquina', text: 'Três compiladores. Quanto mais a função roda, mais tempo o V8 aceita gastar com ela.' },
  { title: 'Objetos e memória', text: 'Onde os objetos ficam, como são achados e quem limpa depois.' },
  { title: 'Em volta da linguagem', text: 'Biblioteca padrão, regex, WebAssembly e o segredo de abrir tão rápido.' },
];

export interface V8Part extends Lesson { lessons?: number }

export async function getV8Parts(): Promise<V8Part[]> {
  const track = await getLessons();
  const own = (await getCollection('lessons')).filter((l) => l.id.startsWith('v8/')).map((entry): V8Part => {
    const slug = entry.id.split('/')[1];
    return { entry, slug, href: url(`/v8/${slug}/`), minutes: Math.max(2, Math.round((entry.body ?? '').split(/\s+/).length / 180)), ...entry.data };
  });
  const maglev: V8Part = { ...track[0], slug: 'maglev', href: url('/v8/maglev/'), title: 'Maglev', description: 'O compilador que otimiza com pressa. Uma trilha inteira, do que é um compilador até uma otimização seguida linha a linha.', part: 2, order: 5, lessons: track.length };
  return [...own, maglev].sort((a, b) => a.order - b.order);
}

export interface Step { title: string; href: string }
export async function getNeighbors(href: string): Promise<{ prev?: Step; next?: Step }> {
  const track = await getLessons();
  const steps: Step[] = (await getV8Parts()).flatMap((p): Step[] => p.lessons ? track : [p]);
  const i = steps.findIndex((s) => s.href === href);
  return { prev: steps[i - 1], next: steps[i + 1] };
}
