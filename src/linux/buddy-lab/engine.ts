export interface Block { at: number; order: number; used: boolean; id: number }
export interface State { blocks: Block[]; next: number; touched: number[]; note: string }

export const ORDERS = 5, PAGES = 2 ** ORDERS;
const pages = (order: number) => (order ? `${2 ** order} páginas` : '1 página');

export const start = (): State => ({
  blocks: [{ at: 0, order: ORDERS, used: false, id: 0 }], next: 1, touched: [],
  note: 'A memória do laboratório tem 32 páginas e começa como um único bloco livre. Peça um bloco de qualquer tamanho.',
});

export function take(before: State, order: number): State {
  const s = structuredClone(before);
  s.touched = [];
  const found = s.blocks.filter((b) => !b.used && b.order >= order).sort((a, b) => a.order - b.order || a.at - b.at)[0];
  if (!found) {
    const free = s.blocks.filter((b) => !b.used).reduce((n, b) => n + 2 ** b.order, 0);
    s.note = `Não há um bloco livre de ${pages(order)}. ${free >= 2 ** order ? `Existem ${free} páginas livres no total, mas elas estão em blocos menores e separados. É a fragmentação externa.` : free ? `Só ${free === 1 ? 'resta 1 página livre' : `restam ${free} páginas livres`}.` : 'Todas as páginas estão em uso.'}`;
    return s;
  }
  const from = found.order, halves: number[] = [];
  while (found.order > order) {
    found.order--;
    halves.push(2 ** found.order);
    s.blocks.push({ at: found.at + 2 ** found.order, order: found.order, used: false, id: s.next++ });
  }
  found.used = true;
  s.blocks.sort((a, b) => a.at - b.at);
  s.touched = [found.at];
  s.note = halves.length
    ? `O menor bloco livre que servia tinha ${pages(from)}. Ele foi dividido ${halves.length === 1 ? 'uma vez' : `${halves.length} vezes`}, e ${halves.length === 1 ? `a metade que sobrou, de ${pages(Math.log2(halves[0]))}, foi` : `as metades que sobraram, de ${halves.slice(0, -1).join(', ')} e ${halves.at(-1)}, foram`} para as listas de blocos livres.`
    : `Havia um bloco livre do tamanho exato, na página ${found.at}. Ele saiu da lista sem nenhuma divisão.`;
  return s;
}

export function give(before: State, at: number): State {
  const s = structuredClone(before), b = s.blocks.find((x) => x.at === at && x.used);
  if (!b) return s;
  b.used = false;
  const first = b.order;
  let joined = 0, buddy: Block | undefined;
  while (b.order < ORDERS) {
    const other = b.at ^ (2 ** b.order);
    buddy = s.blocks.find((x) => x.at === other && x.order === b.order && !x.used);
    if (!buddy) break;
    s.blocks.splice(s.blocks.indexOf(buddy), 1);
    b.at = Math.min(b.at, other);
    b.order++;
    joined++;
  }
  s.touched = [b.at];
  const other = b.at ^ (2 ** b.order);
  const why = b.order === ORDERS ? 'A memória voltou a ser um bloco só.' : `O parceiro ${joined ? 'desse bloco ' : ''}começa na página ${other} e não está inteiro e livre, então a união para aqui.`;
  s.note = `O bloco de ${pages(first)} foi devolvido${joined ? ` e se juntou ao parceiro ${joined === 1 ? 'uma vez' : `${joined} vezes`}, formando um bloco livre de ${pages(b.order)}` : ''}. ${why}`;
  return s;
}

export const lists = (s: State) => Array.from({ length: ORDERS + 1 }, (_, order) => s.blocks.filter((b) => !b.used && b.order === order).length);
