import type { Track } from '~/lesson/track';
import { RUST_COMMIT, RUST_VERSION } from './source.mjs';

export const RUST: Track = {
  name: 'Rust',
  base: '/rust/',
  dir: 'rust',
  slugPrefix: 'rust-',
  title: 'Rust por dentro',
  description: 'Trilha sobre o rustc, o compilador do Rust: lexer, parser, macros, HIR, queries, compilação incremental, inferência de tipos, traits, borrow checker, MIR, LLVM, linker e bootstrap.',
  intro: 'O rustc é o programa que transforma o seu código Rust em um executável. Nesta trilha, seguimos um programa de nove linhas por todas as etapas dele, do texto ao binário, lendo o código do próprio compilador. Basta já ter escrito um pouco de Rust. Os termos de compiladores são explicados quando aparecem.',
  source: `Código do Rust ${RUST_VERSION},`,
  commit: `https://github.com/rust-lang/rust/commit/${RUST_COMMIT}`,
  parts: [
    { title: 'Do texto aos nomes', text: 'Como o rustc começa a trabalhar, separa o texto em tokens, monta uma árvore, abre as macros e descobre a que cada nome se refere.' },
    { title: 'Um compilador feito de perguntas', text: 'A árvore simplificada que o resto do compilador usa, o sistema que calcula cada resposta uma vez só e como a segunda compilação aproveita a primeira.' },
    { title: 'Tipos', text: 'Como o rustc descobre os tipos que você não escreveu, escolhe o método de uma chamada, prova que um trait vale e encontra o caso que falta em um match.' },
    { title: 'A MIR e os empréstimos', text: 'O programa em instruções simples. É nessa forma que o rustc confere os empréstimos, decide onde destruir cada valor, calcula constantes, divide funções async e otimiza.' },
    { title: 'Até o executável', text: 'Onde cada campo fica na memória, quais cópias das funções genéricas são geradas, o que o LLVM faz com elas e como o linker junta tudo.' },
    { title: 'Em volta do compilador', text: 'Como as mensagens de erro são montadas, como o rustc compila a si mesmo e o que dá para trocar no lugar do LLVM.' },
  ],
};
