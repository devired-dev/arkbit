import type { Track } from '~/lesson/track';
import { V8_COMMIT } from '../source.mjs';

export const GC: Track = {
  name: 'Coletor de lixo',
  base: '/v8/gc/',
  dir: 'gc',
  title: 'Coletor de lixo por dentro',
  description: 'Trilha sobre o coletor de lixo do V8: alocação, Scavenger, marcação, compactação e vazamentos, com o código real.',
  intro: 'Você cria objetos o dia inteiro e nunca apaga nenhum. Aqui a gente acompanha quem apaga, do primeiro byte alocado até a página devolvida ao sistema, lendo o C++ do V8 no caminho.',
  source: 'Código do V8',
  commit: `https://github.com/v8/v8/commit/${V8_COMMIT}`,
  parts: [
    { title: 'Do zero', text: 'O que é lixo, onde os objetos moram e por que criar um custa tão pouco.' },
    { title: 'A geração jovem', text: 'Quase todo objeto morre cedo. O Scavenger foi desenhado em cima disso.' },
    { title: 'A heap inteira', text: 'Marcar, varrer e compactar, com o seu programa rodando enquanto dá.' },
    { title: 'No seu código', text: 'Referências fracas, limites de memória e vazamentos, medidos no Node.' },
  ],
};
