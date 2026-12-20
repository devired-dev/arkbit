import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const POSTGRES_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'pg-caminho': { w: 960, h: 210, nodes: [
    ...row(20, 164, 30, [
      ['p', 'parser', 'lê o texto'],
      ['a', 'análise', 'confere os nomes', 'ctl'],
      ['r', 'reescrita', 'expande as views'],
      ['l', 'planejador', 'escolhe o plano', 'hot'],
      ['e', 'executor', 'produz as linhas', 'ok'],
    ]),
    { id: 'c', x: 204, y: 145, w: 164, t: 'catálogo', s: 'tabelas e tipos', k: 'const' },
    { id: 'd', x: 786, y: 145, w: 164, t: 'páginas', s: 'memória e disco', k: 'const' },
  ], edges: [...chain('p', 'a', 'r', 'l', 'e'), ['a', 'c', { cls: 'ctrl' }], ['e', 'd', { cls: 'ctrl' }]], flow: [0, 1, 2, 3] },

  'pg-processos': { w: 960, h: 330, nodes: [
    { id: 'c', x: 10, y: 10, w: 230, t: 'cliente', s: 'a sua aplicação' },
    { id: 'p', x: 365, y: 10, w: 230, t: 'postmaster', s: 'aceita a conexão', k: 'ctl' },
    { id: 'b', x: 720, y: 10, w: 230, t: 'backend', s: 'atende esse cliente', k: 'hot' },
    { id: 'm', x: 10, y: 140, w: 940, t: 'memória compartilhada', s: 'páginas das tabelas, bloqueios, transações em andamento e WAL ainda não gravado', k: 'ok' },
    ...row(260, 212, 30, [
      ['k', 'checkpointer', 'grava as páginas'],
      ['w', 'walwriter', 'grava o WAL'],
      ['v', 'autovacuum', 'limpa as tabelas'],
      ['i', 'io worker', 'lê páginas'],
    ]),
  ], edges: [['c', 'p', { side: 'right', label: 'conecta' }], ['p', 'b', { side: 'right', label: 'fork' }], ['b', 'm', { ix: 355 }], ['m', 'k', { ox: -364 }], ['m', 'w', { ox: -122 }], ['m', 'v', { ox: 120 }], ['m', 'i', { ox: 362 }]], flow: [0, 1, 2] },

  'pg-arvore': { w: 960, h: 310, nodes: [
    { id: 's', x: 375, y: 10, w: 210, t: 'SelectStmt', s: 'a consulta inteira', k: 'hot' },
    { id: 't', x: 10, y: 120, w: 270, t: 'targetList', s: 'o que devolver' },
    { id: 'f', x: 345, y: 120, w: 270, t: 'fromClause', s: 'de onde ler' },
    { id: 'w', x: 680, y: 120, w: 270, t: 'whereClause', s: 'saldo > 60' },
    { id: 'c', x: 10, y: 240, w: 270, t: 'dono', s: 'coluna 2, do tipo text', k: 'ok' },
    { id: 'r', x: 345, y: 240, w: 270, t: 'conta', s: 'tabela 16464', k: 'ok' },
    { id: 'o', x: 680, y: 240, w: 270, t: 'int4gt', s: 'operador 521', k: 'ok' },
  ], edges: [['s', 't', { ox: -70 }], ['s', 'f'], ['s', 'w', { ox: 70 }], ['t', 'c', { cls: 'ctrl' }], ['f', 'r', { cls: 'ctrl' }], ['w', 'o', { cls: 'ctrl' }]], flow: [0, 1, 2] },

  'pg-toast': { w: 960, h: 290, nodes: [
    { id: 'l', x: 10, y: 10, w: 270, t: 'linha da nota', s: '46 bytes no total', k: 'hot' },
    { id: 'p', x: 345, y: 10, w: 270, t: 'ponteiro', s: '18 bytes: tabela e número', k: 'ctl' },
    { id: 'i', x: 680, y: 10, w: 270, t: 'índice', s: 'número e posição do pedaço' },
    { id: 'a', x: 10, y: 190, w: 212, t: 'pedaço 0', s: '1.996 bytes', k: 'ok' },
    { id: 'b', x: 252, y: 190, w: 212, t: 'pedaço 1', s: '1.996 bytes', k: 'ok' },
    { id: 'c', x: 494, y: 190, w: 212, t: 'até o 49', s: '1.996 bytes cada', k: 'dim' },
    { id: 'd', x: 736, y: 190, w: 214, t: 'pedaço 50', s: '200 bytes', k: 'ok' },
  ], edges: [['l', 'p', { side: 'right' }], ['p', 'i', { side: 'right' }], ['i', 'a', { ox: -90 }], ['i', 'b', { ox: -45 }], ['i', 'c', { ox: 0 }], ['i', 'd', { ox: 45 }]], flow: [0, 1, 2] },

  'pg-busca': { w: 960, h: 300, nodes: [
    { id: 'q', x: 10, y: 20, w: 230, t: 'página 42', s: 'de uma tabela' },
    { id: 'h', x: 365, y: 20, w: 230, t: 'tabela hash', s: 'está na memória?', k: 'check' },
    { id: 'b', x: 720, y: 20, w: 230, t: 'buffer', s: 'marca o uso e devolve', k: 'ok' },
    { id: 'v', x: 365, y: 120, w: 230, t: 'escolhe a vítima', s: 'um buffer pouco usado', k: 'ctl' },
    { id: 'g', x: 10, y: 225, w: 230, t: 'grava', s: 'só se estiver suja', k: 'bad' },
    { id: 'l', x: 365, y: 225, w: 230, t: 'lê do disco', s: '8 kB', k: 'hot' },
  ], edges: [['q', 'h', { side: 'right' }], ['h', 'b', { side: 'right', label: 'sim', lx: -34 }], ['h', 'v', { label: 'não', lx: 30, ly: 6 }], ['v', 'l'], ['v', 'g', { side: 'west' }], ['l', 'b', { side: 'right' }]], flow: [0, 1] },

  'pg-snapshots': { end: 12, tracks: [
    { name: 'sessão A', bars: [{ from: 1, to: 6, t: 'saldo vira 90', k: 'hot' }, { from: 6.1, to: 7.6, t: 'COMMIT', k: 'ok' }] },
    { name: 'Read Committed', bars: [{ from: 2.5, to: 4.5, t: 'lê 100' }, { from: 8.5, to: 10.5, t: 'lê 90', k: 'ok' }] },
    { name: 'Repeatable Read', bars: [{ from: 2.5, to: 4.5, t: 'lê 100' }, { from: 8.5, to: 10.5, t: 'lê 100' }] },
  ] },

  'pg-deadlock': { w: 960, h: 230, nodes: [
    { id: 'a', x: 10, y: 85, w: 220, t: 'processo 238', s: 'tirou 1 da conta 1', k: 'hot' },
    { id: 'u', x: 370, y: 10, w: 220, t: 'conta 1', s: 'xmax da 238', k: 'const' },
    { id: 'b', x: 730, y: 85, w: 220, t: 'processo 245', s: 'tirou 1 da conta 2', k: 'ctl' },
    { id: 'd', x: 370, y: 160, w: 220, t: 'conta 2', s: 'xmax da 245', k: 'const' },
  ], edges: [['a', 'd', { side: 'right', label: 'espera', ly: 18 }], ['d', 'b', { side: 'right' }], ['b', 'u', { side: 'west', label: 'espera', ly: -8 }], ['u', 'a', { side: 'west' }]], flow: [0, 1, 2, 3] },

  'pg-plantao': { w: 960, h: 250, nodes: [
    { id: 'a', x: 10, y: 20, w: 270, t: 'transação da Ana', s: 'conta 2 ativos' },
    { id: 'b', x: 10, y: 170, w: 270, t: 'transação da Bia', s: 'conta 2 ativos' },
    { id: 'x', x: 345, y: 20, w: 270, t: 'tira a Ana', s: 'sobra a Bia, pelo snapshot', k: 'hot' },
    { id: 'y', x: 345, y: 170, w: 270, t: 'tira a Bia', s: 'sobra a Ana, pelo snapshot', k: 'hot' },
    { id: 'z', x: 680, y: 95, w: 270, t: 'ninguém ativo', s: 'em Repeatable Read', k: 'bad' },
  ], edges: [['a', 'x', { side: 'right' }], ['b', 'y', { side: 'right' }], ['x', 'z', { side: 'right' }], ['y', 'z', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'pg-hot': { w: 960, h: 290, nodes: [
    { id: 'i', x: 10, y: 10, w: 212, t: 'índice', s: 'id 1 está em (0,1)', k: 'const' },
    ...row(110, 212, 30, [
      ['1', '(0,1)', 'n = 0, antiga', 'dim'],
      ['2', '(0,2)', 'n = 1, antiga', 'dim'],
      ['3', '(0,3)', 'n = 2, antiga', 'dim'],
      ['4', '(0,4)', 'n = 3, atual', 'ok'],
    ]),
    { id: 'n', x: 736, y: 220, w: 212, t: '(0,5)', s: 'm mudou', k: 'hot' },
    { id: 'j', x: 252, y: 220, w: 212, t: 'índice', s: 'recebe outra entrada', k: 'const' },
  ], edges: [['i', '1'], ...chain('1', '2', '3', '4'), ['4', 'n'], ['j', 'n', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'pg-commit': { w: 960, h: 320, nodes: [
    { id: 'u', x: 10, y: 20, w: 230, t: 'UPDATE', s: 'muda a página na memória', k: 'hot' },
    { id: 'b', x: 365, y: 20, w: 230, t: 'página suja', s: 'em shared buffers' },
    { id: 'd', x: 720, y: 20, w: 230, t: 'arquivo da tabela', s: 'minutos depois', k: 'dim' },
    { id: 'r', x: 10, y: 135, w: 230, t: 'registro de WAL', s: 'descreve a mudança', k: 'ctl' },
    { id: 'w', x: 365, y: 135, w: 230, t: 'WAL buffers', s: 'na memória' },
    { id: 'f', x: 720, y: 135, w: 230, t: 'arquivo de WAL', s: 'antes do COMMIT', k: 'ok' },
    { id: 'c', x: 720, y: 250, w: 230, t: 'COMMIT', s: 'responde ao cliente', k: 'ok' },
  ], edges: [['u', 'b', { side: 'right' }], ['b', 'd', { side: 'right', cls: 'ctrl' }], ['u', 'r'], ['r', 'w', { side: 'right' }], ['w', 'f', { side: 'right', label: 'fsync' }], ['f', 'c']], flow: [2, 3, 4, 5] },

  'pg-checkpoint': { end: 20, hold: { from: 4, to: 15, t: 'o que precisa ser refeito' }, tracks: [
    { name: 'WAL', bars: [{ from: 0, to: 3.9, t: 'antes', k: 'dim' }, { from: 4, to: 15, t: 'registros depois do redo point', k: 'hot' }] },
    { name: 'checkpointer', bars: [{ from: 4, to: 11, t: 'grava as páginas sujas', k: 'ctl' }, { from: 11.1, to: 12.4, k: 'ok' }] },
    { name: 'servidor', bars: [{ from: 0, to: 15, t: 'atendendo' }, { from: 15.2, to: 17.6, t: 'queda', k: 'bad' }, { from: 17.8, to: 20, t: 'redo', k: 'ok' }] },
  ] },

  'pg-replica': { w: 960, h: 310, nodes: [
    { id: 'b', x: 10, y: 10, w: 230, t: 'backend', s: 'primário: grava o WAL', k: 'hot' },
    { id: 's', x: 365, y: 10, w: 230, t: 'walsender', s: 'primário: lê e envia', k: 'ctl' },
    { id: 'r', x: 720, y: 10, w: 230, t: 'walreceiver', s: 'réplica: grava o WAL', k: 'ctl' },
    { id: 'u', x: 720, y: 130, w: 230, t: 'startup', s: 'réplica: aplica o WAL', k: 'ok' },
    { id: 'q', x: 720, y: 245, w: 230, t: 'consultas', s: 'réplica: só leitura' },
  ], edges: [['b', 's', { side: 'right' }], ['s', 'r', { side: 'right', label: 'rede' }], ['r', 'u'], ['u', 'q']], flow: [0, 1, 2, 3] },

  'pg-btree': { w: 960, h: 330, nodes: [
    { id: 'r', x: 330, y: 10, w: 300, t: 'raiz, página 412', s: '10 entradas', k: 'hot' },
    { id: 'a', x: 10, y: 125, w: 270, t: 'página 984', s: 'de 312.931 a 417.240' },
    { id: 'b', x: 345, y: 125, w: 270, t: 'página 1270', s: 'de 417.241 a 521.550', k: 'hot' },
    { id: 'c', x: 680, y: 125, w: 270, t: 'próxima página', s: 'de 521.551 em diante' },
    { id: 'x', x: 10, y: 250, w: 270, t: 'folha', s: 'até 366 chaves' },
    { id: 'y', x: 345, y: 250, w: 270, t: 'folha', s: '424.242 e o ctid', k: 'ok' },
    { id: 'z', x: 680, y: 250, w: 270, t: 'folha', s: 'até 366 chaves' },
  ], edges: [['r', 'a', { ox: -90, cls: 'ctrl' }], ['r', 'b'], ['r', 'c', { ox: 90, cls: 'ctrl' }], ['b', 'y'], ['x', 'y', { side: 'right', cls: 'ctrl' }], ['y', 'z', { side: 'right', cls: 'ctrl' }]], flow: [1, 3] },

  'pg-executor': { w: 960, h: 310, nodes: [
    { id: 'c', x: 345, y: 10, w: 270, t: 'ExecutePlan', s: 'pede uma linha por vez', k: 'ctl' },
    { id: 'j', x: 345, y: 120, w: 270, t: 'Hash Join', s: 'combina as duas', k: 'hot' },
    { id: 'p', x: 120, y: 240, w: 270, t: 'Seq Scan', s: 'lê pedido', k: 'ok' },
    { id: 'h', x: 570, y: 240, w: 270, t: 'Hash', s: 'lê cliente inteiro antes' },
  ], edges: [['c', 'j'], ['j', 'p', { ox: -60 }], ['j', 'h', { ox: 60 }]], flow: [0, 1, 2] },

  'pg-hashjoin': { w: 960, h: 290, nodes: [
    { id: 'c', x: 10, y: 10, w: 230, t: 'cliente', s: '50.000 linhas' },
    { id: 'h', x: 365, y: 10, w: 230, t: 'hash do id', s: 'primeira fase', k: 'ctl' },
    { id: 't', x: 720, y: 10, w: 230, t: 'tabela hash', s: '3 MB na memória', k: 'hot' },
    { id: 'p', x: 10, y: 190, w: 230, t: 'pedido', s: '1 milhão de linhas' },
    { id: 'g', x: 365, y: 190, w: 230, t: 'hash do cliente_id', s: 'segunda fase', k: 'ctl' },
    { id: 'r', x: 720, y: 190, w: 230, t: 'resultado', s: 'as duas linhas juntas', k: 'ok' },
  ], edges: [['c', 'h', { side: 'right' }], ['h', 't', { side: 'right' }], ['p', 'g', { side: 'right' }], ['g', 't', { side: 'right' }], ['t', 'r']], flow: [0, 1, 2, 3, 4] },

  'pg-paralelo': { w: 960, h: 330, nodes: [
    { id: 'f', x: 345, y: 10, w: 270, t: 'Finalize Aggregate', s: 'soma 3 resultados', k: 'ok' },
    { id: 'g', x: 345, y: 110, w: 270, t: 'Gather', s: 'junta o que chega', k: 'ctl' },
    { id: 'a', x: 10, y: 250, w: 270, t: 'processo 1', s: 'conta a parte dele', k: 'hot' },
    { id: 'b', x: 345, y: 250, w: 270, t: 'líder', s: 'conta a parte dele', k: 'hot' },
    { id: 'c', x: 680, y: 250, w: 270, t: 'processo 2', s: 'conta a parte dele', k: 'hot' },
  ], edges: [['f', 'g'], ['g', 'a', { ox: -80 }], ['g', 'b'], ['g', 'c', { ox: 80 }]], flow: [0, 1, 2, 3] },
};
