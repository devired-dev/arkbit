export type Case = { op: string; end: 'ok' | 'map' | 'overflow' | 'dep'; result: string; text: string };
export const CASES: Case[] = [
  { op: 'norma2(new Ponto(6, 8))', end: 'ok', result: '100', text: 'É outro objeto, mas o map é o mesmo, e o código foi feito para isso.' },
  { op: 'norma2({ x: 3, y: 4 })', end: 'map', result: '25', text: 'Os campos são os mesmos. Só que o literal não passou pelo construtor de Ponto, e o map dele é outro.' },
  { op: 'norma2({ y: 4, x: 3 })', end: 'map', result: '25', text: 'Além de ser um literal, os campos vieram em outra ordem, e a ordem faz parte do layout.' },
  { op: 'norma2(7)', end: 'map', result: 'NaN', text: 'Um Smi nem tem map. O CheckMaps testa a tag antes e falha ali mesmo.' },
  { op: 'norma2(new Ponto(50000, 1))', end: 'overflow', result: '2500000001', text: 'O map está certo, mas 50000 × 50000 não cabe em 32 bits.' },
  { op: 'norma2(new Ponto(1.5, 2))', end: 'dep', result: '6.25', text: 'Guardar 1.5 em x muda a representação do campo. O código foi invalidado na criação do objeto, antes da chamada.' },
  { op: 'p.z = 5; norma2(p)', end: 'dep', result: '25', text: 'Acrescentar um campo cria uma transição no map de Ponto, do qual o código dependia.' },
  { op: 'p.x = 10; norma2(p)', end: 'dep', result: '116', text: 'Até aqui x nunca tinha sido reatribuído, e o código dependia disso. O motivo impresso é “dependent field type constness changed”.' },
];
