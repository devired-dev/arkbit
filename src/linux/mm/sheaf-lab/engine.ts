export const SIZE = 4, BARN = 2, MIN_PARTIAL = 1;
export interface Cpu { main: number[]; spare: number[] | null }
export interface State { cpus: Cpu[]; full: number[][]; empty: number; slabs: { id: number; free: number[] }[]; held: number[]; next: number; level: string; last: number; note: string }

export const start = (): State => ({
  cpus: [{ main: [], spare: null }, { main: [], spare: null }], full: [], empty: 0, slabs: [], held: [], next: 0, level: '', last: -1,
  note: 'O cache acabou de ser criado e não tem nenhum slab. Os estoques das duas CPUs estão vazios. Peça um objeto em uma delas.',
});
export const slabOf = (object: number) => Math.floor(object / SIZE);
export const name = (object: number) => `${String.fromCharCode(65 + (slabOf(object) % 26))}${(object % SIZE) + 1}`;
const letter = (slab: number) => String.fromCharCode(65 + (slab % 26));

function refill(s: State) {
  const got: number[] = [], partial: string[] = [];
  let fresh = '';
  for (const slab of s.slabs.filter((x) => x.free.length)) {
    if (got.length === SIZE) break;
    got.push(...slab.free.splice(0, SIZE - got.length));
    partial.push(letter(slab.id));
  }
  if (got.length < SIZE) {
    const id = s.next++, slab = { id, free: Array.from({ length: SIZE }, (_, i) => id * SIZE + i) };
    s.slabs.push(slab);
    got.push(...slab.free.splice(0, SIZE - got.length));
    fresh = letter(id);
  }
  return { got, partial, fresh };
}

export function alloc(before: State, cpu: number): State {
  const s = structuredClone(before), c = s.cpus[cpu];
  if (!c.main.length) {
    if (c.spare?.length) {
      [c.main, c.spare] = [c.spare, c.main];
      s.level = 'spare';
      s.note = `O sheaf principal da CPU ${cpu} estava vazio. Ela o trocou pelo reserva, que estava cheio, e nenhuma trava compartilhada foi usada.`;
    } else if (s.full.length) {
      c.main = s.full.shift()!;
      if (s.empty < BARN) s.empty++;
      s.level = 'barn';
      s.note = `A CPU ${cpu} não tinha nenhum objeto. Ela entregou o sheaf vazio ao barn e recebeu um cheio em troca.`;
    } else {
      const { got, partial, fresh } = refill(s);
      c.spare ??= c.main;
      c.main = got;
      s.level = 'slabs';
      s.note = `Os estoques e o barn estavam sem objetos, e a CPU ${cpu} encheu um sheaf a partir dos slabs. ${partial.length ? `Retirou os objetos livres de ${partial.join(' e ')}. ` : ''}${fresh ? `${partial.length ? 'Como faltavam objetos, pediu' : 'Pediu'} uma página ao buddy e criou o slab ${fresh}.` : ''}`;
    }
  } else {
    s.level = 'main';
    s.note = `A CPU ${cpu} retirou o último ponteiro do sheaf principal. É o caminho rápido.`;
  }
  s.last = c.main.pop()!;
  s.held.push(s.last);
  s.note += ` O objeto entregue foi o ${name(s.last)}.`;
  return s;
}

function flush(s: State, objects: number[]) {
  const back: string[] = [];
  for (const o of objects) {
    const slab = s.slabs.find((x) => x.id === slabOf(o))!;
    slab.free.push(o);
    if (slab.free.length === SIZE && s.slabs.filter((x) => x !== slab && x.free.length).length >= MIN_PARTIAL) {
      s.slabs.splice(s.slabs.indexOf(slab), 1);
      back.push(letter(slab.id));
    }
  }
  return back;
}

export function free(before: State, cpu: number, object: number): State {
  const s = structuredClone(before), c = s.cpus[cpu], at = s.held.indexOf(object);
  if (at < 0) return s;
  s.held.splice(at, 1);
  s.last = object;
  if (c.main.length === SIZE) {
    if (c.spare?.length === 0) {
      [c.main, c.spare] = [c.spare, c.main];
      s.level = 'spare';
      s.note = `O sheaf principal da CPU ${cpu} estava cheio. Ela o trocou pelo reserva, que estava vazio.`;
    } else if (!c.spare) {
      c.spare = c.main;
      c.main = [];
      const barn = s.empty > 0;
      if (barn) s.empty--;
      s.level = barn ? 'barn' : 'main';
      s.note = `O sheaf principal da CPU ${cpu} estava cheio e virou o reserva. Um vazio, ${barn ? 'vindo do barn' : 'criado na hora'}, ocupou o lugar dele.`;
    } else if (s.full.length < BARN) {
      s.full.push(c.main);
      c.main = [];
      const barn = s.empty > 0;
      if (barn) s.empty--;
      s.level = 'barn';
      s.note = `Os dois sheaves da CPU ${cpu} estavam cheios. O principal foi para o barn, e ela ficou com um vazio${barn ? ' que estava lá' : ', criado na hora'}.`;
    } else {
      const back = flush(s, c.spare);
      c.spare = c.main;
      c.main = [];
      s.level = 'slabs';
      s.note = `Os dois sheaves da CPU ${cpu} estavam cheios, e o barn também. O reserva foi esvaziado, e os objetos voltaram para os seus slabs.${back.length ? ` ${back.length === 1 ? `O slab ${back[0]} ficou inteiramente livre e foi devolvido` : `Os slabs ${back.join(' e ')} ficaram inteiramente livres e foram devolvidos`} ao buddy.` : ''}`;
    }
  } else {
    s.level = 'main';
    s.note = `A CPU ${cpu} guardou o ponteiro no fim do sheaf principal. O slab ${letter(slabOf(object))} nem foi consultado e continua contando o objeto como em uso.`;
  }
  c.main.push(object);
  s.note = `O objeto ${name(object)} foi devolvido. ${s.note}`;
  return s;
}
