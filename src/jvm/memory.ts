import type { MemoryScene } from '~/diagrams/memory/memory';

const N = 80;
const put = (...groups: [string, number[]][]) => {
  const cells = Array<string>(N).fill('.');
  for (const [c, at] of groups) for (const i of at) cells[i] = c;
  return [cells.join('')];
};
const part = (total: number, used: number) => 'b'.repeat(used) + '.'.repeat(total - used);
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

  'j-processo': {
    h: 300, regions: [
      { name: 'heap', x: 0, y: 34, cols: 16, rows: 4, w: 25, h: 20 },
      { name: 'classes', x: 500, y: 34, cols: 16, rows: 8, w: 25, h: 20 },
      { name: 'code cache', x: 0, y: 172, cols: 15, rows: 2, w: 25, h: 20 },
      { name: 'GC', x: 0, y: 266, cols: 8, rows: 1, w: 25, h: 20 },
      { name: 'metaspace', x: 270, y: 266, cols: 8, rows: 1, w: 25, h: 20 },
      { name: 'CDS', x: 540, y: 266, cols: 2, rows: 1, w: 25, h: 20 },
      { name: 'pilhas', x: 700, y: 266, cols: 2, rows: 1, w: 25, h: 20 },
    ],
    legend: [['a', 'reservado'], ['b', 'entregue'], ['.', 'reservado e ainda sem uso']],
    frames: [
      { tab: 'reservado', cells: ['a'.repeat(64), 'a'.repeat(128), 'a'.repeat(30), 'a'.repeat(8), 'a'.repeat(8), 'aa', 'aa'], note: 'A JVM separou quase 2 GB de endereços. Metade é para as descrições das classes, e isso não custa memória de verdade.' },
      { tab: 'entregue', cells: [part(64, 31), part(128, 1), part(30, 1), part(8, 7), part(8, 1), 'bb', part(2, 1)], note: 'A heap já pode usar 242 MB, e as anotações do coletor, 57. As áreas com menos de 8 MB aparecem com um quadrado.' },
    ],
  },
};
