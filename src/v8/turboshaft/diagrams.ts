import type { GraphSpec } from '~/diagrams/graph';

export const TURBOSHAFT_DIAGRAMS: Record<string, GraphSpec> = {
  'ts-caminho': {w: 960, h: 315, nodes: [
    {id: 'j', x: 10, y: 20, w: 190, t: 'JavaScript', s: 'bytecode e feedback', k: 'const'},
    {id: 'w', x: 10, y: 130, w: 190, t: 'WebAssembly', s: 'módulo já tipado', k: 'const'},
    {id: 'b', x: 10, y: 240, w: 190, t: 'builtins', s: 'escritas no próprio V8', k: 'const'},
    {id: 'n', x: 275, y: 20, w: 200, t: 'sea of nodes', s: 'a metade antiga'},
    {id: 't', x: 550, y: 130, w: 190, t: 'Turboshaft', s: 'grafo em blocos', k: 'hot'},
    {id: 'i', x: 805, y: 130, w: 145, t: 'instruções', s: 'x64, arm64...', k: 'ok'},
  ], edges: [['j','n',{side:'right'}],['n','t'],['w','t',{side:'right'}],['b','t',{side:'right'}],['t','i',{side:'right'}]], flow: [0,1,4]},

  'ts-troca': {w: 960, h: 180, nodes: [
    {id: 'a', x: 10, y: 40, w: 230, t: 'grafo de entrada', s: 'só é lido', k: 'const'},
    {id: 'v', x: 365, y: 40, w: 230, t: 'GraphVisitor', s: 'uma operação por vez', k: 'hot'},
    {id: 'b', x: 720, y: 40, w: 230, t: 'grafo de saída', s: 'só cresce', k: 'ok'},
  ], edges: [['a','v',{side:'right',label:'lê'}],['v','b',{side:'right',label:'escreve'}],['b','a',{side:'back',cls:'back',label:'SwapWithCompanion',dy:80}]], flow: [0,1,2], back: [2]},

  'ts-pilha': {w: 960, h: 180, nodes: [
    {id: 'l', x: 10, y: 40, w: 205, t: 'Lowering', s: 'troca por mais simples'},
    {id: 'm', x: 258, y: 40, w: 205, t: 'MachineOpt', s: 'faz conta e simplifica'},
    {id: 'g', x: 506, y: 40, w: 205, t: 'ValueNumbering', s: 'procura repetida', k: 'check'},
    {id: 'e', x: 754, y: 40, w: 196, t: 'GraphEmitter', s: 'grava no buffer', k: 'ok'},
  ], edges: [['l','m',{side:'right'}],['m','g',{side:'right'}],['g','e',{side:'right'}],['m','l',{side:'back',cls:'back',label:'volta ao topo',dy:80}]], flow: [0,1,2], back: [3]},

  'ts-laco': {w: 960, h: 320, nodes: [
    {id: 'h', x: 10, y: 30, w: 150, t: 'B3', s: 'i < length?', k: 'check'},
    {id: 'a', x: 215, y: 30, w: 150, t: 'cópia 1', s: 'soma, i + 1', k: 'hot'},
    {id: 'b', x: 410, y: 30, w: 150, t: 'cópia 2', s: 'soma, i + 1', k: 'hot'},
    {id: 'c', x: 605, y: 30, w: 150, t: 'cópia 3', s: 'soma, i + 1', k: 'hot'},
    {id: 'd', x: 800, y: 30, w: 150, t: 'cópia 4', s: 'e interrupções', k: 'hot'},
    {id: 's', x: 410, y: 210, w: 150, t: 'saída', s: 'phi com 4 totais', k: 'ok'},
  ], edges: [['h','a',{side:'right'}],['a','b',{side:'right'}],['b','c',{side:'right'}],['c','d',{side:'right'}],['a','s'],['b','s'],['c','s'],['h','s',{ox:45}],['d','h',{side:'back',cls:'back',dy:250}]], flow: [0,1,2,3,7], back: [7]},

  'ts-alias': {w: 960, h: 240, nodes: [
    {id: 'a', x: 10, y: 20, w: 200, t: 'a', s: 'primeiro argumento', k: 'const'},
    {id: 'b', x: 10, y: 160, w: 200, t: 'b', s: 'segundo argumento', k: 'const'},
    {id: 'o', x: 400, y: 90, w: 240, t: '{ x: 1 }', s: 'um objeto ou dois?', k: 'check'},
    {id: 'r', x: 750, y: 90, w: 200, t: 'return a.x', s: 'só relendo', k: 'hot'},
  ], edges: [['a','o',{side:'right'}],['b','o',{side:'right'}],['o','r',{side:'right'}]], flow: [0,2]},

  'ts-dominio': {w: 960, h: 260, nodes: [
    {id: 'h', x: 345, y: 20, w: 270, t: 'Branch(i < length)', s: 'a pergunta é feita aqui', k: 'check'},
    {id: 't', x: 60, y: 180, w: 380, t: 'DeoptimizeIf(i < length)', s: 'aqui dentro já se sabe: verdadeiro', k: 'bad'},
    {id: 'f', x: 620, y: 180, w: 280, t: 'Return', s: 'aqui se sabe: falso', k: 'ok'},
  ], edges: [['h','t',{label:'sim'}],['h','f',{label:'não'}]], flow: [0]},

  'ts-azulejo': {w: 960, h: 225, nodes: [
    {id: 's', x: 10, y: 20, w: 190, t: 'Shift', s: 'v[i] sem a tag', k: 'const'},
    {id: 'p', x: 10, y: 150, w: 190, t: 'Phi', s: 'o total até aqui', k: 'const'},
    {id: 'o', x: 265, y: 85, w: 200, t: 'OverflowChecked', s: 'signed add', k: 'hot'},
    {id: 'r', x: 530, y: 20, w: 190, t: 'Projection 0', s: 'a soma', k: 'hot'},
    {id: 'v', x: 530, y: 150, w: 190, t: 'Projection 1', s: 'estourou?', k: 'hot'},
    {id: 'd', x: 775, y: 150, w: 175, t: 'DeoptimizeIf', s: 'Overflow', k: 'hot'},
  ], edges: [['s','o',{side:'right'}],['p','o',{side:'right'}],['o','r',{side:'right'}],['o','v',{side:'right'}],['v','d',{side:'right'}]], flow: [0,3,4]},

  'ts-turbolev': {w: 960, h: 305, nodes: [
    {id: 'b', x: 10, y: 125, w: 170, t: 'bytecode', s: 'e feedback', k: 'const'},
    {id: 'n', x: 245, y: 20, w: 200, t: 'sea of nodes', s: 'front-end do TurboFan'},
    {id: 's', x: 510, y: 20, w: 190, t: 'schedule', s: 'põe em blocos', k: 'check'},
    {id: 'm', x: 245, y: 230, w: 200, t: 'grafo do Maglev', s: 'já tem blocos', k: 'ok'},
    {id: 't', x: 765, y: 125, w: 185, t: 'Turboshaft', s: 'daqui é igual', k: 'hot'},
  ], edges: [['b','n',{side:'right'}],['n','s',{side:'right'}],['s','t'],['b','m',{side:'right',label:'turbolev'}],['m','t',{side:'right'}]], flow: [3,4]},
};
