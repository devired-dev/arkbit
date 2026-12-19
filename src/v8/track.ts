import { url } from '~/site/url';
import { getLessons, neighborsOf, type Lesson, type Step, type Track } from '~/lesson/track';
import { MAGLEV } from './maglev/track';
import { TURBOSHAFT } from './turboshaft/track';
import { GC } from './gc/track';

export const V8_PARTS = [
  { title: 'Do texto ao bytecode', text: 'Tudo que o V8 faz antes de executar a sua primeira linha.' },
  { title: 'Do bytecode à máquina', text: 'Três compiladores. Quanto mais a função roda, mais tempo o V8 aceita gastar com ela.' },
  { title: 'Objetos e memória', text: 'Onde os objetos ficam, como são achados e quem limpa depois.' },
  { title: 'Em volta da linguagem', text: 'Biblioteca padrão, regex, WebAssembly e o segredo de abrir tão rápido.' },
];

const INNER: { track: Track; part: number; order: number; description: string }[] = [
  { track: MAGLEV, part: 2, order: 5, description: 'O compilador que otimiza com pressa. Uma trilha inteira, do que é um compilador até uma otimização seguida linha a linha.' },
  { track: TURBOSHAFT, part: 2, order: 6.5, description: 'A segunda metade do TurboFan, onde o grafo é copiado de novo e de novo até caber na CPU. Trilha inteira em cima de um laço só.' },
  { track: GC, part: 3, order: 7, description: 'Como o V8 descobre o que pode jogar fora. Outra trilha inteira, que começa em "o que é lixo?" e termina em vazamentos de memória.' },
];

export const getV8Lessons = () => getLessons({ dir: 'v8', base: '/v8/' });

export interface V8Item { slug: string; href: string; title: string; description: string; part: number; order: number; track?: Lesson[] }

export async function getV8Items(): Promise<V8Item[]> {
  const inner = await Promise.all(INNER.map(async ({ track, ...place }) => ({ ...place, slug: track.dir, href: url(track.base), title: track.name, track: await getLessons(track) })));
  return [...await getV8Lessons(), ...inner].sort((a, b) => a.order - b.order);
}

export async function getV8Neighbors(href: string) {
  return neighborsOf((await getV8Items()).flatMap((item): Step[] => item.track ?? [item]), href);
}
