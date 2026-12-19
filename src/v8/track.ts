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
  { track: MAGLEV, part: 2, order: 5, description: 'O compilador que deixa o código rápido sem demorar muito para isso. A trilha começa explicando o que é um compilador e termina em uma otimização real, linha por linha.' },
  { track: TURBOSHAFT, part: 2, order: 6.5, description: 'Quando uma função roda muito, o V8 gasta mais tempo para deixá-la rápida. O Turboshaft faz a parte final desse trabalho: otimiza o código e gera as instruções da CPU. Nesta trilha, você acompanha uma função simples do começo ao fim.' },
  { track: GC, part: 3, order: 7, description: 'Como o V8 descobre quais objetos o programa não usa mais e libera a memória deles. A trilha começa do zero e termina em vazamentos de memória.' },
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
