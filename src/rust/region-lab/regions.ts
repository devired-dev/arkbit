interface Region { id: number; what: string; live: [number, number] }
export interface Program {
  tab: string;
  code: string;
  mir: string[];
  regions: Region[];
  outlives: [sup: number, sub: number, why: string][];
  write: number;
  verdict: string;
}

const START = ['StorageLive(x)', 'x = 10', 'FakeRead(x)', 'StorageLive(r)', 'r = &x', 'FakeRead(r)', 'StorageLive(s)'];
const CHAIN: Program['outlives'] = [[2, 4, 'r = &x'], [4, 5, 's = r'], [5, 3, '&*s'], [3, 6, '_5'], [6, 7, 'chamada']];
const chained = (call: number): Region[] => [
  { id: 2, what: '&x', live: [4, 4] }, { id: 4, what: 'r', live: [5, 7] }, { id: 5, what: 's', live: [8, call - 1] },
  { id: 3, what: '&*s', live: [call - 1, call - 1] }, { id: 6, what: '_5', live: [call, call] }, { id: 7, what: 'usa', live: [call, call] },
];

export const PROGRAMS: Program[] = [
  {
    tab: 'x muda antes do uso', code: 'let mut x = 10;\nlet r = &x;\nlet s = r;\nx = 11;\nusa(s);',
    mir: [...START, 's = copy r', 'FakeRead(s)', 'x = 11', 'StorageLive(_4)', 'StorageLive(_5)', '_5 = &*s', 'usa(move _5)'],
    regions: chained(13), outlives: CHAIN, write: 9,
    verdict: 'A instrução 9 escreve em x, e a região do empréstimo vai de 4 a 13. O acesso cai no meio dela, e o rustc dá o erro E0506.',
  },
  {
    tab: 'x muda depois do uso', code: 'let mut x = 10;\nlet r = &x;\nlet s = r;\nusa(s);\nx = 11;',
    mir: [...START, 's = copy r', 'FakeRead(s)', 'StorageLive(_4)', 'StorageLive(_5)', '_5 = &*s', 'usa(move _5)', 'StorageDead(_5)', 'StorageDead(_4)', 'x = 11'],
    regions: chained(12), outlives: CHAIN, write: 15,
    verdict: 'A região do empréstimo termina na chamada, na instrução 12. A escrita em x vem depois, e o programa é aceito.',
  },
  {
    tab: 's copia o número', code: 'let mut x = 10;\nlet r = &x;\nlet s = *r;\nx = 11;\nusa(s);',
    mir: [...START, 's = copy *r', 'FakeRead(s)', 'x = 11', 'StorageLive(_4)', 'StorageLive(_5)', '_5 = copy s', 'usa(move _5)'],
    regions: [{ id: 2, what: '&x', live: [4, 4] }, { id: 3, what: 'r', live: [5, 7] }], outlives: [[2, 3, 'r = &x']], write: 9,
    verdict: 'Aqui s é um número, e não uma referência. Ele não tem região e não prolonga o empréstimo, que termina na instrução 7. O programa é aceito.',
  },
];

export type Points = Map<number, Set<number>>;

export const live = (p: Program): Points =>
  new Map(p.regions.map(({ id, live: [from, to] }) => [id, new Set(Array.from({ length: to - from + 1 }, (_, i) => from + i))]));

export function solve(p: Program): Points {
  const points = live(p);
  for (let grew = true; grew;) {
    grew = false;
    for (const [sup, sub] of p.outlives) {
      const into = points.get(sup)!, size = into.size;
      points.get(sub)!.forEach((x) => into.add(x));
      grew ||= into.size > size;
    }
  }
  return points;
}

export const STEPS = ['1. Usos', '2. Restrições', '3. Resultado', '4. Conferir'];

export function note(p: Program, step: number): string {
  if (step === 0) return 'Cada região começa com os pontos em que a referência ainda será usada. A coluna &x é o empréstimo, e por enquanto só tem o ponto em que ele foi feito.';
  if (step === 1) return `Restrições encontradas: ${p.outlives.map(([a, b, why]) => `'?\u2060${a}: '?\u2060${b} (${why})`).join(', ')}. A região da esquerda precisa incluir a da direita.`;
  if (step === 2) return 'Cada região recebeu os pontos das regiões que ela precisa incluir. Os quadrados claros são os que entraram agora.';
  return p.verdict;
}
