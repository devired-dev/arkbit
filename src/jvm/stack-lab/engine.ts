export interface State { pc: number; ran: string; stack: string[]; locals: string[]; note: string; done: boolean }
interface Op { at: number; name: string; arg?: number }
export interface Program { label: string; locals: string[]; start: string[]; code: Op[] }

const ARRAY = [5, 7, 9];
const REF = '[5, 7, 9]';
const op = (at: number, name: string, arg?: number): Op => ({ at, name, arg });

export const PROGRAMS: Program[] = [
  { label: 'x * 2 + 1', locals: ['x'], start: ['4'], code: [op(0, 'iload_0'), op(1, 'iconst_2'), op(2, 'imul'), op(3, 'iconst_1'), op(4, 'iadd'), op(5, 'ireturn')] },
  { label: 'a > b ? a : b', locals: ['a', 'b'], start: ['3', '8'], code: [op(0, 'iload_0'), op(1, 'iload_1'), op(2, 'if_icmple', 7), op(5, 'iload_0'), op(6, 'ireturn'), op(7, 'iload_1'), op(8, 'ireturn')] },
  { label: 'soma de um array', locals: ['v', 'total', 'i'], start: [REF, '', ''], code: [
    op(0, 'iconst_0'), op(1, 'istore_1'), op(2, 'iconst_0'), op(3, 'istore_2'), op(4, 'iload_2'), op(5, 'aload_0'), op(6, 'arraylength'), op(7, 'if_icmpge', 22),
    op(10, 'iload_1'), op(11, 'aload_0'), op(12, 'iload_2'), op(13, 'iaload'), op(14, 'iadd'), op(15, 'istore_1'), op(16, 'iinc', 2), op(19, 'goto', 4), op(22, 'iload_1'), op(23, 'ireturn')] },
];

function step(p: Program, s: State): State {
  const i = p.code.findIndex((o) => o.at === s.pc), o = p.code[i];
  const stack = [...s.stack], locals = [...s.locals];
  const [name, slot] = o.name.split('_'), n = Number(slot);
  let pc = p.code[i + 1]?.at ?? o.at, note = '', done = false;
  const pop = () => stack.pop()!;
  const binary = (f: (a: number, b: number) => number, sign: string) => {
    const b = pop(), a = pop(), r = String(f(Number(a), Number(b)) | 0);
    stack.push(r);
    note = `Tira ${b} e ${a} da pilha, calcula ${a} ${sign} ${b} e empilha ${r}.`;
  };
  if (name === 'iload' || name === 'aload') { stack.push(locals[n]); note = `Copia a variável ${p.locals[n]} para o topo da pilha.`; }
  else if (name === 'iconst') { stack.push(slot); note = `Empilha o número ${slot}, que já vem embutido na instrução.`; }
  else if (name === 'istore') { locals[n] = pop(); note = `Tira ${locals[n]} da pilha e guarda na variável ${p.locals[n]}.`; }
  else if (name === 'iadd') binary((a, b) => a + b, '+');
  else if (name === 'imul') binary(Math.imul, '×');
  else if (name === 'arraylength') { pop(); stack.push(String(ARRAY.length)); note = `Tira o array da pilha e empilha o tamanho dele, ${ARRAY.length}.`; }
  else if (name === 'iaload') { const k = Number(pop()); pop(); stack.push(String(ARRAY[k])); note = `Tira o índice ${k} e o array, e empilha o elemento que estava lá, ${ARRAY[k]}.`; }
  else if (name === 'iinc') { locals[o.arg!] = String(Number(locals[o.arg!]) + 1); note = `Soma 1 direto na variável ${p.locals[o.arg!]}, sem passar pela pilha.`; }
  else if (name === 'goto') { pc = o.arg!; note = `Volta para a instrução ${pc}, no começo do laço.`; }
  else if (name === 'if') {
    const b = Number(pop()), a = Number(pop()), jump = slot === 'icmple' ? a <= b : a >= b;
    if (jump) pc = o.arg!;
    note = `Compara ${a} com ${b}. ${jump ? `A condição vale, então pula para a instrução ${pc}.` : 'A condição não vale, então segue para a próxima.'}`;
  } else { note = `Devolve ${pop()} para quem chamou. A pilha e as variáveis deste método somem.`; done = true; }
  return { pc, ran: print(o), stack, locals, note, done };
}

export function run(p: Program): State[] {
  const states: State[] = [{ pc: p.code[0].at, ran: 'início', stack: [], locals: p.start, note: 'O método acabou de ser chamado. Os parâmetros já estão nas variáveis e a pilha está vazia.', done: false }];
  while (!states.at(-1)!.done) states.push(step(p, states.at(-1)!));
  return states;
}

export const print = (o: Op) => `${o.name}${o.name === 'iinc' ? ' 2, 1' : o.arg === undefined ? '' : ` ${o.arg}`}`;
