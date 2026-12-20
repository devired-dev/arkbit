import type { MemoryScene } from '~/diagrams/memory/memory';

const every = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');

export const MONGODB_MEMORY: Record<string, MemoryScene> = {
  'mg-cache': {
    h: 190, regions: [{ name: 'o cache do WiredTiger', x: 0, y: 34, cols: 20, rows: 5, w: 46, h: 26 }],
    legend: [['#', 'página igual à do disco'], ['x', 'página alterada'], ['.', 'livre']],
    frames: [
      { tab: 'folga', cells: ['x'.repeat(3) + '#'.repeat(57) + '.'.repeat(40)], note: 'Cada quadrado vale 1% do cache. Com 60% ocupado e 3% alterado, nenhuma página precisa sair.' },
      { tab: 'acima de 80%', cells: ['x'.repeat(4) + '#'.repeat(80) + '.'.repeat(16)], note: 'Threads internas começam a retirar as páginas usadas há mais tempo. As operações dos clientes não percebem.' },
      { tab: 'acima de 95%', cells: ['x'.repeat(4) + '#'.repeat(92) + '.'.repeat(4)], note: 'A retirada não acompanhou a leitura. Agora as threads que atendem os clientes também precisam liberar espaço, e as consultas ficam lentas.' },
      { tab: '20% alterado', cells: ['x'.repeat(21) + '#'.repeat(39) + '.'.repeat(40)], note: 'Há bastante espaço livre, mas páginas alteradas demais. O efeito sobre os clientes é o mesmo, e a causa costuma ser um disco que não dá conta das escritas.' },
    ],
  },
  'mg-multikey': {
    h: 190, regions: [
      { name: 'pedidos', x: 0, y: 34, cols: 12, rows: 1, w: 46, h: 38 },
      { name: 'chaves no índice de itens.sku', x: 0, y: 124, cols: 20, rows: 1, w: 46, h: 38 },
    ],
    legend: [['#', 'um pedido, ou uma chave dele'], ['*', 'o pedido escolhido'], ['.', 'vazio']],
    frames: [
      { tab: 'um item', cells: ['*' + '.'.repeat(11), '*' + '.'.repeat(19)], note: 'Um pedido com um item gera uma chave, como em um índice comum.' },
      { tab: 'três itens', cells: ['*' + '.'.repeat(11), '***' + '.'.repeat(17)], note: 'Um pedido com três itens diferentes gera três chaves. Todas levam ao mesmo documento.' },
      { tab: 'cinco pedidos', cells: ['##*##' + '.'.repeat(7), every(20, (i) => (i >= 6 && i < 9 ? '*' : i < 15 ? '#' : '.'))], note: 'O índice cresce com o número de itens, e não com o de pedidos. Incluir um item novo em um pedido também grava no índice.' },
    ],
  },
};
