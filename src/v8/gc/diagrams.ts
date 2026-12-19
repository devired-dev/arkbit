import type { GraphSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

export const GC_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  alcance: {w: 960, h: 250, nodes: [
    {id: 'r', x: 10, y: 30, w: 200, t: 'raízes', s: 'pilha, globais', k: 'const'},
    {id: 'a', x: 290, y: 30, w: 200, t: 'usuario', s: 'alcançado', k: 'ok'},
    {id: 'b', x: 570, y: 30, w: 200, t: 'endereco', s: 'alcançado', k: 'ok'},
    {id: 'c', x: 290, y: 150, w: 200, t: 'a', s: 'a.b aponta para b', k: 'bad'},
    {id: 'd', x: 570, y: 150, w: 200, t: 'b', s: 'b.a aponta para a', k: 'bad'},
  ], edges: [['r','a',{side:'right'}],['a','b',{side:'right'}],['c','d',{side:'right'}],['d','c',{side:'back',cls:'back',dy:50}]], flow: [0,1]},

  cores: {w: 960, h: 100, nodes: [
    {id: 'b', x: 10, y: 20, w: 250, t: 'branco', s: 'ninguém chegou ainda', k: 'const'},
    {id: 'c', x: 355, y: 20, w: 250, t: 'cinza', s: 'marcado, está na fila', k: 'hot'},
    {id: 'p', x: 700, y: 20, w: 250, t: 'preto', s: 'marcado e visitado', k: 'ok'},
  ], edges: [['b','c',{side:'right',label:'TryMark'}],['c','p',{side:'right',label:'Visit'}]], flow: [0,1]},

  barreira: {w: 960, h: 250, nodes: [
    {id: 'w', x: 10, y: 20, w: 200, t: 'velho.f = novo', s: 'a escrita já foi feita'},
    {id: 'h', x: 255, y: 20, w: 210, t: 'página de velho', s: 'saídas interessam?', k: 'check'},
    {id: 'v', x: 510, y: 20, w: 210, t: 'página de novo', s: 'chegadas interessam?', k: 'check'},
    {id: 's', x: 765, y: 20, w: 185, t: 'caminho lento', s: 'anota o slot', k: 'hot'},
    {id: 'f', x: 380, y: 170, w: 215, t: 'segue o programa', s: 'nada a fazer', k: 'ok'},
    {id: 'r', x: 765, y: 170, w: 185, t: 'remembered set', s: 'um bit por slot'},
  ], edges: [['w','h',{side:'right'}],['h','v',{side:'right',label:'sim'}],['v','s',{side:'right',label:'sim'}],['h','f',{label:'não'}],['v','f',{label:'não'}],['s','r']], flow: [0,1,2,5]},

  efemero: {w: 960, h: 230, nodes: [
    {id: 'r', x: 10, y: 20, w: 180, t: 'raízes', k: 'const'},
    {id: 'm', x: 260, y: 20, w: 200, t: 'WeakMap', s: 'alcançado', k: 'ok'},
    {id: 'k', x: 540, y: 20, w: 180, t: 'chave', s: 'alguém mais aponta?', k: 'check'},
    {id: 'v', x: 770, y: 150, w: 180, t: 'valor', s: 'depende da chave', k: 'hot'},
    {id: 'o', x: 540, y: 150, w: 180, t: 'se a chave vive', k: 'ok'},
  ], edges: [['r','m',{side:'right'}],['m','k',{side:'right',cls:'ctrl',label:'fraca'}],['k','o'],['o','v',{side:'right'}]], flow: [0,2,3]},

  decisao: {w: 960, h: 270, nodes: [
    {id: 'a', x: 10, y: 20, w: 220, t: 'geração jovem cheia'},
    {id: 'q', x: 300, y: 20, w: 260, t: 'a velha tem folga?', s: 'cabe o que sobreviver', k: 'check'},
    {id: 's', x: 660, y: 20, w: 240, t: 'Scavenge', k: 'ok'},
    {id: 'b', x: 10, y: 180, w: 220, t: 'geração velha cresceu'},
    {id: 'l', x: 300, y: 180, w: 260, t: 'chegou no limite?', s: 'calculado na última coleta', k: 'check'},
    {id: 'm', x: 660, y: 180, w: 240, t: 'Mark-Compact', s: 'marcação começa antes', k: 'hot'},
  ], edges: [['a','q',{side:'right'}],['q','s',{side:'right',label:'sim',lx:24,ly:-18}],['q','m',{side:'right',label:'não'}],['b','l',{side:'right'}],['l','m',{side:'right',label:'sim',lx:24,ly:-18}]], flow: [0,1,3,4]},

  vazamento: {w: 960, h: 110, nodes: [
    {id: 'r', x: 10, y: 25, w: 180, t: 'raízes', k: 'const'},
    {id: 'm', x: 250, y: 25, w: 190, t: 'cache', s: 'Map do módulo', k: 'bad'},
    {id: 'q', x: 500, y: 25, w: 190, t: 'req', s: 'já foi respondido'},
    {id: 'd', x: 750, y: 25, w: 200, t: 'dados', s: 'array de 1000 itens'},
  ], edges: [['r','m',{side:'right'}],['m','q',{side:'right'}],['q','d',{side:'right'}]], flow: [0,1,2], red: true},

  pausas: { end: 22, hold: { from: 6, to: 15, t: 'o programa segue rodando' }, tracks: [
    { name: 'principal', bars: [{ from: 0, to: 3.9, t: 'JavaScript' }, { from: 4, to: 5.9, t: 'raízes', k: 'bad' }, { from: 6, to: 14.9, t: 'JavaScript' }, { from: 10, to: 10.3, k: 'bad' }, { from: 11.8, to: 12.1, k: 'bad' }, { from: 13.6, to: 13.9, k: 'bad' }, { from: 15, to: 18.9, t: 'pausa final', s: 'pilha e sobras', k: 'bad' }, { from: 19, to: 22, t: 'JS' }] },
    { name: 'auxiliar 1', bars: [{ from: 6.4, to: 14.9, t: 'marcando', k: 'hot' }] },
    { name: 'auxiliar 2', bars: [{ from: 7, to: 14.5, t: 'marcando', k: 'hot' }] },
  ] },
};
