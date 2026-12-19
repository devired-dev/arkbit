import type { P } from '~/diagrams/pixel';
import includes from './includes.json';

const USES: Record<string, Record<string, number>> = includes;

export const GROUPS = {
  front: 'lê o programa',
  code: 'gera código de máquina',
  run: 'faz o programa rodar',
  store: 'guarda objetos',
  base: 'serve a todos',
};
type Group = keyof typeof GROUPS;

export const PIECES: Record<string, { at: P; group: Group; sub: string; note: string }> = {
  parsing: { at: [164, 364], group: 'front', sub: 'lê o texto', note: 'Lê o código que você escreveu e monta a árvore do programa. Por isso usa tanto a pasta `ast`, onde os pedaços dessa árvore são definidos.' },
  ast: { at: [88, 196], group: 'front', sub: 'a árvore do programa', note: 'Define a árvore que o parser monta. Depois, o gerador de bytecode percorre essa mesma árvore.' },
  interpreter: { at: [444, 32], group: 'front', sub: 'Ignition e bytecode', note: 'Aqui mora o Ignition. Ele gera o bytecode, executa, e os compiladores que vêm depois usam esse bytecode como ponto de partida.' },
  baseline: { at: [1100, 32], group: 'code', sub: 'Sparkplug', note: 'A pasta do Sparkplug. Como ele só traduz bytecode em código de máquina, sem otimizar, precisa de pouca coisa das outras pastas.' },
  maglev: { at: [892, 380], group: 'code', sub: 'compilador rápido', note: 'O Maglev aproveita muita coisa que já existia na pasta `compiler`, feita para o TurboFan. E o Turboshaft, por sua vez, sabe ler o que o Maglev produz.' },
  compiler: { at: [744, 260], group: 'code', sub: 'TurboFan', note: 'A casa do TurboFan. Os outros compiladores também pegam bastante coisa daqui. O Turboshaft fica numa subpasta, mas no grafo ele aparece separado.' },
  turboshaft: { at: [584, 160], group: 'code', sub: 'back-end do TurboFan', note: 'Fica dentro da pasta `compiler` e usa muita coisa dela, o que faz sentido, já que é a metade final do TurboFan.' },
  codegen: { at: [1124, 264], group: 'code', sub: 'escreve as instruções', note: 'É quem sabe escrever as instruções de cada tipo de processador. Todos os compiladores do V8 usam esta pasta.' },
  deoptimizer: { at: [776, 540], group: 'run', sub: 'volta ao interpretador', note: 'O código otimizado aposta que os tipos não vão mudar. Quando mudam, esta pasta remonta o estado da função para ela continuar no interpretador.' },
  execution: { at: [736, 716], group: 'run', sub: 'o que está rodando', note: 'Cuida do que está rodando: a pilha, as chamadas e o Isolate, que é como o V8 chama cada cópia independente do motor. Quase todo mundo precisa dele.' },
  ic: { at: [1064, 456], group: 'run', sub: 'cache de propriedades', note: 'Quando o código lê `p.x` várias vezes, o V8 lembra onde achou da última vez. Essa memória se chama inline cache, e fica aqui.' },
  heap: { at: [180, 664], group: 'store', sub: 'memória e coletor', note: 'Reserva memória e faz a coleta de lixo. O coletor precisa saber onde estão os ponteiros dentro de cada objeto, e por isso usa tanto a pasta `objects`.' },
  objects: { at: [588, 408], group: 'store', sub: 'como tudo é guardado', note: 'Define como strings, arrays e funções ficam na memória. Como tudo no V8 lida com objetos, quase todas as pastas dependem desta.' },
  builtins: { at: [952, 600], group: 'run', sub: 'a biblioteca padrão', note: 'As funções que já vêm com a linguagem, como `Array.prototype.map`. Muitas são montadas com as ferramentas da pasta `codegen`.' },
  wasm: { at: [568, 628], group: 'code', sub: 'WebAssembly', note: 'Tudo de WebAssembly. Tem um compilador próprio, o Liftoff, para começar rápido, e usa a pasta `compiler` na hora de otimizar.' },
  regexp: { at: [804, 40], group: 'code', sub: 'expressões regulares', note: 'Um compilador pequeno, só para expressões regulares. Ele usa `codegen` para escrever o código de máquina, mas não depende do Maglev nem do TurboFan.' },
  snapshot: { at: [348, 460], group: 'store', sub: 'a memória já pronta', note: 'Guarda uma cópia da memória já arrumada, para o V8 não precisar criar tudo de novo cada vez que abre.' },
  runtime: { at: [384, 636], group: 'run', sub: 'o caminho lento', note: 'Funções em C++ para os casos complicados. O código gerado chama uma delas quando não consegue resolver sozinho.' },
  base: { at: [300, 184], group: 'base', sub: 'o básico', note: 'Coisas básicas que qualquer programa em C++ precisa, como threads e operações com bits. Todas as outras usam, e ela não usa nenhuma.' },
};

export interface Link { id: string; n: number }

const sorted = (links: Link[]) => links.sort((a, b) => b.n - a.n);
export const usesOf = (id: string): Link[] => sorted(Object.entries(USES[id]).map(([to, n]) => ({ id: to, n })));
export const usersOf = (id: string): Link[] => sorted(Object.keys(USES).flatMap((from) => (USES[from][id] ? [{ id: from, n: USES[from][id] }] : [])));

export const VIEW = '0 0 1200 780';
const U = 4, REST = 2;
const total = (id: string) => usersOf(id).reduce((s, l) => s + l.n, 0);
const most = Math.max(...Object.keys(USES).map(total));
const radius = (id: string) => Math.max(4, Math.round((Math.sqrt(total(id) / most) * 46) / U)) * U;

function disc(x: number, y: number, r: number) {
  let d = '';
  for (let v = -r; v < r; v += U) {
    const half = Math.round(Math.sqrt(r * r - (v + U / 2) ** 2) / U) * U;
    d += `M${x - half},${y + v}h${half * 2}v${U}h${-half * 2}z`;
  }
  return d;
}

function line([x1, y1]: P, [x2, y2]: P) {
  const dx = x2 - x1, dy = y2 - y1, wide = Math.abs(dx) >= Math.abs(dy), step = 8;
  const n = Math.max(1, Math.round(Math.min(Math.abs(dx), Math.abs(dy)) / step));
  let d = `M${x1},${y1}`;
  for (let i = 1; i <= n; i++) {
    const a = Math.round(x1 + (dx * (i - 0.5)) / n), b = Math.round(y1 + (dy * (i - 0.5)) / n);
    const x = Math.round(x1 + (dx * i) / n), y = Math.round(y1 + (dy * i) / n);
    d += wide ? `H${a}V${y}` : `V${b}H${x}`;
  }
  return d + (wide ? `H${x2}` : `V${y2}`);
}

function tip([x, y]: P, angle: number, main: boolean) {
  const turn = Math.round(angle / (Math.PI / 4)), straight = turn % 2 === 0;
  const a = straight ? turn * 45 : turn * 45 - 45;
  const d = straight ? 'M-12,-10h4v4h4v4h4v4h-4v4h-4v4h-4z' : 'M2,2h-16v-4h4v-4h4v-4h4v-4h4z';
  return `<path class="tip${main ? ' main' : ''}" transform="translate(${x} ${y}) rotate(${a})" d="${d}"/>`;
}

const ids = Object.keys(PIECES);
const pairs = ids.flatMap((a, i) => ids.slice(i + 1).filter((b) => USES[a][b] || USES[b][a]).map((b): P<string> => [a, b]));
const strong = (a: string, b: string) => usesOf(a).slice(0, REST).some((l) => l.id === b);

export const EDGES = pairs.map(([a, b]) => {
  const p = PIECES[a].at, q = PIECES[b].at, go = USES[a][b] ?? 0, back = USES[b][a] ?? 0;
  const angle = Math.atan2(q[1] - p[1], q[0] - p[0]);
  const along = (c: P, r: number, s: number): P => [Math.round(c[0] + Math.cos(angle) * r * s), Math.round(c[1] + Math.sin(angle) * r * s)];
  const start = along(p, radius(a) + 8, 1), end = along(q, radius(b) + 8, -1);
  return {
    a, b, go, back,
    rest: strong(a, b) || strong(b, a),
    width: Math.max(2, Math.round((Math.max(go, back) / 398) * 8)),
    d: line(start, end),
    tips: (go ? tip(end, angle, strong(a, b)) : '') + (back ? tip(start, angle + Math.PI, strong(b, a)) : ''),
  };
}).sort((x, y) => x.width - y.width);

export const NODES = ids.map((id) => {
  const [x, y] = PIECES[id].at, r = radius(id);
  return { id, x, y, r, group: PIECES[id].group, d: disc(x, y, r) };
});
