export interface Doc { situacao: string; criado: number; valor: number }
export type Field = 'situacao' | 'criado' | 'valor';
export type Seen = 'skipped' | 'miss' | 'hit';
export interface Result { keys: Doc[]; seen: Seen[]; examined: number; fetched: number; returned: number; sort: boolean }
export const FILTER = { situacao: 'aberto', valor: 50000 };
export const ORDERS: Field[][] = [
  ['situacao', 'criado', 'valor'], ['situacao', 'valor', 'criado'], ['criado', 'situacao', 'valor'],
  ['criado', 'valor', 'situacao'], ['valor', 'situacao', 'criado'], ['valor', 'criado', 'situacao'],
];

const place = (f: Field, d: Doc) => f === 'situacao' ? (d.situacao === FILTER.situacao ? 0 : d.situacao < FILTER.situacao ? -1 : 1)
  : f === 'valor' ? (d.valor > FILTER.valor ? 0 : -1) : 0;
export const matches = (d: Doc) => place('situacao', d) === 0 && place('valor', d) === 0;
const byFields = (order: Field[]) => (a: Doc, b: Doc) => {
  for (const f of order) if (a[f] !== b[f]) return a[f] < b[f] ? -1 : 1;
  return 0;
};

export function search(order: Field[], docs: Doc[]): Result {
  const keys = [...docs].sort(byFields(order)), seen: Seen[] = keys.map(() => 'skipped');
  const tight = order[0] !== 'criado', same = (a: Doc, b: Doc, n: number) => order.slice(0, n).every((f) => a[f] === b[f]);
  const single = order[0] === 'situacao' && order[1] === 'valor';
  let i = 0, examined = 0, fetched = 0, returned = 0;
  if (tight) while (i < keys.length && order.some((f, n) => place(f, keys[i]) !== 0 && (n === 0 || single) && place(f, keys[i]) < 0)) i++;
  while (i < keys.length) {
    const key = keys[i], bad = tight ? order.findIndex((f) => place(f, key) !== 0) : -1;
    if (single && bad >= 0) break;
    examined++;
    if (bad < 0) {
      fetched++;
      if (matches(key)) returned++;
      seen[i] = matches(key) ? 'hit' : 'miss';
      i++;
      continue;
    }
    seen[i] = 'miss';
    const after = place(order[bad], key) > 0, from = key;
    if (after && bad === 0) break;
    i++;
    while (i < keys.length && (after ? same(from, keys[i], bad) : same(from, keys[i], bad) && place(order[bad], keys[i]) < 0)) i++;
  }
  const s = order.indexOf('criado');
  return { keys, seen, examined, fetched, returned, sort: !order.slice(0, s).every((f) => f === 'situacao') };
}

export const DOCS: Doc[] = Array.from({ length: 120 }, (_, i) => {
  const h = (n: number) => { let x = Math.imul(i + 1, n); x ^= x >>> 15; x = Math.imul(x, 0x2c1b3c6d); return ((x ^ (x >>> 12)) >>> 0) / 4294967296; };
  const r = h(0x9e3779b1);
  return { situacao: r < 0.2 ? 'aberto' : r < 0.45 ? 'enviado' : 'entregue', criado: i + 1, valor: Math.floor(h(0x85ebca6b) * 100) * 1000 };
});
