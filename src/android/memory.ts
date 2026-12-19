import type { MemoryScene } from '~/diagrams/memory/memory';

const set = (base: string, ...changes: [number, string][]) => {
  const cells = [...base];
  for (const [i, c] of changes) cells[i] = c;
  return cells.join('');
};
const shared = 'a'.repeat(40);

export const ANDROID_MEMORY: Record<string, MemoryScene> = {
  'a-zygote': {
    h: 296, regions: [
      { name: 'páginas do Zygote', x: 0, y: 34, cols: 20, rows: 2, w: 46, h: 38 },
      { name: 'do aplicativo 1', x: 0, y: 170, cols: 9, rows: 2, w: 46, h: 38 },
      { name: 'do aplicativo 2', x: 506, y: 170, cols: 9, rows: 2, w: 46, h: 38 },
    ],
    legend: [['a', 'compartilhada por todos'], ['*', 'copiada agora'], ['b', 'só deste processo'], ['.', 'sem uso']],
    frames: [
      { tab: 'antes', cells: [shared, '.'.repeat(18), '.'.repeat(18)], note: 'O Zygote carregou as classes e os recursos do sistema. Ainda não existe nenhum aplicativo.' },
      { tab: 'fork', cells: [shared, '.'.repeat(18), '.'.repeat(18)], note: 'Dois aplicativos nasceram. Eles enxergam tudo o que o Zygote preparou, e nenhuma página nova foi usada para os dados.' },
      { tab: 'uma escrita', cells: [shared, set('.'.repeat(18), [0, '*']), '.'.repeat(18)], note: 'O aplicativo 1 mudou um valor. O kernel copiou só a página onde ele estava. O aplicativo 2 continua a ver o valor antigo.' },
      { tab: 'em uso', cells: [shared, 'bbbbbbbbbbb.......', 'bbbbbb............'], note: 'Com o uso, cada um ganha páginas próprias para os objetos dele. A maior parte do preparo continua em uma cópia só.' },
    ],
  },
  'a-compacta': {
    h: 292, regions: [
      { name: 'antes', x: 0, y: 34, cols: 9, rows: 5, w: 46, h: 38 },
      { name: 'depois', x: 506, y: 34, cols: 9, rows: 5, w: 46, h: 38 },
    ],
    legend: [['a', 'vivo'], ['x', 'lixo'], ['*', 'montado agora'], ['b', 'já no lugar novo'], ['.', 'vazio']],
    frames: [
      { tab: 'marcado', cells: ['axxaaxxxaxxaxxaaxxaaxxxxaxxaxxaxxaxxxaxxxxxxx', '.'.repeat(45)], note: 'O coletor já sabe quem está vivo. Há 14 pedaços em uso, espalhados por cinco páginas.' },
      { tab: 'segunda pausa', cells: ['axxaaxxxaxxaxxaaxxaaxxxxaxxaxxaxxaxxxaxxxxxxx', '.'.repeat(45)], note: 'As variáveis passam a apontar para a direita, onde ainda não há nada. Daqui em diante, o aplicativo volta a rodar.' },
      { tab: 'uma leitura', cells: ['axxaaxxxaxxaxxaaxxaaxxxxaxxaxxaxxaxxxaxxxxxxx', `${'.'.repeat(9)}${'*'.repeat(5)}${'.'.repeat(31)}`], note: 'Uma thread leu um objeto da segunda página. O kernel avisou que ela não existe, e a própria thread montou essa página antes de continuar.' },
      { tab: 'fim', cells: ['.'.repeat(45), `${'b'.repeat(14)}${'.'.repeat(31)}`], note: 'O coletor montou o que faltava. Três páginas ficaram vazias e podem ser devolvidas ao sistema.' },
    ],
  },
};
