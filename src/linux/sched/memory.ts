import type { MemoryFrame, MemoryScene } from '~/diagrams/memory/memory';

const UTIL = [0, 295, 489, 639, 747, 825, 881, 921, 950, 971, 987, 997, 1005, 1010, 1014, 1017, 1019, 1020, 1021, 1022, 1023];
const ROWS = 10;
const curve = (shown: number) => Array.from({ length: ROWS }, (_, r) => UTIL.map((u, i) => {
  const line = ROWS - r, filled = Math.round((u / 1024) * ROWS) >= line;
  return i < shown && filled ? (i === shown - 1 ? 'c' : '#') : '.';
}).join('')).join('');
const queue = (...counts: number[]) => counts.map((n) => '#'.repeat(n) + '.'.repeat(8 - n));
const spread = (tab: string, note: string, ...counts: number[]): MemoryFrame => ({ tab, note, cells: queue(...counts) });

export const SCHED_MEMORY: Record<string, MemoryScene> = {
  'ls-troca': {
    h: 178, regions: ['pilha do kernel de A', 'pilha do kernel de B'].map((name, i) => ({ name, x: 0, y: 34 + i * 76, cols: 16, rows: 1, w: 58, h: 36 })),
    legend: [['~', 'registradores do programa'], ['#', 'funções do kernel em andamento'], ['b', 'registradores salvos na troca'], ['c', 'para onde aponta o registrador de pilha'], ['.', 'livre']],
    frames: [
      { tab: 'A executa', cells: ['~~~~###c........', '~~~~##bbbbbb....'], note: 'A está dentro do kernel e chamou o escalonador. B saiu da CPU há algum tempo e deixou seis registradores na própria pilha.' },
      { tab: 'pushq', cells: ['~~~~###bbbbbbc..', '~~~~##bbbbbb....'], note: 'A grava os seus seis registradores.' },
      { tab: 'troca', cells: ['~~~~###bbbbbb...', '~~~~##bbbbbbc...'], note: 'Uma instrução guarda o registrador de pilha na task_struct de A, e a seguinte carrega o de B. A CPU já está na pilha de B.' },
      { tab: 'popq', cells: ['~~~~###bbbbbb...', '~~~~##c.........'], note: 'Os seis registradores de B são recuperados, e a função retorna para o ponto em que B havia parado.' },
    ],
  },
  'ls-balanco': {
    h: 254, regions: ['CPU 0', 'CPU 1', 'CPU 2', 'CPU 3'].map((name, i) => ({ name, x: 0, y: 34 + i * 58, cols: 8, rows: 1, w: 118, h: 22 })),
    legend: [['#', 'uma tarefa'], ['.', 'lugar vazio']],
    frames: [
      spread('0,3 ms', 'Todas estão na CPU 1. As outras três não têm nada para fazer.', 0, 8, 0, 0),
      spread('109 ms', 'A CPU 3 levou a primeira.', 0, 7, 0, 1),
      spread('149 ms', 'Cada uma das três tem agora uma tarefa, e nenhuma CPU está parada.', 1, 5, 1, 1),
      spread('250 ms', 'A diferença ainda é grande, e a CPU 2 leva mais uma.', 1, 4, 2, 1),
      spread('331 ms', 'O programa de medição terminou aqui. Faltava um movimento para ficarem duas em cada.', 1, 3, 2, 2),
    ],
  },
  'ls-pelt': {
    h: 250, regions: [{ name: 'util_avg, de 0 a 1024', x: 0, y: 34, cols: UTIL.length, rows: ROWS, w: 43, h: 18 }],
    legend: [['#', 'utilização'], ['c', 'a leitura mais recente'], ['.', 'o que falta até 1024']],
    frames: [
      { tab: '16 ms', cells: [curve(2)], note: 'A média ainda é dominada pelo período de sono.' },
      { tab: '32 ms', cells: [curve(3)], note: 'Depois de 32 ms, a utilização está perto da metade.' },
      { tab: '64 ms', cells: [curve(5)], note: 'Metade do que faltava foi preenchida. O valor se aproxima de três quartos.' },
      { tab: '320 ms', cells: [curve(UTIL.length)], note: 'A subida fica cada vez mais lenta, e o valor chega a 1.023.' },
    ],
  },
};
