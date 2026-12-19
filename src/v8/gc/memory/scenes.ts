export interface Region { name: string; x: number; y: number; cols: number; rows: number; w: number; h: number }
export interface MemoryFrame { tab: string; note: string; cells: string[]; names?: string[]; top?: number }
export interface MemoryScene { h: number; regions: Region[]; frames: MemoryFrame[]; legend: [string, string][]; limit?: number }

const sparse = (n: number, count: number, seed: number) => {
  const on = new Set<number>();
  for (let v = seed; on.size < count; v = (v * 73 + 41) % 1009) on.add(v % n);
  return on;
};
const fill = (n: number, at: (i: number) => string) => Array.from({ length: n }, (_, i) => at(i)).join('');
const N = 112, none = '.'.repeat(N), gone = ' '.repeat(N);
const pile = (n: number, c: string, rest = '.') => fill(N, (i) => (i < n ? c : rest));

const p1 = sparse(N, 9, 5), p2 = sparse(N, 13, 29), p3 = sparse(N, 10, 77);
const young = sparse(N, 16, 11), later = sparse(N - 16, 10, 31), still = sparse(16, 10, 3);
const four = (x: string[]): Region[] => x.map((name, i) => ({ name, x: i * 245, y: 34, cols: 14, rows: 8, w: 14, h: 13 }));
const three = (x: string[]): Region[] => x.map((name, i) => ({ name, x: i * 334, y: 34, cols: 14, rows: 8, w: 18.6, h: 14 }));

const runs = [[7, '#'], [2, 'x'], [5, '#'], [12, 'x'], [4, '#'], [1, 'x'], [9, '#'], [3, 'x'], [6, '#'], [26, 'x'], [8, '#'], [2, 'x'], [11, '#'], [7, 'x'], [3, '#'], [1, 'x'], [10, '#'], [14, 'x'], [5, '#'], [3, 'x'], [12, '#'], [31, 'x'], [6, '#'], [2, 'x'], [9, '#'], [8, 'x'], [13, '#']] as const;
const page = (hole: (n: number) => string) => runs.map(([n, c]) => (c === '#' ? '#' : hole(n)).repeat(n)).join('');

const strip = (objects: number) => fill(64, (i) => (i >= objects * 5 ? '.' : Math.floor(i / 5) === objects - 1 ? '*' : Math.floor(i / 5) % 2 ? '=' : '#'));

export const MEMORY: Record<string, MemoryScene> = {
  scavenger: {
    h: 160, regions: three(['metade A', 'metade B', 'geração velha']),
    legend: [['#', 'vivo'], ['x', 'morto'], ['*', 'acabou de chegar'], ['.', 'livre']],
    frames: [
      { tab: 'A enche', cells: [fill(N, (i) => (young.has(i) ? '#' : 'x')), none, pile(30, '#')], note: 'Tudo que o programa cria vai para a metade A. Quando ela enche, quase ninguém ali ainda está em uso.' },
      { tab: 'Primeira coleta', cells: [none, pile(16, '*'), pile(30, '#')], note: 'Os 16 vivos mudam para B, encostados um no outro. A inteira fica livre de uma vez.' },
      { tab: 'B enche', cells: [none, fill(N, (i) => (i < 16 ? (still.has(i) ? '#' : 'x') : later.has(i - 16) ? '#' : 'x')), pile(30, '#')], note: 'Agora os objetos novos entram em B, depois dos sobreviventes. Alguns daqueles 16 já morreram.' },
      { tab: 'Segunda coleta', cells: [pile(10, '*'), none, fill(N, (i) => (i < 30 ? '#' : i < 40 ? '*' : '.'))], note: 'Quem sobreviveu às duas coletas vai para a geração velha. Quem só passou por esta volta para A.' },
    ],
  },
  compactar: {
    h: 146, regions: four(['página 1', 'página 2', 'página 3', 'página nova']),
    legend: [['#', 'vivo'], ['x', 'morto'], ['*', 'copiado'], ['~', 'bilhete com o endereço novo'], ['.', 'livre']],
    frames: [
      { tab: 'Marcado', cells: [fill(N, (i) => (p1.has(i) ? '#' : 'x')), fill(N, (i) => (p2.has(i) ? '#' : 'x')), fill(N, (i) => (p3.has(i) ? 'x' : '#')), gone], note: 'Há 22 objetos espalhados nas páginas 1 e 2, que ocupam 512 KB por causa deles. A página 3 está cheia e não vale o esforço.' },
      { tab: 'Copiar', cells: [fill(N, (i) => (p1.has(i) ? '~' : '.')), fill(N, (i) => (p2.has(i) ? '~' : '.')), fill(N, (i) => (p3.has(i) ? '.' : '#')), pile(22, '*')], note: 'Os 22 vão para uma página só. No endereço antigo de cada um fica o novo, para quem ainda aponta para lá.' },
      { tab: 'Devolver', cells: [gone, gone, fill(N, (i) => (p3.has(i) ? '.' : '#')), pile(22, '#')], note: 'Corrigidos os ponteiros, as páginas 1 e 2 estão vazias e podem voltar ao sistema operacional.' },
    ],
  },
  buracos: {
    h: 118, regions: [{ name: 'uma página da geração velha', x: 0, y: 34, cols: 44, rows: 5, w: 19.7, h: 14 }],
    legend: [['#', 'vivo'], ['x', 'morto'], ['a', 'buraco pequeno'], ['b', 'médio'], ['c', 'grande']],
    frames: [
      { tab: 'Marcada', cells: [page(() => 'x')], note: 'A marcação já disse quem está vivo. O resto da página é lixo, em pedaços de tamanhos diferentes.' },
      { tab: 'Varrida', cells: [page(() => '.')], note: 'Mortos vizinhos viram um buraco só. O sweeper não precisa saber quantos objetos havia em cada um.' },
      { tab: 'Nas listas', cells: [page((n) => (n < 4 ? 'a' : n < 15 ? 'b' : 'c'))], note: 'Cada buraco entra na lista da sua faixa de tamanho. Um pedido grande vai direto aos claros, sem passar pelos pequenos.' },
    ],
  },
  lab: {
    h: 138, limit: 64, regions: [{ name: 'o bloco atual, uma palavra de 8 bytes por quadrado', x: 0, y: 34, cols: 64, rows: 1, w: 13, h: 46 }],
    legend: [['#', 'já alocado'], ['*', 'o objeto da vez'], ['.', 'livre']],
    frames: [
      { tab: '1 objeto', cells: [strip(1)], top: 5, note: '40 bytes são cinco palavras. O objeto começa onde top estava, e top avança cinco posições.' },
      { tab: 'mais um', cells: [strip(2)], top: 10, note: 'De novo, uma comparação e uma soma. O segundo objeto encosta no primeiro.' },
      { tab: '12 objetos', cells: [strip(12)], top: 60, note: 'Sobraram quatro palavras antes de limit.' },
      { tab: 'não cabe', cells: [strip(12).replaceAll('*', '=')], top: 60, note: 'O próximo precisa de cinco. top + 40 passa de limit, e o V8 vai pelo caminho lento atrás de outro bloco.' },
    ],
  },
};
