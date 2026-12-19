export interface Job { call: 'soma' | 'zera'; from: 'app' | 'outro' }
export interface State { waiting: { app: boolean; outro: boolean }; threads: (Job | null)[]; todo: Job[]; async: Job[]; asyncBusy: boolean; note: string }

export const label = (j: Job) => `${j.call === 'soma' ? 'soma(5)' : 'zera()'}${j.from === 'outro' ? ', outro app' : ''}`;
export const start = (): State => ({
  waiting: { app: false, outro: false }, threads: [null, null], todo: [], async: [], asyncBusy: false,
  note: 'O serviço tem duas threads esperando trabalho. Faça uma chamada.',
});

const place = (s: State, job: Job) => {
  const i = s.threads.indexOf(null);
  if (i < 0) s.todo.push(job);
  else s.threads[i] = job;
  return i;
};

export function send(before: State, job: Job): State {
  const s = structuredClone(before);
  if (job.call === 'zera') {
    if (s.asyncBusy) {
      s.async.push(job);
      s.note = 'Já existe uma chamada oneway em andamento neste objeto. O driver guarda esta em uma fila separada, mesmo que haja uma thread livre. O aplicativo não espera.';
      return s;
    }
    s.asyncBusy = true;
    const i = place(s, job);
    s.note = i < 0
      ? 'Não há thread livre, e a chamada ficou na fila do processo. Como ela é oneway, o aplicativo continua sem esperar.'
      : `O driver copiou os dados e acordou a thread ${i + 1}. O aplicativo já seguiu em frente.`;
    return s;
  }
  s.waiting[job.from] = true;
  const i = place(s, job), who = job.from === 'app' ? 'O aplicativo' : 'O outro aplicativo';
  s.note = i < 0
    ? `Não há thread livre. A chamada ficou na fila do processo, e ${who.toLowerCase()} está parado esperando por ela.`
    : `O driver copiou os dados e acordou a thread ${i + 1}. ${who} dorme até a resposta chegar.`;
  return s;
}

export function finish(before: State, i: number): State {
  const s = structuredClone(before), job = s.threads[i]!;
  s.threads[i] = null;
  if (job.call === 'soma') {
    s.waiting[job.from] = false;
    s.note = `A thread ${i + 1} escreveu a resposta, e ${job.from === 'app' ? 'o aplicativo' : 'o outro aplicativo'} voltou a rodar.`;
  } else {
    s.note = `A thread ${i + 1} terminou a chamada oneway. Ninguém esperava por uma resposta.`;
    const next = s.async.shift();
    if (next) {
      s.todo.push(next);
      s.note += ' Agora a próxima oneway pode sair da fila dela.';
    } else s.asyncBusy = false;
  }
  const next = s.todo.shift();
  if (next) {
    const k = place(s, next);
    s.note += ` A thread ${k + 1} pegou ${label(next)}.`;
  }
  return s;
}
