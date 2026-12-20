import type { Part, Track } from '~/lesson/track';
import { MM } from './mm/track';

export const LINUX_PARTS: (Part & { tracks: { track: Track; description: string }[] })[] = [
  {
    title: 'Memória',
    text: 'Como o kernel divide a RAM entre os programas e ele mesmo, e o que faz quando ela acaba.',
    tracks: [
      { track: MM, description: 'Acompanha um pedido de memória desde o `malloc` até a página física. Explica as tabelas de páginas, as faltas de página, o alocador buddy, o SLUB, o page cache, a área de swap e o OOM killer.' },
    ],
  },
];
