import type { EdgeSpec, GraphSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const JVM_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'j-caminho': { w: 960, h: 290, nodes: [
    { id: 'j', x: 10, y: 20, w: 190, t: 'Soma.java', s: 'o que você escreve', k: 'const' },
    { id: 'c', x: 270, y: 20, w: 190, t: 'Soma.class', s: 'bytecode' },
    { id: 'v', x: 530, y: 20, w: 190, t: 'verificar', s: 'a classe é válida?', k: 'check' },
    { id: 'i', x: 10, y: 160, w: 190, t: 'interpretador', s: 'começa na hora', k: 'ctl' },
    { id: 'c1', x: 320, y: 160, w: 190, t: 'C1', s: 'compila rápido', k: 'hot' },
    { id: 'c2', x: 630, y: 160, w: 190, t: 'C2', s: 'compila melhor', k: 'ok' },
  ], edges: [['j', 'c', { side: 'right', label: 'javac' }], ['c', 'v', { side: 'right' }], ['v', 'i'], ['i', 'c1', { side: 'right', label: 'esquentou' }], ['c1', 'c2', { side: 'right', label: 'mais ainda' }], ['c2', 'i', { side: 'back', cls: 'back', label: 'palpite errado', dy: 66 }]], flow: [0, 1, 2, 3, 4], back: [5] },

  'j-carregadores': { w: 960, h: 250, nodes: [
    { id: 'a', x: 10, y: 20, w: 240, t: 'app', s: 'o seu classpath', k: 'hot' },
    { id: 'p', x: 360, y: 20, w: 240, t: 'platform', s: 'outros módulos do JDK', k: 'ctl' },
    { id: 'b', x: 710, y: 20, w: 240, t: 'bootstrap', s: 'java.lang e companhia', k: 'ok' },
    { id: 'o', x: 710, y: 160, w: 240, t: 'String', s: 'achou aqui' },
    { id: 's', x: 10, y: 160, w: 240, t: 'Soma', s: 'só o app conhece' },
  ], edges: [['a', 'p', { side: 'right', label: 'você tem?' }], ['p', 'b', { side: 'right', label: 'você tem?' }], ['b', 'o'], ['a', 's', { label: 'ninguém tinha', lx: 76 }]], flow: [0, 1, 2] },

  'j-tabela': { w: 960, h: 230, nodes: [
    { id: 'b', x: 10, y: 20, w: 200, t: '1a 05 68 04 60', s: 'bytecode de dobra' },
    { id: 't', x: 310, y: 20, w: 230, t: 'tabela[0x60]', s: 'um endereço por opcode', k: 'ctl' },
    { id: 'c', x: 660, y: 20, w: 290, t: 'código do iadd', s: 'soma os dois números', k: 'hot' },
    { id: 'n', x: 660, y: 150, w: 290, t: 'lê o próximo byte', s: 'e salta de novo', k: 'ok' },
  ], edges: [...chain('b', 't', 'c'), ['c', 'n'], ['n', 't', { side: 'west' }]], flow: [0, 1, 2, 3] },

  'j-vtable': { w: 960, h: 250, nodes: [
    { id: 'o', x: 10, y: 94, w: 170, t: 'objeto', s: 'cabeçalho e campos', k: 'ok' },
    { id: 'k', x: 260, y: 94, w: 190, t: 'Klass de Gato', s: 'o que é um Gato', k: 'ctl' },
    { id: 'h', x: 560, y: 20, w: 170, t: 'uma entrada', s: 'hashCode', k: 'dim' },
    { id: 'm', x: 560, y: 170, w: 170, t: 'outra entrada', s: 'som', k: 'hot' },
    { id: 'g', x: 790, y: 170, w: 160, t: 'Gato.som', s: 'return 2' },
    { id: 'x', x: 790, y: 20, w: 160, t: 'Object', s: 'herdado', k: 'dim' },
  ], edges: [...chain('o', 'k'), ['k', 'h', { side: 'right' }], ['k', 'm', { side: 'right' }], ['m', 'g', { side: 'right' }], ['h', 'x', { side: 'right' }]], flow: [0, 2, 3] },

  'j-niveis': { w: 960, h: 280, nodes: [
    { id: 'z', x: 10, y: 20, w: 200, t: '0', s: 'interpretador', k: 'ctl' },
    { id: 't', x: 380, y: 20, w: 200, t: '3', s: 'C1 com perfil', k: 'hot' },
    { id: 'q', x: 750, y: 20, w: 200, t: '4', s: 'C2', k: 'ok' },
    { id: 'u', x: 380, y: 160, w: 200, t: '1', s: 'C1 sem contadores' },
  ], edges: [['z', 't', { side: 'right', label: '200 chamadas' }], ['t', 'q', { side: 'right', label: '5.000' }], ['t', 'u', { label: 'método trivial', lx: 78 }], ['q', 'z', { side: 'back', cls: 'back', label: 'deopt', dy: 236 }]], flow: [0, 1, 2], back: [3] },

  'j-mul': { w: 960, h: 240, nodes: [
    { id: 'x', x: 10, y: 20, w: 120, t: 'x', s: 'parâmetro', k: 'const' },
    { id: 'm', x: 220, y: 20, w: 180, t: 'MulI', s: 'x * 2', k: 'dim' },
    { id: 'l', x: 220, y: 150, w: 180, t: 'LShiftI', s: 'x << 1', k: 'hot' },
    { id: 'a', x: 490, y: 150, w: 180, t: 'AddI', s: 'mais 1', k: 'ctl' },
    { id: 'e', x: 760, y: 150, w: 190, t: 'lea', s: 'uma instrução', k: 'ok' },
  ], edges: [['x', 'm', { side: 'right' }], ['m', 'l', { cls: 'ctrl', label: 'Ideal()', lx: 46 }], ['l', 'a', { side: 'right' }], ['a', 'e', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'j-escapa': { w: 960, h: 240, nodes: [
    { id: 'n', x: 10, y: 90, w: 210, t: 'new Ponto(a, b)', s: 'para onde ele vai?', k: 'check' },
    { id: 'f', x: 340, y: 10, w: 270, t: 'fica no método', s: 'ninguém mais vê' },
    { id: 'g', x: 340, y: 170, w: 270, t: 'sai do método', s: 'retorno, campo, outra thread' },
    { id: 'r', x: 720, y: 10, w: 230, t: 'dois registradores', s: 'sem objeto', k: 'ok' },
    { id: 'h', x: 720, y: 170, w: 230, t: 'objeto na heap', s: '24 bytes', k: 'bad' },
  ], edges: [['n', 'f', { side: 'right' }], ['n', 'g', { side: 'right' }], ['f', 'r', { side: 'right' }], ['g', 'h', { side: 'right' }]], flow: [0, 2] },

  'j-deopt': { w: 960, h: 250, nodes: [
    { id: 'c', x: 10, y: 20, w: 250, t: 'raro, versão C2', s: 'só conhece o caso comum', k: 'hot' },
    { id: 't', x: 360, y: 20, w: 250, t: 'uncommon trap', s: 'caiu no if que nunca caía', k: 'bad' },
    { id: 'u', x: 710, y: 20, w: 240, t: 'remonta o quadro', s: 'variáveis e pilha', k: 'ctl' },
    { id: 'i', x: 710, y: 160, w: 240, t: 'interpretador', s: 'continua do bci 3', k: 'ok' },
    { id: 'n', x: 360, y: 160, w: 250, t: 'compila outra vez', s: 'agora com os dois casos' },
  ], edges: [...chain('c', 't', 'u'), ['u', 'i'], ['i', 'n', { side: 'west', label: 'depois' }]], flow: [0, 1, 2], back: [0] },

  'j-safepoint': { end: 30, hold: { from: 11.4, to: 21.6, t: 'todas paradas: o GC trabalha' }, tracks: [
    { name: 'thread 1', bars: [{ from: 0, to: 9, t: 'Java', k: 'hot' }, { from: 9.2, to: 21.4, t: 'parada', k: 'dim' }, { from: 21.8, to: 30, t: 'Java', k: 'hot' }] },
    { name: 'thread 2', bars: [{ from: 0, to: 11.2, t: 'laço longo', s: 'demora a perguntar', k: 'bad' }, { from: 11.4, to: 21.4, t: 'parada', k: 'dim' }, { from: 21.8, to: 30, t: 'Java', k: 'hot' }] },
    { name: 'VM', bars: [{ from: 7.6, to: 11.2, t: 'pede' }, { from: 11.4, to: 21.4, t: 'coleta', k: 'ok' }] },
  ] },

  'j-trava': { w: 960, h: 150, nodes: [
    { id: 'l', x: 10, y: 20, w: 220, t: '...01', s: 'livre', k: 'ok' },
    { id: 'r', x: 370, y: 20, w: 220, t: '...00', s: 'presa, sem disputa', k: 'hot' },
    { id: 'm', x: 730, y: 20, w: 220, t: '...10', s: 'tem um ObjectMonitor', k: 'bad' },
  ], edges: [['l', 'r', { side: 'right', label: 'um CAS' }], ['r', 'm', { side: 'right', label: 'disputa' }], ['r', 'l', { side: 'back', dy: 60, label: 'solta' }]], flow: [0, 1] },

  'j-virtual': { end: 30, tracks: [
    { name: 'carrier 1', bars: [{ from: 0, to: 6, t: 'V1', s: 'calcula', k: 'hot' }, { from: 6.3, to: 14, t: 'V2', s: 'calcula', k: 'ok' }, { from: 14.3, to: 20, t: 'V4', k: 'ctl' }, { from: 20.3, to: 30, t: 'V3', s: 'voltou aqui', k: 'bad' }] },
    { name: 'carrier 2', bars: [{ from: 0, to: 9, t: 'V3', s: 'calcula', k: 'bad' }, { from: 9.3, to: 17, t: 'V5', k: 'ctl' }, { from: 17.3, to: 30, t: 'V1', s: 'trocou de carrier', k: 'hot' }] },
    { name: 'na heap', bars: [{ from: 6, to: 17, t: 'V1', s: 'dormindo', k: 'dim' }, { from: 17.2, to: 20.2, t: 'V3', k: 'dim' }] },
  ] },

  'j-erasure': { w: 960, h: 250, nodes: [
    { id: 'f', x: 10, y: 20, w: 250, t: 'Caixa<String>', s: 'no seu código', k: 'const' },
    { id: 'j', x: 355, y: 20, w: 250, t: 'javac', s: 'confere os tipos', k: 'check' },
    { id: 'c', x: 700, y: 20, w: 250, t: 'Caixa', s: 'guarda um Object', k: 'ctl' },
    { id: 'u', x: 700, y: 160, w: 250, t: 'checkcast', s: 'em quem chama tira()', k: 'hot' },
    { id: 'e', x: 355, y: 160, w: 250, t: 'String', s: 'ou ClassCastException', k: 'ok' },
  ], edges: [...chain('f', 'j', 'c'), ['c', 'u'], ['u', 'e', { side: 'west' }]], flow: [0, 1, 2, 3] },

  'j-resolver': { w: 960, h: 270, nodes: [
    { id: 'i', x: 10, y: 20, w: 240, t: 'invokestatic', s: 'posição no cache', k: 'hot' },
    { id: 'q', x: 360, y: 20, w: 240, t: 'já resolvido?', s: 'uma comparação', k: 'check' },
    { id: 'm', x: 710, y: 20, w: 240, t: 'Lib.dobro', s: 'executa', k: 'ok' },
    { id: 'c', x: 360, y: 170, w: 240, t: 'acha a classe', s: 'só na primeira vez', k: 'ctl' },
    { id: 'l', x: 710, y: 170, w: 240, t: 'acha o método', s: 'e anota no cache', k: 'ctl' },
  ], edges: [['i', 'q', { side: 'right' }], ['q', 'm', { side: 'right', label: 'sim' }], ['q', 'c', { label: 'não', lx: 30 }], ['c', 'l', { side: 'right' }], ['l', 'm', { side: 'back', dy: 0 }]], flow: [0, 1] },

  'j-indy': { w: 960, h: 270, nodes: [
    { id: 'i', x: 10, y: 20, w: 240, t: 'invokedynamic', s: 'no método dobra', k: 'hot' },
    { id: 'o', x: 710, y: 20, w: 240, t: 'objeto da lambda', s: 'x -> x * 2', k: 'ok' },
    { id: 'b', x: 10, y: 170, w: 240, t: 'bootstrap', s: 'LambdaMetafactory', k: 'ctl' },
    { id: 'c', x: 360, y: 170, w: 240, t: 'classe oculta', s: 'gerada na hora', k: 'ctl' },
    { id: 'p', x: 710, y: 170, w: 240, t: 'resposta', s: 'fica guardada' },
  ], edges: [['i', 'o', { side: 'right', label: 'da segunda vez em diante' }], ['i', 'b', { label: 'primeira vez', lx: 70 }], ['b', 'c', { side: 'right' }], ['c', 'p', { side: 'right' }]], flow: [0] },

  'j-unwind': { w: 960, h: 250, nodes: [
    { id: 'c', x: 10, y: 20, w: 190, t: 'c', s: 'lança o erro', k: 'bad' },
    { id: 'b', x: 260, y: 20, w: 190, t: 'b', s: 'trata só divisão', k: 'dim' },
    { id: 'a', x: 510, y: 20, w: 190, t: 'a', s: 'não tem try', k: 'dim' },
    { id: 'm', x: 760, y: 20, w: 190, t: 'main', s: 'tem um catch', k: 'check' },
    { id: 'h', x: 760, y: 160, w: 190, t: 'instrução 6', s: 'início do catch', k: 'ok' },
  ], edges: [...chain('c', 'b', 'a', 'm'), ['m', 'h', { label: 'continua', lx: 54 }]], flow: [0, 1, 2, 3] },

  'j-c1': { w: 960, h: 250, nodes: [
    { id: 'b', x: 10, y: 20, w: 240, t: 'bytecode', s: 'uma pilha', k: 'const' },
    { id: 'h', x: 360, y: 20, w: 240, t: 'HIR', s: 'blocos e operações', k: 'hot' },
    { id: 'o', x: 710, y: 20, w: 240, t: 'melhorias', s: 'poucas e rápidas' },
    { id: 'l', x: 710, y: 160, w: 240, t: 'LIR', s: 'quase código da CPU', k: 'hot' },
    { id: 'r', x: 360, y: 160, w: 240, t: 'registradores', s: 'linear scan', k: 'ctl' },
    { id: 'm', x: 10, y: 160, w: 240, t: 'código', s: 'pronto para rodar', k: 'ok' },
  ], edges: [...chain('b', 'h', 'o'), ['o', 'l'], ['l', 'r', { side: 'west' }], ['r', 'm', { side: 'west' }]], flow: [0, 1, 2, 3, 4] },

  'j-intervalos': { end: 24, tracks: [
    { name: 'registrador 1', bars: [{ from: 0, to: 7, t: 'a', k: 'hot' }, { from: 7.3, to: 15, t: 'c', k: 'ctl' }, { from: 15.3, to: 24, t: 'a', s: 'de volta', k: 'hot' }] },
    { name: 'registrador 2', bars: [{ from: 2, to: 11, t: 'b', k: 'ok' }, { from: 11.3, to: 20, t: 'd', k: 'ctl' }] },
    { name: 'memória', bars: [{ from: 7.3, to: 15, t: 'a', s: 'esperando', k: 'dim' }] },
  ] },

  'j-prepos': { w: 960, h: 220, nodes: [
    { id: 'p', x: 10, y: 20, w: 230, t: 'laço inicial', s: 'poucas voltas', k: 'check' },
    { id: 'm', x: 330, y: 20, w: 300, t: 'laço principal', s: 'várias cópias do corpo', k: 'hot' },
    { id: 'f', x: 720, y: 20, w: 230, t: 'laço final', s: 'o que sobrou', k: 'check' },
    { id: 'a', x: 10, y: 140, w: 230, t: 'com testes', k: 'dim' },
    { id: 'b', x: 330, y: 140, w: 300, t: 'sem testes', k: 'ok' },
    { id: 'c', x: 720, y: 140, w: 230, t: 'com testes', k: 'dim' },
  ], edges: [...chain('p', 'm', 'f'), ['p', 'a'], ['m', 'b'], ['f', 'c']], flow: [0, 1] },

  'j-fila': { w: 960, h: 250, nodes: [
    { id: 'g', x: 10, y: 20, w: 240, t: 'coletor', s: 'o alvo morreu', k: 'bad' },
    { id: 'l', x: 360, y: 20, w: 240, t: 'lista de pendentes', s: 'dentro da JVM', k: 'ctl' },
    { id: 'h', x: 710, y: 20, w: 240, t: 'Reference Handler', s: 'uma thread Java', k: 'hot' },
    { id: 'q', x: 710, y: 160, w: 240, t: 'ReferenceQueue', s: 'uma fila por dono', k: 'ctl' },
    { id: 'c', x: 360, y: 160, w: 240, t: 'Cleaner-0', s: 'espera na fila', k: 'hot' },
    { id: 'a', x: 10, y: 160, w: 240, t: 'a sua ação', s: 'libera o recurso', k: 'ok' },
  ], edges: [...chain('g', 'l', 'h'), ['h', 'q'], ['q', 'c', { side: 'west' }], ['c', 'a', { side: 'west' }]], flow: [0, 1, 2, 3, 4] },

  'j-antes': { w: 960, h: 250, nodes: [
    { id: 'a', x: 10, y: 20, w: 280, t: 'dados = 42', s: 'thread 1, campo comum' },
    { id: 'b', x: 370, y: 20, w: 280, t: 'pronto = true', s: 'thread 1, volatile', k: 'hot' },
    { id: 'c', x: 370, y: 160, w: 280, t: 'if (pronto)', s: 'thread 2, volatile', k: 'hot' },
    { id: 'd', x: 730, y: 160, w: 220, t: 'lê dados', s: 'thread 2 vê 42', k: 'ok' },
  ], edges: [['a', 'b', { side: 'right' }], ['b', 'c', { label: 'acontece antes', lx: 80 }], ['c', 'd', { side: 'right' }]], flow: [0, 1, 2] },

  'j-nativo': { end: 30, hold: { from: 11.4, to: 20, t: 'pausa do coletor' }, tracks: [
    { name: 'thread 1', bars: [{ from: 0, to: 11.2, t: 'Java', k: 'hot' }, { from: 11.4, to: 20, t: 'parada', k: 'dim' }, { from: 20.3, to: 30, t: 'Java', k: 'hot' }] },
    { name: 'thread 2', bars: [{ from: 0, to: 5, t: 'Java', k: 'hot' }, { from: 5.3, to: 16, t: 'função em C', s: 'ninguém a interrompe', k: 'ok' }, { from: 16.3, to: 20, t: 'espera', k: 'dim' }, { from: 20.3, to: 30, t: 'Java', k: 'hot' }] },
    { name: 'GC', bars: [{ from: 11.4, to: 20, t: 'coleta', k: 'ctl' }] },
  ] },

  'j-partida': { end: 112, ticks: 20, tracks: [
    { name: 'sem arquivo', bars: [{ from: 0, to: 108, t: '108', k: 'bad' }] },
    { name: 'CDS padrão', bars: [{ from: 0, to: 59, t: '59', k: 'ctl' }] },
    { name: 'AppCDS', bars: [{ from: 0, to: 51, t: '51', k: 'hot' }] },
    { name: 'cache AOT', bars: [{ from: 0, to: 40, t: '40', k: 'ok' }] },
  ] },

  'j-jcmd': { w: 960, h: 250, nodes: [
    { id: 'j', x: 10, y: 20, w: 240, t: 'jcmd', s: 'outro processo', k: 'const' },
    { id: 'a', x: 360, y: 20, w: 240, t: 'arquivo e sinal', s: 'só na primeira vez', k: 'check' },
    { id: 's', x: 710, y: 20, w: 240, t: 'a JVM abre', s: 'um socket em /tmp', k: 'ctl' },
    { id: 'l', x: 710, y: 160, w: 240, t: 'Attach Listener', s: 'thread que atende', k: 'hot' },
    { id: 'r', x: 360, y: 160, w: 240, t: 'resposta', s: 'texto no terminal', k: 'ok' },
  ], edges: [...chain('j', 'a', 's'), ['s', 'l'], ['l', 'r', { side: 'west' }]], flow: [0, 1, 2, 3] },
};
