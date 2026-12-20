import type { Track } from '~/lesson/track';
import { LX_COMMIT } from '../source.mjs';

export const SCHED: Track = {
  name: 'Processos e escalonador do Linux',
  base: '/linux/sched/',
  dir: 'linux/sched',
  slugPrefix: 'linux-sched-',
  title: 'Processos e escalonador',
  description: 'Trilha sobre processos e o uso da CPU no Linux: task_struct, fork, clone, execve, zumbis, sinais, chamadas de sistema, interrupções, softirqs, troca de contexto, preempção, nice, vruntime, EEVDF, balanceamento de carga, PELT, cgroups, tempo real e futex.',
  intro: 'Um computador com 12 CPUs pode ter mais de mil tarefas abertas, e todas parecem executar ao mesmo tempo. Nesta trilha, acompanhamos no código do Linux como um processo nasce, abre um programa e termina, como a execução entra no kernel e sai dele, e como o escalonador decide quem usa cada CPU e por quanto tempo. As regras são conferidas com medições em um computador real. Basta saber o que é um programa e conseguir ler um pouco de C. Os outros termos são explicados quando aparecem.',
  source: 'Código do Linux 7.3,',
  commit: `https://github.com/torvalds/linux/commit/${LX_COMMIT}`,
  parts: [
    { title: 'A vida de um processo', text: 'O que o kernel guarda sobre cada tarefa, como ela nasce, como troca de programa, como recebe avisos e o que sobra dela no fim.' },
    { title: 'Entrar no kernel e trocar de tarefa', text: 'As duas portas de entrada do kernel, as chamadas de sistema e as interrupções, e o momento em que uma CPU passa de uma tarefa a outra.' },
    { title: 'Escolher quem executa', text: 'Quando o escalonador é chamado, como ele divide o tempo entre as tarefas comuns e o que acontece quando uma delas dorme e acorda.' },
    { title: 'Várias CPUs e vários grupos', text: 'Como as tarefas são distribuídas entre as CPUs, como o kernel mede o uso de cada uma e como limita o tempo de um contêiner.' },
    { title: 'Casos especiais e prática', text: 'As tarefas que não podem atrasar, as travas entre threads e um roteiro para investigar um programa lento.' },
  ],
};
