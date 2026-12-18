import { url } from '../lib/url';
import { getCollection } from 'astro:content';

export { V8_COMMIT, v8Url } from '../lib/v8-source.mjs';

export const PARTS = [
  { title: 'Fundamentos de compiladores', text: 'O código do Maglev fala em IR, SSA e Phi sem explicar. Aqui explicamos.' },
  { title: 'A essência do Maglev', text: 'O V8 observa o programa, aposta que ele vai se repetir e precisa saber voltar atrás quando erra.' },
  { title: 'O grafo por dentro', text: 'Nós, blocos e o laço que transforma bytecode em grafo. No fim há um simulador para brincar.' },
  { title: 'Estudo de caso', text: 'Uma função de uma linha, quatro acessos a propriedade, e todo o caminho até sobrarem duas leituras de memória.' },
];

export async function getLessons() {
  const all = (await getCollection('lessons')).filter((l) => l.id.startsWith('maglev/'));
  return all.sort((a, b) => a.data.order - b.data.order).map((entry) => {
    const slug = entry.id.split('/')[1];
    const words = (entry.body ?? '').split(/\s+/).length;
    return { entry, slug, href: url(`/v8/maglev/${slug}/`), minutes: Math.max(2, Math.round(words / 180)), ...entry.data };
  });
}
export type Lesson = Awaited<ReturnType<typeof getLessons>>[number];
