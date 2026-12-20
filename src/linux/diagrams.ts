import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const LINUX_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'lx-caminho': { w: 960, h: 250, nodes: [
    ...row(10, 164, 30, [
      ['m', 'malloc', 'no programa'],
      ['p', 'mmap, brk', 'pede endereços'],
      ['v', 'VMA', 'só o registro', 'ctl'],
      ['f', 'page fault', 'no primeiro uso', 'hot'],
      ['b', 'buddy', 'entrega páginas', 'ok'],
    ]),
    { id: 'k', x: 10, y: 170, w: 164, t: 'kmalloc', s: 'no kernel' },
    { id: 's', x: 592, y: 170, w: 164, t: 'SLUB', s: 'divide as páginas', k: 'hot' },
    { id: 'r', x: 786, y: 170, w: 164, t: 'RAM', s: 'páginas de 4 kB', k: 'const' },
  ], edges: [...chain('m', 'p', 'v', 'f', 'b'), ['k', 's', { side: 'right' }], ['s', 'b', { side: 'right' }], ['b', 'r', { cls: 'ctrl' }]], flow: [0, 1, 2, 3, 5, 6] },

  'lx-walk': { w: 960, h: 250, nodes: [
    ...row(10, 164, 30, [
      ['c', 'CR3', 'a primeira tabela', 'const'],
      ['g', 'PGD', 'entrada 254'],
      ['u', 'PUD', 'entrada 410'],
      ['m', 'PMD', 'entrada 424'],
      ['t', 'PTE', 'entrada 331', 'hot'],
    ]),
    { id: 'o', x: 398, y: 170, w: 164, t: 'posição 123', s: 'vem do endereço', k: 'ctl' },
    { id: 'p', x: 786, y: 170, w: 164, t: 'página 3c57', s: 'byte 123', k: 'ok' },
  ], edges: [...chain('c', 'g', 'u', 'm', 't'), ['t', 'p'], ['o', 'p', { side: 'right', cls: 'ctrl' }]], flow: [0, 1, 2, 3, 4] },

  'lx-tlb': { w: 960, h: 210, nodes: [
    { id: 'a', x: 10, y: 10, w: 230, t: 'endereço', s: 'usado pelo programa' },
    { id: 't', x: 365, y: 10, w: 230, t: 'TLB', s: 'traduções recentes', k: 'check' },
    { id: 'd', x: 720, y: 10, w: 230, t: 'dado', s: 'no cache ou na RAM', k: 'ok' },
    { id: 'w', x: 365, y: 140, w: 230, t: 'tabelas', s: 'até quatro leituras', k: 'hot' },
  ], edges: [['a', 't', { side: 'right' }], ['t', 'd', { side: 'right', label: 'tem', lx: -36 }], ['t', 'w', { label: 'não tem', lx: 44 }], ['w', 'd', { side: 'right', label: 'guarda e segue', ly: -12 }]], flow: [0, 1] },

  'lx-falta': { w: 960, h: 340, nodes: [
    { id: 'e', x: 355, y: 10, w: 250, t: 'a entrada', s: 'no último nível das tabelas', k: 'check' },
    ...row(120, 298, 23, [
      ['v', 'vazia', 'nunca foi usada'],
      ['n', 'ausente', 'mas com um valor gravado'],
      ['p', 'presente', 'sem permissão de escrita'],
    ]),
    { id: 'z', x: 10, y: 260, w: 140, t: 'zeros', s: 'região anônima', k: 'ok' },
    { id: 'a', x: 168, y: 260, w: 140, t: 'arquivo', s: 'do page cache', k: 'ok' },
    { id: 's', x: 331, y: 260, w: 298, t: 'lê do swap', s: 'na posição anotada', k: 'hot' },
    { id: 'c', x: 652, y: 260, w: 298, t: 'copia ou libera', s: 'copy-on-write', k: 'ctl' },
  ], edges: [['e', 'v', { ox: -80 }], ['e', 'n'], ['e', 'p', { ox: 80 }], ['v', 'z', { ox: -79 }], ['v', 'a', { ox: 79 }], ['n', 's'], ['p', 'c']], flow: [0, 1, 2] },

  'lx-nos': { w: 960, h: 210, nodes: [
    { id: 'a', x: 10, y: 10, w: 300, t: 'CPU 0', s: 'nó 0', k: 'hot' },
    { id: 'b', x: 650, y: 10, w: 300, t: 'CPU 1', s: 'nó 1' },
    { id: 'm', x: 10, y: 140, w: 300, t: 'memória do nó 0', s: 'acesso direto', k: 'ok' },
    { id: 'n', x: 650, y: 140, w: 300, t: 'memória do nó 1', s: 'mais demorada para a CPU 0', k: 'ctl' },
  ], edges: [['a', 'm', { label: 'perto', lx: 36 }], ['a', 'b', { side: 'right', label: 'conexão entre eles' }], ['b', 'n']], flow: [0, 1, 2] },

  'lx-pcp': { w: 960, h: 230, nodes: [
    ...row(10, 298, 23, [
      ['a', 'CPU 0', 'pede e devolve', 'hot'],
      ['l', 'lista da CPU 0', 'páginas prontas', 'ok'],
      ['b', 'buddy', 'uma trava por zona', 'ctl'],
    ]),
    { id: 'c', x: 10, y: 150, w: 298, t: 'CPU 1', s: 'pede e devolve', k: 'hot' },
    { id: 'm', x: 331, y: 150, w: 298, t: 'lista da CPU 1', s: 'páginas prontas', k: 'ok' },
  ], edges: [['a', 'l', { side: 'right' }], ['c', 'm', { side: 'right' }], ['l', 'b', { side: 'right', cls: 'ctrl' }], ['m', 'b', { side: 'right', cls: 'ctrl' }]], flow: [0, 1] },

  'lx-pedido': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['r', 'tira da lista', 'se ficar acima do low', 'ok'],
      ['k', 'acorda a kswapd', 'e aceita ir até o min'],
      ['d', 'recupera', 'a thread fica esperando', 'ctl'],
      ['c', 'compacta', 'se precisar de um bloco', 'ctl'],
    ]),
    { id: 'n', x: 252, y: 140, w: 212, t: 'retorna NULL', s: 'se não puder esperar', k: 'bad' },
    { id: 'o', x: 736, y: 140, w: 212, t: 'OOM killer', s: 'encerra um processo', k: 'bad' },
  ], edges: [...chain('r', 'k', 'd', 'c'), ['k', 'n', { cls: 'ctrl' }], ['c', 'o']], flow: [0, 1, 2, 4] },

  'lx-sheaves': { w: 960, h: 210, nodes: [
    ...row(10, 164, 30, [
      ['m', 'principal', '60 ponteiros', 'hot'],
      ['s', 'reserva', 'cheio ou vazio', 'hot'],
      ['b', 'barn', 'até 10 cheios'],
      ['p', 'parciais', 'slabs com espaço', 'ctl'],
      ['g', 'buddy', 'páginas novas', 'ctl'],
    ]),
    { id: 'c', x: 10, y: 145, w: 358, t: 'uma CPU', s: 'sem disputa com as outras', k: 'const' },
    { id: 'n', x: 398, y: 145, w: 358, t: 'todas as CPUs de um nó', s: 'com uma trava', k: 'const' },
    { id: 'z', x: 786, y: 145, w: 164, t: 'a zona', s: 'com outra trava', k: 'const' },
  ], edges: chain('m', 's', 'b', 'p', 'g'), flow: [0, 1, 2, 3] },

  'lx-estados': { w: 960, h: 200, nodes: row(10, 212, 30, [
    ['b', 'no buddy', 'só páginas livres', 'const'],
    ['v', 'vazio', 'nenhum em uso'],
    ['p', 'parcial', 'na lista do nó', 'hot'],
    ['c', 'cheio', 'em nenhuma lista', 'ok'],
  ]), edges: [...chain('b', 'v', 'p', 'c'), ['c', 'p', { side: 'back', cls: 'back', dy: 70 }], ['p', 'v', { side: 'back', cls: 'back', dy: 70 }], ['v', 'b', { side: 'back', cls: 'back', dy: 70 }]], flow: [0, 1, 2], back: [3, 4, 5] },

  'lx-familias': { w: 960, h: 300, nodes: [
    { id: 'k', x: 375, y: 10, w: 210, t: 'kmalloc', s: 'com as opções do pedido', k: 'hot' },
    ...row(120, 212, 30, [
      ['d', 'dma-kmalloc', '__GFP_DMA'],
      ['r', 'kmalloc-rcl', '__GFP_RECLAIMABLE'],
      ['c', 'kmalloc-cg', '__GFP_ACCOUNT'],
      ['n', 'sorteio', 'nenhuma delas', 'ctl'],
    ]),
    { id: 'z', x: 494, y: 230, w: 212, t: 'kmalloc', s: 'uma das 16', k: 'ok' },
    { id: 'p', x: 736, y: 230, w: 212, t: 'kmalloc-part', s: 'as outras 15', k: 'ok' },
  ], edges: [['k', 'd', { ox: -75 }], ['k', 'r', { ox: -25 }], ['k', 'c', { ox: 25 }], ['k', 'n', { ox: 75 }], ['n', 'z', { ox: -70 }], ['n', 'p', { ox: 30, ix: 30 }]], flow: [3, 4, 5] },

  'lx-uaf': { w: 960, h: 90, nodes: row(10, 212, 30, [
    ['a', '1. devolve', 'o objeto volta ao cache'],
    ['b', '2. sobra', 'um ponteiro ainda aponta', 'ctl'],
    ['c', '3. ocupa', 'com dados do invasor', 'hot'],
    ['d', '4. usa', 'lê os dados trocados', 'bad'],
  ]), edges: chain('a', 'b', 'c', 'd'), flow: [0, 1, 2] },

  'lx-rcu': { end: 14, hold: { from: 4, to: 9, t: 'período de graça' }, tracks: [
    { name: 'escritor', bars: [{ from: 2, to: 4, t: 'remove', k: 'hot' }, { from: 9.2, to: 12, t: 'reaproveita', k: 'ok' }] },
    { name: 'leitor 1', bars: [{ from: 1, to: 8.8, t: 'pode ter o objeto', k: 'ctl' }] },
    { name: 'leitor 2', bars: [{ from: 6, to: 11.5, t: 'não o encontra mais' }] },
  ] },

  'lx-leitura': { w: 960, h: 210, nodes: [
    { id: 'p', x: 10, y: 10, w: 230, t: 'leitura', s: 'read ou page fault' },
    { id: 'c', x: 365, y: 10, w: 230, t: 'page cache', s: 'a página está aqui?', k: 'check' },
    { id: 'u', x: 720, y: 10, w: 230, t: 'programa', s: 'recebe os dados', k: 'ok' },
    { id: 'd', x: 365, y: 140, w: 230, t: 'disco', s: 'a página e as próximas', k: 'hot' },
  ], edges: [['p', 'c', { side: 'right' }], ['c', 'u', { side: 'right', label: 'sim', lx: -36 }], ['c', 'd', { label: 'não', lx: 28 }], ['d', 'u', { side: 'right', label: 'dezenas de µs', ly: -12 }]], flow: [0, 1] },

  'lx-readahead': { end: 16, tracks: [
    { name: 'programa', bars: [{ from: 0, to: 1.8, t: 'espera', k: 'bad' }, { from: 2, to: 4.8, t: 'lê 1' }, { from: 5, to: 9.3, t: 'lê 2' }, { from: 9.5, to: 15.5, t: 'lê 3' }] },
    { name: 'disco', bars: [{ from: 0, to: 1.8, t: 'busca 1', k: 'hot' }, { from: 2.6, to: 4.6, t: 'busca 2', k: 'hot' }, { from: 6, to: 9, t: 'busca 3', k: 'hot' }, { from: 11, to: 15, t: 'busca 4', k: 'hot' }] },
  ] },

  'lx-pressao': { end: 16, tracks: [
    { name: 'livre', bars: [{ from: 0, to: 3, t: 'sobra', k: 'ok' }, { from: 3.1, to: 7, t: 'abaixo do low' }, { from: 7.1, to: 10, t: 'no min', k: 'bad' }, { from: 10.1, to: 13, t: 'subindo' }, { from: 13.1, to: 16, t: 'high', k: 'ok' }] },
    { name: 'kswapd', bars: [{ from: 3.1, to: 13, t: 'recupera em segundo plano', k: 'hot' }] },
    { name: 'programa', bars: [{ from: 0, to: 7, t: 'pede memória' }, { from: 7.1, to: 10, t: 'ajuda', k: 'bad' }, { from: 10.1, to: 16, t: 'pede memória' }] },
  ] },

  'lx-destino': { w: 960, h: 220, nodes: [
    ...row(10, 212, 30, [
      ['u', 'usada há pouco?', 'confere os bits', 'check'],
      ['a', 'anônima?', 'ou de um arquivo', 'check'],
      ['t', 'nas tabelas?', 'retira a tradução', 'check'],
      ['d', 'alterada?', 'diferente do disco', 'check'],
    ]),
    ...row(140, 212, 30, [
      ['n', 'fica', 'em uma geração nova', 'ok'],
      ['s', 'reserva no swap', 'uma posição', 'ctl'],
    ]),
    { id: 'g', x: 494, y: 140, w: 212, t: 'grava antes', s: 'no swap ou no arquivo', k: 'hot' },
    { id: 'b', x: 736, y: 140, w: 212, t: 'buddy', s: 'página livre', k: 'ok' },
  ], edges: [...chain('u', 'a', 't', 'd'), ['u', 'n', { label: 'sim', lx: 26 }], ['a', 's', { label: 'sim', lx: 26 }], ['d', 'g', { ox: -60, label: 'sim', ly: -13 }], ['d', 'b', { ox: 50, ix: 50, label: 'não', lx: 26 }], ['g', 'b', { side: 'right', cls: 'ctrl' }]], flow: [0, 1, 2, 6] },

  'lx-rmap': { w: 960, h: 250, nodes: [
    { id: 'p', x: 10, y: 97, w: 180, t: 'página física', s: 'mapping e index', k: 'hot' },
    { id: 'a', x: 264, y: 20, w: 190, t: 'anon_vma', s: 'se for anônima', k: 'ctl' },
    { id: 'f', x: 264, y: 174, w: 190, t: 'address_space', s: 'se for de arquivo', k: 'ctl' },
    { id: 'v', x: 528, y: 97, w: 170, t: 'VMAs', s: 'que podem tê-la' },
    { id: 't', x: 772, y: 97, w: 178, t: 'entradas', s: 'uma por processo', k: 'ok' },
  ], edges: [['p', 'a', { side: 'right' }], ['p', 'f', { side: 'right' }], ['a', 'v', { side: 'right' }], ['f', 'v', { side: 'right' }], ['v', 't', { side: 'right' }]], flow: [0, 1, 2, 3, 4] },

  'lx-swap': { w: 960, h: 240, nodes: [
    ...row(10, 164, 30, [
      ['r', 'na RAM', 'na página 3c57', 'ok'],
      ['e', 'escolhida', 'sem uso há tempo', 'ctl'],
      ['g', 'gravada', 'em uma posição livre', 'hot'],
      ['s', 'no swap', 'na posição 3.609', 'const'],
      ['f', 'page fault', 'no próximo uso', 'bad'],
    ]),
    { id: 'n', x: 398, y: 160, w: 164, t: 'lida', s: 'em outra página', k: 'hot' },
  ], edges: [...chain('r', 'e', 'g', 's', 'f'), ['f', 'n', { label: 'lê a posição da entrada' , ly: -14 }], ['n', 'r', { side: 'back', cls: 'back', dy: 10 }]], flow: [0, 1, 2, 3, 4], back: [5] },

  'lx-shrinker': { w: 960, h: 210, nodes: [
    { id: 'r', x: 10, y: 10, w: 230, t: 'recuperação', s: 'com uma prioridade', k: 'hot' },
    { id: 'c', x: 365, y: 10, w: 230, t: 'count_objects', s: 'quantos dá para liberar?', k: 'ctl' },
    { id: 's', x: 720, y: 10, w: 230, t: 'scan_objects', s: 'libera um lote', k: 'ctl' },
    { id: 'o', x: 365, y: 140, w: 230, t: 'SLUB', s: 'recebe os objetos' },
    { id: 'b', x: 10, y: 140, w: 230, t: 'buddy', s: 'só se um slab esvaziar', k: 'ok' },
  ], edges: [['r', 'c', { side: 'right' }], ['c', 's', { side: 'right', label: 'calcula' }], ['s', 'o'], ['o', 'b', { side: 'west', cls: 'ctrl' }]], flow: [0, 1, 2] },

  'lx-oom': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['f', 'nada a recuperar', 'após 16 tentativas', 'bad'],
      ['p', 'pontua', 'RAM, swap e tabelas', 'ctl'],
      ['k', 'SIGKILL', 'para a maior pontuação', 'hot'],
      ['t', 'termina', 'e devolve a memória', 'ok'],
    ]),
    { id: 'r', x: 494, y: 140, w: 212, t: 'oom_reaper', s: 'se o processo demorar', k: 'ctl' },
    { id: 'b', x: 736, y: 140, w: 212, t: 'páginas livres', s: 'os outros continuam', k: 'ok' },
  ], edges: [...chain('f', 'p', 'k', 't'), ['k', 'r', { cls: 'ctrl' }], ['r', 'b', { side: 'right', cls: 'ctrl' }], ['t', 'b']], flow: [0, 1, 2, 5] },
};
