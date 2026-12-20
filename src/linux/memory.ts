import type { MemoryScene } from '~/diagrams/memory/memory';

const cells = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const hash = (i: number) => {
  let h = Math.imul(i + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32;
};
const size = (asked: number, got: number) => {
  const used = Math.ceil(asked / 8);
  return 'b'.repeat(used) + 'a'.repeat(got / 8 - used) + ' '.repeat(128 - got / 8);
};
const slabs = (step: number) => cells(12 * 39, (i) => {
  const slab = Math.floor(i / 39), k = i % 39;
  if (step === 0) return '#';
  if (step === 1) return k === (slab * 17 + 5) % 39 || (slab % 2 && k === (slab * 11 + 20) % 39) ? '#' : hash(i) < 0.07 ? 'b' : '.';
  return slab % 3 === 1 ? (hash(i) < 0.24 ? 'b' : '.') : ' ';
});
const watermark = (free: number) => cells(32, (i) => (i >= free ? '.' : i < 14 ? '~' : i < 17 ? 'b' : i < 21 ? '=' : '#'));
const fixed = [5, 22, 41, 50, 75, 82, 108, 119];
const moving = (i: number) => !fixed.includes(i) && hash(i + 40) < 0.34;
const movable = [...Array(128).keys()].filter(moving).length;
const compacted = cells(128, (i) => (fixed.includes(i) ? '~' : i >= 128 - movable - fixed.filter((f) => f >= 128 - movable).length ? '#' : '.'));

export const LINUX_MEMORY: Record<string, MemoryScene> = {
  'lx-vma': {
    h: 82, regions: [{ name: 'as 12 páginas pedidas', x: 0, y: 34, cols: 12, rows: 1, w: 78, h: 40 }],
    legend: [['#', 'primeira VMA'], ['c', 'segunda VMA'], ['b', 'terceira VMA']],
    frames: [
      { tab: 'mmap', cells: ['#'.repeat(12)], note: 'As 12 páginas têm as mesmas permissões, e uma única VMA descreve todas.' },
      { tab: 'mprotect', cells: ['####ccccbbbb'], note: 'As quatro páginas do meio passam a ser só de leitura. Como uma VMA tem um único conjunto de permissões, a região é dividida em três.' },
      { tab: 'permissão de volta', cells: ['#'.repeat(12)], note: 'Com as permissões iguais outra vez, o kernel junta as três em uma.' },
      { tab: 'munmap', cells: ['####    bbbb'], note: 'Se as páginas do meio forem devolvidas, sobram duas VMAs, e os endereços entre elas deixam de ser válidos.' },
    ],
  },
  'lx-cow': {
    h: 226, regions: [
      { name: 'páginas do pai', x: 0, y: 34, cols: 3, rows: 1, w: 118, h: 40 },
      { name: 'páginas do filho', x: 480, y: 34, cols: 3, rows: 1, w: 118, h: 40 },
      { name: 'memória física', x: 0, y: 130, cols: 8, rows: 1, w: 118, h: 40 },
    ],
    legend: [['#', 'primeira página'], ['b', 'segunda'], ['~', 'terceira'], ['c', 'cópia da primeira'], ['.', 'livre']],
    frames: [
      { tab: 'antes', cells: ['#b~', '   ', '#b~.....'], note: 'O pai tem três páginas e pode escrever em todas.' },
      { tab: 'fork', cells: ['#b~', '#b~', '#b~.....'], note: 'O filho aponta para as mesmas três. Nenhuma foi copiada, e os dois perderam a permissão de escrita.' },
      { tab: 'o filho escreve', cells: ['#b~', 'cb~', '#b~c....'], note: 'O filho escreveu na primeira página. O kernel a copiou para um lugar novo e trocou só a entrada dele.' },
      { tab: 'o pai escreve', cells: ['#b~', 'cb~', '#b~c....'], note: 'O pai também passou por uma falta, mas já era o único a usar a primeira página. Recebeu a permissão de volta, sem cópia.' },
    ],
  },
  'lx-zonas': {
    h: 226, regions: [{ name: 'a RAM, dos endereços baixos para os altos', x: 0, y: 34, cols: 20, rows: 6, w: 46, h: 28 }],
    legend: [['~', 'DMA'], ['b', 'DMA32'], ['#', 'Normal'], ['x', 'ocupada']],
    frames: [
      { tab: 'as zonas', cells: ['~' + 'b'.repeat(22) + '#'.repeat(97)], note: 'A DMA tem 15 MB, menos que um quadrado. A DMA32 tem 2,8 GB, e a Normal fica com os 12,2 GB restantes.' },
      { tab: 'Normal cheia', cells: ['~' + 'b'.repeat(22) + 'x'.repeat(97)], note: 'Os pedidos comuns começam pela Normal. Quando ela não tem mais páginas, passam para a DMA32.' },
      { tab: 'a reserva', cells: ['~b' + 'x'.repeat(118)], note: 'Os pedidos comuns param antes de esgotar a DMA32. Ficam 49 MB guardados para quem só pode usar essa zona, menos da metade do quadrado que sobrou.' },
    ],
  },
  'lx-limites': {
    h: 78, regions: [{ name: 'páginas livres, mil por quadrado', x: 0, y: 34, cols: 32, rows: 1, w: 28, h: 40 }],
    legend: [['#', 'acima do high'], ['=', 'entre low e high'], ['b', 'entre min e low'], ['~', 'reserva'], ['.', 'já entregue']],
    frames: [
      { tab: 'folga', cells: [watermark(32)], note: 'Há 32 mil páginas livres, bem acima do limite high. Os pedidos são atendidos na primeira tentativa.' },
      { tab: 'low', cells: [watermark(17)], note: 'A quantidade livre caiu para o limite low. A kswapd acorda e começa a recuperar memória, sem atrasar ninguém.' },
      { tab: 'min', cells: [watermark(14)], note: 'Os pedidos foram mais rápidos que a kswapd. Só resta a reserva, e os pedidos comuns precisam recuperar memória antes de continuar.' },
      { tab: 'recuperada', cells: [watermark(21)], note: 'A quantidade livre voltou ao limite high. A kswapd para e volta a dormir.' },
    ],
  },
  'lx-buddy': {
    h: 82, regions: [{ name: 'um bloco de 16 páginas', x: 0, y: 34, cols: 16, rows: 1, w: 58, h: 40 }],
    legend: [['#', 'bloco livre de 16'], ['=', 'de 8'], ['a', 'de 4'], ['~', 'de 2'], ['b', 'de 1'], ['c', 'entregue']],
    frames: [
      { tab: 'inteiro', cells: ['#'.repeat(16)], note: 'Há um único bloco livre, de ordem 4.' },
      { tab: 'pede 1', cells: ['cb~~aaaa========'], note: 'Para entregar uma página, o bloco é dividido ao meio quatro vezes. As metades que sobram viram blocos livres de 8, 4, 2 e 1.' },
      { tab: 'pede outra', cells: ['cc~~aaaa========'], note: 'O segundo pedido encontra um bloco do tamanho exato e não divide nada.' },
      { tab: 'devolve a primeira', cells: ['bc~~aaaa========'], note: 'A página volta, mas a vizinha com quem ela formaria um bloco de 2 está em uso. Ela fica como um bloco de 1.' },
      { tab: 'devolve a segunda', cells: ['#'.repeat(16)], note: 'Agora as duas estão livres e se juntam. O bloco de 2 se junta ao vizinho, e assim até refazer o bloco de 16.' },
    ],
  },
  'lx-frag': {
    h: 246, regions: [{ name: '128 páginas, em 8 blocos de 16', x: 0, y: 34, cols: 16, rows: 8, w: 58, h: 23 }],
    legend: [['#', 'página que pode mudar de lugar'], ['~', 'página fixa'], ['.', 'livre']],
    frames: [
      { tab: 'recém-ligada', cells: ['~'.repeat(8) + '#'.repeat(24) + '.'.repeat(96)], note: 'A memória foi ocupada em sequência. Seis dos oito blocos estão inteiros.' },
      { tab: 'depois do uso', cells: [cells(128, (i) => (fixed.includes(i) ? '~' : moving(i) ? '#' : '.'))], note: 'Páginas foram entregues e devolvidas fora de ordem. Mais da metade está livre, mas nenhum bloco está inteiro.' },
      { tab: 'só compactar', cells: [compacted], note: 'As páginas móveis foram levadas para o fim. As fixas continuam onde estavam, e cada uma estraga o bloco em que ficou.' },
      { tab: 'com separação', cells: ['~'.repeat(8) + '.'.repeat(120 - movable) + '#'.repeat(movable)], note: 'Se as fixas tivessem sido reunidas desde o começo em um mesmo bloco, a compactação deixaria vários blocos inteiros.' },
    ],
  },
  'lx-tamanhos': {
    h: 160, regions: [{ name: 'o pedaço entregue, 8 bytes por quadrado', x: 0, y: 34, cols: 32, rows: 4, w: 28, h: 28 }],
    legend: [['b', 'pedido'], ['a', 'sobra']],
    frames: [
      { tab: '65 bytes', cells: [size(65, 96)], note: 'O pedido não cabe em 64 e vai para o cache de 96. Sobram 31 bytes.' },
      { tab: '97 bytes', cells: [size(97, 128)], note: 'Um byte a mais que 96 leva ao cache de 128. Sobram 31 bytes.' },
      { tab: '193 bytes', cells: [size(193, 256)], note: 'Acima de 192 só há potências de dois. Sobram 63 bytes.' },
      { tab: '600 bytes', cells: [size(600, 1024)], note: 'O tamanho seguinte a 512 é 1.024. Sobram 424 bytes, 41% do pedaço.' },
      { tab: '1.000 bytes', cells: [size(1000, 1024)], note: 'Este pedido quase preenche o pedaço de 1.024, e a sobra é de 24 bytes.' },
    ],
  },
  'lx-parciais': {
    h: 250, regions: [{ name: '12 slabs de 39 objetos', x: 0, y: 34, cols: 39, rows: 12, w: 22, h: 15 }],
    legend: [['#', 'em uso'], ['b', 'no estoque das CPUs'], ['.', 'livre no slab']],
    frames: [
      { tab: 'tudo alocado', cells: [slabs(0)], note: 'Os 10 mil objetos ocupam 257 slabs. Os doze do desenho estão cheios.' },
      { tab: 'devolve 95%', cells: [slabs(1)], note: 'Cada slab ainda tem um ou dois objetos em uso, e alguns no estoque das CPUs. Nenhum pode ser devolvido.' },
      { tab: 'devolve o resto', cells: [slabs(2)], note: 'Nenhum objeto está em uso, mas 720 continuam nos sheaves. Dos 257 slabs, 81 ficam presos por causa deles.' },
      { tab: 'shrink', cells: [' '.repeat(12 * 39)], note: 'Os estoques foram esvaziados. Todos os slabs ficaram livres e voltaram ao buddy.' },
    ],
  },
  'lx-vmalloc': {
    h: 178, regions: [
      { name: 'endereços virtuais', x: 0, y: 34, cols: 5, rows: 1, w: 58, h: 40 },
      { name: 'páginas físicas', x: 0, y: 130, cols: 24, rows: 1, w: 38, h: 40 },
    ],
    legend: [['#', 'página 1'], ['b', 'página 2'], ['~', 'página 3'], ['a', 'página 4'], ['c', 'página 5'], ['x', 'de outros'], ['.', 'livre']],
    frames: [
      { tab: 'no teste', cells: ['#b~ac', '..xc..xx.x..xx#b~axx..x.'], note: 'O kernel encontrou um bloco de quatro páginas e completou com uma avulsa.' },
      { tab: 'memória fragmentada', cells: ['#b~ac', '~xxax.xxcxx#xx.xxbxxx.xx'], note: 'Sem blocos maiores, cada página vem de um lugar. Os endereços virtuais continuam em sequência.' },
      { tab: 'kmalloc', cells: ['#b~ac', 'xx..x.xx#b~ac...xx.x..xx'], note: 'O kmalloc exige páginas vizinhas. Como os blocos têm tamanhos fixos, cinco páginas ocupam um bloco de oito, e três ficam sem uso.' },
    ],
  },
  'lx-geracoes': {
    h: 230, regions: ['geração 9', 'geração 8', 'geração 7'].map((name, i) => ({ name, x: 0, y: 34 + i * 70, cols: 12, rows: 1, w: 78, h: 30 })),
    legend: [['#', 'página'], ['c', 'usada desde a última volta'], ['.', 'lugar vazio']],
    frames: [
      { tab: 'início', cells: ['.'.repeat(12), '.......#####', '#######.....'], note: 'Restam duas gerações. A 7 é a mais velha, e as páginas dela serão as primeiras a sair.' },
      { tab: 'acessos', cells: ['.'.repeat(12), '.......#c###', '#c##c##.....'], note: 'Os programas usaram três páginas. O processador ligou o bit Accessed na entrada de cada uma.' },
      { tab: 'envelhecimento', cells: ['.#..#...#...', '.......#.###', '#.##.##.....'], note: 'O kernel percorreu as tabelas, apagou os bits e passou as três para a geração 9, que acaba de ser criada.' },
      { tab: 'recuperação', cells: ['.#..#...#...', '.......#.###', '.'.repeat(12)], note: 'As cinco páginas que sobraram na geração 7 foram recuperadas. Ela deixou de existir, e a 8 passou a ser a mais velha.' },
    ],
  },
  'lx-meminfo': {
    h: 226, regions: [{ name: 'os 15,0 GB administrados pelo kernel', x: 0, y: 34, cols: 20, rows: 6, w: 46, h: 28 }],
    legend: [['#', 'programas'], ['b', 'arquivos'], ['~', 'SLUB'], ['a', 'outros usos'], ['.', 'livre']],
    frames: [
      { tab: 'uso atual', cells: ['#'.repeat(27) + 'b'.repeat(52) + '~'.repeat(16) + 'a'.repeat(11) + '.'.repeat(14)], note: 'Só 14 quadrados estão vazios. O page cache ocupa 52, quase metade da memória.' },
      { tab: 'disponível', cells: ['#'.repeat(27) + '.'.repeat(52) + '~'.repeat(4) + '.'.repeat(12) + 'a'.repeat(11) + '.'.repeat(14)], note: 'Quase todo o page cache e boa parte dos slabs podem ser liberados. O kernel estima em 9,4 GB, um pouco menos do que aparece aqui, porque desconta as reservas e os arquivos que não podem ser descartados.' },
    ],
  },
};
