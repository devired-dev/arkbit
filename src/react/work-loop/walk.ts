import type { GraphSpec } from '~/diagrams/graph';

export const TREE: GraphSpec = { w: 360, h: 430, nodes: [
  { id: 'root', x: 10, y: 10, w: 140, t: 'HostRoot' },
  { id: 'app', x: 10, y: 84, w: 140, t: 'App' },
  { id: 'main', x: 10, y: 158, w: 140, t: 'main' },
  { id: 'h1', x: 10, y: 232, w: 140, t: 'h1' },
  { id: 'lista', x: 200, y: 232, w: 140, t: 'Lista' },
  { id: 'ul', x: 200, y: 306, w: 140, t: 'ul' },
  { id: 'a', x: 200, y: 380, w: 60, t: 'li a' },
  { id: 'b', x: 290, y: 380, w: 60, t: 'li b' },
], edges: [
  ['root', 'app'], ['app', 'main'], ['main', 'h1'], ['h1', 'lista', { side: 'right', cls: 'ctrl' }], ['lista', 'ul'], ['ul', 'a', { ox: -40 }], ['a', 'b', { side: 'right', cls: 'ctrl' }],
] };

export interface WalkStep { at: string; fn: 'prepareFreshStack' | 'beginWork' | 'completeWork'; next: string; nodes: string[]; done: string[]; dom: string[]; text: string }

const order = ['root', 'app', 'main', 'h1', 'lista', 'ul', 'a', 'b'];
const upTo = (n: number) => order.slice(0, n);
const H1 = '<h1>Olá</h1>', A = '<li>a</li>', B = '<li>b</li>', UL = `<ul>${A}${B}</ul>`, MAIN = `<main>${H1}${UL}</main>`;

export const WALK: WalkStep[] = [
  { at: 'root', fn: 'prepareFreshStack', next: 'HostRoot', nodes: upTo(1), done: [], dom: [], text: 'Um rascunho da raiz é criado a partir da árvore atual, e <code>workInProgress</code> aponta para ele.' },
  { at: 'root', fn: 'beginWork', next: 'App', nodes: upTo(2), done: [], dom: [], text: 'O filho da raiz é o elemento que você passou para <code>render</code>. Ele ganha um fiber.' },
  { at: 'app', fn: 'beginWork', next: 'main', nodes: upTo(3), done: [], dom: [], text: 'O React chama <code>App()</code>. A função devolve um <code>main</code>, que vira o fiber seguinte.' },
  { at: 'main', fn: 'beginWork', next: 'h1', nodes: upTo(5), done: [], dom: [], text: 'Não há função para chamar. Os dois filhos estão nas props, e os dois ganham fiber agora. O próximo é o primeiro.' },
  { at: 'h1', fn: 'beginWork', next: 'null', nodes: upTo(5), done: [], dom: [], text: 'O único filho é um texto, que não vira fiber. Sem filho para visitar, a descida termina aqui.' },
  { at: 'h1', fn: 'completeWork', next: 'Lista, o irmão', nodes: upTo(5), done: ['h1'], dom: [H1], text: 'Nasce o primeiro nó do DOM, solto na memória. O <code>h1</code> tem um irmão, então é para lá que se vai.' },
  { at: 'lista', fn: 'beginWork', next: 'ul', nodes: upTo(6), done: ['h1'], dom: [H1], text: 'Só agora <code>Lista()</code> é chamada. O fiber dela existia desde que o <code>main</code> foi visitado.' },
  { at: 'ul', fn: 'beginWork', next: 'li a', nodes: upTo(8), done: ['h1'], dom: [H1], text: 'Dois filhos de novo, e dois fibers ligados por <code>sibling</code>.' },
  { at: 'a', fn: 'beginWork', next: 'null', nodes: upTo(8), done: ['h1'], dom: [H1], text: 'Outra folha com texto dentro.' },
  { at: 'a', fn: 'completeWork', next: 'li b, o irmão', nodes: upTo(8), done: ['h1', 'a'], dom: [H1, A], text: 'O primeiro <code>li</code> é criado. O <code>ul</code> ainda não existe, e ele fica esperando.' },
  { at: 'b', fn: 'beginWork', next: 'null', nodes: upTo(8), done: ['h1', 'a'], dom: [H1, A], text: 'Mesma história com o segundo item.' },
  { at: 'b', fn: 'completeWork', next: 'ul, o pai', nodes: upTo(8), done: ['h1', 'a', 'b'], dom: [H1, A, B], text: 'Não há mais irmãos. O caminho agora é para cima, por <code>return</code>.' },
  { at: 'ul', fn: 'completeWork', next: 'Lista, o pai', nodes: upTo(8), done: ['h1', 'a', 'b', 'ul'], dom: [H1, UL], text: 'O <code>ul</code> é criado e recebe os dois <code>li</code> que já estavam prontos.' },
  { at: 'lista', fn: 'completeWork', next: 'main, o pai', nodes: upTo(8), done: ['h1', 'a', 'b', 'ul', 'lista'], dom: [H1, UL], text: 'Um componente não tem nó próprio. Aqui só se juntam as marcas dos filhos.' },
  { at: 'main', fn: 'completeWork', next: 'App, o pai', nodes: upTo(8), done: ['h1', 'a', 'b', 'ul', 'lista', 'main'], dom: [MAIN], text: 'Os filhos no DOM são <code>h1</code> e <code>ul</code>. Para achar o segundo, o React atravessa <code>Lista</code>.' },
  { at: 'app', fn: 'completeWork', next: 'HostRoot, o pai', nodes: upTo(8), done: ['h1', 'a', 'b', 'ul', 'lista', 'main', 'app'], dom: [MAIN], text: 'Mais um componente, e nada para criar.' },
  { at: 'root', fn: 'completeWork', next: 'null', nodes: upTo(8), done: order, dom: [MAIN], text: '<code>workInProgress</code> vira <code>null</code> e o laço acaba. A página continua vazia. Quem põe o <code>main</code> nela é o commit.' },
];
