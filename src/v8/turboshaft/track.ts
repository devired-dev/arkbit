import type { Track } from '~/lesson/track';
import { V8_COMMIT } from '../source.mjs';

export const TURBOSHAFT: Track = {
  name: 'Turboshaft',
  base: '/v8/turboshaft/',
  dir: 'turboshaft',
  title: 'Turboshaft por dentro',
  description: 'Trilha sobre o Turboshaft, o back-end de otimização do V8: buffer de operações, cópia de grafo, reducers, laços, memória e seleção de instruções.',
  intro: 'Quando uma função roda muito, vale a pena o V8 gastar um tempo a mais para deixá-la rápida. O Turboshaft cuida do fim desse trabalho. Escolhemos uma função bem pequena, que soma os números de um array, e vamos com ela até o código de máquina.',
  source: 'Código do V8',
  commit: `https://github.com/v8/v8/commit/${V8_COMMIT}`,
  parts: [
    { title: 'Um grafo em blocos', text: 'Para otimizar um programa, o compilador primeiro precisa guardá-lo de um jeito fácil de mexer. O V8 mudou de ideia sobre esse jeito, e começamos por aí.' },
    { title: 'Copiar para otimizar', text: 'O Turboshaft nunca conserta o programa no lugar. Ele escreve uma versão nova a cada etapa, e isso sai mais barato do que parece.' },
    { title: 'As passadas', text: 'Uma otimização por lição, sempre com o que o V8 gerou antes e depois.' },
    { title: 'Até a CPU', text: 'O programa já está otimizado e falta virar instruções do processador. Também falamos de quem usa o Turboshaft além do JavaScript.' },
  ],
};
