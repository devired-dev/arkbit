import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const REACT_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'r-jsx': { w: 960, h: 90, nodes: row(20, 164, 30, [
    ['a', '<App />', 'o que você escreve'],
    ['b', 'jsx(App, {})', 'depois do build'],
    ['c', 'elemento', 'um por render', 'hot'],
    ['d', 'fiber', 'dura entre renders', 'ctl'],
    ['e', 'DOM', 'o que se vê', 'ok'],
  ]), edges: chain('a', 'b', 'c', 'd', 'e'), flow: [0, 1, 2, 3] },

  'r-ponteiros': { w: 960, h: 200, nodes: row(30, 160, 100, [
    ['a', 'App', 'componente', 'hot'],
    ['m', 'main', 'tag'],
    ['h', 'h1', 'tag'],
    ['l', 'Lista', 'componente', 'hot'],
  ]), edges: [
    ['a', 'm', { side: 'right', label: 'child' }], ['m', 'h', { side: 'right', label: 'child' }], ['h', 'l', { side: 'right', label: 'sibling' }],
    ['m', 'a', { side: 'back', cls: 'back', dy: 64, label: 'return' }],
    ['h', 'm', { side: 'back', cls: 'back', dy: 64, label: 'return' }],
    ['l', 'm', { side: 'back', cls: 'back', dy: 136, label: 'return' }],
  ], flow: [0, 1, 2] },


  'r-unidade': { w: 960, h: 270, nodes: [
    { id: 'p', x: 10, y: 90, w: 190, t: 'performUnitOfWork', s: 'um fiber' },
    { id: 'b', x: 270, y: 90, w: 180, t: 'beginWork', s: 'cria os filhos', k: 'ctl' },
    { id: 'c', x: 530, y: 90, w: 180, t: 'completeWork', s: 'cria o nó do DOM', k: 'hot' },
    { id: 's', x: 790, y: 16, w: 160, t: 'irmão', s: 'é o próximo' },
    { id: 'r', x: 790, y: 164, w: 160, t: 'pai', s: 'completa também' },
  ], edges: [
    ['p', 'b', { side: 'right' }], ['b', 'c', { side: 'right', label: 'null' }],
    ['c', 's', { side: 'right', label: 'existe' }], ['c', 'r', { side: 'right', label: 'não' }],
    ['b', 'p', { side: 'back', cls: 'back', dy: 80, label: 'filho' }],
    ['r', 'c', { side: 'back', cls: 'back', dy: 60, label: 'sobe' }],
  ], flow: [0, 1, 2, 3], back: [4, 5] },

  'r-bailout': { w: 960, h: 250, nodes: [
    { id: 'a', x: 380, y: 10, w: 200, t: 'App', s: 'só passa', k: 'ctl' },
    { id: 'm', x: 130, y: 100, w: 220, t: 'Menu', s: 'childLanes vazio: null', k: 'dim' },
    { id: 'p', x: 600, y: 100, w: 220, t: 'Painel', s: 'só passa', k: 'ctl' },
    { id: 'i', x: 130, y: 190, w: 220, t: 'Item', s: 'não é visitado', k: 'dim' },
    { id: 'b', x: 600, y: 190, w: 220, t: 'Botão', s: 'lanes marcado: roda', k: 'hot' },
  ], edges: [['a', 'm', { ox: -40 }], ['a', 'p', { ox: 40 }], ['m', 'i'], ['p', 'b']], flow: [1, 3] },

  'r-keys': { w: 960, h: 240, nodes: [
    { id: 'a', x: 60, y: 16, w: 150, t: 'A', s: 'índice 0' },
    { id: 'b', x: 290, y: 16, w: 150, t: 'B', s: 'índice 1' },
    { id: 'c', x: 520, y: 16, w: 150, t: 'C', s: 'índice 2' },
    { id: 'd', x: 750, y: 16, w: 150, t: 'D', s: 'índice 3' },
    { id: 'D', x: 60, y: 174, w: 150, t: 'D', s: 'fica parado', k: 'ok' },
    { id: 'A', x: 290, y: 174, w: 150, t: 'A', s: '0 < 3: move', k: 'hot' },
    { id: 'B', x: 520, y: 174, w: 150, t: 'B', s: '1 < 3: move', k: 'hot' },
    { id: 'C', x: 750, y: 174, w: 150, t: 'C', s: '2 < 3: move', k: 'hot' },
  ], edges: [['a', 'A', { side: 'steps' }], ['b', 'B', { side: 'steps' }], ['c', 'C', { side: 'steps' }], ['d', 'D', { side: 'steps', cls: 'ctrl' }]], flow: [0, 1, 2] },

  'r-hooks': { w: 960, h: 90, nodes: row(20, 168, 25, [
    ['f', 'fiber de Perfil', 'memoizedState', 'ctl'],
    ['a', 'useState', "'Ana'"],
    ['b', 'useState', '30'],
    ['c', 'useMemo', "['Ana, 30', deps]"],
    ['d', 'useEffect', '{ create, deps }'],
  ]), edges: chain('f', 'a', 'b', 'c', 'd'), flow: [0, 1, 2, 3] },

  'r-fila': { w: 960, h: 220, nodes: [
    ...row(20, 212, 30, [
      ['a', "setNome('Bia')", 'no clique'],
      ['b', 'update', '{ lane, action }', 'hot'],
      ['c', 'fila do hook', 'queue.pending'],
      ['d', 'agenda um render', 'numa microtask'],
    ]),
    ...row(150, 212, 30, [
      ['h', 'memoizedState', "agora é 'Bia'", 'ok'],
      ['g', 'basicStateReducer', 'aplica cada um', 'hot'],
      ['f', 'updateReducerImpl', 'lê a fila'],
      ['e', 'Perfil roda', 'chama useState'],
    ]),
  ], edges: [...chain('a', 'b', 'c', 'd'), ['d', 'e'], ['e', 'f', { side: 'west' }], ['f', 'g', { side: 'west' }], ['g', 'h', { side: 'west' }]], flow: [0, 1, 2, 3, 4, 5, 6] },





  'r-suspense': { w: 960, h: 220, nodes: [
    ...row(20, 212, 30, [
      ['a', 'use(promessa)', 'ainda pendente'],
      ['b', 'SuspenseException', 'sai do componente', 'bad'],
      ['c', 'throwException', 'acha o <Suspense>'],
      ['d', 'fallback na tela', 'e um then na promise', 'hot'],
    ]),
    ...row(150, 212, 30, [
      ['h', 'conteúdo na tela', 'sai o fallback', 'ok'],
      ['g', 'o componente roda', 'desde o começo'],
      ['f', 'RetryLanes', 'novo render agendado'],
      ['e', 'promise resolve', 'o dado chegou', 'ctl'],
    ]),
  ], edges: [...chain('a', 'b', 'c', 'd'), ['d', 'e'], ['e', 'f', { side: 'west' }], ['f', 'g', { side: 'west' }], ['g', 'h', { side: 'west' }]], flow: [0, 1, 2, 3, 4, 5, 6] },

  'r-fatias': { end: 24, ticks: 5, tracks: [
    { name: 'React', bars: [{ from: 0, to: 5, t: 'render', s: 'uns 5 ms', k: 'hot' }, { from: 8.2, to: 13.2, t: 'render', s: 'mais uma fatia', k: 'hot' }, { from: 16.8, to: 20.6, t: 'render', s: 'termina', k: 'hot' }, { from: 20.8, to: 24, t: 'commit', s: 'sem pausa', k: 'ctl' }] },
    { name: 'navegador', bars: [{ from: 5.1, to: 8.1, t: 'pinta', k: 'ok' }, { from: 13.3, to: 16.7, t: 'tecla', k: 'ok' }] },
  ] },

  'r-commit': { end: 20, hold: { from: 5, to: 12.4, t: 'a thread não é devolvida' }, tracks: [
    { name: 'React', bars: [{ from: 0, to: 4.6, t: 'render', s: 'pode pausar', k: 'dim' }, { from: 5, to: 7.6, t: 'mutação', s: 'mexe no DOM', k: 'hot' }, { from: 7.7, to: 9.7, t: 'troca', s: 'current', k: 'ctl' }, { from: 9.8, to: 12.4, t: 'layout', s: 'effects', k: 'hot' }, { from: 16, to: 20, t: 'passivos', s: 'useEffect', k: 'hot' }] },
    { name: 'navegador', bars: [{ from: 12.6, to: 15.8, t: 'pintura', k: 'ok' }] },
  ] },

  'r-effects': { end: 20, tracks: [
    { name: 'render', bars: [{ from: 0, to: 3.5, t: 'anota', s: 'os dois', k: 'dim' }] },
    { name: 'useLayoutEffect', bars: [{ from: 3.6, to: 6.5, t: 'limpeza', s: 'do antigo' }, { from: 6.6, to: 9.4, t: 'effect', s: 'o novo', k: 'hot' }] },
    { name: 'navegador', bars: [{ from: 9.6, to: 13.2, t: 'pintura', s: 'em geral', k: 'ok' }] },
    { name: 'useEffect', bars: [{ from: 13.4, to: 16.6, t: 'limpeza', s: 'do antigo' }, { from: 16.7, to: 20, t: 'effect', s: 'o novo', k: 'hot' }] },
  ] },
};
