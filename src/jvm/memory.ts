import type { MemoryScene } from '~/diagrams/memory/memory';

const N = 80;
const put = (...groups: [string, number[]][]) => {
  const cells = Array<string>(N).fill('.');
  for (const [c, at] of groups) for (const i of at) cells[i] = c;
  return [cells.join('')];
};
const eden = [3, 6, 7, 12, 17, 21, 24, 28, 33, 35, 41, 44, 49, 52, 58, 63, 66, 71, 74, 78];
const old = [1, 9, 19, 30, 38, 47, 55, 60, 69];
const full = [9, 38, 60];

export const JVM_MEMORY: Record<string, MemoryScene> = {
  'j-regioes': {
    h: 200, regions: [{ name: 'a heap, dividida em regiões', x: 0, y: 34, cols: 20, rows: 4, w: 46, h: 38 }],
    legend: [['#', 'eden'], ['b', 'survivor'], ['a', 'antiga'], ['x', 'antiga com muito lixo'], ['*', 'acabou de receber cópias'], ['.', 'livre']],
    frames: [
      { tab: 'encheu', cells: put(['#', eden], ['b', [15, 26]], ['a', old]), note: 'As regiões novas não precisam ficar juntas. O G1 vai pegando as livres e dando um papel para cada uma.' },
      { tab: 'coleta jovem', cells: put(['*', [14, 45]], ['a', old]), note: 'Os objetos vivos do eden e das survivors foram copiados para regiões novas. As de origem ficaram livres, com lixo e tudo.' },
      { tab: 'marcação', cells: put(['#', eden.slice(0, 8)], ['b', [14, 45]], ['a', old], ['x', full]), note: 'Com a heap ficando cheia, o G1 descobre quanto lixo há em cada região antiga enquanto o programa roda.' },
      { tab: 'coleta mista', cells: put(['*', [0, 16, 50]], ['a', old.filter((i) => !full.includes(i))]), note: 'Na coleta seguinte, ele inclui as regiões antigas que têm mais lixo. Daí vem o nome: garbage first, lixo primeiro.' },
    ],
  },
};
