export type Cell = { n: string; s: string; k?: 'grey' | 'black' | 'moved' | 'dead' | 'fresh' };
export type HeapStep = { lanes: Cell[][]; queue: string[]; where: string; text: string };
export type HeapScene = { lanes: string[]; queue: string; label: string; steps: HeapStep[] };

const c = (n: string, s = '', k?: Cell['k']): Cell => ({ n, s, k });
const old = (to: string, k?: Cell['k']) => c('V', to, k);

export const SCENES: Record<string, HeapScene> = {
  scavenge: {
    label: 'Uma coleta do Scavenger passo a passo',
    lanes: ['Metade de origem', 'Metade de destino', 'Geração velha'],
    queue: 'Copiados à espera',
    steps: [
      { lanes: [[c('A', '→ B'), c('X', '→ A'), c('B', '→ C'), c('C'), c('D'), c('Y')], [], [old('→ D')]], queue: [], where: 'ScavengerCollector::CollectGarbage', text: 'A metade jovem encheu. Uma variável da sua função aponta para <code>A</code>, e um objeto velho, <code>V</code>, aponta para <code>D</code>. Para <code>X</code> e <code>Y</code> ninguém aponta mais. <code>C</code> já passou por uma coleta antes; os outros nasceram agora.' },
      { lanes: [[c('A', '→ A′', 'moved'), c('X', '→ A'), c('B', '→ C'), c('C'), c('D'), c('Y')], [c('A′', '→ B', 'grey')], [old('→ D')]], queue: ['A′'], where: 'TryMigrateObject', text: 'Começa pelas raízes. <code>A</code> é copiado, e no lugar dele fica o endereço novo. A variável da pilha passa a apontar para <code>A′</code>.' },
      { lanes: [[c('A', '→ A′', 'moved'), c('X', '→ A'), c('B', '→ C'), c('C'), c('D', '→ D′', 'moved'), c('Y')], [c('A′', '→ B', 'grey'), c('D′', '', 'grey')], [old('→ D′')]], queue: ['A′', 'D′'], where: 'RememberedSet', text: 'O remembered set diz que existe um ponteiro vindo da geração velha. Sem varrer mais nada por lá, o coletor acha <code>D</code>, copia e corrige o campo de <code>V</code>.' },
      { lanes: [[c('A', '→ A′', 'moved'), c('X', '→ A'), c('B', '→ B′', 'moved'), c('C'), c('D', '→ D′', 'moved'), c('Y')], [c('A′', '→ B′', 'black'), c('D′', '', 'grey'), c('B′', '→ C', 'grey')], [old('→ D′')]], queue: ['D′', 'B′'], where: 'Scavenger::Process', text: 'Sai <code>A′</code> da fila. Ele ainda apontava para o <code>B</code> antigo, então <code>B</code> é copiado e o campo, corrigido.' },
      { lanes: [[c('A', '→ A′', 'moved'), c('X', '→ A'), c('B', '→ B′', 'moved'), c('C'), c('D', '→ D′', 'moved'), c('Y')], [c('A′', '→ B′', 'black'), c('D′', '', 'black'), c('B′', '→ C', 'grey')], [old('→ D′')]], queue: ['B′'], where: 'Scavenger::Process', text: '<code>D′</code> não aponta para ninguém e sai da fila sem dar trabalho.' },
      { lanes: [[c('A', '→ A′', 'moved'), c('X', '→ A'), c('B', '→ B′', 'moved'), c('C', '→ C′', 'moved'), c('D', '→ D′', 'moved'), c('Y')], [c('A′', '→ B′', 'black'), c('D′', '', 'black'), c('B′', '→ C′', 'black')], [old('→ D′'), c('C′', '', 'fresh')]], queue: [], where: 'ShouldBePromoted', text: 'De <code>B′</code> se chega a <code>C</code>, que já tinha sobrevivido uma vez. Ele é promovido: a cópia vai direto para a geração velha.' },
      { lanes: [[], [c('A′', '→ B′'), c('D′'), c('B′', '→ C′')], [old('→ D′'), c('C′')]], queue: [], where: 'NewSpace::SwapSemiSpaces', text: 'Fila vazia, acabou. A metade de origem inteira volta a ser espaço livre. <code>X</code> e <code>Y</code> sumiram sem que o coletor tenha olhado para eles uma única vez.' },
    ],
  },
  marcar: {
    label: 'Marcação com o programa rodando, passo a passo',
    lanes: ['Objetos na heap'],
    queue: 'Worklist',
    steps: [
      { lanes: [[c('A', '→ B'), c('B', '→ C, D'), c('C'), c('D'), c('E', '→ F'), c('F', '→ E')]], queue: [], where: 'MarkingBitmap', text: 'Todos começam brancos, com o bit de marcação em zero. A raiz aponta para <code>A</code>. Repare em <code>E</code> e <code>F</code>, que só apontam um para o outro.' },
      { lanes: [[c('A', '→ B', 'grey'), c('B', '→ C, D'), c('C'), c('D'), c('E', '→ F'), c('F', '→ E')]], queue: ['A'], where: 'MarkingHelper::TryMarkAndPush', text: '<code>A</code> é alcançado pela raiz: liga o bit, entra na fila e fica cinza.' },
      { lanes: [[c('A', '→ B', 'black'), c('B', '→ C, D', 'grey'), c('C'), c('D'), c('E', '→ F'), c('F', '→ E')]], queue: ['B'], where: 'MarkCompactCollector::ProcessMarkingWorklist', text: 'O coletor tira <code>A</code> da fila e lê os campos dele. Encontra <code>B</code>, que vai para a fila. <code>A</code> está pronto, é preto.' },
      { lanes: [[c('A', '→ B, D', 'black'), c('B', '→ C', 'grey'), c('C'), c('D'), c('E', '→ F'), c('F', '→ E')]], queue: ['B'], where: 'WriteBarrier::CombinedWriteBarrierInternalSlow', text: 'Antes de o coletor chegar em <code>B</code>, o JavaScript roda e move uma referência: <code>a.d = b.d; b.d = null</code>. Agora só <code>A</code> aponta para <code>D</code>, e <code>A</code> já foi visitado. Se nada for feito, <code>D</code> termina branco e é apagado em uso.' },
      { lanes: [[c('A', '→ B, D', 'black'), c('B', '→ C', 'grey'), c('C'), c('D', '', 'grey'), c('E', '→ F'), c('F', '→ E')]], queue: ['B', 'D'], where: 'MarkingBarrier::MarkValueLocal', text: 'A write barrier da própria escrita resolve. Com a marcação ligada, ela marca o valor que está sendo guardado, e <code>D</code> entra na fila.' },
      { lanes: [[c('A', '→ B, D', 'black'), c('B', '→ C', 'black'), c('C', '', 'grey'), c('D', '', 'grey'), c('E', '→ F'), c('F', '→ E')]], queue: ['D', 'C'], where: 'MarkCompactCollector::ProcessMarkingWorklist', text: 'A marcação continua. <code>B</code> é visitado e leva a <code>C</code>.' },
      { lanes: [[c('A', '→ B, D', 'black'), c('B', '→ C', 'black'), c('C', '', 'black'), c('D', '', 'black'), c('E', '→ F'), c('F', '→ E')]], queue: [], where: 'MarkCompactCollector::ProcessMarkingWorklist', text: '<code>C</code> e <code>D</code> não apontam para ninguém. A fila esvaziou, então tudo que dava para alcançar já foi alcançado.' },
      { lanes: [[c('A', '→ B, D', 'black'), c('B', '→ C', 'black'), c('C', '', 'black'), c('D', '', 'black'), c('E', '', 'dead'), c('F', '', 'dead')]], queue: [], where: 'Sweeper::RawSweep', text: '<code>E</code> e <code>F</code> seguem brancos. Um aponta para o outro, e isso não muda nada: nenhuma raiz chega até eles. O espaço dos dois volta para a lista de buracos.' },
    ],
  },
};
