import { getTrack } from '~/lesson/track';

export const GC_PARTS = [
  { title: 'Do zero', text: 'O que é lixo, onde os objetos moram e por que criar um custa tão pouco.' },
  { title: 'A geração jovem', text: 'Quase todo objeto morre cedo. O Scavenger foi desenhado em cima disso.' },
  { title: 'A heap inteira', text: 'Marcar, varrer e compactar, com o seu programa rodando enquanto dá.' },
  { title: 'No seu código', text: 'Referências fracas, limites de memória e vazamentos, medidos no Node.' },
];

export const getGcLessons = () => getTrack('gc', '/v8/gc/');
