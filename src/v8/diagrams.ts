import type { GraphSpec } from '~/diagrams/graph';

export const V8_DIAGRAMS: Record<string, GraphSpec> = {
  transicoes: {w: 960, h: 230, nodes: [
    {id: 'o', x: 10,  y: 85, w: 200, t: 'map de {}', s: 'sem propriedades'},
    {id: 'x', x: 330, y: 20, w: 220, t: 'map { x }', s: 'x na posição 0'},
    {id: 'xy', x: 680, y: 20, w: 240, t: 'map { x, y }', s: 'a e b param aqui', k: 'ok'},
    {id: 'y', x: 330, y: 150, w: 220, t: 'map { y }', s: 'y na posição 0'},
    {id: 'yx', x: 680, y: 150, w: 240, t: 'map { y, x }', s: 'c para aqui', k: 'hot'},
  ], edges: [['o','x',{side:'right'}],['x','xy',{side:'right'}],['o','y',{side:'right'}],['y','yx',{side:'right'}]], flow: [0,1,2,3]},

  snapshot: {w: 960, h: 230, nodes: [
    {id: 'a', x: 10,  y: 20, w: 250, t: 'mksnapshot', s: 'inicia o V8 do zero'},
    {id: 'b', x: 355, y: 20, w: 250, t: 'heap pronta', s: 'Array, Promise, JSON...'},
    {id: 'c', x: 700, y: 20, w: 250, t: 'snapshot', s: 'gravado em disco', k: 'hot'},
    {id: 'd', x: 10,  y: 150, w: 250, t: 'seu programa', s: 'nova aba ou processo'},
    {id: 'e', x: 355, y: 150, w: 250, t: 'deserializar', s: 'recria os objetos'},
    {id: 'f', x: 700, y: 150, w: 250, t: 'isolate + context', s: 'pronto para executar', k: 'ok'},
  ], edges: [['a','b',{side:'right'}],['b','c',{side:'right'}],['d','e',{side:'right'}],['e','f',{side:'right'}]], flow: [0,1,2,3]},

  scavenger: {w: 960, h: 100, nodes: [
    {id: 'a', x: 10,  y: 20, w: 250, t: 'metade em uso', s: 'objeto recém-criado'},
    {id: 'b', x: 355, y: 20, w: 250, t: 'outra metade', s: 'sobreviveu a uma coleta', k: 'hot'},
    {id: 'c', x: 700, y: 20, w: 250, t: 'geração velha', s: 'sobreviveu a duas', k: 'ok'},
  ], edges: [['a','b',{side:'right'}],['b','c',{side:'right'}]], flow: [0,1]},
};
