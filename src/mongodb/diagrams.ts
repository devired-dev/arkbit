import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const MONGODB_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'mg-caminho': { w: 960, h: 215, nodes: [
    ...row(20, 164, 30, [
      ['d', 'driver', 'monta o BSON'],
      ['e', 'mongod', 'acha o comando', 'ctl'],
      ['p', 'planejador', 'escolhe o plano', 'hot'],
      ['x', 'executor', 'produz os docs', 'ok'],
      ['w', 'WiredTiger', 'lê as páginas'],
    ]),
    { id: 'c', x: 398, y: 145, w: 164, t: 'cache', s: 'planos já usados', k: 'const' },
    { id: 'f', x: 786, y: 145, w: 164, t: 'arquivos', s: 'um por coleção', k: 'const' },
  ], edges: [...chain('d', 'e', 'p', 'x', 'w'), ['p', 'c', { cls: 'ctrl' }], ['w', 'f', { cls: 'ctrl' }]], flow: [0, 1, 2, 3] },

  'mg-colecao': { w: 960, h: 200, nodes: [
    { id: 'i', x: 10, y: 10, w: 270, t: 'índice do _id', s: '_id 424 → RecordId 424', k: 'ctl' },
    { id: 'c', x: 10, y: 120, w: 270, t: 'índice de cliente', s: 'cliente 77 → RecordId 1049', k: 'ctl' },
    { id: 'r', x: 385, y: 65, w: 230, t: 'RecordId', s: 'um inteiro de 64 bits' },
    { id: 'd', x: 710, y: 65, w: 240, t: 'coleção', s: 'RecordId → documento', k: 'ok' },
  ], edges: [['i', 'r', { side: 'right' }], ['c', 'r', { side: 'right' }], ['r', 'd', { side: 'right' }]], flow: [1, 2] },

  'mg-pagina': { w: 960, h: 310, nodes: [
    { id: 'p', x: 10, y: 10, w: 270, t: 'página', s: 'a posição do documento 1', k: 'hot' },
    { id: 'v', x: 10, y: 120, w: 270, t: 'saldo 80', s: 'a atualização mais nova', k: 'ok' },
    { id: 'u', x: 345, y: 120, w: 270, t: 'saldo 90', s: 'a atualização anterior' },
    { id: 'a', x: 680, y: 120, w: 270, t: 'saldo 100', s: 'como veio do disco', k: 'dim' },
    { id: 'r', x: 10, y: 230, w: 270, t: 'reconciliação', s: 'monta uma página nova', k: 'ctl' },
    { id: 'd', x: 345, y: 230, w: 270, t: 'disco', s: 'em outro ponto do arquivo', k: 'const' },
  ], edges: [['p', 'v'], ['v', 'u', { side: 'right', cls: 'ctrl' }], ['u', 'a', { side: 'right', cls: 'ctrl' }], ['v', 'r'], ['r', 'd', { side: 'right' }]], flow: [0, 3, 4] },

  'mg-versoes': { w: 960, h: 190, nodes: [
    { id: 'c', x: 10, y: 10, w: 200, t: 'chave 1', s: 'na página', k: 'const' },
    { id: 'a', x: 260, y: 10, w: 200, t: 'saldo 70', s: 'em andamento', k: 'bad' },
    { id: 'b', x: 510, y: 10, w: 200, t: 'saldo 80', s: 'instante 1:17', k: 'ok' },
    { id: 'd', x: 760, y: 10, w: 190, t: 'saldo 90', s: 'instante 1:12', k: 'dim' },
    { id: 'l', x: 510, y: 120, w: 200, t: 'leitura', s: 'feita no instante 1:20', k: 'hot' },
  ], edges: [['c', 'a', { side: 'right' }], ['a', 'b', { side: 'right' }], ['b', 'd', { side: 'right' }], ['b', 'l']], flow: [0, 1, 3] },

  'mg-conflito': { end: 12, tracks: [
    { name: 'transação A', bars: [{ from: 1, to: 4, t: 'saldo - 10', k: 'hot' }, { from: 4.1, to: 8, t: 'trabalha' }, { from: 8.1, to: 9.8, t: 'commit', k: 'ok' }] },
    { name: 'transação B', bars: [{ from: 4.5, to: 7.2, t: 'saldo - 5', k: 'bad' }, { from: 7.3, to: 9.2, t: 'aborta', k: 'bad' }] },
    { name: 'escrita comum', bars: [{ from: 4.5, to: 9.8, t: 'tenta de novo, várias vezes' }, { from: 9.9, to: 11.8, t: 'grava', k: 'ok' }] },
  ] },

  'mg-duravel': { w: 960, h: 200, nodes: [
    { id: 'u', x: 10, y: 20, w: 230, t: 'updateOne', s: 'muda duas tabelas', k: 'hot' },
    { id: 'c', x: 365, y: 20, w: 230, t: 'coleção', s: 'só na memória' },
    { id: 'k', x: 720, y: 20, w: 230, t: 'checkpoint', s: 'a cada 60 segundos', k: 'ok' },
    { id: 'o', x: 10, y: 130, w: 230, t: 'oplog', s: 'descreve a mudança', k: 'ctl' },
    { id: 'j', x: 365, y: 130, w: 230, t: 'journal', s: 'gravado antes da resposta', k: 'ok' },
    { id: 'q', x: 720, y: 130, w: 230, t: 'resposta', s: 'com w: "majority"', k: 'hot' },
  ], edges: [['u', 'c', { side: 'right' }], ['c', 'k', { side: 'right', cls: 'ctrl' }], ['u', 'o'], ['o', 'j', { side: 'right' }], ['j', 'q', { side: 'right' }]], flow: [2, 3, 4] },

  'mg-recuperacao': { end: 12, tracks: [
    { name: 'journal', bars: [{ from: 1, to: 8, t: 'o oplog, sem falhas', k: 'hot' }] },
    { name: 'coleções', bars: [{ from: 1, to: 4, t: 'checkpoint', k: 'ok' }, { from: 4.1, to: 8, t: 'só na memória', k: 'dim' }] },
    { name: 'servidor', bars: [{ from: 1, to: 8, t: 'atendendo' }, { from: 8.1, to: 9.4, t: 'queda', k: 'bad' }, { from: 9.5, to: 11.9, t: 'refaz 17 s', k: 'ok' }] },
  ], hold: { from: 4, to: 8, t: 'refeito a partir do oplog' } },

  'mg-corrida': { end: 24, tracks: [
    { name: 'índice de cliente', bars: [{ from: 0, to: 19, t: '19 chaves, 9 resultados', k: 'hot' }, { from: 19.1, to: 21.5, t: 'fim', k: 'ok' }] },
    { name: 'índice de valor', bars: [{ from: 0, to: 20, t: '20 chaves, 0 resultados' }, { from: 20.1, to: 24, t: 'parado', k: 'dim' }] },
  ] },

  'mg-agregacao': { w: 960, h: 215, nodes: [
    ...row(10, 212, 30, [
      ['a', '$project', 'dois campos'],
      ['b', '$sort', 'por valor'],
      ['c', '$match', 'só os abertos', 'hot'],
      ['d', '$limit', '5'],
    ]),
    ...row(130, 212, 30, [
      ['m', '$match', 'usa o índice', 'hot'],
      ['p', '$project', 'dois campos'],
      ['s', '$sort + $limit', 'guarda só 5', 'ctl'],
      ['r', 'resultado', '5 documentos', 'ok'],
    ]),
  ], edges: [...chain('a', 'b', 'c', 'd'), ...chain('m', 'p', 's', 'r')], flow: [3, 4, 5] },

  'mg-oplog': { w: 960, h: 210, nodes: [
    { id: 'p', x: 10, y: 20, w: 230, t: 'primário', s: 'grava o doc e a entrada', k: 'hot' },
    { id: 'o', x: 365, y: 20, w: 230, t: 'oplog', s: 'local.oplog.rs', k: 'ctl' },
    { id: 's', x: 720, y: 20, w: 230, t: 'secundário', s: 'busca o que falta' },
    { id: 'b', x: 720, y: 130, w: 230, t: '16 threads', s: 'dividem o lote por _id', k: 'hot' },
    { id: 'd', x: 365, y: 130, w: 230, t: 'coleções', s: 'iguais às do primário', k: 'ok' },
  ], edges: [['p', 'o', { side: 'right' }], ['o', 's', { side: 'right', label: 'rede' }], ['s', 'b'], ['b', 'd', { side: 'west' }]], flow: [0, 1, 2] },

  'mg-eleicao': { end: 12, tracks: [
    { name: 'A, isolado', bars: [{ from: 0, to: 9.5, t: 'ainda se considera primário', k: 'bad' }, { from: 9.6, to: 12, t: 'secundário' }] },
    { name: 'B', bars: [{ from: 0, to: 8.5, t: 'secundário, sem notícias do A' }, { from: 8.6, to: 12, t: 'primário', k: 'ok' }] },
    { name: 'C', bars: [{ from: 0, to: 8.5, t: 'secundário, sem notícias do A' }, { from: 8.6, to: 12, t: 'segue o B' }] },
  ] },

  'mg-rollback': { w: 960, h: 290, nodes: [
    { id: 'x', x: 10, y: 110, w: 200, t: 'escrita 1', s: 'está nos três', k: 'ok' },
    { id: 'a', x: 330, y: 20, w: 270, t: 'escritas 2 e 3', s: 'só no antigo primário', k: 'bad' },
    { id: 'b', x: 330, y: 200, w: 270, t: 'escrita 9', s: 'no primário novo', k: 'hot' },
    { id: 'f', x: 700, y: 20, w: 250, t: 'arquivo', s: 'no diretório rollback', k: 'const' },
    { id: 'n', x: 700, y: 200, w: 250, t: 'os três servidores', s: 'escritas 1 e 9', k: 'ok' },
  ], edges: [['x', 'a', { side: 'right', label: 'mandato 1' }], ['x', 'b', { side: 'right', label: 'mandato 2' }], ['a', 'f', { side: 'right' }], ['b', 'n', { side: 'right' }]], flow: [1, 3] },

  'mg-stream': { w: 960, h: 100, nodes: row(20, 212, 30, [
    ['o', 'oplog', 'todas as mudanças', 'ctl'],
    ['m', 'filtro', 'só esta coleção'],
    ['t', 'evento', 'com um token', 'hot'],
    ['a', 'aplicação', 'guarda o token', 'ok'],
  ]), edges: chain('o', 'm', 't', 'a'), flow: [0, 1, 2] },

  'mg-cluster': { w: 960, h: 310, nodes: [
    { id: 'a', x: 10, y: 10, w: 230, t: 'aplicação', s: 'vê um banco só' },
    { id: 'm', x: 365, y: 10, w: 230, t: 'mongos', s: 'sabe onde está cada faixa', k: 'hot' },
    { id: 'c', x: 720, y: 10, w: 230, t: 'config servers', s: 'guardam o mapa', k: 'const' },
    { id: 'x', x: 10, y: 190, w: 270, t: 'shard 1', s: 'clientes até 4.999', k: 'ok' },
    { id: 'y', x: 345, y: 190, w: 270, t: 'shard 2', s: 'de 5.000 a 7.499' },
    { id: 'z', x: 680, y: 190, w: 270, t: 'shard 3', s: 'de 7.500 em diante' },
  ], edges: [['a', 'm', { side: 'right' }], ['m', 'c', { side: 'right', cls: 'ctrl' }], ['m', 'x', { ox: -70 }], ['m', 'y'], ['m', 'z', { ox: 70 }]], flow: [0, 2] },

  'mg-migracao': { end: 12, tracks: [
    { name: 'shard 1', bars: [{ from: 0, to: 6, t: 'envia os documentos', k: 'hot' }, { from: 6.1, to: 7.6, t: 'pausa', k: 'bad' }, { from: 9.6, to: 12, t: 'apaga a sobra', k: 'dim' }] },
    { name: 'shard 2', bars: [{ from: 0.4, to: 6.4, t: 'grava a cópia' }, { from: 7.7, to: 12, t: 'dono da faixa', k: 'ok' }] },
    { name: 'escritas', bars: [{ from: 0, to: 6, t: 'vão para o shard 1' }, { from: 6.1, to: 7.6, t: 'espera', k: 'bad' }, { from: 7.7, to: 12, t: 'vão para o shard 2', k: 'ok' }] },
  ] },
};
