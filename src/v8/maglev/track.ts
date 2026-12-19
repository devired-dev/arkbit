import { getTrack } from '~/lesson/track';

export const PARTS = [
  { title: 'Fundamentos de compiladores', text: 'O código do Maglev fala em IR, SSA e Phi sem explicar. Aqui explicamos.' },
  { title: 'A essência do Maglev', text: 'O V8 observa o programa, aposta que ele vai se repetir e precisa saber voltar atrás quando erra.' },
  { title: 'O grafo por dentro', text: 'Nós, blocos e o laço que transforma bytecode em grafo. No fim há um simulador para brincar.' },
  { title: 'Estudo de caso', text: 'Uma função de uma linha, quatro acessos a propriedade, e todo o caminho até sobrarem duas leituras de memória.' },
];

export const getLessons = () => getTrack('maglev', '/v8/maglev/');
