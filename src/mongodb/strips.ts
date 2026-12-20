import type { StripScene } from '~/diagrams/strip/strip';

export const MONGODB_STRIPS: Record<string, StripScene> = {
  'mg-bson': {
    label: 'Os 39 bytes do documento da Ana', unit: 24, slots: 39, scale: 'cada quadrado vale 1 byte',
    cells: [
      { at: 0, len: 4, t: 'total', k: 'a' }, { at: 4, len: 5, t: '_id', k: 'b' }, { at: 9, len: 4, t: '1', k: 'c' },
      { at: 13, len: 6, t: 'dono', k: 'b' }, { at: 19, len: 8, t: 'ana', k: 'c' }, { at: 27, len: 7, t: 'saldo', k: 'b' }, { at: 34, len: 4, t: '100', k: 'c' }, { at: 38, len: 1, t: '', k: 'a' },
    ],
    frames: [
      { tab: 'tamanho', shown: 8, hot: [0, 7], marks: [{ at: 0, t: '27 00 00 00' }], note: 'O documento começa com o próprio tamanho, 39 bytes, e termina com um byte zero. Quem não precisa dele pode saltar direto para o seguinte.' },
      { tab: '_id', shown: 8, hot: [1, 2], marks: [{ at: 4, t: '10 5f 69 64 00' }], note: 'O byte 10 diz que o valor é um inteiro de 32 bits. Depois vem o nome do campo, terminado em zero, e os 4 bytes do valor.' },
      { tab: 'dono', shown: 8, hot: [3, 4], marks: [{ at: 13, t: 'tipo 02, texto' }], note: 'Um texto guarda o próprio tamanho antes dos caracteres. Por isso ana, que tem três letras, ocupa 8 bytes.' },
      { tab: 'saldo', shown: 8, hot: [5, 6], marks: [{ at: 27, t: 'tipo 10, int' }], note: 'O nome do campo ocupa mais espaço do que o valor: 6 bytes para saldo, com o zero, e 4 para o número 100. Ele é repetido em todos os documentos.' },
    ],
  },
  'mg-chave': {
    label: 'A chave de índice de um pedido aberto do cliente 100', unit: 44, slots: 15, scale: 'cada quadrado vale 1 byte',
    cells: [{ at: 0, len: 1, t: '3c', k: 'b' }, { at: 1, len: 6, t: 'aberto', k: 'c' }, { at: 7, len: 1, t: '00', k: 'b' }, { at: 8, len: 1, t: '2b', k: 'a' }, { at: 9, len: 1, t: 'c8', k: 'c' }, { at: 10, len: 1, t: '04', k: 'b' }, { at: 11, len: 4, t: 'RecordId', k: 'a' }],
    frames: [
      { tab: 'texto', shown: 7, hot: [0, 1, 2], marks: [{ at: 0, t: '3c: é texto' }], note: 'O primeiro byte identifica o tipo. Os caracteres vêm em seguida, e um zero marca o fim, o que deixa aberto antes de abertos.' },
      { tab: 'número', shown: 7, hot: [3, 4], marks: [{ at: 8, t: '2b: positivo, 1 byte' }], note: 'O byte do tipo também diz o sinal e o tamanho do número. O valor 100 aparece como c8, que é 200, porque o último bit indica se há casas decimais.' },
      { tab: 'fim', shown: 7, hot: [5, 6], marks: [{ at: 10, t: '04: fim da chave' }], note: 'O byte 04 encerra os valores. Depois dele fica o RecordId, que leva ao documento.' },
    ],
  },
};
