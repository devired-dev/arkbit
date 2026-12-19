export type Ty = string | { v: number };
type Fact = { new: string; int?: boolean } | { eq: [Ty, Ty] } | { end: true };
export interface Line { code: string; facts: Fact[]; note: string }
export interface Program { tab: string; lines: Line[] }
export interface Row { name: string; value: string; known: boolean }
export interface State { rows: Row[]; error?: string }

const v = (n: number): Ty => ({ v: n });
const INTS = ['u8', 'i32', 'u64', 'i64', 'usize'];

export const PROGRAMS: Program[] = [
  { tab: 'descobre no fim', lines: [
    { code: 'let mut v = Vec::new();', facts: [{ new: 'itens de v' }], note: 'O rustc sabe que é um Vec, mas não sabe de quê. Ele cria a variável ?0 para o tipo dos itens.' },
    { code: 'let x = 7;', facts: [{ new: 'x', int: true }], note: 'Um número sem tipo. A variável ?1 só aceita tipos inteiros.' },
    { code: 'v.push(x);', facts: [{ eq: [v(0), v(1)] }], note: 'O push recebe um item do vetor. Então ?0 e ?1 são o mesmo tipo e passam a formar um grupo, que herda a restrição de ser inteiro.' },
    { code: 'let y: &[u8] = &v;', facts: [{ eq: [v(1), 'u8'] }], note: 'A anotação diz que os itens são u8. O grupo inteiro recebe o tipo, inclusive o x da segunda linha.' },
  ] },
  { tab: 'contradição', lines: [
    { code: 'let mut v = Vec::new();', facts: [{ new: 'itens de v' }], note: 'O tipo dos itens ainda é desconhecido.' },
    { code: 'v.push(1u8);', facts: [{ eq: [v(0), 'u8'] }], note: 'O primeiro push decide. A partir daqui, v é um Vec<u8>.' },
    { code: 'v.push("a");', facts: [{ eq: [v(0), '&str'] }], note: 'Agora ?0 precisaria ser u8 e &str ao mesmo tempo. O erro aponta esta linha, e uma nota lembra que o primeiro push definiu o tipo.' },
  ] },
  { tab: 'nada decide', lines: [
    { code: 'let z = 3;', facts: [{ new: 'z', int: true }], note: 'Um inteiro sem tipo.' },
    { code: 'println!("{z}");', facts: [], note: 'Imprimir não escolhe um tipo, porque todos os inteiros podem ser impressos.' },
    { code: '}', facts: [{ end: true }], note: 'A função terminou e ?0 continua em aberto. Como é um inteiro, entra a regra do fallback, e ele vira i32.' },
  ] },
  { tab: 'falta informação', lines: [
    { code: 'let v = Vec::new();', facts: [{ new: 'itens de v' }], note: 'O tipo dos itens ainda é desconhecido.' },
    { code: '}', facts: [{ end: true }], note: 'A função terminou sem nenhuma pista. Só há fallback para números, então o rustc pede que você escreva o tipo.' },
  ] },
];

export class Table {
  private names: string[] = [];
  private parent: number[] = [];
  private value: (string | undefined)[] = [];
  private int: boolean[] = [];
  fresh(name: string, int = false) {
    this.parent.push(this.names.push(name) - 1);
    this.value.push(undefined);
    this.int.push(int);
  }
  root(n: number): number { return this.parent[n] === n ? n : (this.parent[n] = this.root(this.parent[n])); }
  private probe(t: Ty): Ty {
    if (typeof t === 'string') return t;
    const r = this.root(t.v);
    return this.value[r] ?? { v: r };
  }
  equate(a: Ty, b: Ty): string | undefined {
    const x = this.probe(a), y = this.probe(b);
    if (typeof x === 'string') {
      if (typeof y === 'string') return x === y ? undefined : `error[E0308]: expected \`${x}\`, found \`${y}\``;
      return this.bind(y.v, x);
    }
    return typeof y === 'string' ? this.bind(x.v, y) : this.union(x.v, y.v);
  }
  private union(a: number, b: number): undefined {
    const low = Math.min(a, b), high = Math.max(a, b);
    this.parent[high] = low;
    this.int[low] ||= this.int[high];
  }
  private bind(n: number, t: string) {
    if (this.int[n] && !INTS.includes(t)) return `error[E0308]: expected \`${t}\`, found integer`;
    this.value[n] = t;
  }
  finish(): string | undefined {
    for (const n of this.names.keys()) {
      const r = this.root(n);
      if (this.value[r]) continue;
      if (!this.int[r]) return 'error[E0282]: type annotations needed for `Vec<_>`';
      this.value[r] = 'i32';
    }
  }
  rows(): Row[] {
    return this.names.map((name, n) => {
      const r = this.root(n), known = this.value[r];
      return { name: `?${n}  ${name}`, known: !!known, value: known ?? `${r === n ? '' : `igual a ?${r}, `}${this.int[r] ? 'um inteiro' : 'desconhecido'}` };
    });
  }
}

export function run(program: Program, upto: number): State {
  const table = new Table();
  let error: string | undefined;
  for (const { facts } of program.lines.slice(0, upto + 1)) {
    for (const f of facts) {
      if ('new' in f) table.fresh(f.new, f.int);
      else error ??= 'eq' in f ? table.equate(...f.eq) : table.finish();
    }
  }
  return { rows: table.rows(), error };
}
