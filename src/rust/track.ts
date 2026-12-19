import type { Track } from '~/lesson/track';
import { RUST_COMMIT, RUST_VERSION } from './source.mjs';

export const RUST: Track = {
  name: 'Rust',
  base: '/rust/',
  dir: 'rust',
  slugPrefix: 'rust-',
  title: 'Rust por dentro',
  description: 'Trilha sobre o interior do Rust, lida no código do rustc e da biblioteca padrão: macros, queries, traits, borrow checker, drop, layout e async.',
  intro: 'Para quem já brigou com o borrow checker pelo menos uma vez. A trilha segue um arquivo .rs por dentro do rustc e termina nos bytes que ele deixa na memória.',
  source: `Código do Rust ${RUST_VERSION},`,
  commit: `https://github.com/rust-lang/rust/commit/${RUST_COMMIT}`,
  parts: [
    { title: 'Do texto às perguntas', text: 'O caminho de um arquivo .rs, as macros que somem cedo e um compilador que trabalha sob demanda.' },
    { title: 'Tipos e donos', text: 'Como o rustc descobre o que você não escreveu e por que ele recusa o seu empréstimo.' },
    { title: 'Até a máquina', text: 'Quem chama o drop, quantas cópias tem uma função genérica e onde o LLVM entra.' },
    { title: 'No seu programa', text: 'O que sobra na memória depois de compilado: bytes de struct, de enum e de future.' },
  ],
};
