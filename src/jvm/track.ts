import type { Track } from '~/lesson/track';
import { JDK_COMMIT, JDK_VERSION } from './source.mjs';

export const JVM: Track = {
  name: 'JVM',
  base: '/jvm/',
  dir: 'jvm',
  slugPrefix: 'jvm-',
  title: 'JVM por dentro',
  description: 'Trilha sobre o HotSpot, a máquina virtual do OpenJDK: bytecode, carregamento de classes, interpretador, compiladores C1 e C2, G1, locks e threads virtuais.',
  intro: 'A JVM é o programa que roda Java, Kotlin, Scala e várias outras linguagens. Nesta trilha, abrimos o HotSpot, que é a JVM do OpenJDK, para entender o que ele faz com o seu código. Basta já ter programado em alguma linguagem. O C++ a gente explica quando aparecer.',
  source: `Código do OpenJDK ${JDK_VERSION},`,
  commit: `https://github.com/openjdk/jdk25u/commit/${JDK_COMMIT}`,
  parts: [
    { title: 'Do arquivo ao bytecode', text: 'O que o javac gera, como é essa linguagem intermediária e o que a JVM confere antes de aceitar uma classe.' },
    { title: 'Rodando', text: 'Como o interpretador executa cada instrução, como a JVM acha o método certo e como um objeto fica na memória.' },
    { title: 'Ficando rápido', text: 'Os dois compiladores que trabalham enquanto o programa roda, o que eles conseguem melhorar e o que acontece quando erram um palpite.' },
    { title: 'Memória e threads', text: 'Criar objetos, coletar lixo, parar todas as threads, disputar um lock e ter cem mil threads ao mesmo tempo.' },
  ],
};
