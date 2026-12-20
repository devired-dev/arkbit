export const MAX_USAGE = 5;
export interface Slot { page: number; usage: number; dirty: boolean }
export interface State { slots: (Slot | null)[]; hand: number; hits: number; reads: number; writes: number; last: number; passed: number[]; note: string }

export const start = (): State => ({
  slots: [
    { page: 1, usage: 4, dirty: false }, { page: 2, usage: 1, dirty: true }, { page: 3, usage: 2, dirty: false },
    { page: 4, usage: 1, dirty: false }, { page: 5, usage: 3, dirty: false }, { page: 6, usage: 1, dirty: false },
  ],
  hand: 0, hits: 0, reads: 0, writes: 0, last: -1, passed: [],
  note: 'Os seis buffers estão ocupados. Peça uma página que já está na memória, ou uma que ainda não está, como a 7.',
});

export function access(before: State, page: number, write: boolean): State {
  const s = structuredClone(before);
  s.passed = [];
  const found = s.slots.findIndex((b) => b?.page === page);
  if (found >= 0) {
    const b = s.slots[found]!, full = b.usage === MAX_USAGE;
    b.usage = Math.min(MAX_USAGE, b.usage + 1);
    b.dirty ||= write;
    s.hits++;
    s.last = found;
    s.note = `A página ${page} já estava na memória, no buffer ${found}. ${full ? 'O contador dela já está no limite, que é 5.' : `O contador de uso subiu para ${b.usage}.`}${write ? ' Como ela foi alterada, ficou marcada como suja.' : ''}`;
    return s;
  }
  let at = s.hand;
  while (s.slots[at]!.usage > 0) {
    s.slots[at]!.usage--;
    s.passed.push(at);
    at = (at + 1) % s.slots.length;
  }
  const old = s.slots[at]!, n = s.passed.length;
  if (old.dirty) s.writes++;
  s.reads++;
  s.slots[at] = { page, usage: 1, dirty: write };
  s.hand = (at + 1) % s.slots.length;
  s.last = at;
  s.note = `A página ${page} não estava na memória. ${n ? `O ponteiro ${n > 1 ? `passou por ${n} buffers e diminuiu o contador de cada um` : 'passou por um buffer e diminuiu o contador dele'}. Parou` : 'O ponteiro parou'} no buffer ${at}, onde a página ${old.page} tinha contador 0.${old.dirty ? ` Como a página ${old.page} estava suja, foi gravada antes de sair.` : ''}`;
  return s;
}
