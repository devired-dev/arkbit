import type { GraphSpec } from '~/diagrams/graph';

export const SIM_REGS = ['a0', 'acc', 'r0', 'r1'];
export const SIM_BC = [
  'GetNamedProperty a0, [x], [2]', 'Star r0', 'GetNamedProperty a0, [x], [2]', 'Mul r0, [1]', 'Star r0',
  'GetNamedProperty a0, [y], [5]', 'Star r1', 'GetNamedProperty a0, [y], [5]', 'Mul r1, [4]', 'Add r0, [0]', 'Return'];

export const SIM_SPEC: GraphSpec = { w: 600, h: 610, nodes: [
  { id: 'n1', x: 205, y: 10, w: 180, t: 'n1 InitialValue', s: 'p', k: 'const' },
  { id: 'n3', x: 10, y: 108, w: 180, t: 'n3 LoadTaggedField', s: 'n1.x · Smi' },
  { id: 'n6', x: 205, y: 108, w: 180, t: 'n6 LoadTaggedField', s: 'n1.y · Smi' },
  { id: 'n2', x: 400, y: 108, w: 180, t: 'n2 CheckMaps', s: 'n1 · map de Ponto', k: 'check' },
  { id: 'n4', x: 10, y: 200, w: 180, t: 'n4 UnsafeSmiUntag', s: 'n3' },
  { id: 'n7', x: 205, y: 200, w: 180, t: 'n7 UnsafeSmiUntag', s: 'n6' },
  { id: 'n5', x: 10, y: 292, w: 180, t: 'n5 Int32Multiply', s: 'n4 × n4', k: 'hot' },
  { id: 'n8', x: 205, y: 292, w: 180, t: 'n8 Int32Multiply', s: 'n7 × n7', k: 'hot' },
  { id: 'n9', x: 107, y: 384, w: 180, t: 'n9 Int32Add', s: 'n5 + n8', k: 'hot' },
  { id: 'n10', x: 107, y: 468, w: 180, t: 'n10 Int32ToNumber', s: 'n9' },
  { id: 'ret', x: 107, y: 552, w: 180, h: 44, t: 'Return(n10)', k: 'ctl' },
], edges: [
  ['n1', 'n3', { ox: -20 }], ['n1', 'n6'], ['n1', 'n2', { ox: 20 }], ['n3', 'n4'], ['n6', 'n7'],
  ['n4', 'n5', { ox: -30, ix: -30 }], ['n4', 'n5', { ox: 30, ix: 30 }], ['n7', 'n8', { ox: -30, ix: -30 }], ['n7', 'n8', { ox: 30, ix: 30 }],
  ['n5', 'n9', { ix: -40 }], ['n8', 'n9', { ix: 40 }], ['n9', 'n10'], ['n10', 'ret'],
] };

const X = ['n1', 'n2', 'n3'], XX = [...X, 'n4', 'n5'], Y = [...XX, 'n6'], YY = [...Y, 'n7', 'n8'], SUM = [...YY, 'n9'];
export const SIM_STEPS: { bc: number; fr: Record<string, string>; nodes: string[]; where: string; text: string }[] = [
  { bc: -1, fr: { a0: 'n1' }, nodes: ['n1'], where: 'Build', text: 'Antes do primeiro bytecode só existe o parâmetro. <code>p</code> está em <code>a0</code> e vira <code>n1</code>, e por enquanto pode ser qualquer coisa.' },
  { bc: 0, fr: { a0: 'n1' }, nodes: ['n1', 'n2'], where: 'VisitGetNamedProperty → TryBuildNamedAccess → BuildCheckMaps', text: 'Pelo feedback, <code>p</code> sempre foi um <code>Ponto</code>. O builder emite <code>n2 = CheckMaps(n1)</code> para garantir e anota que, daqui em diante, o map de <code>n1</code> é conhecido.' },
  { bc: 0, fr: { a0: 'n1', acc: 'n3' }, nodes: X, where: 'TryBuildPropertyLoad → BuildLoadField', text: 'Passado o check, <code>p.x</code> é só ler uma posição fixa, e isso é <code>n3</code>. Mais uma anotação: a propriedade <code>x</code> de <code>n1</code> é <code>n3</code>.' },
  { bc: 1, fr: { a0: 'n1', acc: 'n3', r0: 'n3' }, nodes: X, where: 'VisitStar', text: 'Nada novo no grafo. <code>Star r0</code> só muda o frame, e <code>r0</code> passa a apontar para <code>n3</code>.' },
  { bc: 2, fr: { a0: 'n1', acc: 'n3', r0: 'n3' }, nodes: X, where: 'TryReuseKnownPropertyLoad', text: 'O código pede <code>p.x</code> outra vez. O builder consulta as anotações, vê que é <code>n3</code> e nem mexe no grafo.' },
  { bc: 3, fr: { a0: 'n1', acc: 'n5', r0: 'n3' }, nodes: XX, where: 'VisitMul → BuildInt32BinaryOperationNode', text: 'O feedback só viu inteiros pequenos. <code>n4</code> remove a tag de <code>n3</code> sem testar, porque o tipo já é Smi, e <code>n5</code> multiplica. Se passar de 32 bits, deopt.' },
  { bc: 4, fr: { a0: 'n1', acc: 'n5', r0: 'n5' }, nodes: XX, where: 'VisitStar', text: '<code>r0</code> passa a guardar o quadrado de <code>x</code>.' },
  { bc: 5, fr: { a0: 'n1', acc: 'n6', r0: 'n5' }, nodes: Y, where: 'TryFoldCheckMaps → BuildLoadField', text: 'Cadê o check? Ler <code>p.y</code> exige o mesmo map de antes, que já foi conferido em <code>n2</code>. Entra só a leitura, <code>n6</code>.' },
  { bc: 6, fr: { a0: 'n1', acc: 'n6', r0: 'n5', r1: 'n6' }, nodes: Y, where: 'VisitStar', text: '<code>r1</code> aponta para <code>n6</code>.' },
  { bc: 7, fr: { a0: 'n1', acc: 'n6', r0: 'n5', r1: 'n6' }, nodes: Y, where: 'TryReuseKnownPropertyLoad', text: 'Com o segundo <code>p.y</code> acontece o mesmo que com o segundo <code>p.x</code>.' },
  { bc: 8, fr: { a0: 'n1', acc: 'n8', r0: 'n5', r1: 'n6' }, nodes: YY, where: 'VisitMul', text: 'Igual ao <code>x</code>: <code>n7</code> tira a tag, <code>n8</code> multiplica.' },
  { bc: 9, fr: { a0: 'n1', acc: 'n9', r0: 'n5', r1: 'n6' }, nodes: SUM, where: 'VisitAdd', text: '<code>n5</code> e <code>n8</code> já são Int32, e a soma usa os dois como estão.' },
  { bc: 10, fr: { a0: 'n1', acc: 'n9', r0: 'n5', r1: 'n6' }, nodes: [...SUM, 'n10', 'ret'], where: 'VisitReturn', text: 'Quem chamou espera um valor JavaScript, então <code>n10</code> põe a tag de volta. Conte no grafo: para quatro acessos, um check e duas leituras.' },
];
