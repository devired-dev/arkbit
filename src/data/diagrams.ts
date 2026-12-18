export type NodeSpec = { id: string; x: number; y: number; w: number; h?: number; t: string; s?: string; k?: string };
export type EdgeOpts = { side?: 'left' | 'right' | 'west' | 'back'; cls?: string; label?: string; ox?: number; ix?: number; lx?: number; ly?: number; dy?: number };
export type EdgeSpec = [string, string, EdgeOpts?];
export type GraphSpec = { w: number; h: number; nodes: NodeSpec[]; edges: EdgeSpec[]; flow?: number[]; back?: number[]; red?: boolean; order?: (string | number)[] };

export const SPECS: Record<string, GraphSpec> = {
  pipeline: {w: 960, h: 250, nodes: [
    {id: 'a', x: 10,  y: 20, w: 140, t: 'Código-fonte', s: 'texto'},
    {id: 'b', x: 172, y: 20, w: 140, t: 'Front end', s: 'parser, AST'},
    {id: 'c', x: 334, y: 20, w: 140, t: 'IR', s: 'grafo'},
    {id: 'd', x: 496, y: 20, w: 140, t: 'Otimizações', s: 'sobre a IR'},
    {id: 'e', x: 658, y: 20, w: 140, t: 'Back end', s: 'regalloc, codegen'},
    {id: 'f', x: 820, y: 20, w: 130, t: 'Máquina', s: 'x64 / arm64'},
    {id: 'A', x: 10,  y: 160, w: 140, t: 'JavaScript', k: 'dim'},
    {id: 'B', x: 172, y: 160, w: 140, t: 'Parser + Ignition', s: 'gera bytecode', k: 'dim'},
    {id: 'C', x: 334, y: 160, w: 140, t: 'Grafo Maglev', s: 'nós + blocos', k: 'hot'},
    {id: 'D', x: 496, y: 160, w: 140, t: 'Reduções', s: 'no graph builder', k: 'hot'},
    {id: 'E', x: 658, y: 160, w: 140, t: 'Regalloc', s: '+ GenerateCode', k: 'hot'},
    {id: 'F', x: 820, y: 160, w: 130, t: 'Código', s: 'instalado', k: 'dim'},
  ], edges: [
    ['a','b',{side:'right'}],['b','c',{side:'right'}],['c','d',{side:'right'}],['d','e',{side:'right'}],['e','f',{side:'right'}],
    ['A','B',{side:'right'}],['B','C',{side:'right'}],['C','D',{side:'right'}],['D','E',{side:'right'}],['E','F',{side:'right'}],
  ], flow: [0,1,2,3,4,5,6,7,8,9]},

  dataflow: {w: 760, h: 290, nodes: [
    {id: 'a', x: 120, y: 16, w: 160, t: 'a', s: 'InitialValue', k: 'const'},
    {id: 'b', x: 480, y: 16, w: 160, t: 'b', s: 'InitialValue', k: 'const'},
    {id: 's', x: 300, y: 116, w: 160, t: 'a + b', s: 'Int32Add'},
    {id: 'm', x: 300, y: 216, w: 160, t: 's * s', s: 'Int32Multiply', k: 'hot'},
  ], edges: [['a','s'],['b','s'],['s','m',{ox:-30,ix:-30}],['s','m',{ox:30,ix:30}]], flow: [0,1,2,3]},

  tiers: {w: 960, h: 250, nodes: [
    {id: 'i', x: 10,  y: 30, w: 200, t: 'Ignition', s: 'interpreta + feedback'},
    {id: 's', x: 255, y: 30, w: 200, t: 'Sparkplug', s: 'baseline'},
    {id: 'm', x: 500, y: 30, w: 200, t: 'Maglev', s: 'otimizador rápido', k: 'hot'},
    {id: 't', x: 745, y: 30, w: 205, t: 'TurboFan', s: 'otimizador completo'},
  ], edges: [
    ['i','s',{side:'right'}],['s','m',{side:'right'}],['m','t',{side:'right'}],
    ['m','i',{side:'back',cls:'back',dy:110,label:'deopt',ly:-8}],
    ['t','i',{side:'back',cls:'back',dy:150,label:'deopt',ly:18}],
  ], flow: [0,1,2], back: [3,4]},

  deopt: {w: 960, h: 210, nodes: [
    {id: 'c', x: 10,  y: 20, w: 210, t: 'código de norma2', s: 'recebe { x: 3, y: 4 }'},
    {id: 'k', x: 260, y: 20, w: 210, t: 'CheckMaps', s: 'outro map: falhou', k: 'bad'},
    {id: 'x', x: 510, y: 20, w: 200, t: 'deopt exit', s: 'kWrongMap'},
    {id: 'd', x: 750, y: 20, w: 200, t: 'Deoptimizer', s: 'lê a translation'},
    {id: 'f', x: 750, y: 150, w: 200, t: 'frame do Ignition', s: 'a0, r0, r1, acc'},
    {id: 'i', x: 510, y: 150, w: 200, t: 'Ignition continua', s: 'no mesmo bytecode', k: 'ok'},
    {id: 'b', x: 260, y: 150, w: 210, t: 'slot [2]', s: 'agora com dois maps'},
  ], edges: [
    ['c','k',{side:'right'}],['k','x',{side:'right'}],['x','d',{side:'right'}],['d','f'],['f','i',{side:'west'}],['i','b',{side:'west'}],
  ], flow: [0,1,2,3,4,5], red: true},
  transicoes: {w: 960, h: 230, nodes: [
    {id: 'o', x: 10,  y: 85, w: 200, t: 'map de {}', s: 'sem propriedades'},
    {id: 'x', x: 330, y: 20, w: 220, t: 'map { x }', s: 'x na posição 0'},
    {id: 'xy', x: 680, y: 20, w: 240, t: 'map { x, y }', s: 'a e b param aqui', k: 'ok'},
    {id: 'y', x: 330, y: 150, w: 220, t: 'map { y }', s: 'y na posição 0'},
    {id: 'yx', x: 680, y: 150, w: 240, t: 'map { y, x }', s: 'c para aqui', k: 'hot'},
  ], edges: [['o','x',{side:'right'}],['x','xy',{side:'right'}],['o','y',{side:'right'}],['y','yx',{side:'right'}]], flow: [0,1,2,3]},
  scavenger: {w: 960, h: 100, nodes: [
    {id: 'a', x: 10,  y: 20, w: 250, t: 'metade em uso', s: 'objeto recém-criado'},
    {id: 'b', x: 355, y: 20, w: 250, t: 'outra metade', s: 'sobreviveu a uma coleta', k: 'hot'},
    {id: 'c', x: 700, y: 20, w: 250, t: 'geração velha', s: 'sobreviveu a duas', k: 'ok'},
  ], edges: [['a','b',{side:'right'}],['b','c',{side:'right'}]], flow: [0,1]},
  snapshot: {w: 960, h: 230, nodes: [
    {id: 'a', x: 10,  y: 20, w: 250, t: 'mksnapshot', s: 'inicia o V8 do zero'},
    {id: 'b', x: 355, y: 20, w: 250, t: 'heap pronta', s: 'Array, Promise, JSON...'},
    {id: 'c', x: 700, y: 20, w: 250, t: 'snapshot', s: 'gravado em disco', k: 'hot'},
    {id: 'd', x: 10,  y: 150, w: 250, t: 'seu programa', s: 'nova aba ou processo'},
    {id: 'e', x: 355, y: 150, w: 250, t: 'deserializar', s: 'recria os objetos'},
    {id: 'f', x: 700, y: 150, w: 250, t: 'isolate + context', s: 'pronto para executar', k: 'ok'},
  ], edges: [['a','b',{side:'right'}],['b','c',{side:'right'}],['d','e',{side:'right'}],['e','f',{side:'right'}]], flow: [0,1,2,3]},
  kinds: {w: 960, h: 250, nodes: [
    {id: 'ps', x: 10,  y: 20, w: 230, t: 'PACKED_SMI', s: '[1, 2, 3]', k: 'hot'},
    {id: 'pd', x: 300, y: 20, w: 230, t: 'PACKED_DOUBLE', s: '[1.5, 2]'},
    {id: 'pe', x: 590, y: 20, w: 230, t: 'PACKED', s: '[1, "a", {}]', k: 'hot'},
    {id: 'hs', x: 10,  y: 140, w: 230, t: 'HOLEY_SMI', s: '[1, , 3]', k: 'dim'},
    {id: 'hd', x: 300, y: 140, w: 230, t: 'HOLEY_DOUBLE', s: '[1.5, , 2]', k: 'dim'},
    {id: 'he', x: 590, y: 140, w: 230, t: 'HOLEY', s: '["a", , {}]', k: 'dim'},
    {id: 'dc', x: 850, y: 140, w: 100, t: 'DICT', s: 'tabela hash', k: 'dim'},
  ], edges: [
    ['ps','pd',{side:'right'}],['pd','pe',{side:'right'}],
    ['hs','hd',{side:'right'}],['hd','he',{side:'right'}],['he','dc',{side:'right'}],
    ['ps','hs'],['pd','hd'],['pe','he'],
  ]},

  cfg: {w: 820, h: 400, nodes: [
    {id: 'b0', x: 260, y: 10,  w: 300, h: 62, t: 'Block 0: n1 = InitialValue(x)', s: 'BranchIfToBooleanTrue(n1)', k: 'ctl'},
    {id: 'b1', x: 40,  y: 140, w: 280, h: 62, t: 'Block 1: n2 = Constant(1)', s: 'Jump → Block 3', k: 'ctl'},
    {id: 'b2', x: 500, y: 140, w: 280, h: 62, t: 'Block 2: n3 = Constant(2)', s: 'Jump → Block 3', k: 'ctl'},
    {id: 'b3', x: 230, y: 290, w: 360, h: 62, t: 'Block 3: n4 = Phi(n2, n3)', s: 'Return(n4)', k: 'hot'},
  ], edges: [
    ['b0','b1',{cls:'ctrl',label:'verdadeiro',lx:-40}],['b0','b2',{cls:'ctrl',label:'falso',lx:30}],
    ['b1','b3',{cls:'ctrl',ix:-60}],['b2','b3',{cls:'ctrl',ix:60}],
    ['b1','b3',{ox:90,ix:-120,label:'n2',lx:-14}],['b2','b3',{ox:-90,ix:120,label:'n3',lx:14}],
  ]},

  acessos: {w: 960, h: 440, nodes: [
    {id: 'p', x: 350, y: 10, w: 240, t: 'InitialValue', s: 'p', k: 'const'},
    {id: 'ck', x: 680, y: 110, w: 260, t: 'CheckMaps', s: 'p tem o map de Ponto?', k: 'check'},
    {id: 'x', x: 20, y: 110, w: 260, t: 'LoadTaggedField', s: 'p.x · Smi'},
    {id: 'y', x: 340, y: 110, w: 260, t: 'LoadTaggedField', s: 'p.y · Smi'},
    {id: 'ux', x: 20, y: 200, w: 260, t: 'UnsafeSmiUntag', s: '→ Int32'},
    {id: 'uy', x: 340, y: 200, w: 260, t: 'UnsafeSmiUntag', s: '→ Int32'},
    {id: 'mx', x: 20, y: 290, w: 260, t: 'Int32MultiplyWithOverflow', s: 'x × x', k: 'hot'},
    {id: 'my', x: 340, y: 290, w: 260, t: 'Int32MultiplyWithOverflow', s: 'y × y', k: 'hot'},
    {id: 'add', x: 180, y: 380, w: 260, t: 'Int32AddWithOverflow', s: 'x² + y²', k: 'hot'},
  ], edges: [
    ['p','x',{ox:-30}],['p','y'],['p','ck',{ox:30}],['x','ux'],['y','uy'],
    ['ux','mx',{ox:-40,ix:-40}],['ux','mx',{ox:40,ix:40}],['uy','my',{ox:-40,ix:-40}],['uy','my',{ox:40,ix:40}],['mx','add',{ix:-50}],['my','add',{ix:50}],
  ], order: ['p',2,'ck',0,'x',3,'ux',5,6,'mx',1,'y',4,'uy',7,8,'my',9,10,'add']},
};
