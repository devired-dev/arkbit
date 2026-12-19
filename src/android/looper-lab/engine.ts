export const VSYNC = 16;
export type Kind = 'task' | 'barrier' | 'frame';
export interface Message { name: string; kind: Kind; when: number; ms: number }
export interface Run { name: string; kind: 'task' | 'frame' | 'sleep'; from: number; to: number }
export interface State { now: number; queue: Message[]; runs: Run[]; note: string }

export const start = (): State => ({
  now: 2,
  queue: [{ name: 'tarefa', kind: 'task', when: 0, ms: 5 }, { name: 'tarefa longa', kind: 'task', when: 1, ms: 40 }],
  runs: [],
  note: 'Há duas tarefas na fila. Tire uma de cada vez, ou mude um texto antes para ver onde entra o quadro.',
});

const insert = (s: State, m: Message) => {
  const i = s.queue.findIndex((q) => q.when > m.when);
  s.queue.splice(i < 0 ? s.queue.length : i, 0, m);
};
export const waitingFrame = (s: State) => s.queue.some((m) => m.kind === 'frame');

export function post(before: State, ms: number): State {
  const s = structuredClone(before);
  insert(s, { name: ms > 16 ? 'tarefa longa' : 'tarefa', kind: 'task', when: s.now, ms });
  s.note = s.queue.some((m) => m.kind === 'barrier')
    ? 'A tarefa entrou no fim, atrás da barreira. Ela só roda depois do quadro.'
    : 'A tarefa entrou na fila, atrás das que chegaram antes.';
  return s;
}

export function change(before: State): State {
  const s = structuredClone(before), vsync = (Math.floor(s.now / VSYNC) + 1) * VSYNC;
  insert(s, { name: 'barreira', kind: 'barrier', when: s.now, ms: 0 });
  insert(s, { name: 'quadro', kind: 'frame', when: vsync, ms: 6 });
  s.note = `O setText pediu um quadro para o sinal de ${vsync} ms e colocou uma barreira na fila. As tarefas que já estavam na frente dela ainda rodam.`;
  return s;
}

export function next(before: State): State {
  const s = structuredClone(before);
  let i = 0;
  if (s.queue[0].kind === 'barrier') i = s.queue.findIndex((m) => m.kind === 'frame');
  const m = s.queue[i], slept = m.when > s.now;
  if (slept) {
    s.runs.push({ name: 'dorme', kind: 'sleep', from: s.now, to: m.when });
    s.now = m.when;
  }
  const from = s.now;
  s.queue.splice(i, 1);
  s.now += m.ms;
  s.runs.push({ name: m.name, kind: m.kind === 'frame' ? 'frame' : 'task', from, to: s.now });
  if (m.kind !== 'frame') {
    const crossed = Math.floor(s.now / VSYNC) - Math.floor(from / VSYNC);
    s.note = `A ${m.name} rodou de ${from} a ${s.now} ms.${crossed ? ` Durante esse tempo, ${crossed > 1 ? `passaram ${crossed} sinais` : 'passou um sinal'} da tela, e a thread não pôde atender.` : ''}`;
    return s;
  }
  s.queue = s.queue.filter((q) => q.kind !== 'barrier');
  const late = from - m.when, lost = Math.floor(late / VSYNC);
  s.note = `${slept ? 'A thread dormiu até o sinal. ' : ''}O quadro começou em ${from} ms. ` + (late === 0
    ? 'Ele saiu na hora, e a barreira foi retirada.'
    : `O sinal dele era o de ${m.when} ms, então houve um atraso de ${late} ms.${lost ? lost > 1 ? ` Foram ${lost} quadros perdidos.` : ' Foi um quadro perdido.' : ' Ainda não chega a um quadro inteiro.'}`);
  return s;
}
