export interface Loan { name: string; from: number; to: number; mut?: boolean; hold?: number }
export interface BorrowCase { label: string; code: string[]; loans: Loan[]; at?: number; error?: string; say: string }

export const BORROW_CASES: BorrowCase[] = [
  {
    label: 'push no meio',
    code: ['let mut v = vec![1, 2, 3];', 'let r = &v[0];', 'v.push(4);', 'println!("{r}");'],
    loans: [{ name: '&v', from: 1, to: 3 }], at: 2, error: 'E0502',
    say: 'cannot borrow `v` as mutable because it is also borrowed as immutable',
  },
  {
    label: 'push no fim',
    code: ['let mut v = vec![1, 2, 3];', 'let r = &v[0];', 'println!("{r}");', 'v.push(4);'],
    loans: [{ name: '&v', from: 1, to: 2 }],
    say: 'O último uso de r ficou para trás. Quando o push chega, não há empréstimo vivo.',
  },
  {
    label: 'v.push(v.len())',
    code: ['let mut v = vec![1, 2, 3];', 'v.push(', '    v.len()', ');'],
    loans: [{ name: '&mut v', from: 1, to: 3, mut: true, hold: 2 }],
    say: 'O &mut nasce reservado e só é ativado na chamada. Enquanto isso, ler v é permitido.',
  },
  {
    label: 'dois &mut',
    code: ['let mut n = 1;', 'let a = &mut n;', 'let b = &mut n;', '*a += 1;', '*b += 1;'],
    loans: [{ name: 'a', from: 1, to: 3, mut: true }, { name: 'b', from: 2, to: 4, mut: true }], at: 2, error: 'E0499',
    say: 'cannot borrow `n` as mutable more than once at a time',
  },
  {
    label: 'mover emprestado',
    code: ['let s = String::from("oi");', 'let r = &s;', 'drop(s);', 'println!("{r}");'],
    loans: [{ name: '&s', from: 1, to: 3 }], at: 2, error: 'E0505',
    say: 'cannot move out of `s` because it is borrowed',
  },
  {
    label: 'sair do bloco',
    code: ['let r;', '{', '    let n = 1;', '    r = &n;', '}', 'println!("{r}");'],
    loans: [{ name: '&n', from: 3, to: 5 }], at: 4, error: 'E0597',
    say: '`n` does not live long enough',
  },
];
