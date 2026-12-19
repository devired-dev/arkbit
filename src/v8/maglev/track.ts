import type { Track } from '~/lesson/track';
import { V8_COMMIT } from '../source.mjs';

export const MAGLEV: Track = {
  name: 'Maglev',
  base: '/v8/maglev/',
  dir: 'maglev',
  title: 'Maglev por dentro',
  description: 'Trilha sobre o Maglev, o compilador otimizador rápido do V8: de fundamentos de compiladores até uma otimização real.',
  intro: 'Você só precisa saber JavaScript. Começamos pelo que é um compilador e terminamos dentro do C++ do V8, que vai sendo explicado no caminho.',
  source: 'Código do V8',
  commit: `https://github.com/v8/v8/commit/${V8_COMMIT}`,
  parts: [
    { title: 'Fundamentos de compiladores', text: 'O código do Maglev fala em IR, SSA e Phi sem explicar. Aqui explicamos.' },
    { title: 'A essência do Maglev', text: 'O V8 observa o programa, aposta que ele vai se repetir e precisa saber voltar atrás quando erra.' },
    { title: 'O grafo por dentro', text: 'Nós, blocos e o laço que transforma bytecode em grafo. No fim há um simulador para brincar.' },
    { title: 'Estudo de caso', text: 'Uma função de uma linha, quatro acessos a propriedade, e todo o caminho até sobrarem duas leituras de memória.' },
  ],
};
