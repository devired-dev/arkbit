export const WEIGHTS: Record<number, number> = { [-5]: 3121, 0: 1024, 5: 335 };
export const NICES = [-5, 0, 5], SLICES = [0.5, 2.8, 10];
export interface Task { name: string; nice: number; slice: number; vruntime: number; deadline: number; ran: number; turns: number }
export interface State { tasks: Task[]; last: number; note: string }

const virtual = (ms: number, nice: number) => (ms * 1024) / WEIGHTS[nice];
const task = (name: string, slice: number): Task => ({ name, nice: 0, slice, vruntime: 0, deadline: slice, ran: 0, turns: 0 });
const ms = (n: number) => n.toFixed(2).replace('.', ',');

export const start = (): State => ({
  tasks: [task('A', 2.8), task('B', 0.5), task('C', 2.8)], last: -1,
  note: 'As três tarefas começam iguais, e só a fatia de B é menor. Como o prazo de B é o mais próximo, ela deve ser a primeira.',
});

export function average(tasks: Task[]) {
  const total = tasks.reduce((n, t) => n + WEIGHTS[t.nice], 0);
  return tasks.reduce((n, t) => n + t.vruntime * WEIGHTS[t.nice], 0) / total;
}
export const eligible = (s: State, i: number) => s.tasks[i].vruntime <= average(s.tasks) + 1e-9;
export const pick = (s: State) => s.tasks.map((_, i) => i).filter((i) => eligible(s, i)).sort((a, b) => s.tasks[a].deadline - s.tasks[b].deadline || a - b)[0];

export function run(before: State): State {
  const s = structuredClone(before), i = pick(s), t = s.tasks[i], v = average(s.tasks);
  const can = s.tasks.filter((_, k) => eligible(s, k)).map((x) => x.name), out = s.tasks.filter((_, k) => !eligible(s, k)).map((x) => x.name);
  const list = (names: string[]) => names.join(' e ').replace(/ e (?=.* e )/g, ', ');
  const was = t.deadline;
  t.vruntime += virtual(t.slice, t.nice);
  t.deadline = t.vruntime + virtual(t.slice, t.nice);
  t.ran += t.slice;
  t.turns++;
  s.last = i;
  s.note = `A média era ${ms(v)}. ${can.length === 3 ? 'As três eram elegíveis' : `${can.length === 1 ? `Só ${can[0]} era elegível` : `${list(can)} eram elegíveis`}, e ${list(out)} ${out.length === 1 ? 'já tinha' : 'já tinham'} passado da média`}. ${can.length === 1 ? `${t.name} foi escolhida` : `${t.name} tinha o menor prazo, ${ms(was)}, e foi escolhida`}. Executou ${ms(t.slice)} ms, e o vruntime avançou ${ms(virtual(t.slice, t.nice))}.`;
  return s;
}

export function change(before: State, i: number, what: 'nice' | 'slice', value: number): State {
  const s = structuredClone(before), t = s.tasks[i];
  t[what] = value;
  t.deadline = t.vruntime + virtual(t.slice, t.nice);
  for (const x of s.tasks) { x.ran = 0; x.turns = 0; }
  s.last = -1;
  s.note = what === 'nice'
    ? `${t.name} passou a ter nice ${value}, com peso ${WEIGHTS[value]}. Cada milissegundo que ela executar contará como ${ms(virtual(1, value))}. Os totais foram zerados.`
    : `${t.name} passou a pedir fatias de ${String(value).replace('.', ',')} ms, e o prazo dela foi recalculado. Os totais foram zerados.`;
  return s;
}
