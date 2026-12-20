export interface Level { name: string; index: number; covers: string; state: 'ok' | 'stop' | 'skip' }
export interface Walk { address: bigint; levels: Level[]; offset: number; ok: boolean; note: string }

const MAP: [bigint, bigint, string][] = [
  [0x400000n, 0x402000n, 'o código do programa'],
  [0x405000n, 0x406000n, 'a área das variáveis globais'],
  [0x25069000n, 0x2508a000n, 'o heap'],
  [0x7f66b514b000n, 0x7f66b514f000n, 'a região criada com mmap'],
  [0x7f66b514f000n, 0x7f66b52c1000n, 'a biblioteca C'],
  [0x7f66b5350000n, 0x7f66b5352000n, 'o vdso'],
  [0x7ffe7176e000n, 0x7ffe7178f000n, 'a pilha'],
];
const LEVELS: [string, bigint, string][] = [['PGD', 39n, '512 GB'], ['PUD', 30n, '1 GB'], ['PMD', 21n, '2 MB'], ['PTE', 12n, '4 kB']];
const LOW = 1n << 47n, HIGH = (1n << 64n) - LOW, MASK = (1n << 64n) - 1n;

export const PRESETS: [string, bigint][] = [
  ['variável', 0x7f66b514b07bn], ['heap', 0x250692a0n], ['pilha', 0x7ffe7178d9f0n], ['ponteiro nulo', 0n], ['kernel', 0xffff888000000000n], ['fora da regra', 0x800000000000n],
];
export const STEPS: [string, bigint][] = [['+ 4 kB', 1n << 12n], ['+ 2 MB', 1n << 21n], ['+ 1 GB', 1n << 30n], ['+ 512 GB', 1n << 39n]];

export const parse = (text: string) => {
  const hex = text.trim().toLowerCase().replace(/^0x/, '').replace(/_/g, '');
  return /^[0-9a-f]{1,16}$/.test(hex) ? BigInt('0x' + hex) : null;
};
export const hex = (a: bigint) => a.toString(16).padStart(a >= LOW ? 16 : 12, '0');
export const add = (a: bigint, n: bigint) => (a + n) & MASK;

export function walk(address: bigint): Walk {
  const offset = Number(address & 0xfffn);
  const index = (shift: bigint) => Number((address >> shift) & 511n);
  const make = (stop: number): Level[] => LEVELS.map(([name, shift, covers], i) => ({ name, covers, index: index(shift), state: i < stop ? 'ok' : i === stop ? 'stop' : 'skip' }));
  if (address >= LOW && address < HIGH)
    return { address, offset, levels: make(-1), ok: false, note: 'Os bits 48 a 63 não repetem o bit 47. O processador recusa o endereço antes de consultar qualquer tabela.' };
  if (address >= HIGH)
    return { address, offset, levels: make(0), ok: false, note: `A entrada ${index(39n)} do PGD pertence à metade do kernel. Ela só pode ser usada quando o processador executa o próprio kernel, e o programa recebe um SIGSEGV.` };
  const region = MAP.find(([from, to]) => address >= from && address < to);
  if (region)
    return { address, offset, levels: make(4), ok: true, note: `Nesse endereço fica ${region[2]}. As quatro tabelas existem, e a última entrada dá a página física${address >> 12n === 0x7f66b514bn ? ', que no teste era a 3c57' : ', se ela já tiver sido usada'}. O byte procurado é o ${offset} dessa página.` };
  const stop = LEVELS.findIndex(([, shift]) => !MAP.some(([from, to]) => from >> shift <= address >> shift && address >> shift <= (to - 1n) >> shift));
  const reason = address < 0x1000n ? 'A primeira página nunca é usada, justamente para que um ponteiro nulo cause um erro. ' : '';
  return { address, offset, levels: make(stop), ok: false, note: `${reason}A entrada ${index(LEVELS[stop][1])} do ${LEVELS[stop][0]} está vazia, e o processador para ali. Como não há uma região do processo nesse endereço, o resultado é um SIGSEGV.` };
}
