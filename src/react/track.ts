import { getTrack } from '~/lesson/track';

export { REACT_COMMIT, REACT_VERSION } from './source.mjs';

export const REACT_PARTS = [
  { title: 'Do JSX à árvore', text: 'O que você escreve, o que o React guarda e por que ele guarda em dobro.' },
  { title: 'Renderizar', text: 'A volta pela árvore, um componente por vez, e tudo que dá para pular no caminho.' },
  { title: 'Estado e urgência', text: 'Onde mora o valor de um useState e quem decide a hora de processar cada mudança.' },
  { title: 'Chegar na tela', text: 'O momento em que o DOM muda, os effects e o que acontece quando falta um dado.' },
];

export const getReactLessons = () => getTrack('react', '/react/', 'react-');
