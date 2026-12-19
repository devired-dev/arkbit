import { getTrack } from '~/lesson/track';

export { RUST_COMMIT, RUST_VERSION } from './source.mjs';

export const RUST_PARTS = [
  { title: 'Do texto às perguntas', text: 'O caminho de um arquivo .rs, as macros que somem cedo e um compilador que trabalha sob demanda.' },
  { title: 'Tipos e donos', text: 'Como o rustc descobre o que você não escreveu e por que ele recusa o seu empréstimo.' },
  { title: 'Até a máquina', text: 'Quem chama o drop, quantas cópias tem uma função genérica e onde o LLVM entra.' },
  { title: 'No seu programa', text: 'O que sobra na memória depois de compilado: bytes de struct, de enum e de future.' },
];

export const getRustLessons = () => getTrack('rust', '/rust/', 'rust-');
