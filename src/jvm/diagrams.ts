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
};
