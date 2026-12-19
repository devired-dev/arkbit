import type { Track } from '~/lesson/track';
import { REACT_COMMIT, REACT_VERSION } from './source.mjs';

export const REACT: Track = {
  name: 'React',
  base: '/react/',
  dir: 'react',
  slugPrefix: 'react-',
  title: 'React por dentro',
  description: 'Trilha sobre o interior do React, lida no código-fonte: elementos, fibers, hooks, lanes, commit, effects e Suspense.',
  intro: 'Se você já escreveu um componente com useState, dá para acompanhar. A trilha sai de uma linha de JSX e vai até o Suspense, sempre com o código do React do lado.',
  source: `Código do React ${REACT_VERSION},`,
  commit: `https://github.com/facebook/react/commit/${REACT_COMMIT}`,
  parts: [
    { title: 'Do JSX à árvore', text: 'O que você escreve, o que o React guarda e por que ele guarda em dobro.' },
    { title: 'Renderizar', text: 'A volta pela árvore, um componente por vez, e tudo que dá para pular no caminho.' },
    { title: 'Estado e urgência', text: 'Onde mora o valor de um useState e quem decide a hora de processar cada mudança.' },
    { title: 'Chegar na tela', text: 'O momento em que o DOM muda, os effects e o que acontece quando falta um dado.' },
  ],
};
