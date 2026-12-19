import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const RUST_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'rs-caminho': { w: 960, h: 90, nodes: row(20, 164, 30, [
    ['a', 'soma.rs', 'texto'],
    ['b', 'AST', 'árvore, com macros'],
    ['c', 'HIR', 'sem for, com tipos', 'ctl'],
    ['d', 'MIR', 'blocos e borrows', 'hot'],
    ['e', 'LLVM IR', 'quase máquina', 'ok'],
  ]), edges: chain('a', 'b', 'c', 'd', 'e'), flow: [0, 1, 2, 3] },

  'rs-macro': { w: 960, h: 220, nodes: [
    { id: 'a', x: 10, y: 10, w: 250, t: 'maior!(3, 9, 4)', s: 'regra 2', k: 'hot' },
    { id: 'b', x: 355, y: 10, w: 250, t: 'maior!(9, 4)', s: 'regra 2', k: 'hot' },
    { id: 'c', x: 700, y: 10, w: 250, t: 'maior!(4)', s: 'regra 1', k: 'hot' },
    { id: 'x', x: 10, y: 140, w: 250, t: '(3, ...)', s: 'if a > b { a } else { b }' },
    { id: 'y', x: 355, y: 140, w: 250, t: '(9, ...)', s: 'if a > b { a } else { b }' },
    { id: 'z', x: 700, y: 140, w: 250, t: '4', s: 'nada mais a abrir', k: 'ok' },
  ], edges: [['a', 'x'], ['x', 'b', { side: 'right' }], ['b', 'y'], ['y', 'c', { side: 'right' }], ['c', 'z']], flow: [0, 1, 2, 3, 4] },

  'rs-verde': { w: 960, h: 300, nodes: [
    { id: 'b', x: 60, y: 20, w: 250, t: 'corpo de dobro', s: 'mudou: vermelho', k: 'bad' },
    { id: 's', x: 620, y: 20, w: 280, t: 'assinatura', s: 'refeita, igual: verde', k: 'ok' },
    { id: 't', x: 60, y: 125, w: 250, t: 'tipos em dobro', s: 'refaz', k: 'bad' },
    { id: 'm', x: 620, y: 125, w: 280, t: 'tipos em main', s: 'verde, vem do disco', k: 'ok' },
    { id: 'i', x: 60, y: 230, w: 250, t: 'MIR de dobro', s: 'refaz', k: 'bad' },
    { id: 'n', x: 620, y: 230, w: 280, t: 'borrowck de main', s: 'verde', k: 'ok' },
  ], edges: [['b', 't'], ['t', 'i'], ['s', 'm'], ['m', 'n'], ['s', 't', { side: 'west', cls: 'ctrl' }]], flow: [2, 3] },

  'rs-tipos': { w: 960, h: 220, nodes: [
    ...row(10, 212, 30, [
      ['a', 'Vec::new()', 'v: Vec<?T>', 'const'],
      ['b', 'let x = 7', 'x: ?I, um inteiro', 'const'],
      ['c', 'v.push(x)', '?T = ?I', 'ctl'],
      ['d', 'y: &[u8] = &v', '?T = u8', 'hot'],
    ]),
    { id: 'x', x: 494, y: 140, w: 212, t: 'x: u8', s: 'resolvido', k: 'ok' },
    { id: 'v', x: 736, y: 140, w: 212, t: 'v: Vec<u8>', s: 'resolvido', k: 'ok' },
  ], edges: [...chain('a', 'b', 'c', 'd'), ['d', 'x', { ox: -50 }], ['d', 'v', { ox: 30, ix: 30 }]], flow: [0, 1, 2, 3, 4] },

  'rs-traits': { w: 960, h: 220, nodes: [
    ...row(10, 212, 30, [
      ['a', 'Vec<Vec<u8>>', 'implementa Fala?'],
      ['b', 'Vec<u8>', 'implementa Fala?'],
      ['c', 'u8', 'implementa Fala?'],
      ['d', 'impl Fala for u8', 'achou', 'ok'],
    ]),
    ...row(140, 212, 30, [
      ['e', 'Vec<Vec<&str>>', 'implementa Fala?'],
      ['f', 'Vec<&str>', 'implementa Fala?'],
      ['g', '&str', 'implementa Fala?'],
      ['h', 'E0277', 'nenhum impl', 'bad'],
    ]),
  ], edges: [...chain('a', 'b', 'c', 'd'), ...chain('e', 'f', 'g', 'h')], flow: [0, 1, 2, 3, 4, 5] },

  'rs-cfg': { w: 960, h: 380, nodes: [
    { id: 'a', x: 200, y: 10, w: 290, t: 'bb0', s: 'total = 0, i = 0' },
    { id: 'b', x: 200, y: 110, w: 290, t: 'bb1', s: 'i < len ?', k: 'hot' },
    { id: 'z', x: 640, y: 110, w: 300, t: 'bb6', s: 'return total', k: 'ok' },
    { id: 'c', x: 200, y: 210, w: 290, t: 'bb2', s: 'assert i < len', k: 'check' },
    { id: 'd', x: 640, y: 210, w: 300, t: 'bb3', s: 'total + v[i], assert sem estouro', k: 'check' },
    { id: 'e', x: 640, y: 310, w: 300, t: 'bb4', s: 'i + 1, assert sem estouro', k: 'check' },
    { id: 'f', x: 200, y: 310, w: 290, t: 'bb5', s: 'i = o novo valor' },
  ], edges: [['a', 'b'], ['b', 'z', { side: 'right', label: 'não' }], ['b', 'c', { label: 'sim', lx: 34, ly: 6 }], ['c', 'd', { side: 'right' }], ['d', 'e'], ['e', 'f', { side: 'west' }], ['f', 'b', { side: 'left', cls: 'back', label: 'volta', lx: 34 }]], flow: [2, 3, 4, 5], back: [6] },

  'rs-regiao': { end: 24, tracks: [
    { name: 'a', bars: [{ from: 1, to: 23, t: 'a existe' }] },
    { name: 'r', bars: [{ from: 5, to: 22, t: 'r existe' }] },
    { name: 'região', bars: [{ from: 4, to: 8, t: "'?2", k: 'hot' }] },
    { name: 'a = 2', bars: [{ from: 9, to: 11, t: 'ok', k: 'ok' }] },
  ] },

  'rs-drop': { w: 960, h: 250, nodes: [
    { id: 'a', x: 10, y: 20, w: 210, t: 'a = Ruido', s: '_8 = true', k: 'hot' },
    { id: 'i', x: 300, y: 20, w: 150, t: 'if da' },
    { id: 'e', x: 540, y: 20, w: 190, t: 'engole(a)', s: '_8 = false', k: 'hot' },
    { id: 'p', x: 300, y: 135, w: 210, t: 'fim de f', s: 'solta b' },
    { id: 'q', x: 590, y: 135, w: 140, t: '_8 ?' },
    { id: 'd', x: 800, y: 135, w: 150, t: 'solta a', k: 'ok' },
    { id: 'r', x: 590, y: 205, w: 140, t: 'return', k: 'dim' },
  ], edges: [['a', 'i', { side: 'right' }], ['i', 'e', { side: 'right', label: 'sim' }], ['i', 'p', { ix: -30, label: 'não' }], ['e', 'p', { ix: 50 }], ['p', 'q', { side: 'right' }], ['q', 'd', { side: 'right', label: 'sim' }], ['q', 'r']], flow: [0, 1, 3, 4] },

  'rs-mono': { w: 960, h: 250, nodes: [
    { id: 'm', x: 10, y: 97, w: 180, t: 'main', s: 'a raiz', k: 'ctl' },
    { id: 'g', x: 290, y: 97, w: 220, t: 'mostra<T>', s: 'só a receita', k: 'const' },
    { id: 'a', x: 640, y: 10, w: 290, t: 'mostra::<u8>', s: 'código de máquina', k: 'hot' },
    { id: 'b', x: 640, y: 97, w: 290, t: 'mostra::<&str>', s: 'código de máquina', k: 'hot' },
    { id: 'c', x: 640, y: 184, w: 290, t: 'mostra::<f64>', s: 'código de máquina', k: 'hot' },
  ], edges: [['m', 'g', { side: 'right' }], ['g', 'a', { side: 'right' }], ['g', 'b', { side: 'right' }], ['g', 'c', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'rs-vtable': { w: 960, h: 330, nodes: [
    { id: 'q', x: 10, y: 10, w: 260, t: 'vtable', s: 'metade do &dyn, 8 bytes', k: 'ctl' },
    { id: 'p', x: 10, y: 130, w: 260, t: 'dados', s: 'a outra metade', k: 'ctl' },
    { id: 'v', x: 10, y: 234, w: 260, t: '7u8', s: 'o valor', k: 'ok' },
    { id: '0', x: 440, y: 10, w: 420, t: '0  drop', s: 'nulo, porque u8 não precisa' },
    { id: '1', x: 440, y: 66, w: 420, t: '1  tamanho', s: '1 byte' },
    { id: '2', x: 440, y: 122, w: 420, t: '2  alinhamento', s: '1 byte' },
    { id: '3', x: 440, y: 178, w: 420, t: '3  <u8 as Fala>::a', s: 'endereço da função', k: 'hot' },
    { id: '4', x: 440, y: 234, w: 420, t: '4  <u8 as Fala>::b', s: 'endereço da função, a 32 bytes do começo', k: 'hot' },
  ], edges: [['q', '0', { side: 'right' }], ['p', 'v']], flow: [0, 1] },

  'rs-cgu': { end: 24, tracks: [
    { name: 'rustc', bars: [{ from: 0, to: 4, t: 'CGU 1', k: 'hot' }, { from: 4, to: 6, t: '2', k: 'hot' }, { from: 6, to: 10, t: 'CGU 3', k: 'hot' }, { from: 10, to: 12, t: '4', k: 'hot' }] },
    { name: 'LLVM a', bars: [{ from: 4, to: 14, t: 'otimiza CGU 1' }] },
    { name: 'LLVM b', bars: [{ from: 6, to: 10, t: 'CGU 2' }, { from: 10, to: 19, t: 'otimiza CGU 3' }] },
    { name: 'LLVM c', bars: [{ from: 12, to: 16, t: 'CGU 4' }] },
    { name: 'linker', bars: [{ from: 19, to: 24, t: 'binário', k: 'ok' }] },
  ] },

  'rs-vec': { w: 960, h: 90, nodes: row(20, 164, 30, [
    ['a', 'cap 4', 'no 1º push', 'hot'],
    ['b', 'cap 8', 'no 5º', 'hot'],
    ['c', 'cap 16', 'no 9º', 'hot'],
    ['d', 'cap 32', 'no 17º', 'hot'],
    ['e', 'cap 64', 'no 33º', 'hot'],
  ]), edges: chain('a', 'b', 'c', 'd', 'e'), flow: [0, 1, 2, 3] },

  'rs-async': { w: 960, h: 250, nodes: [
    ...row(50, 212, 30, [
      ['u', '0  Unresumed', 'recém-criado'],
      ['a', '3  Suspend0', 'espera o primeiro', 'hot'],
      ['b', '4  Suspend1', 'espera o segundo', 'hot'],
      ['r', '1  Returned', 'entregou o u32', 'ok'],
    ]),
    { id: 'p', x: 375, y: 180, w: 210, t: '2  Panicked', s: 'se algo estourar', k: 'bad' },
  ], edges: [...chain('u', 'a', 'b', 'r'), ['a', 'p', { cls: 'ctrl', ox: 20, ix: -40 }], ['b', 'p', { cls: 'ctrl', ox: -20, ix: 40 }]], flow: [0, 1, 2] },
};
