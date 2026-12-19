import type { StripScene } from '~/diagrams/strip/strip';

export const JVM_STRIPS: Record<string, StripScene> = {
  'j-objeto': {
    label: 'Um objeto Pessoa na memória', unit: 30, slots: 32, scale: 'cada quadrado é um byte',
    cells: [
      { at: 0, len: 8, t: 'mark word', k: 'a' }, { at: 8, len: 4, t: 'klass', k: 'b' },
      { at: 12, len: 4, t: 'idade', k: 'c' }, { at: 16, len: 8, t: 'id', k: 'c' }, { at: 24, len: 1, t: 'a', k: 'c' }, { at: 25, len: 1, t: 'n', k: 'c' }, { at: 28, len: 4, t: 'nome', k: 'c' },
    ],
    frames: [
      { tab: 'cabeçalho', shown: 2, hot: [0, 1], marks: [{ at: 12, t: '12 bytes' }], note: 'Todo objeto começa com um cabeçalho. O mark word guarda o estado do lock, o hash e a idade para o coletor. O klass diz de que classe ele é.' },
      { tab: 'primitivos', shown: 6, hot: [2, 3, 4, 5], marks: [{ at: 12, t: 'campos' }], note: 'O long precisa começar num múltiplo de 8, e o 12 não serve. Em vez de desperdiçar o espaço, a JVM encaixa ali o int idade. Os campos a (ativo) e n (nota) ocupam um byte cada.' },
      { tab: 'referência', shown: 7, hot: [6], marks: [{ at: 28, t: 'nome' }], note: 'A referência para a String vem por último. Ela tem 4 bytes e começa em 28, porque também precisa ficar alinhada. Sobram 2 bytes vazios antes dela.' },
    ],
  },
  'j-tlab': {
    label: 'Duas threads criando objetos no eden', unit: 48, slots: 20, scale: 'um pedaço do eden',
    cells: [
      { at: 0, len: 2, t: 'A', k: 'a' }, { at: 10, len: 3, t: 'B', k: 'b' },
      { at: 2, len: 3, t: 'A', k: 'a' }, { at: 13, len: 2, t: 'B', k: 'b' },
    ],
    frames: [
      { tab: 'cada uma no seu', shown: 2, marks: [{ at: 2, t: 'topo de A' }, { at: 10, t: 'começo da área de B', k: 'hit' }], note: 'A thread A recebeu a metade da esquerda e a thread B, a da direita. Cada área dessas se chama TLAB.' },
      { tab: 'criar', shown: 4, hot: [2, 3], marks: [{ at: 5, t: 'topo de A' }, { at: 15, t: 'topo de B' }], note: 'As duas criam um objeto ao mesmo tempo. Cada uma empurra o próprio topo, sem esperar a outra.' },
      { tab: 'não coube', shown: 4, marks: [{ at: 5, t: 'topo de A' }, { at: 10, t: 'fim', k: 'hit' }], note: 'Quando o próximo objeto não cabe, a thread pede outro TLAB. Só nessa hora ela precisa se entender com as outras.' },
    ],
  },
};
