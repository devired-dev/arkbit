export interface Version { xmin: number; xmax: number; saldo: number }
export interface Snapshot { xmax: number; running: number[] }
export type Status = 'running' | 'committed' | 'aborted';
export type Level = 'read committed' | 'repeatable read';
export interface State {
  slots: (Version | null)[]; root: number | null;
  xids: Record<number, Status>; nextXid: number; a: number | null;
  level: Level; snapshot: Snapshot | null; seen: number | null; note: string;
}
export const SLOTS = 6;

export const start = (level: Level = 'read committed'): State => ({
  slots: [{ xmin: 758, xmax: 0, saldo: 100 }, ...Array<null>(SLOTS - 1).fill(null)],
  root: null, xids: { 758: 'committed' }, nextXid: 759, a: null, level, snapshot: null, seen: null,
  note: 'Existe uma versão da linha, criada pela transação 758. Faça a sessão A alterar o saldo e leia pela sessão B antes e depois de confirmar.',
});

const inProgress = (xid: number, s: Snapshot) => xid >= s.xmax || s.running.includes(xid);
const takeSnapshot = (s: State): Snapshot => ({ xmax: s.nextXid, running: s.a === null ? [] : [s.a] });

export function visible(v: Version, snap: Snapshot, xids: State['xids']): boolean {
  if (inProgress(v.xmin, snap) || xids[v.xmin] !== 'committed') return false;
  if (!v.xmax) return true;
  return inProgress(v.xmax, snap) || xids[v.xmax] !== 'committed';
}

const current = (s: State) => s.slots.findIndex((v) => v && s.xids[v.xmin] !== 'aborted' && (!v.xmax || s.xids[v.xmax] === 'aborted'));
export const canUpdate = (s: State) => s.slots.some((v, i) => !v && i !== s.root);

export function update(before: State): State {
  const s = structuredClone(before), fresh = s.a === null;
  if (s.a === null) { s.a = s.nextXid++; s.xids[s.a] = 'running'; }
  const from = current(s), to = s.slots.findIndex((v, i) => !v && i !== s.root), old = s.slots[from]!;
  s.slots[to] = { xmin: s.a, xmax: 0, saldo: old.saldo - 10 };
  old.xmax = s.a;
  s.note = `${fresh ? `A sessão A começou a transação ${s.a}. ` : ''}A versão (0,${from + 1}) recebeu xmax ${s.a}, e a (0,${to + 1}) foi criada com o saldo novo. Nenhuma das duas foi sobrescrita.`;
  return s;
}

export function finish(before: State, how: 'committed' | 'aborted'): State {
  const s = structuredClone(before), xid = s.a!;
  s.xids[xid] = how;
  s.a = null;
  s.note = how === 'committed'
    ? `A transação ${xid} foi confirmada. As versões continuam iguais. O que mudou foi o estado da ${xid}, e é ele que as próximas leituras consultam.`
    : `A transação ${xid} foi desfeita, e as versões dela continuam na página. Como a ${xid} consta como cancelada, as leituras ignoram tudo o que ela marcou.`;
  return s;
}

export function read(before: State): State {
  const s = structuredClone(before), fixed = s.level === 'repeatable read', reused = fixed && !!s.snapshot;
  const snap = reused ? s.snapshot! : takeSnapshot(s);
  s.snapshot = fixed ? snap : null;
  s.seen = s.slots.findIndex((v) => v && visible(v, snap, s.xids));
  s.note = `${reused ? 'A sessão B usou o snapshot da primeira leitura' : 'A sessão B tirou um snapshot'}${snap.running.length ? `, no qual a transação ${snap.running[0]} está em andamento` : `, no qual valem as transações confirmadas até a ${snap.xmax - 1}`}. A versão visível é a (0,${s.seen + 1}), com saldo ${s.slots[s.seen]!.saldo}.`;
  return s;
}

export function end(before: State): State {
  const s = structuredClone(before);
  s.snapshot = null;
  s.seen = null;
  s.note = 'A sessão B terminou a transação e abandonou o snapshot. A próxima leitura tira um novo.';
  return s;
}

export function vacuum(before: State): State {
  const s = structuredClone(before), limits = [s.nextXid];
  if (s.a !== null) limits.push(s.a);
  if (s.snapshot) limits.push(s.snapshot.xmax, ...s.snapshot.running);
  const horizon = Math.min(...limits);
  let removed = 0, kept = 0;
  s.slots.forEach((v, i) => {
    if (!v) return;
    const gone = v.xmax > 0 && s.xids[v.xmax] === 'committed';
    if (s.xids[v.xmin] === 'aborted' || (gone && v.xmax < horizon)) {
      s.slots[i] = null;
      removed++;
      if (i === 0) s.root = 0;
      if (s.seen === i) s.seen = null;
    } else if (gone) kept++;
    else if (v.xmax && s.xids[v.xmax] === 'aborted') v.xmax = 0;
  });
  const left = kept ? ` ${kept > 1 ? `Outras ${kept} ficaram` : 'Uma versão antiga ficou'}, porque o snapshot da sessão B ainda pode precisar ${kept > 1 ? 'delas' : 'dela'}.` : '';
  s.note = (removed ? `O VACUUM removeu ${removed > 1 ? `${removed} versões` : 'uma versão'} que nenhuma transação pode mais ver.` : 'O VACUUM não encontrou nenhuma versão que pudesse remover.') + left;
  return s;
}
