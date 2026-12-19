import type { Track } from '~/lesson/track';
import { V8_COMMIT } from '../source.mjs';

export const TURBOSHAFT: Track = {
  name: 'Turboshaft',
  base: '/v8/turboshaft/',
  dir: 'turboshaft',
  title: 'Turboshaft por dentro',
  description: 'Trilha sobre o Turboshaft, o back-end de otimização do V8: buffer de operações, cópia de grafo, reducers, laços, memória e seleção de instruções.',
  intro: 'Todo código que o V8 otimiza a sério passa por aqui. A gente pega um laço que soma um array e vai atrás dele, grafo por grafo, até virar instrução de CPU.',
  source: 'Código do V8',
  commit: `https://github.com/v8/v8/commit/${V8_COMMIT}`,
  parts: [
    { title: 'Um grafo em blocos', text: 'Por que o V8 trocou de representação no meio do caminho e como é a nova, byte a byte.' },
    { title: 'Copiar para otimizar', text: 'Nenhuma passada conserta o grafo no lugar. Cada uma escreve outro, e é na cópia que as coisas somem.' },
    { title: 'As passadas', text: 'Uma função de cinco linhas atravessa o compilador inteiro, com a saída real do V8 em cada parada.' },
    { title: 'Até a CPU', text: 'Do último grafo ao código x64, e quem mais entra por essa porta além do JavaScript.' },
  ],
};
