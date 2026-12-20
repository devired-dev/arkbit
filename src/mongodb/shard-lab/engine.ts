export type Key = 'id' | 'hash' | 'cliente';
export interface Doc { id: number; cliente: number }
export interface Chunk { min: number; max: number; shard: number; docs: Doc[] }
export interface State { key: Key; chunks: Chunk[]; next: number; asked: number[]; note: string }
export const SHARDS = 3, SPACE = 120, MAX = 10, LIMIT = 120;

export const hash = (n: number) => { let x = Math.imul(n, 0x9e3779b1); x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b); return ((x ^ (x >>> 13)) >>> 0) % SPACE; };
export const clienteOf = (id: number) => 1 + (Math.imul(id, 7919) >>> 0) % 40;
export const place = (key: Key, d: Doc) => key === 'id' ? d.id - 1 : key === 'hash' ? hash(d.id) : (d.cliente - 1) * 3;
const NAMES: Record<Key, string> = { id: '_id', hash: 'hash do _id', cliente: 'cliente' };

export const start = (key: Key = 'id'): State => ({
  key, next: 1, asked: [],
  chunks: key === 'hash' ? [0, 1, 2].map((s) => ({ min: s * 40, max: (s + 1) * 40, shard: s, docs: [] })) : [{ min: 0, max: SPACE, shard: 0, docs: [] }],
  note: key === 'hash'
    ? 'Com a chave em hash, uma coleção vazia já nasce com uma faixa em cada shard. Insira documentos e veja para onde eles vão.'
    : `Com a chave ${NAMES[key]}, a coleção começa com uma única faixa, que cobre todos os valores e fica no shard 1.`,
});
export const count = (s: State, shard: number) => s.chunks.filter((c) => c.shard === shard).reduce((n, c) => n + c.docs.length, 0);
export const canInsert = (s: State) => s.next + 29 <= LIMIT;

export function insert(before: State): State {
  const s = structuredClone(before), to = Array<number>(SHARDS).fill(0);
  for (let i = 0; i < 30; i++) {
    const d = { id: s.next, cliente: clienteOf(s.next) }, at = place(s.key, d), c = s.chunks.find((x) => at >= x.min && at < x.max)!;
    s.next++;
    c.docs.push(d);
    to[c.shard]++;
  }
  s.asked = [];
  const used = to.map((n, i) => ({ n, i })).filter((x) => x.n);
  s.note = used.length === 1
    ? `Os 30 documentos foram para o shard ${used[0].i + 1}.${s.key === 'id' ? ' Como o _id só cresce, todo documento novo cai na última faixa, e os outros shards não recebem escrita nenhuma.' : ''}`
    : `Os 30 documentos foram divididos: ${used.map((x) => `${x.n} no shard ${x.i + 1}`).join(', ')}.`;
  return s;
}

export function balance(before: State): State {
  const s = structuredClone(before);
  let moves = 0, splits = 0;
  for (let guard = 0; guard < 60; guard++) {
    const sizes = Array.from({ length: SHARDS }, (_, i) => count(s, i)), from = sizes.indexOf(Math.max(...sizes)), to = sizes.indexOf(Math.min(...sizes));
    if (sizes[from] - sizes[to] < MAX) break;
    const c = s.chunks.filter((x) => x.shard === from && x.docs.length).sort((a, b) => a.min - b.min)[0];
    const values = [...new Set(c.docs.map((d) => place(s.key, d)))].sort((a, b) => a - b), want = Math.min(MAX, Math.floor((sizes[from] - sizes[to]) / 2));
    let cutAt = c.max;
    for (const v of values) if (v > c.min && c.docs.filter((d) => place(s.key, d) < v).length >= want) { cutAt = v; break; }
    if (cutAt < c.max) {
      s.chunks.push({ min: cutAt, max: c.max, shard: from, docs: c.docs.filter((d) => place(s.key, d) >= cutAt) });
      c.docs = c.docs.filter((d) => place(s.key, d) < cutAt);
      c.max = cutAt;
      splits++;
    } else if (sizes[to] + c.docs.length >= sizes[from]) break;
    c.shard = to;
    moves++;
  }
  s.chunks.sort((a, b) => a.min - b.min);
  for (let i = 1; i < s.chunks.length;) {
    const a = s.chunks[i - 1], b = s.chunks[i];
    if (a.shard === b.shard) { a.max = b.max; a.docs.push(...b.docs); s.chunks.splice(i, 1); } else i++;
  }
  s.asked = [];
  s.note = moves
    ? `O balanceador moveu ${moves > 1 ? `${moves} faixas` : 'uma faixa'}${splits ? `, depois de cortar ${splits > 1 ? `${splits} pedaços` : 'um pedaço'} de faixas maiores` : ''}. Cada movimento copiou os documentos pela rede.`
    : 'A diferença entre os shards é pequena, e o balanceador não moveu nada.';
  return s;
}

export function find(before: State, by: 'id' | 'cliente'): State {
  const s = structuredClone(before), id = Math.max(1, s.next - 5), cliente = clienteOf(id), direct = by === 'cliente' ? s.key === 'cliente' : s.key !== 'cliente';
  const at = place(s.key, { id, cliente }), owner = s.chunks.find((c) => at >= c.min && at < c.max)!.shard;
  s.asked = direct ? [owner] : [...new Set(s.chunks.map((c) => c.shard))].sort();
  const what = by === 'id' ? `_id ${id}` : `cliente ${cliente}`;
  s.note = direct
    ? `A busca por ${what} contém a chave. O mongos calculou a faixa e perguntou só ao shard ${owner + 1}.`
    : s.asked.length > 1
      ? `A busca por ${what} não contém a chave ${NAMES[s.key]}. O mongos não tem como saber onde procurar e perguntou a ${s.asked.length} shards.`
      : `A busca por ${what} não contém a chave ${NAMES[s.key]}. O mongos perguntou a todos os shards que têm alguma faixa, que por enquanto é só o ${s.asked[0] + 1}.`;
  return s;
}
