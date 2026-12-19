import { block, corners } from '~/diagrams/pixel';
import includes from './includes.json';

const USES: Record<string, Record<string, number>> = includes;

export const PIECES: Record<string, { sub: string; note: string }> = {
  parsing: { sub: 'lê o texto', note: 'Transforma o texto do programa em árvore. Por isso o que ela mais inclui, entre as peças do motor, é a própria `ast`.' },
  ast: { sub: 'a árvore do programa', note: 'A árvore que o parser monta e o gerador de bytecode percorre.' },
  interpreter: { sub: 'Ignition e bytecode', note: 'Gera o bytecode a partir da árvore e sabe executá-lo. Quem compila depois parte do que ele deixou pronto.' },
  baseline: { sub: 'Sparkplug', note: 'Traduz bytecode em código de máquina quase sem pensar, e a lista curta de dependências combina com isso.' },
  maglev: { sub: 'otimiza com pressa', note: 'Aproveita bastante coisa da pasta `compiler`, que é a casa do TurboFan. O caminho contrário também existe: o Turboshaft sabe ler um grafo do Maglev.' },
  compiler: { sub: 'TurboFan', note: 'O TurboFan e o que os outros compiladores pegam emprestado dele. O Turboshaft mora numa subpasta daqui, mas contei separado.' },
  turboshaft: { sub: 'back-end do TurboFan', note: 'Vive dentro de `compiler` e depende muito da pasta de fora. Aqui também aparece a ligação com o Maglev.' },
  codegen: { sub: 'escreve as instruções', note: 'Os montadores de cada CPU. Todo mundo que produz código de máquina passa por esta pasta.' },
  deoptimizer: { sub: 'desfaz a aposta', note: 'Quando uma suposição falha, reconstrói os quadros do interpretador e a função continua de lá.' },
  execution: { sub: 'isolate, pilha, quadros', note: 'Guarda o Isolate, que é uma instância inteira do motor. É difícil fazer algo no V8 sem ter um em mãos.' },
  ic: { sub: 'cache de propriedades', note: 'Lembra o formato dos objetos que já passaram por cada acesso, para a próxima busca ser curta.' },
  heap: { sub: 'memória e coletor', note: 'Aloca e coleta. Para percorrer um objeto, o coletor precisa saber como ele é por dentro, daí a faixa enorme até `objects`.' },
  objects: { sub: 'como tudo é guardado', note: 'O desenho de strings, arrays, funções e mapas na memória. Quase toda peça do motor precisa dele.' },
  builtins: { sub: 'a biblioteca padrão', note: 'Funções como `Array.prototype.map`. Boa parte é escrita com ferramentas de `codegen`.' },
  wasm: { sub: 'WebAssembly', note: 'Tem compilador próprio para começar rápido, o Liftoff, e recorre à pasta `compiler` quando quer otimizar.' },
  regexp: { sub: 'expressões regulares', note: 'Um pequeno compilador só para padrões de texto. Usa `codegen` e quase não conversa com os outros compiladores.' },
  snapshot: { sub: 'o heap já pronto', note: 'Salva e recarrega um heap inicializado. Precisa conhecer os objetos que grava e o heap onde vai devolvê-los.' },
  runtime: { sub: 'o caminho lento', note: 'Funções em C++ que o código gerado chama quando o atalho não serve.' },
  base: { sub: 'a fundação', note: 'Bits, threads, vetores. Todas as outras peças usam, e ela não inclui nenhuma delas.' },
};

export interface Link { id: string; n: number }

const sorted = (links: Link[]) => links.sort((a, b) => b.n - a.n);
export const usesOf = (id: string): Link[] => sorted(Object.entries(USES[id]).map(([to, n]) => ({ id: to, n })));
export const usersOf = (id: string): Link[] => sorted(Object.keys(USES).flatMap((from) => (USES[from][id] ? [{ id: from, n: USES[from][id] }] : [])));

const W = 962, TOP = 50, ROW = 50, NODE = 40, SIDE = 214, MID = 196, SHOWN = 8;
const H = TOP + ROW * (SHOWN + 1);
export const VIEW = `0 0 ${W} ${H}`;
const X = (W - MID) / 2, CY = TOP + (H - TOP) / 2 - 5;

function ribbon(x1: number, y1: number, x2: number, y2: number, t: number) {
  const steps = 18, w = (x2 - x1) / steps;
  const top = Array.from({ length: steps }, (_, i) => {
    const p = i / (steps - 1), y = y1 + (y2 - y1) * p * p * (3 - 2 * p);
    return { x: x1 + i * w, y: Math.round(y / 2) * 2 };
  });
  if (t < 10) {
    const r = t / 2, line = top.map((s) => `V${s.y + r}H${s.x + w}`).join('');
    return `d="M${x1},${top[0].y + r}${line}" fill="none" stroke-width="${t}"`;
  }
  const over = top.map((s) => `V${s.y}H${s.x + w}`).join('');
  const under = [...top].reverse().map((s) => `V${s.y + t}H${s.x}`).join('');
  return `d="M${x1},${top[0].y}${over}${under}Z" stroke="none"`;
}

function side(links: Link[], left: boolean, max: number, mutual: (id: string) => boolean) {
  const shown = links.slice(0, SHOWN), rest = links.slice(SHOWN);
  const rows = shown.length + (rest.length ? 1 : 0);
  const thick = (n: number) => Math.max(3, Math.round((n / max) * 18) * 2);
  const stack = shown.reduce((s, l) => s + thick(l.n) + 4, -4);
  const x = left ? 0 : W - SIDE, y0 = CY - (rows * ROW) / 2;
  let at = CY - stack / 2, ribbons = '', nodes = '';
  shown.forEach((l, i) => {
    const y = y0 + i * ROW + (ROW - NODE) / 2, t = thick(l.n), mid = y + (NODE - t) / 2;
    const d = left ? ribbon(SIDE, mid, X, at, t) : ribbon(X + MID, at, W - SIDE, mid, t);
    ribbons += `<path class="flow ${left ? 'in' : 'out'}" data-link="${l.id}" style="--i:${i}" ${d}/>`;
    at += t + 4;
    nodes += `<g class="piece ${mutual(l.id) ? 'both' : ''}" data-go="${l.id}" style="--i:${i}"><path class="body" d="${block(x, y, SIDE, NODE)}"/>${mutual(l.id) ? `<path class="frame" d="${corners(x + 1.5, y + 1.5, SIDE - 3, NODE - 3, 10)}"/>` : ''}<text class="px" x="${x + 14}" y="${y + 27}">${l.id}</text><text class="count" x="${x + SIDE - 14}" y="${y + 26}" text-anchor="end">${l.n}</text></g>`;
  });
  if (rest.length) {
    const sum = rest.reduce((s, l) => s + l.n, 0);
    nodes += `<text x="${x + 14}" y="${y0 + shown.length * ROW + 30}">e mais ${rest.length}, somando ${sum}</text>`;
  }
  if (!links.length) nodes += `<text x="${x + 14}" y="${CY + 5}">nenhuma destas peças</text>`;
  return { ribbons, nodes, stack };
}

export function draw(id: string) {
  const uses = usesOf(id), users = usersOf(id), max = Math.max(...uses.map((l) => l.n), ...users.map((l) => l.n));
  const both = (other: string) => !!USES[id][other] && !!USES[other][id];
  const a = side(users, true, max, both), b = side(uses, false, max, both);
  const h = Math.max(96, a.stack + 24, b.stack + 24), y = CY - h / 2;
  return `<text class="px head" x="0" y="22">quem usa</text><text class="px head" x="${W / 2}" y="22" text-anchor="middle">a peça</text><text class="px head" x="${W}" y="22" text-anchor="end">do que ela depende</text>
${a.ribbons}${b.ribbons}${a.nodes}${b.nodes}
<g class="core"><path class="body" d="${block(X, y, MID, h, 6)}"/><text class="px" x="${W / 2}" y="${CY - 1}" text-anchor="middle">${id}</text><text class="sub" x="${W / 2}" y="${CY + 22}" text-anchor="middle">${PIECES[id].sub}</text></g>`;
}

export const summary = (id: string) => `${id}: usada por ${usersOf(id).map((l) => l.id).join(', ') || 'nenhuma'}; depende de ${usesOf(id).map((l) => l.id).join(', ') || 'nenhuma'}.`;
