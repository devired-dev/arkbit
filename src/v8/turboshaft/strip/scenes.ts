export interface Cell { at: number; len: number; t: string; k: string }
export interface Mark { at: number; t: string; k?: string }
export interface StripFrame { tab: string; note: string; shown: number; hot?: number[]; marks: Mark[]; arc?: [number, number]; low?: number[] }
export interface StripScene { label: string; unit: number; slots: number; scale: string; cells: Cell[]; low?: { name: string; cells: Cell[] }; frames: StripFrame[] }

export const STRIPS: Record<string, StripScene> = {
  'ts-buffer': {
    label: 'O buffer de operações da função soma', unit: 64, slots: 15, scale: 'cada quadrado é um slot de 8 bytes',
    cells: [
      { at: 0, len: 3, t: '#0 Parameter', k: 'a' },
      { at: 3, len: 3, t: '#1 Parameter', k: 'b' },
      { at: 6, len: 3, t: '#3 Parameter', k: 'a' },
      { at: 9, len: 2, t: '#4 Const', k: 'c' },
      { at: 11, len: 2, t: '#5 Const', k: 'c' },
    ],
    low: { name: 'operation_sizes_', cells: [3, 3, 3, 3, 2, 2].map((t, i) => ({ at: i * 2, len: 2, t: String(t), k: 'n' })) },
    frames: [
      { tab: 'escrever', shown: 5, hot: [4], marks: [{ at: 13, t: 'end_' }], low: [5], note: 'Escrever é encostar a operação nova no fim e empurrar end_. A constante que acabou de entrar pediu 2 slots, e o tamanho dela foi anotado na posição 5 da tabela de baixo.' },
      { tab: 'numerar', shown: 5, hot: [2], marks: [{ at: 6, t: 'slot 6 ÷ 2 = id 3', k: 'hit' }], low: [3], note: 'O terceiro parâmetro começa no slot 6, e 6 dividido por 2 dá 3. Por isso o grafo impresso pula do #1 para o #3: o #2 caiu no meio de uma operação.' },
      { tab: 'ir adiante', shown: 5, hot: [1, 2], marks: [{ at: 3, t: 'idx' }], arc: [3, 6], low: [1], note: 'Para ir do #1 ao próximo, lê-se o tamanho na posição 1 da tabela, que é 3, e anda-se 3 slots. Sem lista ligada e sem ponteiro para seguir.' },
      { tab: 'voltar', shown: 5, hot: [1, 2], marks: [{ at: 6, t: 'idx' }], arc: [6, 3], low: [2], note: 'Na volta, o #3 olha a posição logo antes da dele, a 2, e encontra 3 de novo. O tamanho tinha sido anotado nas duas pontas da operação só para isto.' },
    ],
  },
  'ts-dobra': {
    label: 'A área de alocação durante a criação dos dois objetos', unit: 86, slots: 11, scale: 'cada quadrado é uma palavra de 4 bytes',
    cells: [
      { at: 0, len: 1, t: 'map', k: 'a' }, { at: 1, len: 1, t: 'props', k: 'a' }, { at: 2, len: 1, t: 'elems', k: 'a' }, { at: 3, len: 1, t: 'x', k: 'a' }, { at: 4, len: 1, t: 'dentro', k: 'a' },
      { at: 5, len: 1, t: 'map', k: 'c' }, { at: 6, len: 1, t: 'props', k: 'c' }, { at: 7, len: 1, t: 'elems', k: 'c' }, { at: 8, len: 1, t: 'y', k: 'c' },
    ],
    frames: [
      { tab: 'conferir', shown: 0, marks: [{ at: 0, t: 'top' }, { at: 9, t: 'top + 36', k: 'hit' }], note: 'Antes de escrever qualquer coisa, o código soma 36 ao topo e compara com o limite da área. São os 20 bytes do objeto de fora mais os 16 do de dentro.' },
      { tab: 'o de fora', shown: 5, marks: [{ at: 5, t: 'top' }], note: 'O topo anda 20 bytes e o objeto de fora é preenchido. O campo dentro ainda guarda um valor provisório, porque o outro objeto não existe.' },
      { tab: 'o de dentro', shown: 9, hot: [5, 6, 7, 8], marks: [{ at: 9, t: 'top' }], note: 'A segunda alocação é uma soma e uma escrita. O espaço já estava garantido, então não há comparação com o limite nem caminho lento.' },
      { tab: 'ligar', shown: 9, hot: [4, 5], marks: [{ at: 9, t: 'top' }], arc: [4.5, 5.5], note: 'Falta o ponteiro. Os dois nasceram juntos na geração jovem, sem nenhuma coleta no meio, e a escrita sai sem write barrier.' },
    ],
  },
};
