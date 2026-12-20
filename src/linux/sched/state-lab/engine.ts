export type Phase = 'cpu' | 'fila' | 'rede' | 'disco' | 'zumbi' | 'fim';
export type Act = 'rede' | 'disco' | 'dados' | 'vez' | 'escolhida' | 'sinal' | 'exit' | 'wait';
export interface State { phase: Phase; pending: boolean; note: string }

export const PHASES: Record<Phase, { letter: string; name: string; field: string }> = {
  cpu: { letter: 'R', name: 'em uma CPU', field: '__state = TASK_RUNNING, on_cpu = 1' },
  fila: { letter: 'R', name: 'pronta, na fila', field: '__state = TASK_RUNNING, on_cpu = 0' },
  rede: { letter: 'S', name: 'dormindo, aceita sinais', field: '__state = TASK_INTERRUPTIBLE' },
  disco: { letter: 'D', name: 'dormindo, não aceita sinais', field: '__state = TASK_UNINTERRUPTIBLE' },
  zumbi: { letter: 'Z', name: 'terminou, o pai não leu o código', field: 'exit_state = EXIT_ZOMBIE' },
  fim: { letter: '–', name: 'não existe mais', field: 'a task_struct foi liberada' },
};
export const ACTS: [Act, string][] = [
  ['rede', 'Esperar a rede'], ['disco', 'Esperar o disco'], ['dados', 'Os dados chegam'], ['vez', 'Perder a vez'],
  ['escolhida', 'Ser escolhida'], ['sinal', 'Receber SIGUSR1'], ['exit', 'Chamar exit'], ['wait', 'O pai chama wait'],
];
const WHEN: Record<Act, Phase[]> = {
  rede: ['cpu'], disco: ['cpu'], dados: ['rede', 'disco'], vez: ['cpu'], escolhida: ['fila'],
  sinal: ['cpu', 'fila', 'rede', 'disco'], exit: ['cpu'], wait: ['zumbi'],
};

export const start = (): State => ({ phase: 'cpu', pending: false, note: 'A tarefa está executando. Escolha um acontecimento.' });
export const can = (s: State, a: Act) => WHEN[a].includes(s.phase) && !(a === 'sinal' && s.pending);

export function act(s: State, a: Act): State {
  if (!can(s, a)) return s;
  const go = (phase: Phase, note: string, pending = s.pending): State => ({ phase, pending, note });
  const late = s.pending ? ' O sinal que estava guardado será tratado antes de ela voltar ao programa.' : '';
  switch (a) {
    case 'rede': return go('rede', 'Ela gravou TASK_INTERRUPTIBLE, chamou o escalonador e saiu da fila. Os dados ou um sinal podem acordá-la.');
    case 'disco': return go('disco', 'Ela gravou TASK_UNINTERRUPTIBLE e saiu da fila. Só a resposta do disco pode acordá-la.');
    case 'dados': return go('fila', `Quem trouxe os dados chamou try_to_wake_up. O estado voltou a TASK_RUNNING, e a tarefa entrou em uma fila. Ela ainda não está executando.${late}`);
    case 'vez': return go('fila', 'O escalonador escolheu outra. Esta continua com o estado TASK_RUNNING e espera na fila.');
    case 'escolhida': return go('cpu', s.pending ? 'Ela recebeu uma CPU. Antes de voltar ao programa, tratou o sinal que estava guardado.' : 'Ela recebeu uma CPU e continuou do ponto em que havia parado.', false);
    case 'sinal':
      if (s.phase === 'rede') return go('fila', 'O sinal acordou a tarefa antes de os dados chegarem. A espera foi abandonada, e o sinal será tratado quando ela receber uma CPU.', true);
      if (s.phase === 'disco') return go('disco', 'O sinal foi anotado, mas a tarefa não acordou. Ele será tratado depois que o disco responder.', true);
      if (s.phase === 'fila') return go('fila', 'O sinal foi anotado. A tarefa já está na fila e vai tratá-lo quando receber uma CPU.', true);
      return go('cpu', 'A CPU foi interrompida, e a tarefa tratou o sinal na saída do kernel. Ela continua executando.', false);
    case 'exit': return go('zumbi', 'A memória e os arquivos foram liberados. Restam a task_struct, o PID e o código de saída, à espera do pai.', false);
    case 'wait': return go('fim', 'O pai leu o código de saída, e a task_struct foi removida. O PID pode ser usado por outra tarefa.', false);
  }
}
