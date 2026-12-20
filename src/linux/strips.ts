import type { Cell, StripScene } from '~/diagrams/strip/strip';

const words = (list: [number, string, Cell['k']][]): Cell[] => {
  let at = 0;
  return list.map(([len, t, k]) => ({ at: (at += len) - len, len, t, k }));
};
const page = [
  words([[4, 'flags', 'a'], [8, 'lru', 'b'], [4, 'mapping', 'a'], [4, 'index', 'b'], [4, 'private', 'a'], [2, '', 'b'], [2, '', 'a'], [4, 'cgroup', 'b']]),
  words([[4, 'flags', 'a'], [8, 'buddy_list', 'b'], [8, '', 'a'], [4, 'ordem', 'b'], [2, '', 'a'], [2, '', 'b'], [4, '', 'a']]),
  words([[4, 'flags', 'a'], [4, 'primeira', 'b'], [16, '', 'a'], [2, '', 'b'], [2, '', 'a'], [4, '', 'b']]),
  words([[4, 'flags', 'a'], [4, 'cache', 'b'], [8, 'slab_list', 'a'], [4, 'freelist', 'b'], [4, 'contagem', 'a'], [2, '', 'b'], [2, '', 'a'], [4, 'donos', 'b']]),
];
const upto = (n: number) => page.slice(0, n).flat().length;
const object = (i: number, free: boolean): Cell[] => free
  ? [{ at: i * 8, len: 4, t: '', k: 'a' }, { at: i * 8 + 4, len: 1, t: '', k: 'c' }, { at: i * 8 + 5, len: 3, t: '', k: 'a' }]
  : [{ at: i * 8, len: 8, t: 'em uso', k: 'b' }];
const slab = [true, false, true, true, false, true].flatMap((f, i) => object(i, f));

export const LINUX_STRIPS: Record<string, StripScene> = {
  'lx-espaco': {
    label: 'Os endereços de 64 bits e as duas partes que podem ser usadas', unit: 30, slots: 32, scale: 'fora de escala',
    cells: [{ at: 0, len: 9, t: 'processo', k: 'b' }, { at: 23, len: 9, t: 'kernel', k: 'a' }],
    frames: [
      { tab: 'o processo', shown: 2, hot: [0], marks: [{ at: 0, t: '0' }, { at: 9, t: '00007fffffffffff' }], note: 'A metade de baixo tem 128 TB. Cada processo tem a sua, com o próprio código, os próprios dados e as bibliotecas.' },
      { tab: 'o intervalo', shown: 2, marks: [{ at: 9, t: 'bit 47 desligado' }, { at: 23, t: 'bit 47 ligado' }], note: 'Os endereços do meio não seguem a regra de repetir o bit 47. O processador recusa qualquer acesso a eles, antes mesmo de olhar as tabelas.' },
      { tab: 'o kernel', shown: 2, hot: [1], marks: [{ at: 23, t: 'ffff800000000000' }], note: 'A metade de cima também tem 128 TB e é igual em todos os processos. Um programa que tenta acessá-la recebe um erro.' },
    ],
  },
  'lx-pte': {
    label: 'Os bits de uma entrada da tabela de páginas', unit: 15, slots: 64, scale: 'cada quadrado é um bit',
    cells: [...Array.from({ length: 12 }, (_, i) => ({ at: i, len: 1, t: '', k: i % 2 ? 'a' : 'b' })), { at: 12, len: 40, t: 'número da página física', k: 'c' }, { at: 52, len: 11, t: '', k: 'a' }, { at: 63, len: 1, t: '', k: 'b' }],
    frames: [
      { tab: 'presença', shown: 15, hot: [0], marks: [{ at: 0, t: 'Present' }], note: 'Se o bit 0 está desligado, a entrada não vale, e o acesso gera uma falta de página.' },
      { tab: 'permissões', shown: 15, hot: [1, 2, 14], marks: [{ at: 1, t: 'escrita, programa' }, { at: 63, t: 'não executar' }], note: 'O bit 1 permite escrever. O bit 2 permite o acesso por programas, e não só pelo kernel. O bit 63 proíbe que o conteúdo seja executado como código.' },
      { tab: 'uso', shown: 15, hot: [5, 6], marks: [{ at: 5, t: 'Accessed, Dirty' }], note: 'O processador liga o bit 5 quando a página é acessada e o bit 6 quando é alterada.' },
      { tab: 'a página', shown: 15, hot: [12], marks: [{ at: 12, t: 'bit 12' }, { at: 52, t: 'bit 52' }], note: 'O número da página física ocupa até 40 bits. Multiplicado por 4.096, ele dá o endereço físico em que a página começa.' },
    ],
  },
  'lx-page': {
    label: 'Os 64 bytes de uma struct page', unit: 30, slots: 32, scale: 'cada quadrado vale 2 bytes',
    cells: page.flat(),
    frames: [
      { tab: 'em um programa', shown: upto(1), marks: [{ at: 24, t: '_mapcount' }], note: 'Página de um programa ou de um arquivo. O campo mapping leva ao dono, e o index diz em que posição dele a página está. O lru a liga às listas da parte 5.' },
      { tab: 'livre', shown: upto(2), marks: [{ at: 24, t: 'page_type' }], note: 'Página livre no buddy. Os bytes da lru passam a ligá-la à lista de blocos livres, e o private guarda a ordem do bloco.' },
      { tab: 'em um bloco', shown: upto(3), marks: [{ at: 4, t: 'aponta para a primeira' }], note: 'Página que faz parte de um bloco maior, sem ser a primeira. O que importa nela é encontrar a primeira, onde estão os dados do bloco.' },
      { tab: 'no SLUB', shown: upto(4), marks: [{ at: 16, t: 'a lista de livres' }], note: 'Página de um slab. Os mesmos bytes dizem a que cache ela pertence, qual é o primeiro objeto livre e quantos estão em uso.' },
    ],
  },
  'lx-freelist': {
    label: 'Um slab com seis objetos de 64 bytes', unit: 20, slots: 48, scale: 'cada quadrado vale 8 bytes',
    cells: slab,
    frames: [
      { tab: 'a ficha', shown: 14, hot: [7, 8, 9], marks: [{ at: 24, t: 'freelist' }], note: 'O campo freelist da ficha aponta para o quarto objeto, o primeiro da lista.' },
      { tab: 'próximo', shown: 14, hot: [8], marks: [], arc: [28.5, 4.5], note: 'No meio do quarto objeto está o endereço do próximo livre, que é o primeiro do slab. A ordem foi sorteada.' },
      { tab: 'próximo', shown: 14, hot: [1], marks: [], arc: [4.5, 44.5], note: 'O primeiro objeto aponta para o sexto.' },
      { tab: 'próximo', shown: 14, hot: [12], marks: [], arc: [44.5, 20.5], note: 'O sexto aponta para o terceiro.' },
      { tab: 'o fim', shown: 14, hot: [5], marks: [{ at: 20, t: 'nulo', k: 'hit' }], note: 'O terceiro guarda nulo, e a lista termina. Os dois objetos em uso não aparecem nela, e o SLUB não tem nenhum registro de onde eles estão.' },
    ],
  },
  'lx-redzone': {
    label: 'Os 256 bytes ocupados por um objeto com a depuração ligada', unit: 30, slots: 32, scale: 'cada quadrado vale 8 bytes',
    cells: words([[8, 'red zone', 'a'], [8, 'objeto', 'c'], [1, '', 'a'], [1, '', 'b'], [8, 'quem usou', 'a'], [1, '', 'b'], [5, 'sobra', 'a']]),
    frames: [
      { tab: 'o objeto', shown: 7, hot: [1], marks: [{ at: 8, t: '6b quando livre' }], note: 'Os 64 bytes que o programa recebe. Enquanto o objeto está livre, ficam cheios de 6b, e o último byte é a5.' },
      { tab: 'os limites', shown: 7, hot: [0, 2], marks: [{ at: 0, t: 'antes' }, { at: 16, t: 'depois' }], note: 'As red zones cercam o objeto. Elas contêm cc enquanto ele está em uso e bb enquanto está livre. Qualquer outro valor denuncia uma escrita fora do lugar.' },
      { tab: 'a lista', shown: 7, hot: [3], marks: [{ at: 17, t: 'ponteiro' }], note: 'O ponteiro para o próximo livre sai de dentro do objeto, que agora precisa manter os bytes 6b intactos.' },
      { tab: 'o histórico', shown: 7, hot: [4, 5], marks: [{ at: 18, t: 'pedido e devolução' }], note: 'Quem pediu e quem devolveu por último, com o processo, a CPU e o instante. Logo depois vem o tamanho que foi pedido ao kmalloc.' },
    ],
  },
  'lx-cgroup': {
    label: 'O consumo de memória de um grupo e os seus limites', unit: 30, slots: 32, scale: 'o consumo cresce para a direita',
    cells: [{ at: 0, len: 6, t: 'garantida', k: 'c' }, { at: 6, len: 6, t: 'protegida', k: 'b' }, { at: 12, len: 10, t: 'uso comum', k: 'a' }, { at: 22, len: 7, t: 'com atraso', k: 'b' }],
    frames: [
      { tab: 'memory.min', shown: 1, hot: [0], marks: [{ at: 6, t: 'min' }], note: 'Até este valor, nenhuma página do grupo é recuperada, mesmo que falte memória na máquina.' },
      { tab: 'memory.low', shown: 2, hot: [1], marks: [{ at: 12, t: 'low' }], note: 'Até aqui, as páginas do grupo só são recuperadas se os outros grupos não tiverem mais o que ceder.' },
      { tab: 'memory.high', shown: 4, hot: [3], marks: [{ at: 22, t: 'high' }], note: 'Passando deste valor, os processos recuperam memória do próprio grupo e sofrem pausas, que aumentam com o excesso. Ninguém é encerrado.' },
      { tab: 'memory.max', shown: 4, marks: [{ at: 29, t: 'max', k: 'hit' }], note: 'O consumo não passa daqui. Se a recuperação não liberar espaço, o OOM killer encerra um processo do grupo.' },
    ],
  },
};
