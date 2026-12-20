export type Entry = null | { frame: number; write: boolean };
export interface State { tables: [Entry[], Entry[] | null]; frames: (string | null)[]; faults: number; copies: number; last: [number, number] | null; note: string }

export const PAGES = 4, ZERO = -1, FRAMES = 8;
const NAMES = ['O pai', 'O filho'], LETTERS = 'ABCDEFGH';

export const start = (): State => ({
  tables: [Array(PAGES).fill(null), null], frames: Array(FRAMES).fill(null), faults: 0, copies: 0, last: null,
  note: 'O processo acabou de pedir quatro páginas com mmap. As entradas estão vazias, e nenhuma memória física foi entregue. Escolha uma operação e clique em uma página.',
});
export const users = (s: State, frame: number) => s.tables.flatMap((t) => t ?? []).filter((e) => e?.frame === frame).length;
export const letter = (frame: number) => LETTERS[frame];

export function access(before: State, who: number, page: number, write: boolean): State {
  const s = structuredClone(before), table = s.tables[who];
  if (!table) return s;
  const name = s.tables[1] ? NAMES[who] : 'O processo', entry = table[page];
  s.last = [who, page];
  const deliver = () => {
    const free = s.frames.indexOf(null);
    s.frames[free] = LETTERS[free];
    table[page] = { frame: free, write: true };
    return LETTERS[free];
  };
  if (!write) {
    if (entry) s.note = `${name} leu a página ${page}. A entrada já existia, e o processador fez a tradução sozinho. O kernel não participou.`;
    else {
      s.faults++;
      table[page] = { frame: ZERO, write: false };
      s.note = `${name} leu a página ${page}, que nunca havia sido usada. O kernel apontou a entrada para a página de zeros, que é uma só para o sistema inteiro. Nenhuma página foi entregue.`;
    }
    return s;
  }
  if (entry?.write) {
    s.note = `${name} escreveu na página ${page}. A entrada permite escrita, e não houve falta.`;
    return s;
  }
  s.faults++;
  if (!entry) s.note = `${name} escreveu na página ${page}. A entrada estava vazia, e o kernel entregou a página física ${deliver()}, preenchida com zeros.`;
  else if (entry.frame === ZERO) s.note = `${name} escreveu na página ${page}, que apontava para a página de zeros. Ela não pode ser alterada, e o kernel entregou a página física ${deliver()}.`;
  else if (users(s, entry.frame) > 1) {
    s.copies++;
    const old = LETTERS[entry.frame];
    s.note = `${name} escreveu na página ${page}, que os dois processos compartilhavam. O kernel copiou a página física ${old} para a ${deliver()} e trocou só a entrada de quem escreveu.`;
  } else {
    entry.write = true;
    s.note = `${name} escreveu na página ${page}. A entrada era só de leitura, mas ninguém mais usa a página física ${LETTERS[entry.frame]}. O kernel devolveu a permissão, sem copiar nada.`;
  }
  return s;
}

export function fork(before: State): State {
  const s = structuredClone(before);
  if (s.tables[1]) return s;
  for (const e of s.tables[0]) if (e) e.write = false;
  s.tables[1] = structuredClone(s.tables[0]);
  s.last = null;
  const n = s.tables[0].filter((e) => e && e.frame !== ZERO).length;
  s.note = `O filho recebeu uma cópia da tabela do pai. ${n ? `${n === 1 ? 'A página física em uso passou' : `As ${n} páginas físicas em uso passaram`} a ser compartilhada${n > 1 ? 's' : ''}, e os dois perderam a permissão de escrita.` : 'Como nenhuma página física estava em uso, não há nada a compartilhar ainda.'}`;
  return s;
}

export function exit(before: State): State {
  const s = structuredClone(before);
  if (!s.tables[1]) return s;
  s.tables[1] = null;
  s.last = null;
  let freed = 0;
  s.frames.forEach((f, i) => { if (f && !users(s, i)) { s.frames[i] = null; freed++; } });
  s.note = `O filho terminou. ${freed ? `${freed === 1 ? 'Uma página física que só ele usava voltou' : `${freed} páginas físicas que só ele usava voltaram`} para o buddy.` : 'Nenhuma página física era só dele.'} As entradas do pai continuam sem permissão de escrita até a próxima falta.`;
  return s;
}
