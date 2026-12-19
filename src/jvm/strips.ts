import type { StripScene } from '~/diagrams/strip/strip';

export const JVM_STRIPS: Record<string, StripScene> = {
  'j-objeto': {
    label: 'Um objeto Pessoa na memória', unit: 30, slots: 32, scale: 'cada quadrado é um byte',
    cells: [
      { at: 0, len: 8, t: 'mark word', k: 'a' }, { at: 8, len: 4, t: 'klass', k: 'b' },
      { at: 12, len: 4, t: 'idade', k: 'c' }, { at: 16, len: 8, t: 'id', k: 'c' }, { at: 24, len: 1, t: 'a', k: 'c' }, { at: 25, len: 1, t: 'n', k: 'c' }, { at: 28, len: 4, t: 'nome', k: 'c' },
    ],
    frames: [
      { tab: 'cabeçalho', shown: 2, hot: [0, 1], marks: [{ at: 12, t: '12 bytes' }], note: 'Todo objeto começa com um cabeçalho. O mark word guarda o estado do lock, o hash e a idade para o coletor. O klass diz de que classe ele é.' },
      { tab: 'primitivos', shown: 6, hot: [2, 3, 4, 5], marks: [{ at: 12, t: 'campos' }], note: 'O long precisa começar num múltiplo de 8, e o 12 não serve. Em vez de desperdiçar o espaço, a JVM encaixa ali o int idade. Os campos a (ativo) e n (nota) ocupam um byte cada.' },
      { tab: 'referência', shown: 7, hot: [6], marks: [{ at: 28, t: 'nome' }], note: 'A referência para a String vem por último. Ela tem 4 bytes e começa em 28, porque também precisa ficar alinhada. Sobram 2 bytes vazios antes dela.' },
    ],
  },
  'j-tlab': {
    label: 'Duas threads criando objetos no eden', unit: 48, slots: 20, scale: 'um pedaço do eden',
    cells: [
      { at: 0, len: 2, t: 'A', k: 'a' }, { at: 10, len: 3, t: 'B', k: 'b' },
      { at: 2, len: 3, t: 'A', k: 'a' }, { at: 13, len: 2, t: 'B', k: 'b' },
    ],
    frames: [
      { tab: 'cada uma no seu', shown: 2, marks: [{ at: 2, t: 'topo de A' }, { at: 10, t: 'começo da área de B', k: 'hit' }], note: 'A thread A recebeu a metade da esquerda e a thread B, a da direita. Cada área dessas se chama TLAB.' },
      { tab: 'criar', shown: 4, hot: [2, 3], marks: [{ at: 5, t: 'topo de A' }, { at: 15, t: 'topo de B' }], note: 'As duas criam um objeto ao mesmo tempo. Cada uma empurra o próprio topo, sem esperar a outra.' },
      { tab: 'não coube', shown: 4, marks: [{ at: 5, t: 'topo de A' }, { at: 10, t: 'fim', k: 'hit' }], note: 'Quando o próximo objeto não cabe, a thread pede outro TLAB. Só nessa hora ela precisa se entender com as outras.' },
    ],
  },

  'j-class': {
    label: 'As partes do Ola.class', unit: 30, slots: 31, scale: 'cada quadrado vale 15 bytes',
    cells: [
      { at: 0, len: 1, t: '', k: 'c' }, { at: 1, len: 21, t: 'constant pool', k: 'b' }, { at: 22, len: 1, t: '', k: 'c' }, { at: 23, len: 7, t: 'métodos', k: 'a' }, { at: 30, len: 1, t: '', k: 'c' },
    ],
    frames: [
      { tab: 'começo', shown: 5, hot: [0], marks: [{ at: 0, t: 'CAFEBABE' }], note: 'Dez bytes: a assinatura, a versão e o tamanho da tabela que vem a seguir.' },
      { tab: 'constant pool', shown: 5, hot: [1], marks: [{ at: 1, t: 'byte 10' }], note: 'Todos os nomes e textos do programa, com 31 entradas. São 317 bytes.' },
      { tab: 'classe', shown: 5, hot: [2], marks: [{ at: 22, t: 'byte 327' }], note: 'Mais dez bytes para dizer que a classe é pública, se chama Ola, herda de Object e não tem interfaces nem campos.' },
      { tab: 'métodos', shown: 5, hot: [3], marks: [{ at: 23, t: 'byte 337' }], note: 'O main e o construtor, que o javac criou sozinho. Os dois métodos, com todas as tabelas, somam 118 bytes.' },
      { tab: 'fim', shown: 5, hot: [4], marks: [{ at: 30, t: 'byte 455' }], note: 'Um atributo com o nome do arquivo de origem, Ola.java.' },
    ],
  },
  'j-quadro': {
    label: 'Um quadro do interpretador', unit: 56, slots: 17, scale: 'cada quadrado tem 8 bytes',
    cells: [
      { at: 0, len: 3, t: 'variáveis', k: 'b' }, { at: 3, len: 4, t: 'como voltar', k: 'a' }, { at: 7, len: 4, t: 'qual método', k: 'a' }, { at: 11, len: 3, t: 'onde está', k: 'a' }, { at: 14, len: 3, t: 'operandos', k: 'c' },
    ],
    frames: [
      { tab: 'antes', shown: 1, hot: [0], marks: [{ at: 3, t: 'topo da pilha' }], note: 'Quem chama já deixou os argumentos na pilha. Eles passam a ser as primeiras variáveis locais do método novo, sem cópia. O total varia de um método para outro.' },
      { tab: 'anotações', shown: 4, hot: [1, 2, 3], marks: [{ at: 14, t: 'topo da pilha' }], note: 'A JVM escreve os onze valores: o endereço de retorno e o quadro anterior, o método, a classe, o cache de constantes e a instrução atual.' },
      { tab: 'rodando', shown: 5, hot: [4], marks: [{ at: 17, t: 'topo da pilha' }], note: 'Daqui para a frente fica a pilha de operandos, que cresce e encolhe conforme as instruções executam.' },
    ],
  },
  'j-guarda': {
    label: 'As zonas no fim da pilha', unit: 30, slots: 32, scale: 'cada quadrado é uma página de 4 KB',
    cells: [
      { at: 0, len: 1, t: '', k: 'c' }, { at: 1, len: 2, t: '', k: 'b' }, { at: 3, len: 1, t: '', k: 'a' }, { at: 28, len: 4, t: 'em uso', k: 'a' }, { at: 8, len: 20, t: 'zona de sombra', k: 'b' }, { at: 18, len: 14, t: 'em uso', k: 'a' },
    ],
    frames: [
      { tab: 'normal', shown: 5, hot: [4], marks: [{ at: 28, t: 'topo' }], note: 'Antes de rodar, o método toca a pilha 20 páginas adiante. Todas estão livres, e ele segue.' },
      { tab: 'fundo demais', shown: 6, hot: [1], marks: [{ at: 2, t: 'a escrita cai aqui', k: 'hit' }, { at: 18, t: 'topo' }], arc: [18, 2], note: 'A pilha cresceu, e agora a escrita cai na zona amarela, que tem 2 páginas. O sistema avisa a JVM, e ela lança o StackOverflowError.' },
      { tab: 'reservada', shown: 6, hot: [2], marks: [{ at: 3, t: '1 página' }], note: 'Esta página fica guardada para métodos do JDK que precisam terminar o que começaram. Para os outros, conta como parte da amarela.' },
      { tab: 'vermelha', shown: 6, hot: [0], marks: [{ at: 0, t: '1 página', k: 'hit' }], note: 'O último recurso. Se algo chegar até aqui, a JVM escreve um relatório de erro e encerra o processo.' },
    ],
  },
  'j-string': {
    label: 'Os bytes de duas strings', unit: 43, slots: 22, scale: 'cada quadrado é um byte',
    cells: [
      { at: 0, len: 1, t: 'c', k: 'a' }, { at: 1, len: 1, t: 'o', k: 'a' }, { at: 2, len: 1, t: 'r', k: 'a' }, { at: 3, len: 1, t: 'a', k: 'a' }, { at: 4, len: 1, t: 'ç', k: 'b' }, { at: 5, len: 1, t: 'ã', k: 'b' }, { at: 6, len: 1, t: 'o', k: 'a' },
      { at: 0, len: 2, t: 'p', k: 'a' }, { at: 2, len: 2, t: 'r', k: 'a' }, { at: 4, len: 2, t: 'e', k: 'a' }, { at: 6, len: 2, t: 'ç', k: 'a' }, { at: 8, len: 2, t: 'o', k: 'a' }, { at: 10, len: 2, t: ':', k: 'a' }, { at: 12, len: 2, t: ' ', k: 'a' }, { at: 14, len: 2, t: '1', k: 'a' }, { at: 16, len: 2, t: '0', k: 'a' }, { at: 18, len: 2, t: ' ', k: 'a' }, { at: 20, len: 2, t: '€', k: 'c' },
    ],
    frames: [
      { tab: 'coração', shown: 7, hot: [4, 5], marks: [{ at: 7, t: '7 bytes' }], note: 'O ç e o ã fazem parte do Latin-1, então cada letra ocupa um byte. O coder vale 0.' },
      { tab: 'preço: 10 €', shown: 18, hot: [17], marks: [{ at: 22, t: '22 bytes' }], note: 'O € não existe no Latin-1. O texto inteiro passa a usar dois bytes por letra, até nas que caberiam em um. O coder vale 1.' },
    ],
  },
  'j-vetor': {
    label: 'Somando um array com e sem vetores', unit: 60, slots: 16, scale: 'cada quadrado é um int',
    cells: [{ at: 0, len: 1, t: '0', k: 'a' }, { at: 1, len: 1, t: '1', k: 'a' }, { at: 2, len: 1, t: '2', k: 'a' }, { at: 3, len: 1, t: '3', k: 'a' }, { at: 4, len: 1, t: '4', k: 'a' }, { at: 5, len: 1, t: '5', k: 'a' }, { at: 6, len: 1, t: '6', k: 'a' }, { at: 7, len: 1, t: '7', k: 'a' }, { at: 8, len: 1, t: '8', k: 'a' }, { at: 9, len: 1, t: '9', k: 'a' }, { at: 10, len: 1, t: '10', k: 'a' }, { at: 11, len: 1, t: '11', k: 'a' }, { at: 12, len: 1, t: '12', k: 'a' }, { at: 13, len: 1, t: '13', k: 'a' }, { at: 14, len: 1, t: '14', k: 'a' }, { at: 15, len: 1, t: '15', k: 'a' }],
    frames: [
      { tab: 'um por vez', shown: 16, hot: [0], marks: [{ at: 0, t: 'i' }], arc: [0, 1], note: 'Sem vetores, cada volta lê um número de b e um de c, soma e grava em a.' },
      { tab: 'oito por vez', shown: 16, hot: [0, 1, 2, 3, 4, 5, 6, 7], marks: [{ at: 0, t: 'ymm0' }], arc: [0, 8], note: 'O registrador ymm0 tem 32 bytes e guarda oito números. Uma instrução soma todos.' },
      { tab: 'os próximos', shown: 16, hot: [8, 9, 10, 11, 12, 13, 14, 15], marks: [{ at: 8, t: 'ymm0' }], note: 'A segunda cópia do corpo cuida dos oito seguintes. Se sobrarem menos de oito no fim do array, o laço final termina um por um.' },
    ],
  },
  'j-cartoes': {
    label: 'Cartões de uma região antiga', unit: 48, slots: 20, scale: 'cada quadrado é um cartão de 512 bytes',
    cells: [{ at: 0, len: 1, t: '', k: 'a' }, { at: 1, len: 1, t: '', k: 'a' }, { at: 2, len: 1, t: '', k: 'a' }, { at: 3, len: 1, t: '', k: 'a' }, { at: 4, len: 1, t: '', k: 'a' }, { at: 5, len: 1, t: '', k: 'a' }, { at: 6, len: 1, t: '', k: 'a' }, { at: 7, len: 1, t: '', k: 'a' }, { at: 8, len: 1, t: '', k: 'a' }, { at: 9, len: 1, t: '', k: 'a' }, { at: 10, len: 1, t: '', k: 'a' }, { at: 11, len: 1, t: '', k: 'a' }, { at: 12, len: 1, t: '', k: 'a' }, { at: 13, len: 1, t: '', k: 'a' }, { at: 14, len: 1, t: '', k: 'a' }, { at: 15, len: 1, t: '', k: 'a' }, { at: 16, len: 1, t: '', k: 'a' }, { at: 17, len: 1, t: '', k: 'a' }, { at: 18, len: 1, t: '', k: 'a' }, { at: 19, len: 1, t: '', k: 'a' }, { at: 13, len: 1, t: '', k: 'c' }],
    frames: [
      { tab: 'escrever', shown: 20, hot: [13], marks: [{ at: 13, t: 'a.campo = b' }], note: 'O programa guarda, num objeto desta região, uma referência para outra. O cartão que contém o campo é marcado como sujo.' },
      { tab: 'anotar', shown: 21, marks: [{ at: 13, t: 'entra no remembered set' }], note: 'Uma thread da JVM lê só este cartão, encontra a referência e anota o número dele na região de destino. O cartão volta a ficar limpo.' },
      { tab: 'coletar', shown: 21, hot: [20], marks: [{ at: 13, t: 'lê só este', k: 'hit' }], note: 'Quando a região de destino for coletada, o G1 consulta a anotação e vem direto aqui. Os outros cartões ficam de fora.' },
    ],
  },
  'j-cor': {
    label: 'Os bits de metadados de um ponteiro do ZGC', unit: 60, slots: 16, scale: 'cada quadrado é um bit',
    cells: [{ at: 0, len: 4, t: 'remapeado', k: 'b' }, { at: 4, len: 2, t: 'antiga', k: 'a' }, { at: 6, len: 2, t: 'jovem', k: 'a' }, { at: 8, len: 2, t: 'final', k: 'a' }, { at: 10, len: 2, t: 'lembra', k: 'a' }, { at: 12, len: 4, t: 'zeros', k: 'c' }],
    frames: [
      { tab: 'ler', shown: 6, hot: [0], marks: [{ at: 0, t: 'testado em cada leitura' }], note: 'Estes 4 bits dizem se o endereço já foi atualizado desde a última mudança. É só o que uma leitura precisa testar.' },
      { tab: 'marcar', shown: 6, hot: [1, 2, 3], marks: [{ at: 4, t: 'marcação' }], note: 'O coletor registra aqui que já passou por esta referência, separando objetos antigos e jovens. Um dos pares cuida dos alcançados só por finalizadores.' },
      { tab: 'escrever', shown: 6, hot: [4], marks: [{ at: 10, t: 'lembrados' }], note: 'O ZGC também coleta os jovens com mais frequência. Estes bits ajudam a lembrar quais campos antigos apontam para eles.' },
    ],
  },
};
