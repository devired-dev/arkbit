import type { Track } from '~/lesson/track';
import { JDK_COMMIT, JDK_VERSION } from './source.mjs';

export const JVM: Track = {
  name: 'JVM',
  base: '/jvm/',
  dir: 'jvm',
  slugPrefix: 'jvm-',
  title: 'JVM por dentro',
  description: 'Trilha sobre o HotSpot, a máquina virtual do OpenJDK: bytecode, classes, interpretador, lambdas, exceções, compiladores C1 e C2, coletores de lixo, modelo de memória, código nativo e ferramentas.',
  intro: 'A JVM é o programa que roda Java, Kotlin, Scala e várias outras linguagens. Nesta trilha, abrimos o HotSpot, que é a JVM do OpenJDK, para entender o que ele faz com o seu código. Basta já ter programado em alguma linguagem. O C++ a gente explica quando aparecer.',
  source: `Código do OpenJDK ${JDK_VERSION},`,
  commit: `https://github.com/openjdk/jdk25u/commit/${JDK_COMMIT}`,
  parts: [
    { title: 'Do arquivo ao bytecode', text: 'O que o javac grava no arquivo .class, o que ele deixa de fora e o que a JVM confere antes de aceitar uma classe.' },
    { title: 'Rodando', text: 'Como o interpretador executa cada instrução, como a JVM encontra o método certo e o que acontece na pilha quando algo dá errado.' },
    { title: 'Os dados na memória', text: 'O formato de um objeto e de uma String, e tudo o que o processo guarda além da heap.' },
    { title: 'Ficando rápido', text: 'Os dois compiladores que trabalham enquanto o programa roda, o que eles conseguem melhorar e o que acontece quando erram um palpite.' },
    { title: 'Criar e coletar', text: 'Como um objeto nasce, como o G1 encontra o que ainda está em uso e quando vale a pena trocar de coletor.' },
    { title: 'Várias threads', text: 'Parar o programa inteiro, disputar um lock, garantir que uma thread veja o que a outra fez e ter cem mil threads ao mesmo tempo.' },
    { title: 'A JVM no dia a dia', text: 'Chamar bibliotecas em C, iniciar mais rápido e investigar um programa que está lento, travado ou que caiu.' },
  ],
};
