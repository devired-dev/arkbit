import type { Track } from '~/lesson/track';
import { LX_COMMIT } from '../source.mjs';

export const MM: Track = {
  name: 'Memória do Linux',
  base: '/linux/mm/',
  dir: 'linux/mm',
  slugPrefix: 'linux-',
  title: 'A memória do Linux por dentro',
  description: 'Trilha sobre o gerenciamento de memória do Linux: endereços virtuais, tabelas de páginas, TLB, VMAs, mmap, page faults, copy-on-write, páginas de 2 MB, o alocador buddy, zonas, compactação, o alocador SLUB, kmalloc, vmalloc, page cache, kswapd, swap, cgroups e OOM killer.',
  intro: 'Todo programa que roda no Linux pede memória ao núcleo do sistema, o kernel, e o próprio kernel também precisa de memória para trabalhar. Nesta trilha, acompanhamos esses dois caminhos no código do Linux: como um endereço vira um lugar na RAM, como as páginas livres são distribuídas e como o SLUB, o alocador de objetos do kernel, as divide em pedaços pequenos. Basta saber o que é um ponteiro e conseguir ler um pouco de C. Os outros termos são explicados quando aparecem.',
  source: 'Código do Linux 7.3,',
  commit: `https://github.com/torvalds/linux/commit/${LX_COMMIT}`,
  parts: [
    { title: 'Endereços', text: 'O caminho de um pedido de memória e o mecanismo que traduz os endereços usados pelos programas em posições da RAM.' },
    { title: 'A memória de um processo', text: 'Como o kernel registra o que cada processo pode acessar, e por que a memória só é entregue no primeiro uso.' },
    { title: 'As páginas físicas', text: 'Como a RAM é dividida em páginas de 4 kB e como o kernel encontra, entrega e recebe de volta blocos delas.' },
    { title: 'SLUB, o alocador de objetos', text: 'O kernel cria milhões de objetos menores que uma página. Esta parte trata do alocador que divide as páginas entre eles.' },
    { title: 'Quando falta memória', text: 'O que o kernel guarda na RAM que sobra, o que ele descarta quando ela acaba e o que faz quando não há mais nada para descartar.' },
    { title: 'Na prática', text: 'Os arquivos e as ferramentas que mostram, em uma máquina ligada, tudo o que as partes anteriores descreveram.' },
  ],
};
