export interface Op { op: string; args: number[]; opt?: string }
export interface Log { who: string; text: string }
export interface Step { src: number; to: number | null; out: Op[]; log: Log[] }
export interface Reducers { lower: boolean; machine: boolean; gvn: boolean }
type Give = number | null;

export const PROGRAMS: { label: string; ops: Op[] }[] = [
  { label: '(x + 0) * 8 + x * 8', ops: [
    { op: 'Parameter', args: [], opt: 'x' }, { op: 'Constant', args: [], opt: '0' }, { op: 'WordBinop', args: [0, 1], opt: 'Add' },
    { op: 'Constant', args: [], opt: '8' }, { op: 'WordBinop', args: [2, 3], opt: 'Mul' }, { op: 'WordBinop', args: [0, 3], opt: 'Mul' },
    { op: 'WordBinop', args: [4, 5], opt: 'Add' }, { op: 'Return', args: [6] },
  ] },
  { label: '2 * 3 + x', ops: [
    { op: 'Parameter', args: [], opt: 'x' }, { op: 'Constant', args: [], opt: '2' }, { op: 'Constant', args: [], opt: '3' },
    { op: 'WordBinop', args: [1, 2], opt: 'Mul' }, { op: 'WordBinop', args: [3, 0], opt: 'Add' }, { op: 'Return', args: [4] },
  ] },
  { label: 'x é Smi? duas vezes', ops: [
    { op: 'Parameter', args: [], opt: 'x' }, { op: 'ObjectIs', args: [0], opt: 'Smi' }, { op: 'DeoptimizeIf', args: [1], opt: 'Smi' },
    { op: 'ObjectIs', args: [0], opt: 'Smi' }, { op: 'DeoptimizeIf', args: [3], opt: 'Smi' }, { op: 'Return', args: [0] },
  ] },
];

const needed = (o: Op) => ['Return', 'DeoptimizeIf', 'Parameter'].includes(o.op);
const swaps = ['Add', 'Mul', 'BitwiseAnd'];
export const print = (o: Op) => `${o.op}(${o.args.map((a) => `#${a}`).join(', ')})${o.opt ? `[${o.opt}]` : ''}`;

export function copy(input: Op[], on: Reducers): Step[] {
  const out: Op[] = [], map: Give[] = [], steps: Step[] = [];
  let log: Log[] = [];
  const say = (who: string, text: string) => log.push({ who, text });
  const constant = (i: number) => (out[i].op === 'Constant' ? Number(out[i].opt) : undefined);

  const emit = (o: Op): number => { out.push(o); say('GraphEmitter', `grava #${out.length - 1} ${print(o)}`); return out.length - 1; };
  const gvn = (o: Op): number => {
    const i = emit(o);
    if (!on.gvn || o.op === 'Return' || o.op === 'Parameter') return i;
    const same = out.findIndex((p, n) => n < i && print(p) === print(o));
    if (same < 0) return i;
    out.pop();
    say('ValueNumbering', `#${i} é igual à #${same}: apaga e devolve #${same}`);
    return same;
  };
  const machine = (o: Op): Give => {
    if (!on.machine) return gvn(o);
    if (o.op === 'WordBinop') {
      const [a, b] = o.args, [ka, kb] = [constant(a), constant(b)];
      if (ka !== undefined && kb === undefined && swaps.includes(o.opt!)) { say('MachineOptimization', 'constante vai para a direita'); return machine({ ...o, args: [b, a] }); }
      if (ka !== undefined && kb !== undefined) { const k = o.opt === 'Add' ? ka + kb : o.opt === 'Mul' ? ka * kb : ka & kb; say('MachineOptimization', `os dois lados são constantes: vira ${k}`); return top({ op: 'Constant', args: [], opt: String(k) }); }
      if (kb === 0 && o.opt === 'Add') { say('MachineOptimization', `somar 0 não muda nada: devolve #${a}`); return a; }
      if (kb !== undefined && o.opt === 'Mul' && kb > 1 && Number.isInteger(Math.log2(kb))) { say('MachineOptimization', `vezes ${kb} é deslocar ${Math.log2(kb)} bits`); const k = top({ op: 'Constant', args: [], opt: String(Math.log2(kb)) })!; return top({ op: 'Shift', args: [a, k], opt: 'Left' }); }
    }
    if (o.op === 'DeoptimizeIf' && out[o.args[0]].op === 'Comparison' && constant(out[o.args[0]].args[1]) === 0) {
      say('MachineOptimization', 'comparar com 0 é testar o contrário do valor');
      return machine({ op: 'DeoptimizeIf', args: [out[o.args[0]].args[0]], opt: 'negated, Smi' });
    }
    return gvn(o);
  };
  const top = (o: Op): Give => {
    if (!on.lower || o.op !== 'ObjectIs') return machine(o);
    say('MachineLowering', 'Smi tem o último bit 0: troca por um AND e uma comparação');
    const and = top({ op: 'WordBinop', args: [o.args[0], top({ op: 'Constant', args: [], opt: '1' })!], opt: 'BitwiseAnd' })!;
    return top({ op: 'Comparison', args: [and, top({ op: 'Constant', args: [], opt: '0' })!], opt: 'Equal' });
  };

  input.forEach((o, src) => {
    log = [];
    let to: Give = null;
    if (!needed(o) && !input.some((p) => p.args.includes(src))) say('GraphVisitor', 'ninguém usa esta operação: pula');
    else to = top({ ...o, args: o.args.map((a) => map[a]!) });
    map[src] = to;
    steps.push({ src, to, out: out.map((x) => ({ ...x })), log });
  });
  return steps;
}
