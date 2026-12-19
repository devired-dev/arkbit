export type Field = 'x' | 'y';
export interface Op { text: string; kind: 'store' | 'fence' | 'load'; field: Field; reg?: 'r1' | 'r2' }
export interface Core { pc: number; buffer: Field[]; reg?: number }
export interface State { cores: [Core, Core]; memory: Record<Field, number>; note: string }

const program = (own: Field, other: Field, reg: 'r1' | 'r2', volatile: boolean): Op[] => [
  { text: `${own} = 1`, kind: 'store', field: own },
  ...(volatile ? [{ text: 'lock add', kind: 'fence', field: own } as Op] : []),
  { text: `${reg} = ${other}`, kind: 'load', field: other, reg },
];
export const programs = (volatile: boolean): [Op[], Op[]] => [program('x', 'y', 'r1', volatile), program('y', 'x', 'r2', volatile)];

export const start = (): State => ({
  cores: [{ pc: 0, buffer: [] }, { pc: 0, buffer: [] }],
  memory: { x: 0, y: 0 },
  note: 'Os dois campos valem 0 na memória. Escolha qual núcleo anda primeiro.',
});

const publish = (s: State, i: number) => {
  for (const f of s.cores[i].buffer) s.memory[f] = 1;
  s.cores[i].buffer = [];
};

export function run(before: State, ops: Op[], i: number): State {
  const s = structuredClone(before), core = s.cores[i], op = ops[core.pc++];
  if (op.kind === 'store') {
    core.buffer.push(op.field);
    s.note = `O núcleo ${i + 1} escreveu ${op.field} = 1 na fila dele. Na memória, ${op.field} ainda vale ${s.memory[op.field]}.`;
  } else if (op.kind === 'fence') {
    const waiting = core.buffer.length > 0;
    publish(s, i);
    s.note = waiting ? `A barreira fez o núcleo ${i + 1} esvaziar a fila antes de continuar. Agora todos veem ${op.field} = 1.` : `A fila do núcleo ${i + 1} já estava vazia, e a barreira não precisou esperar.`;
  } else {
    core.reg = s.memory[op.field];
    s.note = `O núcleo ${i + 1} leu ${op.field} e encontrou ${core.reg}.`;
  }
  const [a, b] = s.cores;
  if (a.reg !== undefined && b.reg !== undefined) {
    s.note += a.reg + b.reg === 0
      ? ' Resultado: 0 e 0. Cada um leu antes de ver a escrita do outro.'
      : ` Resultado: ${a.reg} e ${b.reg}. Pelo menos um viu a escrita do outro.`;
  }
  return s;
}

export function drain(before: State, i: number): State {
  const s = structuredClone(before), f = s.cores[i].buffer[0];
  publish(s, i);
  s.note = `A fila do núcleo ${i + 1} chegou à memória. Agora todos veem ${f} = 1.`;
  return s;
}
