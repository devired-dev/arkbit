import type { StripScene } from '~/diagrams/strip/strip';

export const POSTGRES_STRIPS: Record<string, StripScene> = {
  'pg-linha': {
    label: 'Os 40 bytes de uma linha da tabela conta', unit: 24, slots: 40, scale: 'cada quadrado vale 1 byte',
    cells: [
      { at: 0, len: 4, t: 'xmin', k: 'a' }, { at: 4, len: 4, t: 'xmax', k: 'b' }, { at: 8, len: 4, t: 'cid', k: 'a' }, { at: 12, len: 6, t: 'ctid', k: 'b' },
      { at: 18, len: 4, t: 'marcas', k: 'a' }, { at: 22, len: 2, t: '', k: 'b' }, { at: 24, len: 4, t: 'id', k: 'c' }, { at: 28, len: 5, t: 'dono', k: 'c' }, { at: 33, len: 3, t: '', k: 'b' }, { at: 36, len: 4, t: 'saldo', k: 'c' },
    ],
    frames: [
      { tab: 'transações', shown: 10, hot: [0, 1, 2], marks: [{ at: 0, t: 'f6 02 00 00' }], note: 'O xmin é 758, o número da transação que criou a linha. O xmax é 0, porque ninguém a apagou. O cid conta os comandos dentro da transação.' },
      { tab: 'ctid', shown: 10, hot: [3], marks: [{ at: 12, t: 'página 0, posição 3' }], note: 'O ctid é a posição da linha. Quando a linha é atualizada, a versão antiga passa a guardar aqui a posição da nova.' },
      { tab: 'marcas', shown: 10, hot: [4, 5], marks: [{ at: 18, t: '3 colunas' }, { at: 24, t: 'fim do cabeçalho' }], note: 'O número de colunas, marcas sobre a linha (se há NULL, se o xmin já foi confirmado) e o tamanho do cabeçalho, que é 24.' },
      { tab: 'dados', shown: 10, hot: [6, 7, 9], marks: [{ at: 24, t: '3, caio, 80' }], note: 'Os valores, na ordem das colunas e sem os nomes. O texto começa com um byte que diz o tamanho dele.' },
      { tab: 'alinhamento', shown: 10, hot: [8], marks: [{ at: 33, t: '3 bytes' }], note: 'Um integer precisa começar em uma posição múltipla de 4. O nome terminou na 33, e por isso três bytes ficam sem uso.' },
    ],
  },
  'pg-xid': {
    label: 'Os números de transação vistos a partir da transação 3 bilhões', unit: 30, slots: 32, scale: 'de 0 a 4,29 bilhões, 134 milhões por quadrado',
    cells: [{ at: 0, len: 6.35, t: 'futuro', k: 'a' }, { at: 6.35, len: 16, t: 'passado', k: 'b' }, { at: 22.35, len: 9.65, t: 'futuro', k: 'a' }],
    frames: [
      { tab: 'agora', shown: 3, hot: [1], marks: [{ at: 6.35, t: '852 milhões' }, { at: 22.35, t: '3 bilhões', k: 'hit' }], note: 'Para a transação 3.000.000.000, os 2,1 bilhões de números anteriores são o passado. A linha criada por qualquer um deles pode ser vista.' },
      { tab: 'o futuro', shown: 3, hot: [0, 2], marks: [{ at: 22.35, t: '3 bilhões', k: 'hit' }], note: 'Os outros 2,1 bilhões são o futuro. Ele continua depois do fim da contagem, do zero até 852 milhões.' },
      { tab: 'o risco', shown: 3, hot: [0], marks: [{ at: 3.73, t: 'transação 500 milhões', k: 'hit' }], note: 'Uma linha criada pela transação 500 milhões, que é antiga de verdade, cairia no lado do futuro e deixaria de aparecer. Por isso ela precisa ser congelada antes.' },
    ],
  },
};
