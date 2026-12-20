import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const SCHED_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'ls-tarefa': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['p', 'pilha 1', 'do kernel, 16 kB', 'const'],
      ['a', 'task_struct 1', 'pid 100, tgid 100', 'hot'],
      ['b', 'task_struct 2', 'pid 101, tgid 100', 'hot'],
      ['q', 'pilha 2', 'do kernel, 16 kB', 'const'],
    ]),
    { id: 'm', x: 252, y: 140, w: 454, t: 'compartilhado', s: 'memória, arquivos e sinais', k: 'ok' },
  ], edges: [['a', 'p', { side: 'west' }], ['b', 'q', { side: 'right' }], ['a', 'm', { ix: -121 }], ['b', 'm', { ix: 121 }]], flow: [2, 3] },

  'ls-estados': { w: 960, h: 270, nodes: [
    { id: 's', x: 10, y: 10, w: 230, t: 'dormindo', s: 'S ou D, fora da fila', k: 'ctl' },
    { id: 'r', x: 365, y: 10, w: 230, t: 'pronta', s: 'R, na fila', k: 'hot' },
    { id: 'c', x: 720, y: 10, w: 230, t: 'em uma CPU', s: 'R, executando', k: 'ok' },
    { id: 'z', x: 720, y: 200, w: 230, t: 'zumbi', s: 'Z, terminou', k: 'bad' },
  ], edges: [['s', 'r', { side: 'right', label: 'acorda' }], ['r', 'c', { side: 'right', label: 'é escolhida' }], ['c', 'r', { side: 'back', cls: 'back', dy: 36, label: 'perde a vez', ly: 14 }], ['c', 's', { side: 'back', cls: 'back', dy: 106, label: 'espera por algo', ly: 14 }], ['c', 'z', { ox: 80, ix: 80, label: 'exit', lx: -30 }]], flow: [0, 1], back: [2, 3] },

  'ls-fork': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['d', 'duplica', 'a task_struct e a pilha'],
      ['c', 'copia ou divide', 'memória, arquivos...', 'hot'],
      ['t', 'registradores', 'o filho devolverá zero'],
      ['p', 'PID', 'um número novo', 'const'],
    ]),
    { id: 'w', x: 736, y: 140, w: 212, t: 'acorda', s: 'entra em uma fila', k: 'ok' },
    { id: 'x', x: 252, y: 140, w: 212, t: 'se algo falhar', s: 'tudo é desfeito', k: 'bad' },
  ], edges: [...chain('d', 'c', 't', 'p'), ['p', 'w'], ['c', 'x', { cls: 'ctrl' }]], flow: [0, 1, 2, 3] },

  'ls-exec': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['a', 'abre o arquivo', 'e verifica permissões'],
      ['m', 'memória nova', 'com os argumentos'],
      ['f', 'formato', 'ELF, script ou outro', 'check'],
      ['s', 'sem volta', 'encerra as threads', 'hot'],
    ]),
    { id: 'e', x: 10, y: 140, w: 454, t: 'devolve um erro', s: 'o programa atual continua', k: 'bad' },
    { id: 't', x: 736, y: 140, w: 212, t: 'troca a memória', s: 'a antiga é liberada', k: 'ok' },
    { id: 'l', x: 494, y: 140, w: 212, t: 'ld.so', s: 'começa a executar', k: 'ok' },
  ], edges: [...chain('a', 'm', 'f', 's'), ['a', 'e', { ix: -121, cls: 'ctrl' }], ['m', 'e', { ix: 121, cls: 'ctrl' }], ['s', 't'], ['t', 'l', { side: 'west' }]], flow: [0, 1, 2, 5, 6] },

  'ls-fim': { w: 960, h: 80, nodes: row(10, 164, 30, [
    ['e', 'exit', 'com um código'],
    ['l', 'libera', 'memória e arquivos'],
    ['z', 'zumbi', 'SIGCHLD ao pai', 'bad'],
    ['w', 'wait', 'o pai lê o código', 'hot'],
    ['r', 'removida', 'o PID fica livre', 'ok'],
  ]), edges: chain('e', 'l', 'z', 'w', 'r'), flow: [0, 1, 2, 3] },

  'ls-sinal': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['k', 'anota', 'liga o bit do sinal'],
      ['t', 'chama a atenção', 'acorda ou interrompe'],
      ['s', 'saída do kernel', 'verifica a marca', 'check'],
      ['g', 'retira da lista', 'e aplica a escolha', 'hot'],
    ]),
    { id: 'q', x: 10, y: 140, w: 454, t: 'quem envia', k: 'const' },
    { id: 'f', x: 494, y: 140, w: 212, t: 'continua', s: 'do mesmo ponto', k: 'ok' },
    { id: 'h', x: 736, y: 140, w: 212, t: 'função', s: 'do programa', k: 'ok' },
  ], edges: [...chain('k', 't', 's', 'g'), ['g', 'h'], ['h', 'f', { side: 'west' }]], flow: [0, 1, 2, 3, 4] },

  'ls-syscall': { w: 960, h: 210, nodes: [
    ...row(10, 298, 23, [
      ['p', 'programa', 'número em rax, syscall', 'const'],
      ['e', 'entrada', 'troca a pilha e salva tudo'],
      ['d', 'do_syscall_64', 'confere o número', 'check'],
    ]),
    ...row(140, 298, 23, [
      ['v', 'programa', 'resultado em rax', 'const'],
      ['t', 'saída', 'resolve as pendências', 'ctl'],
      ['f', 'a função', 'por exemplo, sys_read', 'hot'],
    ]),
  ], edges: [...chain('p', 'e', 'd'), ['d', 'f'], ['f', 't', { side: 'west' }], ['t', 'v', { side: 'west' }]], flow: [0, 1, 2, 3, 4] },

  'ls-irq': { end: 24, tracks: [
    { name: 'programa', bars: [{ from: 0, to: 6, t: 'executa' }, { from: 19, to: 24, t: 'continua' }] },
    { name: 'interrupção', bars: [{ from: 6.2, to: 9.4, t: 'anota', s: 'desligadas', k: 'hot' }] },
    { name: 'softirq', bars: [{ from: 9.6, to: 18.8, t: 'processa os pacotes', s: 'com as interrupções ligadas', k: 'ctl' }] },
  ] },

  'ls-preempcao': { end: 5.4, ticks: 1, tracks: [
    { name: 'tarefa A', bars: [{ from: 0, to: 1.3, t: 'programa' }, { from: 1.32, to: 3, t: 'kernel', s: 'aviso em 2,4 ms', k: 'ctl' }] },
    { name: 'tarefa B', bars: [{ from: 3.05, to: 5, t: 'executa', k: 'ok' }] },
  ] },

  'ls-classes': { w: 960, h: 80, nodes: row(10, 135, 26, [
    ['s', 'stop', 'kernel', 'const'],
    ['d', 'dl', 'prazos', 'ctl'],
    ['r', 'rt', 'prioridades', 'ctl'],
    ['f', 'fair', 'quase todas', 'hot'],
    ['e', 'ext', 'BPF'],
    ['i', 'idle', 'nenhuma', 'const'],
  ]), edges: chain('s', 'd', 'r', 'f', 'e', 'i'), flow: [0, 1, 2, 3, 4] },

  'ls-pesos': { end: 12.3, tracks: [
    { name: 'A, real', bars: [0, 4, 8].map((t) => ({ from: t, to: t + 2.95, t: '3 ms', k: 'hot' })) },
    { name: 'B, real', bars: [3, 7, 11].map((t) => ({ from: t, to: t + 0.95, t: '1 ms', k: 'ctl' })) },
    { name: 'A, virtual', bars: [0, 3, 6].map((t) => ({ from: t, to: t + 2.95, t: '+3', k: 'hot' })) },
    { name: 'B, virtual', bars: [0, 3.06, 6.12].map((t) => ({ from: t, to: t + 3.01, t: '+3,06', k: 'ctl' })) },
  ] },

  'ls-eevdf': { end: 13, hold: { from: 5, to: 5.12, t: 'V = 13' }, tracks: [
    { name: 'A, 10 a 12,8', bars: [{ from: 2, to: 4.8, t: 'elegível', k: 'ok' }] },
    { name: 'B, 12 a 12,5', bars: [{ from: 4, to: 4.5, k: 'hot' }] },
    { name: 'C, 17 a 19,8', bars: [{ from: 9, to: 11.8, t: 'adiantada', k: 'dim' }] },
  ] },

  'ls-acordar': { end: 24, tracks: [
    { name: 'leitor', bars: [{ from: 0, to: 4, t: 'grava S', s: 'no estado', k: 'ctl' }, { from: 4.2, to: 8.2, t: 'testa', s: 'pipe vazio' }, { from: 8.4, to: 12.4, t: 'schedule', s: 'sai da fila' }, { from: 19.6, to: 24, t: 'testa', s: 'há dados', k: 'ok' }] },
    { name: 'escritor', bars: [{ from: 9, to: 14, t: 'escreve' }, { from: 14.2, to: 19.4, t: 'acorda', s: 'o estado volta a R', k: 'hot' }] },
  ] },

  'ls-cpus': { w: 960, h: 210, nodes: [
    ...row(10, 140, 20, [0, 1, 2, 3, 4, 5].map((n) => [`n${n}`, `CPU ${n}, ${n + 6}`, n ? 'L1 e L2' : 'mais perto', n ? undefined : 'hot'] as [string, string, string?, string?])),
    { id: 'l', x: 10, y: 140, w: 940, t: 'L3', s: 'compartilhado pelos 6 núcleos', k: 'ok' },
  ], edges: [0, 1, 2, 3, 4, 5].map((n) => [`n${n}`, 'l', { ix: -400 + n * 160 }]), flow: [0] },

  'ls-grupos': { w: 960, h: 340, nodes: [
    { id: 'r', x: 340, y: 10, w: 280, t: 'CPU 4', s: 'soma dos grupos: 3', k: 'const' },
    { id: 'a', x: 130, y: 140, w: 250, t: 'grupo A', s: 'uma tarefa, peso 1' },
    { id: 'b', x: 580, y: 140, w: 250, t: 'grupo B', s: 'três tarefas, peso 2' },
    { id: 'a1', x: 130, y: 270, w: 250, t: 'A1: 1,00', s: '33% da CPU', k: 'ok' },
    { id: 'b1', x: 460, y: 270, w: 150, t: 'B1: 0,67', s: '22%', k: 'hot' },
    { id: 'b2', x: 630, y: 270, w: 150, t: 'B2: 0,67', s: '22%', k: 'hot' },
    { id: 'b3', x: 800, y: 270, w: 150, t: 'B3: 0,67', s: '22%', k: 'hot' },
  ], edges: [['r', 'a', { ox: -60 }], ['r', 'b', { ox: 60 }], ['a', 'a1'], ['b', 'b1', { ox: -80 }], ['b', 'b2'], ['b', 'b3', { ox: 80 }]], flow: [1, 3] },

  'ls-teto': { end: 216, ticks: 50, tracks: ['thread 1', 'thread 2', 'thread 3', 'thread 4'].map((name) => ({
    name, bars: [{ from: 0, to: 12.5, k: 'hot' }, { from: 14, to: 98.5, t: 'suspensa', k: 'dim' }, { from: 100, to: 112.5, k: 'hot' }, { from: 114, to: 200, t: 'suspensa', k: 'dim' }],
  })) },

  'ls-rt': { end: 24, tracks: [
    { name: 'prazo', bars: [{ from: 0, to: 4, t: 'dl', k: 'hot' }, { from: 12, to: 16, t: 'dl', k: 'hot' }] },
    { name: 'prioridade', bars: [{ from: 4.2, to: 8, t: 'fifo', k: 'ctl' }, { from: 16.2, to: 19, t: 'fifo', k: 'ctl' }] },
    { name: 'comum', bars: [{ from: 8.2, to: 11.8, t: 'sobra', k: 'ok' }, { from: 19.2, to: 24, t: 'sobra', k: 'ok' }] },
  ] },

  'ls-futex': { w: 960, h: 210, nodes: [
    ...row(10, 298, 23, [
      ['l', 'adquire', '0 vira 1, no programa', 'ok'],
      ['u', 'altera os dados', 'ninguém mais entra'],
      ['s', 'libera', '1 vira 0, no programa', 'ok'],
    ]),
    { id: 'w', x: 10, y: 140, w: 298, t: 'futex_wait', s: 'ocupado: dorme no kernel', k: 'ctl' },
    { id: 'k', x: 652, y: 140, w: 298, t: 'futex_wake', s: 'havia um 2: acorda uma', k: 'hot' },
  ], edges: [...chain('l', 'u', 's'), ['l', 'w', { cls: 'ctrl' }], ['s', 'k', { cls: 'ctrl' }], ['k', 'w', { side: 'west', label: 'ela tenta de novo' }]], flow: [0, 1] },

  'ls-inversao': { end: 240, ticks: 50, tracks: [
    { name: 'alta, sem', bars: [{ from: 3, to: 221, t: 'espera 218 ms', k: 'bad' }, { from: 222, to: 240, k: 'ok' }] },
    { name: 'média, sem', bars: [{ from: 6, to: 206, t: 'executa 200 ms', k: 'ctl' }] },
    { name: 'baixa, sem', bars: [{ from: 0, to: 5, k: 'hot' }, { from: 207, to: 221, k: 'hot' }] },
    { name: 'alta, com', bars: [{ from: 3, to: 20, k: 'bad' }, { from: 21, to: 30, k: 'ok' }] },
    { name: 'média, com', bars: [{ from: 31, to: 231, t: 'executa 200 ms', k: 'ctl' }] },
    { name: 'baixa, com', bars: [{ from: 0, to: 20, k: 'hot' }] },
  ] },
};
