import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const RUST_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'rs-caminho': { w: 960, h: 90, nodes: row(20, 164, 30, [
    ['a', 'soma.rs', 'texto'],
    ['b', 'AST', 'árvore, com macros'],
    ['c', 'HIR', 'sem for nem while', 'ctl'],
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

  'rs-async': { w: 960, h: 250, nodes: [
    ...row(50, 212, 30, [
      ['u', '0  Unresumed', 'recém-criado'],
      ['a', '3  Suspend0', 'espera o primeiro', 'hot'],
      ['b', '4  Suspend1', 'espera o segundo', 'hot'],
      ['r', '1  Returned', 'entregou o u32', 'ok'],
    ]),
    { id: 'p', x: 375, y: 180, w: 210, t: '2  Panicked', s: 'se algo estourar', k: 'bad' },
  ], edges: [...chain('u', 'a', 'b', 'r'), ['a', 'p', { cls: 'ctrl', ox: 20, ix: -40 }], ['b', 'p', { cls: 'ctrl', ox: -20, ix: 40 }]], flow: [0, 1, 2] },

  'rs-driver': { w: 960, h: 200, nodes: [
    ...row(10, 164, 30, [
      ['c', 'config', 'opções e alvo'],
      ['p', 'parse', 'texto vira AST'],
      ['r', 'resolver', 'macros e nomes', 'ctl'],
      ['a', 'analysis', 'tipos e borrows', 'hot'],
      ['g', 'codegen', 'e o linker', 'ok'],
    ]),
    { id: '1', x: 10, y: 130, w: 164, t: 'config', s: 'ponto de entrada', k: 'dim' },
    { id: '2', x: 204, y: 130, w: 164, t: 'parsed', s: 'ponto de entrada', k: 'dim' },
    { id: '3', x: 398, y: 130, w: 164, t: 'expanded', s: 'ponto de entrada', k: 'dim' },
    { id: '4', x: 592, y: 130, w: 164, t: 'analyzed', s: 'o clippy lê aqui', k: 'const' },
  ], edges: [...chain('c', 'p', 'r', 'a', 'g'), ['c', '1', { cls: 'ctrl' }], ['p', '2', { cls: 'ctrl' }], ['r', '3', { cls: 'ctrl' }], ['a', '4', { cls: 'ctrl' }]], flow: [0, 1, 2, 3] },

  'rs-arvore': { w: 960, h: 360, nodes: [
    { id: 's', x: 440, y: 10, w: 190, t: '-', s: 'feita por último', k: 'ok' },
    { id: 'a', x: 230, y: 110, w: 190, t: '+', s: 'depois', k: 'ctl' },
    { id: '1', x: 680, y: 110, w: 120, t: '1', k: 'const' },
    { id: 'x', x: 80, y: 210, w: 120, t: 'a', k: 'const' },
    { id: 'm', x: 400, y: 210, w: 190, t: '*', s: 'feita primeiro', k: 'hot' },
    { id: 'b', x: 290, y: 310, w: 120, t: 'b', k: 'const' },
    { id: 'c', x: 580, y: 310, w: 120, t: 'c', k: 'const' },
  ], edges: [['s', 'a'], ['s', '1'], ['a', 'x'], ['a', 'm'], ['m', 'b'], ['m', 'c']], flow: [0, 3, 4, 5] },

  'rs-ponte': { w: 960, h: 250, nodes: [
    { id: 'r', x: 10, y: 20, w: 260, t: 'rustc', s: 'dono dos tokens', k: 'ctl' },
    { id: 'b', x: 350, y: 20, w: 260, t: 'bytes', s: 'os tokens de entrada', k: 'const' },
    { id: 'm', x: 690, y: 20, w: 260, t: 'a sua macro', s: 'uma biblioteca .so', k: 'hot' },
    { id: 'q', x: 350, y: 170, w: 260, t: 'bytes', s: 'pedidos e tokens novos', k: 'const' },
    { id: 'f', x: 10, y: 170, w: 260, t: 'rustc', s: 'responde e continua', k: 'ctl' },
  ], edges: [...chain('r', 'b', 'm'), ['m', 'q', { ix: 60 }], ['q', 'f', { side: 'west' }]], flow: [0, 1, 2, 3] },

  'rs-ribs': { w: 960, h: 360, nodes: [
    { id: 't', x: 10, y: 20, w: 220, t: 'total', s: 'de total += x', k: 'hot' },
    { id: '1', x: 400, y: 20, w: 400, t: 'corpo do for', s: 'tem x' },
    { id: '2', x: 400, y: 150, w: 400, t: 'depois do let', s: 'tem total', k: 'ok' },
    { id: '3', x: 400, y: 280, w: 400, t: 'parâmetros de soma', s: 'tem v, não chega a olhar', k: 'dim' },
  ], edges: [['t', '1', { side: 'right', label: 'começa' }], ['1', '2', { label: 'não achou', lx: 58 }], ['2', '3', { cls: 'ctrl' }]], flow: [0, 1] },

  'rs-hir': { w: 960, h: 350, nodes: [
    ...[['while cond', 'loop com if e break'], ['for x in v', 'loop com match no next'], ['expr?', 'match com return'], ['(a + b)', 'a + b']].flatMap(([a, b], i): NodeSpec[] => [
      { id: `a${i}`, x: 60, y: 10 + i * 86, w: 330, t: a, s: 'na AST', k: 'ctl' },
      { id: `b${i}`, x: 560, y: 10 + i * 86, w: 340, t: b, s: 'na HIR', k: 'ok' },
    ]),
  ], edges: [0, 1, 2, 3].map((i): EdgeSpec => [`a${i}`, `b${i}`, { side: 'right' }]), flow: [0, 1, 2, 3] },

  'rs-queries': { w: 960, h: 250, nodes: [
    ...row(20, 212, 30, [
      ['b', 'mir_borrowck', 'de main', 'hot'],
      ['m', 'mir_promoted', 'de main'],
      ['t', 'typeck', 'de main'],
      ['s', 'fn_sig', 'de soma', 'ctl'],
    ]),
    { id: 'c', x: 736, y: 160, w: 212, t: 'cache', s: 'resposta guardada', k: 'ok' },
    { id: 'o', x: 252, y: 160, w: 212, t: 'outra query', s: 'pede fn_sig de soma', k: 'dim' },
  ], edges: [...chain('b', 'm', 't', 's'), ['s', 'c'], ['o', 'c', { side: 'right', label: 'já está pronta' }]], flow: [0, 1, 2, 3] },

  'rs-intern': { w: 960, h: 250, nodes: [
    { id: 'r', x: 10, y: 10, w: 230, t: '&[i32]', s: 'referência' },
    { id: 's', x: 340, y: 10, w: 230, t: '[i32]', s: 'slice' },
    { id: 'i', x: 710, y: 94, w: 230, t: 'i32', s: 'um só para todos', k: 'hot' },
    { id: 'v', x: 340, y: 178, w: 230, t: 'Vec<i32>', s: 'struct com argumento' },
    { id: 'p', x: 10, y: 178, w: 230, t: '&Vec<i32>', s: 'referência' },
  ], edges: [...chain('r', 's'), ['s', 'i', { side: 'right' }], ...chain('p', 'v'), ['v', 'i', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'rs-autoderef': { w: 960, h: 330, nodes: ['Box<Rc<String>>', 'Rc<String>', 'String'].flatMap((t, i): NodeSpec[] => [
    { id: `t${i}`, x: 10, y: 10 + i * 110, w: 270, t, s: i ? 'depois de um *' : 'o tipo de b', k: 'ctl' },
    { id: `v${i}`, x: 350, y: 10 + i * 110, w: 170, t: 'valor', s: 'não tem len', k: 'dim' },
    { id: `r${i}`, x: 560, y: 10 + i * 110, w: 170, t: '&', s: i < 2 ? 'não tem len' : 'String::len', k: i < 2 ? 'dim' : 'ok' },
    { id: `m${i}`, x: 770, y: 10 + i * 110, w: 170, t: '&mut', s: i < 2 ? 'não tem len' : 'nem tenta', k: 'dim' },
  ]), edges: [['t0', 't1'], ['t1', 't2'], ...[0, 1, 2].flatMap((i): EdgeSpec[] => [[`t${i}`, `v${i}`, { side: 'right' }], [`v${i}`, `r${i}`, { side: 'right' }]]), ['r0', 'm0', { side: 'right' }], ['r1', 'm1', { side: 'right' }]], flow: [0, 1, 6, 7] },

  'rs-matriz': { w: 960, h: 330, nodes: [
    { id: 'm', x: 10, y: 120, w: 260, t: '(Cor, bool)', s: 'três braços e o _ extra', k: 'ctl' },
    { id: 'v', x: 370, y: 10, w: 220, t: 'Verde', s: 'sobra _', k: 'ok' },
    { id: 'a', x: 370, y: 120, w: 220, t: 'Amarelo', s: 'sobra _', k: 'ok' },
    { id: 'r', x: 370, y: 230, w: 220, t: 'Vermelho', s: 'sobra true', k: 'hot' },
    { id: '1', x: 700, y: 175, w: 250, t: 'true', s: 'coberto', k: 'ok' },
    { id: '0', x: 700, y: 270, w: 250, t: 'false', s: 'só o _ extra aceita', k: 'bad' },
  ], edges: [['m', 'v', { side: 'right' }], ['m', 'a', { side: 'right' }], ['m', 'r', { side: 'right' }], ['r', '1', { side: 'right' }], ['r', '0', { side: 'right' }]], flow: [2, 4] },

  'rs-nll': { end: 15, tracks: [
    { name: 'usa(s)', bars: [{ from: 13, to: 14.6, t: "'?6" }] },
    { name: 's', bars: [{ from: 8, to: 13, t: "'?5, usos de s", k: 'hot' }, { from: 13, to: 14.6, t: '', k: 'ok' }] },
    { name: 'r', bars: [{ from: 5, to: 8, t: "'?4", k: 'hot' }, { from: 8, to: 14.6, t: 'recebido de s', k: 'ok' }] },
    { name: '&x', bars: [{ from: 4, to: 5, t: '', k: 'hot' }, { from: 5, to: 14.6, t: "'?2, recebido de r", k: 'ok' }] },
    { name: 'x = 11', bars: [{ from: 9, to: 10.6, t: 'erro', k: 'bad' }] },
  ] },

  'rs-interp': { w: 960, h: 250, nodes: [
    { id: 'm', x: 10, y: 20, w: 240, t: 'MIR de fib', s: 'blocos e instruções', k: 'ctl' },
    { id: 's', x: 360, y: 20, w: 240, t: 'step', s: 'executa uma instrução', k: 'hot' },
    { id: 'p', x: 710, y: 20, w: 240, t: 'pilha', s: 'a, b, i e onde parou' },
    { id: 'a', x: 710, y: 165, w: 240, t: 'memória', s: 'bytes com anotações' },
    { id: 'r', x: 360, y: 165, w: 240, t: '12586269025', s: 'o valor da const', k: 'ok' },
  ], edges: [...chain('m', 's', 'p'), ['p', 'a'], ['s', 'r', { label: 'no fim', lx: 40 }]], flow: [0, 1, 2, 3] },

  'rs-gvn': { w: 960, h: 250, nodes: [
    { id: 'a', x: 10, y: 20, w: 260, t: '_4 = a * b', s: 'valor novo, número 3', k: 'hot' },
    { id: 'b', x: 10, y: 165, w: 260, t: '_8 = a * b', s: 'mesma conta', k: 'dim' },
    { id: 't', x: 380, y: 92, w: 240, t: 'Mul(1, 2)', s: 'tabela de valores', k: 'ctl' },
    { id: 'p', x: 720, y: 20, w: 230, t: '_4 + 1', s: 'p', k: 'ok' },
    { id: 'q', x: 720, y: 165, w: 230, t: '_4 + 2', s: 'q, sem _8', k: 'ok' },
  ], edges: [['a', 't', { side: 'right', label: 'guarda' }], ['b', 't', { side: 'right', label: 'já existe' }], ['t', 'p', { side: 'right' }], ['t', 'q', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'rs-jobs': { end: 30, tracks: [
    { name: '1 CGU', bars: [{ from: 0, to: 29.3, t: 'cerca de 29 s' }] },
    { name: '4 CGUs', bars: [{ from: 0, to: 13.6, t: 'cerca de 14 s', k: 'hot' }] },
    { name: '16 CGUs', bars: [{ from: 0, to: 10, t: '10 s', k: 'ok' }] },
  ] },

  'rs-ssa': { w: 960, h: 350, nodes: [
    ...[['_5 = next(_6)', 'call @next', 'uma chamada'], ['discriminant(_5)', 'icmp eq i64 %4, 0', 'o ponteiro é nulo?'], ['switchInt', 'br i1 %6', 'desvio com dois destinos'], ['add_assign(...)', 'call @add_assign', 'a soma do total']].flatMap(([a, b, c], i): NodeSpec[] => [
      { id: `a${i}`, x: 40, y: 10 + i * 86, w: 340, t: a, s: 'MIR', k: 'ctl' },
      { id: `b${i}`, x: 560, y: 10 + i * 86, w: 360, t: b, s: c, k: 'ok' },
    ]),
  ], edges: [0, 1, 2, 3].map((i): EdgeSpec => [`a${i}`, `b${i}`, { side: 'right' }]), flow: [0, 1, 2, 3] },

  'rs-lto': { w: 960, h: 330, nodes: [
    ...[0, 1, 2].map((i): NodeSpec => ({ id: `f${i}`, x: 10, y: 20 + i * 100, w: 130, t: `mód. ${i + 1}` })),
    { id: 'f', x: 240, y: 120, w: 190, t: 'fat', s: 'um módulo enorme', k: 'hot' },
    ...[0, 1, 2].map((i): NodeSpec => ({ id: `t${i}`, x: 530, y: 20 + i * 100, w: 130, t: `mód. ${i + 1}` })),
    ...[0, 1, 2].map((i): NodeSpec => ({ id: `u${i}`, x: 770, y: 20 + i * 100, w: 180, t: `thin ${i + 1}`, s: 'com cópias', k: 'ok' })),
  ], edges: [['f0', 'f', { side: 'right' }], ['f1', 'f', { side: 'right' }], ['f2', 'f', { side: 'right' }], ...[0, 1, 2].map((i): EdgeSpec => [`t${i}`, `u${i}`, { side: 'right' }]), ['t0', 'u1', { side: 'right', cls: 'ctrl' }], ['t2', 'u1', { side: 'right', cls: 'ctrl' }]], flow: [1, 4] },

  'rs-link': { w: 960, h: 330, nodes: [
    { id: 'o', x: 10, y: 20, w: 250, t: 'soma.rcgu.o', s: 'chama print, sem endereço', k: 'hot' },
    { id: 's', x: 10, y: 130, w: 250, t: '19 rlibs', s: 'std, core, alloc...' },
    { id: 'c', x: 10, y: 240, w: 250, t: '-lc -lm ...', s: 'bibliotecas do sistema', k: 'const' },
    { id: 'l', x: 380, y: 130, w: 200, t: 'lld', s: 'o linker', k: 'ctl' },
    { id: 'b', x: 700, y: 60, w: 250, t: 'soma', s: 'endereços preenchidos', k: 'ok' },
    { id: 'x', x: 700, y: 210, w: 250, t: 'descartado', s: 'funções que ninguém usa', k: 'dim' },
  ], edges: [['o', 'l', { side: 'right' }], ['s', 'l', { side: 'right' }], ['c', 'l', { side: 'right' }], ['l', 'b', { side: 'right' }], ['l', 'x', { side: 'right', cls: 'ctrl' }]], flow: [0, 1, 3] },

  'rs-diag': { w: 960, h: 330, nodes: [
    { id: 'p', x: 10, y: 120, w: 190, t: 'parser', s: 'ou outra etapa', k: 'ctl' },
    { id: 'd', x: 290, y: 120, w: 250, t: 'Diag', s: 'posição, notas, sugestões', k: 'hot' },
    { id: 't', x: 680, y: 10, w: 270, t: 'terminal', s: 'setas e cores' },
    { id: 'j', x: 680, y: 120, w: 270, t: 'JSON', s: 'cargo e editores' },
    { id: 'f', x: 680, y: 230, w: 270, t: 'cargo fix', s: 'só MachineApplicable', k: 'ok' },
  ], edges: [['p', 'd', { side: 'right' }], ['d', 't', { side: 'right' }], ['d', 'j', { side: 'right' }], ['j', 'f']], flow: [0, 2, 3] },

  'rs-stages': { w: 960, h: 250, nodes: [
    { id: '0', x: 10, y: 160, w: 230, t: 'stage 0', s: 'rustc 1.99, baixado', k: 'const' },
    { id: '1', x: 365, y: 160, w: 230, t: 'stage 1', s: 'código novo', k: 'ctl' },
    { id: '2', x: 720, y: 160, w: 230, t: 'stage 2', s: 'vai para os usuários', k: 'ok' },
    { id: 'f', x: 365, y: 10, w: 585, t: 'código-fonte da 1.100', s: 'o mesmo nas duas compilações', k: 'hot' },
  ], edges: [['0', '1', { side: 'right', label: 'compila' }], ['1', '2', { side: 'right', label: 'compila' }], ['f', '1', { ox: -177.5 }], ['f', '2', { ox: 177.5 }]], flow: [0, 1] },

  'rs-cranelift': { w: 960, h: 340, nodes: [
    { id: 'm', x: 330, y: 10, w: 300, t: 'MIR otimizada', s: 'igual para todos', k: 'ctl' },
    { id: 'l', x: 10, y: 120, w: 270, t: 'LLVM IR', s: 'o padrão', k: 'hot' },
    { id: 'c', x: 345, y: 120, w: 270, t: 'Cranelift IR', s: 'compila mais rápido', k: 'hot' },
    { id: 'g', x: 680, y: 120, w: 270, t: 'libgccjit', s: 'o backend do GCC', k: 'hot' },
    { id: 'o', x: 330, y: 250, w: 300, t: 'arquivos .o', s: 'seguem para o linker', k: 'ok' },
  ], edges: [['m', 'l', { ox: -60 }], ['m', 'c'], ['m', 'g', { ox: 60 }], ['l', 'o', { ix: -60 }], ['c', 'o'], ['g', 'o', { ix: 60 }]], flow: [1, 4] },

  'rs-verde': { w: 960, h: 300, nodes: [
    { id: 'b', x: 60, y: 20, w: 250, t: 'corpo de dobro', s: 'mudou: vermelho', k: 'bad' },
    { id: 's', x: 620, y: 20, w: 280, t: 'assinatura', s: 'refeita, igual: verde', k: 'ok' },
    { id: 't', x: 60, y: 125, w: 250, t: 'tipos em dobro', s: 'refaz', k: 'bad' },
    { id: 'm', x: 620, y: 125, w: 280, t: 'tipos em main', s: 'verde, vem do disco', k: 'ok' },
    { id: 'i', x: 60, y: 230, w: 250, t: 'MIR de dobro', s: 'refaz', k: 'bad' },
    { id: 'n', x: 620, y: 230, w: 280, t: 'borrowck de main', s: 'verde', k: 'ok' },
  ], edges: [['b', 't'], ['t', 'i'], ['s', 'm'], ['m', 'n'], ['s', 't', { side: 'west', cls: 'ctrl' }]], flow: [2, 3] },

  'rs-vec': { w: 960, h: 90, nodes: row(20, 164, 30, [
    ['a', 'cap 4', 'no 1º push', 'hot'],
    ['b', 'cap 8', 'no 5º', 'hot'],
    ['c', 'cap 16', 'no 9º', 'hot'],
    ['d', 'cap 32', 'no 17º', 'hot'],
    ['e', 'cap 64', 'no 33º', 'hot'],
  ]), edges: chain('a', 'b', 'c', 'd', 'e'), flow: [0, 1, 2, 3] },
};
