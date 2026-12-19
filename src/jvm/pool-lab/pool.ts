export interface Entry { tag: string; hex: string; text?: string; refs?: number[] }

export const POOL: Entry[] = [
  { tag: 'Methodref', hex: '0a 00 02 00 03', refs: [2, 3] },
  { tag: 'Class', hex: '07 00 04', refs: [4] },
  { tag: 'NameAndType', hex: '0c 00 05 00 06', refs: [5, 6] },
  { tag: 'Utf8', hex: '01 00 10 6a 61 76 61 2f ...', text: 'java/lang/Object' },
  { tag: 'Utf8', hex: '01 00 06 3c 69 6e 69 74 ...', text: '<init>' },
  { tag: 'Utf8', hex: '01 00 03 28 29 56', text: '()V' },
  { tag: 'String', hex: '08 00 08', refs: [8] },
  { tag: 'Utf8', hex: '01 00 05 6d 75 6e 64 6f', text: 'mundo' },
  { tag: 'Fieldref', hex: '09 00 0a 00 0b', refs: [10, 11] },
  { tag: 'Class', hex: '07 00 0c', refs: [12] },
  { tag: 'NameAndType', hex: '0c 00 0d 00 0e', refs: [13, 14] },
  { tag: 'Utf8', hex: '01 00 10 6a 61 76 61 2f ...', text: 'java/lang/System' },
  { tag: 'Utf8', hex: '01 00 03 6f 75 74', text: 'out' },
  { tag: 'Utf8', hex: '01 00 15 4c 6a 61 76 61 ...', text: 'Ljava/io/PrintStream;' },
  { tag: 'Methodref', hex: '0a 00 10 00 11', refs: [16, 17] },
  { tag: 'Class', hex: '07 00 12', refs: [18] },
  { tag: 'NameAndType', hex: '0c 00 13 00 14', refs: [19, 20] },
  { tag: 'Utf8', hex: '01 00 13 6a 61 76 61 2f ...', text: 'java/io/PrintStream' },
  { tag: 'Utf8', hex: '01 00 07 70 72 69 6e 74 ...', text: 'println' },
  { tag: 'Utf8', hex: '01 00 15 28 4c 6a 61 76 ...', text: '(Ljava/lang/String;)V' },
  { tag: 'Class', hex: '07 00 16', refs: [22] },
  { tag: 'Utf8', hex: '01 00 03 4f 6c 61', text: 'Ola' },
  { tag: 'Utf8', hex: '01 00 04 43 6f 64 65', text: 'Code' },
  { tag: 'Utf8', hex: '01 00 0f 4c 69 6e 65 4e ...', text: 'LineNumberTable' },
  { tag: 'Utf8', hex: '01 00 04 6d 61 69 6e', text: 'main' },
  { tag: 'Utf8', hex: '01 00 16 28 5b 4c 6a 61 ...', text: '([Ljava/lang/String;)V' },
  { tag: 'Utf8', hex: '01 00 0d 53 74 61 63 6b ...', text: 'StackMapTable' },
  { tag: 'Class', hex: '07 00 1d', refs: [29] },
  { tag: 'Utf8', hex: '01 00 10 6a 61 76 61 2f ...', text: 'java/lang/String' },
  { tag: 'Utf8', hex: '01 00 0a 53 6f 75 72 63 ...', text: 'SourceFile' },
  { tag: 'Utf8', hex: '01 00 08 4f 6c 61 2e 6a ...', text: 'Ola.java' },
];

export const entry = (n: number) => POOL[n - 1];

export function print(n: number): string {
  const { tag, text, refs = [] } = entry(n);
  const parts = refs.map(print);
  if (tag === 'String') return `"${parts[0]}"`;
  if (tag === 'NameAndType') return parts.join(':');
  return text ?? parts.join('.');
}

export function chain(n: number, depth = 0): { n: number; depth: number }[] {
  return [{ n, depth }, ...(entry(n).refs ?? []).flatMap((r) => chain(r, depth + 1))];
}

export const usedBy = (n: number) => POOL.flatMap((e, i) => (e.refs?.includes(n) ? [i + 1] : []));

const KINDS: Record<string, string> = {
  Utf8: 'Um texto, usado por outras entradas ou pelas partes seguintes do arquivo.',
  Class: 'Uma classe. Aponta para o texto com o nome dela.',
  String: 'Uma constante entre aspas no código. Aponta para o texto.',
  Fieldref: 'Um campo. Aponta para a classe e para o par de nome e tipo.',
  Methodref: 'Um método. Aponta para a classe e para o par de nome e tipo.',
  NameAndType: 'Um nome e um tipo, sem dizer de que classe.',
};
export const about = (n: number) => KINDS[entry(n).tag];
