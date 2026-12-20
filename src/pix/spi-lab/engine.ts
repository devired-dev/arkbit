export type Place = 'payer' | 'piA' | 'piB' | 'payee';
export interface Money { free: number; held?: number }
export interface Step { from: string; to?: string; msg: string; note: string; change?: Partial<Record<Place, Money>>; bad?: boolean }
export interface Scenario { name: string; start: Record<Place, Money>; steps: Step[] }

const base = (piA = 5000): Record<Place, Money> => ({ payer: { free: 300 }, piA: { free: piA }, piB: { free: 2000 }, payee: { free: 50 } });

const order: Step = { from: 'Ana', to: 'Banco A', msg: 'ordem de R$ 100', change: { payer: { free: 200, held: 100 } }, note: 'Ana confirma o pagamento. O Banco A confere o saldo e bloqueia R$ 100 na conta dela. O dinheiro continua no banco, mas Ana não pode mais gastá-lo.' };
const send: Step = { from: 'Banco A', to: 'SPI', msg: 'pacs.008', note: 'O Banco A envia a ordem de pagamento ao SPI.' };
const hold: Step = { from: 'SPI', msg: 'bloqueio na Conta PI', change: { piA: { free: 4900, held: 100 } }, note: 'O SPI verifica a mensagem e bloqueia R$ 100 na conta que o Banco A mantém no Banco Central.' };
const forward: Step = { from: 'SPI', to: 'Banco B', msg: 'pacs.008', note: 'O SPI entrega a ordem ao Banco B, que precisa dizer se aceita.' };
const note: Step = { from: 'Banco B', msg: 'crédito provisório', change: { payee: { free: 50, held: 100 } }, note: 'O Banco B confere que a conta existe e pertence a Bruno. Depois anota um crédito provisório, que Bruno ainda não pode usar.' };
const accept: Step = { from: 'Banco B', to: 'SPI', msg: 'pacs.002 ACSP', note: 'O Banco B responde que aceita o pagamento. Até aqui, nenhum dinheiro mudou de dono.' };
const settle: Step = { from: 'SPI', msg: 'liquidação', change: { piA: { free: 4900 }, piB: { free: 2100 } }, note: 'O SPI tira R$ 100 da conta do Banco A e põe na conta do Banco B, em uma única operação. A partir deste ponto, o pagamento não pode mais ser cancelado.' };
const credit: Step = { from: 'SPI', to: 'Banco B', msg: 'pacs.002 ACCC', change: { payee: { free: 150 } }, note: 'O SPI confirma a liquidação ao Banco B, que transforma o crédito provisório em saldo e avisa Bruno.' };
const debit: Step = { from: 'SPI', to: 'Banco A', msg: 'pacs.002 ACSC', change: { payer: { free: 200 } }, note: 'O SPI confirma a liquidação ao Banco A, que efetiva o débito e mostra o comprovante a Ana.' };

const rejected = (code: string, note: string, change: Step['change']): Step => ({ from: 'SPI', to: 'Banco A', msg: `pacs.002 RJCT ${code}`, bad: true, change, note });

export const SCENARIOS: Record<string, Scenario> = {
  aceito: { name: 'Tudo certo', start: base(), steps: [order, send, hold, forward, note, accept, settle, credit, debit] },
  encerrada: { name: 'Conta encerrada', start: base(), steps: [order, send, hold, forward,
    { from: 'Banco B', to: 'SPI', msg: 'pacs.002 RJCT AC07', bad: true, note: 'A conta de Bruno foi encerrada. O Banco B recusa o pagamento e informa o motivo com o código AC07.' },
    { from: 'SPI', msg: 'desbloqueio na Conta PI', change: { piA: { free: 5000 } }, note: 'O SPI desfaz o bloqueio. O saldo do Banco A no Banco Central volta ao valor inicial.' },
    rejected('AC07', 'O Banco A recebe a recusa, libera os R$ 100 e avisa Ana. Como o dinheiro nunca saiu, não há nada para devolver.', { payer: { free: 300 } }),
  ] },
  demora: { name: 'Banco B não responde', start: base(), steps: [order, send, hold, forward,
    { from: 'Banco B', msg: 'silêncio', bad: true, note: 'O Banco B está fora do ar ou lento demais. O SPI espera, mas o pagamento tem um prazo de 40 segundos, contado desde a ordem de Ana.' },
    { from: 'SPI', msg: 'prazo esgotado', bad: true, change: { piA: { free: 5000 } }, note: 'O prazo acabou sem resposta. O SPI encerra a operação e desfaz o bloqueio.' },
    rejected('AB03', 'O SPI informa a rejeição com o código AB03, que significa tempo esgotado. O Banco A libera o dinheiro de Ana. Uma resposta atrasada do Banco B não muda mais o resultado.', { payer: { free: 300 } }),
  ] },
  saldo: { name: 'Banco A sem saldo', start: base(60), steps: [order, send,
    { from: 'SPI', msg: 'saldo insuficiente', bad: true, note: 'Ana tem dinheiro, mas o Banco A só tem R$ 60 na conta que mantém no Banco Central. O SPI não empresta a diferença.' },
    rejected('AM04', 'O SPI rejeita com o código AM04, e o Banco B nem fica sabendo da tentativa. O Banco A libera o dinheiro de Ana.', { payer: { free: 300 } }),
  ] },
  queda: { name: 'Conexão cai no envio', start: base(), steps: [order,
    { from: 'Banco A', to: 'SPI', msg: 'pacs.008', bad: true, note: 'O Banco A envia a ordem, mas a conexão cai antes da resposta. Ele não tem como saber se o SPI recebeu a mensagem.' },
    { ...hold, note: 'O SPI tinha recebido. Ele bloqueia R$ 100 na Conta PI e segue com o pagamento, sem saber que o Banco A está em dúvida.' },
    { from: 'Banco A', to: 'SPI', msg: 'pacs.008, de novo', note: 'O Banco A mantém o dinheiro de Ana bloqueado e reenvia a mesma ordem, com o mesmo EndToEndId. Um identificador novo criaria um segundo pagamento.' },
    { from: 'SPI', msg: 'ordem já conhecida', note: 'O SPI reconhece o EndToEndId e não bloqueia o dinheiro outra vez. A ordem repetida terá a mesma resposta da primeira.' },
    forward, note, accept, settle, credit, debit,
  ] },
};

export function moneyAt(s: Scenario, done: number) {
  const now = structuredClone(s.start);
  s.steps.slice(0, done).forEach((step) => Object.assign(now, step.change));
  return now;
}
