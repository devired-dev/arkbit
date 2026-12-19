import { url } from '~/site/url';
import { getLessons, neighborsOf, type Lesson, type Step, type Track } from '~/lesson/track';
import { MAGLEV } from './maglev/track';
import { TURBOSHAFT } from './turboshaft/track';
import { GC } from './gc/track';

export const V8_PARTS = [
  { title: 'Do texto ao bytecode', text: 'O que acontece entre você salvar o arquivo e a primeira linha rodar.' },
  { title: 'Do bytecode à máquina', text: 'O V8 tem três compiladores. Uma função que roda pouco passa pelo mais simples, e as que rodam muito vão ganhando versões cada vez melhores.' },
  { title: 'Objetos e memória', text: 'Como o V8 guarda os seus objetos, encontra as propriedades deles e libera a memória quando você não precisa mais.' },
  { title: 'Em volta da linguagem', text: 'O que vem junto com o JavaScript: funções prontas, expressões regulares e WebAssembly.' },
];

const INNER: { track: Track; part: number; order: number; description: string }[] = [
  { track: MAGLEV, part: 2, order: 5, description: 'Entra em cena quando uma função já rodou bastante. Ele otimiza o que dá para otimizar rápido. A trilha começa pelo básico, então não precisa saber nada de compiladores.' },
  { track: TURBOSHAFT, part: 2, order: 6.5, description: 'É a segunda metade do TurboFan, a que faz as últimas otimizações e escreve o código de máquina. Para entender como funciona, pegamos uma função que soma um array e acompanhamos até ela virar instruções da CPU.' },
  { track: GC, part: 3, order: 7, description: 'Você cria objetos o tempo todo e nunca precisa apagar nenhum. Quem faz isso é o coletor de lixo, e aqui dá para ver como ele descobre o que pode ir embora.' },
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
