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
  parsing: { at: [164, 364], group: 'front', sub: 'lê o texto', note: 'Transforma o texto do programa em árvore. Por isso o que ela mais inclui, entre as peças do motor, é a própria `ast`.' },
  ast: { at: [88, 196], group: 'front', sub: 'a árvore do programa', note: 'A árvore que o parser monta e o gerador de bytecode percorre.' },
  interpreter: { at: [444, 32], group: 'front', sub: 'Ignition e bytecode', note: 'Gera o bytecode a partir da árvore e sabe executá-lo. Quem compila depois parte do que ele deixou pronto.' },
  baseline: { at: [1100, 32], group: 'code', sub: 'Sparkplug', note: 'Traduz bytecode em código de máquina quase sem pensar, e a lista curta de dependências combina com isso.' },
  maglev: { at: [892, 380], group: 'code', sub: 'otimiza com pressa', note: 'Aproveita bastante coisa da pasta `compiler`, que é a casa do TurboFan. O caminho contrário também existe: o Turboshaft sabe ler um grafo do Maglev.' },
  compiler: { at: [744, 260], group: 'code', sub: 'TurboFan', note: 'O TurboFan e o que os outros compiladores pegam emprestado dele. O Turboshaft mora numa subpasta daqui, mas contei separado.' },
  turboshaft: { at: [584, 160], group: 'code', sub: 'back-end do TurboFan', note: 'Vive dentro de `compiler` e depende muito da pasta de fora. Aqui também aparece a ligação com o Maglev.' },
  codegen: { at: [1124, 264], group: 'code', sub: 'escreve as instruções', note: 'Os montadores de cada CPU. Todo mundo que produz código de máquina passa por esta pasta.' },
  deoptimizer: { at: [776, 540], group: 'run', sub: 'desfaz a aposta', note: 'Quando uma suposição falha, reconstrói os quadros do interpretador e a função continua de lá.' },
  execution: { at: [736, 716], group: 'run', sub: 'isolate, pilha, quadros', note: 'Guarda o Isolate, que é uma instância inteira do motor. É difícil fazer algo no V8 sem ter um em mãos.' },
  ic: { at: [1064, 456], group: 'run', sub: 'cache de propriedades', note: 'Lembra o formato dos objetos que já passaram por cada acesso, para a próxima busca ser curta.' },
  heap: { at: [180, 664], group: 'store', sub: 'memória e coletor', note: 'Aloca e coleta. Para percorrer um objeto, o coletor precisa saber como ele é por dentro, daí a ligação tão forte com `objects`.' },
  objects: { at: [588, 408], group: 'store', sub: 'como tudo é guardado', note: 'O desenho de strings, arrays, funções e mapas na memória. Quase toda peça do motor precisa dele.' },
  builtins: { at: [952, 600], group: 'run', sub: 'a biblioteca padrão', note: 'Funções como `Array.prototype.map`. Boa parte é escrita com ferramentas de `codegen`.' },
  wasm: { at: [568, 628], group: 'code', sub: 'WebAssembly', note: 'Tem compilador próprio para começar rápido, o Liftoff, e recorre à pasta `compiler` quando quer otimizar.' },
  regexp: { at: [804, 40], group: 'code', sub: 'expressões regulares', note: 'Um pequeno compilador só para padrões de texto. Usa `codegen` e quase não conversa com os outros compiladores.' },
  snapshot: { at: [348, 460], group: 'store', sub: 'o heap já pronto', note: 'Salva e recarrega um heap inicializado. Precisa conhecer os objetos que grava e o heap onde vai devolvê-los.' },
  runtime: { at: [384, 636], group: 'run', sub: 'o caminho lento', note: 'Funções em C++ que o código gerado chama quando o atalho não serve.' },
  base: { at: [300, 184], group: 'base', sub: 'a fundação', note: 'Bits, threads, vetores. Todas as outras peças usam, e ela não inclui nenhuma delas.' },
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
