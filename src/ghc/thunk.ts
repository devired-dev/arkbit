export interface ThunkFrame { tab: string; note: string; stack: [string, string, string?][]; words: string[]; kinds: string[]; value: boolean; gone?: boolean; wires: string[] }

const base: [string, string][] = [['quem chamou', 'quer o primeiro']];
const old = ['p', 'p0', 'p1'];

export const FRAMES: ThunkFrame[] = [
  { tab: 'criado', note: 'O let alocou três palavras: o cabeçalho, que aponta para o código da conta, a palavra reservada e o n. Os dois campos do par levam ao mesmo lugar. Nada foi calculado.', stack: base, words: ['x_info', '', '10'], kinds: ['', 'void', ''], value: false, wires: old },
  { tab: 'entrou', note: 'Alguém leu o primeiro campo. O ponteiro tem etiqueta zero, então o programa salta para x_info. Antes da conta, ele empilha o update frame com o endereço do thunk.', stack: [...base, ['stg_upd_frame', 'atualizar o thunk', 'upd']], words: ['x_info', '', '10'], kinds: ['', 'void', ''], value: false, wires: [...old, 'upd'] },
  { tab: 'calculando', note: 'caro roda por cima do frame. O thunk continua igual: só receberia a marca de BLACKHOLE se a thread fosse pausada agora.', stack: [...base, ['stg_upd_frame', 'atualizar o thunk', 'upd'], ['$wcaro 10', 'somando', 'run']], words: ['x_info', '', '10'], kinds: ['', 'void', ''], value: false, wires: [...old, 'upd'] },
  { tab: 'terminou', note: 'A conta deu 55, e a caixa I# acabou de ser alocada. O valor é devolvido para o topo da pilha, onde está o update frame.', stack: [...base, ['stg_upd_frame', 'recebeu o valor', 'upd']], words: ['x_info', '', '10'], kinds: ['', 'void', ''], value: true, wires: [...old, 'upd'] },
  { tab: 'sobrescrito', note: 'Duas escritas. A palavra reservada recebe o ponteiro para o valor, e o cabeçalho passa a ser o de BLACKHOLE. Os campos do par não foram tocados.', stack: [['quem chamou', 'recebeu 55']], words: ['BLACKHOLE', 'valor', '10'], kinds: ['fresh', 'fresh', 'void'], value: true, wires: [...old, 'ind'] },
  { tab: 'segunda leitura', note: 'Agora leram o segundo campo. Ele ainda aponta para o thunk, entra ali e recebe o 55 na hora. Nenhum frame foi empilhado e caro não rodou de novo.', stack: [['quem chamou', 'quer o segundo']], words: ['BLACKHOLE', 'valor', '10'], kinds: ['', '', 'void'], value: true, wires: [...old, 'ind'] },
  { tab: 'depois do GC', note: 'O coletor copiou o par e o valor, e seguiu a indireção em vez de copiá-la. Os campos vão direto ao 55. O thunk ficou na área que será reaproveitada.', stack: [['quem chamou', 'nem percebeu']], words: ['BLACKHOLE', '', ''], kinds: ['', '', ''], value: true, gone: true, wires: ['g', 'g0', 'g1'] },
];
