export interface State { tokens: number; pending: number; minutes: number; note: string; refused: boolean }
export const SIZE = 100;
export const start = (): State => ({ tokens: SIZE, pending: 0, minutes: 0, refused: false, note: 'O balde de uma pessoa começa cheio, com 100 fichas. Faça uma consulta.' });

const wait = (tokens: number) => Math.ceil((1 - tokens) / 2);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function lookup(s: State, found: boolean): State {
  if (s.tokens < 1) return { ...s, refused: true, note: `O DICT recusou a consulta com o código 429. O balde só volta a ter uma ficha daqui a ${plural(wait(s.tokens), 'minuto', 'minutos')}.` };
  const tokens = s.tokens - (found ? 1 : 20);
  return found
    ? { ...s, tokens, refused: false, pending: s.pending + 1, note: 'A chave existe, e a consulta custou 1 ficha. Se ela virar um pagamento, a ficha volta.' }
    : { ...s, tokens, refused: false, note: tokens < 0 ? `A chave não existe, e a consulta custou 20 fichas. O balde ficou devendo ${-tokens}.` : 'A chave não existe, e a consulta custou 20 fichas.' };
}
export const pay = (s: State): State => ({ ...s, refused: false, pending: s.pending - 1, tokens: Math.min(SIZE, s.tokens + 1), note: 'O SPI recebeu a ordem de pagamento ligada à consulta, e o DICT devolveu 1 ficha.' });
export const tick = (s: State): State => ({ ...s, refused: false, minutes: s.minutes + 1, tokens: Math.min(SIZE, s.tokens + 2), note: s.tokens >= SIZE ? 'Passou 1 minuto. O balde já estava cheio e não aceita mais fichas.' : 'Passou 1 minuto, e o balde ganhou 2 fichas.' });
export function scan(s: State): State {
  let next = s, tries = 0;
  while (next.tokens >= 1) { next = lookup(next, false); tries++; }
  if (!tries) return lookup(s, false);
  return { ...next, refused: true, note: `O robô testou ${plural(tries, 'número', 'números')} que não são chaves e esvaziou o balde. A próxima consulta só será aceita daqui a ${plural(wait(next.tokens), 'minuto', 'minutos')}.` };
}
