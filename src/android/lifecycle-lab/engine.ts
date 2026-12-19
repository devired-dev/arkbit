export const NAMES = ['', 'onCreate', 'onStart', 'onResume', 'onPause', 'onStop', 'onDestroy', 'onRestart'];
const CREATE = 1, START = 2, RESUME = 3, PAUSE = 4, STOP = 5, DESTROY = 6, RESTART = 7;

export function path(from: number, to: number): number[] {
  const range = (a: number, b: number) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  if (to >= from) return from === START && to === STOP ? [STOP] : range(from + 1, to);
  if (from === PAUSE && to === RESUME) return [RESUME];
  if (from <= STOP && to >= START) return [...range(from + 1, STOP), RESTART, ...range(START, to)];
  return [...range(from + 1, DESTROY), ...range(CREATE, to)];
}

export type Action = 'abrir' | 'cobrir' | 'sair' | 'girar' | 'matar' | 'fechar' | 'tocar';
export interface State { at: number; alive: boolean; object: number; process: number; taps: number; calls: string[]; note: string }
export const start = (): State => ({ at: 0, alive: false, object: 0, process: 0, taps: 0, calls: [], note: 'O aplicativo não está rodando. Abra a tela.' });

export const allowed = (s: State): Record<Action, boolean> => {
  const front = s.alive && s.at === RESUME, open = s.alive && s.at > 0 && s.at < DESTROY;
  return { abrir: !front, cobrir: front, sair: open && s.at !== STOP, girar: front, matar: s.alive && s.at >= STOP, fechar: front, tocar: front };
};

const go = (s: State, calls: number[]) => {
  s.calls = calls.map((c) => NAMES[c]);
  if (calls.length) s.at = calls[calls.length - 1];
};

export function run(before: State, action: Action): State {
  const s = structuredClone(before);
  if (action === 'tocar') {
    s.taps++;
    s.calls = [];
    s.note = `O campo toques do objeto ${s.object} agora vale ${s.taps}. Um toque não muda o estado da tela.`;
  } else if (action === 'abrir') {
    if (!s.alive) {
      s.process++;
      s.alive = true;
      s.at = 0;
    }
    const fresh = s.at === 0 || s.at === DESTROY, from = s.at;
    if (fresh) {
      s.object++;
      s.taps = 0;
    }
    go(s, path(fresh ? 0 : s.at, RESUME));
    s.note = fresh
      ? `Um objeto novo foi criado, e o caminho até a frente passa por três funções.${from === DESTROY ? ' O processo já existia, e por isso a abertura é mais rápida.' : ''}`
      : from === PAUSE ? 'A tela nunca deixou de ser visível. Basta voltar para a frente.' : 'O objeto ainda estava na memória. Ele é reaproveitado, e a contagem continua.';
  } else if (action === 'cobrir') {
    go(s, path(s.at, PAUSE));
    s.note = 'Uma tela transparente abriu por cima. A nossa continua visível atrás dela, mas não recebe mais os toques.';
  } else if (action === 'sair') {
    go(s, path(s.at, STOP));
    s.note = 'A tela não está mais visível. O objeto e o processo continuam na memória.';
  } else if (action === 'girar') {
    go(s, [...path(s.at, DESTROY), ...path(0, RESUME)]);
    s.object++;
    s.taps = 0;
    s.note = 'O objeto antigo foi destruído e outro foi criado. Como a nossa tela não salva nada em onSaveInstanceState, a contagem voltou a zero.';
  } else if (action === 'fechar') {
    go(s, path(s.at, DESTROY));
    s.note = 'A tela terminou. O processo pode continuar na memória, sem nenhuma tela.';
  } else {
    s.alive = false;
    s.calls = [];
    s.note = 'O processo foi encerrado por falta de memória. Nenhuma função foi chamada.';
  }
  return s;
}
