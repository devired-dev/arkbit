import type { Track } from '~/lesson/track';
import { V8_COMMIT } from '../source.mjs';

export const TURBOSHAFT: Track = {
  name: 'Turboshaft',
  base: '/v8/turboshaft/',
  dir: 'turboshaft',
  title: 'Turboshaft por dentro',
  description: 'Trilha sobre o Turboshaft, o back-end de otimização do V8: buffer de operações, cópia de grafo, reducers, laços, memória e seleção de instruções.',
  intro: 'O Turboshaft é a parte do V8 que pega uma função muito usada, otimiza e transforma em código de máquina. Para ver como, vamos acompanhar uma função pequena, que soma os números de um array, em cada etapa do caminho.',
  source: 'Código do V8',
  commit: `https://github.com/v8/v8/commit/${V8_COMMIT}`,
  parts: [
    { title: 'Um grafo em blocos', text: 'Antes de otimizar, o compilador precisa representar o programa de algum jeito. Veja como o Turboshaft faz isso e por que o V8 abandonou o jeito antigo.' },
    { title: 'Copiar para otimizar', text: 'A ideia central do Turboshaft: a cada etapa, ele escreve uma versão nova e melhor do programa, sem mexer na anterior.' },
    { title: 'As passadas', text: 'As otimizações, uma por lição. Em cada uma você vê o que o V8 gerou antes e depois.' },
    { title: 'Até a CPU', text: 'Como o programa otimizado vira instruções do processador, e o que mais usa o Turboshaft além do JavaScript.' },
  ],
};
