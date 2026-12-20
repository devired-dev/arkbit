import type { Part, Track } from '~/lesson/track';
import { MM } from './mm/track';
import { SCHED } from './sched/track';

export const LINUX_PARTS: (Part & { tracks: { track: Track; description: string }[] })[] = [
  {
    title: 'Processos e CPU',
    text: 'Como o kernel cria os processos e reparte o processador entre eles.',
    tracks: [
      { track: SCHED, description: 'Acompanha um processo do `fork` ao `exit` e mostra como o escalonador escolhe a próxima tarefa. Explica as chamadas de sistema, a troca de contexto, o EEVDF, o balanceamento entre CPUs, os limites de contêineres, as políticas de tempo real e o futex.' },
    ],
  },
  {
    title: 'Memória',
    text: 'Como o kernel divide a RAM entre os programas e ele mesmo, e o que faz quando ela acaba.',
    tracks: [
      { track: MM, description: 'Acompanha um pedido de memória desde o `malloc` até a página física. Explica as tabelas de páginas, as faltas de página, o alocador buddy, o SLUB, o page cache, a área de swap e o OOM killer.' },
    ],
  },
];
