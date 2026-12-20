import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const PIX_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'px-caminho': { w: 960, h: 310, nodes: [
    { id: 'd', x: 250, y: 10, w: 210, t: 'DICT', s: 'sabe de quem é a chave', k: 'const' },
    { id: 'u', x: 10, y: 130, w: 150, t: 'Ana', s: 'quem paga' },
    { id: 'a', x: 250, y: 130, w: 210, t: 'Banco A', s: 'guarda a conta de Ana', k: 'ctl' },
    { id: 's', x: 375, y: 250, w: 210, t: 'SPI', s: 'transfere o dinheiro', k: 'hot' },
    { id: 'b', x: 530, y: 130, w: 210, t: 'Banco B', s: 'guarda a conta de Bruno', k: 'ctl' },
    { id: 'r', x: 800, y: 130, w: 150, t: 'Bruno', s: 'quem recebe', k: 'ok' },
  ], edges: [['u', 'a', { side: 'right', label: '1' }], ['d', 'a', { label: 'dados da conta', lx: 76, ly: 4 }], ['a', 's', { label: '3', ix: -50 }], ['b', 's', { label: '4', ix: 50 }], ['b', 'r', { side: 'right', label: '5' }]], flow: [0, 1, 2, 3, 4] },

  'px-participantes': { w: 960, h: 300, nodes: [
    { id: 'i', x: 10, y: 10, w: 220, t: 'Fintech C', s: 'participante indireta' },
    { id: 'a', x: 10, y: 125, w: 220, t: 'Banco A', s: 'direto, liquidante da C', k: 'ctl' },
    { id: 'b', x: 730, y: 125, w: 220, t: 'Banco B', s: 'participante direto', k: 'ctl' },
    { id: 's', x: 370, y: 125, w: 220, t: 'SPI', s: 'no Banco Central', k: 'hot' },
    { id: 'pa', x: 235, y: 240, w: 220, t: 'Conta PI do A', s: 'inclui os Pix da C', k: 'ok' },
    { id: 'pb', x: 505, y: 240, w: 220, t: 'Conta PI do B', s: 'só os Pix do B', k: 'ok' },
  ], edges: [['i', 'a', { label: 'relação privada', lx: 78, ly: 4 }], ['a', 's', { side: 'right', label: 'mensagens' }], ['b', 's', { side: 'west', label: 'mensagens' }], ['s', 'pa', { ox: -40 }], ['s', 'pb', { ox: 40 }]], flow: [0, 1, 2, 3, 4] },

  'px-consulta': { w: 960, h: 90, nodes: row(10, 212, 30, [
    ['k', 'bruno@…', 'a chave digitada'],
    ['p', 'Banco A', 'confere o formato', 'ctl'],
    ['d', 'DICT', 'procura o vínculo', 'hot'],
    ['c', 'conta e dono', 'banco, agência, nome', 'ok'],
  ]), edges: chain('k', 'p', 'd', 'c'), flow: [0, 1, 2] },

  'px-posse': { end: 30, tracks: [
    { name: 'portabilidade', bars: [{ from: 0, to: 6.9, t: '7 dias', s: 'silêncio cancela', k: 'ctl' }] },
    { name: 'posse', bars: [{ from: 0, to: 6.9, t: '7 dias', s: 'silêncio confirma', k: 'ctl' }, { from: 7, to: 13.9, t: 'mais 7', s: 'pode contestar', k: 'hot' }, { from: 14, to: 30, t: 'validação do novo dono', s: 'até o 30º dia, ou o pedido é cancelado', k: 'ok' }] },
  ] },

  'px-vsync': { w: 960, h: 310, nodes: [
    ...row(10, 290, 35, [['a', '28c06eb4…ae88', 'CID da primeira chave'], ['b', '4d4abb91…007f', 'CID da segunda chave'], ['c', 'fce514f8…2058', 'CID da terceira chave']]),
    { id: 'v', x: 335, y: 130, w: 290, t: '996fc1dd…8eaf', s: 'VSync: o XOR de todos', k: 'hot' },
    { id: 'd', x: 335, y: 245, w: 290, t: 'DICT', s: 'compara com o VSync dele', k: 'ok' },
  ], edges: [['a', 'v', { ix: -80 }], ['b', 'v'], ['c', 'v', { ix: 80 }], ['v', 'd']], flow: [0, 1, 2, 3] },

  'px-dinamico': { w: 960, h: 210, nodes: [
    ...row(10, 212, 30, [
      ['q', 'QR Code', 'traz só um endereço'],
      ['u', 'GET na URL', 'servidor do Banco B', 'ctl'],
      ['j', 'JWS', 'cobrança assinada', 'hot'],
      ['v', 'assinatura', 'confere com o domínio', 'const'],
    ]),
    { id: 'x', x: 494, y: 145, w: 212, t: 'recusa', s: 'não mostra nada', k: 'bad' },
    { id: 'c', x: 736, y: 145, w: 212, t: 'cobrança', s: 'valor, nome e validade', k: 'ok' },
  ], edges: [...chain('q', 'u', 'j', 'v'), ['v', 'c'], ['v', 'x', { cls: 'ctrl', ox: -70 }]], flow: [0, 1, 2, 3] },

  'px-envelope': { w: 960, h: 310, nodes: [
    { id: 'e', x: 335, y: 10, w: 290, t: 'Envelope', s: 'o arquivo XML inteiro' },
    { id: 'h', x: 120, y: 125, w: 290, t: 'AppHdr', s: 'remetente, destino e assinatura', k: 'ctl' },
    { id: 'd', x: 550, y: 125, w: 290, t: 'Document', s: 'a mensagem em si', k: 'hot' },
    { id: 'g', x: 370, y: 245, w: 290, t: 'GrpHdr', s: 'dados comuns ao lote' },
    { id: 't', x: 670, y: 245, w: 280, t: 'CdtTrfTxInf', s: 'um bloco para cada Pix', k: 'ok' },
  ], edges: [['e', 'h', { ox: -50 }], ['e', 'd', { ox: 50 }], ['d', 'g', { ox: -50 }], ['d', 't', { ox: 50 }]], flow: [0, 1, 2, 3] },

  'px-polling': { end: 20, tracks: [
    { name: 'Banco B', bars: [{ from: 0, to: 1.8, t: 'GET', k: 'ctl' }, { from: 8, to: 9.8, t: 'GET', k: 'ctl' }, { from: 13.4, to: 15, t: 'grava' }, { from: 15.1, to: 16.9, t: 'GET', k: 'ctl' }] },
    { name: 'SPI', bars: [{ from: 1.8, to: 6.1, t: 'espera', s: 'nenhuma mensagem', k: 'dim' }, { from: 6.2, to: 8, t: '204', k: 'const' }, { from: 9.8, to: 11.5, t: 'espera', k: 'dim' }, { from: 11.6, to: 13.4, t: '200', k: 'ok' }, { from: 16.9, to: 20, t: 'espera', k: 'dim' }] },
  ] },

  'px-tempos': { end: 6, tracks: [
    { name: 'Banco A', bars: [{ from: 0, to: 0.88, t: 'prepara', s: '0,9 s', k: 'ctl' }, { from: 5.12, to: 6, t: 'avisa', s: '0,9 s', k: 'ok' }] },
    { name: 'SPI', bars: [{ from: 0.9, to: 2.28, t: 'bloqueia', s: '1,4 s', k: 'hot' }, { from: 3.72, to: 5.1, t: 'transfere', s: '1,4 s', k: 'hot' }] },
    { name: 'Banco B', bars: [{ from: 2.3, to: 3.7, t: 'confere', s: '1,4 s', k: 'ctl' }] },
  ] },

  'px-cobranca': { w: 960, h: 170, nodes: row(10, 164, 30, [
    ['l', 'loja', 'cria o txid', 'ok'],
    ['q', 'QR Code', 'leva à cobrança'],
    ['a', 'Banco A', 'paga pelo cliente', 'ctl'],
    ['s', 'SPI', 'transporta o txid', 'hot'],
    ['b', 'Banco B', 'recebe pela loja', 'ctl'],
  ]), edges: [...chain('l', 'q', 'a', 's', 'b'), ['b', 'l', { side: 'back', dy: 90, label: 'aviso com o txid' }]], flow: [0, 1, 2, 3], back: [4] },

  'px-rastro': { w: 960, h: 210, nodes: [
    { id: 'a', x: 10, y: 75, w: 150, t: 'Ana', s: 'a vítima', k: 'ok' },
    { id: '1', x: 255, y: 75, w: 170, t: 'conta 1', s: 'sobraram R$ 100', k: 'bad' },
    { id: '2', x: 520, y: 10, w: 170, t: 'conta 2', s: 'sobraram R$ 300', k: 'bad' },
    { id: '3', x: 520, y: 140, w: 170, t: 'conta 3', s: 'sem saldo', k: 'check' },
    { id: '4', x: 780, y: 140, w: 170, t: 'conta 4', s: 'sobraram R$ 400', k: 'bad' },
  ], edges: [['a', '1', { side: 'right', label: '1.000' }], ['1', '2', { side: 'right', label: '500' }], ['1', '3', { side: 'right', label: '400' }], ['3', '4', { side: 'right', label: '400' }]], flow: [0, 1, 2, 3], red: true },

  'px-automatico': { w: 960, h: 90, nodes: row(10, 164, 30, [
    ['r', 'recorrência', 'a empresa propõe'],
    ['a', 'autorização', 'o cliente aceita', 'ok'],
    ['i', 'pain.013', '2 a 10 dias antes', 'ctl'],
    ['g', 'agendamento', 'pain.014 confirma'],
    ['l', 'pacs.008', 'no dia marcado', 'hot'],
  ]), edges: chain('r', 'a', 'i', 'g', 'l'), flow: [0, 1, 2, 3] },
};
