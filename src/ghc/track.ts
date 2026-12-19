import { getTrack } from '~/lesson/track';

export { GHC_COMMIT, GHC_VERSION } from './source.mjs';

export const GHC_PARTS = [
  { title: 'Do texto aos tipos', text: 'A árvore que sai do parser, os nomes, os tipos que você não escreveu e o truque por trás de uma type class.' },
  { title: 'Core', text: 'A linguagem pequena para onde tudo é traduzido, e as reescritas que acontecem dentro dela.' },
  { title: 'Preguiça na memória', text: 'Como um valor que ainda não foi calculado ocupa espaço no heap, e o que o processador executa no fim.' },
  { title: 'O runtime', text: 'O programa em C que vai junto com o seu: coletor de lixo, escalonador e transações.' },
];

export const getGhcLessons = () => getTrack('ghc', '/ghc/', 'ghc-');
