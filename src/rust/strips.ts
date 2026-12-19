import type { StripScene } from '~/diagrams/strip/strip';

export const RUST_STRIPS: Record<string, StripScene> = {
  'rs-tokens': {
    label: 'Os tokens de total += x; // fim', unit: 52, slots: 18, scale: 'cada quadrado é um byte',
    cells: [
      { at: 0, len: 5, t: 'total', k: 'a' }, { at: 5, len: 1, t: '', k: 'c' }, { at: 6, len: 1, t: '+', k: 'b' }, { at: 7, len: 1, t: '=', k: 'b' }, { at: 8, len: 1, t: '', k: 'c' },
      { at: 9, len: 1, t: 'x', k: 'a' }, { at: 10, len: 1, t: ';', k: 'b' }, { at: 11, len: 1, t: '', k: 'c' }, { at: 12, len: 6, t: '// fim', k: 'c' },
    ],
    frames: [
      { tab: 'palavra', shown: 1, hot: [0], marks: [{ at: 5, t: 'parou no espaço' }], note: 'O lexer vê uma letra e continua enquanto houver letras. Ele sabe que é um identificador de 5 bytes, mas não sabe o que total significa.' },
      { tab: 'espaço', shown: 2, hot: [1], marks: [{ at: 6, t: 'byte 6' }], note: 'O espaço também é um token. Ele será descartado na etapa seguinte.' },
      { tab: 'dois símbolos', shown: 4, hot: [2, 3], marks: [{ at: 8, t: 'byte 8' }], note: 'O += sai como dois tokens, + e =. Quem junta os dois é a camada seguinte, que também anota que eles estavam colados.' },
      { tab: 'resto', shown: 9, hot: [8], marks: [{ at: 18, t: 'fim, byte 18' }], note: 'O comentário vai até o fim da linha e vira um token de 6 bytes. A soma dos tamanhos é sempre igual ao tamanho do texto.' },
    ],
  },
  'rs-arena': {
    label: 'Três tipos em uma arena', unit: 30, slots: 32, scale: '8 bytes cada',
    cells: [{ at: 27, len: 5, t: 'i32', k: 'a' }, { at: 22, len: 5, t: '[i32]', k: 'b' }, { at: 17, len: 5, t: '&[i32]', k: 'c' }],
    frames: [
      { tab: 'i32', shown: 1, hot: [0], marks: [{ at: 27, t: 'ponteiro' }], note: 'O primeiro tipo fica no fim do bloco. Cada um ocupa 40 bytes, e o ponteiro anda essa distância para trás.' },
      { tab: '[i32]', shown: 2, hot: [1], marks: [{ at: 22, t: 'ponteiro' }], arc: [22, 27], note: 'A slice entra ao lado. Dentro dela há uma referência para o i32 que já estava lá.' },
      { tab: '&[i32]', shown: 3, hot: [2], marks: [{ at: 17, t: 'ponteiro' }], arc: [17, 22], note: 'A referência aponta para a slice. Nenhum dos três será liberado separadamente, porque a arena só devolve o bloco inteiro.' },
    ],
  },
  'rs-rlib': {
    label: 'O conteúdo de libdep.rlib', unit: 30, slots: 31, scale: 'cada quadrado vale 300 bytes',
    cells: [{ at: 0, len: 11, t: 'lib.rmeta', k: 'b' }, { at: 11, len: 2, t: '', k: 'c' }, { at: 13, len: 16, t: 'dep...rcgu.o', k: 'a' }],
    frames: [
      { tab: 'lib.rmeta', shown: 3, hot: [0], marks: [{ at: 11, t: '3.384 bytes' }], note: 'Os metadados: assinaturas, tipos e a MIR de dobro e de generica. É o que o rustc lê quando outro crate usa este.' },
      { tab: 'lib.rmeta-link', shown: 3, hot: [1], marks: [{ at: 13, t: '624 bytes' }], note: 'Informações extras, usadas na hora de ligar o programa.' },
      { tab: 'código', shown: 3, hot: [2], marks: [{ at: 29, t: '4.680 bytes' }], note: 'O arquivo objeto, com o código de máquina de grande. É o único dos três que o linker aproveita.' },
    ],
  },
};
