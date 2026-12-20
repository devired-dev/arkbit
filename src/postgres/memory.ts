import type { MemoryScene } from '~/diagrams/memory/memory';

const page = (head: number, rows: number) => '='.repeat(head) + '.'.repeat(128 - head - rows) + '#'.repeat(rows);
const every = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');

export const POSTGRES_MEMORY: Record<string, MemoryScene> = {
  'pg-pagina': {
    h: 268, regions: [{ name: 'uma página de 8 kB', x: 0, y: 34, cols: 16, rows: 8, w: 58, h: 26 }],
    legend: [['=', 'cabeçalho e ponteiros'], ['.', 'espaço livre'], ['#', 'linhas']],
    frames: [
      { tab: 'vazia', cells: [page(1, 0)], note: 'Uma página nova tem só o cabeçalho, de 24 bytes. Cada quadrado do desenho vale 64 bytes.' },
      { tab: '40 linhas', cells: [page(3, 35)], note: 'Os ponteiros são gravados depois do cabeçalho, do começo para o meio. As linhas são gravadas a partir do fim.' },
      { tab: 'cheia', cells: [page(9, 119)], note: 'Com 136 linhas de 56 bytes, as duas partes se encontram. Sobram 8 bytes, e a próxima linha vai para outra página.' },
      { tab: 'depois da limpeza', cells: [page(9, 60)], note: 'Metade das linhas foi apagada e removida. As que ficaram foram empurradas para o fim, e o espaço livre voltou a ser um bloco só. Os ponteiros não mudaram de lugar.' },
    ],
  },
  'pg-vacuum': {
    h: 250, regions: [
      { name: 'ponteiros da página', x: 0, y: 34, cols: 20, rows: 1, w: 46, h: 34 },
      { name: 'linhas', x: 0, y: 114, cols: 20, rows: 1, w: 46, h: 34 },
      { name: 'entradas no índice', x: 0, y: 194, cols: 20, rows: 1, w: 46, h: 34 },
    ],
    legend: [['#', 'em uso'], ['x', 'sobra de uma linha apagada'], ['.', 'livre']],
    frames: [
      { tab: 'antes', cells: ['#'.repeat(20), '#'.repeat(20), '#'.repeat(20)], note: 'Uma página com vinte linhas. Cada uma tem um ponteiro na página e uma entrada no índice.' },
      { tab: 'DELETE', cells: ['#'.repeat(20), every(20, (i) => (i % 2 ? 'x' : '#')), '#'.repeat(20)], note: 'O DELETE só escreveu o xmax em dez linhas. Nada foi removido, e o índice nem foi alterado.' },
      { tab: 'primeira fase', cells: [every(20, (i) => (i % 2 ? 'x' : '#')), '.'.repeat(10) + '#'.repeat(10), '#'.repeat(20)], note: 'O VACUUM lê a tabela e libera o espaço das linhas mortas. Os ponteiros delas ficam marcados como mortos, porque o índice ainda leva até eles.' },
      { tab: 'segunda fase', cells: [every(20, (i) => (i % 2 ? 'x' : '#')), '.'.repeat(10) + '#'.repeat(10), every(20, (i) => (i % 2 ? '.' : '#'))], note: 'O índice é percorrido por inteiro, e as entradas que levam aos ponteiros mortos são removidas.' },
      { tab: 'terceira fase', cells: [every(20, (i) => (i % 2 ? '.' : '#')), '.'.repeat(10) + '#'.repeat(10), every(20, (i) => (i % 2 ? '.' : '#'))], note: 'Como nada mais leva até eles, os ponteiros podem ser reaproveitados. A página continua no arquivo, com espaço para linhas novas.' },
    ],
  },
  'pg-brin': {
    h: 190, regions: [{ name: 'faixas de 128 páginas da tabela pedido', x: 0, y: 34, cols: 20, rows: 3, w: 46, h: 38 }],
    legend: [['a', 'não precisa ser lida'], ['*', 'pode ter linhas do dia 1º de março'], ['b', 'resumida no índice']],
    frames: [
      { tab: 'o índice', cells: ['b'.repeat(58) + '  '], note: 'A tabela tem 7.353 páginas, que formam 58 faixas. O índice guarda a menor e a maior data de cada uma, e mais nada.' },
      { tab: 'a consulta', cells: ['a'.repeat(19) + '*' + 'a'.repeat(38) + '  '], note: 'A consulta pede um dia. Só uma das faixas cobre essa data, e as outras 57 são descartadas sem abrir a tabela.' },
    ],
  },
};
