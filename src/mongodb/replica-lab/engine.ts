export interface Entry { id: number; term: number }
export type Role = 'primary' | 'secondary';
export interface Node { name: string; role: Role; log: Entry[]; cut: boolean; undone: Entry[] }
export interface State { nodes: Node[]; term: number; next: number; commit: number; partition: boolean; note: string }
export type Fate = 'majority' | 'local' | 'lost';

const last = (n: Node) => n.log[n.log.length - 1] ?? { id: 0, term: 0 };
const newer = (a: Entry, b: Entry) => a.term - b.term || a.id - b.id;
const has = (n: Node, e: Entry) => n.log.some((x) => x.id === e.id);
export const leader = (s: State) => s.nodes.filter((n) => n.role === 'primary').sort((a, b) => Number(a.cut) - Number(b.cut))[0];
const reach = (s: State, n: Node) => s.nodes.filter((x) => x.cut === n.cut);

export const start = (): State => ({
  nodes: ['A', 'B', 'C'].map((name, i) => ({ name, role: i ? 'secondary' : 'primary', log: [{ id: 1, term: 1 }], cut: false, undone: [] })),
  term: 1, next: 2, commit: 1, partition: false,
  note: 'O servidor A é o primário, e os três têm a escrita 1. Grave alguma coisa, replique e depois isole o A da rede.',
});

export const fate = (s: State, e: Entry): Fate => s.nodes.filter((n) => has(n, e)).length >= 2 ? 'majority' : s.nodes.some((n) => has(n, e)) ? 'local' : 'lost';
const advance = (s: State) => {
  const p = leader(s);
  if (!p || p.cut) return;
  for (const e of p.log) if (e.term === s.term && s.nodes.filter((n) => has(n, e)).length >= 2) s.commit = Math.max(s.commit, e.id);
};

export const canWrite = (s: State, cut: boolean) => s.next <= 9 && s.nodes.some((n) => n.role === 'primary' && n.cut === cut);
export function write(before: State, cut: boolean): State {
  const s = structuredClone(before), n = s.nodes.find((x) => x.role === 'primary' && x.cut === cut)!, e = { id: s.next++, term: cut ? last(n).term : s.term };
  n.log.push(e);
  s.note = cut
    ? `O ${n.name} ainda se considera primário e aceitou a escrita ${e.id}. Com w: 1 o cliente recebe a confirmação. Com w: "majority" ele ficaria esperando, porque nenhum outro servidor responde.`
    : `O ${n.name} gravou a escrita ${e.id} no próprio oplog. Com w: 1 ela já está confirmada. Com w: "majority" falta chegar a mais um servidor.`;
  return s;
}

export const canCopy = (s: State) => {
  const p = leader(s);
  return !!p && !p.cut && s.nodes.some((n) => n !== p && !n.cut && n.log.length < p.log.length);
};
export function copy(before: State): State {
  const s = structuredClone(before), p = leader(s)!, to = s.nodes.find((n) => n !== p && !n.cut && n.log.length < p.log.length)!;
  const fresh = p.log.slice(to.log.length);
  to.log.push(...fresh.map((e) => ({ ...e })));
  const old = s.commit;
  advance(s);
  s.note = `O ${to.name} copiou ${fresh.length > 1 ? `as escritas ${fresh.map((e) => e.id).join(', ')}` : `a escrita ${fresh[0].id}`} do oplog do ${p.name}. ${s.commit > old ? `A maioria já tem a escrita ${s.commit}, e ela não pode mais ser desfeita.` : 'O ponto confirmado pela maioria continua o mesmo.'}`;
  return s;
}

export const canCut = (s: State) => !s.partition;
export function cut(before: State): State {
  const s = structuredClone(before), p = leader(s)!;
  p.cut = true;
  s.partition = true;
  s.note = `O ${p.name} foi isolado dos outros dois. Ele não sabe disso ainda e por alguns segundos continua aceitando escritas.`;
  return s;
}

export const canElect = (s: State) => s.partition && !s.nodes.some((n) => n.role === 'primary' && !n.cut);
export function elect(before: State): State {
  const s = structuredClone(before), old = s.nodes.find((n) => n.role === 'primary');
  const group = reach(s, s.nodes.find((n) => !n.cut)!).sort((a, b) => newer(last(b), last(a)));
  const [win, voter] = group, tie = newer(last(win), last(voter)) === 0;
  if (old) old.role = 'secondary';
  win.role = 'primary';
  s.term++;
  s.note = `Passaram-se 10 segundos sem notícia do primário. O ${win.name} pediu votos e foi eleito com 2 votos de 3, no mandato ${s.term}. ${tie ? `O ${voter.name} tinha o mesmo oplog e também poderia ter vencido.` : `O ${voter.name} não poderia vencer, porque o oplog dele está mais atrasado.`} O ${old?.name ?? 'antigo primário'} percebeu que perdeu a maioria e virou secundário.`;
  return s;
}

export const canHeal = (s: State) => s.partition;
export function heal(before: State): State {
  const s = structuredClone(before), back = s.nodes.find((n) => n.cut)!;
  back.cut = false;
  s.partition = false;
  const p = leader(s)!;
  if (p === back) {
    s.note = `O ${back.name} voltou antes de haver eleição e continua sendo o primário. As escritas dele ainda podem ser copiadas.`;
    return s;
  }
  let common = 0;
  while (common < back.log.length && common < p.log.length && newer(back.log[common], p.log[common]) === 0) common++;
  const gone = back.log.splice(common);
  back.undone.push(...gone);
  s.note = gone.length
    ? `O ${back.name} voltou e comparou o oplog com o do ${p.name}. O último ponto em comum é a escrita ${back.log[common - 1].id}. ${gone.length > 1 ? `As escritas ${gone.map((e) => e.id).join(', ')} foram desfeitas e salvas` : `A escrita ${gone[0].id} foi desfeita e salva`} em um arquivo no diretório rollback.`
    : `O ${back.name} voltou como secundário. Todo o oplog dele também existe no ${p.name}, e nada precisou ser desfeito.`;
  return s;
}
