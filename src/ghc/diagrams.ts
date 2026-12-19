import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const GHC_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'h-pipeline': { w: 960, h: 200, nodes: [
    ...row(20, 190, 60, [['t', 'texto', 'Soma.hs'], ['h', 'HsSyn', 'parser, nomes, tipos', 'ctl'], ['c', 'Core', 'otimizações', 'hot'], ['s', 'STG', 'alocação à vista', 'ctl']]),
    ...row(124, 190, 60, [['e', 'executável', 'com o runtime junto', 'ok'], ['a', 'assembly', 'x86, ARM...'], ['m', 'Cmm', 'blocos e saltos', 'ctl']]),
  ].map((n) => (n.id === 'm' ? { ...n, x: 760 } : n.id === 'a' ? { ...n, x: 510 } : n.id === 'e' ? { ...n, x: 260 } : n)),
  edges: [...chain('t', 'h', 'c', 's'), ['s', 'm'], ['m', 'a', { side: 'west' }], ['a', 'e', { side: 'west' }]], flow: [0, 1, 2, 3, 4, 5] },

  'h-unifica': { w: 960, h: 250, nodes: [
    { id: 'x', x: 10, y: 20, w: 210, t: 'x', s: 'lacuna vazia', k: 'const' },
    { id: 'n', x: 10, y: 170, w: 210, t: 'not x', s: 'not pede Bool' },
    { id: 'u', x: 320, y: 94, w: 210, t: 'uType', s: 'tem de ser igual', k: 'hot' },
    { id: 'b', x: 630, y: 94, w: 120, t: 'Bool', s: 'x é Bool', k: 'ok' },
    { id: 'c', x: 800, y: 20, w: 150, t: "f 'a'", s: 'Char' },
    { id: 'e', x: 800, y: 170, w: 150, t: 'erro', s: 'Bool com Char', k: 'bad' },
  ], edges: [['x', 'u', { side: 'right' }], ['n', 'u', { side: 'right' }], ['u', 'b', { side: 'right' }], ['c', 'e'], ['b', 'e', { side: 'right' }]], flow: [0, 1, 2] },

  'h-dicionario': { w: 960, h: 250, nodes: [
    { id: 'q', x: 10, y: 20, w: 210, t: 'dobro 2', s: 'com Int' },
    { id: 'r', x: 10, y: 170, w: 210, t: 'dobro 2.5', s: 'com Double' },
    { id: 'i', x: 290, y: 20, w: 220, t: '$fNumInt', s: '+ - * abs ...', k: 'hot' },
    { id: 'd', x: 290, y: 170, w: 220, t: '$fNumDouble', s: '+ - * abs ...', k: 'hot' },
    { id: 'f', x: 580, y: 94, w: 170, t: 'dobro', s: 'um código só', k: 'ctl' },
    { id: 'o', x: 820, y: 94, w: 130, t: 'x + x', s: 'qual soma?', k: 'ok' },
  ], edges: [...chain('q', 'i'), ...chain('r', 'd'), ['i', 'f', { side: 'right' }], ['d', 'f', { side: 'right' }], ['f', 'o', { side: 'right' }]], flow: [0, 1, 2, 3, 4] },

  'h-passes': { w: 960, h: 200, nodes: [
    ...row(16, 196, 52, [['s', 'simplifier', 'fases 2, 1 e 0', 'hot'], ['f', 'float in', 'aproxima do uso'], ['d', 'demand', 'o que é usado?', 'ctl'], ['w', 'worker/wrapper', 'tira as caixas', 'ctl']]),
    { id: 'z', x: 754, y: 124, w: 196, t: 'simplifier', s: 'limpa de novo', k: 'hot' },
    { id: 'o', x: 506, y: 124, w: 196, t: 'CSE', s: 'contas repetidas' },
    { id: 'l', x: 258, y: 124, w: 196, t: 'simplifier', s: 'volta final', k: 'hot' },
    { id: 'p', x: 10, y: 124, w: 196, t: 'CorePrep', s: 'rumo ao STG', k: 'ok' },
  ], edges: [...chain('s', 'f', 'd', 'w'), ['w', 'z'], ['z', 'o', { side: 'west' }], ['o', 'l', { side: 'west' }], ['l', 'p', { side: 'west' }]], flow: [0, 1, 2, 3, 4, 5, 6] },

  'h-inline': { w: 960, h: 220, nodes: [
    { id: 'a', x: 10, y: 20, w: 230, t: 'só um uso?', s: 'e fora de lambda', k: 'check' },
    { id: 'b', x: 365, y: 20, w: 230, t: 'traz ganho?', s: 'sem repetir trabalho', k: 'check' },
    { id: 'c', x: 720, y: 20, w: 230, t: 'cabe em 90?', s: 'já com desconto', k: 'check' },
    { id: 'm', x: 10, y: 140, w: 230, t: 'move', s: 'e apaga o let', k: 'ok' },
    { id: 'n', x: 365, y: 140, w: 230, t: 'deixa a chamada', s: 'por enquanto', k: 'bad' },
    { id: 'i', x: 720, y: 140, w: 230, t: 'copia o corpo', s: 'e simplifica junto', k: 'ok' },
  ], edges: [['a', 'b', { side: 'right', label: 'não' }], ['b', 'c', { side: 'right', label: 'sim' }], ['a', 'm', { label: 'sim', lx: 22 }], ['b', 'n', { label: 'não', lx: 22 }], ['c', 'i', { label: 'sim', lx: 22 }], ['c', 'n', { label: 'não', ox: -60, ix: 80 }]], flow: [0, 1, 4] },

  'h-ww': { w: 960, h: 200, nodes: [
    { id: 'c', x: 10, y: 20, w: 200, t: 'soma 0 lista', s: 'quem chama' },
    { id: 'w', x: 310, y: 20, w: 230, t: 'soma', s: 'abre a caixa, I#', k: 'ctl' },
    { id: 'k', x: 680, y: 20, w: 230, t: '$wsoma', s: 'Int# num registrador', k: 'hot' },
    { id: 'r', x: 680, y: 140, w: 230, t: 'I# ww1', s: 'de volta em soma', k: 'ctl' },
    { id: 'f', x: 10, y: 140, w: 200, t: 'resultado', s: 'a caixa pronta', k: 'ok' },
  ], edges: [['c', 'w', { side: 'right', label: 'Int' }], ['w', 'k', { side: 'right', label: 'Int#' }], ['k', 'r', { label: 'Int#', lx: 34 }], ['r', 'f', { side: 'west', label: 'Int' }]], flow: [0, 1, 2, 3] },

  'h-stg': { w: 960, h: 250, nodes: [
    { id: 'l', x: 10, y: 10, w: 200, t: 'let', s: 'x = \\u []', k: 'hot' },
    { id: 'L', x: 330, y: 10, w: 260, t: 'aloca um objeto', s: 'e segue sem calcular' },
    { id: 'H', x: 710, y: 10, w: 240, t: 'heap', s: 'mais uma closure', k: 'bad' },
    { id: 'c', x: 10, y: 96, w: 200, t: 'case', s: 'case x of', k: 'hot' },
    { id: 'C', x: 330, y: 96, w: 260, t: 'calcula', s: 'e volta para escolher' },
    { id: 'P', x: 710, y: 96, w: 240, t: 'pilha', s: 'endereço de volta', k: 'ctl' },
    { id: 'a', x: 10, y: 182, w: 200, t: 'f x', s: 'StgApp', k: 'hot' },
    { id: 'A', x: 330, y: 182, w: 260, t: 'salta', s: 'com os argumentos prontos' },
    { id: 'R', x: 710, y: 182, w: 240, t: 'registradores', s: 'nada fica para trás', k: 'ok' },
  ], edges: [...chain('l', 'L', 'H'), ...chain('c', 'C', 'P'), ...chain('a', 'A', 'R')], flow: [0, 1, 2, 3, 4, 5] },

  'h-closure': { w: 960, h: 250, nodes: [
    { id: 'p', x: 10, y: 96, w: 170, t: 'ponteiro', s: 'com a etiqueta 2', k: 'ctl' },
    { id: 'h', x: 290, y: 10, w: 230, t: 'cabeçalho', s: 'uma palavra', k: 'hot' },
    { id: 'a', x: 290, y: 96, w: 230, t: 'elemento', s: 'ponteiro' },
    { id: 'b', x: 290, y: 182, w: 230, t: 'resto da lista', s: 'ponteiro' },
    { id: 'l', x: 700, y: 10, w: 250, t: 'layout', s: '2 ponteiros, 0 crus' },
    { id: 't', x: 700, y: 96, w: 250, t: 'tipo', s: 'CONSTR_2_0' },
    { id: 'c', x: 700, y: 182, w: 250, t: 'código', s: 'as instruções', k: 'ok' },
  ], edges: [['p', 'h', { side: 'right' }], ['h', 'c', { side: 'right' }]], flow: [0, 1] },

  'h-cmm': { w: 960, h: 300, nodes: [
    { id: 'i', x: 10, y: 20, w: 170, t: 'início', s: 'cabe na pilha?' },
    { id: 'l', x: 270, y: 20, w: 180, t: 'laço', s: 'etiqueta da lista', k: 'hot' },
    { id: 'x', x: 540, y: 20, w: 170, t: 'cons', s: 'etiqueta de x', k: 'hot' },
    { id: 's', x: 790, y: 20, w: 160, t: 'soma', s: 'e olha o resto', k: 'hot' },
    { id: 'n', x: 110, y: 170, w: 180, t: 'nil', s: 'devolve o total', k: 'ok' },
    { id: 'e', x: 540, y: 170, w: 170, t: 'entra em x', s: 'só se for thunk', k: 'dim' },
  ], edges: [
    ['i', 'l', { side: 'right' }], ['l', 'x', { side: 'right', label: '2' }], ['x', 's', { side: 'right' }],
    ['l', 'n', { cls: 'ctrl', label: '1', ox: -50 }], ['x', 'e', { cls: 'ctrl', label: '0', lx: 14 }], ['e', 's', { side: 'right', cls: 'ctrl' }],
    ['s', 'l', { side: 'back', cls: 'back', dy: 250, label: 'goto' }],
  ], flow: [1, 2], back: [6] },

  'h-gc': { w: 960, h: 220, nodes: [
    { id: 'n', x: 10, y: 20, w: 220, t: 'nursery', s: '4 MB, tudo nasce aqui', k: 'hot' },
    { id: 'a', x: 365, y: 20, w: 220, t: 'geração 0', s: 'viveu uma coleta', k: 'ctl' },
    { id: 'b', x: 720, y: 20, w: 230, t: 'geração 1', s: 'coletada raramente', k: 'ok' },
    { id: 'x', x: 10, y: 150, w: 220, t: 'lixo', s: 'ninguém visita', k: 'dim' },
    { id: 'm', x: 365, y: 150, w: 260, t: 'lista de mutáveis', s: 'também serve de raiz', k: 'bad' },
  ], edges: [['n', 'a', { side: 'right', label: 'copia' }], ['a', 'b', { side: 'right', label: 'copia' }], ['n', 'x'], ['b', 'm', { cls: 'ctrl', label: 'anota', ix: 70 }]], flow: [0, 1] },

  'h-agenda': { end: 80, ticks: 20, tracks: [
    { name: 'cap 0', bars: [{ from: 0, to: 20, t: 'A', s: 'até o tique', k: 'hot' }, { from: 20.6, to: 40, t: 'B', s: 'até o tique', k: 'ctl' }, { from: 40.6, to: 52, t: 'A', s: 'takeMVar', k: 'hot' }, { from: 52.6, to: 60, t: 'B', k: 'ctl' }, { from: 60.6, to: 80, t: 'A', s: 'acordou', k: 'hot' }] },
    { name: 'cap 1', bars: [{ from: 0, to: 13, t: 'ocioso', k: 'dim' }, { from: 13.6, to: 40, t: 'C', s: 'veio do cap 0', k: 'ok' }, { from: 40.6, to: 56, t: 'C', s: 'putMVar', k: 'ok' }, { from: 56.6, to: 80, t: 'ocioso', k: 'dim' }] },
  ] },

  'h-stm': { end: 30, tracks: [
    { name: 'A', bars: [{ from: 0, to: 5, t: 'lê 50' }, { from: 5.2, to: 11, t: 'rascunha 20' }, { from: 11.2, to: 16.4, t: 'publica 20', k: 'ok' }] },
    { name: 'B', bars: [{ from: 2, to: 7, t: 'lê 50' }, { from: 7.2, to: 13, t: 'rascunha 60' }, { from: 16.6, to: 20.6, t: 'confere', k: 'bad' }, { from: 20.8, to: 24.4, t: 'lê 20' }, { from: 24.6, to: 30, t: 'publica 30', k: 'ok' }] },
    { name: 'TVar', bars: [{ from: 0, to: 16.4, t: '50', k: 'ctl' }, { from: 16.6, to: 30, t: '20', k: 'ctl' }] },
  ] },
};
