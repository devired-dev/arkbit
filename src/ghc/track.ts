import type { Track } from '~/lesson/track';
import { GHC_COMMIT, GHC_VERSION } from './source.mjs';

export const GHC: Track = {
  name: 'GHC',
  base: '/ghc/',
  dir: 'ghc',
  slugPrefix: 'ghc-',
  title: 'GHC por dentro',
  description: 'Trilha sobre o interior do GHC, o compilador de Haskell, lida no código-fonte: tipos, Core, STG, thunks, Cmm, coletor de lixo, escalonador e STM.',
  intro: 'Você não precisa saber Haskell para começar, só programar em alguma coisa. A sintaxe é explicada conforme aparece. A trilha segue uma função de três linhas do texto até o assembly e depois entra no runtime que a executa.',
  source: `Código do GHC ${GHC_VERSION},`,
  commit: `https://github.com/ghc/ghc/commit/${GHC_COMMIT}`,
  parts: [
    { title: 'Do texto aos tipos', text: 'A árvore que sai do parser, os nomes, os tipos que você não escreveu e o truque por trás de uma type class.' },
    { title: 'Core', text: 'A linguagem pequena para onde tudo é traduzido, e as reescritas que acontecem dentro dela.' },
    { title: 'Preguiça na memória', text: 'Como um valor que ainda não foi calculado ocupa espaço no heap, e o que o processador executa no fim.' },
    { title: 'O runtime', text: 'O programa em C que vai junto com o seu: coletor de lixo, escalonador e transações.' },
  ],
};
